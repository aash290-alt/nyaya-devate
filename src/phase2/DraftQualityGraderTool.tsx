import { useState } from 'react';
import {
  FileCheck2,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Trash2,
  ShieldCheck
} from 'lucide-react';
import type { Lang } from '../i18n/config';
import {
  evaluateDraftQuality,
  type DraftDocType
} from '../data/draftQualityEngine';

const SAMPLE_DRAFT_KN = `ದಿನಾಂಕ: 21-12-2026
ಸ್ಥಳ: ಬೆಂಗಳೂರು, ಕರ್ನಾಟಕ

ಇವರಿಂದ: ರಮೇಶ್ ಕುಮಾರ್, ಜೆ.ಪಿ. ನಗರ, ಬೆಂಗಳೂರು
ಇವರಿಗೆ: ವ್ಯವಸ್ಥಾಪಕರು, ಎಬಿಸಿ ಬಿಲ್ಡರ್ಸ್ ಪ್ರೈ. ಲಿ., ಬೆಂಗಳೂರು

ವಿಷಯ: RERA ಸೆಕ್ಷನ್ 18(1) ಅಡಿಯಲ್ಲಿ ಫ್ಲ್ಯಾಟ್ ಹಸ್ತಾಂತರ ವಿಳಂಬದ ಬಡ್ಡಿ ಮತ್ತು ಪರಿಹಾರ ಕೋರಿ ಕಾನೂನು ನೋಟಿಸ್.

ಮಾನ್ಯರೇ,
ನಾನು ದಿನಾಂಕ 15-05-2022 ರಂದು ನಿಮ್ಮ ಯೋಜನೆಯಲ್ಲಿ ಫ್ಲ್ಯಾಟ್ ಖರೀದಿಗೆ ₹45,00,000 ಪಾವತಿಸಿದ್ದೇನೆ. ಒಪ್ಪಂದದಂತೆ 30-06-2024 ರೊಳಗೆ ಹಸ್ತಾಂತರಿಸಬೇಕಿತ್ತು. ಆದರೆ ಇಂದಿಗೂ ಹಸ್ತಾಂತರವಾಗಿಲ್ಲ.
ಆದ್ದರಿಂದ, ಈ ನೋಟಿಸ್ ತಲುಪಿದ 15 ದಿನಗಳ ಒಳಗೆ RERA ನಿಯಮದಂತೆ ವಿಳಂಬ ಬಡ್ಡಿ ಮತ್ತು ಪರಿಹಾರ ಪಾವತಿಸಬೇಕೆಂದು ಕೋರುತ್ತೇನೆ.

ಲಗತ್ತು: ಪಾವತಿ ರಸೀದಿಗಳು ಮತ್ತು ಮಾರಾಟ ಒಪ್ಪಂದದ ಪ್ರತಿ.
ಇಂತಿ,
ಸಹಿ: ರಮೇಶ್ ಕುಮಾರ್`;

const SAMPLE_DRAFT_EN = `Date: 21-12-2026
Place: Bengaluru, Karnataka

From: Ramesh Kumar, J.P. Nagar, Bengaluru
To: The Managing Director, ABC Builders Pvt. Ltd., Bengaluru

Subject: Legal Notice under Section 18(1) of RERA Act, 2016 regarding delayed possession.

Sir/Madam,
I paid ₹45,00,000 towards Flat No. 402 under Sale Agreement dated 15-05-2022. Possession was promised by 30-06-2024, which remains undelivered.
I hereby demand statutory delay interest and compensation within 15 days of receipt of this notice, failing which I shall initiate proceedings before Karnataka RERA.

Enclosures: Sale Agreement & Payment Receipts.
Yours sincerely,
Signed: Ramesh Kumar`;

