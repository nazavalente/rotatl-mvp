import {
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  addDoc,
  setDoc,
  serverTimestamp,
  updateDoc,
  deleteDoc,
  writeBatch,
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import {
  STARTER_DATA_REVISED_AT,
  sampleDestinations,
  sampleRoutes,
  sampleTerminals,
} from '../data/sampleData';
import { formatLastChecked, toDate } from '../utils/trust';

// The UI already shows starter data while this loads in the background, so
// the timeout only guards against a request that never settles.
const FIRESTORE_LOAD_TIMEOUT_MS = 20000;
const FIRESTORE_WRITE_TIMEOUT_MS = 10000;
const STARTER_REVISION_DATE = new Date(`${STARTER_DATA_REVISED_AT}T00:00:00Z`);

if (STARTER_REVISION_DATE > new Date()) {
  console.warn(
    `STARTER_DATA_REVISED_AT (${STARTER_DATA_REVISED_AT}) is in the future (UTC): admin edits made before then will be overridden by starter data.`
  );
}
const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
export const MESSAGE_LIMITS = { name: 80, email: 120, message: 2000 };
const TIMEOUT_ERROR_CODE = 'timeout';

// Carries an i18n key so the form can show the message in the visitor's language.
function messageError(i18nKey, { max, cause } = {}) {
  return Object.assign(new Error(i18nKey, { cause }), { i18nKey, max });
}

// No orderBy('name') here: Firestore silently drops documents that lack the
// ordered field (e.g. a verification-only doc), and mergeById() below doesn't
// preserve query order anyway. Sort in memory instead.
async function getCollection(collectionName) {
  const snapshot = await getDocs(collection(db, collectionName));
  return snapshot.docs
    .map((item) => ({ id: item.id, ...item.data() }))
    .sort((a, b) => String(a.name || '').localeCompare(String(b.name || '')));
}

/** Bundled starter data, available synchronously so the UI can render at once. */
export function getStarterData() {
  return {
    destinations: sampleDestinations,
    routes: sampleRoutes,
    terminals: sampleTerminals,
    source: 'sample',
  };
}

/**
 * Loads Firestore data merged over the starter data. Never throws: on any
 * failure it falls back to the starter data.
 */
export async function loadAppData() {
  try {
    const [destinations, routes, terminals] = await withTimeout(
      Promise.all([
        getCollection('destinations'),
        getCollection('routes'),
        getCollection('terminals'),
      ]),
      FIRESTORE_LOAD_TIMEOUT_MS
    );

    return {
      destinations: mergeById(sampleDestinations, destinations.map(normalizeVerification)),
      routes: mergeById(sampleRoutes, routes.map((route) => normalizeVerification(deserializeRoute(route)))),
      terminals: mergeById(sampleTerminals, terminals),
      source: destinations.length || routes.length || terminals.length ? 'firebase' : 'sample',
    };
  } catch (error) {
    console.warn(error.message);
    return getStarterData();
  }
}

function mergeById(starterItems, storedItems) {
  const itemsById = new Map(starterItems.map((item) => [item.id, item]));

  storedItems.forEach((item) => {
    const starter = itemsById.get(item.id);

    if (!starter) {
      itemsById.set(item.id, item);
      return;
    }

    // A seeded copy written before the starter data was last corrected is
    // stale: the starter values win. Anything written later (admin edits,
    // verification) wins over the starter data.
    const merged = isStaleStarterCopy(item) ? { ...item, ...starter } : { ...starter, ...item };

    // Verification is field data, so stored values always beat starter defaults.
    if (starter.verification || item.verification) {
      merged.verification = { ...starter.verification, ...item.verification };
    }

    // If stored Firestore item has empty/falsy imageUrl or wikiFile, retain starter values
    if (!merged.imageUrl && starter.imageUrl) {
      merged.imageUrl = starter.imageUrl;
    }
    if (!merged.wikiFile && starter.wikiFile) {
      merged.wikiFile = starter.wikiFile;
    }

    itemsById.set(item.id, merged);
  });

  return Array.from(itemsById.values());
}

function isStaleStarterCopy(item) {
  // No updatedAt means the doc wasn't written by this app (e.g. created in
  // the console): treat it as deliberate, not stale.
  const writtenAt = toDate(item.updatedAt);
  return Boolean(writtenAt) && writtenAt < STARTER_REVISION_DATE;
}

export async function saveDestination(destination) {
  const id = destination.id || createId(destination.name);
  const lat = Number(destination.lat);
  const lng = Number(destination.lng);

  validateCoordinate(lat, 'Latitude');
  validateCoordinate(lng, 'Longitude');

  await setDoc(doc(db, 'destinations', id), {
    ...destination,
    id,
    lat,
    lng,
    dataStatus: destination.dataStatus || 'Pending validation',
    routeTags: Array.isArray(destination.routeTags)
      ? destination.routeTags
      : String(destination.routeTags || '')
          .split(',')
          .map((tag) => tag.trim())
          .filter(Boolean),
    updatedAt: serverTimestamp(),
  });
}

export async function saveRoute(route) {
  const id = route.id || createId(route.name);
  const path = normalizeJson(route.path, []);
  const stops = normalizeJson(route.stops, []);
  const connectedDestinationIds = normalizeJson(route.connectedDestinationIds, []);

  validatePath(path);

  await setDoc(doc(db, 'routes', id), {
    ...serializeRoute({ ...route, path }),
    id,
    route_id: route.route_id || id,
    stops,
    connectedDestinationIds,
    updatedAt: serverTimestamp(),
  });
}

/**
 * Writes the bundled sample data, but only for documents that don't exist
 * yet, so admin edits and verification status are never overwritten. All
 * writes go into a single batch: Firestore validates every document before
 * committing, so the seed either fully succeeds or writes nothing.
 */
export async function seedDatabase() {
  const sources = [
    { name: 'destinations', items: sampleDestinations, serialize: (item) => item },
    { name: 'routes', items: sampleRoutes, serialize: serializeRoute },
    { name: 'terminals', items: sampleTerminals, serialize: (item) => item },
  ];
  const batch = writeBatch(db);
  let created = 0;
  let skipped = 0;

  for (const source of sources) {
    const snapshot = await getDocs(collection(db, source.name));
    const existingIds = new Set(snapshot.docs.map((item) => item.id));

    source.items.forEach((item) => {
      if (existingIds.has(item.id)) {
        skipped += 1;
        return;
      }

      batch.set(doc(db, source.name, item.id), {
        ...source.serialize(item),
        updatedAt: serverTimestamp(),
      });
      created += 1;
    });
  }

  if (created > 0) {
    await batch.commit();
  }

  return { created, skipped };
}

export async function sendTouristMessage(message) {
  const name = String(message.name || '').trim();
  const email = String(message.email || '').trim();
  const text = String(message.message || '').trim();

  // Same limits as isValidTouristMessage() in firestore.rules, so the rules
  // never reject a message the form accepted.
  if (!name) {
    throw messageError('messageErrorNameMissing');
  }

  if (name.length > MESSAGE_LIMITS.name) {
    throw messageError('messageErrorNameLong', { max: MESSAGE_LIMITS.name });
  }

  if (email.length < 5 || email.length > MESSAGE_LIMITS.email || !EMAIL_PATTERN.test(email)) {
    throw messageError('messageErrorEmail');
  }

  if (text.length < 10) {
    throw messageError('messageErrorShort');
  }

  if (text.length > MESSAGE_LIMITS.message) {
    throw messageError('messageErrorLong', { max: MESSAGE_LIMITS.message });
  }

  const write = addDoc(collection(db, 'messages'), {
    name,
    email,
    message: text,
    status: 'new',
    createdAt: serverTimestamp(),
  });
  // Offline, the SDK keeps the write queued and sends it once the connection
  // returns (while the page stays open), so a timeout does not mean the
  // message is lost. Report it as queued rather than failed, so the visitor
  // doesn't resubmit and create duplicates.
  write.catch((error) => console.warn('Tourist message was not delivered:', error?.message || error));

  try {
    await withTimeout(write, FIRESTORE_WRITE_TIMEOUT_MS);
    return { queued: false };
  } catch (error) {
    if (error?.code === TIMEOUT_ERROR_CODE) {
      return { queued: true };
    }
    throw messageError('messageErrorSend', { cause: error });
  }
}

export async function getTouristMessages() {
  const q = query(collection(db, 'messages'), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
}

export async function deleteTouristMessage(id) {
  if (!id) throw new Error('Message id is required.');

  await withTimeout(
    deleteDoc(doc(db, 'messages', id)),
    FIRESTORE_WRITE_TIMEOUT_MS,
    'Could not delete the message. Check your internet connection and try again.'
  );
}

export async function updateTouristMessageStatus(id, status) {
  const allowedStatuses = ['new', 'in_review', 'resolved'];

  if (!allowedStatuses.includes(status)) {
    throw new Error('Invalid message status.');
  }

  await updateDoc(doc(db, 'messages', id), {
    status,
    updatedAt: serverTimestamp(),
  });
}

export async function setDestinationVerification(id, verification) {
  if (!id) throw new Error('Destination id is required.');
  await upsertVerification('destinations', id, verification, sampleDestinations, (item) => item);
  await logVerificationEvent('destination', id, 'marked_verified', {
    verified: !!verification.verified,
    verified_by: verification.verified_by || null,
  });
}

export async function setRouteVerification(id, verification) {
  if (!id) throw new Error('Route id is required.');
  await upsertVerification('routes', id, verification, sampleRoutes, serializeRoute);
  await logVerificationEvent('route', id, 'marked_verified', {
    verified: !!verification.verified,
    verified_by: verification.verified_by || null,
  });
}

/**
 * Items shown in the admin list may exist only in the bundled sample data, so
 * updateDoc() would fail with "No document to update". If the document is
 * missing, create it from the sample entry so it stays complete; otherwise
 * merge only the verification fields and leave admin edits untouched.
 * `lastChecked` is stored as a YYYY-MM-DD string (not a Timestamp) because the
 * UI renders it directly as text.
 */
async function upsertVerification(collectionName, id, verification, starterItems, serialize) {
  const ref = doc(db, collectionName, id);
  const payload = {
    verification: {
      ...verification,
      lastChecked: formatLastChecked(verification.lastChecked) || new Date().toISOString().slice(0, 10),
      verified: !!verification.verified,
    },
    updatedAt: serverTimestamp(),
  };

  const snapshot = await withTimeout(
    getDoc(ref),
    FIRESTORE_WRITE_TIMEOUT_MS,
    'Could not reach Firestore. Check your internet connection and try again.'
  );
  const starter = starterItems.find((item) => item.id === id);

  if (!snapshot.exists() && starter) {
    await setDoc(ref, { ...serialize(starter), ...payload });
    return;
  }

  await setDoc(ref, payload, { merge: true });
}

// Log verification actions for audit/history
export async function logVerificationEvent(targetType, targetId, action, meta = {}) {
  try {
    await addDoc(collection(db, 'verification_audit'), {
      targetType,
      targetId,
      action,
      meta,
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    console.warn('Failed to log verification event', err?.message || err);
  }
}

// Firestore does not allow arrays inside arrays, so a route `path` of
// [[lat, lng], ...] cannot be stored as-is. Store it as [{ lat, lng }, ...]
// and convert back on read, so the map and route engine keep working with
// coordinate pairs.
function toFirestorePath(path) {
  if (!Array.isArray(path)) return [];

  return path.map((point) =>
    Array.isArray(point)
      ? { lat: Number(point[0]), lng: Number(point[1]) }
      : { lat: Number(point?.lat ?? point?.latitude), lng: Number(point?.lng ?? point?.longitude) }
  );
}

function fromFirestorePath(path) {
  if (!Array.isArray(path)) return path;

  return path.map((point) =>
    Array.isArray(point) ? point : [point?.lat ?? point?.latitude, point?.lng ?? point?.longitude]
  );
}

function serializeRoute(route) {
  return { ...route, path: toFirestorePath(route.path) };
}

function deserializeRoute(route) {
  // Only touch `path` when the stored document has one; adding an undefined
  // key would wipe the starter path during mergeById().
  return route.path === undefined ? route : { ...route, path: fromFirestorePath(route.path) };
}

// Older documents may hold `verification.lastChecked` as a Firestore
// Timestamp, which crashes React when rendered as text. Normalize to a string.
function normalizeVerification(item) {
  const lastChecked = item?.verification?.lastChecked;
  if (!lastChecked || typeof lastChecked === 'string') return item;

  return {
    ...item,
    verification: { ...item.verification, lastChecked: formatLastChecked(lastChecked) },
  };
}

function normalizeJson(value, fallback) {
  if (Array.isArray(value)) return value;
  if (!value) return fallback;

  try {
    return JSON.parse(value);
  } catch {
    throw new Error('Invalid JSON input. Use a valid JSON array format.');
  }
}

function withTimeout(promise, timeoutMs, message = 'Firestore data load timed out. Using local starter data.') {
  let timeoutId;

  const timeout = new Promise((_, reject) => {
    timeoutId = setTimeout(() => {
      const error = new Error(message);
      error.code = TIMEOUT_ERROR_CODE;
      reject(error);
    }, timeoutMs);
  });

  return Promise.race([promise, timeout]).finally(() => clearTimeout(timeoutId));
}

function createId(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
}

function validateCoordinate(value, label) {
  if (!Number.isFinite(value)) {
    throw new Error(`${label} must be a valid number.`);
  }
}

function validatePath(path) {
  if (!Array.isArray(path)) {
    throw new Error('Path must be a JSON array.');
  }

  const isValid = path.every(
    (point) =>
      Array.isArray(point) &&
      point.length === 2 &&
      Number.isFinite(Number(point[0])) &&
      Number.isFinite(Number(point[1]))
  );

  if (path.length > 0 && !isValid) {
    throw new Error('Path must use coordinate pairs like [[-8.55, 125.56]].');
  }
}
