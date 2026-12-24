import { useEffect, useState } from 'react';
import {
  ClipboardList,
  Copy,
  Check,
  MessageCircle,
  Printer,
  ShieldCheck,
  Languages
} from 'lucide-react';
import type { Lang } from '../i18n/config';

type CaseTypeId = 'civil-property' | 'criminal-cheque' | 'family-divorce';
type CaseStageId = 'new-case' | 'notice-received' | 'pending-court';

interface DocItem {
  id: string;
  kn: string;
  en: string;
}

const CASE_TYPES: Array<{ id: CaseTypeId; kn: string; en: string }> = [
  { id: 'civil-property', kn: 'ಸಿವಿಲ್ / ಆಸ್ತಿ (Civil / Property)', en: 'Civil / Property' },
  { id: 'criminal-cheque', kn: 'ಕ್ರಿಮಿನಲ್ / ಚೆಕ್ ಬೌನ್ಸ್ (Criminal / Cheque Bounce)', en: 'Criminal / Cheque Bounce' },
  { id: 'family-divorce', kn: 'ಕೌಟುಂಬಿಕ / ವಿಚ್ಛೇದನ (Family / Divorce)', en: 'Family / Divorce' }
];

const CASE_STAGES: Array<{ id: CaseStageId; kn: string; en: string }> = [
  { id: 'new-case', kn: 'ಹೊಸ ಪ್ರಕರಣ (New Case)', en: 'New Case' },
  { id: 'notice-received', kn: 'ಲೀಗಲ್ ನೋಟಿಸ್ ಬಂದಿದೆ (Received Legal Notice)', en: 'Received Legal Notice' },
  { id: 'pending-court', kn: 'ಕೋರ್ಟ್‌ನಲ್ಲಿ ಬಾಕಿ ಇದೆ (Pending in Court)', en: 'Pending in Court' }
];

const DOCS_BY_CASE_TYPE: Record<CaseTypeId, DocItem[]> = {
  'civil-property': [
    { id: 'id-proof', kn: 'ಗುರುತಿನ ಚೀಟಿ (Aadhaar/PAN)', en: 'ID Proof (Aadhaar/PAN)' },
    { id: 'khata', kn: 'ಖಾತಾ (Khata)', en: 'Khata Certificate' },
    { id: 'rtc', kn: 'ಪಹಣಿ (RTC)', en: 'RTC / Pahani' },
    { id: 'sale-deed', kn: 'ಕ್ರಯಪತ್ರ (Sale Deed)', en: 'Sale Deed' },
    { id: 'ec', kn: 'EC', en: 'Encumbrance Certificate (EC)' },
    { id: 'court-notice', kn: 'ಕೋರ್ಟ್ ನೋಟಿಸ್', en: 'Court Notice' }
  ],
  'criminal-cheque': [
    { id: 'id-proof', kn: 'ಗುರುತಿನ ಚೀಟಿ', en: 'ID Proof' },
    { id: 'fir-copy', kn: 'FIR ಪ್ರತಿ', en: 'FIR Copy' },
    { id: 'cheque-copy', kn: 'ಚೆಕ್ ಪ್ರತಿ (Cheque Copy)', en: 'Cheque Copy' },
    { id: 'bank-memo', kn: 'ಬ್ಯಾಂಕ್ ಮೆಮೊ (Bank Memo)', en: 'Bank Return Memo' },
    { id: 'legal-notice', kn: 'ಲೀಗಲ್ ನೋಟಿಸ್', en: 'Legal Notice' }
  ],
  'family-divorce': [
    { id: 'id-proof', kn: 'ಗುರುತಿನ ಚೀಟಿ', en: 'ID Proof' },
    { id: 'marriage-cert', kn: 'ಮದುವೆ ಪತ್ರ (Marriage Certificate)', en: 'Marriage Certificate' },
    { id: 'address-proof', kn: 'ವಿಳಾಸ ಪುರಾವೆ', en: 'Address Proof' },
    { id: 'notice-copy', kn: 'ನೋಟಿಸ್ ಪ್ರತಿ', en: 'Notice Copy' }
  ]
};

