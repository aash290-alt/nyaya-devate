import { useState, type ChangeEvent } from 'react';
import {
  FileWarning,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Upload,
  FileText,
  Copy,
  Check,
  Trash2,
  Sparkles,
  Scale
} from 'lucide-react';
import type { Lang } from '../i18n/config';
import { extractTextFromLocalPdfBuffer } from '../data/noticeXrayEngine';
import {
  scanContractRedFlags,
  type ContractDomain
} from '../data/contractRedFlagEngine';

const SAMPLE_RENTAL_TRAP = `RESIDENTIAL RENTAL AGREEMENT (24 MONTHS LEASE — NOTARIZED / UNREGISTERED)
Landlord: Mr. X, Bengaluru | Tenant: Mr. Y
1. Security Deposit of Rs. 2,00,000 is held by Landlord. Landlord may forfeit the entire security deposit without bills on vacating.
2. Landlord has sole discretion to increase rent by 20% annual hike.
3. If rent is delayed by 5 days, Landlord may disconnect water and electricity supply and lock the premises.
4. Landlord may enter the premises at any time without prior notice and Tenant shall vacate immediately without notice.`;

const SAMPLE_EMPLOYMENT_TRAP = `EMPLOYMENT OFFER & SERVICE AGREEMENT
1. Employee must deposit all original educational certificates and marks cards with HR for 2 years.
2. Service Bond: Employee shall pay Rs. 3,00,000 penalty if you resign before 24 months.
3. Non-Compete: Employee shall not join any competitor for 2 years after leaving the company.
4. Company may terminate immediately without notice, whereas Employee must serve 90 days notice; otherwise relieving letter will be withheld.
5. All inventions created during personal time outside working hours belong exclusively to the Company.`;

const SAMPLE_PROPERTY_TRAP = `ಆಸ್ತಿ ಮಾರಾಟದ ಮುಂಗಡ ಒಪ್ಪಂದ (PROPERTY SALE AGREEMENT)
1. ಒಟ್ಟು ಬೆಲೆ ₹45,00,000. ಬಾಕಿ ಹಣ ₹8 ಲಕ್ಷ ನಗದು ರೂಪದಲ್ಲಿ ಪಾವತಿಸಬೇಕು (Cash payment of Rs. 8,00,000).
2. ಸಬ್-ರಿಜಿಸ್ಟ್ರಾರ್ ನೋಂದಣಿ ಬದಲಾಗಿ ಜಿಪಿಎ ಮೂಲಕ ಮಾಲೀಕತ್ವ (Transfer ownership via GPA / Notarized sale agreement shall confer ownership).
3. ಬ್ಯಾಂಕ್ ಸಾಲ ಅಥವಾ EC ದೋಷ ಕಂಡುಬಂದರೂ ಮುಂಗಡ ಹಣ ಸಂಪೂರ್ಣ ಮುಟ್ಟುಗೋಲು (Forfeit entire advance — no refund even if title fails).
4. ಹಿಂದಿನ ವಿವಾದಗಳಿಗೆ ಮಾರಾಟಗಾರರು ಜವಾಬ್ದಾರರಲ್ಲ (Seller not responsible for title or past litigation).`;

const DOMAIN_OPTIONS: Array<{ id: ContractDomain; kn: string; en: string }> = [
  { id: 'auto', kn: 'ಸ್ವಯಂ ಪತ್ತೆ', en: 'Auto Detect' },
  { id: 'rental', kn: 'ಬಾಡಿಗೆ', en: 'Rental' },
  { id: 'property', kn: 'ಆಸ್ತಿ / ಕ್ರಯ', en: 'Property' },
  { id: 'employment', kn: 'ಉದ್ಯೋಗ', en: 'Employment' }
];

