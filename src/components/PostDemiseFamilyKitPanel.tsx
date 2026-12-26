import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  FileCheck2,
  HeartHandshake,
  PhoneCall,
  RotateCcw,
  ShieldCheck
} from 'lucide-react';
import type { Lang } from '../i18n/config';
import {
  POST_DEMISE_PHASES,
  POST_DEMISE_TASKS,
  buildPostDemiseSummaryText,
  evaluatePostDemiseProgress,
  type PostDemisePhaseId
} from '../data/postDemiseKitData';
import { ReadAloudButton } from './VoiceControls';
import { formatNarrationScript } from '../utils/voiceAssistant';

export function PostDemiseFamilyKitPanel({ lang }: { lang: Lang }) {
  const isKn = lang === 'kn';
  const [completed, setCompleted] = useState<string[]>([]);
  const [activePhase, setActivePhase] = useState<PostDemisePhaseId | 'ALL'>('ALL');
  const [copied, setCopied] = useState(false);

  const progress = useMemo(() => evaluatePostDemiseProgress(completed), [completed]);

  const toggleTask = (id: string) => {
    setCompleted((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopyChecklist = async () => {
    try {
      await navigator.clipboard.writeText(buildPostDemiseSummaryText(completed, lang));
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const visiblePhases =
    activePhase === 'ALL'
      ? POST_DEMISE_PHASES
      : POST_DEMISE_PHASES.filter((p) => p.id === activePhase);

  return (
    <section className="surface-panel p-4 sm:p-6 space-y-5 overflow-hidden min-w-0">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 border-b border-gold-500/20 pb-4">
        <div className="w-full flex-1 min-w-0 flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-gold-500/15 border border-gold-500/35 flex items-center justify-center shrink-0">
            <HeartHandshake className="w-5 h-5 text-gold-300" />
          </div>
          <div className="w-full flex-1 min-w-0">
            <h2 className="text-base sm:text-lg font-bold text-gold-300 leading-snug break-words">
              {isKn
                ? 'ಮರಣಾನಂತರದ ಕುಟುಂಬ ದಾಖಲೆ & ಕಾನೂನು ಕಿಟ್ (ಕರ್ನಾಟಕ ಮಾರ್ಗದರ್ಶಿ)'
                : 'Post-Demise Family Legal & Records Kit (Karnataka Roadmap)'}
            </h2>
            <p className="text-xs text-slateMuted mt-1 leading-relaxed break-words">
              {isKn
                ? 'ಕುಟುಂಬದ ಆಪ್ತರು ಅಗಲಿದ ದುಃಖದ ಸಮಯದಲ್ಲಿ ಗೊಂದಲವಿಲ್ಲದೆ ಒಂದೊಂದೇ ದಾಖಲೆ ಮುಗಿಸಲು 14 ಹಂತಗಳ ಶಾಂತ, ಸ್ಪಷ್ಟ ಚೆಕ್‌ಲಿಸ್ಟ್ — ಮರಣ ಪ್ರಮಾಣಪತ್ರದಿಂದ ಪೌತಿ ಖಾತಾ & ತೆರಿಗೆವರೆಗೆ.'
                : 'A calm, chronological 14-step checklist to help Karnataka families handle certificates, banks, PF, Pauthi Khata, RTO & taxes without confusion.'}
            </p>
          </div>
        </div>
        <div className="self-start shrink-0 flex flex-wrap items-center gap-2">
          <ReadAloudButton
            lang={lang}
            text={formatNarrationScript(lang, {
              title: isKn
                ? 'ಮರಣಾನಂತರದ ಕುಟುಂಬ ದಾಖಲೆ ಮತ್ತು ಕಾನೂನು ಕಿಟ್'
                : 'Post-Demise Family Legal and Records Kit',
              leadLabel: isKn ? 'ಮುಖ್ಯ ಸೂಚನೆ' : 'Key Reminder',
              leadText: isKn
                ? '21 ದಿನದೊಳಗೆ ಮರಣ ಪ್ರಮಾಣಪತ್ರ ನೋಂದಾಯಿಸಿ, ಮೃತರ ATM ಅಥವಾ UPI ಬಳಸಬೇಡಿ ಮತ್ತು ಎಲ್ಲಾ ಬ್ಯಾಂಕ್ ಕ್ಲೈಮ್ ಮುಗಿಯುವ ಮುನ್ನ PAN ರದ್ದು ಮಾಡಬೇಡಿ'
                : 'Register the death certificate within 21 days, avoid using deceased ATM or UPI, and do not surrender PAN until all bank and tax claims close',
              steps: POST_DEMISE_TASKS.slice(0, 6).map((t) =>
                isKn ? `${t.titleKn}: ${t.guidanceKn}` : `${t.titleEn}: ${t.guidanceEn}`
              )
            })}
          />
          <a
            href="tel:15100"
            className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/45 text-emerald-200 text-xs font-bold tactile-press"
          >
            <PhoneCall className="w-3.5 h-3.5 shrink-0" />
            <span>{isKn ? 'DLSA 15100' : 'Free Aid 15100'}</span>
          </a>
        </div>
      </div>

      <div className="rounded-2xl bg-navy-950/85 border border-gold-500/25 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-semibold text-slateMuted">
              {isKn ? 'ಕುಟುಂಬದ ದಾಖಲೆ ಪೂರ್ಣತಾ ಪ್ರಗತಿ' : 'Family Documentation Progress'}
            </div>
            <div className="text-sm sm:text-base font-bold text-ivory mt-0.5">
              {progress.completedCount} / {progress.totalCount}{' '}
              {isKn ? 'ಕಾರ್ಯಗಳು ಪೂರ್ಣಗೊಂಡಿವೆ' : 'tasks completed'} ({progress.percent}%)
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyChecklist}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-navy-900 border border-gold-500/35 hover:border-gold-400 text-gold-200 text-xs font-bold tactile-press"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
              <span>
                {copied
                  ? isKn
                    ? 'ಚೆಕ್‌ಲಿಸ್ಟ್ ಕಾಪಿ ಆಯಿತು'
                    : 'Checklist Copied'
                  : isKn
                    ? 'ಚೆಕ್‌ಲಿಸ್ಟ್ ಕಾಪಿ ಮಾಡಿ'
                    : 'Copy Checklist'}
              </span>
            </button>

            {completed.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setCompleted([]);
                  setCopied(false);
                }}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-navy-900 border border-ivory/15 hover:border-gold-400/45 text-slateMuted hover:text-ivory text-xs font-bold tactile-press"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isKn ? 'ಮರುಹೊಂದಿಸಿ' : 'Reset'}</span>
              </button>
            )}
          </div>
        </div>

        <div className="h-2.5 w-full rounded-full bg-navy-900 overflow-hidden border border-ivory/10">
          <div
            className="h-full rounded-full bg-emerald-400 transition-all duration-300"
            style={{ width: `${progress.percent}%` }}
          />
        </div>

        <div className="rounded-xl bg-amber-950/30 border border-amber-500/35 p-3 flex items-start gap-2 text-xs text-amber-100 leading-relaxed">
          <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
          <span>
            {isKn
              ? '3 ಚಿನ್ನದ ಎಚ್ಚರಿಕೆಗಳು: (1) ಮರಣದ ನಂತರ ಮೃತರ ATM/UPI ಬಳಸಬೇಡಿ. (2) ಬ್ಯಾಂಕ್ ನಾಮಿನಿ ಕೇವಲ ಟ್ರಸ್ಟಿ — ಅಂತಿಮ ಹಕ್ಕು ವಾರಸುದಾರರಿಗೆ. (3) ಎಲ್ಲಾ ಬ್ಯಾಂಕ್ & ITR ಕ್ಲೈಮ್ ಮುಗಿದ ಮೇಲಷ್ಟೇ PAN ರದ್ದು ಮಾಡಿ.'
              : '3 Golden Safeguards: (1) Never use deceased ATM/UPI after demise. (2) A bank nominee is only a trustee for legal heirs. (3) Surrender PAN only after all bank & ITR settlements finish.'}
          </span>
        </div>
      </div>

      <div className="snap-rail sm:flex-wrap sm:overflow-visible no-scrollbar gap-2 pb-1 sm:pb-0 w-full max-w-full min-w-0">
        <button
          type="button"
          onClick={() => setActivePhase('ALL')}
          className={`snap-rail-item sm:flex-shrink min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-bold border whitespace-nowrap tactile-press ${
            activePhase === 'ALL'
              ? 'bg-gold-500 text-navy-950 border-gold-300'
              : 'bg-navy-950/80 text-ivory/85 border-gold-500/20 hover:border-gold-400/50'
          }`}
        >
          {isKn ? `ಎಲ್ಲಾ 4 ಹಂತಗಳು (${POST_DEMISE_TASKS.length})` : `All 4 Stages (${POST_DEMISE_TASKS.length})`}
        </button>

        {POST_DEMISE_PHASES.map((phase) => {
          const isActive = activePhase === phase.id;
          const stats = progress.byPhase[phase.id];
          return (
            <button
              key={phase.id}
              type="button"
              onClick={() => setActivePhase(phase.id)}
              className={`snap-rail-item sm:flex-shrink min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-bold border whitespace-nowrap tactile-press ${
                isActive
                  ? 'bg-gold-500 text-navy-950 border-gold-300'
                  : 'bg-navy-950/80 text-ivory/85 border-gold-500/20 hover:border-gold-400/50'
              }`}
            >
              {isKn ? phase.windowKn : phase.windowEn} ({stats.completed}/{stats.total})
            </button>
          );
        })}
      </div>

      <div className="space-y-4">
        {visiblePhases.map((phase) => {
          const tasks = POST_DEMISE_TASKS.filter((t) => t.phaseId === phase.id);
          const stats = progress.byPhase[phase.id];
          return (
            <div
              key={phase.id}
              className="rounded-2xl bg-navy-950/75 border border-gold-500/20 p-3.5 sm:p-4 space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 border-b border-ivory/10 pb-2">
                <div className="w-full flex-1 min-w-0">
                  <span className="text-[11px] font-mono text-gold-300 font-bold">
                    {isKn ? phase.windowKn : phase.windowEn}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-ivory leading-snug">
                    {isKn ? phase.titleKn : phase.titleEn}
                  </h3>
                </div>
                <span className="self-start shrink-0 text-xs font-mono text-emerald-300 font-semibold">
                  {stats.completed}/{stats.total} {isKn ? 'ಮುಗಿದಿದೆ' : 'done'}
                </span>
              </div>

              <div className="space-y-2.5">
                {tasks.map((task) => {
                  const isDone = completed.includes(task.id);
                  return (
                    <div
                      key={task.id}
                      className={`rounded-xl border p-3.5 transition ${
                        isDone
                          ? 'bg-emerald-950/25 border-emerald-500/35'
                          : 'bg-navy-900/85 border-ivory/10'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <button
                          type="button"
                          role="checkbox"
                          aria-checked={isDone}
                          onClick={() => toggleTask(task.id)}
                          aria-label={isKn ? task.titleKn : task.titleEn}
                          className={`min-w-[44px] min-h-[44px] rounded-xl border flex items-center justify-center shrink-0 tactile-press ${
                            isDone
                              ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                              : 'bg-navy-950 border-gold-500/35 text-slateMuted hover:border-gold-400'
                          }`}
                        >
                          {isDone ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-300" />
                          ) : (
                            <FileCheck2 className="w-4 h-4 text-gold-300" />
                          )}
                        </button>

                        <div className="min-w-0 flex-1 space-y-1.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h4
                              className={`text-[13.5px] sm:text-sm font-bold leading-snug break-words ${
                                isDone ? 'text-emerald-200 line-through opacity-85' : 'text-ivory'
                              }`}
                            >
                              {isKn ? task.titleKn : task.titleEn}
                            </h4>
                            <span className="text-[10.5px] font-mono text-gold-300/90 break-words">
                              {task.lawNote}
                            </span>
                          </div>

                          <div className="text-xs text-gold-200/90 font-semibold break-words">
                            {isKn ? 'ಕಚೇರಿ / ಪ್ರಾಧಿಕಾರ: ' : 'Authority: '}
                            {isKn ? task.authorityKn : task.authorityEn}
                          </div>

                          <p className="text-xs text-ivory/85 leading-relaxed break-words">
                            {isKn ? task.guidanceKn : task.guidanceEn}
                          </p>

                          <div className="text-[11.5px] text-slateMuted leading-relaxed break-words">
                            <strong className="text-ivory/90">
                              {isKn ? 'ಬೇಕಾಗುವ ದಾಖಲೆಗಳು: ' : 'Required Documents: '}
                            </strong>
                            {isKn ? task.docsKn : task.docsEn}
                          </div>

                          {task.portalUrl && (
                            <div className="pt-1">
                              <a
                                href={task.portalUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gold-500/15 hover:bg-gold-500/25 border border-gold-400/40 text-gold-200 text-xs font-bold tactile-press"
                              >
                                <span>{isKn ? task.portalLabelKn : task.portalLabelEn}</span>
                                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                              </a>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="pt-2 border-t border-ivory/10 flex items-start gap-2 text-[11.5px] text-slateMuted leading-relaxed">
        <ShieldCheck className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5" />
        <span>
          {isKn
            ? 'ನಿಮ್ಮ ಟಿಕ್ ಮಾಡಿದ ಪ್ರಗತಿ 100% ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲೇ ಉಳಿಯುತ್ತದೆ — ಯಾವುದೇ ಕುಟುಂಬ ಮಾಹಿತಿ ಸರ್ವರ್‌ಗೆ ಹೋಗುವುದಿಲ್ಲ. ಇದು ಸಾರ್ವಜನಿಕ ಕಾನೂನು ಅರಿವು ಮಾರ್ಗದರ್ಶಿ ಮಾತ್ರ (BCI Rule 36).'
            : 'All checklist progress stays 100% locally in your browser — zero family data leaves your device. Public legal awareness guide only (BCI Rule 36).'}
        </span>
      </div>
    </section>
  );
}