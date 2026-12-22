const CACHE_NAME = 'rotatl-static-v7';
const CORE_ASSETS = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/rotatl-icon.svg',
  '/offline.html',
];

self.addEventListener('install', (event) => {
  // Don't skipWaiting here - let the new worker sit in "waiting" until the
  // user explicitly approves the update (see the "New version available"
  // banner in App.jsx). Auto-skipping here caused every deploy to force an
  // unannounced full-page reload on anyone with the app open.
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        // Purge legacy caches only. Deleting CACHE_NAME too would throw away
        // the core assets (including offline.html) cached during install.
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;

  // Cache API only stores GET; let the browser handle everything else.
  if (request.method !== 'GET') {
    return;
  }

  // Only handle same-origin requests. Cross-origin assets (Wikimedia photos,
  // the Commons API, map tiles) are never cached below (their response
  // `type` isn't 'basic'), so intercepting them bought nothing - it only
  // risked turning one transient network hiccup into a permanently broken
  // image, since the catch-fallback to cache.match() had nothing cached to
  // return. Let the browser handle those requests directly.
  if (new URL(request.url).origin !== self.location.origin) {
    return;
  }

  // Always fetch latest from network when online
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).catch(() =>
        caches.match('/offline.html').then((cached) => cached || Response.error())
      )
    );
    return;
  }

  // Assets & other requests: network first when online
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const copy = response.clone();
          caches
            .open(CACHE_NAME)
            .then((cache) => cache.put(request, copy))
            .catch(() => {});
        }
        return response;
      })
      .catch(() => caches.match(request).then((cached) => cached || Response.error()))
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});
