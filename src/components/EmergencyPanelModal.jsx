import { X, ShieldAlert, PhoneCall, Wifi, Sun, Droplet, Zap, AlertTriangle, Hospital } from 'lucide-react';
import { useModalA11y } from '../hooks/useModalA11y';

export default function EmergencyPanelModal({ isOpen, onClose, t }) {
  const containerRef = useModalA11y(isOpen, onClose);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm animate-fade-in">
      <div
        ref={containerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="emergency-modal-title"
        tabIndex={-1}
        className="relative flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-3xl border border-white/40 bg-white shadow-2xl outline-none"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-gradient-to-r from-red-800 via-rose-900 to-slate-900 p-5 text-white">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white/20 backdrop-blur">
              <ShieldAlert size={22} className="text-rose-300" />
            </div>
            <div>
              <h2 id="emergency-modal-title" className="text-lg font-black tracking-tight sm:text-xl">{t('emergencyModalTitle')}</h2>
              <p className="text-xs text-rose-100">{t('emergencyModalSubtitle')}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
            aria-label={t('close')}
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
          {/* Emergency Hotlines Grid */}
          <div>
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500 mb-3">
              {t('emergencyHotlinesTitle')}
            </h4>
            <div className="grid gap-3 sm:grid-cols-3">
              <EmergencyCallCard title={t('emergencyPolice')} number="112 / 113" icon={PhoneCall} color="bg-blue-600" tapLabel={t('emergencyTapToCall')} />
              <EmergencyCallCard title={t('emergencyAmbulance')} number="110" icon={Hospital} color="bg-red-600" tapLabel={t('emergencyTapToCall')} />
              <EmergencyCallCard title={t('emergencyHospital')} number="+670 331 1008" icon={Hospital} color="bg-emerald-600" tapLabel={t('emergencyTapToCall')} />
            </div>
          </div>

          {/* Crocodile & Safety Warnings */}
          <div className="rounded-2xl bg-red-50 border border-red-200 p-4 text-red-950">
            <div className="flex items-start gap-3">
              <AlertTriangle size={22} className="shrink-0 text-red-600 mt-0.5" />
              <div className="text-xs leading-5">
                <strong className="font-bold block text-sm text-red-900">{t('emergencyCrocTitle')}</strong>
                {t('emergencyCrocIntro')} <strong>{t('emergencyCrocWarning')}</strong> {t('emergencyCrocOutro')}
              </div>
            </div>
          </div>

          {/* Essential Travel Tips Grid */}
          <div className="grid gap-3 sm:grid-cols-2">
            <InfoTile
              icon={Wifi}
              title={t('emergencySimTitle')}
              desc={t('emergencySimDesc')}
              color="text-blue-600 bg-blue-50"
            />
            <InfoTile
              icon={Droplet}
              title={t('emergencyWaterTitle')}
              desc={t('emergencyWaterDesc')}
              color="text-cyan-600 bg-cyan-50"
            />
            <InfoTile
              icon={Sun}
              title={t('emergencySunTitle')}
              desc={t('emergencySunDesc')}
              color="text-amber-600 bg-amber-50"
            />
            <InfoTile
              icon={Zap}
              title={t('emergencyPowerTitle')}
              desc={t('emergencyPowerDesc')}
              color="text-purple-600 bg-purple-50"
            />
          </div>
        </div>

        <div className="flex justify-end border-t border-slate-100 bg-slate-50 p-4">
          <button
            onClick={onClose}
            className="rounded-2xl bg-slate-950 px-6 py-2.5 text-xs font-bold text-white hover:bg-slate-800 transition"
          >
            {t('emergencyCloseBtn')}
          </button>
        </div>
      </div>
    </div>
  );
}

function EmergencyCallCard({ title, number, icon: Icon, color, tapLabel }) {
  return (
    <a
      href={`tel:${number.replace(/[^0-9+]/g, '')}`}
      className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs hover:shadow-md transition group"
    >
      <div className="flex items-center justify-between">
        <div className={`grid h-8 w-8 place-items-center rounded-xl ${color} text-white shadow-xs`}>
          <Icon size={16} />
        </div>
        <span className="text-[10px] font-bold uppercase text-slate-400 group-hover:text-primary transition">{tapLabel}</span>
      </div>
      <div className="mt-3">
        <h5 className="font-bold text-xs text-slate-900">{title}</h5>
        <p className="text-sm font-black text-primary mt-0.5">{number}</p>
      </div>
    </a>
  );
}

function InfoTile({ icon: Icon, title, desc, color }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <div className="flex items-center gap-2.5">
        <div className={`grid h-8 w-8 place-items-center rounded-xl ${color}`}>
          <Icon size={17} />
        </div>
        <h5 className="font-bold text-xs text-slate-900">{title}</h5>
      </div>
      <p className="mt-2 text-xs leading-5 text-slate-600">{desc}</p>
    </div>
  );
}
