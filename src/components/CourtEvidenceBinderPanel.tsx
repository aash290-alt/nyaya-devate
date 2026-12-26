import { useMemo, useState, type ChangeEvent } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  BookMarked,
  Check,
  Copy,
  Download,
  FilePlus2,
  FileText,
  Image as ImageIcon,
  MessageSquarePlus,
  Printer,
  ShieldCheck,
  Trash2
} from 'lucide-react';
import type { Lang } from '../i18n/config';
import { CollapsibleSection } from './CollapsibleSection';
import { ReadAloudButton } from './VoiceControls';
import { formatNarrationScript } from '../utils/voiceAssistant';
import { sha256Hex } from '../vault/crypto';
import { requestProPassView } from '../navigationHistory';
import { useProPassEntitlement } from '../hooks/useProPassEntitlement';
import {
  buildMasterIndexText,
  computeBinderPagination,
  downloadCourtBinderPdf,
  type BinderExhibitInput,
  type CourtBinderMeta,
  type EvidenceCategory
} from '../utils/courtBinderPdf';

const COURT_PRESETS: readonly { kn: string; en: string }[] = [
  { kn: 'ಮಾನ್ಯ ಸಿಟಿ ಸಿವಿಲ್ ನ್ಯಾಯಾಲಯ, ಬೆಂಗಳೂರು', en: "Hon'ble City Civil Court, Bengaluru" },
  { kn: 'ಮಾನ್ಯ ಜಿಲ್ಲಾ ಗ್ರಾಹಕ ವ್ಯಾಜ್ಯಗಳ ಪರಿಹಾರ ಆಯೋಗ', en: "Hon'ble District Consumer Commission" },
  { kn: 'ಮಾನ್ಯ JMFC ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ನ್ಯಾಯಾಲಯ', en: "Hon'ble JMFC Magistrate Court" },
  { kn: 'ಕರ್ನಾಟಕ RERA ಪ್ರಾಧಿಕಾರ, ಬೆಂಗಳೂರು', en: 'Karnataka Real Estate Regulatory Authority (K-RERA)' }
];

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ''));
    reader.onerror = () => reject(new Error('File read failed'));
    reader.readAsDataURL(file);
  });
}

function renumberExhibits(list: BinderExhibitInput[]): BinderExhibitInput[] {
  return list.map((item, idx) => ({
    ...item,
    exhibitCode: `EX-${String(idx + 1).padStart(2, '0')}`
  }));
}

