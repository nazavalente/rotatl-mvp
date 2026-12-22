import { useMemo, useState } from 'react';
import { ExternalLink, Navigation, X, DollarSign, Clock, ShieldAlert, AlertTriangle, Volume2, CheckCircle2 } from 'lucide-react';
import { findRoutesToDestination, getGuideOrigins, getRouteInstruction, getTransferGuide } from '../utils/routeEngine';
import { formatLastChecked, getLocationAccuracy, getTrustLabel, getTrustTone } from '../utils/trust';
import { useModalA11y } from '../hooks/useModalA11y';
import RouteCard from './RouteCard';

export default function GuidePanel({ destination, destinations, routes, onClose, t }) {
  const [originSelection, setOriginSelection] = useState({ destinationId: '', originId: '' });
  const [playingPhrase, setPlayingPhrase] = useState(false);
  const containerRef = useModalA11y(Boolean(destination), onClose);

  const originOptions = useMemo(
    () => getGuideOrigins(destination, destinations || [], routes),
    [destination, destinations, routes]
  );

  if (!destination) return null;

  function speakTetumPhrase(phrase) {
    if ('speechSynthesis' in window && phrase) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(phrase);
      utterance.rate = 0.85;
      utterance.lang = 'pt-PT';
      setPlayingPhrase(true);
      utterance.onend = () => setPlayingPhrase(false);
      utterance.onerror = () => setPlayingPhrase(false);
      window.speechSynthesis.speak(utterance);
    }
  }

  const activeOriginId = originSelection.destinationId === destination.id ? originSelection.originId : '';
  const selectedOrigin = originOptions.find((origin) => origin.id === activeOriginId);
  const transferGuide = getTransferGuide(selectedOrigin, destination, routes, t);
  const matchedRoutes = findRoutesToDestination(destination.id, routes);
  const displayedRoutes = transferGuide?.routes?.length ? transferGuide.routes : matchedRoutes;
  const recommendedRoute = displayedRoutes[0];
  const instructions = transferGuide?.steps || getRouteInstruction(destination, recommendedRoute, t);
  const mapsUrl = isValidLatLng(destination.lat, destination.lng)
    ? `https://www.google.com/maps/search/?api=1&query=${destination.lat},${destination.lng}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(destination.name)}`;
  const trustLabel = getTrustLabel(destination, t);
  const lastChecked = formatLastChecked(destination.verification?.lastChecked);

  return (
    <aside
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-panel-title"
      tabIndex={-1}
      className="fixed inset-x-0 bottom-0 z-[70] max-h-[88dvh] overflow-y-auto rounded-t-[1.5rem] border border-slate-200 bg-white p-3 pb-[calc(env(safe-area-inset-bottom)+1rem)] shadow-2xl outline-none sm:rounded-t-[2rem] sm:p-5 md:inset-y-8 md:left-auto md:right-8 md:w-[430px] md:rounded-[2rem] md:pb-5"
    >
      <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-slate-200 md:hidden" />
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">{t('travelGuidance')}</p>
          <h2 id="guide-panel-title" className="mt-1 text-xl font-bold text-slate-950 sm:text-2xl">{destination.name}</h2>
          <p className="mt-2 text-sm text-slate-500">{destination.transportNote}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={t('closeTravelGuidance')}
          className="rounded-full bg-slate-100 p-2 text-slate-500 hover:bg-slate-200"
        >
          <X size={18} />
        </button>
      </div>

      {/* Quick Details Badges */}
      <div className="mt-3 flex flex-wrap gap-2 text-xs">
        {destination.entryFee && (
          <span className="inline-flex items-center gap-1 rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-1 font-bold text-emerald-800">
            <DollarSign size={13} />
            {destination.entryFee}
          </span>
        )}
        {destination.openingHours && (
          <span className="inline-flex items-center gap-1 rounded-xl bg-blue-50 border border-blue-200 px-3 py-1 font-bold text-blue-800">
            <Clock size={13} />
            {destination.openingHours}
          </span>
        )}
      </div>

      {/* Safety Alert Box */}
      {destination.safetyAlert && (
        <div className="mt-3 rounded-2xl bg-amber-50 border border-amber-200/80 p-3 text-amber-950 text-xs flex items-start gap-2.5">
          <AlertTriangle size={17} className="shrink-0 text-amber-600 mt-0.5" />
          <div>
            <strong className="font-bold block">{t('safetyAlertLabel')}</strong>
            <p className="mt-0.5 leading-4">{destination.safetyAlert}</p>
          </div>
        </div>
      )}

      {/* Tetum Transport Phrase Card */}
      {destination.tetumPhrase && (
        <div className="mt-3 rounded-2xl bg-gradient-to-r from-red-900 to-slate-900 p-3.5 text-white flex items-center justify-between gap-3 shadow-sm">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-yellow-300">{t('tellYourDriverLabel')}</span>
            <p className="text-sm font-bold text-white mt-0.5">"{destination.tetumPhrase}"</p>
          </div>
          <button
            type="button"
            onClick={() => speakTetumPhrase(destination.tetumPhrase)}
            className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl transition ${
              playingPhrase
                ? 'bg-yellow-400 text-slate-950 animate-pulse'
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
            title={t('speakPhrase')}
            aria-label={`${t('speakPhrase')}: ${destination.tetumPhrase}`}
          >
            <Volume2 size={17} />
          </button>
        </div>
      )}

      <a
        href={mapsUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-bold text-white transition hover:bg-slate-800"
      >
        <ExternalLink size={16} />
        {t('openInGoogleMaps')}
      </a>

      <div className="mt-4 rounded-3xl border border-slate-200 bg-slate-50 p-4">
        <div className="flex flex-wrap gap-2">
          <span className={`rounded-full px-3 py-1 text-xs font-bold ${getTrustTone(destination)}`}>
            {trustLabel}
          </span>
          <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-600 ring-1 ring-slate-200">
            {getLocationAccuracy(destination, t)}
          </span>
        </div>
        {destination.facilities && (
          <p className="mt-3 text-xs text-slate-600 font-medium">
            <strong>{t('facilitiesLabel')}:</strong> {destination.facilities}
          </p>
        )}
        {lastChecked && (
          <p className="mt-2 text-xs leading-5 text-slate-500">
            {t('lastChecked')} {lastChecked}
          </p>
        )}
        {destination.sourceUrl && (
          <a
            href={destination.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-red-800"
          >
            <ExternalLink size={13} />
            {t('viewDataSource')}
          </a>
        )}
      </div>

      {originOptions.length > 0 && (
        <div className="mt-5 rounded-3xl border border-slate-200 bg-white p-4">
          <label className="text-xs font-semibold uppercase tracking-wide text-slate-500" htmlFor="guide-origin">
            {t('guideStartPoint')}
          </label>
          <select
            id="guide-origin"
            value={activeOriginId}
            onChange={(event) => setOriginSelection({ destinationId: destination.id, originId: event.target.value })}
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm font-semibold text-slate-800 outline-none transition focus:border-primary focus:bg-white"
          >
            <option value="">{t('guideChooseStart')}</option>
            {originOptions.map((origin) => (
              <option key={origin.id} value={origin.id}>
                {origin.name}
              </option>
            ))}
          </select>
          {transferGuide?.summary && (
            <p className="mt-3 rounded-2xl bg-blue-50 px-3 py-2 text-sm font-semibold leading-6 text-blue-900">
              {transferGuide.summary}
            </p>
          )}
          {selectedOrigin?.routeNames?.length > 0 && (
            <p className="mt-3 text-xs leading-5 text-slate-500">
              {t('guideRoutesPassing').replace('{routes}', selectedOrigin.routeNames.join(', '))}
            </p>
          )}
        </div>
      )}

      <div className="mt-5 rounded-3xl bg-slate-50 p-4">
        <div className="flex items-center gap-2 font-semibold text-slate-950">
          <Navigation size={18} className="text-primary" />
          {t('suggestedSteps')}
        </div>
        <ol className="mt-4 space-y-3">
          {instructions.map((instruction, index) => (
            <li key={instruction} className="flex gap-3 text-sm leading-6 text-slate-700">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary text-xs font-bold text-white">
                {index + 1}
              </span>
              <span>{instruction}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-5 grid gap-4">
        {displayedRoutes.length > 0 ? (
          displayedRoutes.map((route) => <RouteCard key={route.id} route={route} t={t} />)
        ) : (
          <div className="rounded-3xl border border-dashed border-slate-300 p-5 text-sm text-slate-500">
            {t('noRouteConnected')}
          </div>
        )}
      </div>
    </aside>
  );
}

function isValidLatLng(lat, lng) {
  return Number.isFinite(Number(lat)) && Number.isFinite(Number(lng));
}
