import { useEffect, useState, type ChangeEvent } from 'react';
import {
  MessageSquareText,
  Upload,
  Printer,
  ShieldAlert,
  FileCheck2,
  Scale,
  ExternalLink,
  Info,
  Landmark,
  Hash,
  Trash2
} from 'lucide-react';
import { BRAND, BRAND_ASSETS, type Lang } from '../i18n/config';
import {
  WA_EXHIBIT_CHECKLIST,
  WA_EXHIBIT_FIVE_QUESTIONS,
  WA_EXHIBIT_META,
  parseWhatsAppExport
} from '../data/waExhibitRules';

const SAMPLE_CHAT = `12/08/2026, 10:15 am - Ramesh Kumar: ನಮಸ್ಕಾರ, ₹50,000 ಬಾಕಿ ಮೊತ್ತವನ್ನು ಈ ಶುಕ್ರವಾರದೊಳಗೆ UPI ಮೂಲಕ ಪಾವತಿಸುತ್ತೇನೆ.
12/08/2026, 10:18 am - You: ಸರಿ, ದಯವಿಟ್ಟು ಶುಕ್ರವಾರ ಸಂಜೆ 5 ಗಂಟೆಯೊಳಗೆ ಕಳುಹಿಸಿ.
16/08/2026, 06:30 pm - You: ಇನ್ನೂ ಹಣ ಬಂದಿಲ್ಲ. ದಯವಿಟ್ಟು ತಕ್ಷಣ ತಿಳಿಸಿ.`;

