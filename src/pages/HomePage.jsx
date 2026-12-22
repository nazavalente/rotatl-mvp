import { useState } from 'react';
import { ArrowRight, Bus, Calculator, ShieldAlert, MapPin, Sparkles } from 'lucide-react';
import StatCard from '../components/StatCard';
import DestinationCard from '../components/DestinationCard';
import SourceBanner from '../components/SourceBanner';
import { MESSAGE_LIMITS, sendTouristMessage } from '../services/firestoreService';

export default function HomePage({
  destinations,
  routes,
  terminals,
  source,
  onNavigate,
  onGuide,
  onOpenMicroletGuide,
  onOpenBudgetCalculator,
  onOpenEmergencyPanel,
  t,
}) {
  const featured = destinations.slice(0, 6);
  const [touristMessage, setTouristMessage] = useState({ name: '', email: '', message: '' });
  const [messageStatus, setMessageStatus] = useState('');
  const [sendingMessage, setSendingMessage] = useState(false);

  async function handleSendMessage(event) {
    event.preventDefault();
    setSendingMessage(true);
    setMessageStatus('');

    try {
      const { queued } = await sendTouristMessage(touristMessage);
      setTouristMessage({ name: '', email: '', message: '' });
      setMessageStatus(t(queued ? 'messageQueued' : 'messageSent'));
    } catch (error) {
      setMessageStatus(t(error.i18nKey || 'messageErrorSend').replace('{max}', error.max));
    } finally {
      setSendingMessage(false);
    }
  }

  return (
    <main className="mx-auto max-w-7xl px-2.5 py-4 sm:px-4 sm:py-8 space-y-6 sm:space-y-8">
      {/* Hero Section */}
      <section className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div className="relative overflow-hidden rounded-[1.25rem] rotatl-hero-bg p-5 text-white shadow-xl animate-fade-in-up sm:rounded-[2rem] sm:p-8 md:p-12 border border-white/20">
          <div className="absolute right-0 top-0 h-24 w-36 bg-secondary sm:h-32 sm:w-48" style={{ clipPath: 'polygon(100% 0, 0 0, 100% 100%)' }} />
          <div className="absolute right-0 top-0 h-16 w-28 bg-dark sm:h-22 sm:w-36" style={{ clipPath: 'polygon(100% 0, 0 0, 100% 100%)' }} />
          
          <div className="relative max-w-full z-10">
            <p className="max-w-[15rem] text-[11px] font-bold uppercase leading-5 tracking-[0.2em] text-yellow-200 sm:max-w-none sm:text-sm sm:tracking-[0.25em]">{t('heroEyebrow')}</p>
            <h1 className="mt-3 max-w-[20rem] font-display text-[2.1rem] font-black leading-[1.15] text-balance sm:max-w-3xl sm:text-4xl md:text-6xl text-white">
              {t('heroTitle')}
            </h1>
            <p className="mt-4 max-w-[20rem] text-sm leading-7 text-red-50 sm:max-w-2xl sm:text-base md:text-lg md:leading-8 font-medium">
              {t('heroText')}
            </p>

            {/* Quick Explore Category Pills */}
            <div className="mt-6 flex flex-wrap gap-2 pt-2 border-t border-white/15">
              <button
                onClick={() => onNavigate('destinations')}
                className="rounded-full bg-white/10 hover:bg-white/20 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md border border-white/20 transition flex items-center gap-1.5"
              >
                <span>🤿</span> {t('heroPillAtauro')}
              </button>
              <button
                onClick={() => onNavigate('destinations')}
                className="rounded-full bg-white/10 hover:bg-white/20 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md border border-white/20 transition flex items-center gap-1.5"
              >
                <span>⛰️</span> {t('heroPillRamelau')}
              </button>
              <button
                onClick={onOpenMicroletGuide}
                className="rounded-full bg-yellow-400/20 hover:bg-yellow-400/30 px-3 py-1.5 text-xs font-bold text-yellow-300 backdrop-blur-md border border-yellow-400/40 transition flex items-center gap-1.5"
              >
                <span>🚐</span> {t('heroPillMicrolet')}
              </button>
            </div>

            <div className="mt-6 grid gap-3 sm:mt-8 sm:flex sm:flex-row">
              <button
                onClick={() => onNavigate('map')}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-secondary px-5 py-3.5 text-sm font-black text-dark shadow-xl sm:w-auto hover:bg-yellow-400 hover:scale-105 active:scale-95 transition-all duration-300"
              >
                {t('openMap')}
                <ArrowRight size={18} />
              </button>
              <button
                onClick={() => onNavigate('destinations')}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl border border-white/40 bg-white/10 backdrop-blur-md px-5 py-3.5 text-sm font-extrabold text-white sm:w-auto hover:bg-white/20 hover:scale-105 active:scale-95 transition-all duration-300"
              >
                {t('exploreDestinations')}
              </button>
            </div>
          </div>
        </div>

        <div className="grid animate-fade-in-up gap-3 [animation-delay:120ms] sm:gap-4">
          <SourceBanner source={source} t={t} />
          <div className="grid gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-1">
            <StatCard label={t('statDestinations')} value={destinations.length} description={t('statDestinationsDescription')} />
            <StatCard label={t('statRoutes')} value={routes.length} description={t('statRoutesDescription')} />
            <StatCard label={t('statTransportPoints')} value={terminals.length} description={t('statTransportPointsDescription')} />
          </div>
        </div>
      </section>

      {/* Tourist Quick Toolkit Bar */}
      <section className="rounded-3xl border border-slate-200/80 bg-gradient-to-r from-slate-900 via-slate-800 to-red-950 p-5 text-white shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-400/20 px-3 py-1 text-xs font-bold text-yellow-300 border border-yellow-400/30">
              <Sparkles size={13} />
              {t('toolkitBadge')}
            </span>
            <h3 className="mt-2 text-lg font-black tracking-tight sm:text-xl">{t('toolkitTitle')}</h3>
            <p className="text-xs text-slate-300 mt-1 max-w-xl">
              {t('toolkitText')}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              onClick={onOpenMicroletGuide}
              className="flex items-center gap-2 rounded-2xl bg-red-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-red-500 transition"
            >
              <Bus size={16} />
              {t('microletGuideBtn')}
            </button>
            <button
              onClick={onOpenBudgetCalculator}
              className="flex items-center gap-2 rounded-2xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-emerald-500 transition"
            >
              <Calculator size={16} />
              {t('budgetCalculatorBtn')}
            </button>
            <button
              onClick={onOpenEmergencyPanel}
              className="flex items-center gap-2 rounded-2xl bg-rose-700 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-rose-600 transition"
            >
              <ShieldAlert size={16} />
              {t('emergencyBtn')}
            </button>
          </div>
        </div>
      </section>

      <section className="mt-8 sm:mt-10">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">{t('featured')}</p>
            <h2 className="text-2xl font-bold text-slate-950">{t('popularDestinations')}</h2>
          </div>
          <button onClick={() => onNavigate('destinations')} className="text-sm font-bold text-primary">
            {t('viewAll')}
          </button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((destination) => (
            <DestinationCard key={destination.id} destination={destination} onGuide={onGuide} t={t} />
          ))}
        </div>
      </section>

      <section className="mt-8 grid gap-5 rounded-[1.5rem] border border-white/70 bg-white/90 p-4 shadow-sm ring-1 ring-slate-900/5 backdrop-blur sm:mt-10 sm:rounded-[2rem] sm:p-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:p-7">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">{t('helpEyebrow')}</p>
          <h2 className="mt-1 text-2xl font-black text-slate-950">{t('askQuestion')}</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">{t('askQuestionText')}</p>
        </div>

        <form onSubmit={handleSendMessage} className="grid gap-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <ContactInput
              label={t('name')}
              value={touristMessage.name}
              onChange={(value) => setTouristMessage({ ...touristMessage, name: value })}
              maxLength={MESSAGE_LIMITS.name}
              required
            />
            <ContactInput
              label={t('email')}
              type="email"
              value={touristMessage.email}
              onChange={(value) => setTouristMessage({ ...touristMessage, email: value })}
              maxLength={MESSAGE_LIMITS.email}
              required
            />
          </div>
          <label className="grid gap-2 text-sm font-semibold text-slate-700">
            {t('message')}
            <textarea
              value={touristMessage.message}
              onChange={(event) => setTouristMessage({ ...touristMessage, message: event.target.value })}
              rows={4}
              maxLength={MESSAGE_LIMITS.message}
              required
              placeholder={t('messagePlaceholder')}
              className="rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-base font-normal outline-none focus:border-primary sm:text-sm"
            />
          </label>
          <button
            disabled={sendingMessage}
            className="rounded-2xl bg-primary px-4 py-3 text-sm font-bold text-white transition hover:bg-red-800 disabled:opacity-60"
          >
            {sendingMessage ? t('sending') : t('sendQuestion')}
          </button>
          {messageStatus && <p className="rounded-2xl bg-secondary/15 px-4 py-3 text-sm font-semibold text-slate-700">{messageStatus}</p>}
          <p className="text-xs text-slate-400">
            {t('privacyFormNote')}{' '}
            <button type="button" onClick={() => onNavigate('privacy')} className="font-semibold text-primary hover:text-red-800">
              {t('navPrivacy')}
            </button>
          </p>
        </form>
      </section>
    </main>
  );
}

function ContactInput({ label, value, onChange, type = 'text', required = false, maxLength }) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-slate-700">
      {label}
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required={required}
        maxLength={maxLength}
        className="rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-base font-normal outline-none focus:border-primary sm:text-sm"
      />
    </label>
  );
}
