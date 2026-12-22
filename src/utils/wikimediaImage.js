// v4: cached values are { url, artist, license, licenseUrl, descriptionUrl }
// objects (v3 stored a bare URL string, without attribution).
const CACHE_KEY_PREFIX = 'rotatl_wikiimg_v4_';
const LEGACY_CACHE_KEY_PREFIXES = ['rotatl_wikiimg_v3_'];
const RESOLVE_TIMEOUT_MS = 6000;
const THUMB_WIDTH = 800;
const BATCH_WINDOW_MS = 100;
const MAX_TITLES_PER_REQUEST = 50;
const MAX_ARTIST_LENGTH = 80;

const memoryCache = new Map();
const pendingQueue = new Map(); // fileName -> [{resolve}]
let flushScheduled = false;
let legacyCachePurged = false;

function purgeLegacyCache() {
  if (legacyCachePurged) return;
  legacyCachePurged = true;

  try {
    for (let i = localStorage.length - 1; i >= 0; i -= 1) {
      const key = localStorage.key(i);
      if (key && LEGACY_CACHE_KEY_PREFIXES.some((prefix) => key.startsWith(prefix))) {
        localStorage.removeItem(key);
      }
    }
  } catch {
    // storage unavailable
  }
}

function isValidInfo(value) {
  return Boolean(value) && typeof value === 'object' && typeof value.url === 'string' && value.url.startsWith('https://');
}

function readStorageCache(fileName) {
  try {
    const raw = localStorage.getItem(CACHE_KEY_PREFIX + fileName) || sessionStorage.getItem(CACHE_KEY_PREFIX + fileName);
    if (!raw) return undefined;
    const parsed = JSON.parse(raw);
    return isValidInfo(parsed) ? parsed : undefined;
  } catch {
    return undefined;
  }
}

function writeStorageCache(fileName, info) {
  try {
    localStorage.setItem(CACHE_KEY_PREFIX + fileName, JSON.stringify(info));
  } catch {
    try {
      sessionStorage.setItem(CACHE_KEY_PREFIX + fileName, JSON.stringify(info));
    } catch {
      // storage unavailable - memory cache still works
    }
  }
}

function settle(fileName, info) {
  memoryCache.set(fileName, info);
  // Only persist successes. A failure (rate limit, timeout, transient network
  // issue) is often not permanent - caching it in localStorage would keep a
  // real photo hidden behind the stock fallback forever for that visitor,
  // long after the underlying issue is gone. Failures stay memory-only, so a
  // fresh page load gets a clean retry.
  if (info) writeStorageCache(fileName, info);
  const waiters = pendingQueue.get(fileName);
  pendingQueue.delete(fileName);
  waiters?.forEach(({ resolve }) => resolve(info));
}

async function flush() {
  flushScheduled = false;
  const fileNames = [...pendingQueue.keys()];
  if (fileNames.length === 0) return;

  for (let i = 0; i < fileNames.length; i += MAX_TITLES_PER_REQUEST) {
    const batch = fileNames.slice(i, i + MAX_TITLES_PER_REQUEST);
    await resolveBatch(batch);
  }
}

// Commons returns the artist as an HTML fragment (often a link to the user
// page). Convert it to plain text; DOMParser documents are inert, so nothing
// in the fragment runs.
function htmlToText(html) {
  if (!html) return '';

  let text;
  try {
    text = new DOMParser().parseFromString(String(html), 'text/html').body.textContent || '';
  } catch {
    text = String(html).replace(/<[^>]*>/g, '');
  }

  text = text.replace(/\s+/g, ' ').trim();
  return text.length > MAX_ARTIST_LENGTH ? `${text.slice(0, MAX_ARTIST_LENGTH - 1)}…` : text;
}

function toImageInfo(imageInfo) {
  const url = imageInfo?.thumburl || imageInfo?.url;
  if (!url) return null;

  const metadata = imageInfo.extmetadata || {};

  return {
    url,
    artist: htmlToText(metadata.Artist?.value),
    license: htmlToText(metadata.LicenseShortName?.value),
    licenseUrl: metadata.LicenseUrl?.value || '',
    descriptionUrl: imageInfo.descriptionurl || '',
  };
}

async function resolveBatch(batch) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), RESOLVE_TIMEOUT_MS);

  try {
    const params = new URLSearchParams({
      action: 'query',
      prop: 'imageinfo',
      titles: batch.map((name) => 'File:' + name).join('|'),
      iiprop: 'url|extmetadata',
      iiextmetadatafilter: 'Artist|LicenseShortName|LicenseUrl',
      iiurlwidth: String(THUMB_WIDTH),
      format: 'json',
      origin: '*',
    });
    const endpoint = `https://commons.wikimedia.org/w/api.php?${params}`;

    const response = await fetch(endpoint, { signal: controller.signal });
    if (!response.ok) throw new Error(`Commons API ${response.status}`);

    const data = await response.json();
    const pages = Object.values(data?.query?.pages || {});

    const normalizedToOriginal = new Map();
    batch.forEach((name) => normalizedToOriginal.set('File:' + name, name));
    (data?.query?.normalized || []).forEach(({ from, to }) => {
      if (normalizedToOriginal.has(from)) {
        normalizedToOriginal.set(to, normalizedToOriginal.get(from));
      }
    });
    (data?.query?.redirects || []).forEach(({ from, to }) => {
      if (normalizedToOriginal.has(from)) {
        normalizedToOriginal.set(to, normalizedToOriginal.get(from));
      }
    });

    const resolvedNames = new Set();
    pages.forEach((page) => {
      const original = normalizedToOriginal.get(page.title);
      if (!original) return;
      resolvedNames.add(original);
      if (page.missing !== undefined) {
        settle(original, null);
        return;
      }
      settle(original, toImageInfo(page.imageinfo?.[0]));
    });

    batch.forEach((name) => {
      if (!resolvedNames.has(name)) settle(name, null);
    });
  } catch {
    batch.forEach((name) => settle(name, null));
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Resolves a Wikimedia Commons file name to a thumbnail URL plus the
 * attribution Commons publishes for it (artist, license, file page), or null.
 */
export function resolveWikimediaFile(fileName) {
  if (!fileName) return Promise.resolve(null);
  purgeLegacyCache();

  if (memoryCache.has(fileName)) return Promise.resolve(memoryCache.get(fileName));

  const cached = readStorageCache(fileName);
  if (cached !== undefined) {
    memoryCache.set(fileName, cached);
    return Promise.resolve(cached);
  }

  return new Promise((resolve) => {
    const waiters = pendingQueue.get(fileName) || [];
    waiters.push({ resolve });
    pendingQueue.set(fileName, waiters);

    if (!flushScheduled) {
      flushScheduled = true;
      setTimeout(flush, BATCH_WINDOW_MS);
    }
  });
}
