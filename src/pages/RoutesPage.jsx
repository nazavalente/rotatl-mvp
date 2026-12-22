import { useMemo, useState } from 'react';
import RouteCard from '../components/RouteCard';
import SearchBox from '../components/SearchBox';
import { filterItems } from '../utils/routeEngine';

export default function RoutesPage({ routes, terminals, t }) {
  const [keyword, setKeyword] = useState('');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const filteredRoutes = useMemo(
    () => {
      const base = filterItems(routes, keyword, ['name', 'mode', 'area', 'notes', 'status']);
      if (verifiedOnly) return base.filter((r) => r.verification && r.verification.verified);
      return base;
    },
    [routes, keyword, verifiedOnly]
  );

  return (
    <main className="mx-auto max-w-7xl px-3 py-5 sm:px-4 sm:py-8">
      <section className="mb-5 grid gap-4 md:mb-6 md:grid-cols-[1fr_minmax(280px,420px)] md:items-end">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">{t('routesEyebrow')}</p>
          <h1 className="mt-1 font-display text-2xl font-bold text-slate-950 sm:text-3xl md:text-4xl">{t('routesTitle')}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">{t('routesText')}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <SearchBox value={keyword} onChange={setKeyword} placeholder={t('routesSearch')} t={t} />
          </div>
          <label className="ml-2 flex shrink-0 items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={verifiedOnly}
              onChange={(e) => setVerifiedOnly(e.target.checked)}
              className="h-4 w-4 rounded"
            />
            <span className="text-sm font-medium">{t('operatorVerified')}</span>
          </label>
        </div>
      </section>

      <section className="mb-6">
        <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">{t('transportPoints')}</p>
            <h2 className="text-xl font-bold text-slate-950">{t('terminalsHubs')}</h2>
          </div>
          <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-500 shadow-sm">
            {terminals.length} {t('hubs')}
          </span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {terminals.map((terminal) => (
            <article key={terminal.id} className="rounded-2xl border border-white/70 bg-white/90 p-4 shadow-sm ring-1 ring-slate-900/5 backdrop-blur">
              <p className="text-xs font-semibold uppercase tracking-wide text-primary">{terminal.direction}</p>
              <h3 className="mt-1 font-bold text-slate-950">{terminal.name}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">{terminal.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filteredRoutes.map((route) => (
          <RouteCard key={route.id} route={route} t={t} />
        ))}
      </section>
    </main>
  );
}
