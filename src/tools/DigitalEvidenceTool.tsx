import { useRef, useState, type ChangeEvent } from 'react';
import { FileCheck2, Fingerprint, AlertTriangle, Copy, Check, ExternalLink, X } from 'lucide-react';
import type { Lang } from '../i18n/config';
import {
  BSA_ADMISSIBILITY_CAVEAT,
  BSA_CHECKLIST_ITEMS,
  BSA_EVIDENCE_META
} from '../data/bsaEvidenceRules';
import { sha256Hex } from '../vault/crypto';
import { BsaEvidencePackager } from '../components/BsaEvidencePackager';
import { CourtEvidenceBinderPanel } from '../components/CourtEvidenceBinderPanel';

interface HashResult {
  fileName: string;
  sizeBytes: number;
  sha256: string;
  computedAt: string;
}

export function DigitalEvidenceTool({ lang }: { lang: Lang }) {
  const [checked, setChecked] = useState<string[]>([]);
  const [hashResult, setHashResult] = useState<HashResult | null>(null);
  const [hashing, setHashing] = useState(false);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  function clearSelectedFile() {
    setHashResult(null);
    setCopied(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }

  function toggleItem(id: string) {
    setChecked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  async function handleFileSelect(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setHashing(true);
    setCopied(false);
    try {
      const buf = await file.arrayBuffer();
      const sha256 = await sha256Hex(buf);
      setHashResult({
        fileName: file.name,
        sizeBytes: file.size,
        sha256,
        computedAt: new Date().toISOString()
      });
    } finally {
      setHashing(false);
    }
  }

  async function copyReceipt() {
    if (!hashResult) return;
    const receipt = [
      `NYAYA DEVATE — Local SHA-256 Integrity Receipt`,
      `File: ${hashResult.fileName}`,
      `Size: ${hashResult.sizeBytes} bytes`,
      `SHA-256: ${hashResult.sha256}`,
      `Computed (UTC): ${hashResult.computedAt}`,
      `Note: Integrity fingerprint only; formal BSA Sec. 63 certificate required for court.`
    ].join('\n');
    await navigator.clipboard.writeText(receipt);
    setCopied(true);
  }

  const readinessPct = Math.round((checked.length / BSA_CHECKLIST_ITEMS.length) * 100);

  return (
    <div className="space-y-6">
      {/* Mandatory Legal Caveat */}
      <div className="rounded-xl bg-amber-950/45 border border-amber-500/50 p-4 text-xs text-amber-100 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          {lang === 'kn' ? BSA_ADMISSIBILITY_CAVEAT.kn : BSA_ADMISSIBILITY_CAVEAT.en}
        </p>
      </div>

      {/* Checklist */}
      <div className="rounded-2xl bg-navy-900 border border-gold-500/30 p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <h3 className="w-full flex-1 min-w-0 text-base font-bold text-gold-400 flex items-center gap-2 leading-[1.65] break-words">
            <FileCheck2 className="w-5 h-5" />
            {lang === 'kn'
              ? 'BSA Section 63 ಡಿಜಿಟಲ್ ಸಾಕ್ಷ್ಯ ಸಿದ್ಧತಾ ಚೆಕ್‌ಲಿಸ್ಟ್'
              : 'BSA Section 63 Digital Evidence Readiness Checklist'}
          </h3>
          <span className="self-start shrink-0 px-3 py-1 rounded-full bg-gold-500/15 text-gold-300 text-xs font-bold">
            {readinessPct}% {lang === 'kn' ? 'ಸಿದ್ಧತೆ' : 'Ready'}
          </span>
        </div>

        <div className="space-y-2">
          {BSA_CHECKLIST_ITEMS.map((item) => (
            <label
              key={item.id}
              className="flex items-start gap-3 rounded-xl bg-navy-950/75 border border-ivory/10 p-3 text-xs md:text-sm cursor-pointer"
            >
              <input
                type="checkbox"
                checked={checked.includes(item.id)}
                onChange={() => toggleItem(item.id)}
                className="mt-1"
              />
              <span className="text-ivory/90">{lang === 'kn' ? item.kn : item.en}</span>
            </label>
          ))}
        </div>
      </div>

      {/* 100% Browser-Local SHA-256 Integrity Hasher */}
      <div className="rounded-2xl bg-navy-900 border border-emerald-500/35 p-5 space-y-4">
        <h3 className="text-base font-bold text-emerald-300 flex items-center gap-2">
          <Fingerprint className="w-5 h-5" />
          {lang === 'kn'
            ? 'ಬ್ರೌಸರ್-ಲೋಕಲ್ SHA-256 ಫೈಲ್ ಹ್ಯಾಶ್ ರಚನೆ (ಅಪ್‌ಲೋಡ್ ಆಗುವುದಿಲ್ಲ)'
            : '100% Browser-Local SHA-256 File Integrity Hasher (Zero Upload)'}
        </h3>
        <p className="text-xs text-ivory/75">
          {lang === 'kn'
            ? 'ನಿಮ್ಮ ಫೈಲ್ ಅನ್ನು ಆಯ್ಕೆಮಾಡಿ (PDF, ಚಿತ್ರ, ಆಡಿಯೋ, ಚಾಟ್). ಹ್ಯಾಶ್ ಮೌಲ್ಯ ನಿಮ್ಮ ಸಾಧನದಲ್ಲೇ ಲೆಕ್ಕಾಚಾರವಾಗುತ್ತದೆ.'
            : 'Select any local file (PDF, image, audio, chat export). Its SHA-256 hash is computed purely inside your browser.'}
        </p>

        <div className="flex flex-wrap items-center gap-2.5">
          <input
            ref={fileInputRef}
            type="file"
            onChange={handleFileSelect}
            className="block flex-1 min-w-0 text-xs text-ivory file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-gold-500 file:text-navy-950 hover:file:bg-gold-400"
          />
          {hashResult && (
            <button
              type="button"
              onClick={clearSelectedFile}
              aria-label={lang === 'kn' ? 'ಆಯ್ಕೆ ಮಾಡಿದ ಫೈಲ್ ತೆಗೆದುಹಾಕಿ' : 'Remove selected file'}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-950/50 hover:bg-rose-900/60 border border-rose-500/45 text-rose-200 text-xs font-bold tactile-press shrink-0"
            >
              <X className="w-4 h-4 shrink-0" />
              <span>{lang === 'kn' ? 'ಫೈಲ್ ತೆಗೆದುಹಾಕಿ' : 'Clear / Cancel'}</span>
            </button>
          )}
        </div>

        {hashing && (
          <p className="text-xs text-gold-300">
            {lang === 'kn' ? 'SHA-256 ಲೆಕ್ಕಾಚಾರವಾಗುತ್ತಿದೆ...' : 'Computing SHA-256 locally...'}
          </p>
        )}

        {hashResult && (
          <div className="rounded-xl bg-navy-950 border border-emerald-500/40 p-4 space-y-2 text-xs">
            <div className="flex items-center justify-between gap-2">
              <strong className="text-gold-300">{hashResult.fileName}</strong>
              <button
                type="button"
                onClick={copyReceipt}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-navy-800 border border-gold-500/40 text-gold-300"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? (lang === 'kn' ? 'ಕಾಪಿ ಆಯಿತು' : 'Copied') : lang === 'kn' ? 'ರಸೀದಿ ಕಾಪಿ ಮಾಡಿ' : 'Copy Receipt'}
              </button>
            </div>
            <p className="font-mono text-[11px] break-all text-emerald-300 bg-black/40 p-2.5 rounded">
              SHA-256: {hashResult.sha256}
            </p>
            <p className="text-[11px] text-ivory/65">
              Size: {hashResult.sizeBytes.toLocaleString('en-IN')} bytes • UTC: {hashResult.computedAt}
            </p>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between text-[11px] text-ivory/60 pt-1">
          <span>
            {lang === 'kn' ? 'ಪರಿಶೀಲಿಸಿದ ದಿನಾಂಕ:' : 'Verified:'} {BSA_EVIDENCE_META.lastVerifiedDate}
          </span>
          <a
            href={BSA_EVIDENCE_META.officialUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-gold-300 hover:underline"
          >
            {BSA_EVIDENCE_META.officialSourceName} <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
      <CourtEvidenceBinderPanel lang={lang} />

      <BsaEvidencePackager lang={lang} />
    </div>
  );
}