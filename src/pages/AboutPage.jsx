import { BookOpen, Compass, MapPin, ShieldCheck, Sparkles, Star } from 'lucide-react';

export default function AboutPage({ t }) {
  return (
    <main className="mx-auto max-w-4xl px-3 py-5 sm:px-4 sm:py-8">
      <section className="mb-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">{t('aboutEyebrow')}</p>
        <h1 className="mt-1 font-display text-2xl font-bold text-slate-950 sm:text-3xl md:text-4xl">{t('aboutTitle')}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">{t('aboutIntro')}</p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <AboutCard icon={Compass} title={t('aboutWhatTitle')} text={t('aboutWhatText')} />
        <AboutCard icon={MapPin} title={t('aboutWhoTitle')} text={t('aboutWhoText')} />
        <AboutCard icon={BookOpen} title={t('aboutDataTitle')} text={t('aboutDataText')} />
        <AboutCard icon={Sparkles} title={t('aboutRoadmapTitle')} text={t('aboutRoadmapText')} />
      </section>

      <section className="mt-6 rounded-[1.5rem] border border-white/70 bg-white/90 p-4 shadow-sm ring-1 ring-slate-900/5 backdrop-blur sm:rounded-3xl sm:p-6">
        <div className="flex items-start gap-3">
          <ShieldCheck size={20} className="mt-0.5 shrink-0 text-primary" />
          <div>
            <h2 className="font-display text-lg font-bold text-slate-950">{t('aboutDisclaimerTitle')}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{t('aboutDisclaimerText')}</p>
          </div>
        </div>
      </section>

      <section className="mt-6 flex items-center gap-2 rounded-2xl bg-secondary/10 px-4 py-3 text-xs font-medium leading-5 text-slate-600">
        <Star size={14} className="shrink-0 text-primary" />
        <span>{t('aboutFooterNote')}</span>
      </section>
    </main>
  );
}

function AboutCard({ icon: Icon, title, text }) {
  return (
    <div className="rounded-[1.5rem] border border-white/70 bg-white/90 p-4 shadow-sm ring-1 ring-slate-900/5 backdrop-blur sm:rounded-3xl sm:p-5">
      <div className="grid h-10 w-10 place-items-center rounded-2xl bg-primary/10 text-primary">
        <Icon size={20} />
      </div>
      <h2 className="mt-3 font-display text-base font-bold text-slate-950">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
    </div>
  );
}
