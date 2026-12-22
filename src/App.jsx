import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import GuidePanel from './components/GuidePanel';
import MicroletGuideModal from './components/MicroletGuideModal';
import BudgetCalculatorModal from './components/BudgetCalculatorModal';
import EmergencyPanelModal from './components/EmergencyPanelModal';
import AttributionModal from './components/AttributionModal';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import DestinationsPage from './pages/DestinationsPage';
import RoutesPage from './pages/RoutesPage';
import AboutPage from './pages/AboutPage';
import PrivacyPage from './pages/PrivacyPage';
import { getStarterData, loadAppData } from './services/firestoreService';
import { subscribeToServiceWorkerUpdate } from './lib/serviceWorker';
import { lazyWithReload } from './lib/lazyWithReload';
import { getTranslation, languages } from './i18n';
import { localizeDestinations, localizeRoutes, localizeTerminals } from './localizeData';

// Heavy, non-critical code is split out of the main bundle: Leaflet (map),
// Firebase Auth (admin) and three.js (mascot) load only when needed.
const MapPage = lazyWithReload(() => import('./pages/MapPage'));
const AdminPage = lazyWithReload(() => import('./pages/AdminPage'));
const Mascot3DWidget = lazyWithReload(() => import('./components/Mascot3DWidget'));

const LANGUAGE_STORAGE_KEY = 'rotatl-language';
const MASCOT_LOAD_DELAY_MS = 2000;

// localStorage can throw (blocked storage, some in-app browsers); never let
// that crash the app at startup.
function readStoredLanguage() {
  try {
    const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return languages.some((item) => item.code === stored) ? stored : 'en';
  } catch {
    return 'en';
  }
}

function storeLanguage(language) {
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch {
    // Storage unavailable: the choice just won't persist across visits.
  }
}

