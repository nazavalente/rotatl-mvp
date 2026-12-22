import { lazy } from 'react';

const RELOAD_FLAG_KEY = 'rotatl-chunk-reload';

function readFlag() {
  try {
    return sessionStorage.getItem(RELOAD_FLAG_KEY) === '1';
  } catch {
    return true; // Can't remember a reload, so don't risk a reload loop.
  }
}

function writeFlag(value) {
  try {
    if (value) sessionStorage.setItem(RELOAD_FLAG_KEY, '1');
    else sessionStorage.removeItem(RELOAD_FLAG_KEY);
  } catch {
    // Storage unavailable.
  }
}

/**
 * React.lazy() that survives deploys: a tab opened before a deploy still
 * references the old hashed chunk files, which no longer exist on the
 * server. On a failed chunk load, reload once to pick up the new build; if
 * it fails again, let the ErrorBoundary show the error.
 */
export function lazyWithReload(importer) {
  return lazy(() =>
    importer()
      .then((module) => {
        writeFlag(false);
        return module;
      })
      .catch((error) => {
        if (readFlag()) throw error;

        writeFlag(true);
        window.location.reload();
        return new Promise(() => {}); // Keep Suspense waiting until the reload.
      })
  );
}