export function CourtEvidenceBinderPanel({ lang }: { lang: Lang }) {
  const isKn = lang === 'kn';
  const hasProPass = useProPassEntitlement();
  const todayIso = new Date().toISOString().slice(0, 10);

  const [meta, setMeta] = useState<CourtBinderMeta>({
    courtName: isKn ? COURT_PRESETS[0].kn : COURT_PRESETS[0].en,
    caseTitle: '',
    caseNumber: '',
    filingParty: '',
    oppositeParty: '',
    place: 'Bengaluru, Karnataka',
    includeBsaCert: true
  });

  const [exhibits, setExhibits] = useState<BinderExhibitInput[]>([]);
  const [textTitle, setTextTitle] = useState('');
  const [textDate, setTextDate] = useState(todayIso);
  const [textBody, setTextBody] = useState('');
  const [showTextAdder, setShowTextAdder] = useState(false);

  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const plan = useMemo(() => computeBinderPagination(meta, exhibits, lang), [meta, exhibits, lang]);

  async function handleAddFiles(e: ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setBusy(true);
    setStatusMsg(null);
    try {
      const additions: BinderExhibitInput[] = [];
      for (let i = 0; i < files.length; i++) {
        const f = files[i];
        const buf = await f.arrayBuffer();
        const sha256 = await sha256Hex(buf);
        const isImg = f.type.startsWith('image/');
        const isTxt = f.type.startsWith('text/') || f.name.toLowerCase().endsWith('.txt');

        let imageDataUrl: string | undefined;
        let textContent: string | undefined;
        let kind: BinderExhibitInput['kind'] = 'pdf-ref';
        let category: EvidenceCategory = 'other';

        if (isImg) {
          imageDataUrl = await readFileAsDataUrl(f);
          kind = 'image';
          category = 'photo';
        } else if (isTxt) {
          textContent = new TextDecoder('utf-8').decode(buf);
          kind = 'text';
          category = 'chat';
        }

        additions.push({
          id: `${Date.now()}-${i}-${Math.random().toString(36).slice(2, 7)}`,
          exhibitCode: 'EX-00',
          title: f.name.replace(/\.[^.]+$/, ''),
          dateStr: new Date(f.lastModified || Date.now()).toISOString().slice(0, 10),
          category,
          kind,
          fileName: f.name,
          sizeBytes: f.size,
          sha256,
          notes: '',
          imageDataUrl,
          textContent
        });
      }
      setExhibits((prev) => renumberExhibits([...prev, ...additions]));
    } finally {
      setBusy(false);
      e.target.value = '';
    }
  }

  async function handleAddTextExhibit() {
    const cleanText = textBody.trim();
    if (!cleanText) return;
    setBusy(true);
    try {
      const encoded = new TextEncoder().encode(cleanText);
      const sha256 = await sha256Hex(encoded.buffer);
      const next: BinderExhibitInput = {
        id: `txt-${Date.now()}`,
        exhibitCode: 'EX-00',
        title:
          textTitle.trim() ||
          (isKn ? 'WhatsApp ಚಾಟ್ / ಲಿಖಿತ ಸಾಕ್ಷ್ಯ ಸಾರಾಂಶ' : 'WhatsApp Chat / Written Evidence Extract'),
        dateStr: textDate || todayIso,
        category: 'chat',
        kind: 'text',
        fileName: `chat-extract-${exhibits.length + 1}.txt`,
        sizeBytes: encoded.byteLength,
        sha256,
        notes: isKn ? 'ಪೇಸ್ಟ್ ಮಾಡಿದ ಪಠ್ಯ ಸಾಕ್ಷ್ಯ' : 'Pasted text exhibit',
        textContent: cleanText
      };
      setExhibits((prev) => renumberExhibits([...prev, next]));
      setTextTitle('');
      setTextBody('');
      setShowTextAdder(false);
      setStatusMsg(
        isKn
          ? 'ಪಠ್ಯ/ಚಾಟ್ ಸಾಕ್ಷ್ಯವನ್ನು SHA-256 ಹ್ಯಾಶ್ ಸಹಿತ ಕಡತಕ್ಕೆ ಸೇರಿಸಲಾಗಿದೆ.'
          : 'Text/chat exhibit hashed locally with SHA-256 and added to binder.'
      );
    } finally {
      setBusy(false);
    }
  }

  function moveExhibit(index: number, delta: -1 | 1) {
    const target = index + delta;
    if (target < 0 || target >= exhibits.length) return;
    setExhibits((prev) => {
      const copy = [...prev];
      const [moved] = copy.splice(index, 1);
      copy.splice(target, 0, moved);
      return renumberExhibits(copy);
    });
  }

  function updateExhibitField(id: string, patch: Partial<BinderExhibitInput>) {
    setExhibits((prev) => prev.map((ex) => (ex.id === id ? { ...ex, ...patch } : ex)));
  }

  function removeExhibit(id: string) {
    setExhibits((prev) => renumberExhibits(prev.filter((ex) => ex.id !== id)));
  }

  function clearAllExhibits() {
    setExhibits([]);
    setStatusMsg(null);
  }

  async function handleDownloadPdf() {
    if (!hasProPass) {
      requestProPassView();
      return;
    }
    if (exhibits.length === 0) {
      setStatusMsg(
        isKn
          ? 'ಮೊದಲು ಕನಿಷ್ಠ 1 ಫೋಟೋ, ರಸೀದಿ, ಚಾಟ್ ಅಥವಾ ದಾಖಲೆ ಸೇರಿಸಿ.'
          : 'Please add at least 1 photo, receipt, chat log, or document first.'
      );
      return;
    }
    try {
      setBusy(true);
      setStatusMsg(null);
      const res = await downloadCourtBinderPdf(meta, exhibits, lang);
      setStatusMsg(
        isKn
          ? `ಕೋರ್ಟ್ ಬೈಂಡರ್ PDF ಸಿದ್ಧವಾಗಿದೆ: ${res.fileName} (${res.totalPages} ಪುಟಗಳು • Index & SHA-256 ಸಹಿತ)!`
          : `Court Binder PDF downloaded: ${res.fileName} (${res.totalPages} paginated pages with Master Index & SHA-256)!`
      );
    } catch {
      setStatusMsg(
        isKn
          ? 'PDF ರಚಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ — ಪ್ರಿಂಟ್ / Save as PDF ಆಯ್ಕೆ ಬಳಸಬಹುದು.'
          : 'Could not assemble PDF — you can use the Print / Save as PDF fallback.'
      );
    } finally {
      setBusy(false);
    }
  }

  function handlePrintPdf() {
    if (!hasProPass) {
      requestProPassView();
      return;
    }
    window.print();
  }

  async function handleCopyIndex() {
    try {
      await navigator.clipboard.writeText(buildMasterIndexText(meta, plan, lang));
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <CollapsibleSection
      id="court-evidence-binder"
      lang={lang}
      defaultOpen={true}
      icon={<BookMarked className="w-5 h-5 text-gold-300" />}
      title={
        isKn
          ? 'Court Evidence Binder — Index & ಪುಟ ಸಂಖ್ಯೆ ಸಹಿತ ಒಂದೇ A4 PDF ಕಡತ'
          : 'Court Evidence Binder — Single Paginated A4 PDF with Master Index'
      }
      subtitle={
        isKn
          ? 'ಫೋಟೋ, ರಸೀದಿ, WhatsApp ಸ್ಕ್ರೀನ್‌ಶಾಟ್ & ಚಾಟ್‌ಗಳನ್ನು ಕ್ರಮವಾಗಿ ಜೋಡಿಸಿ, SHA-256 ಹ್ಯಾಶ್ ಮತ್ತು BSA Sec. 63(4)(c) ಪ್ರಮಾಣಪತ್ರ ಸಹಿತ ಒಂದೇ PDF ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ.'
          : 'Combine photos, receipts, WhatsApp screenshots & chats into one numbered A4 PDF with Master Index, SHA-256 hashes & BSA Sec. 63(4)(c) draft.'
      }
      badge={
        exhibits.length > 0
          ? `${exhibits.length} EX • ${plan.totalPages} ${isKn ? 'ಪುಟ' : 'Pages'}`
          : isKn
            ? '1-ಕ್ಲಿಕ್ PDF • ₹0'
            : '1-Click PDF • Free'
      }
      badgeClassName="bg-emerald-500/15 border-emerald-400/40 text-emerald-200"
    >
      <div className="no-print grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <label className="space-y-1 text-xs">
          <span className="text-gold-300 font-semibold">
            {isKn ? 'ನ್ಯಾಯಾಲಯ / ವೇದಿಕೆ (Court / Forum)' : 'Court / Tribunal Name'}
          </span>
          <input
            type="text"
            value={meta.courtName}
            onChange={(e) => setMeta((m) => ({ ...m, courtName: e.target.value }))}
            list="ka-court-presets"
            className="surface-input text-xs"
          />
          <datalist id="ka-court-presets">
            {COURT_PRESETS.map((p) => (
              <option key={p.en} value={isKn ? p.kn : p.en} />
            ))}
          </datalist>
        </label>

        <label className="space-y-1 text-xs">
          <span className="text-gold-300 font-semibold">
            {isKn ? 'ಪ್ರಕರಣದ ಶೀರ್ಷಿಕೆ (Case Title)' : 'Case / Matter Title'}
          </span>
          <input
            type="text"
            value={meta.caseTitle}
            onChange={(e) => setMeta((m) => ({ ...m, caseTitle: e.target.value }))}
            placeholder={isKn ? 'ಉದಾ: ಬಾಡಿಗೆ ಡೆಪಾಸಿಟ್ ವಸೂಲಾತಿ ಕಡತ' : 'e.g., Rental Deposit Recovery Binder'}
            className="surface-input text-xs"
          />
        </label>

        <label className="space-y-1 text-xs">
          <span className="text-gold-300 font-semibold">
            {isKn ? 'ಪ್ರಕರಣ / FIR ಸಂಖ್ಯೆ (ಐಚ್ಛಿಕ)' : 'Case / FIR Number (Optional)'}
          </span>
          <input
            type="text"
            value={meta.caseNumber}
            onChange={(e) => setMeta((m) => ({ ...m, caseNumber: e.target.value }))}
            placeholder={isKn ? 'ಉದಾ: OS No. 124/2026' : 'e.g., OS No. 124/2026'}
            className="surface-input text-xs"
          />
        </label>

        <label className="space-y-1 text-xs">
          <span className="text-gold-300 font-semibold">
            {isKn ? 'ಅರ್ಜಿದಾರರು / ದೂರುದಾರರು' : 'Filing Party / Complainant'}
          </span>
          <input
            type="text"
            value={meta.filingParty}
            onChange={(e) => setMeta((m) => ({ ...m, filingParty: e.target.value }))}
            placeholder={isKn ? 'ನಿಮ್ಮ ಹೆಸರು' : 'Your full name'}
            className="surface-input text-xs"
          />
        </label>

        <label className="space-y-1 text-xs">
          <span className="text-gold-300 font-semibold">
            {isKn ? 'ಎದುರುದಾರರು / ಪ್ರತಿವಾದಿ' : 'Opposite Party / Respondent'}
          </span>
          <input
            type="text"
            value={meta.oppositeParty}
            onChange={(e) => setMeta((m) => ({ ...m, oppositeParty: e.target.value }))}
            placeholder={isKn ? 'ಎದುರುದಾರರ ಹೆಸರು / ಕಂಪನಿ' : 'Opposite party / company name'}
            className="surface-input text-xs"
          />
        </label>

        <label className="space-y-1 text-xs">
          <span className="text-gold-300 font-semibold">{isKn ? 'ಸ್ಥಳ (Place)' : 'Place'}</span>
          <input
            type="text"
            value={meta.place}
            onChange={(e) => setMeta((m) => ({ ...m, place: e.target.value }))}
            className="surface-input text-xs"
          />
        </label>
      </div>

      <div className="no-print min-w-0 max-w-full rounded-2xl bg-navy-950/80 border border-dashed border-gold-500/40 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="space-y-0.5 min-w-0 flex-1">
            <div className="text-xs font-bold text-ivory">
              {isKn
                ? `ಸಾಕ್ಷ್ಯ ದಾಖಲೆಗಳನ್ನು ಸೇರಿಸಿ (ಪ್ರಸ್ತುತ: ${exhibits.length} ಎಕ್ಸಿಬಿಟ್ • ${plan.totalPages} A4 ಪುಟ)`
                : `Add Evidence Exhibits (Current: ${exhibits.length} exhibits • ${plan.totalPages} A4 pages)`}
            </div>
            <p className="text-[11.5px] text-slateMuted">
              {isKn
                ? 'JPG/PNG ಫೋಟೋ, ರಸೀದಿ, ಸ್ಕ್ರೀನ್‌ಶಾಟ್, .txt ಚಾಟ್ ಅಥವಾ PDF ಆಯ್ಕೆಮಾಡಿ — ಎಲ್ಲಾ SHA-256 ಹ್ಯಾಶ್ ನಿಮ್ಮ ಸಾಧನದಲ್ಲೇ ಲೆಕ್ಕಾಚಾರವಾಗುತ್ತದೆ.'
                : 'Select JPG/PNG photos, receipts, screenshots, .txt chat logs, or PDFs — SHA-256 hashes are computed 100% locally.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full min-w-0">
            <label className="w-full min-w-0 cursor-pointer min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-gold-500/20 hover:bg-gold-500/30 border border-gold-400/50 text-xs font-bold text-gold-200 tactile-press">
              <FilePlus2 className="w-4 h-4 shrink-0" />
              <span className="min-w-0 break-words">{isKn ? 'ಫೋಟೋ / ಫೈಲ್ ಸೇರಿಸಿ' : 'Add Photos / Files'}</span>
              <input
                type="file"
                multiple
                accept="image/*,.pdf,.txt"
                onClick={(e) => {
                  e.currentTarget.value = '';
                }}
                onChange={handleAddFiles}
                className="hidden"
              />
            </label>

            <button
              type="button"
              onClick={() => setShowTextAdder((s) => !s)}
              className="w-full min-w-0 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-navy-900 hover:bg-navy-800 border border-ivory/20 text-ivory text-xs font-bold tactile-press"
            >
              <MessageSquarePlus className="w-4 h-4 text-gold-300 shrink-0" />
              <span className="min-w-0 break-words">{isKn ? 'WhatsApp ಚಾಟ್ / ಪಠ್ಯ ಸೇರಿಸಿ' : 'Add Pasted Chat / Note'}</span>
            </button>

            {exhibits.length > 0 && (
              <button
                type="button"
                onClick={clearAllExhibits}
                className="w-full min-w-0 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-950/50 hover:bg-rose-900/60 border border-rose-500/45 text-rose-200 text-xs font-bold tactile-press"
              >
                <Trash2 className="w-4 h-4 shrink-0" />
                <span className="min-w-0 break-words">{isKn ? 'ಎಲ್ಲಾ ತೆರವುಗೊಳಿಸಿ' : 'Clear All'}</span>
              </button>
            )}
          </div>
        </div>

        <label className="flex items-center gap-2 text-xs text-ivory/90 cursor-pointer pt-1">
          <input
            type="checkbox"
            checked={meta.includeBsaCert}
            onChange={(e) => setMeta((m) => ({ ...m, includeBsaCert: e.target.checked }))}
          />
          <span>
            {isKn
              ? 'ಕಡತದ ಕೊನೆಯಲ್ಲಿ BSA Sec. 63(4)(c) SHA-256 ಹ್ಯಾಶ್ ನೋಂದಣಿ & ಪ್ರಮಾಣಪತ್ರ ಕರಡು ಪುಟ ಸೇರಿಸಿ'
              : 'Append BSA Sec. 63(4)(c) SHA-256 Hash Register & Schedule Certificate page at end of binder'}
          </span>
        </label>

        {showTextAdder && (
          <div className="rounded-xl bg-navy-900/90 border border-gold-500/30 p-3.5 space-y-2.5">
            <div className="grid sm:grid-cols-2 gap-2.5">
              <input
                type="text"
                value={textTitle}
                onChange={(e) => setTextTitle(e.target.value)}
                placeholder={isKn ? 'ಸಾಕ್ಷ್ಯದ ಶೀರ್ಷಿಕೆ (ಉದಾ: ಮನೆ ಮಾಲೀಕರ WhatsApp ಚಾಟ್)' : 'Exhibit title (e.g., Landlord WhatsApp Chat)'}
                className="surface-input text-xs"
              />
              <input
                type="date"
                value={textDate}
                onChange={(e) => setTextDate(e.target.value)}
                className="surface-input text-xs"
              />
            </div>
            <textarea
              rows={4}
              value={textBody}
              onChange={(e) => setTextBody(e.target.value)}
              placeholder={
                isKn
                  ? 'WhatsApp ಸಂದೇಶ, SMS, ಇಮೇಲ್ ಅಥವಾ ಕಾಲಾನುಕ್ರಮ ವಿವರವನ್ನು ಇಲ್ಲಿ ಪೇಸ್ಟ್ ಮಾಡಿ...'
                  : 'Paste WhatsApp chat transcript, SMS, email text, or chronological log here...'
              }
              className="surface-input text-xs font-mono"
            />
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={busy || !textBody.trim()}
                onClick={handleAddTextExhibit}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 text-xs font-bold disabled:opacity-50"
              >
                {isKn ? 'ಹ್ಯಾಶ್ ಮಾಡಿ ಕಡತಕ್ಕೆ ಸೇರಿಸಿ' : 'Hash & Add Text Exhibit'}
              </button>
              <button
                type="button"
                onClick={() => setShowTextAdder(false)}
                className="min-h-[44px] px-3.5 py-2 rounded-xl bg-navy-950 border border-ivory/15 text-slateMuted text-xs font-semibold"
              >
                {isKn ? 'ರದ್ದು' : 'Cancel'}
              </button>
            </div>
          </div>
        )}
      </div>

      {exhibits.length > 0 && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-bold text-gold-300">
              {isKn
                ? `ಲೈವ್ ಮಾಸ್ಟರ್ ಇಂಡೆಕ್ಸ್ (ಫೈಲ್ ಹೆಸರು: ${plan.safeFileName} • ${plan.safeFileName.length}/45 chars)`
                : `Live Master Index (e-Filing Filename: ${plan.safeFileName} • ${plan.safeFileName.length}/45 chars)`}
            </span>
            <span className="font-mono text-emerald-300 font-semibold">
              {isKn ? `ಒಟ್ಟು ${plan.totalPages} A4 ಪುಟಗಳು` : `Total ${plan.totalPages} A4 Pages`}
            </span>
          </div>

          <div className="space-y-2">
            {exhibits.map((ex, idx) => {
              const entry = plan.entries[idx];
              const pageLabel =
                entry.startPage === entry.endPage
                  ? `${isKn ? 'ಪುಟ' : 'Pg'} ${entry.startPage}`
                  : `${isKn ? 'ಪುಟ' : 'Pgs'} ${entry.startPage}–${entry.endPage}`;

              return (
                <div
                  key={ex.id}
                  className="rounded-xl bg-navy-950/90 border border-ivory/10 p-3 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0 flex-1">
                      <span className="px-2 py-0.5 rounded-md bg-gold-500/20 border border-gold-400/40 text-gold-200 font-mono font-bold text-xs shrink-0">
                        {ex.exhibitCode}
                      </span>
                      {ex.kind === 'image' ? (
                        <ImageIcon className="w-4 h-4 text-emerald-300 shrink-0" />
                      ) : (
                        <FileText className="w-4 h-4 text-gold-300 shrink-0" />
                      )}
                      <span className="text-xs font-mono text-emerald-300 font-bold shrink-0">
                        {pageLabel}
                      </span>
                      <span className="text-[11px] text-slateMuted truncate">{ex.fileName}</span>
                    </div>

                    <div className="no-print flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveExhibit(idx, -1)}
                        aria-label={isKn ? 'ಮೇಲೆ ಸರಿಸಿ' : 'Move up'}
                        className="min-w-10 min-h-10 rounded-lg bg-navy-900 border border-ivory/15 text-ivory/80 flex items-center justify-center disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === exhibits.length - 1}
                        onClick={() => moveExhibit(idx, 1)}
                        aria-label={isKn ? 'ಕೆಳಗೆ ಸರಿಸಿ' : 'Move down'}
                        className="min-w-10 min-h-10 rounded-lg bg-navy-900 border border-ivory/15 text-ivory/80 flex items-center justify-center disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeExhibit(ex.id)}
                        aria-label={`Remove ${ex.exhibitCode}`}
                        className="min-w-10 min-h-10 rounded-lg bg-navy-900 border border-rose-500/35 text-rose-300 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-12 gap-2">
                    <input
                      type="text"
                      value={ex.title}
                      onChange={(e) => updateExhibitField(ex.id, { title: e.target.value })}
                      placeholder={isKn ? 'ಇಂಡೆಕ್ಸ್ ಶೀರ್ಷಿಕೆ' : 'Index title'}
                      className="sm:col-span-6 surface-input text-xs"
                    />
                    <input
                      type="date"
                      value={ex.dateStr}
                      onChange={(e) => updateExhibitField(ex.id, { dateStr: e.target.value })}
                      className="sm:col-span-3 surface-input text-xs"
                    />
                    <input
                      type="text"
                      value={ex.notes}
                      onChange={(e) => updateExhibitField(ex.id, { notes: e.target.value })}
                      placeholder={isKn ? 'ಚಿಕ್ಕ ಟಿಪ್ಪಣಿ (ಐಚ್ಛಿಕ)' : 'Short note (optional)'}
                      className="sm:col-span-3 surface-input text-xs"
                    />
                  </div>

                  <div className="font-mono text-[10.5px] text-emerald-300/90 break-all">
                    SHA-256: {ex.sha256}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="no-print flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5">
        <button
          type="button"
          disabled={busy || (hasProPass && exhibits.length === 0)}
          onClick={handleDownloadPdf}
          className="btn-gold-luxury min-h-[44px] px-4 py-2.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-2 disabled:opacity-50"
        >
          <Download className="w-4 h-4 shrink-0" />
          <span>
            {busy
              ? isKn
                ? 'A4 PDF ಬೈಂಡರ್ ಸಿದ್ಧವಾಗುತ್ತಿದೆ...'
                : 'Building A4 PDF Binder...'
              : isKn
                ? hasProPass
                  ? 'ಒಂದೇ PDF ಕಡತ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ'
                  : 'ಪೂರ್ಣ Court Binder PDF'
                : hasProPass
                  ? 'Download Paginated A4 PDF Binder'
                  : 'Complete Court Binder PDF'}
          </span>
          {!hasProPass && (
            <span className="rounded-full border border-amber-400/40 bg-amber-500/10 px-2 py-0.5 text-[10px] font-bold text-amber-200">
              Pro ₹99
            </span>
          )}
        </button>

        <button
          type="button"
          disabled={hasProPass && exhibits.length === 0}
          onClick={handleCopyIndex}
          className="min-h-[44px] px-4 py-2.5 rounded-xl bg-navy-900 border border-gold-500/35 hover:border-gold-400 text-gold-200 text-xs font-bold inline-flex items-center justify-center gap-2 tactile-press disabled:opacity-50"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
          <span>
            {copied
              ? isKn
                ? 'ಮಾಸ್ಟರ್ ಇಂಡೆಕ್ಸ್ ಕಾಪಿ ಆಯಿತು'
                : 'Master Index Copied'
              : isKn
                ? 'ಮಾಸ್ಟರ್ ಇಂಡೆಕ್ಸ್ ಕಾಪಿ'
                : 'Copy Master Index'}
          </span>
        </button>

        <button
          type="button"
          disabled={exhibits.length === 0}
          onClick={handlePrintPdf}
          className="min-h-[44px] px-4 py-2.5 rounded-xl bg-navy-950 border border-ivory/20 hover:border-gold-400/50 text-ivory text-xs font-semibold inline-flex items-center justify-center gap-2 tactile-press disabled:opacity-50"
        >
          <Printer className="w-4 h-4 shrink-0" />
          <span>{isKn ? 'ಪ್ರಿಂಟ್ / Searchable PDF' : 'Print / Searchable PDF'}</span>
          {!hasProPass && (
            <span className="rounded-full border border-amber-400/40 bg-amber-500/10 px-2 py-0.5 text-[10px] font-bold text-amber-200">
              Pro ₹99
            </span>
          )}
        </button>

        <ReadAloudButton
          lang={lang}
          text={formatNarrationScript(lang, {
            title: isKn ? 'ನ್ಯಾಯಾಲಯದ ಸಾಕ್ಷ್ಯ ಕಡತ ತಯಾರಕ' : 'Court Evidence Binder',
            leadLabel: isKn ? 'e-Filing ನಿಯಮ' : 'e-Filing Rule',
            leadText: isKn
              ? 'ಮೊದಲ ಪುಟದಲ್ಲಿ ಕವರ್ ಶೀಟ್ ಮತ್ತು ಮಾಸ್ಟರ್ ಇಂಡೆಕ್ಸ್ ಇರಬೇಕು, ಪುಟ ಸಂಖ್ಯೆ ಇಂಡೆಕ್ಸ್‌ಗೆ ಹೊಂದಬೇಕು ಮತ್ತು ಮೂಲ ದಾಖಲೆಗಳನ್ನು ನ್ಯಾಯಾಲಯದ ಪರಿಶೀಲನೆಗೆ ಸುರಕ್ಷಿತವಾಗಿ ಇಡಬೇಕು'
              : 'Place the Cover Sheet and Master Index first, verify continuous page numbering against the index, and preserve all originals for Bench inspection',
            steps:
              exhibits.length > 0
                ? plan.entries.map((e) =>
                    isKn
                      ? `${e.exhibitCode} ${e.title}, ಪುಟ ${e.startPage}`
                      : `${e.exhibitCode} ${e.title}, Page ${e.startPage}`
                  )
                : [
                    isKn
                      ? 'ಫೋಟೋ, ರಸೀದಿ ಅಥವಾ WhatsApp ಚಾಟ್ ಸೇರಿಸಿ SHA-256 ಹ್ಯಾಶ್ ಪಡೆಯಿರಿ'
                      : 'Add photos, receipts, or WhatsApp chats to compute local SHA-256 hashes',
                    isKn
                      ? 'ಒಂದೇ PDF ಕಡತ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ ವಕೀಲರಿಂದ ಪರಿಶೀಲಿಸಿ'
                      : 'Download the single paginated A4 PDF and review with your advocate'
                  ]
          })}
        />
      </div>

      {statusMsg && (
        <p role="status" className="text-xs text-emerald-300 font-semibold">
          {statusMsg}
        </p>
      )}

      <div className="rounded-xl bg-amber-950/30 border border-amber-500/35 p-3 flex items-start gap-2 text-[11.5px] text-amber-100 leading-relaxed">
        <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
        <span>
          {isKn
            ? 'ಉಚಿತವಾಗಿ SHA-256 ಪರಿಶೀಲನೆ ಮತ್ತು ಸೂಚ್ಯಂಕ ಪೂರ್ವವೀಕ್ಷಣೆ ಬಳಸಿ. ಪೂರ್ಣ Court Binder PDF ಪ್ಯಾಕೇಜ್ Pro ₹99 ನಲ್ಲಿ ಲಭ್ಯ. e-Filing 3.0 & BCI Rule 36: ಸಲ್ಲಿಸುವ ಮುನ್ನ ವಕೀಲರಿಂದ ಪರಿಶೀಲಿಸಿ.'
            : 'SHA-256 checks and the index preview are free. The complete Court Binder PDF package is included with Pro ₹99. e-Filing 3.0 & BCI Rule 36: have your advocate review before filing.'}
        </span>
      </div>

      <div className="pt-1 border-t border-ivory/10 flex items-start gap-2 text-[11.5px] text-slateMuted leading-relaxed">
        <ShieldCheck className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5" />
        <span>
          {isKn
            ? '100% Zero-Upload: ನಿಮ್ಮ ಫೋಟೋಗಳು, ರಸೀದಿಗಳು, ಚಾಟ್‌ಗಳು ಮತ್ತು PDF ಕಡತ ಸಂಪೂರ್ಣವಾಗಿ ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲೇ ಸಿದ್ಧವಾಗುತ್ತವೆ.'
            : '100% Zero-Upload: All photos, receipts, chat logs, SHA-256 hashes, and PDF assembly run strictly inside your browser.'}
        </span>
      </div>
    </CollapsibleSection>
  );
}