function getTodayDdMmYyyy(): string {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

function formatIsoToDdMmYyyy(iso: string): string {
  const parts = iso.split('-');
  if (parts.length !== 3) return iso;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function autoCapitalizeWords(value: string): string {
  return value.replace(/(^|\s)([a-z])/g, (_, sep: string, ch: string) => `${sep}${ch.toUpperCase()}`);
}

export function ClientIntakeTool({ lang }: { lang: Lang }) {
  const [localLang, setLocalLang] = useState<Lang>(lang);
  useEffect(() => {
    setLocalLang(lang);
  }, [lang]);

  const isKn = localLang === 'kn';
  const todayFormatted = getTodayDdMmYyyy();

  const [clientName, setClientName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [cityAddress, setCityAddress] = useState(isKn ? 'ಬೆಂಗಳೂರು' : 'Bengaluru');
  const [caseType, setCaseType] = useState<CaseTypeId>('civil-property');
  const [caseStage, setCaseStage] = useState<CaseStageId>('new-case');
  const [oppositeParty, setOppositeParty] = useState('');
  const [urgentDate, setUrgentDate] = useState('');
  const [facts, setFacts] = useState('');
  const [checkedDocs, setCheckedDocs] = useState<string[]>(['id-proof']);
  const [copied, setCopied] = useState(false);

  const activeDocList = DOCS_BY_CASE_TYPE[caseType];

  const handleCaseTypeChange = (nextType: CaseTypeId) => {
    setCaseType(nextType);
    setCheckedDocs(['id-proof']);
  };

  const toggleDoc = (id: string) => {
    setCheckedDocs((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const selectedCaseTypeLabel =
    CASE_TYPES.find((c) => c.id === caseType)?.[isKn ? 'kn' : 'en'] ?? '';
  const selectedCaseStageLabel =
    CASE_STAGES.find((s) => s.id === caseStage)?.[isKn ? 'kn' : 'en'] ?? '';
  const selectedDocLabels = activeDocList
    .filter((d) => checkedDocs.includes(d.id))
    .map((d) => (isKn ? d.kn : d.en));

  const noneText = isKn ? 'ಯಾವುದೂ ಇಲ್ಲ (None)' : 'None';

  const summaryText = [
    isKn ? '=== ವಕೀಲರ ಚೇಂಬರ್ ಕ್ಲೈಂಟ್ ಇಂಟೇಕ್ ಶೀಟ್ ===' : '=== ADVOCATE CHAMBER CLIENT INTAKE SHEET ===',
    `${isKn ? 'ದಿನಾಂಕ' : 'Date'}: ${todayFormatted}`,
    `${isKn ? 'ಕಕ್ಷಿದಾರರ ಹೆಸರು' : 'Client Name'}: ${clientName.trim() || noneText}`,
    `${isKn ? 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ' : 'Mobile Number'}: ${mobileNumber.trim() || noneText}`,
    `${isKn ? 'ಊರು / ವಿಳಾಸ' : 'City / Address'}: ${cityAddress.trim() || noneText}`,
    `${isKn ? 'ಪ್ರಕರಣದ ಪ್ರಕಾರ' : 'Case Type'}: ${selectedCaseTypeLabel}`,
    `${isKn ? 'ಪ್ರಕರಣದ ಹಂತ' : 'Case Stage'}: ${selectedCaseStageLabel}`,
    `${isKn ? 'ಪ್ರತಿವಾದಿ (Opposite Party)' : 'Opposite Party'}: ${oppositeParty.trim() || noneText}`,
    `${isKn ? 'ತುರ್ತು ದಿನಾಂಕ (Urgent Date)' : 'Urgent Date'}: ${urgentDate ? formatIsoToDdMmYyyy(urgentDate) : noneText}`,
    `${isKn ? 'ಲಭ್ಯವಿರುವ ದಾಖಲೆಗಳು' : 'Available Documents'}: ${selectedDocLabels.length > 0 ? selectedDocLabels.join(', ') : noneText}`,
    '',
    `${isKn ? 'ಸಂಕ್ಷಿಪ್ತ ವಿವರಣೆ' : 'Brief Description'}:`,
    facts.trim() || noneText,
    '',
    isKn
      ? 'ಗೌಪ್ಯತಾ ಸೂಚನೆ: ಈ ವಿವರಗಳು 100% ಸ್ಥಳೀಯವಾಗಿ (Browser-Local) ಸಿದ್ಧಪಡಿಸಲಾಗಿದೆ.'
      : 'Privacy Note: These details are prepared 100% locally in your browser (Browser-Local, zero upload).'
  ].join('\n');

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(summaryText)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored safely
    }
  };

  return (
    <>
      <div className="grid lg:grid-cols-12 gap-5 items-start print:hidden">
        {/* Left Column: Smart Intake Form */}
        <div className="lg:col-span-7 surface-panel p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
            <div className="w-full flex-1 min-w-0 space-y-1">
              <h3 className="flex items-center gap-2 text-base font-bold text-gold-300 leading-[1.65] break-words">
                <ClipboardList className="w-4 h-4 text-gold-400 shrink-0" />
                {isKn
                  ? 'ವಕೀಲರ ಕ್ಲೈಂಟ್ ಇಂಟೇಕ್ ಫಾರ್ಮ್ (Client Intake)'
                  : 'Advocate Chamber Client Intake Form'}
              </h3>
              <p className="text-xs text-slateMuted">
                {isKn
                  ? `ದಿನಾಂಕ: ${todayFormatted} • ಮೊದಲ ಭೇಟಿಯಲ್ಲೇ ಕಕ್ಷಿದಾರರ ವಿವರ ಮತ್ತು ದಾಖಲೆ ಪಟ್ಟಿಯನ್ನು ಅಚ್ಚುಕಟ್ಟಾಗಿ ಸಂಗ್ರಹಿಸಿ.`
                  : `Date: ${todayFormatted} • Capture structured client facts, stage, and document checklists locally.`}
              </p>
            </div>

            <div className="self-start shrink-0 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setLocalLang((prev) => (prev === 'kn' ? 'en' : 'kn'))}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gold-500/15 hover:bg-gold-500/25 border border-gold-500/40 text-[11px] font-bold text-gold-200 transition"
              >
                <Languages className="w-3.5 h-3.5" />
                {isKn ? 'English' : 'ಕನ್ನಡ'}
              </button>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-[11px] font-semibold text-emerald-300">
                <ShieldCheck className="w-3.5 h-3.5" />
                DPDP Local
              </span>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3 text-xs">
            <label className="space-y-1">
              <span className="font-semibold text-gold-200">
                {isKn ? 'ಕಕ್ಷಿದಾರರ ಹೆಸರು (Client Name)' : 'Client Full Name'}
              </span>
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(autoCapitalizeWords(e.target.value))}
                placeholder={isKn ? 'ಉದಾ: Raamanna / ರಾಮಣ್ಣ' : 'e.g., Raamanna'}
                className="w-full px-3 py-2 rounded-xl bg-navy-950/85 border border-gold-500/30 text-ivory focus:outline-none focus:border-gold-400"
              />
            </label>

            <label className="space-y-1">
              <span className="font-semibold text-gold-200">
                {isKn ? 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ (Mobile Number)' : 'Mobile Number'}
              </span>
              <input
                type="tel"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                placeholder={isKn ? 'ಉದಾ: 98450 XXXXX' : 'e.g., 98450 XXXXX'}
                className="w-full px-3 py-2 rounded-xl bg-navy-950/85 border border-gold-500/30 text-ivory focus:outline-none focus:border-gold-400"
              />
            </label>

            <label className="space-y-1 sm:col-span-2">
              <span className="font-semibold text-gold-200">
                {isKn ? 'ಊರು / ವಿಳಾಸ (City/Address)' : 'City / Address'}
              </span>
              <input
                type="text"
                value={cityAddress}
                onChange={(e) => setCityAddress(e.target.value)}
                placeholder={isKn ? 'ಉದಾ: ಜೆ.ಪಿ. ನಗರ, ಬೆಂಗಳೂರು' : 'e.g., J.P. Nagar, Bengaluru'}
                className="w-full px-3 py-2 rounded-xl bg-navy-950/85 border border-gold-500/30 text-ivory focus:outline-none focus:border-gold-400"
              />
            </label>

            <label className="space-y-1">
              <span className="font-semibold text-gold-200">
                {isKn ? 'ಪ್ರಕರಣದ ಪ್ರಕಾರ (Case Type)' : 'Case Type'}
              </span>
              <select
                value={caseType}
                onChange={(e) => handleCaseTypeChange(e.target.value as CaseTypeId)}
                className="w-full px-3 py-2 rounded-xl bg-navy-950/85 border border-gold-500/30 text-ivory focus:outline-none focus:border-gold-400"
              >
                {CASE_TYPES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {isKn ? c.kn : c.en}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1">
              <span className="font-semibold text-gold-200">
                {isKn ? 'ಪ್ರಕರಣದ ಹಂತ (Case Stage)' : 'Case Stage'}
              </span>
              <select
                value={caseStage}
                onChange={(e) => setCaseStage(e.target.value as CaseStageId)}
                className="w-full px-3 py-2 rounded-xl bg-navy-950/85 border border-gold-500/30 text-ivory focus:outline-none focus:border-gold-400"
              >
                {CASE_STAGES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {isKn ? s.kn : s.en}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1">
              <span className="font-semibold text-gold-200">
                {isKn ? 'ಪ್ರತಿವಾದಿ (Opposite Party)' : 'Opposite Party'}
              </span>
              <input
                type="text"
                value={oppositeParty}
                onChange={(e) => setOppositeParty(e.target.value)}
                placeholder={isKn ? 'ಐಚ್ಛಿಕ — ವ್ಯಕ್ತಿ / ಕಂಪನಿ' : 'Optional — Person / Company'}
                className="w-full px-3 py-2 rounded-xl bg-navy-950/85 border border-gold-500/30 text-ivory focus:outline-none focus:border-gold-400"
              />
            </label>

            <label className="space-y-1">
              <span className="font-semibold text-gold-200">
                {isKn ? 'ತುರ್ತು ದಿನಾಂಕ (Urgent Date)' : 'Urgent Date / Hearing'}
              </span>
              <input
                type="date"
                value={urgentDate}
                onChange={(e) => setUrgentDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-navy-950/85 border border-gold-500/30 text-ivory focus:outline-none focus:border-gold-400"
              />
            </label>
          </div>

          {/* Dynamic Document Checklist */}
          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold text-gold-200">
                {isKn ? 'ಲಭ್ಯವಿರುವ ದಾಖಲೆಗಳ ಚೆಕ್‌ಲಿಸ್ಟ್' : 'Dynamic Document Checklist'}
              </span>
              <span className="text-[11px] text-slateMuted">
                {selectedDocLabels.length}/{activeDocList.length}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {activeDocList.map((d) => {
                const checked = checkedDocs.includes(d.id);
                return (
                  <label
                    key={d.id}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border cursor-pointer transition ${
                      checked
                        ? 'bg-gold-500/20 border-gold-400/50 text-gold-200'
                        : 'bg-navy-950/70 border-gold-500/20 text-ivory/80'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleDoc(d.id)}
                      className="accent-gold-400"
                    />
                    <span>{isKn ? d.kn : d.en}</span>
                  </label>
                );
              })}
            </div>
          </div>

          <label className="block space-y-1 text-xs">
            <span className="font-semibold text-gold-200">
              {isKn ? 'ಸಂಕ್ಷಿಪ್ತ ವಿವರಣೆ (Brief Description)' : 'Brief Description'}
            </span>
            <textarea
              rows={4}
              value={facts}
              onChange={(e) => setFacts(e.target.value)}
              placeholder={
                isKn
                  ? 'ಉದಾ: ಪಿತ್ರಾರ್ಜಿತ ಆಸ್ತಿ ವಿಭಾಗ, ಜಮೀನು ಒತ್ತುವರಿ, ಚೆಕ್ ಬೌನ್ಸ್ ಮೊತ್ತ...'
                  : 'e.g., Ancestral property partition, land encroachment, cheque bounce amount...'
              }
              className="w-full px-3 py-2.5 rounded-xl bg-navy-950/85 border border-gold-500/30 text-ivory placeholder:text-slateMuted/75 focus:outline-none focus:border-gold-400"
            />
          </label>
        </div>

        {/* Right Column: Live Structured Preview & One-Click Actions */}
        <div className="lg:col-span-5 lg:sticky lg:top-20 surface-panel p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2 border-b border-gold-500/20 pb-3">
            <h4 className="text-sm sm:text-base font-bold text-gold-300">
              {isKn ? 'ಲೈವ್ ಇಂಟೇಕ್ ಶೀಟ್ ಪ್ರಿವ್ಯೂ' : 'Live Intake Sheet Preview'}
            </h4>
            <span className="text-[11px] font-semibold text-emerald-300">{todayFormatted}</span>
          </div>

          <pre className="whitespace-pre-wrap font-sans text-xs text-ivory/90 bg-navy-950/75 border border-gold-500/20 rounded-xl p-3.5 leading-relaxed max-h-[380px] overflow-y-auto">
            {summaryText}
          </pre>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 text-xs font-bold transition"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? (isKn ? 'ಕಾಪಿ ಆಯಿತು!' : 'Copied!') : isKn ? 'ಪಠ್ಯ ಕಾಪಿ ಮಾಡಿ' : 'Copy Text'}
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              {isKn ? 'WhatsApp ಹಂಚಿ' : 'Share on WhatsApp'}
            </a>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-navy-950/85 hover:bg-navy-800 border border-gold-500/35 text-ivory/90 text-xs font-semibold transition"
            >
              <Printer className="w-3.5 h-3.5" />
              {isKn ? 'ಪ್ರಿಂಟ್ / PDF' : 'Download / Print PDF'}
            </button>
          </div>
        </div>
      </div>

      {/* Clean Official Print Sheet (Visible only in @media print) */}
      <div className="hidden print:block bg-white text-black p-6 space-y-3 border border-gray-300 rounded">
        <div className="border-b-2 border-black pb-2 flex items-center justify-between">
          <h2 className="text-lg font-bold">
            {isKn ? 'ವಕೀಲರ ಚೇಂಬರ್ ಕ್ಲೈಂಟ್ ಇಂಟೇಕ್ ಶೀಟ್' : 'ADVOCATE CHAMBER CLIENT INTAKE SHEET'}
          </h2>
          <span className="text-xs font-semibold">
            {isKn ? 'ದಿನಾಂಕ:' : 'Date:'} {todayFormatted}
          </span>
        </div>
        <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed">{summaryText}</pre>
      </div>
    </>
  );
}