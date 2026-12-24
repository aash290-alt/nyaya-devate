import { useState } from 'react';
import { Scale, Users, Info, ShieldCheck } from 'lucide-react';
import type { Lang } from '../i18n/config';
import {
  calculateHinduSuccession,
  type SuccessionTrack
} from '../data/hinduSuccessionEngine';

interface HinduSuccessionPanelProps {
  lang: Lang;
}

const formatInr = (val: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(Math.round(val));

const TRACKS: Array<{ id: SuccessionTrack; kn: string; en: string }> = [
  { id: 'male-ancestral', kn: 'ಪುರುಷ — ಪಿತ್ರಾರ್ಜಿತ (Sec. 6)', en: 'Male — Ancestral (Sec. 6)' },
  { id: 'male-self', kn: 'ಪುರುಷ — ಸ್ವಯಾರ್ಜಿತ (Sec. 8)', en: 'Male — Self-Acquired (Sec. 8)' },
  { id: 'female-self', kn: 'ಮಹಿಳೆ — ಸ್ವಯಾರ್ಜಿತ (Sec. 15)', en: 'Female — Self-Acquired (Sec. 15)' },
  { id: 'female-parents', kn: 'ಮಹಿಳೆ — ತವರು ಮನೆ ಆಸ್ತಿ (15(2)(a))', en: 'Female — Parental Property (15(2)(a))' },
  { id: 'female-inlaws', kn: 'ಮಹಿಳೆ — ಗಂಡನ ಮನೆ ಆಸ್ತಿ (15(2)(b))', en: 'Female — In-Laws Property (15(2)(b))' }
];

export function HinduSuccessionPanel({ lang }: HinduSuccessionPanelProps) {
  const isKn = lang === 'kn';
  const [track, setTrack] = useState<SuccessionTrack>('male-ancestral');
  const [propertyValue, setPropertyValue] = useState('4800000');
  const [hasSpouse, setHasSpouse] = useState(true);
  const [hasMother, setHasMother] = useState(true);
  const [sons, setSons] = useState('1');
  const [daughters, setDaughters] = useState('1');

  const isMale = track === 'male-self' || track === 'male-ancestral';

  const result = calculateHinduSuccession({
    track,
    propertyValue: Number(propertyValue) || 0,
    hasSpouse,
    hasMother: isMale ? hasMother : false,
    sons: Number(sons) || 0,
    daughters: Number(daughters) || 0
  });

  return (
    <div className="grid lg:grid-cols-12 gap-5 items-start">
      {/* Left Column: Inputs */}
      <div className="lg:col-span-7 surface-panel p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div className="w-full flex-1 min-w-0 space-y-1">
            <h3 className="flex items-center gap-2 text-base font-bold text-gold-300 leading-[1.65] break-words">
              <Scale className="w-4 h-4 text-gold-400 shrink-0" />
              {isKn
                ? 'ಹಿಂದೂ ಉತ್ತರಾಧಿಕಾರ ಆಸ್ತಿ ಹಂಚಿಕೆ ಸಿಮ್ಯುಲೇಟರ್'
                : 'Hindu Succession Property Share Simulator'}
            </h3>
            <p className="text-xs text-slateMuted">
              {isKn
                ? 'ಉಯಿಲು (Will) ಇಲ್ಲದಿರುವಾಗ (Intestate) ಹಿಂದೂ, ಬೌದ್ಧ, ಜೈನ & ಸಿಖ್ ಕುಟುಂಬಗಳ ಆಸ್ತಿ ಹಂಚಿಕೆ.'
                : 'Educational intestate share calculator under the Hindu Succession Act (1956 & 2005).'}
            </p>
          </div>
          <span className="self-start shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-[11px] font-semibold text-emerald-300">
            <ShieldCheck className="w-3.5 h-3.5" />
            {isKn ? 'Vineeta Sharma (2020)' : 'Vineeta Sharma (2020)'}
          </span>
        </div>

        {/* Track Selector */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {TRACKS.map((t) => {
            const active = track === t.id;
            return (
              <button
                key={t.id}
                type="button"
                aria-pressed={active}
                onClick={() => setTrack(t.id)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold text-left border transition ${
                  active
                    ? 'bg-gold-500 text-navy-950 border-gold-300 shadow'
                    : 'bg-navy-950/70 text-ivory/85 border-gold-500/20 hover:border-gold-400/50'
                }`}
              >
                {isKn ? t.kn : t.en}
              </button>
            );
          })}
        </div>

        {/* Numeric Inputs */}
        <div className="grid sm:grid-cols-2 gap-3 text-xs">
          <label className="space-y-1.5 sm:col-span-2">
            <span className="font-semibold text-gold-200">
              {isKn ? 'ಒಟ್ಟು ಆಸ್ತಿಯ ಅಂದಾಜು ಮೌಲ್ಯ (₹ INR)' : 'Estimated Total Property Value (₹ INR)'}
            </span>
            <input
              type="number"
              min="0"
              step="100000"
              value={propertyValue}
              onChange={(e) => setPropertyValue(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-navy-950/80 border border-gold-500/30 text-ivory focus:outline-none focus:border-gold-400"
            />
          </label>

          <label className="space-y-1.5">
            <span className="font-semibold text-gold-200">
              {isKn ? 'ಗಂಡು ಮಕ್ಕಳ ಸಂಖ್ಯೆ (Sons)' : 'Number of Sons'}
            </span>
            <input
              type="number"
              min="0"
              max="20"
              value={sons}
              onChange={(e) => setSons(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-navy-950/80 border border-gold-500/30 text-ivory focus:outline-none focus:border-gold-400"
            />
          </label>

          <label className="space-y-1.5">
            <span className="font-semibold text-gold-200">
              {isKn ? 'ಹೆಣ್ಣು ಮಕ್ಕಳ ಸಂಖ್ಯೆ (Daughters)' : 'Number of Daughters'}
            </span>
            <input
              type="number"
              min="0"
              max="20"
              value={daughters}
              onChange={(e) => setDaughters(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-navy-950/80 border border-gold-500/30 text-ivory focus:outline-none focus:border-gold-400"
            />
          </label>
        </div>

        {/* Surviving Spouse / Mother Toggles */}
        <div className="flex flex-wrap gap-2.5 text-xs pt-0.5">
          <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-navy-950/70 border border-gold-500/25 cursor-pointer">
            <input
              type="checkbox"
              checked={hasSpouse}
              onChange={(e) => setHasSpouse(e.target.checked)}
              className="accent-gold-400 w-4 h-4"
            />
            <span className="text-ivory/90 font-medium">
              {isMale
                ? isKn
                  ? 'ಪತ್ನಿ (Widow) ಬದುಕಿದ್ದಾರೆ'
                  : 'Widow is surviving'
                : isKn
                  ? 'ಪತಿ (Husband) ಬದುಕಿದ್ದಾರೆ'
                  : 'Husband is surviving'}
            </span>
          </label>

          {isMale && (
            <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-navy-950/70 border border-gold-500/25 cursor-pointer">
              <input
                type="checkbox"
                checked={hasMother}
                onChange={(e) => setHasMother(e.target.checked)}
                className="accent-gold-400 w-4 h-4"
              />
              <span className="text-ivory/90 font-medium">
                {isKn ? 'ತಾಯಿ (Mother) ಬದುಕಿದ್ದಾರೆ' : 'Mother is surviving'}
              </span>
            </label>
          )}
        </div>
      </div>

      {/* Right Column: Live Share Breakdown (Sticky) */}
      <div className="lg:col-span-5 lg:sticky lg:top-20 surface-panel p-5 sm:p-6 space-y-4">
        <div className="space-y-1 border-b border-gold-500/20 pb-3">
          <h4 className="flex items-center gap-2 text-sm sm:text-base font-bold text-gold-300">
            <Users className="w-4 h-4 text-gold-400 shrink-0" />
            {isKn ? 'ವಾರಸುದಾರರ ಪಾಲು ವಿವರ (Share Breakdown)' : 'Heir-Wise Share Breakdown'}
          </h4>
          <p className="text-[11px] font-semibold text-emerald-300">
            {isKn ? result.statutoryRefKn : result.statutoryRefEn}
          </p>
        </div>

        {result.rows.length > 0 ? (
          <div className="space-y-2.5">
            {result.rows.map((row) => (
              <div
                key={row.id}
                className="p-3 rounded-xl bg-navy-950/65 border border-gold-500/20 space-y-1.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-bold text-ivory">
                      {isKn ? row.labelKn : row.labelEn}
                      {row.count > 1 && (
                        <span className="ml-1.5 text-xs font-semibold text-gold-300">
                          (×{row.count})
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-slateMuted leading-snug">
                      {isKn ? row.basisKn : row.basisEn}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-xs sm:text-sm font-bold text-gold-300">
                      {row.totalPercent.toFixed(1)}% • {formatInr(row.totalAmount)}
                    </div>
                    {row.count > 1 && (
                      <div className="text-[10.5px] text-emerald-300 font-semibold">
                        {isKn ? 'ಒಬ್ಬರಿಗೆ:' : 'Each:'} {row.eachPercent.toFixed(1)}% ({formatInr(row.eachAmount)})
                      </div>
                    )}
                  </div>
                </div>
                <div className="w-full h-1.5 rounded-full bg-navy-900 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-gold-500 to-emerald-400"
                    style={{ width: `${Math.min(100, Math.max(2, row.totalPercent))}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-3.5 rounded-xl bg-gold-500/10 border border-gold-500/30 text-xs text-gold-200 font-semibold">
            {isKn ? result.fallbackRuleKn : result.fallbackRuleEn}
          </div>
        )}

        <div className="p-3 rounded-xl bg-navy-950/60 border border-gold-500/20 flex items-start gap-2 text-[11.5px] text-slateMuted leading-relaxed">
          <Info className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="text-ivory/90">{isKn ? result.noteKn : result.noteEn}</p>
            <p className="text-[10.5px]">
              {isKn
                ? 'ಸೂಚನೆ: ಇದು ಶೈಕ್ಷಣಿಕ ಲೆಕ್ಕಾಚಾರ ಮಾತ್ರ; Pre-2004 ನೋಂದಾಯಿತ ವಿಭಾಗ ಪತ್ರ ಅಥವಾ ಮೃತ ಮಕ್ಕಳ ವಾರಸುದಾರರಿದ್ದರೆ ವಕೀಲರ ಸಲಹೆ ಪಡೆಯಿರಿ.'
                : 'Note: Educational calculation only; consult an advocate for pre-2004 registered partitions, wills, or per stirpes branches.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}