async function computeSha256Hex(text: string): Promise<string> {
  if (!text.trim() || !window.crypto?.subtle) return '';
  const data = new TextEncoder().encode(text);
  const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function WaExhibitFormatterTool({ lang }: { lang: Lang }) {
  const [rawChat, setRawChat] = useState('');
  const [fileName, setFileName] = useState('');
  const [exhibitLabel, setExhibitLabel] = useState('Annexure-A');
  const [caseRef, setCaseRef] = useState('');
  const [deviceInfo, setDeviceInfo] = useState('');
  const [senderFilter, setSenderFilter] = useState('');
  const [hideSystem, setHideSystem] = useState(true);
  const [sha256, setSha256] = useState('');
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});

  useEffect(() => {
    let cancelled = false;
    computeSha256Hex(rawChat).then((digest) => {
      if (!cancelled) setSha256(digest);
    });
    return () => {
      cancelled = true;
    };
  }, [rawChat]);

  const allMessages = parseWhatsAppExport(rawChat);
  const filteredMessages = allMessages.filter((m) => {
    if (hideSystem && m.isSystem) return false;
    if (senderFilter.trim()) {
      const q = senderFilter.trim().toLowerCase();
      return m.sender.toLowerCase().includes(q) || m.text.toLowerCase().includes(q);
    }
    return true;
  });

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setRawChat(reader.result);
      }
    };
    reader.readAsText(file, 'utf-8');
    e.target.value = '';
  };

  const toggleCheck = (idx: number) =>
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));

  return (
    <div className="space-y-6">
      {/* Main Workspace (Hidden on Print) */}
      <div className="no-print space-y-6">
        <section className="surface-panel p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
            <div className="w-full flex-1 min-w-0 flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-gold-500/15 border border-gold-500/35 flex items-center justify-center shrink-0">
                <MessageSquareText className="w-5 h-5 text-gold-300" />
              </div>
              <div className="w-full flex-1 min-w-0">
                <h3 className="text-base sm:text-lg font-bold text-gold-300 leading-[1.65] break-words">
                  {lang === 'kn'
                    ? 'WhatsApp ಸಾಕ್ಷ್ಯ ಫಾರ್ಮ್ಯಾಟರ್ (BSA Sec. 63 ಅನೆಕ್ಸರ್)'
                    : 'WhatsApp Exhibit Formatter (BSA Sec. 63 Annexure)'}
                </h3>
                <p className="text-xs text-slateMuted mt-0.5">
                  {lang === 'kn'
                    ? 'ನಿಮ್ಮ WhatsApp .txt ಚಾಟ್ ಅನ್ನು 100% ಬ್ರೌಸರ್‌ನಲ್ಲೇ ಕ್ರಮಬದ್ಧ ಕೋರ್ಟ್ ಅನೆಕ್ಸರ್ PDF & SHA-256 ಹ್ಯಾಶ್ ಆಗಿ ಸಿದ್ಧಪಡಿಸಿ'
                    : 'Format exported WhatsApp .txt chats into a clean numbered Annexure PDF + local SHA-256 hash entirely in your browser'}
                </p>
              </div>
            </div>
            <span className="self-start shrink-0 text-[11px] px-2.5 py-1 rounded-full bg-navy-950/80 border border-gold-500/25 text-slateMuted">
              {lang === 'kn' ? 'ಪರಿಶೀಲನೆ:' : 'Verified:'} {WA_EXHIBIT_META.lastVerifiedDate}
            </span>
          </div>

          {/* Mandatory BSA Sec. 63 Admissibility Caution */}
          <div className="rounded-xl bg-amber-950/40 border border-amber-500/45 p-3.5 text-xs text-amber-100 flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              {lang === 'kn'
                ? 'ಕಾನೂನು ಎಚ್ಚರಿಕೆ: SHA-256 ಹ್ಯಾಶ್ ಅಥವಾ ಈ PDF ಒಂದೇ ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಸ್ವಯಂಚಾಲಿತ ಸಾಕ್ಷ್ಯ ಸ್ವೀಕಾರಾರ್ಹತೆ (Admissibility) ನೀಡುವುದಿಲ್ಲ. BSA, 2023 ಸೆಕ್ಷನ್ 63(4) ರ ಪ್ರಮಾಣಪತ್ರ (Schedule Part A & Part B) ಸಲ್ಲಿಸುವುದು ಕಡ್ಡಾಯ.'
                : 'Legal Caution: A SHA-256 hash or formatted PDF does NOT grant automatic court admissibility. A signed BSA, 2023 Sec. 63(4) Certificate (Schedule Part A & Part B) is mandatory.'}
            </p>
          </div>

          {/* Exhibit Metadata Inputs */}
          <div className="grid sm:grid-cols-3 gap-3 text-xs">
            <label className="space-y-1">
              <span className="font-semibold text-ivory/90 block">
                {lang === 'kn' ? 'ಅನೆಕ್ಸರ್ / ಎಕ್ಸಿಬಿಟ್ ಲೇಬಲ್' : 'Annexure / Exhibit Label'}
              </span>
              <input
                type="text"
                value={exhibitLabel}
                onChange={(e) => setExhibitLabel(e.target.value)}
                placeholder="Annexure-A"
                className="surface-input"
              />
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-ivory/90 block">
                {lang === 'kn' ? 'ಪ್ರಕರಣ / ವಿಷಯ (ಐಚ್ಛಿಕ)' : 'Case Title / Reference (Optional)'}
              </span>
              <input
                type="text"
                value={caseRef}
                onChange={(e) => setCaseRef(e.target.value)}
                placeholder={lang === 'kn' ? 'ಉದಾ: ಬಾಡಿಗೆ ಠೇವಣಿ / ಸಾಲ ಮರುಪಾವತಿ' : 'e.g., Deposit Recovery / Loan Dispute'}
                className="surface-input"
              />
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-ivory/90 block">
                {lang === 'kn' ? 'ಮೂಲ ಫೋನ್ ವಿವರ (Part A ಗಾಗಿ)' : 'Source Device Model (for Part A)'}
              </span>
              <input
                type="text"
                value={deviceInfo}
                onChange={(e) => setDeviceInfo(e.target.value)}
                placeholder={lang === 'kn' ? 'ಉದಾ: Samsung Galaxy / Android 15' : 'e.g., Samsung Galaxy / Android 15'}
                className="surface-input"
              />
            </label>
          </div>

          {/* Upload / Sample / Clear Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-xs cursor-pointer transition">
                <Upload className="w-4 h-4" />
                {lang === 'kn' ? 'WhatsApp .txt ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ' : 'Load WhatsApp .txt Export'}
                <input type="file" accept=".txt,text/plain" onClick={(e) => { e.currentTarget.value = ''; }} onChange={handleFileUpload} className="hidden" />
              </label>

              <button
                type="button"
                onClick={() => {
                  setFileName('sample-whatsapp-chat.txt');
                  setRawChat(SAMPLE_CHAT);
                }}
                className="px-3.5 py-2 rounded-xl bg-navy-800 hover:bg-navy-700 border border-gold-500/30 text-gold-200 text-xs font-semibold transition"
              >
                {lang === 'kn' ? 'ಮಾದರಿ ಚಾಟ್ ನೋಡಿ' : 'Load Sample Chat'}
              </button>

              {rawChat && (
                <button
                  type="button"
                  onClick={() => {
                    setRawChat('');
                    setFileName('');
                    setSenderFilter('');
                  }}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-red-950/50 hover:bg-red-900/60 border border-red-500/35 text-red-200 text-xs font-semibold transition"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  {lang === 'kn' ? 'ಅಳಿಸಿ' : 'Clear'}
                </button>
              )}
            </div>

            {filteredMessages.length > 0 && (
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-900/70 hover:bg-emerald-800/70 border border-emerald-500/50 text-emerald-100 font-bold text-xs transition"
              >
                <Printer className="w-4 h-4" />
                {lang === 'kn' ? 'ಅನೆಕ್ಸರ್ PDF ಪ್ರಿಂಟ್ / ಸೇವ್' : 'Print / Save Annexure PDF'}
              </button>
            )}
          </div>

          {/* Raw Chat Paste Box */}
          <textarea
            rows={5}
            value={rawChat}
            onChange={(e) => setRawChat(e.target.value)}
            placeholder={
              lang === 'kn'
                ? 'WhatsApp ನಲ್ಲಿ More → Export Chat → Without Media ಮಾಡಿ ಸಿಕ್ಕ .txt ಫೈಲ್ ಅನ್ನು ಮೇಲೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ, ಅಥವಾ ಇಲ್ಲಿ ನೇರವಾಗಿ ಪೇಸ್ಟ್ ಮಾಡಿ...'
                : 'Upload your WhatsApp Export Chat (.txt) above or paste exported chat lines directly here...'
            }
            className="surface-input font-mono text-xs"
          />

          {/* Local SHA-256 Integrity Hash Display */}
          {sha256 && (
            <div className="surface-card p-3.5 space-y-1 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-bold text-emerald-300">
                  <Hash className="w-3.5 h-3.5" />
                  {lang === 'kn' ? 'ಮೂಲ ಚಾಟ್ SHA-256 ಹ್ಯಾಶ್ (ಬ್ರೌಸರ್-ಲೋಕಲ್):' : 'Raw Export SHA-256 Hash (Browser-Local):'}
                </span>
                <span className="text-[11px] text-slateMuted">
                  {fileName || (lang === 'kn' ? 'ಪೇಸ್ಟ್ ಮಾಡಿದ ಪಠ್ಯ' : 'Pasted text')} • {allMessages.length}{' '}
                  {lang === 'kn' ? 'ಸಂದೇಶಗಳು' : 'messages'}
                </span>
              </div>
              <p className="font-mono text-[11px] text-ivory/90 break-all bg-navy-950/80 p-2 rounded-lg border border-gold-500/15">
                {sha256}
              </p>
            </div>
          )}

          {/* Filter & Parsed Preview Table */}
          {allMessages.length > 0 && (
            <div className="space-y-3 pt-1">
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                <input
                  type="text"
                  value={senderFilter}
                  onChange={(e) => setSenderFilter(e.target.value)}
                  placeholder={lang === 'kn' ? 'ಕಳುಹಿಸಿದವರು ಅಥವಾ ಪದ ಹುಡುಕಿ...' : 'Filter by sender or keyword...'}
                  className="surface-input max-w-xs py-1.5 text-xs"
                />
                <label className="inline-flex items-center gap-2 text-ivory/85 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hideSystem}
                    onChange={(e) => setHideSystem(e.target.checked)}
                  />
                  {lang === 'kn' ? 'ಸಿಸ್ಟಮ್ ಸಂದೇಶಗಳನ್ನು ಮರೆಮಾಡಿ' : 'Hide system notices'}
                </label>
              </div>

              <div className="overflow-x-auto rounded-xl border border-gold-500/20 max-h-96 overflow-y-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead className="bg-navy-950/90 text-gold-300 sticky top-0">
                    <tr>
                      <th className="px-3 py-2.5 border-b border-gold-500/20 w-12">#</th>
                      <th className="px-3 py-2.5 border-b border-gold-500/20 whitespace-nowrap">
                        {lang === 'kn' ? 'ದಿನಾಂಕ / ಸಮಯ' : 'Timestamp'}
                      </th>
                      <th className="px-3 py-2.5 border-b border-gold-500/20">
                        {lang === 'kn' ? 'ಕಳುಹಿಸಿದವರು' : 'Sender'}
                      </th>
                      <th className="px-3 py-2.5 border-b border-gold-500/20">
                        {lang === 'kn' ? 'ಸಂದೇಶ' : 'Message'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gold-500/15 bg-navy-900/60">
                    {filteredMessages.map((m, idx) => (
                      <tr key={`${m.timestamp}-${idx}`} className="hover:bg-navy-800/60">
                        <td className="px-3 py-2 text-slateMuted align-top">{idx + 1}</td>
                        <td className="px-3 py-2 text-slateMuted whitespace-nowrap align-top">{m.timestamp}</td>
                        <td className="px-3 py-2 font-semibold text-gold-300 align-top whitespace-nowrap">
                          {m.sender}
                        </td>
                        <td className="px-3 py-2 text-ivory/90 whitespace-pre-line leading-relaxed align-top">
                          {m.text}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>

        {/* Checklist + 5 Core Questions */}
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <section className="lg:col-span-5 surface-panel p-5 space-y-4">
            <div className="flex items-center gap-2 text-gold-300 font-bold text-sm sm:text-base">
              <FileCheck2 className="w-4 h-4 shrink-0" />
              <h4>
                {lang === 'kn'
                  ? 'BSA Sec. 63 ಸಾಕ್ಷ್ಯ ಸಿದ್ಧತಾ ಚೆಕ್‌ಲಿಸ್ಟ್'
                  : 'BSA Sec. 63 Exhibit Readiness Checklist'}
              </h4>
            </div>
            <ul className="space-y-2 text-xs">
              {WA_EXHIBIT_CHECKLIST.map((item, idx) => (
                <li key={item.en}>
                  <label className="flex items-start gap-2.5 p-2.5 rounded-xl bg-navy-950/70 border border-gold-500/15 cursor-pointer hover:border-gold-400/40 transition">
                    <input
                      type="checkbox"
                      checked={Boolean(checkedItems[idx])}
                      onChange={() => toggleCheck(idx)}
                      className="mt-0.5 shrink-0"
                    />
                    <span className={checkedItems[idx] ? 'line-through text-slateMuted' : 'text-ivory/90 leading-relaxed'}>
                      {lang === 'kn' ? item.kn : item.en}
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </section>

          <section className="lg:col-span-7 surface-panel p-5 space-y-4">
            <div className="flex items-center gap-2 text-gold-300 font-bold text-sm sm:text-base">
              <Scale className="w-4 h-4 shrink-0" />
              <h4>
                {lang === 'kn'
                  ? 'BSA ಸೆಕ್ಷನ್ 63 — 5 ಮೂಲಭೂತ ಕಾನೂನು ಪ್ರಶ್ನೆಗಳು'
                  : 'BSA Section 63 — The 5 Core Legal Questions'}
              </h4>
            </div>
            <div className="space-y-3">
              {WA_EXHIBIT_FIVE_QUESTIONS.map((item) => (
                <div key={item.id} className="surface-card p-4 space-y-1.5">
                  <h5 className="text-xs sm:text-sm font-bold text-gold-300">
                    {lang === 'kn' ? item.qKn : item.qEn}
                  </h5>
                  <p className="text-xs text-ivory/90 whitespace-pre-line leading-relaxed">
                    {lang === 'kn' ? item.aKn : item.aEn}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Provenance Bar */}
        <section className="surface-card px-4 py-3.5 text-xs text-slateMuted flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start gap-2">
            <Landmark className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
            <span>
              <strong className="text-ivory/90">{WA_EXHIBIT_META.officialSourceName}</strong>
            </span>
          </div>
          <a
            href={WA_EXHIBIT_META.officialUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-gold-300 hover:underline font-semibold shrink-0"
          >
            India Code <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </section>

        <div className="flex items-center gap-2 text-[11px] text-slateMuted px-1">
          <Info className="w-3.5 h-3.5 text-gold-400 shrink-0" />
          <span>
            {lang === 'kn'
              ? 'ನಿಮ್ಮ WhatsApp ಚಾಟ್ 100% ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲೇ ಪ್ರಕ್ರಿಯೆಯಾಗುತ್ತದೆ — ಒಂದೇ ಒಂದು ಸಂದೇಶವೂ ಸರ್ವರ್‌ಗೆ ಅಪ್‌ಲೋಡ್ ಆಗುವುದಿಲ್ಲ.'
              : 'Your WhatsApp chat is processed 100% locally in your browser — zero messages ever leave your device.'}
          </span>
        </div>
      </div>

      {/* PRINT-ONLY COURT-STYLE ANNEXURE SHEET */}
      <div className="hidden print:block p-6 text-black bg-white space-y-4 text-xs leading-relaxed">
        <div className="flex items-center justify-between border-b-2 border-black pb-3">
          <div className="flex items-center gap-3">
            <img src={BRAND_ASSETS.officialSeal} alt="Seal" className="w-12 h-12 rounded-full" />
            <div>
              <h1 className="text-base font-bold">
                {exhibitLabel || 'Annexure-A'} — {lang === 'kn' ? 'WhatsApp ವಿದ್ಯುನ್ಮಾನ ಸಂಭಾಷಣಾ ಪ್ರತಿ' : 'WhatsApp Electronic Chat Transcript'}
              </h1>
              <p className="text-[11px]">
                {caseRef || (lang === 'kn' ? 'BSA, 2023 ಸೆಕ್ಷನ್ 63 ಪೂರ್ವಸಿದ್ಧತಾ ಅನೆಕ್ಸರ್' : 'BSA, 2023 Section 63 Preparation Annexure')}
              </p>
            </div>
          </div>
          <div className="text-right text-[10px]">
            <div>Date: {new Date().toISOString().slice(0, 10)}</div>
            {deviceInfo && <div>Device: {deviceInfo}</div>}
          </div>
        </div>

        {sha256 && (
          <div className="border border-gray-400 p-2 text-[10px]">
            <strong>Raw Export SHA-256 Hash:</strong> <span className="font-mono break-all">{sha256}</span>
            <div className="mt-1">
              Note: Hash verifies file integrity only; attach signed BSA, 2023 Sec. 63(4) Certificate (Part A & Part B).
            </div>
          </div>
        )}

        <table className="w-full border-collapse border border-gray-500 text-[11px]">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-500 px-2 py-1 text-left w-8">#</th>
              <th className="border border-gray-500 px-2 py-1 text-left">Timestamp</th>
              <th className="border border-gray-500 px-2 py-1 text-left">Sender</th>
              <th className="border border-gray-500 px-2 py-1 text-left">Message</th>
            </tr>
          </thead>
          <tbody>
            {filteredMessages.map((m, idx) => (
              <tr key={`print-${m.timestamp}-${idx}`}>
                <td className="border border-gray-400 px-2 py-1 align-top">{idx + 1}</td>
                <td className="border border-gray-400 px-2 py-1 align-top whitespace-nowrap">{m.timestamp}</td>
                <td className="border border-gray-400 px-2 py-1 align-top font-semibold">{m.sender}</td>
                <td className="border border-gray-400 px-2 py-1 align-top whitespace-pre-line">{m.text}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <p className="text-[10px] border-t border-gray-400 pt-2 text-gray-700">
          Generated locally via {BRAND.knName} ({BRAND.enName}) • Public Legal Awareness Utility — Not Legal Advice.
        </p>
      </div>
    </div>
  );
}