import { useEffect, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  Layers,
  ClipboardCheck,
  RotateCcw,
  Scale,
  Search,
  ShieldCheck,
  XCircle,
  Gavel,
  Sparkles
} from 'lucide-react';
import type { Lang } from '../i18n/config';
import {
  BARE_ACT_COMPARISONS,
  GUIDED_CASE_BRIEFS,
  RATIO_OBITER_DRILLS,
  STUDENT_HUB_VERIFIED_DATE,
  evaluateRatioObiterDrill,
  filterBareActComparisons,
  filterCaseBriefs,
  type BareActCategory,
  type CaseBriefCategory,
  type RatioOrObiter
} from '../data/studentHubData';
import { GLOSSARY_TOTAL_COUNT } from '../data/glossary';
import { AIBE_MCQ_QUESTIONS } from '../data/studyPracticeData';
import { GlossaryView } from './GlossaryView';
import { AibeTimedQuizPanel, GlossaryFlashcardsPanel } from './StudyPracticePanels';
import { KjsPracticeHubPanel, MythBusterGamePanel } from './KjsAndMythBusterPanels';
import { useNyayaHistoryValue } from '../hooks/useNyayaHistoryValue';
import { FullScreenSpokeView } from './FullScreenSpokeView';
import { normalizeSeoPath } from '../data/seoRoutes';
import { readNyayaNavigationState } from '../navigationHistory';

type StudentSubTab =
  | 'bare-act'
  | 'case-briefs'
  | 'ratio-drills'
  | 'flashcards'
  | 'aibe-quiz'
  | 'kjs-hub'
  | 'myth-buster'
  | 'glossary';
const STUDENT_SUBTABS: readonly StudentSubTab[] = [
  'bare-act',
  'case-briefs',
  'ratio-drills',
  'flashcards',
  'aibe-quiz',
  'kjs-hub',
  'myth-buster',
  'glossary'
];

interface StudentHubViewProps {
  lang: Lang;
}

