import { useState, type ChangeEvent } from 'react';
import {
  ScanSearch,
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Upload,
  FileText,
  Copy,
  Check,
  Trash2,
  Clock,
  Scale,
  Sparkles,
  Printer
} from 'lucide-react';
import type { Lang } from '../i18n/config';
import { requestProPassView } from '../navigationHistory';
import { useProPassEntitlement } from '../hooks/useProPassEntitlement';
import {
  analyzeLegalNotice,
  extractTextFromLocalPdfBuffer
} from '../data/noticeXrayEngine';

const SAMPLE_SEC138_KN = `ದಿನಾಂಕ: 20-12-2026
ನೋಂದಾಯಿತ ಅಂಚೆ (RPAD) ಮೂಲಕ ಕಳುಹಿಸಿದ ಕಾನೂನು ನೋಟಿಸ್

ವಿಷಯ: ನೆಗೋಷಿಯಬಲ್ ಇನ್ಸ್ಟ್ರುಮೆಂಟ್ಸ್ ಕಾಯ್ದೆ, 1881 ರ ಸೆಕ್ಷನ್ 138 ಅಡಿಯಲ್ಲಿ ₹3,50,000 ಚೆಕ್ ಬೌನ್ಸ್ ಡಿಮ್ಯಾಂಡ್ ನೋಟಿಸ್.

ನೀವು ನೀಡಿದ ಚೆಕ್ ಸಂಖ್ಯೆ 441820 (₹3,50,000) ಬ್ಯಾಂಕ್‌ನಲ್ಲಿ "Funds Insufficient" ಕಾರಣದಿಂದ ದಿನಾಂಕ 12-12-2026 ರಂದು ಬೌನ್ಸ್ ಆಗಿದೆ. ಈ ನೋಟಿಸ್ ತಲುಪಿದ 15 ದಿನಗಳ ಒಳಗೆ ಪೂರ್ಣ ಮೊತ್ತ ಪಾವತಿಸದಿದ್ದರೆ ನ್ಯಾಯಾಲಯದಲ್ಲಿ ದೂರು ದಾಖಲಿಸಲಾಗುವುದು.`;

const SAMPLE_SCAM_EN = `URGENT SUPREME COURT / CBI ARREST WARRANT ON WHATSAPP
Date: 22-12-2026
Your Aadhaar misused in FedEx parcel & Money Laundering Case. You are placed under DIGITAL ARREST. Stay on WhatsApp Video Call for Skype interrogation.
To clear your name and stop arrest within 2 hours, immediately transfer Rs. 1,50,000 to RBI Verification Account via UPI.
Contact: cbi.officer.verify@gmail.com`;

const SAMPLE_SARFAESI_EN = `STATUTORY DEMAND NOTICE UNDER SECTION 13(2) OF SARFAESI ACT, 2002
Date: 18-12-2026
From: Authorized Officer, Secured Creditor Bank, Bengaluru.
Your Housing Loan account has been classified as NPA with outstanding dues of Rs. 28,40,000.
You are hereby called upon to discharge liabilities in full within 60 days from the date of this notice, failing which measures under Section 13(4) SARFAESI Act will be initiated.`;

interface BrowserTextDetector {
  detect: (source: ImageBitmapSource) => Promise<Array<{ rawValue: string }>>;
}