export default function App() {
  const [activePage, setActivePage] = useState(() => {
    if (window.location.hash === '#admin') {
      window.history.replaceState(null, '', '/admin');
      return 'admin';
    }
    return /^\/admin\/?$/.test(window.location.pathname) ? 'admin' : 'home';
  });
  const [language, setLanguage] = useState(readStoredLanguage);
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [microletGuideOpen, setMicroletGuideOpen] = useState(false);
  const [budgetCalculatorOpen, setBudgetCalculatorOpen] = useState(false);
  const [emergencyPanelOpen, setEmergencyPanelOpen] = useState(false);
  const [attributionModalOpen, setAttributionModalOpen] = useState(false);
  // Render the bundled starter data immediately; Firestore data replaces it
  // when (and if) it arrives, so a slow network never blocks the first view.
  const [appData, setAppData] = useState(getStarterData);
  const [showMascot, setShowMascot] = useState(false);

  const refreshData = useCallback(async () => {
    const data = await loadAppData();
    setAppData(data);
  }, []);

  useEffect(() => {
    storeLanguage(language);
    // Screen readers and browser translation rely on the page language.
    document.documentElement.lang = language;
  }, [language]);

  const [swRegistration, setSwRegistration] = useState(null);
  const reloadRequestedRef = useRef(false);

  useEffect(() => subscribeToServiceWorkerUpdate(setSwRegistration), []);

  useEffect(() => {
    if (!('serviceWorker' in navigator)) return undefined;

    // Reload once the new worker actually takes control, rather than right
    // after posting SKIP_WAITING - activation is async, and reloading too
    // early can still be served by the outgoing worker. Only do this after
    // the user clicked "Reload": on a first visit, the worker's
    // clients.claim() also fires controllerchange, and reloading then would
    // yank the page away from a brand-new visitor.
    function onControllerChange() {
      if (reloadRequestedRef.current) {
        window.location.reload();
      }
    }

    navigator.serviceWorker.addEventListener('controllerchange', onControllerChange);
    return () => navigator.serviceWorker.removeEventListener('controllerchange', onControllerChange);
  }, []);

  function applyServiceWorkerUpdate() {
    reloadRequestedRef.current = true;
    const waitingWorker = swRegistration?.waiting;

    if (waitingWorker) {
      waitingWorker.postMessage({ type: 'SKIP_WAITING' });
    } else {
      // Another tab already activated the new worker; just load the new version.
      window.location.reload();
    }
  }

  useEffect(() => {
    let ignore = false;

    async function loadInitialData() {
      const data = await loadAppData();

      if (!ignore) {
        setAppData(data);
      }
    }

    loadInitialData();

    return () => {
      ignore = true;
    };
  }, []);

  useEffect(() => {
    // The mascot pulls in three.js; load it once the page is idle so it
    // doesn't compete with the first render and data requests.
    const show = () => setShowMascot(true);

    if ('requestIdleCallback' in window) {
      const idleId = window.requestIdleCallback(show, { timeout: MASCOT_LOAD_DELAY_MS * 2 });
      return () => window.cancelIdleCallback(idleId);
    }

    const timeoutId = window.setTimeout(show, MASCOT_LOAD_DELAY_MS);
    return () => window.clearTimeout(timeoutId);
  }, []);

  function handleGuide(destination) {
    setSelectedDestination(destination);
    setActivePage('map');
  }

  const t = (key) => getTranslation(language, key);
  const localizedData = useMemo(
    () => ({
      destinations: localizeDestinations(appData.destinations, language),
      routes: localizeRoutes(appData.routes, language),
      terminals: localizeTerminals(appData.terminals, language),
      source: appData.source,
    }),
    [appData, language]
  );

  const selectedLocalizedDestination = selectedDestination
    ? localizedData.destinations.find((destination) => destination.id === selectedDestination.id) || selectedDestination
    : null;

  function renderPage() {
    let pageContent;
    if (activePage === 'map') {
      pageContent = (
        <MapPage
          destinations={localizedData.destinations}
          routes={localizedData.routes}
          terminals={localizedData.terminals}
          source={localizedData.source}
          selectedDestination={selectedLocalizedDestination}
          onGuide={handleGuide}
          t={t}
        />
      );
    } else if (activePage === 'destinations') {
      pageContent = <DestinationsPage destinations={localizedData.destinations} onGuide={handleGuide} t={t} />;
    } else if (activePage === 'routes') {
      pageContent = <RoutesPage routes={localizedData.routes} terminals={localizedData.terminals} t={t} />;
    } else if (activePage === 'admin') {
      pageContent = <AdminPage onRefresh={refreshData} t={t} />;
    } else if (activePage === 'about') {
      pageContent = <AboutPage t={t} />;
    } else if (activePage === 'privacy') {
      pageContent = <PrivacyPage t={t} />;
    } else {
      pageContent = (
        <HomePage
          destinations={localizedData.destinations}
          routes={localizedData.routes}
          terminals={localizedData.terminals}
          source={localizedData.source}
          onNavigate={setActivePage}
          onGuide={handleGuide}
          onOpenMicroletGuide={() => setMicroletGuideOpen(true)}
          onOpenBudgetCalculator={() => setBudgetCalculatorOpen(true)}
          onOpenEmergencyPanel={() => setEmergencyPanelOpen(true)}
          t={t}
        />
      );
    }

    return (
      <div key={activePage} className="animate-page-3d">
        <Suspense fallback={<PageLoadingFallback t={t} />}>{pageContent}</Suspense>
      </div>
    );
  }

  return (
    <div className="app-shell min-h-screen">
      <div className="flex h-1 w-full" aria-hidden="true">
        <div className="flex-1 bg-primary" />
        <div className="flex-1 bg-secondary" />
        <div className="flex-1 bg-dark" />
      </div>
      <Navbar
        activePage={activePage}
        language={language}
        languages={languages}
        onLanguageChange={setLanguage}
        onNavigate={setActivePage}
        onOpenMicroletGuide={() => setMicroletGuideOpen(true)}
        onOpenBudgetCalculator={() => setBudgetCalculatorOpen(true)}
        onOpenEmergencyPanel={() => setEmergencyPanelOpen(true)}
        t={t}
      />
      {swRegistration && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2">
          <div className="rounded-2xl bg-primary/95 px-4 py-3 text-sm font-semibold text-white shadow-lg">
            {t('updateAvailable')} — <button className="underline" onClick={applyServiceWorkerUpdate}>{t('updateReload')}</button>
          </div>
        </div>
      )}
      {renderPage()}
      <Footer onNavigate={setActivePage} onOpenAttribution={() => setAttributionModalOpen(true)} t={t} />
      <GuidePanel
        destination={selectedLocalizedDestination}
        destinations={localizedData.destinations}
        routes={localizedData.routes}
        onClose={() => setSelectedDestination(null)}
        t={t}
      />
      <MicroletGuideModal
        isOpen={microletGuideOpen}
        onClose={() => setMicroletGuideOpen(false)}
        t={t}
      />
      <BudgetCalculatorModal
        isOpen={budgetCalculatorOpen}
        onClose={() => setBudgetCalculatorOpen(false)}
        t={t}
      />
      <EmergencyPanelModal
        isOpen={emergencyPanelOpen}
        onClose={() => setEmergencyPanelOpen(false)}
        t={t}
      />
      <AttributionModal
        isOpen={attributionModalOpen}
        onClose={() => setAttributionModalOpen(false)}
        t={t}
      />
      {showMascot && (
        <Suspense fallback={null}>
          <Mascot3DWidget
            language={language}
            onOpenMicroletGuide={() => setMicroletGuideOpen(true)}
            t={t}
          />
        </Suspense>
      )}
    </div>
  );
}

function PageLoadingFallback({ t }) {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10" aria-busy="true">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-8 text-slate-700 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">{t('loadingEyebrow')}</p>
      </div>
    </main>
  );
}
