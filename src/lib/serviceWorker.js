// Bridges service-worker update detection (started in main.jsx, before React
// mounts) to the "New version available" banner in App.jsx. The latest
// waiting registration is remembered, so a subscriber that mounts after the
// update was detected still receives it.
let pendingRegistration = null;
const listeners = new Set();

function notifyUpdate(registration) {
  pendingRegistration = registration;
  listeners.forEach((listener) => listener(registration));
}

export function subscribeToServiceWorkerUpdate(listener) {
  listeners.add(listener);
  if (pendingRegistration) listener(pendingRegistration);
  return () => {
    listeners.delete(listener);
  };
}

export function registerServiceWorker() {
  // Production only: in `vite dev` the worker would cache dev modules and
  // interfere with hot reload.
  if (!('serviceWorker' in navigator) || !import.meta.env.PROD) return;

  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js')
      .then((registration) => {
        // A worker can already be waiting from an earlier visit (the user
        // closed the tab without reloading); `updatefound` won't fire for it.
        if (registration.waiting && navigator.serviceWorker.controller) {
          notifyUpdate(registration);
        }

        registration.addEventListener('updatefound', () => {
          const newWorker = registration.installing;
          if (!newWorker) return;

          newWorker.addEventListener('statechange', () => {
            // With no controller this is the first install, not an update.
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              notifyUpdate(registration);
            }
          });
        });

        // Check for a newer sw.js on every page load.
        registration.update();
      })
      .catch((error) => console.warn('Service worker registration failed:', error));
  });
}
