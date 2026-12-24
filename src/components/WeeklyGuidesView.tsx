import { useState } from 'react';
import {
  BookOpen,
  Search,
  X,
  ExternalLink,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Scale,
  Calendar,
  Printer,
  Copy,
  Check,
  Info,
  ShieldCheck,
  BookOpenCheck
} from 'lucide-react';
import { BRAND, BRAND_ASSETS, type Lang } from '../i18n/config';
import { ReadAloudButton, VoiceMicButton } from './VoiceControls';
import { formatNarrationScript } from '../utils/voiceAssistant';
import { rankSmartMatches } from '../utils/smartLegalSearch';
import { ForumTriageCard } from './CitizenSupportPanels';
import { KarnatakaGrievanceRouterPanel } from './KarnatakaGrievanceRouterPanel';
import { PostDemiseFamilyKitPanel } from './PostDemiseFamilyKitPanel';
import { FullScreenSpokeView } from './FullScreenSpokeView';
import {
  WEEKLY_LEGAL_GUIDES,
  type GuideActionTarget,
  type GuideCategory,
  type WeeklyLegalGuide
} from '../data/weeklyLegalGuides';
import { useNyayaHistoryValue } from '../hooks/useNyayaHistoryValue';

interface WeeklyGuidesViewProps {
  lang: Lang;
  onOpenAction: (target: GuideActionTarget) => void;
  onOpenStatutory?: (entryId: string) => void;
  onOpenKarnatakaCourts?: () => void;
}

const CATEGORIES: Array<[GuideCategory | 'ALL', string, string]> = [
  ['ALL', `ಎಲ್ಲಾ ಮಾರ್ಗದರ್ಶಿಗಳು (${WEEKLY_LEGAL_GUIDES.length})`, `All Guides (${WEEKLY_LEGAL_GUIDES.length})`],
  ['CRIMINAL_POLICE', 'ಪೊಲೀಸ್ & BNS', 'Police & BNS'],
  ['CYBER_DIGITAL', 'ಸೈಬರ್ & ಡಿಜಿಟಲ್ ಸಾಕ್ಷ್ಯ', 'Cyber & Digital'],
  ['CONSUMER_RTI', 'ಗ್ರಾಹಕ & RTI', 'Consumer & RTI'],
  ['PROPERTY_MONEY', 'ಆಸ್ತಿ, ಬಾಡಿಗೆ & ಚೆಕ್', 'Property, Rent & Cheque'],
  ['FAMILY_SENIOR_LABOUR', 'ಮಹಿಳೆ, ಹಿರಿಯರು & ಕಾರ್ಮಿಕ', 'Women, Seniors & Labour'],
  ['LEGAL_AID', 'ಉಚಿತ ಕಾನೂನು ನೆರವು', 'Free Legal Aid']
];
const GUIDE_SECTION_IDS = ['guides', 'triage', 'grievance', 'post-demise'] as const;
const GUIDE_DETAIL_IDS = WEEKLY_LEGAL_GUIDES.map((guide) => guide.id);

