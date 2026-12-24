import { useState } from 'react';
import { Landmark, Building2, Info, ShieldCheck, Calculator } from 'lucide-react';
import type { Lang } from '../i18n/config';
import {
  calculateKaCourtFee,
  calculateReraDelayInterest,
  type KaSuitType
} from '../data/kaCourtFeeReraEngine';

interface KaCourtFeeReraPanelProps {
  lang: Lang;
}

const formatInr = (val: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(Math.round(val));

export function KaCourtFeeReraPanel({ lang }: KaCourtFeeReraPanelProps) {
  const isKn = lang === 'kn';
  const [mode, setMode] = useState<'court-fee' | 'rera'>('court-fee');

  // Karnataka Court Fee state
  const [suitType, setSuitType] = useState<KaSuitType>('ad-valorem');
  const [claimValue, setClaimValue] = useState('1000000');

  // RERA Delay Interest state
  const [amountPaid, setAmountPaid] = useState('4500000');
  const [promisedDate, setPromisedDate] = useState('2024-06-30');
  const [actualDate, setActualDate] = useState('2026-12-21');
  const [sbiMclr, setSbiMclr] = useState('8.7');

  const feeRes = calculateKaCourtFee({
    suitType,
    claimValue: Number(claimValue) || 0
  });

  const reraRes = calculateReraDelayInterest({
    amountPaid: Number(amountPaid) || 0,
    promisedDate,
    actualOrTodayDate: actualDate,
    sbiMclrPercent: Number(sbiMclr) || 8.7
  });

  return (
    <div className="space-y-4">
      {/* Mode Switcher */}
      <div className="grid grid-cols-2 gap-2.5 max-w-xl">
        <button
          type="button"
          aria-pressed={mode === 'court-fee'}
          onClick={() => setMode('court-fee')}
          className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition ${
            mode === 'court-fee'
              ? 'bg-gold-500 text-navy-950 border-gold-300 shadow'
              : 'bg-navy-950/75 text-ivory/85 border-gold-500/25 hover:border-gold-400/55'
          }`}
        >
          <Landmark className="w-4 h-4 shrink-0" />
          {isKn ? 'ಕರ್ನಾಟಕ ಕೋರ್ಟ್ ಶುಲ್ಕ' : 'KA Court Fee'}
        </button>
        <button
          type="button"
          aria-pressed={mode === 'rera'}
          onClick={() => setMode('rera')}
          className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition ${
            mode === 'rera'
              ? 'bg-gold-500 text-navy-950 border-gold-300 shadow'
              : 'bg-navy-950/75 text-ivory/85 border-gold-500/25 hover:border-gold-400/55'
          }`}
        >
          <Building2 className="w-4 h-4 shrink-0" />
          {isKn ? 'RERA ವಿಳಂಬ ಬಡ್ಡಿ' : 'RERA Delay Interest'}
        </button>
      </div>

      {mode === 'court-fee' ? (
        <div className="grid lg:grid-cols-12 gap-5 items-start">
          {/* Left: Court Fee Inputs */}
          <div className="lg:col-span-7 surface-panel p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
              <div className="w-full flex-1 min-w-0 space-y-1">
                <h3 className="flex items-center gap-2 text-base font-bold text-gold-300 leading-[1.65] break-words">
                  <Landmark className="w-4 h-4 text-gold-400 shrink-0" />
                  {isKn
                    ? 'ಕರ್ನಾಟಕ ಸಿವಿಲ್ ಕೋರ್ಟ್ ಶುಲ್ಕ ಕ್ಯಾಲ್ಕುಲೇಟರ್'
                    : 'Karnataka Civil Court Fee Calculator'}
                </h3>
                <p className="text-xs text-slateMuted">
                  {isKn
                    ? 'ಕರ್ನಾಟಕ ಕೋರ್ಟ್ ಶುಲ್ಕ ಕಾಯ್ದೆ, 1958 ರ ಪ್ರಕಾರ ದಾವೆ ಶುಲ್ಕ ಹಾಗೂ ಲೋಕ ಅದಾಲತ್ ಮರುಪಾವತಿ ಅಂದಾಜು.'
                    : 'Estimate Ad Valorem, Partition, and Injunction court fees under the Karnataka Court-Fees Act, 1958.'}
                </p>
              </div>
              <span className="self-start shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-[11px] font-semibold text-emerald-300">
                <ShieldCheck className="w-3.5 h-3.5" />
                Sec. 66 Refund
              </span>
            </div>

            <div className="grid sm:grid-cols-3 gap-2">
              {(
                [
                  ['ad-valorem', 'ಹಣ ವಸೂಲಾತಿ / ಸಿವಿಲ್ ದಾವೆ', 'Money / Ad Valorem Suit'],
                  ['partition-joint', 'ವಿಭಾಗ ದಾವೆ (Sec. 35(2))', 'Partition (Joint Possession)'],
                  ['injunction-bare', 'ತಡೆಯಾಜ್ಞೆ (Sec. 26(c))', 'Bare Injunction']
                ] as const
              ).map(([id, kn, en]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={suitType === id}
                  onClick={() => setSuitType(id)}
                  className={`px-3 py-2.5 rounded-xl text-xs font-semibold text-left border transition ${
                    suitType === id
                      ? 'bg-gold-500 text-navy-950 border-gold-300 shadow'
                      : 'bg-navy-950/70 text-ivory/85 border-gold-500/20 hover:border-gold-400/50'
                  }`}
                >
                  {isKn ? kn : en}
                </button>
              ))}
            </div>

            <label className="block space-y-1.5 text-xs">
              <span className="font-semibold text-gold-200">
                {isKn ? 'ದಾವೆಯ ಮೌಲ್ಯ / ಕ್ಲೈಮ್ ಮೊತ್ತ (₹ INR)' : 'Suit Valuation / Claim Amount (₹ INR)'}
              </span>
              <input
                type="number"
                min="0"
                step="50000"
                value={claimValue}
                onChange={(e) => setClaimValue(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-navy-950/80 border border-gold-500/30 text-ivory focus:outline-none focus:border-gold-400"
              />
            </label>
          </div>

          {/* Right: Live Court Fee Output */}
          <div className="lg:col-span-5 lg:sticky lg:top-20 surface-panel p-5 sm:p-6 space-y-4">
            <div className="border-b border-gold-500/20 pb-3">
              <h4 className="flex items-center gap-2 text-sm sm:text-base font-bold text-gold-300">
                <Calculator className="w-4 h-4 text-gold-400" />
                {isKn ? 'ಅಂದಾಜು ಕೋರ್ಟ್ ಶುಲ್ಕ ವಿವರ' : 'Estimated Court Fee Summary'}
              </h4>
              <p className="text-[11px] font-semibold text-emerald-300 mt-0.5">
                {isKn ? feeRes.statutoryRefKn : feeRes.statutoryRefEn}
              </p>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between p-3 rounded-xl bg-navy-950/65 border border-gold-500/25">
                <span className="text-ivory/85 font-medium">
                  {isKn ? 'ಪಾವತಿಸಬೇಕಾದ ಕೋರ್ಟ್ ಶುಲ್ಕ' : 'Payable Court Fee'}
                </span>
                <span className="text-base font-bold text-gold-300">{formatInr(feeRes.courtFee)}</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-navy-950/65 border border-emerald-500/25">
                <span className="text-ivory/85 font-medium">
                  {isKn ? 'ಲೋಕ ಅದಾಲತ್ / ಮಧ್ಯಸ್ಥಿಕೆ ಮರುಪಾವತಿ (100%)' : 'Lok Adalat / Mediation Refund (100%)'}
                </span>
                <span className="text-sm font-bold text-emerald-300">{formatInr(feeRes.lokAdalatRefund)}</span>
              </div>

              <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-navy-950/45 border border-gold-500/15">
                <span className="text-slateMuted">{isKn ? 'ಪರಿಣಾಮಕಾರಿ ದರ' : 'Effective Rate'}</span>
                <span className="font-semibold text-ivory">{feeRes.effectivePercent.toFixed(2)}%</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-navy-950/60 border border-gold-500/20 flex items-start gap-2 text-[11.5px] text-slateMuted leading-relaxed">
              <Info className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
              <p className="text-ivory/90">{isKn ? feeRes.slabSummaryKn : feeRes.slabSummaryEn}</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-5 items-start">
          {/* Left: RERA Inputs */}
          <div className="lg:col-span-7 surface-panel p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
              <div className="w-full flex-1 min-w-0 space-y-1">
                <h3 className="flex items-center gap-2 text-base font-bold text-gold-300 leading-[1.65] break-words">
                  <Building2 className="w-4 h-4 text-gold-400 shrink-0" />
                  {isKn
                    ? 'ಕರ್ನಾಟಕ RERA ವಿಳಂಬ ಬಡ್ಡಿ ಕ್ಯಾಲ್ಕುಲೇಟರ್'
                    : 'Karnataka RERA Delay Interest Calculator'}
                </h3>
                <p className="text-xs text-slateMuted">
                  {isKn
                    ? 'ಫ್ಲ್ಯಾಟ್ / ನಿವೇಶನ ಹಸ್ತಾಂತರ ವಿಳಂಬವಾದಾಗ RERA ಸೆಕ್ಷನ್ 18(1) ಅಡಿ ಸಿಗುವ ಕಾನೂನು ಬಡ್ಡಿ ಲೆಕ್ಕಾಚಾರ.'
                    : 'Calculate statutory delay interest under RERA Section 18(1) & Karnataka RERA Rule 16.'}
                </p>
              </div>
              <span className="self-start shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-[11px] font-semibold text-emerald-300">
                SBI MCLR + 2%
              </span>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <label className="space-y-1.5 sm:col-span-2">
                <span className="font-semibold text-gold-200">
                  {isKn ? 'ಬಿಲ್ಡರ್‌ಗೆ ಪಾವತಿಸಿದ ಒಟ್ಟು ಮೊತ್ತ (₹ INR)' : 'Total Amount Paid to Builder (₹ INR)'}
                </span>
                <input
                  type="number"
                  min="0"
                  step="100000"
                  value={amountPaid}
                  onChange={(e) => setAmountPaid(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-navy-950/80 border border-gold-500/30 text-ivory focus:outline-none focus:border-gold-400"
                />
              </label>

              <label className="space-y-1.5">
                <span className="font-semibold text-gold-200">
                  {isKn ? 'ವಾಗ್ದಾನ ಮಾಡಿದ ಹಸ್ತಾಂತರ ದಿನಾಂಕ' : 'Promised Possession Date'}
                </span>
                <input
                  type="date"
                  value={promisedDate}
                  onChange={(e) => setPromisedDate(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-navy-950/80 border border-gold-500/30 text-ivory focus:outline-none focus:border-gold-400"
                />
              </label>

              <label className="space-y-1.5">
                <span className="font-semibold text-gold-200">
                  {isKn ? 'ವಾಸ್ತವ ಹಸ್ತಾಂತರ / ಇಂದಿನ ದಿನಾಂಕ' : 'Actual Possession / Current Date'}
                </span>
                <input
                  type="date"
                  value={actualDate}
                  onChange={(e) => setActualDate(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-navy-950/80 border border-gold-500/30 text-ivory focus:outline-none focus:border-gold-400"
                />
              </label>

              <label className="space-y-1.5 sm:col-span-2">
                <span className="font-semibold text-gold-200">
                  {isKn
                    ? 'SBI ಗರಿಷ್ಠ MCLR (%) — ಇದಕ್ಕೆ +2% ತಾನಾಗಿಯೇ ಸೇರುತ್ತದೆ'
                    : 'SBI Highest MCLR (%) — +2% statutory margin added automatically'}
                </span>
                <input
                  type="number"
                  min="0"
                  max="20"
                  step="0.05"
                  value={sbiMclr}
                  onChange={(e) => setSbiMclr(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-navy-950/80 border border-gold-500/30 text-ivory focus:outline-none focus:border-gold-400"
                />
              </label>
            </div>
          </div>

          {/* Right: Live RERA Output */}
          <div className="lg:col-span-5 lg:sticky lg:top-20 surface-panel p-5 sm:p-6 space-y-4">
            <div className="border-b border-gold-500/20 pb-3">
              <h4 className="flex items-center gap-2 text-sm sm:text-base font-bold text-gold-300">
                <Calculator className="w-4 h-4 text-gold-400" />
                {isKn ? 'RERA ವಿಳಂಬ ಬಡ್ಡಿ ಸಾರಾಂಶ' : 'RERA Delay Interest Summary'}
              </h4>
              <p className="text-[11px] font-semibold text-emerald-300 mt-0.5">
                {isKn ? reraRes.statutoryRefKn : reraRes.statutoryRefEn}
              </p>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between p-3 rounded-xl bg-navy-950/65 border border-gold-500/25">
                <span className="text-ivory/85 font-medium">
                  {isKn ? 'ಒಟ್ಟು ಸಂಚಿತ ವಿಳಂಬ ಬಡ್ಡಿ' : 'Total Accrued Delay Interest'}
                </span>
                <span className="text-base font-bold text-gold-300">{formatInr(reraRes.totalInterest)}</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-navy-950/65 border border-emerald-500/25">
                <span className="text-ivory/85 font-medium">
                  {isKn ? 'ಮಾಸಿಕ ವಿಳಂಬ ಬಡ್ಡಿ (ಪ್ರತಿ ತಿಂಗಳು)' : 'Monthly Delay Interest'}
                </span>
                <span className="text-sm font-bold text-emerald-300">{formatInr(reraRes.monthlyInterest)}</span>
              </div>

              <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-navy-950/45 border border-gold-500/15">
                <span className="text-slateMuted">{isKn ? 'ವಿಳಂಬ ಅವಧಿ & ಬಡ್ಡಿ ದರ' : 'Delay Period & Rate'}</span>
                <span className="font-semibold text-ivory">
                  {reraRes.delayDays} {isKn ? 'ದಿನ' : 'days'} ({reraRes.delayMonths} {isKn ? 'ತಿಂಗಳು' : 'mo'}) •{' '}
                  {reraRes.statutoryRatePercent}%
                </span>
              </div>

              <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-navy-950/45 border border-gold-500/15">
                <span className="text-slateMuted">
                  {isKn ? 'ರದ್ದುಪಡಿಸಿದರೆ ಒಟ್ಟು ಮರುಪಾವತಿ' : 'Total Refund if Withdrawing'}
                </span>
                <span className="font-bold text-ivory">{formatInr(reraRes.totalRefundWithInterest)}</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-navy-950/60 border border-gold-500/20 flex items-start gap-2 text-[11.5px] text-slateMuted leading-relaxed">
              <Info className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
              <p className="text-ivory/90">
                {isKn
                  ? 'ಸೆಕ್ಷನ್ 18(1) ಅಡಿ ಖರೀದಿದಾರರು ಯೋಜನೆಯಲ್ಲಿ ಮುಂದುವರಿದು ಪ್ರತಿ ತಿಂಗಳು ಬಡ್ಡಿ ಪಡೆಯಬಹುದು ಅಥವಾ ಯೋಜನೆಯಿಂದ ಹೊರಬಂದು ಪೂರ್ಣ ಹಣ + ಬಡ್ಡಿ ಕೇಳಬಹುದು.'
                  : 'Under Sec. 18(1), allottees may either stay in the project and claim monthly delay interest or withdraw and claim full refund plus interest.'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}