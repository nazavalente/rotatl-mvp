import { useState } from 'react';
import { CalendarDays, ChevronDown, CircleDollarSign, MapPin, Navigation } from 'lucide-react';
import { formatLastChecked, getLocationAccuracy, getTrustLabel, getTrustTone } from '../utils/trust';
import ImageWithFallback from './ImageWithFallback';

export default function DestinationCard({ destination, onGuide, compact = false, t }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const trustLabel = getTrustLabel(destination, t);
  const trustTone = getTrustTone(destination);
  const hasMoreInfo = Boolean(destination.description && destination.description !== destination.summary);
  const lastChecked = formatLastChecked(destination.verification?.lastChecked);

  return (
    <article className="card-3d-interactive card-3d-shine flex h-full flex-col overflow-hidden rounded-3xl border border-white/80 bg-white/95 shadow-sm ring-1 ring-slate-900/5 backdrop-blur-md">
      {!compact && (
        <div className="relative">
          <ImageWithFallback
            src={destination.imageUrl}
            wikiFile={destination.wikiFile}
            alt={destination.name}
            className="h-40 w-full object-cover sm:h-44"
            credit={destination.imageCredit}
            t={t}
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="space-y-2">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase leading-5 tracking-wide text-primary">{destination.category}</p>
              {destination.entryFee && (
                <span className="rounded-full bg-emerald-100 border border-emerald-300 px-2.5 py-0.5 text-[11px] font-bold text-emerald-900">
                  {destination.entryFee}
                </span>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="w-fit max-w-full rounded-full bg-slate-100 px-3 py-1 text-xs font-medium leading-5 text-slate-600">
                {destination.difficulty}
              </span>
              <span className={`w-fit max-w-full rounded-full px-3 py-1 text-xs font-semibold leading-5 ${trustTone}`}>
                {trustLabel}
              </span>
              {destination.verification?.verified && (
                <span className="w-fit max-w-full rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold leading-5 text-emerald-800">
                  {t('operatorVerified')}
                </span>
              )}
            </div>
          </div>
          <h3 className="break-words text-xl font-bold leading-7 text-slate-950 sm:text-2xl sm:leading-8">
            {destination.name}
          </h3>
        </div>

        <p className="mt-3 break-words text-sm leading-6 text-slate-600">{destination.summary}</p>

        {(destination.bestTime || destination.estimatedCost) && (
          <div className="mt-3 grid gap-2 rounded-2xl bg-secondary/10 p-3 text-xs leading-5 text-slate-700 sm:grid-cols-2">
            {destination.bestTime && (
              <p className="flex items-start gap-2">
                <CalendarDays size={15} className="mt-0.5 shrink-0 text-primary" />
                <span>
                  <span className="font-semibold">{t('bestTimeLabel')}: </span>
                  {destination.bestTime}
                </span>
              </p>
            )}
            {destination.estimatedCost && (
              <p className="flex items-start gap-2">
                <CircleDollarSign size={15} className="mt-0.5 shrink-0 text-primary" />
                <span>
                  <span className="font-semibold">{t('estimatedCostLabel')}: </span>
                  {destination.estimatedCost}
                </span>
              </p>
            )}
          </div>
        )}

        {hasMoreInfo && (
          <div className="mt-3">
            {isExpanded && (
              <p className="break-words text-sm leading-6 text-slate-600">{destination.description}</p>
            )}
            <button
              type="button"
              onClick={() => setIsExpanded((value) => !value)}
              className="mt-2 flex items-center gap-1 text-xs font-semibold text-primary"
            >
              {isExpanded ? t('readLess') : t('readMore')}
              <ChevronDown size={14} className={`transition ${isExpanded ? 'rotate-180' : ''}`} />
            </button>
          </div>
        )}

        <div className="mt-4 flex items-center gap-2 text-sm text-slate-500">
          <MapPin size={16} />
          <span>{destination.municipality}</span>
        </div>

        <p className="mt-2 text-xs font-medium text-slate-500">
          {getLocationAccuracy(destination, t)}
          {lastChecked ? ` · ${t('lastChecked')} ${lastChecked}` : ''}
        </p>

        {destination.sourceUrl && (
          <a
            href={destination.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex text-xs font-semibold text-primary hover:text-teal-800"
          >
            {t('viewDataSource')}
          </a>
        )}

        <div className="mt-auto pt-5">
          <button
            onClick={() => onGuide(destination)}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800"
          >
            <Navigation size={16} />
            {t('guideMeThere')}
          </button>
        </div>
      </div>
    </article>
  );
}
