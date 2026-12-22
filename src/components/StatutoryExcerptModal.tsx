import { useEffect, useState } from 'react';
import {
  BookOpenCheck,
  ExternalLink,
  X,
  Scale,
  FileText,
  Copy,
  Check,
  ShieldCheck
} from 'lucide-react';
import type { Lang } from '../i18n/config';
import { getStatutoryEntry } from '../data/statutoryReader';

interface StatutoryContextBarProps {
  entryId: string;
  lang: Lang;
  onOpenReader: (id: string) => void;
}

export function StatutoryContextBar({ entryId, lang, onOpenReader }: StatutoryContextBarProps) {
  const entry = getStatutoryEntry(entryId);
  if (!entry) return null;

  return (
    <div className="no-print surface-card px-4 py-3 flex flex-wrap items-center justify-between gap-3 border-gold-500/30">
      <div className="flex items-start sm:items-center gap-2.5 min-w-0">
        <div className="w-8 h-8 rounded-lg bg-gold-500/15 border border-gold-500/35 flex items-center justify-center shrink-0">
          <Scale className="w-4 h-4 text-gold-300" />
        </div>
        <div className="min-w-0">
          <div className="text-[11px] font-bold text-gold-300 tracking-wide">
            {entry.citationBadge}
          </div>
          <p className="text-xs text-slateMuted truncate max-w-xl">
            {lang === 'kn' ? entry.actTitleKn : entry.actTitleEn}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onOpenReader(entry.id)}
        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gold-500/15 hover:bg-gold-500/25 border border-gold-400/50 text-xs font-bold text-gold-200 transition shrink-0"
      >
        <BookOpenCheck className="w-3.5 h-3.5" />
        {lang === 'kn' ? 'ಮೂಲ ಕಲಂ & ಶೆಡ್ಯೂಲ್ ಓದಿ' : 'Read Statutory Text & Schedule'}
      </button>
    </div>
  );
}

interface StatutoryExcerptModalProps {
  entryId: string | null;
  lang: Lang;
  onClose: () => void;
}

export function StatutoryExcerptModal({ entryId, lang, onClose }: StatutoryExcerptModalProps) {
  const [copied, setCopied] = useState(false);
  const entry = getStatutoryEntry(entryId);

  useEffect(() => {
    setCopied(false);
    if (!entry) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [entry, onClose]);

  if (!entry) return null;

  const handleCopyCitation = async () => {
    const lines = [
      lang === 'kn' ? entry.actTitleKn : entry.actTitleEn,
      `(${entry.citationBadge})`,
      '',
      ...entry.sections.map(
        (s) =>
          `${s.sectionRef} — ${lang === 'kn' ? s.headingKn : s.headingEn}: ${
            lang === 'kn' ? s.summaryKn : s.summaryEn
          }`
      ),
      '',
      `Source: ${entry.officialDeepUrl} (Verified: ${entry.lastVerifiedDate})`
    ].join('\n');

    try {
      await navigator.clipboard.writeText(lines);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'kn' ? 'ಮೂಲ ಕಲಂ ಮತ್ತು ಶೆಡ್ಯೂಲ್ ಓದುಗ' : 'Statutory Provisions & Schedule Reader'}
      onClick={onClose}
      className="no-print fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 soft-fade"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl bg-navy-900 border border-gold-500/40 shadow-2xl p-5 sm:p-6 space-y-5 page-unfold"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-gold-500/20 pb-4">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-gold-500/15 border border-gold-500/35 text-gold-300">
              <BookOpenCheck className="w-3.5 h-3.5" />
              {entry.citationBadge}
            </span>
            <h3 className="text-base sm:text-lg font-bold text-ivory leading-snug">
              {lang === 'kn' ? entry.actTitleKn : entry.actTitleEn}
            </h3>
            <p className="text-xs text-slateMuted leading-relaxed">
              {lang === 'kn' ? entry.effectiveNoteKn : entry.effectiveNoteEn}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'kn' ? 'ಮುಚ್ಚಿ' : 'Close'}
            className="w-8 h-8 rounded-lg bg-navy-800 hover:bg-navy-700 border border-gold-500/30 text-ivory flex items-center justify-center shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Key Statutory Sections */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-gold-300 flex items-center gap-1.5">
            <Scale className="w-3.5 h-3.5" />
            {lang === 'kn' ? 'ಪ್ರಮುಖ ಕಾನೂನು ಕಲಂಗಳು (ಸಾರಾಂಶ & ಅರ್ಥ)' : 'Key Statutory Provisions'}
          </h4>
          {entry.sections.map((sec) => (
            <div key={sec.sectionRef} className="surface-card p-4 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-gold-500/15 text-gold-300 border border-gold-500/30">
                  {sec.sectionRef}
                </span>
                <span className="text-xs font-semibold text-ivory">
                  {lang === 'kn' ? sec.headingKn : sec.headingEn}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-ivory/90 leading-relaxed">
                {lang === 'kn' ? sec.summaryKn : sec.summaryEn}
              </p>
              <p className="text-[11px] text-slateMuted leading-relaxed border-t border-gold-500/10 pt-1.5">
                {lang === 'kn' ? sec.summaryEn : sec.summaryKn}
              </p>
            </div>
          ))}
        </div>

        {/* Optional Schedule / Statutory Form Breakdown */}
        {entry.schedule && (
          <div className="rounded-xl bg-emerald-950/35 border border-emerald-500/35 p-4 space-y-2.5">
            <h4 className="text-xs sm:text-sm font-bold text-emerald-300 flex items-center gap-1.5">
              <FileText className="w-4 h-4 shrink-0" />
              {lang === 'kn' ? entry.schedule.titleKn : entry.schedule.titleEn}
            </h4>
            <ul className="space-y-2 text-xs text-ivory/90 list-disc pl-5 leading-relaxed">
              {(lang === 'kn' ? entry.schedule.pointsKn : entry.schedule.pointsEn).map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Footer Actions: Copy Citation + Targeted Official Link */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-gold-500/20 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyCitation}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-navy-800 hover:bg-navy-700 border border-gold-500/30 text-gold-200 font-semibold transition"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copied
                ? lang === 'kn'
                  ? 'ಉಲ್ಲೇಖ ಕಾಪಿ ಆಯಿತು'
                  : 'Citation Copied'
                : lang === 'kn'
                  ? 'ಕಲಂ ಉಲ್ಲೇಖ ಕಾಪಿ'
                  : 'Copy Citation'}
            </button>

            <a
              href={entry.officialDeepUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gold-500/15 hover:bg-gold-500/25 border border-gold-400/45 text-gold-300 font-semibold transition"
            >
              {entry.officialPortalLabel}
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <span className="inline-flex items-center gap-1 text-[11px] text-slateMuted">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            {lang === 'kn' ? 'ಪರಿಶೀಲನೆ:' : 'Verified:'} {entry.lastVerifiedDate}
          </span>
        </div>
      </div>
    </div>
  );
}