export function WeeklyGuidesView({
  lang,
  onOpenAction,
  onOpenStatutory,
  onOpenKarnatakaCourts
}: WeeklyGuidesViewProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<GuideCategory | 'ALL'>('ALL');
  const [selectedGuideId, setSelectedGuideId, backToGuides] = useNyayaHistoryValue(
    'guideDetail',
    GUIDE_DETAIL_IDS
  );
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [viewTab, setViewTab, backToGuidance] = useNyayaHistoryValue(
    'guideSection',
    GUIDE_SECTION_IDS
  );
  const selectedGuide = WEEKLY_LEGAL_GUIDES.find((guide) => guide.id === selectedGuideId) ?? null;

  const openGuide = (guide: WeeklyLegalGuide) => {
    setCopiedSummary(false);
    setSelectedGuideId(guide.id);
  };

  const closeGuide = () => {
    setCopiedSummary(false);
    backToGuides();
  };

  const handleCopySummary = async (guide: WeeklyLegalGuide) => {
    const steps = (lang === 'kn' ? guide.stepsKn : guide.stepsEn)
      .map((s, i) => `${i + 1}. ${s}`)
      .join('\n');
    const summaryText =
      lang === 'kn'
        ? `${BRAND.knName} — ${guide.titleKn}\n(${guide.lawBasis})\n\n${steps}\n\nಅಧಿಕೃತ ಮೂಲ: ${guide.officialUrl}\nಸೂಚನೆ: ಇದು ಸಾರ್ವಜನಿಕ ಕಾನೂನು ಅರಿವು ಮಾಹಿತಿ; ವಕೀಲರ ಸಲಹೆಗೆ ಪರ್ಯಾಯವಲ್ಲ.`
        : `${BRAND.enName} — ${guide.titleEn}\n(${guide.lawBasis})\n\n${steps}\n\nOfficial Source: ${guide.officialUrl}\nNote: Public legal awareness information — not legal advice.`;
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2200);
    } catch {
      setCopiedSummary(false);
    }
  };

  const categoryPool =
    category === 'ALL'
      ? WEEKLY_LEGAL_GUIDES
      : WEEKLY_LEGAL_GUIDES.filter((g) => g.category === category);
  const filtered = rankSmartMatches(categoryPool, query, (g) => ({
    primary: `${g.titleKn} ${g.titleEn} ${g.lawBasis}`,
    secondary: [
      g.summaryKn,
      g.summaryEn,
      g.applicabilityKn,
      g.applicabilityEn,
      ...g.stepsKn,
      ...g.stepsEn
    ].join(' ')
  }));

  if (selectedGuide) {
    const steps = lang === 'kn' ? selectedGuide.stepsKn : selectedGuide.stepsEn;
    return (
      <>
      <FullScreenSpokeView
        title={lang === 'kn' ? 'ವಾರದ ಕಾನೂನು ಮಾರ್ಗದರ್ಶಿ' : 'Weekly Legal Guide'}
        backLabel={lang === 'kn' ? 'ಮಾರ್ಗದರ್ಶಿಗಳಿಗೆ ಹಿಂತಿರುಗಿ' : 'Back to Guides'}
        onBack={closeGuide}
        className="no-print"
      >
        <article className="no-print surface-panel p-6 sm:p-8 space-y-6 page-unfold">
          <div className="flex flex-wrap items-center justify-end gap-3 border-b border-gold-500/20 pb-4">
            <div className="flex flex-wrap items-center gap-2 text-[11px]">
              <ReadAloudButton
                lang={lang}
                text={formatNarrationScript(lang, {
                  title: lang === 'kn' ? selectedGuide.titleKn : selectedGuide.titleEn,
                  leadText: lang === 'kn' ? selectedGuide.summaryKn : selectedGuide.summaryEn,
                  steps
                })}
              />
              <button
                type="button"
                onClick={() => handleCopySummary(selectedGuide)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-navy-800 hover:bg-navy-700 border border-gold-500/30 text-gold-200 font-semibold transition"
              >
                {copiedSummary ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                {copiedSummary
                  ? lang === 'kn'
                    ? 'ಸಾರಾಂಶ ಕಾಪಿ ಆಯಿತು'
                    : 'Copied Summary'
                  : lang === 'kn'
                    ? 'ಸಾರಾಂಶ ಕಾಪಿ ಮಾಡಿ'
                    : 'Copy Summary'}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-900/70 hover:bg-emerald-800/70 border border-emerald-500/45 text-emerald-100 font-semibold transition"
              >
                <Printer className="w-3.5 h-3.5" />
                {lang === 'kn' ? 'PDF / ಪ್ರಿಂಟ್' : 'Print / PDF'}
              </button>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-[11px]">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gold-500/15 border border-gold-500/30 text-gold-300 font-semibold">
                <Calendar className="w-3 h-3" />
                {lang === 'kn' ? selectedGuide.weekLabelKn : selectedGuide.weekLabelEn}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-navy-950/80 border border-gold-500/20 text-slateMuted">
                {lang === 'kn' ? 'ಪರಿಶೀಲನೆ:' : 'Verified:'} {selectedGuide.lastVerifiedDate}
              </span>
            </div>

            <h2 className="text-lg sm:text-2xl font-bold text-gold-300 leading-snug">
              {lang === 'kn' ? selectedGuide.titleKn : selectedGuide.titleEn}
            </h2>
            <p className="text-xs sm:text-sm text-ivory/90 leading-relaxed">
              {lang === 'kn' ? selectedGuide.summaryKn : selectedGuide.summaryEn}
            </p>
          </div>

          {/* Statutory Basis + Official Source + Applicability */}
          <div className="grid md:grid-cols-2 gap-3.5 text-xs">
            <div className="surface-card p-4 space-y-1.5">
              <div className="font-bold text-gold-300 flex items-center gap-1.5">
                <Scale className="w-4 h-4 shrink-0" />
                {lang === 'kn' ? 'ಕಾನೂನು ಆಧಾರ & ಅಧಿಕೃತ ಮೂಲ' : 'Statutory Basis & Official Source'}
              </div>
              <p className="text-ivory/90 leading-relaxed">{selectedGuide.lawBasis}</p>
              <div className="flex flex-wrap items-center gap-3 pt-1.5">
                {onOpenStatutory && (
                  <button
                    type="button"
                    onClick={() => onOpenStatutory(selectedGuide.action.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-gold-500/15 hover:bg-gold-500/25 border border-gold-400/50 text-gold-200 font-bold transition"
                  >
                    <BookOpenCheck className="w-3.5 h-3.5" />
                    {lang === 'kn' ? 'ಮೂಲ ಕಲಂ & ಶೆಡ್ಯೂಲ್ ಓದಿ' : 'Read Bare Act & Schedule'}
                  </button>
                )}
                <a
                  href={selectedGuide.officialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-gold-300 hover:underline font-semibold"
                >
                  {selectedGuide.officialSourceName} <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="surface-card p-4 space-y-1.5">
              <div className="font-bold text-gold-300 flex items-center gap-1.5">
                <Info className="w-4 h-4 shrink-0" />
                {lang === 'kn' ? 'ಅನ್ವಯಿಕತೆ & ವ್ಯಾಪ್ತಿ' : 'Current Applicability & Scope'}
              </div>
              <p className="text-ivory/90 leading-relaxed">
                {lang === 'kn' ? selectedGuide.applicabilityKn : selectedGuide.applicabilityEn}
              </p>
            </div>
          </div>

          {/* Step-by-step Guidance */}
          <div className="space-y-3">
            <h3 className="text-sm sm:text-base font-bold text-gold-300">
              {lang === 'kn' ? 'ಹಂತ-ಹಂತದ ನಾಗರಿಕ ಮಾರ್ಗದರ್ಶನ' : 'Step-by-Step Citizen Guidance'}
            </h3>
            <ol className="space-y-2.5">
              {steps.map((step, idx) => (
                <li
                  key={step}
                  className="surface-card p-4 flex items-start gap-3 text-xs sm:text-sm text-ivory/90 leading-relaxed"
                >
                  <span className="w-6 h-6 rounded-full bg-gold-500/20 border border-gold-400/40 text-gold-300 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Lawful Alternatives + Legal Caution */}
          <div className="grid md:grid-cols-2 gap-3.5">
            <div className="rounded-xl bg-emerald-950/40 border border-emerald-500/35 p-4 text-xs sm:text-sm text-emerald-100 flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
              <p className="leading-relaxed">
                <strong>{lang === 'kn' ? 'ಪರ್ಯಾಯ ಕಾನೂನುಬದ್ಧ ಮಾರ್ಗಗಳು: ' : 'Lawful Alternatives: '}</strong>
                {lang === 'kn' ? selectedGuide.alternativesKn : selectedGuide.alternativesEn}
              </p>
            </div>

            <div className="rounded-xl bg-amber-950/40 border border-amber-500/45 p-4 text-xs sm:text-sm text-amber-100 flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
              <p className="leading-relaxed">
                <strong>{lang === 'kn' ? 'ಕಾನೂನು ಗಡಿ & ಎಚ್ಚರಿಕೆ: ' : 'Legal Caution: '}</strong>
                {lang === 'kn' ? selectedGuide.cautionKn : selectedGuide.cautionEn}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-gold-500/15">
            <button
              type="button"
              onClick={() => onOpenAction(selectedGuide.action)}
              className="btn-gold-luxury inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm"
            >
              <CheckCircle2 className="w-4 h-4" />
              {lang === 'kn' ? selectedGuide.actionLabelKn : selectedGuide.actionLabelEn}
              <ArrowRight className="w-4 h-4" />
            </button>
            <span className="text-[11px] text-slateMuted">
              {lang === 'kn'
                ? 'ಇದು ಸಾರ್ವಜನಿಕ ಕಾನೂನು ಅರಿವು ಮಾಹಿತಿ — ವಕೀಲರ ಸಲಹೆಗೆ ಪರ್ಯಾಯವಲ್ಲ.'
                : 'Public legal awareness guide — not a substitute for formal legal counsel.'}
            </span>
          </div>
        </article>
      </FullScreenSpokeView>

        {/* Crisp Print-Only PDF Sheet */}
        <div className="hidden print:block p-6 text-black bg-white space-y-4 text-xs leading-relaxed">
          <div className="flex items-center justify-between border-b-2 border-black pb-3">
            <div className="flex items-center gap-3">
              <img src={BRAND_ASSETS.officialSeal} alt="Seal" className="w-12 h-12 rounded-full" />
              <div>
                <h1 className="text-base font-bold">{BRAND.knName} — {BRAND.enName}</h1>
                <p className="text-[11px]">
                  {lang === 'kn'
                    ? 'ಹಕ್ಕುಗಳನ್ನು ತಿಳಿಯಿರಿ • ನ್ಯಾಯ ಪಡೆಯಿರಿ • ನೆಮ್ಮದಿಯಿಂದ ಜೀವಿಸಿರಿ'
                    : 'Know Your Rights • Seek Justice • Live Peacefully'}
                </p>
              </div>
            </div>
            <div className="text-right text-[10px]">
              <div>{lang === 'kn' ? selectedGuide.weekLabelKn : selectedGuide.weekLabelEn}</div>
              <div>Verified: {selectedGuide.lastVerifiedDate}</div>
            </div>
          </div>

          <h2 className="text-lg font-bold">
            {lang === 'kn' ? selectedGuide.titleKn : selectedGuide.titleEn}
          </h2>
          <p>{lang === 'kn' ? selectedGuide.summaryKn : selectedGuide.summaryEn}</p>

          <div className="border border-gray-400 p-3 space-y-1 text-[11px]">
            <div><strong>Law Basis:</strong> {selectedGuide.lawBasis}</div>
            <div><strong>Applicability:</strong> {lang === 'kn' ? selectedGuide.applicabilityKn : selectedGuide.applicabilityEn}</div>
            <div><strong>Official Source:</strong> {selectedGuide.officialSourceName} ({selectedGuide.officialUrl})</div>
          </div>

          <div className="space-y-2">
            <h3 className="font-bold text-sm">
              {lang === 'kn' ? 'ಹಂತ-ಹಂತದ ಮಾರ್ಗದರ್ಶನ' : 'Step-by-Step Guidance'}
            </h3>
            <ol className="list-decimal pl-5 space-y-1.5">
              {steps.map((step) => (
                <li key={`print-${step}`}>{step}</li>
              ))}
            </ol>
          </div>

          <div className="border border-gray-400 p-2.5 text-[11px]">
            <strong>{lang === 'kn' ? 'ಪರ್ಯಾಯ ಮಾರ್ಗಗಳು: ' : 'Alternatives: '}</strong>
            {lang === 'kn' ? selectedGuide.alternativesKn : selectedGuide.alternativesEn}
          </div>
          <div className="border border-gray-500 p-2.5 text-[11px]">
            <strong>{lang === 'kn' ? 'ಎಚ್ಚರಿಕೆ: ' : 'Caution: '}</strong>
            {lang === 'kn' ? selectedGuide.cautionKn : selectedGuide.cautionEn}
          </div>

          <p className="text-[10px] border-t border-gray-400 pt-2 text-gray-700">
            Generated locally via {BRAND.knName} ({BRAND.enName}) • Public Legal Awareness Guide — Not Legal Advice.
          </p>
        </div>
      </>
    );
  }

  return (
    <div className="space-y-6">
      {viewTab === null && (
      <section className="surface-panel p-4 sm:p-5 space-y-4">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-gold-300">
            {lang === 'kn' ? 'ವಾರದ ಕಾನೂನು ಮಾರ್ಗದರ್ಶಿಗಳು & ನಾಗರಿಕ ನೆರವು' : 'Weekly Legal Guidance & Citizen Support'}
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-slateMuted leading-relaxed">
            {lang === 'kn'
              ? 'ಅಧಿಕೃತ ಕಾಯ್ದೆ ಆಧಾರಿತ ಮಾರ್ಗದರ್ಶನ ಅಥವಾ ಸಂಬಂಧಿತ ಸಹಾಯ ವಿಭಾಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ.'
              : 'Choose a statutory guide or the citizen-support section you need.'}
          </p>
          {onOpenKarnatakaCourts && (
            <button
              type="button"
              onClick={onOpenKarnatakaCourts}
              className="mt-3 inline-flex w-full sm:w-auto max-w-full items-center justify-center gap-2 rounded-xl border border-gold-500/35 bg-gold-500/10 px-4 py-2.5 text-xs font-bold text-gold-200 hover:border-gold-400/60 hover:bg-gold-500/20 break-words"
            >
              <Scale className="w-4 h-4 shrink-0" />
              {lang === 'kn' ? 'ಕರ್ನಾಟಕ ನ್ಯಾಯಾಲಯಗಳು & ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗಳು' : 'Karnataka Courts & Official Portals'}
            </button>
          )}
        </div>
      <div className="no-print hub-spoke-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        <button
          type="button"
          onClick={() => {
            setViewTab('guides');
          }}
          className={`hub-spoke-card min-h-[104px] p-4 text-left text-xs sm:text-sm font-bold border transition ${
            viewTab === 'guides'
              ? 'bg-gold-500 text-navy-950 border-gold-300 shadow-md shadow-gold-500/20'
              : 'bg-navy-900 text-ivory/85 border-gold-500/25 hover:border-gold-400/50'
          }`}
        >
          {lang === 'kn'
            ? `ವಾರದ ಕಾನೂನು ಮಾರ್ಗದರ್ಶಿಗಳು (${WEEKLY_LEGAL_GUIDES.length})`
            : `Weekly Legal Guides (${WEEKLY_LEGAL_GUIDES.length})`}
        </button>
        <button
          type="button"
          onClick={() => {
            setViewTab('triage');
          }}
          className={`hub-spoke-card min-h-[104px] p-4 text-left text-xs sm:text-sm font-bold border transition ${
            viewTab === 'triage'
              ? 'bg-gold-500 text-navy-950 border-gold-300 shadow-md shadow-gold-500/20'
              : 'bg-navy-900 text-ivory/85 border-gold-500/25 hover:border-gold-400/50'
          }`}
        >
          {lang === 'kn'
            ? 'ಯಾವ ವೇದಿಕೆ / ವಕೀಲರ ಅಗತ್ಯ? (Forum Triage & ದಾಖಲೆ ಪಟ್ಟಿ)'
            : 'Which Legal Forum? (Triage & Document Checklist)'}
        </button>
        <button
          type="button"
          onClick={() => {
            setViewTab('grievance');
          }}
          className={`hub-spoke-card min-h-[104px] p-4 text-left text-xs sm:text-sm font-bold border transition ${
            viewTab === 'grievance'
              ? 'bg-gold-500 text-navy-950 border-gold-300 shadow-md shadow-gold-500/20'
              : 'bg-navy-900 text-ivory/85 border-gold-500/25 hover:border-gold-400/50'
          }`}
        >
          {lang === 'kn'
            ? 'ಕರ್ನಾಟಕ ಸರ್ಕಾರಿ ದೂರು ರೂಟರ್ (ಸಕಾಲ • RERA • ಲೋಕಾಯುಕ್ತ)'
            : 'Karnataka Grievance Router (Sakala • RERA • Lokayukta)'}
        </button>
        <button
          type="button"
          onClick={() => {
            setViewTab('post-demise');
          }}
          className={`hub-spoke-card min-h-[104px] p-4 text-left text-xs sm:text-sm font-bold border transition ${
            viewTab === 'post-demise'
              ? 'bg-gold-500 text-navy-950 border-gold-300 shadow-md shadow-gold-500/20'
              : 'bg-navy-900 text-ivory/85 border-gold-500/25 hover:border-gold-400/50'
          }`}
        >
          {lang === 'kn'
            ? 'ಮರಣಾನಂತರದ ಕುಟುಂಬ ದಾಖಲೆ ಕಿಟ್ (14 ಹಂತ)'
            : 'Post-Demise Family Records Kit (14 Steps)'}
        </button>
      </div>
      </section>
      )}

      {viewTab === 'grievance' && (
        <KarnatakaGrievanceRouterPanel
          lang={lang}
          onBackToHub={backToGuidance}
        />
      )}

      {viewTab !== null && viewTab !== 'grievance' && (
      <FullScreenSpokeView
        title={
          viewTab === 'triage'
            ? lang === 'kn' ? 'ಫೋರಂ ಟ್ರಯಾಜ್' : 'Forum Triage'
            : viewTab === 'post-demise'
              ? lang === 'kn' ? 'ಕುಟುಂಬ ದಾಖಲೆ ಕಿಟ್' : 'Family Records Kit'
              : lang === 'kn' ? 'ವಾರದ ಕಾನೂನು ಮಾರ್ಗದರ್ಶಿಗಳು' : 'Weekly Legal Guides'
        }
        backLabel={lang === 'kn' ? 'ಕಾನೂನು ಮಾರ್ಗದರ್ಶನಕ್ಕೆ' : 'Back to Legal Guidance'}
        onBack={backToGuidance}
      >
      {viewTab === 'triage' ? (
        <ForumTriageCard lang={lang} onOpenAction={onOpenAction} />
      ) : viewTab === 'post-demise' ? (
        <PostDemiseFamilyKitPanel lang={lang} />
      ) : (
        <>
      <section className="surface-panel p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div className="w-full flex-1 min-w-0 flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-gold-500/15 border border-gold-500/35 flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5 text-gold-300" />
            </div>
            <div className="w-full flex-1 min-w-0">
              <h2 className="text-lg sm:text-xl font-bold text-gold-300 leading-snug">
                {lang === 'kn'
                  ? 'ವಾರದ ಕನ್ನಡ ಕಾನೂನು ಮಾರ್ಗದರ್ಶಿಗಳು'
                  : 'Weekly Citizen Legal Guides'}
              </h2>
              <p className="text-xs text-slateMuted mt-0.5">
                {lang === 'kn'
                  ? 'ದಿನನಿತ್ಯದ ಕಾನೂನು ಸಮಸ್ಯೆಗಳಿಗೆ ಸರಳ ಕನ್ನಡ ವಿವರಣೆ, ಅಧಿಕೃತ ಕಾಯ್ದೆ ಆಧಾರ ಮತ್ತು ನೇರ ಮುಂದಿನ ಕ್ರಮ'
                  : 'Plain-language bilingual guides with statutory citations, official sources & direct tool links'}
              </p>
            </div>
          </div>
          <span className="self-start shrink-0 text-[11px] px-2.5 py-1 rounded-full bg-gold-500/15 border border-gold-500/30 text-gold-200 font-semibold">
            {filtered.length} {lang === 'kn' ? 'ಮಾರ್ಗದರ್ಶಿಗಳು' : 'Guides'}
          </span>
        </div>

        <div className="flex items-center gap-2 min-w-0">
          <div className="relative flex-1 min-w-0">
            <Search className="w-4 h-4 text-gold-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === 'kn'
                  ? 'ವಿಷಯ ಹುಡುಕಿ ಅಥವಾ ಮಾತನಾಡಿ (ಉದಾ: ನಕಲಿ ಪೊಲೀಸ್ ವಂಚನೆ, ಮನೆ ಬಾಡಿಗೆ ಡೆಪಾಸಿಟ್, ಪೌತಿ ಖಾತಾ)...'
                  : 'Search or speak topic (e.g., Digital Arrest, Rent Deposit, Pauthi Khata, FIR, RTI)...'
              }
              className="surface-input pl-10 pr-10"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={lang === 'kn' ? 'ಹುಡುಕಾಟ ಅಳಿಸಿ' : 'Clear search'}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-navy-800 hover:bg-navy-700 text-slateMuted hover:text-ivory flex items-center justify-center transition"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          <VoiceMicButton lang={lang} onTranscript={(spoken) => setQuery(spoken)} />
        </div>

        <div className="flex md:flex-wrap gap-2 overflow-x-auto md:overflow-visible no-scrollbar pb-1 md:pb-0 -mx-1 px-1 md:mx-0 md:px-0">
          {CATEGORIES.map(([catId, kn, en]) => {
            const active = category === catId;
            return (
              <button
                key={catId}
                type="button"
                onClick={() => setCategory(catId)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-gold-500 text-navy-950 border-gold-300 shadow-md shadow-gold-500/20'
                    : 'bg-navy-950/80 text-ivory/85 border-gold-500/20 hover:border-gold-400/50 hover:bg-navy-800'
                }`}
              >
                {lang === 'kn' ? kn : en}
              </button>
            );
          })}
        </div>
      </section>

      {filtered.length === 0 ? (
        <div className="surface-panel p-8 text-center space-y-3">
          <p className="text-sm font-semibold text-ivory">
            {lang === 'kn'
              ? 'ನಿಮ್ಮ ಹುಡುಕಾಟಕ್ಕೆ ಹೊಂದುವ ಮಾರ್ಗದರ್ಶಿ ಕಂಡುಬರಲಿಲ್ಲ.'
              : 'No matching legal guides found.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('ALL');
            }}
            className="px-4 py-2 rounded-xl bg-gold-500/20 border border-gold-400/40 text-xs font-semibold text-gold-200"
          >
            {lang === 'kn' ? 'ಎಲ್ಲಾ ಮಾರ್ಗದರ್ಶಿಗಳನ್ನು ತೋರಿಸಿ' : 'Show All Guides'}
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {filtered.map((guide) => (
            <button
              key={guide.id}
              type="button"
              onClick={() => openGuide(guide)}
              className="group petal-card p-5 text-left flex flex-col justify-between gap-4 h-full"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="text-gold-400 font-semibold">
                    {lang === 'kn' ? guide.weekLabelKn : guide.weekLabelEn}
                  </span>
                  <span className="text-slateMuted">{guide.lastVerifiedDate}</span>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-ivory leading-snug group-hover:text-gold-300 transition">
                  {lang === 'kn' ? guide.titleKn : guide.titleEn}
                </h3>
                <p className="text-xs text-slateMuted leading-relaxed">
                  {lang === 'kn' ? guide.summaryKn : guide.summaryEn}
                </p>
                <p className="text-[11px] text-gold-200/80 font-medium">{guide.lawBasis}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-300 group-hover:translate-x-1 transition duration-300">
                {lang === 'kn' ? 'ಪೂರ್ಣ ಮಾರ್ಗದರ್ಶಿ ಓದಿ' : 'Read Full Guide'}
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          ))}
        </div>
      )}
      </>
      )}
      </FullScreenSpokeView>
      )}
    </div>
  );
}