export function StudentHubView({ lang }: StudentHubViewProps) {
  const isKn = lang === 'kn';
  const isGlossaryDeepLink =
    typeof window !== 'undefined' &&
    ['/glossary/', '/kannada-courtroom-phrasebook/'].includes(
      normalizeSeoPath(window.location.pathname)
    );
  const initializedGlossaryDeepLink = useRef(false);
  const [subTab, setSubTab, returnToHub] = useNyayaHistoryValue(
    'studyModule',
    STUDENT_SUBTABS
  );

  useEffect(() => {
    if (!isGlossaryDeepLink || initializedGlossaryDeepLink.current) return;
    initializedGlossaryDeepLink.current = true;
    if (readNyayaNavigationState()?.studyModule !== 'glossary') {
      setSubTab('glossary', { replace: true });
    }
  }, [isGlossaryDeepLink, setSubTab]);

  const openModule = (module: StudentSubTab) => {
    setSubTab(module);
  };

  // Bare Act Comparator state
  const [bareCategory, setBareCategory] = useState<BareActCategory | 'all'>('all');
  const [bareQuery, setBareQuery] = useState('');

  // Guided Case Briefs state
  const [briefCategory, setBriefCategory] = useState<CaseBriefCategory | 'all'>('all');
  const [briefQuery, setBriefQuery] = useState('');
  const [expandedBriefId, setExpandedBriefId] = useState<string | null>(
    GUIDED_CASE_BRIEFS[0]?.id ?? null
  );

  // Ratio vs Obiter Drills state
  const [drillAnswers, setDrillAnswers] = useState<Record<string, RatioOrObiter>>({});

  const filteredBareActs = filterBareActComparisons(bareCategory, bareQuery);
  const filteredBriefs = filterCaseBriefs(briefCategory, briefQuery);
  const drillSummary = evaluateRatioObiterDrill(drillAnswers);

  const handleSelectDrill = (drillId: string, choice: RatioOrObiter) => {
    setDrillAnswers((prev) => ({ ...prev, [drillId]: choice }));
  };

  const handleResetDrills = () => {
    setDrillAnswers({});
  };

  return (
    <>
    <section className="space-y-6">
      {!subTab && (
      <>
      {/* Header Banner */}
      <div className="rounded-2xl border border-gold-500/25 bg-navy-900/80 p-4 sm:p-5 space-y-2.5">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div className="w-full flex-1 min-w-0 inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-3 py-1 text-xs font-medium text-gold-300">
            <GraduationCap className="w-4 h-4" />
            <span>{isKn ? 'ಕಾನೂನು ಅಧ್ಯಯನ & ವಿದ್ಯಾರ್ಥಿ ಕೇಂದ್ರ' : 'Law Student & Knowledge Hub'}</span>
          </div>
          <div className="self-start shrink-0 inline-flex items-center gap-1.5 text-xs text-slateMuted">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>
              {isKn
                ? `ಪರಿಶೀಲಿತ ದಿನಾಂಕ: ${STUDENT_HUB_VERIFIED_DATE}`
                : `Last Verified: ${STUDENT_HUB_VERIFIED_DATE}`}
            </span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
            <h1 className="text-xl sm:text-2xl font-bold text-gold-300 leading-snug min-w-0">
              {isKn
                ? 'ಅಧ್ಯಯನ ಕೇಂದ್ರ — KJS, AIBE & ಕಾನೂನು ಅಭ್ಯಾಸ'
                : 'Study Hub — KJS, AIBE & Law Practice'}
            </h1>

            <div className="grid grid-cols-3 gap-2 shrink-0">
              <div className="px-3 py-1.5 rounded-xl bg-navy-950/80 border border-gold-500/25 text-center">
                <div className="text-sm sm:text-base font-extrabold text-gold-300">{GLOSSARY_TOTAL_COUNT}+</div>
                <div className="text-[10px] text-slateMuted font-medium">{isKn ? 'Flashcards' : 'Flashcards'}</div>
              </div>
              <div className="px-3 py-1.5 rounded-xl bg-navy-950/80 border border-emerald-500/25 text-center">
                <div className="text-sm sm:text-base font-extrabold text-emerald-300">{AIBE_MCQ_QUESTIONS.length + 8}</div>
                <div className="text-[10px] text-slateMuted font-medium">{isKn ? 'KJS & AIBE' : 'KJS & AIBE'}</div>
              </div>
              <div className="px-3 py-1.5 rounded-xl bg-navy-950/80 border border-amber-500/25 text-center">
                <div className="text-sm sm:text-base font-extrabold text-amber-300">52</div>
                <div className="text-[10px] text-slateMuted font-medium">{isKn ? 'Myth-Busters' : 'Myth-Busters'}</div>
              </div>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slateMuted leading-relaxed w-full">
          {isKn
            ? 'ಕಾನೂನು ವಿದ್ಯಾರ್ಥಿಗಳು, ನ್ಯಾಯಾಂಗ/AIBE ಪರೀಕ್ಷಾರ್ಥಿಗಳು ಮತ್ತು ಆಸಕ್ತ ನಾಗರಿಕರಿಗಾಗಿ IPC/CrPC/IEA ಮತ್ತು ಹೊಸ BNS/BNSS/BSA ಸೆಕ್ಷನ್‌ಗಳ ಪಕ್ಕಪಕ್ಕದ ಹೋಲಿಕೆ, ತೀರ್ಪುಗಳ ಸಾರಾಂಶ ಹಾಗೂ Ratio Decidendi ಗುರುತಿಸುವ ಸಂಪೂರ್ಣ ಆಫ್‌ಲೈನ್ ಅಧ್ಯಯನ ಕೇಂದ್ರ.'
            : 'Complete offline study hub for law students, judiciary/AIBE aspirants, and citizens — side-by-side IPC/CrPC/IEA vs BNS/BNSS/BSA comparisons, case brief summaries, and Ratio Decidendi practice.'}
        </p>
        </div>

        <button
          type="button"
          onClick={() => openModule('glossary')}
          className="group w-full rounded-2xl border border-gold-500/25 bg-navy-950/55 hover:bg-gold-500/10 hover:border-gold-400/45 p-4 flex items-center gap-3 text-left transition tactile-press"
        >
          <span className="w-10 h-10 rounded-xl bg-gold-500/15 border border-gold-500/30 flex items-center justify-center shrink-0">
            <BookOpen className="w-5 h-5 text-gold-300" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-bold text-ivory leading-snug">
              {isKn ? 'ಕಾನೂನು ಶಬ್ದಕೋಶ' : 'Legal Glossary'}
            </span>
            <span className="block text-xs text-slateMuted leading-relaxed truncate">
              {isKn
                ? 'ಕನ್ನಡ–ಇಂಗ್ಲಿಷ್ ಕಾನೂನು ಪದಗಳನ್ನು ಹುಡುಕಿ'
                : 'Search Kannada–English legal terms'}
            </span>
          </span>
          <span className="shrink-0 rounded-full border border-gold-500/25 bg-gold-500/10 px-2.5 py-1 text-[11px] font-semibold text-gold-200">
            {GLOSSARY_TOTAL_COUNT}+ {isKn ? 'ಪದಗಳು' : 'terms'}
          </span>
        </button>

        {/* Sub-Navigation Pills */}
        <div
          data-script={isKn ? 'kn' : 'en'}
          className="student-hub-tabs grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 pt-1 items-stretch"
        >
          <button
            type="button"
            onClick={() => openModule('bare-act')}
            className={`student-hub-tab ${subTab === 'bare-act' ? 'is-active' : ''}`}
          >
            <Scale className="w-4 h-4" />
            <span>
              {isKn
                ? `ಬೇರ್ ಆಕ್ಟ್ ತುಲನೆ (${BARE_ACT_COMPARISONS.length})`
                : `Bare Act Comparator (${BARE_ACT_COMPARISONS.length})`}
            </span>
          </button>

          <button
            type="button"
            onClick={() => openModule('case-briefs')}
            className={`student-hub-tab ${subTab === 'case-briefs' ? 'is-active' : ''}`}
          >
            <BookOpen className="w-4 h-4" />
            <span>
              {isKn
                ? `ಕೇಸ್ ಬ್ರೀಫ್‌ಗಳು (${GUIDED_CASE_BRIEFS.length})`
                : `Guided Case Briefs (${GUIDED_CASE_BRIEFS.length})`}
            </span>
          </button>

          <button
            type="button"
            onClick={() => openModule('ratio-drills')}
            className={`student-hub-tab ${subTab === 'ratio-drills' ? 'is-active' : ''}`}
          >
            <Award className="w-4 h-4" />
            <span>
              {isKn
                ? `Ratio vs. Obiter ಅಭ್ಯಾಸ (${RATIO_OBITER_DRILLS.length})`
                : `Ratio vs. Obiter Drills (${RATIO_OBITER_DRILLS.length})`}
            </span>
          </button>

          <button
            type="button"
            onClick={() => openModule('flashcards')}
            className={`student-hub-tab ${subTab === 'flashcards' ? 'is-active' : ''}`}
          >
            <Layers className="w-4 h-4" />
            <span>
              {isKn
                ? `Flashcards (${GLOSSARY_TOTAL_COUNT})`
                : `Flashcards (${GLOSSARY_TOTAL_COUNT})`}
            </span>
          </button>

          <button
            type="button"
            onClick={() => openModule('aibe-quiz')}
            className={`student-hub-tab ${subTab === 'aibe-quiz' ? 'is-active' : ''}`}
          >
            <ClipboardCheck className="w-4 h-4" />
            <span>
              {isKn
                ? `AIBE MCQ ಕ್ವಿಜ್ (${AIBE_MCQ_QUESTIONS.length})`
                : `AIBE MCQ Quiz (${AIBE_MCQ_QUESTIONS.length})`}
            </span>
          </button>
        <button
          type="button"
          onClick={() => openModule('kjs-hub')}
          className={`student-hub-tab ${subTab === 'kjs-hub' ? 'is-active' : ''}`}
        >
          <Gavel className="w-4 h-4" />
          <span>{isKn ? 'KJS ಕನ್ನಡ ಹಬ್' : 'KJS Kannada Hub'}</span>
        </button>

        <button
          type="button"
          onClick={() => openModule('myth-buster')}
          className={`student-hub-tab ${subTab === 'myth-buster' ? 'is-active' : ''}`}
        >
          <Sparkles className="w-4 h-4" />
          <span>
            50+ <span className="whitespace-nowrap">Myth-Buster</span>{isKn ? ' ಆಟ' : ' Game'}
          </span>
        </button>
        </div>
      </div>
      </>
      )}
    </section>

    {subTab && (
      <FullScreenSpokeView
        lang={lang}
        title={{
          'bare-act': isKn ? 'ಬೇರ್ ಆಕ್ಟ್ ತುಲನೆ' : 'Bare Act Comparator',
          'case-briefs': isKn ? 'ಮಾರ್ಗದರ್ಶಿತ ಕೇಸ್ ಬ್ರೀಫ್‌ಗಳು' : 'Guided Case Briefs',
          'ratio-drills': isKn ? 'Ratio vs. Obiter ಅಭ್ಯಾಸ' : 'Ratio vs. Obiter Drills',
          flashcards: 'Flashcards',
          'aibe-quiz': isKn ? 'AIBE MCQ ಕ್ವಿಜ್' : 'AIBE MCQ Quiz',
          'kjs-hub': isKn ? 'KJS ಕನ್ನಡ ಹಬ್' : 'KJS Kannada Hub',
          'myth-buster': 'Myth-Buster',
          glossary: isKn ? 'ಕಾನೂನು ಶಬ್ದಕೋಶ' : 'Legal Glossary'
        }[subTab]}
        onBack={returnToHub}
        showBack={subTab !== 'myth-buster' && subTab !== 'kjs-hub'}
      >
      <section className="space-y-6">
      {/* TAB 1: BARE ACT COMPARATOR */}
      {subTab === 'bare-act' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 pt-1">
              {(
                [
                  { id: 'all', kn: 'ಎಲ್ಲಾ ಕಾಯ್ದೆಗಳು', en: 'All Acts' },
                  { id: 'criminal-substantive', kn: 'IPC → BNS', en: 'IPC → BNS' },
                  { id: 'criminal-procedure', kn: 'CrPC → BNSS', en: 'CrPC → BNSS' },
                  { id: 'evidence', kn: 'IEA → BSA', en: 'IEA → BSA' }
                ] as const
              ).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={bareCategory === cat.id}
                  onClick={() => setBareCategory(cat.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium border transition ${
                    bareCategory === cat.id
                      ? 'bg-gold-500/20 text-gold-300 border-gold-400/60'
                      : 'bg-navy-900/60 text-slateMuted border-gold-500/15 hover:text-ivory'
                  }`}
                >
                  {isKn ? cat.kn : cat.en}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-auto min-w-0 sm:min-w-[240px]">
              <Search className="w-4 h-4 text-slateMuted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={bareQuery}
                onChange={(e) => setBareQuery(e.target.value)}
                placeholder={isKn ? 'ಕಲಂ ಅಥವಾ ವಿಷಯ ಹುಡುಕಿ (ಉದಾ: 420, 65B, FIR)...' : 'Search section or topic (e.g., 420, 65B, FIR)...'}
                className="w-full rounded-xl border border-gold-500/25 bg-navy-950/80 pl-9 pr-3 py-2 text-sm text-ivory placeholder:text-slateMuted focus:outline-none focus:border-gold-400"
              />
            </div>
          </div>

          {filteredBareActs.length === 0 ? (
            <div className="rounded-xl border border-gold-500/20 bg-navy-900/60 p-6 text-center text-sm text-slateMuted">
              {isKn ? 'ನಿಮ್ಮ ಹುಡುಕಾಟಕ್ಕೆ ಹೊಂದುವ ಕಲಂಗಳು ಕಂಡುಬಂದಿಲ್ಲ.' : 'No matching Bare Act provisions found.'}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredBareActs.map((item) => (
                <article
                  key={item.id}
                  data-script={isKn ? 'kn' : 'en'}
                  className="student-hub-comparison-card rounded-2xl border p-5 sm:p-6 space-y-5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div className="w-full flex-1 min-w-0">
                      <h2 className="student-hub-comparison-title text-lg sm:text-xl font-bold leading-[1.65] break-words">
                        {isKn ? item.topicKn : item.topicEn}
                      </h2>
                      <p className="student-hub-comparison-subtitle text-xs sm:text-sm mt-1">
                        {isKn ? item.topicEn : item.topicKn}
                      </p>
                    </div>
                    <a
                      href={item.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="self-start shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-gold-500/30 bg-gold-500/10 px-3 py-1.5 text-xs font-medium text-gold-300 hover:bg-gold-500/20"
                    >
                      <span>{isKn ? `India Code — ${item.newAct}` : `India Code — ${item.newAct}`}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  {/* Side-by-side Old vs New */}
                  <div className="student-hub-act-grid grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="student-hub-act-panel student-hub-act-old rounded-xl border p-4 sm:p-5 space-y-2.5">
                      <div className="student-hub-act-heading flex items-center justify-between gap-3 text-xs">
                        <span className="student-hub-act-name font-semibold">{item.oldAct}</span>
                        <span className="student-hub-act-ref font-mono">{item.oldSection}</span>
                      </div>
                      <p className="student-hub-act-summary text-sm leading-relaxed">
                        {isKn ? item.oldTextSummaryKn : item.oldTextSummaryEn}
                      </p>
                    </div>

                    <div className="student-hub-act-panel student-hub-act-new rounded-xl border p-4 sm:p-5 space-y-2.5">
                      <div className="student-hub-act-heading flex items-center justify-between gap-3 text-xs">
                        <span className="student-hub-act-name font-semibold">{item.newAct}</span>
                        <span className="student-hub-act-ref font-mono">{item.newSection}</span>
                      </div>
                      <p className="student-hub-act-summary text-sm leading-relaxed">
                        {isKn ? item.newTextSummaryKn : item.newTextSummaryEn}
                      </p>
                    </div>
                  </div>

                  {/* Key Shift & Exam Note */}
                  <div className="student-hub-insight-grid grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div className="student-hub-insight student-hub-insight-shift rounded-xl border p-4">
                      <strong className="student-hub-insight-label block mb-1.5">
                        {isKn ? 'ಪ್ರಮುಖ ಬದಲಾವಣೆ (Key Shift)' : 'Key Statutory Shift'}
                      </strong>
                      <p className="student-hub-insight-text leading-relaxed">
                        {isKn ? item.keyShiftKn : item.keyShiftEn}
                      </p>
                    </div>
                    <div className="student-hub-insight student-hub-insight-applicability rounded-xl border p-4">
                      <strong className="student-hub-insight-label block mb-1.5">
                        {isKn ? 'ಪರೀಕ್ಷಾ / ಅನ್ವಯಿಕ ಸೂಚನೆ' : 'Exam & Applicability Takeaway'}
                      </strong>
                      <p className="student-hub-insight-text leading-relaxed">
                        {isKn ? item.examTakeawayKn : item.examTakeawayEn}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: GUIDED CASE BRIEFS */}
      {subTab === 'case-briefs' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 pt-1">
              {(
                [
                  { id: 'all', kn: 'ಎಲ್ಲಾ ತೀರ್ಪುಗಳು', en: 'All Cases' },
                  { id: 'constitutional', kn: 'ಸಾಂವಿಧಾನಿಕ', en: 'Constitutional' },
                  { id: 'criminal', kn: 'ಕ್ರಿಮಿನಲ್', en: 'Criminal' },
                  { id: 'evidence', kn: 'ಸಾಕ್ಷ್ಯ ಕಾನೂನು', en: 'Evidence' },
                  { id: 'commercial', kn: 'ವಾಣಿಜ್ಯ / NI Act', en: 'Commercial / NI Act' }
                ] as const
              ).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setBriefCategory(cat.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium border transition ${
                    briefCategory === cat.id
                      ? 'bg-gold-500/20 text-gold-300 border-gold-400/60'
                      : 'bg-navy-900/60 text-slateMuted border-gold-500/15 hover:text-ivory'
                  }`}
                >
                  {isKn ? cat.kn : cat.en}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-auto min-w-0 sm:min-w-[240px]">
              <Search className="w-4 h-4 text-slateMuted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={briefQuery}
                onChange={(e) => setBriefQuery(e.target.value)}
                placeholder={isKn ? 'ತೀರ್ಪಿನ ಹೆಸರು ಅಥವಾ ವಿಷಯ ಹುಡುಕಿ...' : 'Search case name or legal topic...'}
                className="w-full rounded-xl border border-gold-500/25 bg-navy-950/80 pl-9 pr-3 py-2 text-sm text-ivory placeholder:text-slateMuted focus:outline-none focus:border-gold-400"
              />
            </div>
          </div>

          {filteredBriefs.length === 0 ? (
            <div className="rounded-xl border border-gold-500/20 bg-navy-900/60 p-6 text-center text-sm text-slateMuted">
              {isKn ? 'ಹೊಂದುವ ಕೇಸ್ ಬ್ರೀಫ್ ಕಂಡುಬಂದಿಲ್ಲ.' : 'No matching case briefs found.'}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredBriefs.map((brief) => {
                const isOpen = expandedBriefId === brief.id;
                const issues = isKn ? brief.issuesKn : brief.issuesEn;
                return (
                  <article
                    key={brief.id}
                    className="rounded-2xl border border-gold-500/20 bg-navy-900/75 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedBriefId(isOpen ? null : brief.id)}
                      className="w-full text-left p-5 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 hover:bg-navy-900"
                    >
                      <div className="w-full flex-1 min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="rounded-md bg-gold-500/15 border border-gold-500/30 px-2 py-0.5 font-mono text-gold-300">
                            {brief.citation}
                          </span>
                          <span className="text-slateMuted">{brief.bench}</span>
                        </div>
                        <h2 className="text-lg font-semibold text-ivory">{brief.caseName}</h2>
                        <p className="text-sm text-gold-300/90">{brief.titleKn}</p>
                      </div>
                      <span className="self-start shrink-0 text-xs font-medium text-gold-300 border border-gold-500/30 rounded-lg px-3 py-1.5">
                        {isOpen
                          ? isKn
                            ? 'ಮುಚ್ಚಿ'
                            : 'Collapse'
                          : isKn
                            ? 'ಪೂರ್ಣ ಬ್ರೀಫ್ ಓದಿ'
                            : 'Read Brief'}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="border-t border-gold-500/15 p-5 space-y-4 bg-navy-950/40">
                        <div>
                          <h3 className="text-xs font-semibold uppercase tracking-wide text-gold-300 mb-1">
                            {isKn ? '1. ಪ್ರಕರಣದ ಹಿನ್ನೆಲೆ (Facts)' : '1. Material Facts'}
                          </h3>
                          <p className="text-sm text-ivory/85 leading-relaxed">
                            {isKn ? brief.factsKn : brief.factsEn}
                          </p>
                        </div>

                        <div>
                          <h3 className="text-xs font-semibold uppercase tracking-wide text-gold-300 mb-1">
                            {isKn ? '2. ಕಾನೂನು ಪ್ರಶ್ನೆಗಳು (Issues)' : '2. Legal Issues Framed'}
                          </h3>
                          <ul className="list-disc pl-5 space-y-1 text-sm text-ivory/85">
                            {issues.map((iss, idx) => (
                              <li key={idx}>{iss}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4">
                          <h3 className="text-xs font-semibold uppercase tracking-wide text-emerald-300 mb-1">
                            {isKn ? '3. ಬದ್ಧ ಕಾನೂನು ತತ್ವ (Ratio Decidendi)' : '3. Binding Principle (Ratio Decidendi)'}
                          </h3>
                          <p className="text-sm text-ivory/95 leading-relaxed">
                            {isKn ? brief.ratioKn : brief.ratioEn}
                          </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                          <div className="rounded-xl border border-amber-500/20 bg-navy-900/70 p-3.5">
                            <h3 className="text-xs font-semibold uppercase tracking-wide text-amber-300 mb-1">
                              {isKn ? '4. ಪೂರಕ ಅಭಿಪ್ರಾಯ (Obiter Note)' : '4. Obiter Dicta Note'}
                            </h3>
                            <p className="text-ivory/80 text-xs leading-relaxed">
                              {isKn ? brief.obiterNoteKn : brief.obiterNoteEn}
                            </p>
                          </div>

                          <div className="rounded-xl border border-gold-500/20 bg-navy-900/70 p-3.5">
                            <h3 className="text-xs font-semibold uppercase tracking-wide text-gold-300 mb-1">
                              {isKn ? '5. ಅಂತಿಮ ತೀರ್ಪು (Holding)' : '5. Final Holding'}
                            </h3>
                            <p className="text-ivory/80 text-xs leading-relaxed">
                              {isKn ? brief.holdingKn : brief.holdingEn}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-gold-500/15 text-xs">
                          <p className="text-slateMuted max-w-2xl">
                            <strong className="text-ivory">
                              {isKn ? 'ಪ್ರಸ್ತುತ ಮಹತ್ವ: ' : 'Current Relevance: '}
                            </strong>
                            {isKn ? brief.currentRelevanceKn : brief.currentRelevanceEn}
                          </p>
                          <a
                            href={brief.officialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-gold-300 hover:underline font-medium"
                          >
                            <span>{brief.statutoryLinkLabel}</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: RATIO VS. OBITER DRILLS */}
      {subTab === 'ratio-drills' && (
        <div className="space-y-4">
          {/* Score Bar */}
          <div className="rounded-2xl border border-gold-500/25 bg-navy-900/80 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <div>
                <span className="text-slateMuted text-xs block">
                  {isKn ? 'ಉತ್ತರಿಸಿದ ಪ್ರಶ್ನೆಗಳು' : 'Attempted'}
                </span>
                <strong className="text-ivory">
                  {drillSummary.answered} / {drillSummary.total}
                </strong>
              </div>
              <div>
                <span className="text-slateMuted text-xs block">
                  {isKn ? 'ಸರಿಯಾದ ಉತ್ತರಗಳು' : 'Correct'}
                </span>
                <strong className="text-emerald-300">{drillSummary.correct}</strong>
              </div>
              <div>
                <span className="text-slateMuted text-xs block">
                  {isKn ? 'ನಿಖರತೆ (Accuracy)' : 'Accuracy'}
                </span>
                <strong className="text-gold-300">{drillSummary.accuracyPercent}%</strong>
              </div>
            </div>

            <button
              type="button"
              onClick={handleResetDrills}
              className="inline-flex items-center gap-1.5 rounded-xl border border-gold-500/30 bg-navy-950/70 px-3.5 py-2 text-xs font-medium text-gold-300 hover:bg-gold-500/15"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{isKn ? 'ಮತ್ತೆ ಅಭ್ಯಾಸ ಮಾಡಿ' : 'Reset Drills'}</span>
            </button>
          </div>

          <div className="space-y-4">
            {RATIO_OBITER_DRILLS.map((drill, idx) => {
              const picked = drillAnswers[drill.id];
              const isCorrect = picked === drill.correctType;
              return (
                <article
                  key={drill.id}
                  className="rounded-2xl border border-gold-500/20 bg-navy-900/70 p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-gold-300">
                      {isKn ? `ಅಭ್ಯಾಸ #${idx + 1}` : `Drill #${idx + 1}`} • {drill.caseName}
                    </span>
                    <span className="font-mono text-slateMuted">{drill.citation}</span>
                  </div>

                  <p className="text-xs text-slateMuted">
                    {isKn ? drill.scenarioKn : drill.scenarioEn}
                  </p>

                  <blockquote className="rounded-xl border-l-4 border-gold-400 bg-navy-950/70 p-4 text-sm text-ivory/95 italic leading-relaxed">
                    {isKn ? drill.excerptKn : drill.excerptEn}
                  </blockquote>

                  <div className="flex flex-wrap gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => handleSelectDrill(drill.id, 'ratio')}
                      className={`rounded-xl px-4 py-2 text-xs font-semibold border transition ${
                        picked === 'ratio'
                          ? drill.correctType === 'ratio'
                            ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200'
                            : 'bg-rose-500/25 border-rose-400 text-rose-200'
                          : 'bg-navy-950/70 border-gold-500/25 text-ivory hover:border-gold-400'
                      }`}
                    >
                      {isKn ? 'Ratio Decidendi (ಬದ್ಧ ತತ್ವ)' : 'Ratio Decidendi (Binding Rule)'}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSelectDrill(drill.id, 'obiter')}
                      className={`rounded-xl px-4 py-2 text-xs font-semibold border transition ${
                        picked === 'obiter'
                          ? drill.correctType === 'obiter'
                            ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200'
                            : 'bg-rose-500/25 border-rose-400 text-rose-200'
                          : 'bg-navy-950/70 border-gold-500/25 text-ivory hover:border-gold-400'
                      }`}
                    >
                      {isKn ? 'Obiter Dictum (ಪೂರಕ ಅಭಿಪ್ರಾಯ)' : 'Obiter Dictum (Persuasive Remark)'}
                    </button>
                  </div>

                  {picked && (
                    <div
                      className={`rounded-xl border p-3.5 text-xs space-y-1.5 ${
                        isCorrect
                          ? 'border-emerald-500/40 bg-emerald-950/25 text-emerald-100'
                          : 'border-rose-500/40 bg-rose-950/25 text-rose-100'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 font-semibold">
                        {isCorrect ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <XCircle className="w-4 h-4 text-rose-400" />
                        )}
                        <span>
                          {isCorrect
                            ? isKn
                              ? 'ಸರಿಯಾದ ಉತ್ತರ!'
                              : 'Correct!'
                            : isKn
                              ? `ತಪ್ಪಾಗಿದೆ — ಸರಿಯಾದ ಉತ್ತರ: ${drill.correctType === 'ratio' ? 'Ratio Decidendi' : 'Obiter Dictum'}`
                              : `Not quite — Correct answer: ${drill.correctType === 'ratio' ? 'Ratio Decidendi' : 'Obiter Dictum'}`}
                        </span>
                      </div>
                      <p className="text-ivory/85 leading-relaxed">
                        {isKn ? drill.explanationKn : drill.explanationEn}
                      </p>
                      <div className="pt-1">
                        <a
                          href={drill.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-gold-300 hover:underline font-medium"
                        >
                          <span>{isKn ? 'ಅಧಿಕೃತ ಕಾಯ್ದೆ / ಸಂವಿಧಾನ ಮೂಲ ತೆರೆಯಿರಿ' : 'Open Official Statute / Constitution Source'}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: 500+ GLOSSARY FLASHCARDS */}
      {subTab === 'flashcards' && <GlossaryFlashcardsPanel lang={lang} />}

      {subTab === 'glossary' && <GlossaryView lang={lang} />}

      {/* TAB 5: AIBE-STYLE TIMED MCQ QUIZ */}
      {subTab === 'aibe-quiz' && <AibeTimedQuizPanel lang={lang} />}

      {subTab === 'kjs-hub' && (
        <KjsPracticeHubPanel lang={lang} onBackToHub={returnToHub} />
      )}

      {subTab === 'myth-buster' && (
        <MythBusterGamePanel lang={lang} onBackToHub={returnToHub} />
      )}

      {/* Educational Disclaimer Footer */}
      {subTab && subTab !== 'myth-buster' && (
      <div className="rounded-xl border border-gold-500/15 bg-navy-900/50 p-4 text-xs text-slateMuted leading-relaxed">
        {isKn
          ? 'ಶೈಕ್ಷಣಿಕ ಸೂಚನೆ: ಈ ಅಧ್ಯಯನ ಕೇಂದ್ರವು ಕಾನೂನು ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ನಾಗರಿಕರ ಅರಿವಿಗಾಗಿ ರೂಪಿಸಲಾಗಿದೆ. ಪರೀಕ್ಷೆ ಅಥವಾ ನ್ಯಾಯಾಲಯದ ಉಲ್ಲೇಖಕ್ಕಾಗಿ ಯಾವಾಗಲೂ ಅಧಿಕೃತ India Code ಮೂಲ ಕಾಯ್ದೆ ಮತ್ತು ಪೂರ್ಣ ಸುಪ್ರೀಂ ಕೋರ್ಟ್ ತೀರ್ಪನ್ನು ಪರಿಶೀಲಿಸಿ.'
          : 'Educational Notice: This study hub is designed for legal literacy and academic revision. Always verify primary bare acts on India Code and full reported judgments for court or exam citations.'}
      </div>
      )}
      </section>
      </FullScreenSpokeView>
    )}
    </>
  );
}