export function NoticeXrayTool({ lang }: { lang: Lang }) {
  const isKn = lang === 'kn';
  const hasProPass = useProPassEntitlement();
  const [noticeText, setNoticeText] = useState('');
  const [fileStatus, setFileStatus] = useState('');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const result = analyzeLegalNotice(noticeText);

  const handleLocalFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }

    const nameLower = file.name.toLowerCase();
    try {
      if (nameLower.endsWith('.txt') || nameLower.endsWith('.md')) {
        const txt = await file.text();
        setNoticeText(txt);
        setFileStatus(
          isKn
            ? `ಲೋಕಲ್ ಫೈಲ್ ಓದಲಾಗಿದೆ: ${file.name}`
            : `Local text file loaded: ${file.name}`
        );
      } else if (nameLower.endsWith('.pdf')) {
        const buf = await file.arrayBuffer();
        const extracted = extractTextFromLocalPdfBuffer(buf);
        if (extracted.length >= 20) {
          setNoticeText(extracted);
          setFileStatus(
            isKn
              ? `PDF ನಿಂದ ಲೋಕಲ್ ಪಠ್ಯ ಹೊರತೆಗೆಯಲಾಗಿದೆ: ${file.name}`
              : `Extracted text locally from PDF: ${file.name}`
          );
        } else {
          setFileStatus(
            isKn
              ? 'ಇದು ಸ್ಕ್ಯಾನ್ ಮಾಡಿದ ಫೋಟೋ PDF ಆಗಿದೆ — ಪಠ್ಯವನ್ನು ಕಾಪಿ ಮಾಡಿ ಕೆಳಗೆ ಪೇಸ್ಟ್ ಮಾಡಿ (ಸರ್ವರ್ ಅಪ್‌ಲೋಡ್ ಇಲ್ಲ).'
              : 'Scanned image-only PDF detected — copy text via device OCR/Lens and paste below (zero upload).'
          );
        }
      } else if (file.type.startsWith('image/')) {
        const objUrl = URL.createObjectURL(file);
        setPreviewUrl(objUrl);

        const DetectorCtor = (
          window as unknown as { TextDetector?: new () => BrowserTextDetector }
        ).TextDetector;

        if (DetectorCtor && typeof createImageBitmap === 'function') {
          try {
            const bitmap = await createImageBitmap(file);
            const detector = new DetectorCtor();
            const blocks = await detector.detect(bitmap);
            const detectedText = blocks.map((b) => b.rawValue).join('\n').trim();
            if (detectedText) {
              setNoticeText(detectedText);
              setFileStatus(
                isKn
                  ? `ಬ್ರೌಸರ್ ಲೋಕಲ್ OCR ಯಶಸ್ವಿ: ${file.name}`
                  : `Browser-local OCR extracted text from: ${file.name}`
              );
              return;
            }
          } catch {
            // Fall through to clean local guidance
          }
        }

        setFileStatus(
          isKn
            ? 'ಫೋಟೋ ಲೋಕಲ್ ಆಗಿ ತೆರೆಯಲಾಗಿದೆ. ಫೋನ್/Windows Lens ನಿಂದ ಪಠ್ಯ ಕಾಪಿ ಮಾಡಿ ಕೆಳಗಿನ ಬಾಕ್ಸ್‌ನಲ್ಲಿ ಪೇಸ್ಟ್ ಮಾಡಿ.'
            : 'Image loaded locally. Copy text using phone/Windows Lens and paste into the box below.'
        );
      }
    } catch {
      setFileStatus(
        isKn
          ? 'ಫೈಲ್ ಓದಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ — ಪಠ್ಯವನ್ನು ನೇರವಾಗಿ ಕೆಳಗೆ ಪೇಸ್ಟ್ ಮಾಡಿ.'
          : 'Could not read file locally — please paste the notice text directly below.'
      );
    }
  };

  const handleClear = () => {
    setNoticeText('');
    setFileStatus('');
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }
  };

  const handleCopyReport = async () => {
    const lines = [
      isKn ? '=== ನ್ಯಾಯ ದೇವತೆ — ಲೀಗಲ್ ನೋಟಿಸ್ X-Ray ವರದಿ ===' : '=== NYAYA DEVATE — LEGAL NOTICE X-RAY REPORT ===',
      `${isKn ? 'ವರ್ಗ' : 'Category'}: ${isKn ? result.categoryLabelKn : result.categoryLabelEn}`,
      `${isKn ? 'ಸ್ಕ್ಯಾಮ್ ಅಪಾಯದ ಸ್ಕೋರ್' : 'Scam Risk Score'}: ${result.scamScore}/100`,
      `${isKn ? 'ಗಡುವುಗಳು' : 'Deadlines'}: ${result.deadlines.join(', ') || '-'}`,
      `${isKn ? 'CNR ಸಂಖ್ಯೆಗಳು' : 'CNR Numbers'}: ${result.cnrNumbers.join(', ') || '-'}`,
      `${isKn ? 'ಮೊತ್ತಗಳು' : 'Amounts'}: ${result.amounts.join(', ') || '-'}`,
      `${isKn ? 'ಮುಂದಿನ ಕ್ರಮಗಳು' : 'Next Steps'}:`,
      ...(isKn ? result.nextStepsKn : result.nextStepsEn).map((s, i) => `${i + 1}. ${s}`)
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
    result.verdict === 'high-scam-risk'
      ? {
          cls: 'bg-rose-500/20 border-rose-400/55 text-rose-200',
          kn: '🚨 ಅತಿ ಹೆಚ್ಚು ಸ್ಕ್ಯಾಮ್ ಅಪಾಯ (ನಕಲಿ ನೋಟಿಸ್)',
          en: '🚨 HIGH SCAM RISK (Likely Fake)'
        }
      : result.verdict === 'verify-caution'
        ? {
            cls: 'bg-amber-500/20 border-amber-400/55 text-amber-200',
            kn: '⚠️ ಎಚ್ಚರಿಕೆ — ಅಧಿಕೃತವಾಗಿ ದೃಢೀಕರಿಸಿ',
            en: '⚠️ CAUTION — Verify Officially'
          }
        : result.verdict === 'likely-genuine'
          ? {
              cls: 'bg-emerald-500/20 border-emerald-400/55 text-emerald-200',
              kn: '✅ ಸಾಮಾನ್ಯ ಕಾನೂನು ನೋಟಿಸ್ ಮಾದರಿ',
              en: '✅ Standard Legal Notice Pattern'
            }
          : {
              cls: 'bg-navy-950/80 border-gold-500/25 text-slateMuted',
              kn: 'ನೋಟಿಸ್ ಸ್ಕ್ಯಾನ್‌ಗೆ ಸಿದ್ಧ',
              en: 'Ready to Scan Notice'
            };

  return (
    <div className="w-full max-w-full min-w-0 space-y-4 pb-14">
      <div className="grid w-full min-w-0 grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left: File Input, Samples & Text Paste */}
        <div className="no-print w-full max-w-full min-w-0 lg:col-span-7 surface-panel p-5 space-y-3.5 flex flex-col">
          <div className="space-y-1 min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
              <h3 className="w-full flex-1 min-w-0 flex items-center gap-2 text-base font-bold text-gold-300 break-words whitespace-normal leading-[1.65]">
                <ScanSearch className="w-4 h-4 text-gold-400 shrink-0" />
                <span className="break-words whitespace-normal">
                  {isKn
                    ? 'ಲೀಗಲ್ ನೋಟಿಸ್ X-Ray — ಗಡುವು & ನಕಲಿ ಪತ್ತೆ'
                    : 'Legal Notice X-Ray — Deadlines & Scam Detector'}
                </span>
              </h3>
              <span className="self-start shrink-0 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-[11px] font-semibold text-emerald-300">
                <ShieldCheck className="w-3.5 h-3.5" />
                100% Local
              </span>
            </div>
            <p className="text-xs text-slateMuted leading-snug break-words whitespace-normal">
              {isKn
                ? 'WhatsApp, ಇಮೇಲ್ ಅಥವಾ ಅಂಚೆ ನೋಟಿಸ್ ಪಠ್ಯ/ಫೈಲ್ ಹಾಕಿ — ನಕಲಿ ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್, CNR ಮತ್ತು 15/60 ದಿನದ ಗಡುವು ತಕ್ಷಣ ಪತ್ತೆಹಚ್ಚಿ.'
                : 'Paste text or select a local PDF/TXT/Image notice — detects fake digital arrest scams, CNR numbers, and statutory deadlines.'}
            </p>
          </div>

          {/* Sample Presets */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slateMuted">
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              {isKn ? 'ಮಾದರಿಗಳು:' : 'Samples:'}
            </span>
            <button
              type="button"
              onClick={() => {
                setNoticeText(SAMPLE_SEC138_KN);
                setFileStatus('');
              }}
              className="px-2.5 py-1.5 rounded-xl bg-gold-500/15 hover:bg-gold-500/25 border border-gold-500/35 text-[11px] font-semibold text-gold-200 transition"
            >
              {isKn ? 'Sec. 138 ಚೆಕ್ ನೋಟಿಸ್' : 'Sec. 138 Cheque'}
            </button>
            <button
              type="button"
              onClick={() => {
                setNoticeText(SAMPLE_SCAM_EN);
                setFileStatus('');
              }}
              className="px-2.5 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/40 text-[11px] font-semibold text-rose-200 transition"
            >
              {isKn ? 'ನಕಲಿ ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್' : 'Fake Digital Arrest'}
            </button>
            <button
              type="button"
              onClick={() => {
                setNoticeText(SAMPLE_SARFAESI_EN);
                setFileStatus('');
              }}
              className="px-2.5 py-1.5 rounded-xl bg-navy-950/80 hover:bg-navy-800 border border-gold-500/25 text-[11px] font-semibold text-ivory/85 transition"
            >
              {isKn ? 'ಬ್ಯಾಂಕ್ SARFAESI 13(2)' : 'Bank SARFAESI 13(2)'}
            </button>
            {noticeText && (
              <button
                type="button"
                onClick={handleClear}
                className="ml-auto inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-navy-950/80 border border-gold-500/20 text-[11px] text-slateMuted hover:text-ivory"
              >
                <Trash2 className="w-3.5 h-3.5" />
                {isKn ? 'ಅಳಿಸಿ' : 'Clear'}
              </button>
            )}
          </div>

          {/* Local File Loader */}
          <label className="flex w-full max-w-full min-w-0 items-center justify-between gap-3 p-2.5 rounded-xl border border-dashed border-gold-500/40 bg-navy-950/60 hover:bg-navy-950/85 cursor-pointer transition">
            <div className="flex min-w-0 items-center gap-2.5 text-xs">
              <Upload className="w-4 h-4 text-gold-400 shrink-0" />
              <div className="min-w-0 break-words whitespace-normal">
                <div className="font-semibold text-ivory break-words whitespace-normal">
                  {isKn ? 'ಲೋಕಲ್ ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ (.TXT / .PDF / ಫೋಟೋ)' : 'Select Local File (.TXT / .PDF / Image)'}
                </div>
                <div className="text-[11px] text-slateMuted break-words whitespace-normal">
                  {isKn ? 'ಫೈಲ್ ನಿಮ್ಮ ಸಾಧನದಲ್ಲೇ ಓದಲಾಗುತ್ತದೆ — ಸರ್ವರ್‌ಗೆ ಅಪ್‌ಲೋಡ್ ಆಗುವುದಿಲ್ಲ.' : 'Processed entirely on your device — zero server upload.'}
                </div>
              </div>
            </div>
            <input
              type="file"
              accept=".txt,.md,.pdf,image/*"
              onChange={handleLocalFile}
              className="sr-only"
            />
            <span className="px-2.5 py-1 rounded-lg bg-gold-500/20 text-gold-300 text-[11px] font-bold shrink-0">
              {isKn ? 'ಆಯ್ಕೆ' : 'Browse'}
            </span>
          </label>

          {fileStatus && (
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-navy-950/75 border border-gold-500/25 text-[11.5px] text-gold-200">
              <FileText className="w-3.5 h-3.5 shrink-0" />
              <span>{fileStatus}</span>
            </div>
          )}

          {previewUrl && (
            <div className="rounded-xl overflow-hidden border border-gold-500/25 bg-navy-950/80 p-2">
              <img
                src={previewUrl}
                alt={isKn ? 'ನೋಟಿಸ್ ಸ್ಥಳೀಯ ಪ್ರಿವ್ಯೂ' : 'Local notice preview'}
                className="max-h-40 mx-auto rounded-lg object-contain"
              />
            </div>
          )}

          <textarea
            rows={9}
            value={noticeText}
            onChange={(e) => setNoticeText(e.target.value)}
            placeholder={
              isKn
                ? 'ನೋಟಿಸ್‌ನಲ್ಲಿರುವ ಪಠ್ಯವನ್ನು ಇಲ್ಲಿ ಪೇಸ್ಟ್ ಮಾಡಿ (ಕನ್ನಡ ಅಥವಾ ಇಂಗ್ಲಿಷ್)...'
                : 'Paste the text from the legal notice, WhatsApp message, or PDF here...'
            }
            className="w-full max-w-full min-w-0 flex-1 rounded-xl bg-navy-950/85 border border-gold-500/30 p-3.5 text-xs sm:text-sm text-ivory placeholder:text-slateMuted/70 focus:outline-none focus:border-gold-400 leading-relaxed"
          />
        </div>

        {/* Right: Balanced Live X-Ray Verdict, Signals & Next Steps */}
        <div className="w-full max-w-full min-w-0 lg:col-span-5 surface-panel p-5 space-y-3.5 flex flex-col justify-between">
          <div className="space-y-3.5">
            <div className="flex items-center justify-between gap-2 border-b border-gold-500/20 pb-2.5">
              <h4 className="flex items-center gap-2 text-sm sm:text-base font-bold text-gold-300">
                <ShieldAlert className="w-4 h-4 text-gold-400" />
                {isKn ? 'X-Ray ತಪಾಸಣಾ ವರದಿ' : 'Live X-Ray Diagnostic'}
              </h4>
              {result.verdict !== 'empty' && (
                <button
                  type="button"
                  onClick={() => (hasProPass ? void handleCopyReport() : requestProPassView())}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-gold-500/15 hover:bg-gold-500/25 border border-gold-500/35 text-[11px] font-bold text-gold-200 transition"
                >
                  {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  {copied ? (isKn ? 'ಕಾಪಿ ಆಯಿತು' : 'Copied') : isKn ? 'ವರದಿ ಕಾಪಿ' : 'Copy Report'}
                </button>
              )}
            </div>

            <div className={`p-3 rounded-xl border space-y-1 ${verdictBadge.cls}`}>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold">{isKn ? verdictBadge.kn : verdictBadge.en}</span>
                {result.verdict !== 'empty' && (
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-navy-950/50 shrink-0">
                    {isKn ? 'ಸ್ಕ್ಯಾಮ್ ಸ್ಕೋರ್' : 'Risk'}: {result.scamScore}/100
                  </span>
                )}
              </div>
              <div className="text-[11.5px] font-semibold opacity-95">
                {isKn ? result.categoryLabelKn : result.categoryLabelEn}
              </div>
            </div>

            {hasProPass && result.verdict !== 'empty' && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-navy-950/70 border border-gold-500/20 space-y-0.5">
                    <div className="flex items-center gap-1 text-[11px] font-bold text-gold-300">
                      <Clock className="w-3.5 h-3.5" />
                      {isKn ? 'ಗಡುವು (Deadlines)' : 'Deadlines'}
                    </div>
                    <div className="text-ivory/90 text-[11.5px]">
                      {result.deadlines.length > 0 ? result.deadlines.join(', ') : isKn ? 'ಕಂಡುಬಂದಿಲ್ಲ' : 'None detected'}
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-navy-950/70 border border-gold-500/20 space-y-0.5">
                    <div className="flex items-center gap-1 text-[11px] font-bold text-gold-300">
                      <Scale className="w-3.5 h-3.5" />
                      {isKn ? 'ಮೊತ್ತ (Amounts)' : 'Amounts'}
                    </div>
                    <div className="text-ivory/90 text-[11.5px]">
                      {result.amounts.length > 0 ? result.amounts.join(', ') : isKn ? 'ಕಂಡುಬಂದಿಲ್ಲ' : 'None detected'}
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-navy-950/70 border border-gold-500/20 space-y-0.5">
                    <div className="text-[11px] font-bold text-gold-300">
                      {isKn ? 'eCourts CNR ಸಂಖ್ಯೆ' : 'eCourts CNR'}
                    </div>
                    <div className="text-ivory/90 font-mono text-[11px] break-all">
                      {result.cnrNumbers.length > 0 ? result.cnrNumbers.join(', ') : isKn ? 'ಇಲ್ಲ' : 'Not found'}
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-navy-950/70 border border-gold-500/20 space-y-0.5">
                    <div className="text-[11px] font-bold text-gold-300">
                      {isKn ? 'ದಿನಾಂಕಗಳು (Dates)' : 'Dates Found'}
                    </div>
                    <div className="text-ivory/90 text-[11px]">
                      {result.dates.length > 0 ? result.dates.join(', ') : isKn ? 'ಇಲ್ಲ' : 'None'}
                    </div>
                  </div>
                </div>

                {result.statutes.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] font-bold text-gold-300">
                      {isKn ? 'ಸೆಕ್ಷನ್‌ಗಳು:' : 'Sections:'}
                    </span>
                    {result.statutes.map((s, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-full bg-gold-500/15 border border-gold-500/30 text-[10.5px] font-semibold text-gold-200"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                )}
              </>
            )}

            {hasProPass && <div className="space-y-1.5">
              <div className="text-[11.5px] font-bold text-emerald-300">
                {isKn ? 'ತಕ್ಷಣದ ಮುಂದಿನ ಕ್ರಮಗಳು:' : 'Recommended Next Steps:'}
              </div>
              <ul className="space-y-1.5">
                {(isKn ? result.nextStepsKn : result.nextStepsEn).map((step, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-ivory/90 leading-snug">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>}

            {!hasProPass && result.verdict !== 'empty' && (
              <section className="rounded-2xl border-2 border-amber-500 bg-white p-4 text-slate-950 shadow-xl space-y-3 min-w-0">
                <div aria-hidden="true" className="space-y-2 opacity-40">
                  <div className="h-2.5 w-11/12 rounded bg-slate-400" />
                  <div className="h-2.5 w-4/5 rounded bg-slate-400" />
                </div>
                <p className="font-extrabold text-sm leading-snug break-words">
                  {isKn
                    ? '🔒 ಉಳಿದ ವಿವರವಾದ ಕಂಡುಬಂದ ಅಂಶಗಳು, ಪ್ರತಿಕ್ರಿಯೆ ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ಪೂರ್ಣ ವಿಶ್ಲೇಷಣೆ PDF — ₹99 / 1 ವರ್ಷದ Pro ಪಾಸ್‌ನಲ್ಲಿ ಅನ್‌ಲಾಕ್ ಮಾಡಿ.'
                    : '🔒 Remaining findings, response guidance and the full analysis PDF report are included with the ₹99 / 1-Year Pro Pass.'}
                </p>
                <button
                  type="button"
                  onClick={requestProPassView}
                  className="min-h-[44px] w-full rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-extrabold text-slate-950 hover:bg-amber-300"
                >
                  {isKn ? '₹99 Pro ಅನ್‌ಲಾಕ್ ಮಾಡಿ' : 'Unlock ₹99 Pro'}
                </button>
              </section>
            )}

            {result.verdict !== 'empty' && (
              <button
                type="button"
                onClick={() => (hasProPass ? window.print() : requestProPassView())}
                className="no-print inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs font-semibold text-amber-800 transition-colors hover:bg-amber-500/15 dark:text-amber-200"
              >
                <Printer className="h-4 w-4" />
                {hasProPass
                  ? isKn
                    ? 'ಪೂರ್ಣ X-Ray PDF ವರದಿ ಡೌನ್‌ಲೋಡ್'
                    : 'Download Full X-Ray PDF Report'
                  : isKn
                    ? 'ಪೂರ್ಣ PDF ವರದಿ'
                    : 'Full PDF Report'}
                {!hasProPass && (
                  <span className="rounded-full border border-amber-500/30 px-2 py-0.5 text-[10px] font-bold">
                    Pro ₹99
                  </span>
                )}
              </button>
            )}
          </div>

          <p className="text-[10.5px] text-slateMuted border-t border-gold-500/15 pt-2.5 leading-snug">
            {isKn
              ? 'BCI Rule 36 ಸೂಚನೆ: ಇದು ಪ್ರಾಥಮಿಕ ಕಾನೂನು ಅರಿವು & ನಕಲಿ ಪತ್ತೆ ಸಾಧನ ಮಾತ್ರ — ವಕೀಲರ ಸಲಹೆಗೆ ಪರ್ಯಾಯವಲ್ಲ.'
              : 'BCI Rule 36 Note: Preliminary awareness & scam-screening tool only — not a substitute for an advocate.'}
          </p>
        </div>
      </div>

      {/* Full-Width 3x2 Red Flags Grid (Zero Left-Side Dead Space) */}
      {result.scamFlags.length > 0 && (
        <div className="surface-panel p-4 sm:p-5 space-y-3 border-rose-500/30">
          <div className="flex items-center justify-between gap-2">
            <h4 className="flex items-center gap-2 text-xs sm:text-sm font-bold text-rose-300">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              {isKn
                ? `ಪತ್ತೆಯಾದ ಎಚ್ಚರಿಕೆ ಚಿಹ್ನೆಗಳು (Red Flags — ${result.scamFlags.length})`
                : `Detected Red Flags & Alerts (${result.scamFlags.length})`}
            </h4>
            <span className="text-[11px] text-slateMuted">
              {isKn ? 'ಪ್ರತಿ ಅಪಾಯದ ಅಂಶದ ವಿವರ' : 'Itemized risk breakdown'}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {result.scamFlags.slice(0, hasProPass ? result.scamFlags.length : 2).map((flag) => (
              <div
                key={flag.id}
                className={`p-3 rounded-xl border text-[11.5px] leading-snug flex items-start gap-2 ${
                  flag.severity === 'danger'
                    ? 'bg-rose-500/15 border-rose-400/45 text-rose-200'
                    : flag.severity === 'warning'
                      ? 'bg-amber-500/15 border-amber-400/40 text-amber-200'
                      : 'bg-navy-950/70 border-gold-500/25 text-ivory/85'
                }`}
              >
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{isKn ? flag.kn : flag.en}</span>
              </div>
            ))}
          </div>
          {!hasProPass && result.scamFlags.length > 2 && (
            <p className="rounded-xl border border-amber-500 bg-white p-3 text-xs font-bold text-slate-950">
              {isKn
                ? `ಇನ್ನೂ ${result.scamFlags.length - 2} ವಿವರವಾದ ಕಂಡುಬಂದ ಅಂಶಗಳು Pro ನಲ್ಲಿ ಲಭ್ಯ.`
                : `${result.scamFlags.length - 2} more detailed findings are available with Pro.`}
            </p>
          )}
        </div>
      )}
    </div>
  );
}