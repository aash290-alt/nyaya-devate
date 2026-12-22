import { useState } from 'react';
import { History, RotateCcw, ShieldCheck, ChevronDown, ChevronUp, CheckCircle2 } from 'lucide-react';
import type { Lang } from '../i18n/config';
import {
  getCaseVersionHistory,
  type CaseVersionSnapshot
} from './caseVersioning';

interface CaseVersionPanelProps {
  lang: Lang;
  payload: unknown;
  caseId: string;
  busy?: boolean;
  onRestoreVersion: (caseId: string, versionNumber: number) => Promise<void> | void;
}

function formatSavedTime(iso: string, lang: Lang): string {
  try {
    const dt = new Date(iso);
    if (Number.isNaN(dt.getTime())) return iso;
    return dt.toLocaleString(lang === 'kn' ? 'kn-IN' : 'en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch {
    return iso;
  }
}

export function CaseVersionPanel({
  lang,
  payload,
  caseId,
  busy = false,
  onRestoreVersion
}: CaseVersionPanelProps) {
  const [expanded, setExpanded] = useState(true);
  const [confirmVersion, setConfirmVersion] = useState<number | null>(null);

  const history: CaseVersionSnapshot[] = getCaseVersionHistory(payload, caseId);
  const latestVersion = history.length > 0 ? history[0].version : 1;

  const handleConfirmRestore = async (versionNumber: number) => {
    setConfirmVersion(null);
    await onRestoreVersion(caseId, versionNumber);
  };

  return (
    <section className="no-print surface-panel p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-gold-500/15 border border-gold-500/35 flex items-center justify-center shrink-0">
            <History className="w-4 h-4 text-gold-300" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm sm:text-base font-bold text-gold-300">
                {lang === 'kn'
                  ? '.nyayavault ಕೇಸ್ ಆವೃತ್ತಿ ಇತಿಹಾಸ (Case Memory)'
                  : 'Case Change History'}
              </h3>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 font-bold">
                {lang === 'kn' ? `ಆವೃತ್ತಿ ${latestVersion}` : `Version ${latestVersion}`}
              </span>
            </div>
            <p className="text-xs text-slateMuted mt-0.5">
              {lang === 'kn'
                ? 'ಪ್ರತಿ ಬದಲಾವಣೆಯೂ AES-256-GCM ಎನ್‌ಕ್ರಿಪ್ಷನ್ ಒಳಗೇ ಆವೃತ್ತಿಯಾಗಿ ಉಳಿಯುತ್ತದೆ; ಬೇಕಾದಾಗ ಹಿಂದಿನ ಆವೃತ್ತಿಗೆ ಹಿಂತಿರುಗಬಹುದು.'
                : 'Every saved edit is kept safely on your device — review changes or restore an earlier version anytime.'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-navy-800 hover:bg-navy-700 border border-gold-500/25 text-xs font-semibold text-gold-200 transition"
        >
          {expanded
            ? lang === 'kn'
              ? 'ಮರೆಮಾಡಿ'
              : 'Collapse'
            : lang === 'kn'
              ? `ಎಲ್ಲಾ ${history.length} ಆವೃತ್ತಿಗಳನ್ನು ತೋರಿಸಿ`
              : `Show All ${history.length} Versions`}
          {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>

      {expanded && (
        <div className="space-y-2.5">
          {history.map((snap) => {
            const isCurrent = snap.version === latestVersion;
            const isConfirming = confirmVersion === snap.version;
            const snapTitle =
              typeof snap.snapshot.title === 'string' && snap.snapshot.title
                ? snap.snapshot.title
                : '';

            return (
              <div
                key={`ver-${snap.version}-${snap.savedAt}`}
                className={`surface-card p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3 ${
                  isCurrent ? 'border-gold-400/45' : ''
                }`}
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span
                      className={`px-2 py-0.5 rounded-md font-bold ${
                        isCurrent
                          ? 'bg-gold-500 text-navy-950'
                          : 'bg-navy-800 text-gold-300 border border-gold-500/30'
                      }`}
                    >
                      v{snap.version}
                    </span>
                    <span className="font-semibold text-ivory">
                      {lang === 'kn' ? snap.reasonKn : snap.reasonEn}
                    </span>
                    {isCurrent && (
                      <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 font-semibold">
                        <CheckCircle2 className="w-3 h-3" />
                        {lang === 'kn' ? 'ಪ್ರಸ್ತುತ ಆವೃತ್ತಿ' : 'Current'}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-slateMuted">
                    <span>{formatSavedTime(snap.savedAt, lang)}</span>
                    <span>
                      {lang === 'kn' ? 'ಕಾಲಾನುಕ್ರಮ:' : 'Timeline:'} {snap.timelineCount}
                    </span>
                    <span>
                      {lang === 'kn' ? 'ಸಾಕ್ಷ್ಯಗಳು:' : 'Evidence:'} {snap.evidenceCount}
                    </span>
                    {snapTitle && <span className="truncate max-w-xs">• {snapTitle}</span>}
                  </div>
                </div>

                {!isCurrent && (
                  <div className="flex items-center gap-2 shrink-0">
                    {isConfirming ? (
                      <>
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => handleConfirmRestore(snap.version)}
                          className="px-3 py-1.5 rounded-lg bg-gold-500 hover:bg-gold-400 text-navy-950 text-xs font-bold transition disabled:opacity-50"
                        >
                          {lang === 'kn' ? `v${snap.version} ಖಚಿತಪಡಿಸಿ` : `Confirm v${snap.version}`}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmVersion(null)}
                          className="px-2.5 py-1.5 rounded-lg bg-navy-800 hover:bg-navy-700 text-ivory text-xs font-semibold border border-gold-500/20"
                        >
                          {lang === 'kn' ? 'ರದ್ದು' : 'Cancel'}
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => setConfirmVersion(snap.version)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-navy-800 hover:bg-navy-700 border border-gold-500/35 text-xs font-semibold text-gold-200 transition disabled:opacity-50"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        {lang === 'kn' ? `v${snap.version} ಮರುಸ್ಥಾಪಿಸಿ` : `Restore v${snap.version}`}
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}

          <div className="flex items-center gap-2 text-[11px] text-slateMuted pt-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>
              {lang === 'kn'
                ? '100% ಆಫ್‌ಲೈನ್ • .nyayavault ಬ್ಯಾಕಪ್ ಫೈಲ್‌ನಲ್ಲಿ ಎಲ್ಲಾ ಆವೃತ್ತಿಗಳೂ ಎನ್‌ಕ್ರಿಪ್ಟ್ ಆಗಿ ಉಳಿಯುತ್ತವೆ.'
                : '100% Offline • Full version history travels encrypted inside your exported .nyayavault backup.'}
            </span>
          </div>
        </div>
      )}
    </section>
  );
}