export function ContractRedFlagTool({ lang }: { lang: Lang }) {
  const isKn = lang === 'kn';
  const [domain, setDomain] = useState<ContractDomain>('auto');
  const [contractText, setContractText] = useState('');
  const [fileStatus, setFileStatus] = useState('');
  const [copied, setCopied] = useState(false);

  const result = scanContractRedFlags(contractText, domain);

  const handleLocalFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const lower = file.name.toLowerCase();
    try {
      if (lower.endsWith('.txt') || lower.endsWith('.md')) {
        setContractText(await file.text());
        setFileStatus(isKn ? `ಲೋಕಲ್ ಫೈಲ್ ಓದಲಾಗಿದೆ: ${file.name}` : `Loaded local file: ${file.name}`);
      } else if (lower.endsWith('.pdf')) {
        const extracted = extractTextFromLocalPdfBuffer(await file.arrayBuffer());
        if (extracted.length >= 20) {
          setContractText(extracted);
          setFileStatus(
            isKn
              ? `PDF ನಿಂದ ಲೋಕಲ್ ಪಠ್ಯ ಹೊರತೆಗೆಯಲಾಗಿದೆ: ${file.name}`
              : `Extracted text locally from PDF: ${file.name}`
          );
        } else {
          setFileStatus(
            isKn
              ? 'ಸ್ಕ್ಯಾನ್ ಮಾಡಿದ PDF — ಪಠ್ಯವನ್ನು ಕಾಪಿ ಮಾಡಿ ಕೆಳಗೆ ಪೇಸ್ಟ್ ಮಾಡಿ (ಸರ್ವರ್ ಅಪ್‌ಲೋಡ್ ಇಲ್ಲ).'
              : 'Scanned image PDF — copy text locally and paste below (zero server upload).'
          );
        }
      }
    } catch {
      setFileStatus(
        isKn ? 'ಫೈಲ್ ಓದಲು ಆಗಲಿಲ್ಲ — ಪಠ್ಯ ನೇರವಾಗಿ ಪೇಸ್ಟ್ ಮಾಡಿ.' : 'Could not read file — please paste text directly.'
      );
    }
  };

  const handleCopyReport = async () => {
    const lines = [
      isKn ? '=== ನ್ಯಾಯ ದೇವತೆ — ಕರಾರು Red-Flag ಸ್ಕ್ಯಾನ್ ವರದಿ ===' : '=== NYAYA DEVATE — CONTRACT RED-FLAG REPORT ===',
      `${isKn ? 'ಕರಾರು ಪ್ರಕಾರ' : 'Contract Type'}: ${isKn ? result.domainLabelKn : result.domainLabelEn}`,
      `${isKn ? 'ಅಪಾಯದ ಸ್ಕೋರ್' : 'Risk Score'}: ${result.riskScore}/100 (High: ${result.highCount}, Medium: ${result.mediumCount})`,
      '',
      ...result.flags.map(
        (f, i) =>
          `${i + 1}. [${f.severity.toUpperCase()}] ${isKn ? f.titleKn : f.titleEn} (${f.citation})\n   -> ${isKn ? f.saferClauseKn : f.saferClauseEn}`
      )
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored safely
    }
  };

  const verdictBadge =
    result.verdict === 'high-risk'
      ? {
          cls: 'bg-rose-500/20 border-rose-400/55 text-rose-200',
          kn: '🚨 ಅತಿ ಹೆಚ್ಚು ಅಪಾಯ — ತಿದ್ದುಪಡಿ ಇಲ್ಲದೆ ಸಹಿ ಮಾಡಬೇಡಿ',
          en: '🚨 HIGH RISK — Do Not Sign Without Redlines'
        }
      : result.verdict === 'moderate-risk'
        ? {
            cls: 'bg-amber-500/20 border-amber-400/55 text-amber-200',
            kn: '⚠️ ಮಧ್ಯಮ ಎಚ್ಚರಿಕೆ — ಷರತ್ತುಗಳನ್ನು ಪರಿಷ್ಕರಿಸಿ',
            en: '⚠️ MODERATE RISK — Negotiate Flagged Clauses'
          }
        : result.verdict === 'low-risk'
          ? {
              cls: 'bg-emerald-500/20 border-emerald-400/55 text-emerald-200',
              kn: '✅ ಪ್ರಮುಖ Red-Flag ಕಂಡುಬಂದಿಲ್ಲ',
              en: '✅ No Major Red Flags Detected'
            }
          : {
              cls: 'bg-navy-950/80 border-gold-500/25 text-slateMuted',
              kn: 'ಕರಾರು ಸ್ಕ್ಯಾನ್‌ಗೆ ಸಿದ್ಧ',
              en: 'Ready to Scan Agreement'
            };

  return (
    <div className="phase2-shell min-w-0 max-w-full overflow-x-clip space-y-4 pb-14">
      <div className="phase2-shell min-w-0 max-w-full overflow-x-clip grid lg:grid-cols-12 gap-5 items-stretch">
        {/* Left Column: Contract Input, Type Pills & Samples */}
        <div className="phase2-shell min-w-0 max-w-full overflow-x-clip lg:col-span-7 surface-panel p-5 space-y-3.5 flex flex min-w-0 flex-wrap-col">
          <div className="phase2-shell min-w-0 max-w-full overflow-x-clip space-y-1">
            <div className="phase2-shell min-w-0 max-w-full overflow-x-clip flex min-w-0 flex-wrap items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 text-base font-bold text-gold-300 min-w-0">
                <FileWarning className="w-4 h-4 text-gold-400 shrink-0" />
                <span className="truncate">
                  {isKn
                    ? 'ಕರಾರು Red-Flag ಸ್ಕ್ಯಾನರ್ (ಬಾಡಿಗೆ / ಆಸ್ತಿ / ಉದ್ಯೋಗ)'
                    : 'Contract Red-Flag Scanner (Rental / Property / Job)'}
                </span>
              </h3>
              <span className="inline-flex min-w-0 flex-wrap items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-[11px] font-semibold text-emerald-300 shrink-0">
                <ShieldCheck className="w-3.5 h-3.5" />
                100% Local
              </span>
            </div>
            <p className="text-xs text-slateMuted leading-snug">
              {isKn
                ? 'ಸಹಿ ಮಾಡುವ ಮುನ್ನ ಬಾಡಿಗೆ, ಆಸ್ತಿ ಅಥವಾ ಉದ್ಯೋಗ ಒಪ್ಪಂದದ ಪಠ್ಯ ಹಾಕಿ — ಅಪಾಯಕಾರಿ ಷರತ್ತುಗಳು ಮತ್ತು ಪರ್ಯಾಯ ಸುರಕ್ಷಿತ ವಾಕ್ಯ ಪಡೆಯಿರಿ.'
                : 'Scan rental, property, or employment contracts before signing — spots illegal clauses and gives safer counter-wording.'}
            </p>
          </div>

          {/* Domain Selector + Sample Presets */}
          <div className="phase2-shell min-w-0 max-w-full overflow-x-clip flex flex min-w-0 flex-wrap-wrap items-center gap-1.5">
            {DOMAIN_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setDomain(opt.id)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition ${
                  domain === opt.id
                    ? 'bg-gold-500 text-navy-950 border-gold-300'
                    : 'bg-navy-950/75 text-ivory/80 border-gold-500/20 hover:border-gold-400/50'
                }`}
              >
                {isKn ? opt.kn : opt.en}
              </button>
            ))}
          </div>

          <div className="phase2-shell min-w-0 max-w-full overflow-x-clip flex flex min-w-0 flex-wrap-wrap items-center gap-2">
            <span className="inline-flex min-w-0 flex-wrap items-center gap-1 text-[11px] font-semibold text-slateMuted">
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              {isKn ? 'ಮಾದರಿಗಳು:' : 'Samples:'}
            </span>
            <button
              type="button"
              onClick={() => {
                setDomain('rental');
                setContractText(SAMPLE_RENTAL_TRAP);
                setFileStatus('');
              }}
              className="px-2.5 py-1.5 rounded-xl bg-gold-500/15 hover:bg-gold-500/25 border border-gold-500/35 text-[11px] font-semibold text-gold-200 transition"
            >
              {isKn ? 'ಬಾಡಿಗೆ ಒಪ್ಪಂದ' : 'Rental Trap'}
            </button>
            <button
              type="button"
              onClick={() => {
                setDomain('property');
                setContractText(SAMPLE_PROPERTY_TRAP);
                setFileStatus('');
              }}
              className="px-2.5 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/40 text-[11px] font-semibold text-rose-200 transition"
            >
              {isKn ? 'ಆಸ್ತಿ / GPA ಒಪ್ಪಂದ' : 'Property / GPA Trap'}
            </button>
            <button
              type="button"
              onClick={() => {
                setDomain('employment');
                setContractText(SAMPLE_EMPLOYMENT_TRAP);
                setFileStatus('');
              }}
              className="px-2.5 py-1.5 rounded-xl bg-navy-950/80 hover:bg-navy-800 border border-gold-500/25 text-[11px] font-semibold text-ivory/85 transition"
            >
              {isKn ? 'ಉದ್ಯೋಗ ಬಾಂಡ್' : 'Job Bond Trap'}
            </button>
            {contractText && (
              <button
                type="button"
                onClick={() => {
                  setContractText('');
                  setFileStatus('');
                }}
                className="ml-auto inline-flex min-w-0 flex-wrap items-center gap-1 px-2.5 py-1.5 rounded-xl bg-navy-950/80 border border-gold-500/20 text-[11px] text-slateMuted hover:text-ivory"
              >
                <Trash2 className="w-3.5 h-3.5" />
                {isKn ? 'ಅಳಿಸಿ' : 'Clear'}
              </button>
            )}
          </div>

          <label className="flex min-w-0 flex-wrap items-center justify-between gap-3 p-2.5 rounded-xl border border-dashed border-gold-500/40 bg-navy-950/60 hover:bg-navy-950/85 cursor-pointer transition">
            <div className="phase2-shell min-w-0 max-w-full overflow-x-clip flex min-w-0 flex-wrap items-center gap-2.5 text-xs">
              <Upload className="w-4 h-4 text-gold-400 shrink-0" />
              <div>
                <div className="phase2-shell min-w-0 max-w-full overflow-x-clip font-semibold text-ivory">
                  {isKn ? 'ಲೋಕಲ್ ಕರಾರು ಫೈಲ್ ಆಯ್ಕೆ (.TXT / .PDF)' : 'Load Local Agreement File (.TXT / .PDF)'}
                </div>
                <div className="phase2-shell min-w-0 max-w-full overflow-x-clip text-[11px] text-slateMuted">
                  {isKn ? '100% ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲೇ ಸ್ಕ್ಯಾನ್ ಆಗುತ್ತದೆ — ಸರ್ವರ್ ಅಪ್‌ಲೋಡ್ ಇಲ್ಲ.' : 'Scanned 100% locally in your browser — zero upload.'}
                </div>
              </div>
            </div>
            <input type="file" accept=".txt,.md,.pdf" onChange={handleLocalFile} className="sr-only" />
            <span className="px-2.5 py-1 rounded-lg bg-gold-500/20 text-gold-300 text-[11px] font-bold shrink-0">
              {isKn ? 'ಆಯ್ಕೆ' : 'Browse'}
            </span>
          </label>

          {fileStatus && (
            <div className="phase2-shell min-w-0 max-w-full overflow-x-clip flex min-w-0 flex-wrap items-center gap-2 px-3 py-2 rounded-xl bg-navy-950/75 border border-gold-500/25 text-[11.5px] text-gold-200">
              <FileText className="w-3.5 h-3.5 shrink-0" />
              <span>{fileStatus}</span>
            </div>
          )}

          <textarea
            rows={9}
            value={contractText}
            onChange={(e) => setContractText(e.target.value)}
            placeholder={
              isKn
                ? 'ಬಾಡಿಗೆ ಒಪ್ಪಂದ, ಆಸ್ತಿ ಕರಾರು ಅಥವಾ ಉದ್ಯೋಗ ಆಫರ್ ಲೆಟರ್ ಪಠ್ಯವನ್ನು ಇಲ್ಲಿ ಪೇಸ್ಟ್ ಮಾಡಿ...'
                : 'Paste clauses from your rental agreement, sale deed, or job offer letter here...'
            }
            className="w-full flex min-w-0 flex-wrap-1 rounded-xl bg-navy-950/85 border border-gold-500/30 p-3.5 text-xs sm:text-sm text-ivory placeholder:text-slateMuted/70 focus:outline-none focus:border-gold-400 leading-relaxed"
          />
        </div>

        {/* Right Column: Live Risk Dashboard & Negotiation Guidance */}
        <div className="phase2-shell min-w-0 max-w-full overflow-x-clip lg:col-span-5 surface-panel p-5 space-y-3.5 flex flex min-w-0 flex-wrap-col justify-between">
          <div className="phase2-shell min-w-0 max-w-full overflow-x-clip space-y-3.5">
            <div className="phase2-shell min-w-0 max-w-full overflow-x-clip flex min-w-0 flex-wrap items-center justify-between gap-2 border-b border-gold-500/20 pb-2.5">
              <h4 className="flex min-w-0 flex-wrap items-center gap-2 text-sm sm:text-base font-bold text-gold-300">
                <Scale className="w-4 h-4 text-gold-400" />
                {isKn ? 'ಕರಾರು ಅಪಾಯದ ವರದಿ' : 'Contract Risk Diagnostic'}
              </h4>
              {result.verdict !== 'empty' && (
                <button
                  type="button"
                  onClick={handleCopyReport}
                  className="inline-flex min-w-0 flex-wrap items-center gap-1 px-2.5 py-1 rounded-lg bg-gold-500/15 hover:bg-gold-500/25 border border-gold-500/35 text-[11px] font-bold text-gold-200 transition"
                >
                  {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  {copied ? (isKn ? 'ಕಾಪಿ ಆಯಿತು' : 'Copied') : isKn ? 'ವರದಿ ಕಾಪಿ' : 'Copy Report'}
                </button>
              )}
            </div>

            <div className={`p-3 rounded-xl border space-y-1 ${verdictBadge.cls}`}>
              <div className="phase2-shell min-w-0 max-w-full overflow-x-clip flex min-w-0 flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-extrabold">{isKn ? verdictBadge.kn : verdictBadge.en}</span>
                {result.verdict !== 'empty' && (
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-navy-950/50 shrink-0">
                    {isKn ? 'ಅಪಾಯ' : 'Risk'}: {result.riskScore}/100
                  </span>
                )}
              </div>
              <div className="phase2-shell min-w-0 max-w-full overflow-x-clip text-[11.5px] font-semibold opacity-95">
                {isKn ? result.domainLabelKn : result.domainLabelEn}
              </div>
            </div>

            {result.verdict !== 'empty' && (
              <div className="phase2-shell min-w-0 max-w-full overflow-x-clip grid grid-cols-3 gap-2 text-center">
                <div className="phase2-shell min-w-0 max-w-full overflow-x-clip p-2.5 rounded-xl bg-navy-950/75 border border-rose-500/30">
                  <div className="phase2-shell min-w-0 max-w-full overflow-x-clip text-lg font-extrabold text-rose-300">{result.highCount}</div>
                  <div className="phase2-shell min-w-0 max-w-full overflow-x-clip text-[10.5px] text-slateMuted">{isKn ? 'ಹೈ ರಿಸ್ಕ್' : 'High Risk'}</div>
                </div>
                <div className="phase2-shell min-w-0 max-w-full overflow-x-clip p-2.5 rounded-xl bg-navy-950/75 border border-amber-500/30">
                  <div className="phase2-shell min-w-0 max-w-full overflow-x-clip text-lg font-extrabold text-amber-300">{result.mediumCount}</div>
                  <div className="phase2-shell min-w-0 max-w-full overflow-x-clip text-[10.5px] text-slateMuted">{isKn ? 'ಎಚ್ಚರಿಕೆ' : 'Caution'}</div>
                </div>
                <div className="phase2-shell min-w-0 max-w-full overflow-x-clip p-2.5 rounded-xl bg-navy-950/75 border border-emerald-500/30">
                  <div className="phase2-shell min-w-0 max-w-full overflow-x-clip text-lg font-extrabold text-emerald-300">{result.safeClausesFound}</div>
                  <div className="phase2-shell min-w-0 max-w-full overflow-x-clip text-[10.5px] text-slateMuted">{isKn ? 'ಸುರಕ್ಷಿತ ಅಂಶ' : 'Safe Cues'}</div>
                </div>
              </div>
            )}

            <div className="phase2-shell min-w-0 max-w-full overflow-x-clip space-y-1.5">
              <div className="phase2-shell min-w-0 max-w-full overflow-x-clip text-[11.5px] font-bold text-emerald-300">
                {isKn ? 'ಸಹಿ ಮಾಡುವ ಮುನ್ನ ಮಾತುಕತೆ ಸಲಹೆಗಳು:' : 'Pre-Signing Negotiation Steps:'}
              </div>
              <ul className="space-y-1.5">
                {(isKn ? result.negotiationTipsKn : result.negotiationTipsEn).map((tip, i) => (
                  <li key={i} className="flex min-w-0 flex-wrap items-start gap-2 text-xs text-ivory/90 leading-snug">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="text-[10.5px] text-slateMuted border-t border-gold-500/15 pt-2.5 leading-snug">
            {isKn
              ? 'BCI Rule 36 ಸೂಚನೆ: ಇದು ಕರಾರು ಅಪಾಯ ಗುರುತಿಸುವ ಪ್ರಾಥಮಿಕ ಅರಿವು ಸಾಧನ ಮಾತ್ರ — ಹೆಚ್ಚಿನ ಮೌಲ್ಯದ ಒಪ್ಪಂದಗಳಿಗೆ ವಕೀಲರ ಪರಿಶೀಲನೆ ಪಡೆಯಿರಿ.'
              : 'BCI Rule 36 Note: Preliminary contract-awareness screener only — consult an advocate before executing high-value deeds.'}
          </p>
        </div>
      </div>

      {/* Full-Width 3-Column Red-Flags & Safer Counter-Clauses Grid */}
      {result.flags.length > 0 && (
        <div className="phase2-shell min-w-0 max-w-full overflow-x-clip surface-panel p-4 sm:p-5 space-y-3 border-rose-500/30">
          <div className="phase2-shell min-w-0 max-w-full overflow-x-clip flex min-w-0 flex-wrap items-center justify-between gap-2">
            <h4 className="flex min-w-0 flex-wrap items-center gap-2 text-xs sm:text-sm font-bold text-rose-300">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              {isKn
                ? `ಪತ್ತೆಯಾದ ಅಪಾಯಕಾರಿ ಷರತ್ತುಗಳು & ಪರ್ಯಾಯ ಸಲಹೆ (${result.flags.length})`
                : `Flagged Clauses & Safer Counter-Wording (${result.flags.length})`}
            </h4>
            <span className="text-[11px] text-slateMuted">
              {isKn ? 'ಕಾನೂನು ಉಲ್ಲೇಖ ಸಹಿತ' : 'With statutory references'}
            </span>
          </div>

          <div className="phase2-shell min-w-0 max-w-full overflow-x-clip grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {result.flags.map((flag) => (
              <div
                key={flag.id}
                className={`p-3.5 rounded-xl border space-y-2 flex flex-col justify-between ${
                  flag.severity === 'high'
                    ? 'bg-rose-500/10 border-rose-400/45'
                    : 'bg-amber-500/10 border-amber-400/40'
                }`}
              >
                <div className="phase2-shell min-w-0 max-w-full overflow-x-clip space-y-1.5">
                  <div className="phase2-shell min-w-0 max-w-full overflow-x-clip flex min-w-0 flex-wrap items-center justify-between gap-2 text-[10.5px]">
                    <span
                      className={`px-2 py-0.5 rounded-full font-extrabold ${
                        flag.severity === 'high'
                          ? 'bg-rose-500/25 text-rose-200'
                          : 'bg-amber-500/25 text-amber-200'
                      }`}
                    >
                      {flag.severity === 'high'
                        ? isKn
                          ? 'ಹೈ ರಿಸ್ಕ್'
                          : 'HIGH RISK'
                        : isKn
                          ? 'ಎಚ್ಚರಿಕೆ'
                          : 'CAUTION'}
                    </span>
                    <span className="text-gold-300 font-semibold truncate">{flag.citation}</span>
                  </div>
                  <div className="phase2-shell min-w-0 max-w-full overflow-x-clip text-xs font-bold text-ivory leading-snug">
                    {isKn ? flag.titleKn : flag.titleEn}
                  </div>
                  <p className="text-[11.5px] text-ivory/85 leading-snug">
                    {isKn ? flag.issueKn : flag.issueEn}
                  </p>
                </div>

                <div className="phase2-shell min-w-0 max-w-full overflow-x-clip p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-[11px] text-emerald-200 leading-snug">
                  {isKn ? flag.saferClauseKn : flag.saferClauseEn}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}