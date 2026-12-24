import { useState } from 'react';
import {
  BookMarked,
  ShieldCheck,
  Lock,
  Search,
  Sparkles,
  Scale,
  ArrowRightLeft,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Trash2
} from 'lucide-react';
import type { Lang } from '../i18n/config';
import {
  VERIFIED_STATUTE_CORPUS,
  queryCitationLockedExplainer
} from '../data/citationRagEngine';

const QUICK_PROMPTS: Array<{ id: string; kn: string; en: string; queryKn: string; queryEn: string }> = [
  {
    id: 'q1',
    kn: 'IPC 420 → BNS?',
    en: 'IPC 420 -> BNS?',
    queryKn: 'IPC 420 ವಂಚನೆಗೆ ಹೊಸ BNS ಸೆಕ್ಷನ್ ಯಾವುದು?',
    queryEn: 'What is the new BNS section for IPC 420 cheating?'
  },
  {
    id: 'q2',
    kn: 'Zero FIR (BNSS 173)',
    en: 'Zero FIR (BNSS 173)',
    queryKn: 'ಪೊಲೀಸ್ ಠಾಣೆ FIR ನಿರಾಕರಿಸಿದರೆ ಏನು ಮಾಡಬೇಕು?',
    queryEn: 'What to do if police refuse to file Zero FIR u/s 173 BNSS?'
  },
  {
    id: 'q3',
    kn: 'WhatsApp ಸಾಕ್ಷ್ಯ (BSA 63)',
    en: 'WhatsApp Proof (BSA 63)',
    queryKn: 'WhatsApp ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಕೋರ್ಟ್ ಸಾಕ್ಷ್ಯ BSA 63',
    queryEn: 'How to submit WhatsApp screenshots under BSA Section 63?'
  },
  {
    id: 'q4',
    kn: 'ನಿರೀಕ್ಷಣಾ ಜಾಮೀನು',
    en: 'Anticipatory Bail',
    queryKn: 'ನಿರೀಕ್ಷಣಾ ಜಾಮೀನು (Anticipatory Bail) BNSS 482',
    queryEn: 'Anticipatory bail under BNSS 482 vs CrPC 438'
  },
  {
    id: 'q5',
    kn: 'Sec. 138 ಚೆಕ್ ಬೌನ್ಸ್',
    en: 'Sec. 138 Cheque Bounce',
    queryKn: 'ಸೆಕ್ಷನ್ 138 ಚೆಕ್ ಬೌನ್ಸ್ ಗಡುವು ಎಷ್ಟು ದಿನ?',
    queryEn: 'Sec 138 NI Act cheque bounce 30-15-30 timeline'
  },
  {
    id: 'q6',
    kn: 'ಮಗಳ ಆಸ್ತಿ ಹಕ್ಕು',
    en: 'Daughter Property Right',
    queryKn: 'ಪಿತ್ರಾರ್ಜಿತ ಆಸ್ತಿಯಲ್ಲಿ ಹೆಣ್ಣು ಮಗಳ ಪಾಲು ಎಷ್ಟು?',
    queryEn: 'Married daughter equal share in ancestral property HSA Sec 6'
  }
];

