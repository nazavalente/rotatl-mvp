import { Lock } from 'lucide-react';

export default function PrivacyPage({ t }) {
  return (
    <main className="mx-auto max-w-3xl px-3 py-5 sm:px-4 sm:py-8">
      <section className="mb-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">{t('privacyEyebrow')}</p>
        <h1 className="mt-1 font-display text-2xl font-bold text-slate-950 sm:text-3xl md:text-4xl">{t('privacyTitle')}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">{t('privacyIntro')}</p>
      </section>

      <section className="rounded-[1.5rem] border border-white/70 bg-white/90 p-4 shadow-sm ring-1 ring-slate-900/5 backdrop-blur sm:rounded-3xl sm:p-6">
        <div className="flex items-start gap-3">
          <Lock size={20} className="mt-0.5 shrink-0 text-primary" />
          <div className="grid gap-4 text-sm leading-6 text-slate-600">
            <div>
              <h2 className="font-display text-base font-bold text-slate-950">{t('privacyWhatTitle')}</h2>
              <p className="mt-1">{t('privacyWhatText')}</p>
            </div>
            <div>
              <h2 className="font-display text-base font-bold text-slate-950">{t('privacyWhereTitle')}</h2>
              <p className="mt-1">{t('privacyWhereText')}</p>
            </div>
            <div>
              <h2 className="font-display text-base font-bold text-slate-950">{t('privacyWhyTitle')}</h2>
              <p className="mt-1">{t('privacyWhyText')}</p>
            </div>
            <div>
              <h2 className="font-display text-base font-bold text-slate-950">{t('privacySharingTitle')}</h2>
              <p className="mt-1">{t('privacySharingText')}</p>
            </div>
            <div>
              <h2 className="font-display text-base font-bold text-slate-950">{t('privacyContactTitle')}</h2>
              <p className="mt-1">
                {t('privacyContactText')}{' '}
                <a href="mailto:nazario.valente03@gmail.com" className="font-semibold text-primary hover:text-red-800">
                  nazario.valente03@gmail.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
