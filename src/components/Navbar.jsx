import { Compass, Map, BusFront, MapPin, Info, Star, Bus, Calculator, ShieldAlert } from 'lucide-react';

const navItems = [
  { id: 'home', labelKey: 'navHome', icon: Compass },
  { id: 'map', labelKey: 'navMap', icon: Map },
  { id: 'destinations', labelKey: 'navDestinations', icon: MapPin },
  { id: 'routes', labelKey: 'navRoutes', icon: BusFront },
  { id: 'about', labelKey: 'navAbout', icon: Info },
];

export default function Navbar({
  activePage,
  language,
  languages,
  onLanguageChange,
  onNavigate,
  onOpenMicroletGuide,
  onOpenBudgetCalculator,
  onOpenEmergencyPanel,
  t,
}) {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-3 py-2.5 sm:px-4 sm:py-3">
        
        {/* Brand Logo & Title */}
        <button
          onClick={() => onNavigate('home')}
          className="flex shrink-0 items-center gap-2.5 text-left transition hover:opacity-90"
        >
          <div className="relative grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-2xl bg-primary text-white shadow-sm transition-transform duration-300 hover:rotate-6 sm:h-11 sm:w-11">
            <span className="absolute right-0 top-0 h-5 w-8 bg-secondary" style={{ clipPath: 'polygon(100% 0, 0 0, 100% 100%)' }} />
            <span className="absolute right-0 top-0 h-3 w-5 bg-dark" style={{ clipPath: 'polygon(100% 0, 0 0, 100% 100%)' }} />
            <Star size={6} className="absolute right-1 top-1 fill-white text-white" />
            <Compass size={22} />
          </div>
          <div className="min-w-0">
            <p className="font-display text-base font-bold tracking-tight text-slate-950 sm:text-lg whitespace-nowrap">RotaTL</p>
            <p className="hidden text-xs font-medium text-slate-500 xl:block whitespace-nowrap">{t('appSubtitle')}</p>
          </div>
        </button>

        {/* Desktop Navigation Links & Tools */}
        <div className="hidden items-center gap-2 lg:flex shrink-0">
          
          {/* Main Navigation Tabs */}
          <nav className="flex items-center gap-1 bg-slate-100/70 p-1 rounded-full border border-slate-200/60">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? 'bg-primary text-white shadow-sm'
                      : 'text-slate-600 hover:bg-white hover:text-slate-950'
                  }`}
                >
                  <Icon size={14} className="shrink-0" />
                  <span className="whitespace-nowrap">{t(item.labelKey)}</span>
                </button>
              );
            })}
          </nav>

          {/* Quick Action Tools */}
          <div className="flex items-center gap-1.5 border-l border-slate-200 pl-2">
            <button
              onClick={onOpenMicroletGuide}
              className="flex shrink-0 items-center gap-1.5 rounded-full bg-red-50 border border-red-200/80 px-2.5 py-1.5 text-xs font-bold text-red-700 hover:bg-red-100 transition whitespace-nowrap"
              title={t('microletGuideBtn')}
            >
              <Bus size={14} className="shrink-0" />
              <span className="whitespace-nowrap hidden xl:inline">{t('navMicroletsShort')}</span>
            </button>

            <button
              onClick={onOpenBudgetCalculator}
              className="flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 px-2.5 py-1.5 text-xs font-bold text-emerald-700 hover:bg-emerald-100 transition whitespace-nowrap"
              title={t('budgetCalculatorBtn')}
            >
              <Calculator size={14} className="shrink-0" />
              <span className="whitespace-nowrap hidden xl:inline">{t('navBudgetShort')}</span>
            </button>

            <button
              onClick={onOpenEmergencyPanel}
              className="flex shrink-0 items-center gap-1.5 rounded-full bg-rose-50 border border-rose-200/80 px-2.5 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100 transition whitespace-nowrap"
              title={t('emergencyBtn')}
            >
              <ShieldAlert size={14} className="shrink-0" />
              <span className="whitespace-nowrap hidden xl:inline">{t('navSafetyShort')}</span>
            </button>
          </div>

          {/* Language Selector */}
          <label className="flex shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600 whitespace-nowrap cursor-pointer hover:bg-slate-200/80 transition">
            <span className="whitespace-nowrap hidden xl:inline">{t('languageLabel')}</span>
            <select
              value={language}
              onChange={(event) => onLanguageChange(event.target.value)}
              className="bg-transparent font-bold text-slate-900 outline-none cursor-pointer text-xs"
            >
              {languages.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.shortLabel}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {/* Mobile Navigation Sub-Bar */}
      <div className="border-t border-slate-100 bg-white/95 px-2 py-1.5 lg:hidden">
        <div className="mx-auto flex items-center justify-between gap-2 max-w-7xl">
          
          <nav className="flex min-w-0 items-center gap-1 overflow-x-auto no-scrollbar py-0.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex shrink-0 items-center gap-1 rounded-xl px-2.5 py-1.5 text-[11px] font-bold whitespace-nowrap transition ${
                    isActive ? 'bg-primary/10 text-primary' : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Icon size={14} className="shrink-0" />
                  <span className="whitespace-nowrap">{t(item.labelKey)}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5">
            <label className="flex shrink-0 items-center gap-1 rounded-full border border-slate-200 bg-white px-2 py-1 text-[11px] font-bold text-slate-700 shadow-sm cursor-pointer whitespace-nowrap">
              <select
                value={language}
                onChange={(event) => onLanguageChange(event.target.value)}
                aria-label={t('languageLabel')}
                className="bg-transparent font-bold text-slate-900 outline-none cursor-pointer"
              >
                {languages.map((item) => (
                  <option key={item.code} value={item.code}>
                    {item.shortLabel}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
      </div>
    </header>
  );
}
