import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  RotateCcw,
  ShieldCheck
} from 'lucide-react';
import type { Lang } from '../i18n/config';
import type { ToolId } from '../tools/ToolsHub';
import type { WizardId } from '../wizards/types';
import type { Phase2ModuleId } from '../phase2/Phase2Hub';
import { CollapsibleSection } from './CollapsibleSection';
import {
  HEALTH_PILLARS,
  LEGAL_HEALTH_QUESTIONS,
  buildHealthActionPlanText,
  evaluateLegalHealth,
  type HealthActionTarget,
  type HealthAnswer
} from '../data/legalHealthCheckData';

interface LegalHealthCheckPanelProps {
  lang: Lang;
  onOpenWizard: (id: WizardId) => void;
  onOpenTool: (id: ToolId) => void;
  onOpenKit: (id: Phase2ModuleId) => void;
  onOpenVault: () => void;
}

const ANSWER_OPTIONS: readonly {
  value: HealthAnswer;
  kn: string;
  en: string;
  activeClass: string;
}[] = [
  {
    value: 'yes',
    kn: 'ಹೌದು',
    en: 'Yes',
    activeClass: 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
  },
  {
    value: 'partial',
    kn: 'ಭಾಗಶಃ',
    en: 'Partial',
    activeClass: 'bg-amber-500/20 border-amber-400 text-amber-200'
  },
  {
    value: 'no',
    kn: 'ಇಲ್ಲ',
    en: 'No',
    activeClass: 'bg-rose-500/20 border-rose-400 text-rose-200'
  },
  {
    value: 'na',
    kn: 'ಅನ್ವಯಿಸದು',
    en: 'N/A',
    activeClass: 'bg-navy-800 border-gold-400/60 text-gold-200'
  }
];

