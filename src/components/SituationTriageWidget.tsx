import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Clock,
  Compass,
  ExternalLink,
  PhoneCall,
  Scale,
  Search,
  ShieldCheck,
  X
} from 'lucide-react';
import type { Lang } from '../i18n/config';
import { ReadAloudButton, VoiceMicButton } from './VoiceControls';
import { formatNarrationScript } from '../utils/voiceAssistant';
import type { ToolId } from '../tools/ToolsHub';
import type { WizardId } from '../wizards/types';
import type { Phase2ModuleId } from '../phase2/Phase2Hub';
import {
  EVERYDAY_SITUATIONS,
  matchEverydaySituations,
  type TriageActionTarget
} from '../data/situationTriageData';
import { FullScreenSpokeView } from './FullScreenSpokeView';
import {
  pushNyayaNavigationState,
  readNyayaNavigationState,
  replaceNyayaNavigationState
} from '../navigationHistory';

const SITUATION_IDS = EVERYDAY_SITUATIONS.map((situation) => situation.id);

interface SituationTriageWidgetProps {
  lang: Lang;
  onOpenWizard: (id: WizardId) => void;
  onOpenTool: (id: ToolId) => void;
  onOpenKit: (id: Phase2ModuleId) => void;
}

export function SituationTriageWidget({
  lang,
  onOpenWizard,
  onOpenTool,
  onOpenKit
}: SituationTriageWidgetProps) {
  const isKn = lang === 'kn';
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    const readSelection = (state: unknown) => {
      const value = readNyayaNavigationState(state)?.homeSituation;
      return typeof value === 'string' && SITUATION_IDS.includes(value) ? value : null;
    };
    setSelectedId(readSelection(readNyayaNavigationState()));
    const handlePopState = (event: PopStateEvent) => setSelectedId(readSelection(event.state));
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  function syncSituationHistory(id: string) {
    if (readNyayaNavigationState()?.homeSituation === id) return;
    pushNyayaNavigationState({ homeSituation: id });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function backToSituations() {
    const current = readNyayaNavigationState();
    if (current && current.navIndex > 0) {
      window.history.back();
      return;
    }
    replaceNyayaNavigationState({ homeSituation: null });
    setSelectedId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const matches = matchEverydaySituations(query);
  const active = selectedId
    ? EVERYDAY_SITUATIONS.find((situation) => situation.id === selectedId) ?? null
    : null;

  function toggleSituation(id: string) {
    setSelectedId(id);
    syncSituationHistory(id);
  }

  function triggerTarget(target: TriageActionTarget) {
    if (target.kind === 'wizard') {
      onOpenWizard(target.id);
    } else if (target.kind === 'tool') {
      onOpenTool(target.id);
    } else {
      onOpenKit(target.id);
    }
  }

  return (
    <section
      id="what-happened-triage"
      aria-label={isKn ? 'ನನಗೇನಾಯಿತು? ಕಾನೂನು ಮಾರ್ಗದರ್ಶಕ' : 'What Happened to Me? Situation Triage'}
      className="surface-panel home-triage p-4 sm:p-6 border-gold-500/25 space-y-4 overflow-hidden min-w-0"
    >
      {/* Compact Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2.5 min-w-0">
        <div className="flex items-start gap-3 min-w-0 flex-1">
          <div className="w-10 h-10 rounded-2xl bg-gold-500/12 border border-[#B8860B]/35 flex items-center justify-center shrink-0 mt-0.5">
            <Compass className="w-5 h-5 text-[#B8860B]" />
          </div>
          <div className="min-w-0 flex-1">
            <h2 className={`font-bold text-ivory break-words text-pretty ${isKn ? 'text-[15px] sm:text-[17px] leading-[1.62]' : 'text-[15.5px] sm:text-lg leading-[1.35]'}`}>
              {isKn
                ? 'ನನಗೇನಾಯಿತು? — 10 ಸೆಕೆಂಡ್‌ನಲ್ಲಿ ಸರಿಯಾದ ಕಾನೂನು ದಾರಿ ಹುಡುಕಿ'
                : 'What Happened to Me? — Find the Right Legal Path in 10 Seconds'}
            </h2>
            <p className={`text-slateMuted mt-1 break-words text-pretty ${isKn ? 'text-[13px] sm:text-[13.5px] leading-[1.68]' : 'text-[13px] sm:text-sm leading-[1.6]'}`}>
              {isKn
                ? 'ಸಮಸ್ಯೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಕೆಳಗಿನ ಚಿಪ್ ಒತ್ತಿ — ಆಯ್ಕೆ ಮಾಡಿದಾಗ ಮಾತ್ರ ಪೂರ್ಣ ಮಾರ್ಗದರ್ಶನ ತೆರೆಯುತ್ತದೆ.'
                : 'Type your issue or tap a chip below — step-by-step guidance opens only when you pick a situation.'}
            </p>
          </div>
        </div>
        <span className="self-start text-[11px] px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-200 font-semibold shrink-0 leading-[1.45]">
          {isKn ? '100% ಆಫ್‌ಲೈನ್ • ₹0' : '100% Offline • Free'}
        </span>
      </div>

      {/* Plain-Language Symptom Search + Browser-Local Kannada/English Voice Input */}
      <div className="flex items-center gap-2 min-w-0">
        <div className="relative flex-1 min-w-0">
          <Search className="w-4 h-4 text-gold-400/80 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isKn
                ? 'ಉದಾ: ಬಾಡಿಗೆ ಡೆಪಾಸಿಟ್, ಪೌತಿ ಖಾತಾ, ಚೆಕ್ ಬೌನ್ಸ್, ಸಾಲ, ನಕಲಿ ಪೊಲೀಸ್, RTI...'
                : 'Type or speak e.g. rent deposit, pauthi khata, cheque bounce, unpaid loan, RTI...'
            }
            className="surface-input pl-10 pr-11 text-[13.5px] sm:text-sm leading-[1.55]"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                backToSituations();
              }}
              aria-label={isKn ? 'ಹುಡುಕಾಟ ತೆರವುಗೊಳಿಸಿ' : 'Clear search'}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg flex items-center justify-center text-slateMuted hover:text-ivory tactile-press"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        <VoiceMicButton
          lang={lang}
          onTranscript={(spoken) => {
            setQuery(spoken);
            const ranked = matchEverydaySituations(spoken);
            setSelectedId(ranked.length > 0 ? ranked[0].id : null);
            if (ranked.length > 0) syncSituationHistory(ranked[0].id);
            else if (readNyayaNavigationState()?.homeSituation) backToSituations();
          }}
        />
      </div>

      {/* Situation Chips: Horizontal Snap-Rail on Mobile (< sm), Wrapped Grid on sm+ */}
      <div className="space-y-1.5 min-w-0">
        {matches.length > 0 && (
          <div className="sm:hidden flex items-center justify-between text-[11px] text-slateMuted px-0.5">
            <span>{isKn ? `${matches.length} ಸಾಮಾನ್ಯ ಸನ್ನಿವೇಶಗಳು` : `${matches.length} everyday situations`}</span>
            <span className="text-gold-300/90 font-semibold">
              {isKn ? 'ಬಲಕ್ಕೆ ಸ್ವೈಪ್ ಮಾಡಿ →' : 'Swipe right →'}
            </span>
          </div>
        )}

        <div className="relative min-w-0">
          {matches.length > 0 ? (
            <>
              <div
                role="group"
                aria-label={isKn ? 'ಸನ್ನಿವೇಶಗಳ ಪಟ್ಟಿ' : 'Situation chips'}
                className="snap-rail sm:flex-wrap sm:overflow-visible no-scrollbar gap-2 pb-1 sm:pb-0 pr-8 sm:pr-0 w-full min-w-0"
              >
                {matches.map((item) => {
                  const isSelected = active?.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => toggleSituation(item.id)}
                      className={`triage-chip snap-rail-item sm:flex-shrink min-h-[44px] max-w-full px-3.5 py-2 rounded-full text-[13px] sm:text-[12.5px] font-semibold border whitespace-nowrap sm:whitespace-normal sm:text-left leading-[1.55] tactile-press ${
                        isSelected
                          ? 'is-selected bg-gold-500/15 border-[#B8860B] text-gold-200 shadow-sm'
                          : 'bg-navy-950/75 border-ivory/15 text-ivory/90 hover:border-[#B8860B]/55'
                      }`}
                    >
                      {isKn ? item.chipKn : item.chipEn}
                    </button>
                  );
                })}
              </div>
              <div
                aria-hidden="true"
                className="sm:hidden pointer-events-none absolute right-0 top-0 bottom-1 w-9 bg-gradient-to-l from-navy-900 to-transparent"
              />
            </>
          ) : (
            <p className={`text-amber-200 bg-amber-950/30 border border-amber-500/35 rounded-xl px-3.5 py-2.5 w-full text-pretty ${isKn ? 'text-[13px] leading-[1.68]' : 'text-[13px] sm:text-xs leading-[1.6]'}`}>
              {isKn
                ? 'ನಿಖರ ಹೊಂದಾಣಿಕೆ ಸಿಗಲಿಲ್ಲ — ಹುಡುಕಾಟ ತೆರವುಗೊಳಿಸಿ 10 ಸನ್ನಿವೇಶಗಳಲ್ಲಿ ಹತ್ತಿರದ್ದನ್ನು ಆರಿಸಿ.'
                : 'No exact match found — clear the search to browse all 10 everyday legal pathways.'}
            </p>
          )}
        </div>
      </div>

      {/* Details open ONLY when user selects a chip */}
      {active && (
        <FullScreenSpokeView
          title={isKn ? 'ನನಗೇನಾಯಿತು? ಕಾನೂನು ಮಾರ್ಗದರ್ಶನ' : 'Situation Guidance'}
          backLabel={isKn ? 'ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ' : 'Back to Home'}
          onBack={backToSituations}
        >
        <div className="collapsible-reveal w-full max-w-full min-w-0 rounded-2xl bg-navy-950/85 border border-gold-500/35 p-4 sm:p-5 space-y-4">
          <div className="flex items-start justify-between gap-3 pb-3 border-b border-ivory/10">
            <div className="space-y-1.5 min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                {active.urgency === 'CRITICAL' && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-rose-500/20 border border-rose-400/50 text-rose-200">
                    <AlertTriangle className="w-3 h-3" />
                    {isKn ? 'ತುರ್ತು ಕ್ರಮ' : 'Urgent Action'}
                  </span>
                )}
                <span className="text-[11px] font-mono text-gold-300 font-semibold break-words">
                  {active.lawBasis}
                </span>
              </div>
              <h3 id="triage-modal-title" className={`font-bold text-ivory break-words text-pretty ${isKn ? 'text-[15px] sm:text-base leading-[1.62]' : 'text-[15px] sm:text-base leading-[1.4]'}`}>
                {isKn ? active.headlineKn : active.headlineEn}
              </h3>
            </div>

          </div>

          <div className="flex flex-wrap items-center gap-2">
            <ReadAloudButton
              lang={lang}
              text={formatNarrationScript(lang, {
                title: isKn ? active.headlineKn : active.headlineEn,
                leadLabel: isKn ? 'ಕಾಲಮಿತಿ' : 'Statutory window',
                leadText: isKn ? active.deadlineKn : active.deadlineEn,
                steps: isKn ? active.stepsKn : active.stepsEn
              })}
            />
            <a
              href={`tel:${active.helplineCode}`}
              className="inline-flex max-w-full items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/45 text-xs font-bold text-emerald-200 break-words whitespace-normal tactile-press"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              {isKn ? active.helplineLabelKn : active.helplineLabelEn}
            </a>
          </div>

          <div className={`rounded-xl bg-navy-900/90 border border-gold-500/25 px-3.5 py-3 flex items-start gap-2.5 ${isKn ? 'text-[13px] leading-[1.68]' : 'text-[13px] sm:text-xs leading-[1.6]'}`}>
            <Clock className="w-4 h-4 text-gold-300 shrink-0 mt-0.5" />
            <div className="min-w-0">
              <span className="font-bold text-gold-300">
                {isKn ? 'ಕಾಲಮಿತಿ / ಗಡುವು: ' : 'Statutory Window: '}
              </span>
              <span className="text-ivory/95 break-words">{isKn ? active.deadlineKn : active.deadlineEn}</span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-[13px] sm:text-xs font-bold text-gold-300 flex items-center gap-1.5">
              <Scale className="w-3.5 h-3.5" />
              {isKn ? 'ಈಗಲೇ ಮಾಡಬೇಕಾದ 3 ಮುಖ್ಯ ಹೆಜ್ಜೆಗಳು:' : '3 Immediate Actionable Steps:'}
            </div>
            <ol className={`space-y-2 text-ivory/95 list-decimal pl-5 ${isKn ? 'text-[13.5px] leading-[1.7]' : 'text-[13.5px] sm:text-xs leading-[1.62]'}`}>
              {(isKn ? active.stepsKn : active.stepsEn).map((step) => (
                <li key={step} className="break-words">{step}</li>
              ))}
            </ol>
          </div>

          <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5">
            <button
              type="button"
              onClick={() => triggerTarget(active.primaryAction)}
              className="btn-gold-luxury w-full sm:w-auto max-w-full px-4 py-2.5 rounded-full text-[13px] font-bold inline-flex items-center justify-center gap-1.5 text-center break-words whitespace-normal"
            >
              <span>{isKn ? active.primaryAction.labelKn : active.primaryAction.labelEn}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => triggerTarget(active.secondaryAction)}
              className="min-h-[44px] max-w-full px-4 py-2.5 rounded-xl bg-navy-900 border border-gold-500/35 hover:border-gold-400 text-gold-200 text-[13px] sm:text-xs font-semibold inline-flex items-center justify-center gap-1.5 break-words whitespace-normal tactile-press"
            >
              <span>{isKn ? active.secondaryAction.labelKn : active.secondaryAction.labelEn}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </button>

            <a
              href={active.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] max-w-full px-3.5 py-2.5 rounded-xl bg-navy-900 border border-ivory/15 hover:border-emerald-400/50 text-ivory/90 text-[13px] sm:text-xs font-semibold inline-flex items-center justify-center gap-1.5 break-words whitespace-normal tactile-press"
            >
              <span>{active.officialPortalLabel}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>

          <div className="pt-2.5 border-t border-ivory/10 flex items-start gap-2 text-[11.5px] text-slateMuted leading-relaxed">
            <ShieldCheck className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5" />
            <span>
              {isKn
                ? 'ಇದು ಸಾರ್ವಜನಿಕ ಕಾನೂನು ಅರಿವು & ಪ್ರಕ್ರಿಯಾ ಮಾರ್ಗದರ್ಶನ ಮಾತ್ರ — ವೈಯಕ್ತಿಕ ಕಾನೂನು ಸಲಹೆ ಅಥವಾ ವಕೀಲರ ಪರ್ಯಾಯವಲ್ಲ (BCI Rule 36).'
                : 'Procedural legal awareness guide only — not personalized legal advice or a substitute for an enrolled advocate (BCI Rule 36).'}
            </span>
          </div>
        </div>
        </FullScreenSpokeView>
      )}
    </section>
  );
}