export function DraftQualityGraderTool({ lang }: { lang: Lang }) {
  const isKn = lang === 'kn';
  const [docType, setDocType] = useState<DraftDocType>('legal-notice');
  const [draftText, setDraftText] = useState('');

  const result = evaluateDraftQuality(draftText, docType);

  const scoreColor =
    result.score >= 85
      ? 'text-emerald-300 border-emerald-500/40 bg-emerald-500/15'
      : result.score >= 65
        ? 'text-gold-300 border-gold-500/40 bg-gold-500/15'
        : 'text-amber-300 border-amber-500/40 bg-amber-500/15';

  return (
    <div className="grid lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-7 surface-panel p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div className="w-full flex-1 min-w-0 space-y-1">
            <h3 className="flex items-center gap-2 text-base font-bold text-gold-300 leading-[1.65] break-words">
              <FileCheck2 className="w-4 h-4 text-gold-400 shrink-0" />
              {isKn
                ? 'ದಾಖಲೆ ಗುಣಮಟ್ಟದ ಸ್ಕೋರರ್ (Draft Quality Grader)'
                : 'Legal Draft Quality Grader (Browser-Local)'}
            </h3>
            <p className="text-xs text-slateMuted">
              {isKn
                ? 'ನಿಮ್ಮ ಕರಡು ನೋಟಿಸ್, ದೂರು ಅಥವಾ ಅರ್ಜಿಯನ್ನು ಇಲ್ಲಿ ಪೇಸ್ಟ್ ಮಾಡಿ — 100% ಆಫ್‌ಲೈನ್‌ನಲ್ಲೇ ಕೊರತೆಗಳನ್ನು ಗುರುತಿಸುತ್ತದೆ.'
                : 'Paste your draft notice, complaint, or application — checks essential legal elements 100% locally.'}
            </p>
          </div>
          <span className="self-start shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-[11px] font-semibold text-emerald-300">
            <ShieldCheck className="w-3.5 h-3.5" />
            Zero Upload
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <select
            aria-label={isKn ? 'ದಾಖಲೆ ಪ್ರಕಾರ' : 'Document Type'}
            value={docType}
            onChange={(e) => setDocType(e.target.value as DraftDocType)}
            className="px-3 py-2 rounded-xl bg-navy-950/85 border border-gold-500/30 text-xs text-ivory focus:outline-none focus:border-gold-400"
          >
            <option value="legal-notice">{isKn ? 'ಕಾನೂನು ನೋಟಿಸ್ (Legal Notice)' : 'Legal Notice'}</option>
            <option value="police-complaint">{isKn ? 'ಪೊಲೀಸ್ ದೂರು (Police Complaint)' : 'Police Complaint'}</option>
            <option value="consumer-complaint">{isKn ? 'ಗ್ರಾಹಕ ದೂರು (Consumer)' : 'Consumer Complaint'}</option>
            <option value="civil-plaint">{isKn ? 'ಸಿವಿಲ್ ಅರ್ಜಿ (Civil Plaint)' : 'Civil Plaint / Petition'}</option>
            <option value="rti-application">{isKn ? 'RTI ಅರ್ಜಿ' : 'RTI Application'}</option>
          </select>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDraftText(isKn ? SAMPLE_DRAFT_KN : SAMPLE_DRAFT_EN)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gold-500/15 hover:bg-gold-500/25 border border-gold-500/35 text-xs font-semibold text-gold-300 transition"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {isKn ? 'ಮಾದರಿ ಲೋಡ್ ಮಾಡಿ' : 'Load Sample'}
            </button>
            {draftText && (
              <button
                type="button"
                onClick={() => setDraftText('')}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-navy-950/80 hover:bg-navy-800 border border-gold-500/25 text-xs text-slateMuted hover:text-ivory transition"
              >
                <Trash2 className="w-3.5 h-3.5" />
                {isKn ? 'ಅಳಿಸಿ' : 'Clear'}
              </button>
            )}
          </div>
        </div>

        <textarea
          rows={13}
          value={draftText}
          onChange={(e) => setDraftText(e.target.value)}
          placeholder={
            isKn
              ? 'ನಿಮ್ಮ ಕರಡು ನೋಟಿಸ್, ದೂರು ಅಥವಾ ಅರ್ಜಿಯನ್ನು ಇಲ್ಲಿ ಪೇಸ್ಟ್ ಮಾಡಿ...'
              : 'Paste your legal notice, complaint, or petition text here...'
          }
          className="w-full rounded-xl bg-navy-950/85 border border-gold-500/30 p-3.5 text-xs sm:text-sm text-ivory placeholder:text-slateMuted/70 focus:outline-none focus:border-gold-400 leading-relaxed"
        />
        <div className="flex items-center justify-between text-[11px] text-slateMuted">
          <span>
            {isKn ? 'ಪದಗಳ ಸಂಖ್ಯೆ:' : 'Word Count:'} <strong className="text-ivory">{result.wordCount}</strong>
          </span>
          <span>{isKn ? 'ಯಾವುದೇ ಪಠ್ಯ ಸರ್ವರ್‌ಗೆ ಹೋಗುವುದಿಲ್ಲ' : 'Text never leaves your browser'}</span>
        </div>
      </div>

      <div className="lg:col-span-5 lg:sticky lg:top-20 surface-panel p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-3 border-b border-gold-500/20 pb-3.5">
          <div>
            <h4 className="text-sm sm:text-base font-bold text-gold-300">
              {isKn ? 'ಕರಡು ಸಿದ್ಧತಾ ಸ್ಕೋರ್' : 'Draft Readiness Score'}
            </h4>
            <p className="text-[11.5px] text-slateMuted mt-0.5">
              {isKn ? result.summaryKn : result.summaryEn}
            </p>
          </div>
          <div className={`px-3.5 py-2 rounded-xl border text-center shrink-0 ${scoreColor}`}>
            <div className="text-lg font-extrabold leading-none">{result.score}/100</div>
            <div className="text-[10px] font-bold mt-1">GRADE {result.grade}</div>
          </div>
        </div>

        {result.legacyCodeWarnings.length > 0 && (
          <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-500/40 space-y-1">
            {result.legacyCodeWarnings.map((w, i) => (
              <div key={i} className="flex items-start gap-2 text-[11.5px] text-amber-200">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-300" />
                <span>{w}</span>
              </div>
            ))}
          </div>
        )}

        <div className="space-y-2">
          {result.checks.map((c) => (
            <div
              key={c.id}
              className={`p-2.5 rounded-xl border text-xs ${
                c.passed
                  ? 'bg-emerald-500/10 border-emerald-500/25'
                  : 'bg-navy-950/65 border-gold-500/20'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 font-semibold text-ivory">
                  {c.passed ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                  )}
                  {isKn ? c.labelKn : c.labelEn}
                </span>
                <span className="text-[11px] font-bold text-gold-300 shrink-0">
                  {c.points}/{c.maxPoints}
                </span>
              </div>
              {!c.passed && (
                <p className="text-[11px] text-slateMuted mt-1 pl-6 leading-snug">
                  {isKn ? c.tipKn : c.tipEn}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}