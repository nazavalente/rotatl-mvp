import { useState } from 'react';
import { X, Volume2, Hand, Coins, ShieldAlert, Bus, MapPin, CheckCircle2 } from 'lucide-react';
import { useModalA11y } from '../hooks/useModalA11y';

export default function MicroletGuideModal({ isOpen, onClose, t }) {
  const [activeTab, setActiveTab] = useState('hailing');
  const [playingAudio, setPlayingAudio] = useState(null);
  const containerRef = useModalA11y(isOpen, onClose);

  if (!isOpen) return null;

  function speakText(text, id) {
    if (!('speechSynthesis' in window)) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.85;
    // Tetum has no browser TTS voice of its own. Brazilian Portuguese reads
    // vowels more fully than European Portuguese (which drops/reduces
    // unstressed vowels), so it comes closer to how Tetum actually sounds.
    utterance.lang = 'pt-BR';

    const bestVoice = pickBestTetumVoice(window.speechSynthesis.getVoices());
    if (bestVoice) utterance.voice = bestVoice;

    setPlayingAudio(id);
    utterance.onend = () => setPlayingAudio(null);
    utterance.onerror = () => setPlayingAudio(null);
    window.speechSynthesis.speak(utterance);
  }

  // Derived from the real Dili microlet route data in src/data/diliMicroletRoutes.js
  // (name, color, and stop order match the source exactly - the loop-closing
  // repeat of the first stop is dropped since it's just where the route restarts).
  const microletLines = [
    { num: '1', color: '#dc2626', stops: ['Terminal Mota Ulun Becora', 'Dili Convention Center'] },
    { num: '2', color: '#166534', stops: ['Terminal Mota Ulun Becora', 'Guido Valadares National Hospital', 'Dili Convention Center'] },
    { num: '3', color: '#22c55e', stops: ['Ponte Presidente BJ Habibie', 'Guido Valadares National Hospital', 'Rotunda R. Abilio Monteiro', 'Timor Plaza Hotel & Apartments', 'Mercado de Manleuana', 'Timor Plaza Hotel & Apartments', 'Hotel Timor', 'Palacio Beach'] },
    { num: '4', color: '#2563eb', stops: ['Ponte Presidente BJ Habibie', 'Guido Valadares National Hospital', 'Dili Convention Center', 'Taibesi Market', 'Centro Nacional Chega!', 'Immigration Office', 'Rotunda R. Abilio Monteiro', 'Hotel Timor', 'Palacio Beach', 'Largo de Lecidere'] },
    { num: '5', color: '#f9a8d4', stops: ['Dili Convention Center', 'Centro Nacional Chega!', 'Immigration Office', 'BAIRO PITE', 'Lisbutak Chapel', 'Rotunda R. Abilio Monteiro', 'ETO Tower / Colmera transfer'] },
    { num: '6', color: '#ec4899', stops: ['Hotel Timor', 'Immaculate Conception Cathedral', 'Delta II / Fomentu / Comoro roundabout', 'Rotunda R. Abilio Monteiro'] },
    { num: '7', color: '#be185d', stops: ['Rotunda R. Abilio Monteiro', 'Hotel Timor', 'Dili Convention Center', 'Taibesi Market', 'Santa Cruz Cemetery', 'Immaculate Conception Cathedral'] },
    { num: '8', color: '#64748b', stops: ['Becora Professional Technical School', 'Taibesi Market', 'Centro Nacional Chega!', 'Immigration Office', 'Dili Convention Center', 'Taibesi Market'] },
    { num: '9', color: '#1e3a8a', stops: ['Hotel Timor', 'Dili Convention Center', 'Centro Nacional Chega!', 'Immigration Office', 'Immaculate Conception Cathedral', 'Rotunda R. Abilio Monteiro', 'Timor Plaza Hotel & Apartments', 'Statua Presidente Nicolau Lobato', 'Dili Harbor Lighthouse'] },
    { num: '10', color: '#94a3b8', stops: ['Uma Adat Sao Paulo II', 'Statua Presidente Nicolau Lobato', 'Timor Plaza Hotel & Apartments', 'Hotel Timor', 'Largo de Lecidere', 'Ponte Presidente BJ Habibie', 'Rotunda R. Abilio Monteiro', 'ETO Tower / Colmera transfer', 'Timor Plaza Hotel & Apartments'] },
    { num: '11', color: '#0284c7', stops: ['Statua Presidente Nicolau Lobato', 'Timor Plaza Hotel & Apartments', 'Mercado de Manleuana', 'Timor Plaza Hotel & Apartments', 'Ministeriu Agrikultura no Peskas', 'Uma Adat Sao Paulo II'] },
    { num: '12', color: '#38bdf8', stops: ['Ponte Presidente BJ Habibie', 'Areia Branca Beach', 'Cristo Rei', 'Guido Valadares National Hospital', 'Largo de Lecidere'] },
    { num: '13', color: '#eab308', stops: ['Timor Plaza Hotel & Apartments', 'Mercado de Manleuana', 'Comoro River extension start', 'Mota Ikun Comoro'] },
  ];

  const tetumPhrases = [
    { id: 'para', phrase: 'Para lai, maun!', translation: t('microletPhraseParaTranslation'), context: t('microletPhraseParaContext') },
    { id: 'hira', phrase: 'Hira maun?', translation: t('microletPhraseHiraTranslation'), context: t('microletPhraseHiraContext') },
    { id: 'cristo', phrase: "Ha'u hakarak ba Cristo Rei.", translation: t('microletPhraseCristoTranslation'), context: t('microletPhraseCristoContext') },
    { id: 'taibesi', phrase: "Microlet ne'e ba Taibesi?", translation: t('microletPhraseTaibesiTranslation'), context: t('microletPhraseTaibesiContext') },
    { id: 'obrigadu', phrase: 'Obrigadu barak!', translation: t('microletPhraseObrigaduTranslation'), context: t('microletPhraseObrigaduContext') },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm animate-fade-in">
      <div
        ref={containerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="microlet-modal-title"
        tabIndex={-1}
        className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-white/40 bg-white shadow-2xl outline-none"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-gradient-to-r from-red-700 via-primary to-slate-900 p-5 text-white">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white/20 backdrop-blur">
              <Bus size={22} className="text-yellow-300" />
            </div>
            <div>
              <h2 id="microlet-modal-title" className="text-lg font-black tracking-tight sm:text-xl">{t('microletModalTitle')}</h2>
              <p className="text-xs text-red-100">{t('microletModalSubtitle')}</p>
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

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-100 bg-slate-50 px-4 pt-3">
          <TabButton
            active={activeTab === 'hailing'}
            onClick={() => setActiveTab('hailing')}
            icon={Hand}
            label={t('microletTabHowToRide')}
          />
          <TabButton
            active={activeTab === 'lines'}
            onClick={() => setActiveTab('lines')}
            icon={Bus}
            label={t('microletTabKeyLines')}
          />
          <TabButton
            active={activeTab === 'phrases'}
            onClick={() => setActiveTab('phrases')}
            icon={Volume2}
            label={t('microletTabPhrases')}
          />
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {activeTab === 'hailing' && (
            <div className="space-y-5">
              <div className="rounded-2xl bg-amber-50 border border-amber-200/80 p-4 text-amber-950">
                <div className="flex items-start gap-3">
                  <ShieldAlert size={20} className="shrink-0 text-amber-600 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm">{t('microletNoFixedStopsTitle')}</h4>
                    <p className="mt-1 text-xs leading-5">
                      {t('microletNoFixedStopsText')}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <StepCard
                  step="1"
                  title={t('microletStep1Title')}
                  desc={t('microletStep1Desc')}
                  icon={Hand}
                  color="bg-red-50 text-red-700 border-red-200"
                />
                <StepCard
                  step="2"
                  title={t('microletStep2Title')}
                  desc={t('microletStep2Desc')}
                  icon={Coins}
                  color="bg-emerald-50 text-emerald-700 border-emerald-200"
                />
                <StepCard
                  step="3"
                  title={t('microletStep3Title')}
                  desc={t('microletStep3Desc')}
                  icon={CheckCircle2}
                  color="bg-blue-50 text-blue-700 border-blue-200"
                />
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <h4 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                  <Coins size={17} className="text-emerald-600" />
                  {t('microletCurrencyEtiquetteTitle')}
                </h4>
                <ul className="mt-2 space-y-1.5 text-xs text-slate-600 list-disc list-inside">
                  <li>{t('microletCurrencyTip1')}</li>
                  <li>{t('microletCurrencyTip2')}</li>
                  <li>{t('microletCurrencyTip3')}</li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'lines' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-500">
                {t('microletLinesIntro')}
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {microletLines.map((line) => (
                  <div key={line.num} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                    <div
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-base font-black text-white shadow"
                      style={{ background: line.color }}
                    >
                      {line.num}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="font-bold text-slate-950 text-sm">Microlet {line.num}</h4>
                      <p className="text-xs text-slate-600 mt-0.5">
                        <span className="font-semibold text-slate-500">{t('passesVia')}</span> {line.stops.join(' · ')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <h4 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                  <MapPin size={17} className="text-primary" />
                  {t('microletTerminalsTitle')}
                </h4>
                <div className="mt-3 space-y-2 text-xs">
                  <div className="rounded-xl bg-white p-3 border border-slate-200">
                    <strong className="text-slate-900">{t('microletTerminalBecoraTitle')}</strong> {t('microletTerminalBecoraDesc')}
                  </div>
                  <div className="rounded-xl bg-white p-3 border border-slate-200">
                    <strong className="text-slate-900">{t('microletTerminalTaibesiTitle')}</strong> {t('microletTerminalTaibesiDesc')}
                  </div>
                  <div className="rounded-xl bg-white p-3 border border-slate-200">
                    <strong className="text-slate-900">{t('microletTerminalTasiToluTitle')}</strong> {t('microletTerminalTasiToluDesc')}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'phrases' && (
            <div className="space-y-3">
              <p className="text-xs text-slate-500">
                {t('microletPhrasesIntro')}
              </p>
              <div className="grid gap-3">
                {tetumPhrases.map((item) => (
                  <div key={item.id} className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm hover:border-primary/50 transition">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-950 text-sm">{item.phrase}</span>
                      </div>
                      <p className="text-xs font-semibold text-primary mt-0.5">{item.translation}</p>
                      <p className="text-[11px] text-slate-400 mt-1">{item.context}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakText(item.phrase, item.id)}
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl border transition ${
                        playingAudio === item.id
                          ? 'bg-primary text-white border-primary animate-pulse'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-primary/10 hover:text-primary'
                      }`}
                      title={t('speakPhrase')}
                      aria-label={`${t('speakPhrase')}: ${item.phrase}`}
                    >
                      <Volume2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex justify-end border-t border-slate-100 bg-slate-50 p-4">
          <button
            onClick={onClose}
            className="rounded-2xl bg-slate-950 px-6 py-2.5 text-xs font-bold text-white hover:bg-slate-800 transition"
          >
            {t('microletGotIt')}
          </button>
        </div>
      </div>
    </div>
  );
}

function pickBestTetumVoice(voices) {
  if (!voices?.length) return null;

  return (
    voices.find((voice) => voice.lang === 'pt-BR') ||
    voices.find((voice) => voice.lang?.toLowerCase().startsWith('pt-br')) ||
    voices.find((voice) => voice.lang?.toLowerCase().startsWith('pt')) ||
    null
  );
}

function TabButton({ active, onClick, icon: Icon, label }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 border-b-2 px-4 py-2.5 text-xs font-bold transition ${
        active
          ? 'border-primary text-primary'
          : 'border-transparent text-slate-500 hover:text-slate-800'
      }`}
    >
      <Icon size={16} />
      <span>{label}</span>
    </button>
  );
}

function StepCard({ step, title, desc, icon: Icon, color }) {
  return (
    <div className={`rounded-2xl border p-4 ${color}`}>
      <div className="flex items-center justify-between">
        <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-xs font-bold shadow-xs">
          {step}
        </span>
        <Icon size={18} />
      </div>
      <h4 className="mt-3 font-bold text-sm">{title}</h4>
      <p className="mt-1 text-xs leading-5 opacity-90">{desc}</p>
    </div>
  );
}
