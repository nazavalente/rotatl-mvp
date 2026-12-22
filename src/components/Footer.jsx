import { Compass, Mail, ShieldCheck, Star } from 'lucide-react';

function LinkedinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.83v1.64h.05c.53-1 1.85-2.06 3.8-2.06 4.06 0 4.81 2.67 4.81 6.14V21h-4v-5.6c0-1.34-.02-3.06-1.87-3.06-1.87 0-2.16 1.46-2.16 2.96V21h-4V9Z" />
    </svg>
  );
}

function InstagramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

const socialLinks = [
  { id: 'linkedin', icon: LinkedinIcon, url: 'https://www.linkedin.com/in/nazario-valente/', label: 'LinkedIn' },
  { id: 'instagram', icon: InstagramIcon, url: 'https://www.instagram.com/naza_valente/', label: 'Instagram' },
];

const footerLinks = [
  { id: 'map', labelKey: 'navMap' },
  { id: 'destinations', labelKey: 'navDestinations' },
  { id: 'routes', labelKey: 'navRoutes' },
  { id: 'about', labelKey: 'navAbout' },
];

export default function Footer({ onNavigate, onOpenAttribution, t }) {
  return (
    <footer className="mx-auto mt-10 max-w-7xl px-2.5 pb-6 sm:px-4 sm:pb-8">
      <div className="overflow-hidden rounded-[1.5rem] border border-white/70 bg-white/90 shadow-sm ring-1 ring-slate-900/5 backdrop-blur sm:rounded-3xl">
        <div className="grid gap-5 p-4 sm:p-6 lg:grid-cols-[1.1fr_0.9fr_0.9fr]">
          <div>
            <div className="flex items-center gap-3">
              <div className="relative grid h-11 w-11 place-items-center overflow-hidden rounded-2xl bg-primary text-white shadow-sm transition-transform duration-300 hover:rotate-6">
                <span className="absolute right-0 top-0 h-5 w-8 bg-secondary" style={{ clipPath: 'polygon(100% 0, 0 0, 100% 100%)' }} />
                <span className="absolute right-0 top-0 h-3 w-5 bg-dark" style={{ clipPath: 'polygon(100% 0, 0 0, 100% 100%)' }} />
                <Star size={6} className="absolute right-1 top-1 fill-white text-white" />
                <Compass size={22} />
              </div>
              <div>
                <p className="font-display text-lg font-bold leading-5 tracking-tight text-slate-950">RotaTL</p>
                <p className="text-xs font-semibold text-slate-500">{t('appSubtitle')}</p>
              </div>
            </div>
            <p className="mt-4 max-w-xl text-sm leading-6 text-slate-600">{t('footerText')}</p>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-primary">{t('footerExplore')}</p>
            <div className="mt-3 grid gap-2">
              {footerLinks.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => onNavigate(link.id)}
                  className="w-fit text-sm font-semibold text-slate-600 transition hover:text-primary"
                >
                  {t(link.labelKey)}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-primary">{t('footerTrust')}</p>
            <div className="mt-3 grid gap-3 text-sm leading-6 text-slate-600">
              <p className="flex gap-2">
                <ShieldCheck size={17} className="mt-0.5 shrink-0 text-primary" />
                <span>{t('footerDisclaimer')}</span>
              </p>
              <a
                href="mailto:nazario.valente03@gmail.com"
                className="flex w-fit items-center gap-2 font-semibold text-primary hover:text-red-800"
              >
                <Mail size={16} />
                {t('footerContact')}
              </a>
              <div className="flex items-center gap-2">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.label}
                      className="grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-slate-500 transition duration-200 hover:-translate-y-0.5 hover:bg-primary/10 hover:text-primary"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 px-4 py-3 text-xs font-medium text-slate-400 sm:px-6">
          <span>{t('footerCopyright')}</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className="font-semibold text-slate-400 hover:text-slate-600"
            >
              {t('navPrivacy')}
            </button>
            <button
              type="button"
              onClick={onOpenAttribution}
              className="font-semibold text-primary hover:underline"
            >
              {t('navAttribution')}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
