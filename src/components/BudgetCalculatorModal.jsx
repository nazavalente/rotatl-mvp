import { useState } from 'react';
import { X, Calculator, Wallet, CreditCard } from 'lucide-react';
import { useModalA11y } from '../hooks/useModalA11y';

export default function BudgetCalculatorModal({ isOpen, onClose, t }) {
  const [days, setDays] = useState(3);
  const [travelerType, setTravelerType] = useState('backpacker'); // backpacker, moderate, luxury
  const [includeAtauro, setIncludeAtauro] = useState(false);
  const [includeDistricts, setIncludeDistricts] = useState(false);
  const containerRef = useModalA11y(isOpen, onClose);

  if (!isOpen) return null;

  // Real costs in USD in Timor-Leste
  const costPerDay = {
    backpacker: { food: 10, stay: 15, transport: 3 },
    moderate: { food: 25, stay: 45, transport: 12 },
    luxury: { food: 50, stay: 120, transport: 40 },
  };

  const daily = costPerDay[travelerType];
  const baseCost = (daily.food + daily.stay + daily.transport) * days;
  const atauroAddon = includeAtauro ? 60 : 0; // Ferry + local stays
  const districtAddon = includeDistricts ? 40 : 0; // Regional bus + guides
  const grandTotal = baseCost + atauroAddon + districtAddon;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm animate-fade-in">
      <div
        ref={containerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="budget-modal-title"
        tabIndex={-1}
        className="relative flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-3xl border border-white/40 bg-white shadow-2xl outline-none"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-gradient-to-r from-emerald-700 via-teal-800 to-slate-900 p-5 text-white">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white/20 backdrop-blur">
              <Calculator size={22} className="text-emerald-300" />
            </div>
            <div>
              <h2 id="budget-modal-title" className="text-lg font-black tracking-tight sm:text-xl">{t('budgetModalTitle')}</h2>
              <p className="text-xs text-emerald-100">{t('budgetModalSubtitle')}</p>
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
          {/* Cash Warning Banner */}
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200/80 p-4 text-emerald-950">
            <div className="flex items-start gap-3">
              <Wallet size={20} className="shrink-0 text-emerald-700 mt-0.5" />
              <div className="text-xs leading-5">
                <strong className="font-bold block text-sm">{t('budgetCashWarningTitle')}</strong>
                {t('budgetCashWarningText')}
              </div>
            </div>
          </div>

          {/* Interactive Calculator Form */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wide block mb-2">
                {t('budgetTripDuration')}: {days} {days === 1 ? t('budgetDay') : t('budgetDays')}
              </label>
              <input
                type="range"
                min="1"
                max="14"
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wide block mb-2">
                {t('budgetTravelStyle')}
              </label>
              <div className="grid grid-cols-3 gap-2">
                <StyleChip
                  active={travelerType === 'backpacker'}
                  onClick={() => setTravelerType('backpacker')}
                  label={t('budgetStyleBudget')}
                  sub={t('budgetStyleBudgetSub')}
                />
                <StyleChip
                  active={travelerType === 'moderate'}
                  onClick={() => setTravelerType('moderate')}
                  label={t('budgetStyleStandard')}
                  sub={t('budgetStyleStandardSub')}
                />
                <StyleChip
                  active={travelerType === 'luxury'}
                  onClick={() => setTravelerType('luxury')}
                  label={t('budgetStyleComfort')}
                  sub={t('budgetStyleComfortSub')}
                />
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-200">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-800">
                <input
                  type="checkbox"
                  checked={includeAtauro}
                  onChange={(e) => setIncludeAtauro(e.target.checked)}
                  className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 h-4 w-4"
                />
                <span>{t('budgetIncludeAtauro')}</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-800">
                <input
                  type="checkbox"
                  checked={includeDistricts}
                  onChange={(e) => setIncludeDistricts(e.target.checked)}
                  className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 h-4 w-4"
                />
                <span>{t('budgetIncludeDistricts')}</span>
              </label>
            </div>
          </div>

          {/* Budget Result Box */}
          <div className="rounded-2xl bg-slate-900 p-5 text-white shadow-md flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">{t('budgetEstimatedTotal')}</p>
              <div className="mt-1 text-3xl font-black text-white flex items-center">
                <span className="text-emerald-400">$</span>
                {grandTotal}
                <span className="text-xs font-normal text-slate-400 ml-2">{t('budgetUsdTotal')}</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                {t('budgetPerDayAverage').replace('{amount}', `$${Math.round(grandTotal / days)}`)}
              </p>
            </div>
            <div className="text-right text-xs text-slate-300 space-y-1">
              <p>{t('budgetFoodLabel')}: ~${daily.food * days}</p>
              <p>{t('budgetStayLabel')}: ~${daily.stay * days}</p>
              <p>{t('budgetTransportLabel')}: ~${daily.transport * days}</p>
            </div>
          </div>

          {/* Fares Reference Table */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <h4 className="font-bold text-sm text-slate-900 flex items-center gap-2 mb-3">
              <CreditCard size={17} className="text-emerald-600" />
              {t('budgetFaresTitle')}
            </h4>
            <div className="divide-y divide-slate-100 text-xs">
              <FareRow title={t('budgetFareMicroletTitle')} price="$0.25 USD" note={t('budgetFareMicroletNote')} />
              <FareRow title={t('budgetFareTaxiTitle')} price="$3 – $5 USD" note={t('budgetFareTaxiNote')} />
              <FareRow title={t('budgetFareIntercityTitle')} price="$4 – $6 USD" note={t('budgetFareIntercityNote')} />
              <FareRow title={t('budgetFareFerryTitle')} price="$5 – $10 USD" note={t('budgetFareFerryNote')} />
              <FareRow title={t('budgetFareFastBoatTitle')} price="$25 – $40 USD" note={t('budgetFareFastBoatNote')} />
            </div>
          </div>
        </div>

        <div className="flex justify-end border-t border-slate-100 bg-slate-50 p-4">
          <button
            onClick={onClose}
            className="rounded-2xl bg-slate-950 px-6 py-2.5 text-xs font-bold text-white hover:bg-slate-800 transition"
          >
            {t('budgetCloseBtn')}
          </button>
        </div>
      </div>
    </div>
  );
}

function StyleChip({ active, onClick, label, sub }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-xl p-2.5 text-left border transition ${
        active
          ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
      }`}
    >
      <div className="font-bold text-xs">{label}</div>
      <div className={`text-[10px] ${active ? 'text-emerald-100' : 'text-slate-400'}`}>{sub}</div>
    </button>
  );
}

function FareRow({ title, price, note }) {
  return (
    <div className="py-2 flex items-center justify-between gap-2">
      <div>
        <span className="font-semibold text-slate-900">{title}</span>
        <span className="block text-[11px] text-slate-400">{note}</span>
      </div>
      <span className="font-bold text-emerald-700 text-sm whitespace-nowrap">{price}</span>
    </div>
  );
}
