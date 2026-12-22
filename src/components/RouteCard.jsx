import { useState } from 'react';
import { createPortal } from 'react-dom';
import { BusFront, CircleDollarSign, Clock, Info, MapPin, X } from 'lucide-react';
import { getLocationAccuracy, getTrustLabel, getTrustTone } from '../utils/trust';
import { useModalA11y } from '../hooks/useModalA11y';
import ImageWithFallback from './ImageWithFallback';

export default function RouteCard({ route, t }) {
  const [isStopDetailOpen, setIsStopDetailOpen] = useState(false);
  const [isMobileDetailOpen, setIsMobileDetailOpen] = useState(false);
  const stopDetailRef = useModalA11y(isStopDetailOpen, () => setIsStopDetailOpen(false));
  const visibleStops = route.stops?.slice(0, 5) || [];
  const allStops = route.stops || [];
  const hiddenStopCount = Math.max((route.stops?.length || 0) - visibleStops.length, 0);
  const isMicrolet = String(route.mode || route.type || '').toLowerCase().includes('microlet');
  const microletNumber = route.name?.match(/microlet\s+(\d+)/i)?.[1];

  return (
    <>
      <article className="card-3d-interactive card-3d-shine overflow-hidden rounded-2xl border border-white/80 bg-white/95 shadow-sm ring-1 ring-slate-900/5 backdrop-blur-md">
        {isMicrolet && (
          <div className="relative overflow-hidden p-4 text-white" style={{ background: route.color || '#0f766e' }}>
            <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(135deg,rgba(255,255,255,.35)_25%,transparent_25%,transparent_50%,rgba(255,255,255,.35)_50%,rgba(255,255,255,.35)_75%,transparent_75%,transparent)] [background-size:22px_22px]" />
            <div className="relative flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-white/80">{t('diliMicroletRoute')}</p>
                <p className="mt-1 text-3xl font-black leading-none">{microletNumber ? `No. ${microletNumber}` : 'Microlet'}</p>
              </div>
              <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-white/20 text-white ring-1 ring-white/35">
                <BusFront size={34} />
              </div>
            </div>
          </div>
        )}

        {route.imageUrl && !isMicrolet && (
          <div className="relative h-36 bg-slate-100 sm:h-40">
            <ImageWithFallback
              src={route.imageUrl}
              wikiFile={route.wikiFile}
              alt={route.name}
              className="h-full w-full object-cover"
              credit={route.imageCredit}
              t={t}
            />
            <div className="absolute left-3 top-3 z-30 grid h-10 w-10 place-items-center rounded-2xl text-white shadow-md" style={{ background: route.color || '#0f766e' }}>
              <BusFront size={20} />
            </div>
          </div>
        )}

        <div className="p-4">
          <div className="flex items-start gap-3">
            {!route.imageUrl && !isMicrolet && (
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl text-white" style={{ background: route.color || '#0f766e' }}>
                <BusFront size={20} />
              </div>
            )}
            <div className="min-w-0 flex-1">
              <h3 className="text-base font-bold leading-snug text-slate-950">{route.name}</h3>
              <p className="text-sm capitalize text-slate-500">{String(route.mode || '').replaceAll('_', ' ')}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <span className={`inline-flex max-w-full rounded-full px-3 py-1 text-[11px] font-semibold leading-4 ${getTrustTone(route)}`}>
                  {getTrustLabel(route, t)}
                </span>
                <span className="inline-flex max-w-full rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold leading-4 text-slate-600">
                  {getLocationAccuracy(route, t)}
                </span>
              </div>
              {route.status && <p className="mt-2 text-xs leading-5 text-slate-500">{route.status}</p>}
            </div>
          </div>

          <div className={`${isMobileDetailOpen ? 'grid' : 'hidden'} mt-4 gap-2 text-sm text-slate-600 sm:grid`}>
            {route.via?.length > 0 && (
              <p className="leading-6">
                <span className="font-semibold text-slate-800">{t('passesVia')} </span>
                {route.via.join(' - ')}
              </p>
            )}
            <p className="flex gap-2">
              <CircleDollarSign size={17} className="mt-0.5 shrink-0 text-primary" />
              <span>{route.fare}</span>
            </p>
            <p className="flex gap-2">
              <Clock size={17} className="mt-0.5 shrink-0 text-primary" />
              <span>{route.schedule}</span>
            </p>
            <p className="flex gap-2 leading-6">
              <Info size={17} className="mt-0.5 shrink-0 text-primary" />
              <span>{route.notes}</span>
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileDetailOpen((value) => !value)}
            className="mt-4 flex w-full items-center justify-center rounded-2xl bg-slate-100 px-4 py-2.5 text-xs font-bold text-slate-700 sm:hidden"
          >
            {isMobileDetailOpen ? t('hideRouteDetails') : t('showRouteDetails')}
          </button>

          <div className="mt-4 border-t border-slate-100 pt-3">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{t('mainStops')}</p>
              {allStops.length > 0 && (
                <button
                  type="button"
                  onClick={() => setIsStopDetailOpen(true)}
                  className="text-xs font-semibold text-primary hover:text-teal-800"
                >
                  {t('viewAll')}
                </button>
              )}
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {visibleStops.map((stop) => (
                <span key={`${route.id}-${stop.name}`} className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
                  {stop.name}
                </span>
              ))}
              {hiddenStopCount > 0 && (
                <button
                  type="button"
                  onClick={() => setIsStopDetailOpen(true)}
                  className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500 transition hover:bg-primary/10 hover:text-primary"
                >
                  +{hiddenStopCount} {t('more')}
                </button>
              )}
            </div>
            {route.sourceUrl && (
              <a
                href={route.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex text-xs font-semibold text-primary hover:text-teal-800"
              >
                {t('viewRouteSource')}
              </a>
            )}
            {route.imageSourceUrl && !isMicrolet && (
              <a
                href={route.imageSourceUrl}
                target="_blank"
                rel="noreferrer"
                className="ml-4 mt-4 inline-flex text-xs font-semibold text-slate-400 hover:text-slate-600"
              >
                {route.imageCredit}
              </a>
            )}
          </div>
        </div>
      </article>

      {/* Portal to <body>: a transformed ancestor (page animation, card
          hover) would otherwise pin this "fixed" overlay to that ancestor
          instead of the viewport. */}
      {isStopDetailOpen && createPortal(
        <div
          className="fixed inset-0 z-[80] grid place-items-end bg-slate-950/45 p-0 backdrop-blur-sm sm:place-items-center sm:p-4"
          role="presentation"
          onClick={() => setIsStopDetailOpen(false)}
        >
          <section
            ref={stopDetailRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${route.id}-stops-title`}
            tabIndex={-1}
            className="max-h-[88vh] w-full overflow-hidden rounded-t-3xl bg-white shadow-2xl outline-none sm:max-w-xl sm:rounded-3xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 p-4 sm:p-5">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wide text-primary">{t('routeStops')}</p>
                <h2 id={`${route.id}-stops-title`} className="mt-1 text-lg font-black text-slate-950">
                  {route.name}
                </h2>
                <p className="mt-1 text-sm text-slate-500">{allStops.length} {t('stopsListed')}</p>
              </div>
              <button
                type="button"
                onClick={() => setIsStopDetailOpen(false)}
                aria-label={t('closeRouteStops')}
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200 hover:text-slate-800"
              >
                <X size={18} />
              </button>
            </div>

            {route.via?.length > 0 && (
              <div className="border-b border-slate-100 px-4 py-3 text-sm leading-6 text-slate-600 sm:px-5">
                <span className="font-semibold text-slate-800">{t('passesVia')} </span>
                {route.via.join(' - ')}
              </div>
            )}

            <div className="max-h-[58vh] overflow-y-auto p-4 sm:p-5">
              <ol className="grid gap-2">
                {allStops.map((stop, index) => {
                  const hasCoordinates = Number.isFinite(stop.lat) && Number.isFinite(stop.lng);

                  return (
                    <li key={`${route.id}-detail-${stop.name}-${index}`} className="flex gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-3">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white text-xs font-bold text-primary shadow-sm">
                        {index + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold leading-5 text-slate-800">{stop.name}</p>
                        {hasCoordinates && (
                          <a
                            href={`https://www.google.com/maps?q=${stop.lat},${stop.lng}`}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-teal-800"
                          >
                            <MapPin size={13} />
                            {stop.lat.toFixed(6)}, {stop.lng.toFixed(6)}
                          </a>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </section>
        </div>,
        document.body
      )}
    </>
  );
}
