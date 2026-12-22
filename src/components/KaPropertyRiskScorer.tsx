import { useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckSquare,
  Copy,
  Printer,
  RotateCcw,
  ShieldCheck
} from 'lucide-react';
import type { Lang } from '../i18n/config';
import { CollapsibleSection } from './CollapsibleSection';
import {
  KA_PROPERTY_25_CHECKS,
  KA_PROPERTY_CATEGORIES,
  buildPropertyRiskReportText,
  evaluatePropertyRisk
} from '../data/kaPropertyScorer';

export function KaPropertyRiskScorer({ lang }: { lang: Lang }) {
  const isKn = lang === 'kn';
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const assessment = evaluatePropertyRisk(checkedIds);

  function toggle(id: string) {
    setCheckedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(buildPropertyRiskReportText(assessment, lang));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable in headless audit
    }
  }

  const badgeTone =
    assessment.band === 'LOW_RISK'
      ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200'
      : assessment.band === 'MODERATE_RISK'
        ? 'bg-amber-500/20 border-amber-400/50 text-amber-200'
        : 'bg-rose-500/20 border-rose-400/50 text-rose-200';

  return (
    <CollapsibleSection
      id="ka-property-25pt-scorer"
      lang={lang}
      icon={<CheckSquare className="w-4 h-4 text-gold-300" />}
      title={
        isKn
          ? 'ಕರ್ನಾಟಕ ಆಸ್ತಿ ಖರೀದಿ 25-ಪಾಯಿಂಟ್ ರಿಸ್ಕ್ ಸ್ಕೋರರ್ (Zero-Upload)'
          : 'Karnataka Property Due-Diligence 25-Point Risk Scorer (Zero-Upload)'
      }
      subtitle={
        isKn
          ? 'ಮುಂಗಡ ಹಣ ನೀಡುವ ಮುನ್ನ Final e-Khata, 30-ವರ್ಷದ EC, CERSAI, DC Conversion ಮತ್ತು PTCL 25 ಅಂಶ ಪರಿಶೀಲಿಸಿ.'
          : 'Check 25 mandatory Karnataka buyer items (Title, Final e-Khata, EC, CERSAI, DC Conversion, RERA & PTCL).'
      }
      badge={`${assessment.score}/100 (${assessment.checkedCount}/25)`}
      badgeClassName={badgeTone}
    >
      <div className="space-y-2.5">
        <div className={`rounded-xl border px-3.5 py-2.5 text-xs font-bold flex flex-wrap items-center justify-between gap-2 ${badgeTone}`}>
          <span>{isKn ? assessment.bandLabelKn : assessment.bandLabelEn}</span>
          <span className="font-mono text-[11px]">
            {assessment.missingCritical.length > 0
              ? isKn
                ? `Critical ಬಾಕಿ: ${assessment.missingCritical.length}`
                : `Critical Missing: ${assessment.missingCritical.length}`
              : isKn
                ? 'ಎಲ್ಲಾ Critical ಪೂರ್ಣ ✓'
                : 'All Critical Verified ✓'}
          </span>
        </div>
        <div className="w-full h-2 rounded-full bg-navy-950 overflow-hidden border border-ivory/10">
          <div
            className="h-full bg-gradient-to-r from-gold-500 to-emerald-400 transition-all duration-300"
            style={{ width: `${assessment.score}%` }}
          />
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        {KA_PROPERTY_CATEGORIES.map((cat) => {
          const items = KA_PROPERTY_25_CHECKS.filter((c) => c.category === cat.id);
          return (
            <div
              key={cat.id}
              className="rounded-2xl bg-navy-950/80 border border-ivory/10 p-4 space-y-2.5"
            >
              <h4 className="text-xs font-bold text-gold-300 pb-1.5 border-b border-ivory/10">
                {isKn ? cat.kn : cat.en}
              </h4>
              <div className="space-y-2">
                {items.map((item) => {
                  const isChecked = checkedIds.includes(item.id);
                  return (
                    <label
                      key={item.id}
                      className={`flex items-start gap-2.5 p-2 rounded-xl border text-xs cursor-pointer transition ${
                        isChecked
                          ? 'bg-emerald-950/30 border-emerald-500/40 text-ivory'
                          : 'bg-navy-900/70 border-ivory/10 text-ivory/85 hover:border-gold-500/35'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggle(item.id)}
                        className="mt-0.5 shrink-0"
                      />
                      <span className="leading-relaxed flex-1">
                        {isKn ? item.labelKn : item.labelEn}
                        {item.criticalBlocker && (
                          <span className="ml-1.5 inline-block px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-200 text-[10px] font-bold align-middle">
                            CRITICAL
                          </span>
                        )}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {assessment.missingCritical.length > 0 && (
        <div className="rounded-xl bg-rose-950/35 border border-rose-500/40 p-3.5 text-xs text-rose-100 flex items-start gap-2.5 leading-relaxed">
          <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
          <span>
            {isKn
              ? `ಎಚ್ಚರಿಕೆ: ${assessment.missingCritical.length} ಅತಿ ಮುಖ್ಯ (CRITICAL) ದಾಖಲೆಗಳು ಇನ್ನೂ ದೃಢಪಟ್ಟಿಲ್ಲ. ಇವು ಖಚಿತವಾಗುವ ಮುನ್ನ ಮುಂಗಡ ಹಣ ನೀಡಬೇಡಿ.`
              : `Warning: ${assessment.missingCritical.length} CRITICAL checks are still unverified. Do not pay token advance yet.`}
          </span>
        </div>
      )}

      <div className="no-print flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-ivory/10">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gold-500/20 border border-gold-400/50 text-gold-200 text-xs font-bold hover:bg-gold-500/30 transition"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? (isKn ? 'ವರದಿ ಕಾಪಿ ಆಗಿದೆ ✓' : 'Report Copied ✓') : isKn ? 'ರಿಸ್ಕ್ ವರದಿ ಕಾಪಿ' : 'Copy Risk Report'}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-navy-950 border border-ivory/20 text-ivory/90 text-xs font-semibold hover:border-gold-400/50 transition"
          >
            <Printer className="w-3.5 h-3.5" />
            {isKn ? 'ಪ್ರಿಂಟ್ / PDF' : 'Print / PDF'}
          </button>
          <button
            type="button"
            onClick={() => setCheckedIds([])}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-navy-950 border border-ivory/15 text-slateMuted hover:text-ivory text-xs transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {isKn ? 'ಮರುಹೊಂದಿಸಿ' : 'Reset'}
          </button>
        </div>

        <div className="flex items-start gap-1.5 text-[11px] text-slateMuted max-w-xl">
          <ShieldCheck className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5" />
          <span>
            {isKn
              ? 'ಇದು ಖರೀದಿದಾರರ ಪೂರ್ವ-ತಪಾಸಣೆ ಪಟ್ಟಿ ಮಾತ್ರ — ವಕೀಲರ 30-ವರ್ಷಗಳ Legal Title Search Report (TSR) ಗೆ ಪರ್ಯಾಯವಲ್ಲ (BCI Rule 36).'
              : 'Buyer pre-verification checklist only — NOT a substitute for an enrolled advocate’s 30-year Legal Title Search Report (BCI Rule 36).'}
          </span>
        </div>
      </div>
    </CollapsibleSection>
  );
}