export function CitationExplainerTool({ lang }: { lang: Lang }) {
  const isKn = lang === 'kn';
  const [query, setQuery] = useState(isKn ? QUICK_PROMPTS[0].queryKn : QUICK_PROMPTS[0].queryEn);
  const [copied, setCopied] = useState(false);

  const result = queryCitationLockedExplainer(query);

  const handleCopy = async () => {
    if (!result.primary) return;
    const p = result.primary;
    const lines = [
      isKn ? '=== ನ್ಯಾಯ ದೇವತೆ — Citation-Locked ಕಾನೂನು ವಿವರಣೆ ===' : '=== NYAYA DEVATE — CITATION-LOCKED EXPLAINER ===',
      `${isKn ? 'ವಿಷಯ' : 'Topic'}: ${isKn ? p.titleKn : p.titleEn}`,
      `${isKn ? 'ಅಧಿಕೃತ ಸೆಕ್ಷನ್' : 'Verified Citation'}: ${p.citation}`,
      ...(p.oldLawRef ? [`${isKn ? 'ಹಳೆಯ ಕಾಯ್ದೆ' : 'Previous Law'}: ${p.oldLawRef}`] : []),
      '',
      isKn ? p.summaryKn : p.summaryEn,
      '',
      `${isKn ? 'ಮುಖ್ಯ ನಿಯಮ' : 'Key Rule'}: ${isKn ? p.keyRuleKn : p.keyRuleEn}`,
      '',
      isKn ? 'ಪ್ರಾಯೋಗಿಕ ಕ್ರಮಗಳು:' : 'Action Steps:',
      ...(isKn ? p.stepsKn : p.stepsEn).map((s, i) => `${i + 1}. ${s}`),
      '',
      isKn ? result.disclaimerKn : result.disclaimerEn
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored safely
    }
  };

  return (
    <div className="phase2-shell min-w-0 max-w-full overflow-x-clip space-y-4 pb-14">
      <div className="phase2-shell min-w-0 max-w-full overflow-x-clip grid lg:grid-cols-12 gap-5 items-stretch">
        {/* Left Column: Query Box, Quick Prompts & Primary Citation-Locked Explanation */}
        <div className="phase2-shell min-w-0 max-w-full overflow-x-clip lg:col-span-7 surface-panel p-5 space-y-3.5 flex flex min-w-0 flex-wrap-col">
          <div className="phase2-shell min-w-0 max-w-full overflow-x-clip space-y-1">
            <div className="phase2-shell min-w-0 max-w-full overflow-x-clip flex min-w-0 flex-wrap items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 text-base font-bold text-gold-300 min-w-0">
                <BookMarked className="w-4 h-4 text-gold-400 shrink-0" />
                <span className="truncate">
                  {isKn
                    ? 'Citation-Locked ಕಾನೂನು ವಿವರಕ (BNS / BNSS / BSA)'
                    : 'Citation-Locked Legal Explainer (BNS / BNSS / BSA)'}
                </span>
              </h3>
              <span className="inline-flex min-w-0 flex-wrap items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-[11px] font-semibold text-emerald-300 shrink-0">
                <Lock className="w-3 h-3" />
                {VERIFIED_STATUTE_CORPUS.length} {isKn ? 'ಪರಿಶೀಲಿತ ಕಾನೂನು' : 'Verified Statutes'}
              </span>
            </div>
            <p className="text-xs text-slateMuted leading-snug">
              {isKn
                ? 'ಕನ್ನಡ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಸೆಕ್ಷನ್ ಅಥವಾ ಕಾನೂನು ಪ್ರಶ್ನೆ ಕೇಳಿ — ಊಹೆಯಿಲ್ಲದೆ ಪರಿಶೀಲಿಸಿದ ಕಾಯ್ದೆ ಉಲ್ಲೇಖಗಳೊಂದಿಗೆ ಮಾತ್ರ ಉತ್ತರಿಸುತ್ತದೆ.'
                : 'Ask in Kannada or English — answers strictly from verified BNS/BNSS/BSA & Karnataka statutes with zero guessing.'}
            </p>
          </div>

          {/* Search Input */}
          <div className="phase2-shell min-w-0 max-w-full overflow-x-clip flex min-w-0 flex-wrap gap-2">
            <div className="phase2-shell min-w-0 max-w-full overflow-x-clip relative flex min-w-0 flex-wrap-1">
              <Search className="w-4 h-4 text-slateMuted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isKn
                    ? 'ಉದಾ: IPC 420, BNSS 482, Zero FIR, BSA 63, RERA ವಿಳಂಬ, ಬಾಡಿಗೆ ಠೇವಣಿ...'
                    : 'e.g., IPC 420, BNSS 482, Zero FIR, BSA 63, RERA delay, rental deposit...'
                }
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-navy-950/85 border border-gold-500/30 text-xs sm:text-sm text-ivory placeholder:text-slateMuted/70 focus:outline-none focus:border-gold-400"
              />
            </div>
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="inline-flex min-w-0 flex-wrap items-center gap-1 px-3 py-2 rounded-xl bg-navy-950/80 border border-gold-500/20 text-xs text-slateMuted hover:text-ivory shrink-0"
              >
                <Trash2 className="w-3.5 h-3.5" />
                {isKn ? 'ಅಳಿಸಿ' : 'Clear'}
              </button>
            )}
          </div>

          {/* Quick Prompt Pills */}
          <div className="phase2-shell min-w-0 max-w-full overflow-x-clip flex flex min-w-0 flex-wrap-wrap items-center gap-1.5">
            <span className="inline-flex min-w-0 flex-wrap items-center gap-1 text-[11px] font-semibold text-slateMuted mr-1">
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              {isKn ? 'ತ್ವರಿತ ಪ್ರಶ್ನೆ:' : 'Quick Ask:'}
            </span>
            {QUICK_PROMPTS.map((qp) => (
              <button
                key={qp.id}
                type="button"
                onClick={() => setQuery(isKn ? qp.queryKn : qp.queryEn)}
                className="px-2.5 py-1 rounded-full bg-gold-500/10 hover:bg-gold-500/25 border border-gold-500/30 text-[11px] font-semibold text-gold-200 transition"
              >
                {isKn ? qp.kn : qp.en}
              </button>
            ))}
          </div>

          {/* Main Citation-Locked Answer Stage */}
          {result.status === 'answered' && result.primary ? (
            <div className="phase2-shell min-w-0 max-w-full overflow-x-clip flex min-w-0 flex-wrap-1 p-4 rounded-xl bg-navy-950/75 border border-gold-500/30 space-y-3">
              <div className="phase2-shell min-w-0 max-w-full overflow-x-clip flex flex min-w-0 flex-wrap-wrap items-center gap-2">
                <span className="inline-flex min-w-0 flex-wrap items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/45 text-[11px] font-extrabold text-emerald-200">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {result.primary.citation}
                </span>
                {result.primary.oldLawRef && (
                  <span className="inline-flex min-w-0 flex-wrap items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/35 text-[11px] font-semibold text-amber-200">
                    <ArrowRightLeft className="w-3 h-3" />
                    {isKn ? 'ಹಳೆಯದು:' : 'Old:'} {result.primary.oldLawRef}
                  </span>
                )}
              </div>

              <h4 className="text-sm sm:text-base font-bold text-gold-300 leading-snug">
                {isKn ? result.primary.titleKn : result.primary.titleEn}
              </h4>

              <p className="text-xs sm:text-sm text-ivory/95 leading-relaxed">
                {isKn ? result.primary.summaryKn : result.primary.summaryEn}
              </p>

              <div className="phase2-shell min-w-0 max-w-full overflow-x-clip p-3 rounded-xl bg-gold-500/10 border border-gold-500/30 text-xs text-gold-100 leading-relaxed">
                <span className="font-bold text-gold-300">
                  {isKn ? 'ಮುಖ್ಯ ಕಾನೂನು ನಿಯಮ: ' : 'Key Statutory Rule: '}
                </span>
                {isKn ? result.primary.keyRuleKn : result.primary.keyRuleEn}
              </div>
            </div>
          ) : result.status === 'out-of-corpus' ? (
            <div className="phase2-shell min-w-0 max-w-full overflow-x-clip flex min-w-0 flex-wrap-1 p-4 rounded-xl bg-amber-500/10 border border-amber-400/45 space-y-2">
              <div className="phase2-shell min-w-0 max-w-full overflow-x-clip flex min-w-0 flex-wrap items-center gap-2 text-xs sm:text-sm font-extrabold text-amber-200">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {isKn
                  ? 'Citation-Lock ರಕ್ಷಣೆ: ಪರಿಶೀಲಿಸಿದ ಸೆಕ್ಷನ್ ಕಂಡುಬಂದಿಲ್ಲ'
                  : 'Citation-Lock Guard: No Verified Statute Matched'}
              </div>
              <p className="text-xs text-ivory/90 leading-relaxed">
                {isKn
                  ? 'ನ್ಯಾಯ ದೇವತೆ ಊಹಿಸಿ ಸುಳ್ಳು ಕಾನೂನು ಸೆಕ್ಷನ್ ನೀಡುವುದಿಲ್ಲ. ದಯವಿಟ್ಟು BNS, BNSS, BSA, FIR, ಜಾಮೀನು, ಚೆಕ್ 138, ಬಾಡಿಗೆ, ಆಸ್ತಿ, RERA, ಗ್ರಾಹಕ, ಸೈಬರ್ 1930 ಅಥವಾ RTI ಕುರಿತ ಕೀವರ್ಡ್ ಬಳಸಿ ಹುಡುಕಿ.'
                  : 'Nyaya Devate refuses to guess or fabricate sections. Try keywords like BNS 318, BNSS 173, BSA 63, bail, Sec 138 cheque, rental, property, RERA, consumer, cyber 1930, or RTI.'}
              </p>
            </div>
          ) : (
            <div className="phase2-shell min-w-0 max-w-full overflow-x-clip flex-1 p-4 rounded-xl bg-navy-950/60 border border-gold-500/20 flex min-w-0 flex-wrap items-center justify-center text-xs text-slateMuted text-center">
              {isKn
                ? 'ಮೇಲಿನ ಬಾಕ್ಸ್‌ನಲ್ಲಿ ಕಾನೂನು ಪ್ರಶ್ನೆ ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ತ್ವರಿತ ಪ್ರಶ್ನೆ ಬಟನ್ ಒತ್ತಿ.'
                : 'Type a legal question above or click a quick-ask chip to view verified citations.'}
            </div>
          )}
        </div>

        {/* Right Column: Citation Verification, Action Checklist & Copy */}
        <div className="phase2-shell min-w-0 max-w-full overflow-x-clip lg:col-span-5 surface-panel p-5 space-y-3.5 flex flex min-w-0 flex-wrap-col justify-between">
          <div className="phase2-shell min-w-0 max-w-full overflow-x-clip space-y-3.5">
            <div className="phase2-shell min-w-0 max-w-full overflow-x-clip flex min-w-0 flex-wrap items-center justify-between gap-2 border-b border-gold-500/20 pb-2.5">
              <h4 className="flex min-w-0 flex-wrap items-center gap-2 text-sm sm:text-base font-bold text-gold-300">
                <Scale className="w-4 h-4 text-gold-400" />
                {isKn ? 'ಪರಿಶೀಲಿತ ಉಲ್ಲೇಖ & ಕ್ರಮಗಳು' : 'Citation Lock & Action Guide'}
              </h4>
              {result.primary && (
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-w-0 flex-wrap items-center gap-1 px-2.5 py-1 rounded-lg bg-gold-500/15 hover:bg-gold-500/25 border border-gold-500/35 text-[11px] font-bold text-gold-200 transition"
                >
                  {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  {copied ? (isKn ? 'ಕಾಪಿ ಆಯಿತು' : 'Copied') : isKn ? 'ಉತ್ತರ ಕಾಪಿ' : 'Copy Answer'}
                </button>
              )}
            </div>

            <div
              className={`p-3 rounded-xl border space-y-1 ${
                result.status === 'answered'
                  ? 'bg-emerald-500/15 border-emerald-400/45 text-emerald-200'
                  : result.status === 'out-of-corpus'
                    ? 'bg-amber-500/15 border-amber-400/45 text-amber-200'
                    : 'bg-navy-950/80 border-gold-500/25 text-slateMuted'
              }`}
            >
              <div className="phase2-shell min-w-0 max-w-full overflow-x-clip flex min-w-0 flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
                <span className="inline-flex min-w-0 flex-wrap items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5" />
                  {result.status === 'answered'
                    ? isKn
                      ? 'Citation-Locked: 100% ಪರಿಶೀಲಿತ ಮೂಲ'
                      : 'Citation-Locked: Verified Statutory Source'
                    : result.status === 'out-of-corpus'
                      ? isKn
                        ? 'Hallucination ಗಾರ್ಡ್ ಸಕ್ರಿಯ'
                        : 'Anti-Hallucination Guard Active'
                      : isKn
                        ? 'ಪ್ರಶ್ನೆಗೆ ಸಿದ್ಧ'
                        : 'Ready for Query'}
                </span>
                {result.status === 'answered' && (
                  <span className="px-2 py-0.5 rounded-full bg-navy-950/50 text-[11px]">
                    {result.confidence}%
                  </span>
                )}
              </div>
              <div className="phase2-shell min-w-0 max-w-full overflow-x-clip text-[11px] opacity-90">
                {isKn
                  ? '100% ಬ್ರೌಸರ್-ಲೋಕಲ್ RAG ಎಂಜಿನ್ (Cloudflare Worker /api/legal-explain ಸಿದ್ಧ)'
                  : '100% Browser-Local RAG Engine (Cloudflare Worker /api/legal-explain ready)'}
              </div>
            </div>

            {result.primary ? (
              <div className="phase2-shell min-w-0 max-w-full overflow-x-clip space-y-2">
                <div className="phase2-shell min-w-0 max-w-full overflow-x-clip text-[11.5px] font-bold text-emerald-300">
                  {isKn ? 'ನಾಗರಿಕರಿಗೆ ಪ್ರಾಯೋಗಿಕ ಮುಂದಿನ ಕ್ರಮಗಳು:' : 'Practical Action Steps:'}
                </div>
                <ul className="space-y-2">
                  {(isKn ? result.primary.stepsKn : result.primary.stepsEn).map((step, i) => (
                    <li key={i} className="flex min-w-0 flex-wrap items-start gap-2 text-xs text-ivory/90 leading-snug">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="phase2-shell min-w-0 max-w-full overflow-x-clip space-y-1.5 text-xs text-slateMuted">
                <div className="phase2-shell min-w-0 max-w-full overflow-x-clip font-bold text-gold-300">
                  {isKn ? 'ಒಳಗೊಂಡಿರುವ ಮುಖ್ಯ ಕಾಯ್ದೆಗಳು:' : 'Verified Statutory Coverage:'}
                </div>
                <p className="leading-relaxed">
                  {isKn
                    ? 'BNS 2023 • BNSS 2023 • BSA 2023 • NI Act 138 • Hindu Succession • TPA 1882 • Karnataka Rent Act • RERA 2016 • CPA 2019 • Cyber 1930 / RBI • RTI 2005 • Senior Citizens Act.'
                    : 'BNS 2023 • BNSS 2023 • BSA 2023 • NI Act 138 • Hindu Succession • TPA 1882 • Karnataka Rent Act • RERA 2016 • CPA 2019 • Cyber 1930 / RBI • RTI 2005 • Senior Citizens Act.'}
                </p>
              </div>
            )}
          </div>

          <p className="text-[10.5px] text-slateMuted border-t border-gold-500/15 pt-2.5 leading-snug">
            {isKn ? result.disclaimerKn : result.disclaimerEn}
          </p>
        </div>
      </div>

      {/* Full-Width 3-Column Related Verified Statutes Grid */}
      {result.related.length > 0 && (
        <div className="phase2-shell min-w-0 max-w-full overflow-x-clip surface-panel p-4 sm:p-5 space-y-3">
          <div className="phase2-shell min-w-0 max-w-full overflow-x-clip flex min-w-0 flex-wrap items-center justify-between gap-2">
            <h4 className="text-xs sm:text-sm font-bold text-gold-300">
              {result.status === 'out-of-corpus'
                ? isKn
                  ? 'ಪರಿಶೀಲಿಸಿದ ಜನಪ್ರಿಯ ಕಾನೂನು ವಿಷಯಗಳು (ಕ್ಲಿಕ್ ಮಾಡಿ ಓದಿ):'
                  : 'Browse Verified Popular Statutory Topics:'
                : isKn
                  ? 'ಸಂಬಂಧಿತ ಪರಿಶೀಲಿತ ಕಾನೂನು ನಿಬಂಧನೆಗಳು:'
                  : 'Related Verified Statutory Provisions:'}
            </h4>
            <span className="text-[11px] text-slateMuted">
              {isKn ? '1-ಕ್ಲಿಕ್ ವೀಕ್ಷಣೆ' : 'Click to inspect'}
            </span>
          </div>
          <div className="phase2-shell min-w-0 max-w-full overflow-x-clip grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {result.related.map((rel) => (
              <button
                key={rel.id}
                type="button"
                onClick={() => setQuery(isKn ? rel.titleKn : rel.titleEn)}
                className="p-3 rounded-xl bg-navy-950/75 hover:bg-navy-800/90 border border-gold-500/25 hover:border-gold-400/60 text-left space-y-1 transition"
              >
                <div className="phase2-shell min-w-0 max-w-full overflow-x-clip text-[10.5px] font-bold text-emerald-300 truncate">{rel.citation}</div>
                <div className="phase2-shell min-w-0 max-w-full overflow-x-clip text-xs font-bold text-ivory leading-snug">
                  {isKn ? rel.titleKn : rel.titleEn}
                </div>
                <p className="text-[11px] text-slateMuted line-clamp-2 leading-snug">
                  {isKn ? rel.keyRuleKn : rel.keyRuleEn}
                </p>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}