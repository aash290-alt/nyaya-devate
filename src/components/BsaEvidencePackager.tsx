import { useState, type ChangeEvent } from 'react';
import {
  Check,
  Copy,
  FileText,
  FolderPlus,
  Printer,
  ShieldCheck,
  Trash2
} from 'lucide-react';
import type { Lang } from '../i18n/config';
import { CollapsibleSection } from './CollapsibleSection';
import { sha256Hex } from '../vault/crypto';
import {
  buildBsaScheduleCertificate,
  type BsaDeviceMetadata,
  type BsaDeviceSource,
  type HashedEvidenceExhibit
} from '../utils/bsaEvidencePackager';

const INPUT_CLS =
  'w-full rounded-xl bg-navy-950/90 border border-gold-500/25 px-3 py-2 text-xs text-ivory placeholder:text-slateMuted/70 focus:outline-none focus:border-gold-400';

export function BsaEvidencePackager({ lang }: { lang: Lang }) {
  const isKn = lang === 'kn';
  const [exhibits, setExhibits] = useState<HashedEvidenceExhibit[]>([]);
  const [processing, setProcessing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [meta, setMeta] = useState<BsaDeviceMetadata>({
    partyName: '',
    partyRelation: '',
    partyAddress: '',
    deviceSource: 'Mobile',
    makeAndModel: '',
    serialOrImei: '',
    place: 'Bengaluru, Karnataka'
  });

  async function handleAddFiles(e: ChangeEvent<HTMLInputElement>) {
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0) return;
    setProcessing(true);
    try {
      const nextItems: HashedEvidenceExhibit[] = [];
      const startIndex = exhibits.length;
      for (let i = 0; i < fileList.length; i++) {
        const f = fileList[i];
        const buf = await f.arrayBuffer();
        const sha256 = await sha256Hex(buf);
        const code = `EX-${String(startIndex + i + 1).padStart(2, '0')}`;
        nextItems.push({
          exhibitCode: code,
          fileName: f.name,
          mimeType: f.type || 'application/octet-stream',
          sizeBytes: f.size,
          lastModifiedIso: new Date(f.lastModified || Date.now()).toISOString(),
          sha256,
          computedAtUtc: new Date().toISOString()
        });
      }
      setExhibits((prev) => [...prev, ...nextItems]);
    } finally {
      setProcessing(false);
      e.target.value = '';
    }
  }

  function removeExhibit(code: string) {
    setExhibits((prev) =>
      prev
        .filter((x) => x.exhibitCode !== code)
        .map((x, idx) => ({ ...x, exhibitCode: `EX-${String(idx + 1).padStart(2, '0')}` }))
    );
  }

  function clearAllExhibits() {
    setExhibits([]);
  }

  const certDraft = buildBsaScheduleCertificate(meta, exhibits, lang);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(certDraft);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable in headless audit
    }
  }

  return (
    <CollapsibleSection
      lang={lang}
      icon={<FileText className="w-4 h-4 text-gold-300" />}
      title={
        isKn
          ? 'BSA ಕಲಂ 63(4)(c) ಎವಿಡೆನ್ಸ್ ಪ್ಯಾಕೇಜಿಂಗ್ ಕಿಟ್ (ಬಹು-ಫೈಲ್ SHA-256 + Part A & B ಪ್ರಮಾಣಪತ್ರ)'
          : 'BSA Sec. 63(4)(c) Evidence Packaging Kit (Multi-File SHA-256 + Part A & B Certificate)'
      }
      subtitle={
        isKn
          ? 'WhatsApp ಚಾಟ್, ಸ್ಕ್ರೀನ್‌ಶಾಟ್, PDF ಅಥವಾ ಆಡಿಯೋ ಫೈಲ್‌ಗಳ ಲೋಕಲ್ SHA-256 ಹ್ಯಾಶ್ & ಶೆಡ್ಯೂಲ್ ಪ್ರಮಾಣಪತ್ರ ತಯಾರಿಸಿ.'
          : 'Hash multiple local evidence files in-browser and auto-fill the BSA Sec. 63(4)(c) Schedule Certificate.'
      }
      badge={exhibits.length > 0 ? `${exhibits.length} EX • SHA-256` : 'Zero-Upload • SHA-256'}
    >
      <div className="no-print grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <label className="space-y-1 text-xs">
          <span className="text-gold-300 font-semibold">{isKn ? 'ಸಾಕ್ಷ್ಯ ಸಲ್ಲಿಸುವವರ ಹೆಸರು (Part A)' : 'Party / Deponent Name (Part A)'}</span>
          <input
            type="text"
            className={INPUT_CLS}
            placeholder={isKn ? 'ಉದಾ: ರಮೇಶ್ ಕುಮಾರ್' : 'e.g., Ramesh Kumar'}
            value={meta.partyName}
            onChange={(e) => setMeta((m) => ({ ...m, partyName: e.target.value }))}
          />
        </label>
        <label className="space-y-1 text-xs">
          <span className="text-gold-300 font-semibold">{isKn ? 'ಸಾಧನದ ವಿಧ (Source Device)' : 'Source Device Type'}</span>
          <select
            className={INPUT_CLS}
            value={meta.deviceSource}
            onChange={(e) => setMeta((m) => ({ ...m, deviceSource: e.target.value as BsaDeviceSource }))}
          >
            <option value="Mobile">Mobile Phone</option>
            <option value="Computer / Storage Media">Computer / Storage Media</option>
            <option value="DVR">CCTV DVR</option>
            <option value="Flash Drive / CD-DVD">Flash Drive / CD-DVD</option>
            <option value="Server / Cloud">Server / Cloud Account</option>
          </select>
        </label>
        <label className="space-y-1 text-xs">
          <span className="text-gold-300 font-semibold">{isKn ? 'ಮಾಡೆಲ್ & Serial / IMEI' : 'Make/Model & Serial/IMEI'}</span>
          <input
            type="text"
            className={INPUT_CLS}
            placeholder={isKn ? 'ಉದಾ: Samsung S23 • IMEI...' : 'e.g., Samsung S23 • Serial/IMEI'}
            value={meta.makeAndModel}
            onChange={(e) => setMeta((m) => ({ ...m, makeAndModel: e.target.value }))}
          />
        </label>
      </div>

      <div className="no-print rounded-xl bg-navy-950/80 border border-dashed border-gold-500/40 p-4 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div className="w-full flex-1 min-w-0 flex items-center gap-2.5 text-xs text-ivory/90">
          <FolderPlus className="w-4 h-4 text-gold-300 shrink-0" />
          <span>
            {processing
              ? isKn
                ? 'SHA-256 ಹ್ಯಾಶ್ ಲೆಕ್ಕಾಚಾರ ನಡೆಯುತ್ತಿದೆ...'
                : 'Computing local SHA-256 hashes...'
              : isKn
                ? `ಎಕ್ಸಿಬಿಟ್ ಫೈಲ್‌ಗಳನ್ನು ಆರಿಸಿ (ಪ್ರಸ್ತುತ: ${exhibits.length} ಫೈಲ್)`
                : `Select 1 or more evidence files to hash locally (Current: ${exhibits.length})`}
          </span>
        </div>
        <div className="self-start shrink-0 flex flex-wrap items-center gap-2">
          <label className="cursor-pointer min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gold-500/20 hover:bg-gold-500/30 border border-gold-400/50 text-xs font-bold text-gold-200 transition">
            <FolderPlus className="w-3.5 h-3.5" />
            <span>{isKn ? 'ಫೈಲ್‌ಗಳನ್ನು ಸೇರಿಸಿ' : 'Add Evidence Files'}</span>
            <input
              type="file"
              multiple
              onClick={(e) => {
                e.currentTarget.value = '';
              }}
              onChange={handleAddFiles}
              className="hidden"
            />
          </label>
          {exhibits.length > 0 && (
            <button
              type="button"
              onClick={clearAllExhibits}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-950/50 hover:bg-rose-900/60 border border-rose-500/45 text-xs font-bold text-rose-200 transition"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{isKn ? 'ಎಲ್ಲಾ ತೆರವುಗೊಳಿಸಿ' : 'Clear All'}</span>
            </button>
          )}
        </div>
      </div>

      {exhibits.length > 0 && (
        <div className="space-y-2">
          {exhibits.map((ex) => (
            <div
              key={ex.exhibitCode}
              className="rounded-xl bg-navy-950/90 border border-ivory/10 p-3 flex flex-wrap items-start justify-between gap-2 text-xs"
            >
              <div className="space-y-1 min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 rounded-md bg-gold-500/20 text-gold-200 font-mono font-bold text-[11px]">
                    {ex.exhibitCode}
                  </span>
                  <strong className="text-ivory break-all">{ex.fileName}</strong>
                  <span className="text-[11px] text-slateMuted">
                    ({ex.sizeBytes.toLocaleString('en-IN')} bytes)
                  </span>
                </div>
                <div className="font-mono text-[11px] text-emerald-300 break-all">
                  SHA-256: {ex.sha256}
                </div>
              </div>
              <button
                type="button"
                onClick={() => removeExhibit(ex.exhibitCode)}
                aria-label={`Remove ${ex.exhibitCode}`}
                className="no-print p-1.5 rounded-lg bg-navy-900 border border-rose-500/30 text-rose-300 hover:bg-rose-950/40"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="space-y-2.5">
        <div className="no-print flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold text-gold-300">
            {isKn ? 'BSA Sec. 63(4)(c) ಶೆಡ್ಯೂಲ್ ಪ್ರಮಾಣಪತ್ರ ಕರಡು (Part A & Part B)' : 'BSA Sec. 63(4)(c) Schedule Certificate Preview (Part A & Part B)'}
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gold-500/20 border border-gold-400/50 text-gold-200 text-xs font-bold hover:bg-gold-500/30 transition"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? (isKn ? 'ಕಾಪಿ ಆಗಿದೆ ✓' : 'Copied ✓') : isKn ? 'ಪ್ರಮಾಣಪತ್ರ ಕಾಪಿ' : 'Copy Certificate'}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-navy-950 border border-ivory/20 text-ivory/90 text-xs font-semibold hover:border-gold-400/50 transition"
            >
              <Printer className="w-3.5 h-3.5" />
              {isKn ? 'ಪ್ರಿಂಟ್ / PDF' : 'Print / PDF'}
            </button>
          </div>
        </div>

        <pre className="rounded-xl bg-navy-950/95 border border-ivory/10 p-3.5 text-[11px] text-ivory/90 font-mono whitespace-pre-wrap break-words max-h-72 overflow-y-auto leading-relaxed">
          {certDraft}
        </pre>

        <div className="flex items-start gap-2 text-[11px] text-slateMuted leading-relaxed">
          <ShieldCheck className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5" />
          <span>
            {isKn
              ? 'ಕಾನೂನು ಸೂಚನೆ: BSA Sec. 63(4) ಪ್ರಮಾಣಪತ್ರದಲ್ಲಿ Part A (ಸಾಧನದ ಉಸ್ತುವಾರಿ) ಮತ್ತು Part B (ತಜ್ಞರ ದೃಢೀಕರಣ) ಎರಡೂ ಅಗತ್ಯ. ನ್ಯಾಯಾಲಯಕ್ಕೆ ಸಲ್ಲಿಸುವ ಮುನ್ನ ವಕೀಲರ ಪರಿಶೀಲನೆ ಪಡೆಯಿರಿ.'
              : 'Legal Notice: BSA Sec. 63(4)(c) requires both Part A (person in charge of device) and Part B (qualified expert). Have your advocate verify before court filing.'}
          </span>
        </div>
      </div>
    </CollapsibleSection>
  );
}