export function LegalHealthCheckPanel({
  lang,
  onOpenWizard,
  onOpenTool,
  onOpenKit,
  onOpenVault
}: LegalHealthCheckPanelProps) {
  const isKn = lang === 'kn';
  const [answers, setAnswers] = useState<Partial<Record<string, HealthAnswer>>>({});
  const [copied, setCopied] = useState(false);

  const evaluation = useMemo(() => evaluateLegalHealth(answers), [answers]);

  function setAnswer(questionId: string, value: HealthAnswer) {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  }

  function triggerAction(target: HealthActionTarget) {
    if (target.kind === 'wizard') {
      onOpenWizard(target.id);
    } else if (target.kind === 'tool') {
      onOpenTool(target.id);
    } else if (target.kind === 'kit') {
      onOpenKit(target.id);
    } else {
      onOpenVault();
    }
  }

  async function handleCopySummary() {
    const text = buildHealthActionPlanText(evaluation, lang);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  const bandMeta =
    evaluation.band === 'STRONG'
      ? {
          kn: 'ಭದ್ರ ಕಾನೂನು ಸಿದ್ಧತೆ',
          en: 'Strong Preventive Readiness',
          tone: 'text-emerald-200 border-emerald-400/45 bg-emerald-950/35',
          bar: 'bg-emerald-400'
        }
      : evaluation.band === 'MODERATE'
        ? {
            kn: 'ಮಧ್ಯಮ ಸುರಕ್ಷತೆ — ಕೆಲವು ಅಂಶ ಸರಿಪಡಿಸಿ',
            en: 'Moderate Safety — Close Key Gaps',
            tone: 'text-gold-200 border-gold-400/45 bg-navy-950/90',
            bar: 'bg-gold-400'
          }
        : evaluation.band === 'AT_RISK'
          ? {
              kn: 'ಗಮನ ಅಗತ್ಯ — ಪ್ರಮುಖ ದಾಖಲೆ ಕೊರತೆ ಇದೆ',
              en: 'Attention Needed — Important Gaps',
              tone: 'text-amber-200 border-amber-400/45 bg-amber-950/35',
              bar: 'bg-amber-400'
            }
          : evaluation.band === 'CRITICAL'
            ? {
                kn: 'ಹೆಚ್ಚಿನ ಅಪಾಯ — ತಕ್ಷಣ ಸುರಕ್ಷತಾ ಕ್ರಮ ಅಗತ್ಯ',
                en: 'High Risk — Immediate Preventive Steps',
                tone: 'text-rose-200 border-rose-400/45 bg-rose-950/35',
                bar: 'bg-rose-400'
              }
            : {
                kn: 'ಕೆಳಗಿನ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಿ ನಿಮ್ಮ 0–100 ಸ್ಕೋರ್ ನೋಡಿ',
                en: 'Answer questions below to see your 0–100 safety score',
                tone: 'text-slateMuted border-gold-500/25 bg-navy-950/80',
                bar: 'bg-gold-500/40'
              };

  return (
    <CollapsibleSection
      id="legal-health-checkup"
      lang={lang}
      fullScreenOnOpen
      backToHome
      defaultOpen={false}
      icon={<ShieldCheck className="w-5 h-5 text-gold-300" />}
      title={
        isKn
          ? 'ಕುಟುಂಬ ಕಾನೂನು ಸುರಕ್ಷತಾ ತಪಾಸಣೆ (0–100 Legal Health Score)'
          : 'Family Preventive Legal Health Checkup (0–100 Score)'
      }
      subtitle={
        isKn
          ? 'ಸಮಸ್ಯೆ ಬರುವ ಮುನ್ನವೇ ಪರೀಕ್ಷಿಸಿ: ಆಸ್ತಿ e-Khata, ಬ್ಯಾಂಕ್ ನಾಮಿನಿ, ಉಯಿಲು, ಬಾಡಿಗೆ & ಸೈಬರ್ ರಕ್ಷಣೆ — 12 ಪ್ರಶ್ನೆ, 100% ಆಫ್‌ಲೈನ್.'
          : 'Check before a dispute arises: e-Khata, bank nominations, Will, rental & cyber readiness — 12 questions, 100% offline.'
      }
      badge={
        evaluation.score !== null
          ? `${evaluation.score}/100`
          : isKn
            ? '3 ನಿಮಿಷ • ₹0'
            : '3 Min • Free'
      }
      badgeClassName={
        evaluation.score !== null && evaluation.score >= 80
          ? 'bg-emerald-500/15 border-emerald-400/45 text-emerald-200'
          : 'bg-gold-500/15 border-gold-400/45 text-gold-200'
      }
    >
      {/* Live Score Summary Bar */}
      <div className={`rounded-2xl border p-4 space-y-3 ${bandMeta.tone}`}>
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div className="w-full flex-1 min-w-0">
            <div className="text-xs font-semibold opacity-90">
              {isKn ? 'ನಿಮ್ಮ ಕುಟುಂಬದ ಕಾನೂನು ಸುರಕ್ಷತಾ ಸ್ಕೋರ್' : 'Your Family Legal Readiness Score'}
            </div>
            <div className="text-sm sm:text-base font-bold mt-0.5 leading-snug break-words">
              {isKn ? bandMeta.kn : bandMeta.en}
            </div>
          </div>

          <div className="self-start shrink-0 flex items-center gap-2">
            <div className="text-right">
              <span className="text-2xl sm:text-3xl font-extrabold font-mono leading-none">
                {evaluation.score !== null ? evaluation.score : '--'}
              </span>
              <span className="text-xs opacity-80">/100</span>
              <div className="text-[11px] opacity-80 mt-0.5">
                {evaluation.answeredCount}/{evaluation.totalQuestions}{' '}
                {isKn ? 'ಉತ್ತರಿಸಲಾಗಿದೆ' : 'answered'}
              </div>
            </div>
          </div>
        </div>

        <div className="h-2.5 w-full rounded-full bg-navy-950/75 overflow-hidden border border-ivory/10">
          <div
            className={`h-full rounded-full transition-all duration-300 ${bandMeta.bar}`}
            style={{ width: `${evaluation.score ?? 0}%` }}
          />
        </div>

        {/* 5 Pillar Mini-Scores */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 pt-1">
          {evaluation.pillars.map((p) => (
            <div
              key={p.pillar.id}
              className="rounded-xl bg-navy-900/75 border border-ivory/10 px-2.5 py-2 text-xs min-w-0"
            >
              <div className="text-[11px] text-slateMuted truncate">
                {isKn ? p.pillar.titleKn : p.pillar.titleEn}
              </div>
              <div className="font-mono font-bold text-ivory mt-0.5">
                {p.scorePercent !== null ? `${p.scorePercent}%` : '—'}
              </div>
            </div>
          ))}
        </div>

        {evaluation.answeredCount > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={handleCopySummary}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-navy-900 border border-gold-500/35 hover:border-gold-400 text-gold-200 text-xs font-semibold tactile-press"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
              <span>
                {copied
                  ? isKn
                    ? 'ಕ್ರಿಯಾ ಯೋಜನೆ ಕಾಪಿ ಆಯಿತು'
                    : 'Action Plan Copied'
                  : isKn
                    ? 'ಕ್ರಿಯಾ ಯೋಜನೆ ಕಾಪಿ ಮಾಡಿ'
                    : 'Copy Action Plan'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setAnswers({});
                setCopied(false);
              }}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-navy-900/80 border border-ivory/15 hover:border-gold-400/45 text-slateMuted hover:text-ivory text-xs font-semibold tactile-press"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{isKn ? 'ಮರುಹೊಂದಿಸಿ' : 'Reset'}</span>
            </button>
          </div>
        )}
      </div>

      {/* 5 Pillars Questionnaire */}
      <div className="space-y-4">
        {HEALTH_PILLARS.map((pillar, pIdx) => {
          const questions = LEGAL_HEALTH_QUESTIONS.filter((q) => q.pillar === pillar.id);
          return (
            <div
              key={pillar.id}
              className="rounded-2xl bg-navy-950/75 border border-gold-500/20 p-3.5 sm:p-4 space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 border-b border-ivory/10 pb-2">
                <h4 className="w-full flex-1 min-w-0 text-[14px] sm:text-sm font-bold text-gold-300 leading-[1.65] break-words">
                  0{pIdx + 1}. {isKn ? pillar.titleKn : pillar.titleEn}
                </h4>
                <span className="self-start shrink-0 text-[11px] font-mono text-slateMuted">
                  {pillar.maxPoints} {isKn ? 'ಅಂಕಗಳು' : 'pts'}
                </span>
              </div>

              <div className="space-y-3">
                {questions.map((q) => {
                  const current = answers[q.id];
                  return (
                    <div
                      key={q.id}
                      className="rounded-xl bg-navy-900/80 border border-ivory/10 p-3 sm:p-3.5 space-y-2.5"
                    >
                      <div className="space-y-1">
                        <p className="text-[13.5px] sm:text-sm font-semibold text-ivory leading-[1.6] break-words">
                          {isKn ? q.questionKn : q.questionEn}
                        </p>
                        <p className="text-xs text-slateMuted leading-[1.6] break-words">
                          {isKn ? q.whyKn : q.whyEn}{' '}
                          <span className="font-mono text-[11px] text-gold-300/90">
                            ({q.lawNote})
                          </span>
                        </p>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {ANSWER_OPTIONS.map((opt) => {
                          const selected = current === opt.value;
                          return (
                            <button
                              key={opt.value}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => setAnswer(q.id, opt.value)}
                              className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-bold border tactile-press ${
                                selected
                                  ? opt.activeClass
                                  : 'bg-navy-950/85 border-ivory/15 text-slateMuted hover:text-ivory hover:border-gold-500/40'
                              }`}
                            >
                              {isKn ? opt.kn : opt.en}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Prioritized Action Gaps with 1-Click Direct Jump to Relevant Nyaya Devate Tools/Wizards */}
      {evaluation.gaps.length > 0 && (
        <div className="rounded-2xl bg-navy-950/90 border border-amber-500/35 p-4 space-y-3">
          <div className="flex items-center gap-2 text-amber-200 font-bold text-sm">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <h4>
              {isKn
                ? `ಆದ್ಯತೆಯ ಸುಧಾರಣಾ ಕ್ರಮಗಳು (${evaluation.gaps.length})`
                : `Prioritized Preventive Actions (${evaluation.gaps.length})`}
            </h4>
          </div>

          <div className="space-y-2.5">
            {evaluation.gaps.map((g) => (
              <div
                key={g.question.id}
                className="rounded-xl bg-navy-900/90 border border-ivory/10 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`text-[10.5px] font-bold px-2 py-0.5 rounded-full border ${
                        g.priority === 'HIGH'
                          ? 'bg-rose-500/20 border-rose-400/50 text-rose-200'
                          : 'bg-amber-500/20 border-amber-400/50 text-amber-200'
                      }`}
                    >
                      {g.priority === 'HIGH'
                        ? isKn
                          ? 'ಅತಿ ಮುಖ್ಯ'
                          : 'HIGH PRIORITY'
                        : isKn
                          ? 'ಸುಧಾರಿಸಿ'
                          : 'IMPROVE'}
                    </span>
                    <span className="text-[11px] font-mono text-gold-300 break-words">
                      {g.question.lawNote}
                    </span>
                  </div>
                  <p className="text-[13px] font-semibold text-ivory leading-snug break-words">
                    {isKn ? g.question.questionKn : g.question.questionEn}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => triggerAction(g.question.action)}
                  className="min-h-[44px] px-3.5 py-2 rounded-xl bg-gold-500/15 hover:bg-gold-500/25 border border-gold-400/50 text-gold-200 text-xs font-bold inline-flex items-center justify-center gap-1.5 shrink-0 tactile-press"
                >
                  <span>{isKn ? g.question.action.labelKn : g.question.action.labelEn}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {evaluation.answeredCount === evaluation.totalQuestions && evaluation.gaps.length === 0 && (
        <div className="rounded-2xl bg-emerald-950/35 border border-emerald-500/40 p-4 flex items-start gap-2.5 text-xs sm:text-sm text-emerald-100 leading-relaxed">
          <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" />
          <span>
            {isKn
              ? 'ಅಭಿನಂದನೆಗಳು! ನಿಮ್ಮ ಕುಟುಂಬದ ಎಲ್ಲಾ ಪ್ರಮುಖ ಕಾನೂನು ದಾಖಲೆಗಳು ಮತ್ತು ಸುರಕ್ಷತಾ ಕ್ರಮಗಳು ಉತ್ತಮ ಸ್ಥಿತಿಯಲ್ಲಿವೆ.'
              : 'Excellent! Your family preventive legal documents and safeguards are well organized.'}
          </span>
        </div>
      )}

      <div className="pt-1 border-t border-ivory/10 flex items-start gap-2 text-[11.5px] text-slateMuted leading-relaxed">
        <ShieldCheck className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5" />
        <span>
          {isKn
            ? '100% ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲೇ ಲೆಕ್ಕವಾಗುತ್ತದೆ — ಯಾವುದೇ ಉತ್ತರ ಸರ್ವರ್‌ಗೆ ಹೋಗುವುದಿಲ್ಲ. ಇದು ಸಾಮಾನ್ಯ ಕಾನೂನು ಅರಿವು ತಪಾಸಣೆ ಮಾತ್ರ; ವೈಯಕ್ತಿಕ ಕಾನೂನು ಸಲಹೆಯಲ್ಲ (BCI Rule 36).'
            : 'Computed 100% locally in your browser — zero answers leave your device. Preventive legal awareness check only; not legal advice (BCI Rule 36).'}
        </span>
      </div>
    </CollapsibleSection>
  );
}