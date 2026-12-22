import { useMemo, useState } from 'react';
import DestinationCard from '../components/DestinationCard';
import SearchBox from '../components/SearchBox';

export default function DestinationsPage({ destinations, onGuide, t }) {
  const [keyword, setKeyword] = useState('');
  const [selectedMunicipality, setSelectedMunicipality] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const municipalities = useMemo(() => {
    const set = new Set(destinations.map((d) => d.municipality).filter(Boolean));
    return ['all', ...Array.from(set).sort()];
  }, [destinations]);

  const categories = useMemo(() => {
    const set = new Set(destinations.map((d) => d.category).filter(Boolean));
    return ['all', ...Array.from(set).sort()];
  }, [destinations]);

  const filteredDestinations = useMemo(() => {
    return destinations.filter((item) => {
      const matchesMunicipality = selectedMunicipality === 'all' || item.municipality === selectedMunicipality;
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;

      const norm = keyword.trim().toLowerCase();
      const matchesKeyword =
        !norm ||
        ['name', 'category', 'municipality', 'summary', 'transportNote'].some((key) =>
          String(item[key] || '').toLowerCase().includes(norm)
        );

      return matchesMunicipality && matchesCategory && matchesKeyword;
    });
  }, [destinations, keyword, selectedMunicipality, selectedCategory]);

  return (
    <main className="mx-auto max-w-7xl px-3 py-5 sm:px-4 sm:py-8 space-y-6">
      <section className="grid gap-4 md:grid-cols-[1fr_minmax(280px,420px)] md:items-end">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">{t('destinationsEyebrow')}</p>
          <h1 className="mt-1 font-display text-2xl font-bold text-slate-950 sm:text-3xl md:text-4xl">{t('destinationsTitle')}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">{t('destinationsText')}</p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="min-w-0 flex-1">
            <SearchBox value={keyword} onChange={setKeyword} placeholder={t('destinationsSearch')} t={t} />
          </div>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="shrink-0 rounded-2xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-primary cursor-pointer"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c === 'all' ? t('allCategories') : c}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Municipality Filter Chips */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">{t('filterByMunicipality')}</span>
          <span className="text-xs text-slate-400">{t('placesFound').replace('{count}', filteredDestinations.length)}</span>
        </div>
        <div className="flex flex-wrap gap-2 overflow-x-auto pb-1">
          {municipalities.map((m) => (
            <button
              key={m}
              onClick={() => setSelectedMunicipality(m)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition whitespace-nowrap border ${
                selectedMunicipality === m
                  ? 'bg-slate-950 text-white border-slate-950 shadow-xs'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              {m === 'all' ? t('allMunicipalities') : m}
            </button>
          ))}
        </div>
      </section>

      {/* Destination Grid */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredDestinations.length > 0 ? (
          filteredDestinations.map((destination) => (
            <DestinationCard key={destination.id} destination={destination} onGuide={onGuide} t={t} />
          ))
        ) : (
          <div className="col-span-full rounded-3xl border border-dashed border-slate-300 p-12 text-center text-slate-500">
            <p className="text-base font-bold text-slate-700">{t('noDestinationsMatch')}</p>
            <p className="text-xs mt-1">{t('noDestinationsHint')}</p>
          </div>
        )}
      </section>
    </main>
  );
}
