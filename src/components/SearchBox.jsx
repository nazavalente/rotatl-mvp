import { Search } from 'lucide-react';

export default function SearchBox({ value, onChange, placeholder, t }) {
  return (
    <label className="flex items-center gap-3 rounded-2xl border border-white/70 bg-white/90 px-4 py-3 shadow-sm ring-1 ring-slate-900/5 backdrop-blur">
      <span className="sr-only">{t('search')}</span>
      <Search size={18} className="text-slate-400" />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={placeholder || t('search')}
        className="w-full bg-transparent text-base outline-none placeholder:text-slate-400 sm:text-sm"
      />
    </label>
  );
}
