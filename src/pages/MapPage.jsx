import { useMemo, useState } from 'react';
import MapView from '../components/MapView';
import SearchBox from '../components/SearchBox';
import SourceBanner from '../components/SourceBanner';
import ImageWithFallback from '../components/ImageWithFallback';
import { MapPin, Navigation, Route, TrainFront } from 'lucide-react';

export default function MapPage({ destinations, routes, terminals, source, selectedDestination, onGuide, t }) {
  const [keyword, setKeyword] = useState('');
  const [category, setCategory] = useState('all');
  const [transportMode, setTransportMode] = useState('all');
  const normalizedKeyword = keyword.trim().toLowerCase();
  const categories = useMemo(
    () => ['all', ...new Set(destinations.map((destination) => destination.category).filter(Boolean).sort())],
    [destinations]
  );
  const transportModes = useMemo(
    () => [
      'all',
      ...new Set(
        routes
          .map((route) => getTransportModeLabel(route))
          .filter(Boolean)
          .sort()
      ),
    ],
    [routes]
  );
  const filteredDestinations = useMemo(
    () =>
      destinations.filter((destination) => {
        const matchesCategory = category === 'all' || destination.category === category;
        const matchesKeyword =
          !normalizedKeyword ||
          ['name', 'category', 'municipality', 'summary'].some((key) =>
            String(destination[key] || '').toLowerCase().includes(normalizedKeyword)
          );

        return matchesCategory && matchesKeyword;
      }),
    [category, destinations, normalizedKeyword]
  );
  const filteredDestinationIds = useMemo(
    () => new Set(filteredDestinations.map((destination) => destination.id)),
    [filteredDestinations]
  );
  const filteredRoutes = useMemo(
    () =>
      routes.filter((route) => {
        const modeLabel = getTransportModeLabel(route);
        const matchesMode = transportMode === 'all' || modeLabel === transportMode;
        const routeMatchesKeyword =
          !normalizedKeyword ||
          ['name', 'mode', 'area', 'notes', 'status'].some((key) =>
            String(route[key] || '').toLowerCase().includes(normalizedKeyword)
          );
        const connectsToVisibleDestination = route.connectedDestinationIds?.some((id) => filteredDestinationIds.has(id));

        return matchesMode && (routeMatchesKeyword || connectsToVisibleDestination);
      }),
    [filteredDestinationIds, normalizedKeyword, routes, transportMode]
  );
  const featuredDestinations = selectedDestination
    ? [selectedDestination, ...filteredDestinations.filter((destination) => destination.id !== selectedDestination.id)].slice(0, 4)
    : filteredDestinations.slice(0, 4);

  return (
    <main className="mx-auto grid max-w-7xl gap-3 px-2.5 py-2.5 sm:gap-4 sm:px-4 sm:py-4 lg:grid-cols-[minmax(0,1fr)_320px]">
      <section className="min-w-0">
        <div className="mb-2.5 grid gap-3 rounded-[1.25rem] border border-white/70 bg-white/90 p-3 shadow-sm ring-1 ring-slate-900/5 backdrop-blur sm:mb-3 sm:rounded-3xl sm:p-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="font-display text-lg font-bold text-slate-950 sm:text-2xl md:text-3xl">{t('mapTitle')}</h1>
              <p className="mt-1 hidden max-w-2xl text-xs leading-5 text-slate-600 sm:block sm:text-sm sm:leading-6">{t('mapText')}</p>
            </div>

            <div className="grid grid-cols-3 gap-1.5 text-center text-[11px] text-slate-600 sm:min-w-72 sm:gap-2 sm:text-xs">
              <MapStat icon={MapPin} value={filteredDestinations.length} label={t('places')} />
              <MapStat icon={Route} value={filteredRoutes.length} label={t('statRoutes')} />
              <MapStat icon={TrainFront} value={terminals.length} label={t('hubs')} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_220px_190px]">
            <SearchBox value={keyword} onChange={setKeyword} placeholder={t('mapSearch')} t={t} />
            <FilterSelect label={t('categoryFilter')} value={category} onChange={setCategory}>
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item === 'all' ? t('allCategories') : item}
                </option>
              ))}
            </FilterSelect>
            <FilterSelect label={t('transportFilter')} value={transportMode} onChange={setTransportMode}>
              {transportModes.map((item) => (
                <option key={item} value={item}>
                  {item === 'all' ? t('allTransport') : item}
                </option>
              ))}
            </FilterSelect>
          </div>
        </div>

        <MapView
          destinations={filteredDestinations}
          routes={filteredRoutes}
          terminals={terminals}
          selectedDestination={selectedDestination}
          onGuide={onGuide}
          t={t}
        />
      </section>

      <aside className="grid content-start gap-3 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto lg:pr-1">
        <SourceBanner source={source} t={t} />

        <section className="rounded-[1.5rem] border border-white/70 bg-white/90 p-3 shadow-sm ring-1 ring-slate-900/5 backdrop-blur sm:rounded-3xl sm:p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{t('guide')}</p>
              <h2 className="text-lg font-black text-slate-950">{t('topPlaces')}</h2>
            </div>
            <p className="max-w-28 text-right text-xs font-semibold leading-4 text-slate-500">{t('tapGuide')}</p>
          </div>

          <div className="mt-4 grid gap-3">
            {featuredDestinations.length > 0 ? featuredDestinations.map((destination) => (
              <article key={destination.id} className="group overflow-hidden rounded-2xl border border-slate-100 bg-slate-50">
                <div className="flex gap-3 p-2">
                  <ImageWithFallback
                    src={destination.imageUrl}
                    wikiFile={destination.wikiFile}
                    alt={destination.name}
                    className="h-20 w-24 flex-none rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1 py-1">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-primary">
                      {destination.category}
                    </p>
                    <h3 className="mt-1 text-sm font-black leading-5 text-slate-950">{destination.name}</h3>
                    <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                      <MapPin size={13} className="shrink-0" />
                      <span>{destination.municipality}</span>
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onGuide(destination)}
                  className="flex w-full items-center justify-center gap-2 border-t border-slate-100 bg-white px-3 py-2 text-xs font-bold text-primary transition group-hover:bg-primary group-hover:text-white"
                >
                  <Navigation size={14} />
                  {t('guideMeThere')}
                </button>
              </article>
            )) : (
              <p className="rounded-2xl border border-dashed border-slate-200 p-4 text-sm leading-6 text-slate-500">
                {t('noMapResults')}
              </p>
            )}
          </div>
        </section>
      </aside>
    </main>
  );
}

function MapStat({ icon: Icon, value, label }) {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-white to-secondary/10 px-2 py-2 ring-1 ring-slate-900/5 sm:px-3">
      <Icon className="mx-auto text-primary" size={15} />
      <span className="mt-1 block text-base font-black leading-none text-slate-950 sm:text-lg">{value}</span>
      <span className="block truncate">{label}</span>
    </div>
  );
}

function FilterSelect({ label, value, onChange, children }) {
  return (
    <label className="grid gap-1 text-xs font-semibold text-slate-500">
      {label}
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-12 w-full rounded-2xl border border-white/70 bg-white/90 px-4 py-2 text-sm font-semibold text-slate-800 shadow-sm outline-none ring-1 ring-slate-900/5 focus:border-primary"
      >
        {children}
      </select>
    </label>
  );
}

function getTransportModeLabel(route) {
  const mode = String(route.mode || route.type || '').toLowerCase();

  if (mode.includes('microlet')) return 'Microlet';
  if (mode.includes('ferry') || mode.includes('boat')) return 'Ferry / boat';
  if (mode.includes('intercity') || mode.includes('bus')) return 'Intercity bus';
  if (mode.includes('4wd') || mode.includes('private')) return 'Private / 4WD';
  return 'Other';
}
