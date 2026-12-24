import type { ReactNode } from 'react';
import { useState } from 'react';
import { Layers, CalendarClock, Landmark, Home, MessageSquareText, ShieldCheck, FileCheck2, ClipboardList, ScanSearch, FileWarning, BookMarked } from 'lucide-react';
import type { Lang } from '../i18n/config';
import { Ni138TrackerTool } from './Ni138TrackerTool';
import { KaPropertyDecoderTool } from './KaPropertyDecoderTool';
import { BlrRentalGuideTool } from './BlrRentalGuideTool';
import { WaExhibitFormatterTool } from './WaExhibitFormatterTool';
import { DraftQualityGraderTool } from './DraftQualityGraderTool';
import { ClientIntakeTool } from './ClientIntakeTool';
import { NoticeXrayTool } from './NoticeXrayTool';
import { ContractRedFlagTool } from './ContractRedFlagTool';
import { CitationExplainerTool } from './CitationExplainerTool';
import { useLastVisitedHubItem } from '../hooks/useLastVisitedHubItem';

export type Phase2ModuleId = 'ni138' | 'ka-property' | 'blr-rental' | 'wa-exhibit' | 'draft-grader' | 'client-intake' | 'notice-xray' | 'contract-redflag' | 'citation-ai';

interface Phase2HubProps {
  lang: Lang;
  activeModule?: Phase2ModuleId;
  moduleOpen: boolean;
  onSelectModule?: (id: Phase2ModuleId) => void;
  onBackToHub: () => void;
  children?: ReactNode;
}

const CITIZEN_KIT_MODULES = [
  {
    id: 'ni138' as const,
    icon: CalendarClock,
    kn: 'Sec. 138 ಚೆಕ್ ಬೌನ್ಸ್ ಟ್ರ್ಯಾಕರ್',
    en: 'Sec. 138 Cheque Bounce Tracker'
  },
  {
    id: 'ka-property' as const,
    icon: Landmark,
    kn: 'ಕರ್ನಾಟಕ RTC / EC / e-Khata ಡಿಕೋಡರ್',
    en: 'Karnataka RTC / EC / e-Khata Decoder'
  },
  {
    id: 'blr-rental' as const,
    icon: Home,
    kn: 'ಬೆಂಗಳೂರು ಬಾಡಿಗೆ Red-Flag ಮಾರ್ಗದರ್ಶಿ',
    en: 'Bengaluru Rental Red-Flag Guide'
  },
  {
    id: 'wa-exhibit' as const,
    icon: MessageSquareText,
    kn: 'WhatsApp ಸಾಕ್ಷ್ಯ ಫಾರ್ಮ್ಯಾಟರ್ (BSA 63)',
    en: 'WhatsApp Exhibit Formatter (BSA 63)'
  },
  {
    id: 'draft-grader' as const,
    icon: FileCheck2,
    kn: 'ದಾಖಲೆ ಗುಣಮಟ್ಟದ ಸ್ಕೋರರ್',
    en: 'Draft Quality Grader'
  },
  {
    id: 'client-intake' as const,
    icon: ClipboardList,
    kn: 'ವಕೀಲರ ಕ್ಲೈಂಟ್ ಇಂಟೇಕ್ ಫಾರ್ಮ್',
    en: 'Client Intake Form'
  },
  {
    id: 'notice-xray' as const,
    icon: ScanSearch,
    kn: 'ಲೀಗಲ್ ನೋಟಿಸ್ X-Ray (ಸ್ಕ್ಯಾಮ್ & ಗಡುವು)',
    en: 'Legal Notice X-Ray (Scam & Deadlines)'
  },
  {
    id: 'contract-redflag' as const,
    icon: FileWarning,
    kn: 'ಕರಾರು Red-Flag ಸ್ಕ್ಯಾನರ್ (ಒಪ್ಪಂದ ತಪಾಸಣೆ)',
    en: 'Contract Red-Flag Scanner (Rental / Job / Property)'
  },
  {
    id: 'citation-ai' as const,
    icon: BookMarked,
    kn: 'Citation-Locked ಕಾನೂನು ವಿವರಕ (BNS/BNSS/BSA)',
    en: 'Citation-Locked Legal Explainer (BNS/BNSS/BSA)'
  }
];
const CITIZEN_KIT_IDS: readonly Phase2ModuleId[] = [
  'ni138',
  'ka-property',
  'blr-rental',
  'wa-exhibit',
  'draft-grader',
  'client-intake',
  'notice-xray',
  'contract-redflag',
  'citation-ai'
];

export function Phase2Hub({ lang, activeModule, moduleOpen, onSelectModule, onBackToHub, children }: Phase2HubProps) {
  const [localActive, setLocalActive] = useState<Phase2ModuleId>('ni138');
  const [lastVisited, rememberVisited] = useLastVisitedHubItem('nyaya-last-kits', CITIZEN_KIT_IDS);
  const active = activeModule ?? localActive;
  const setActive = (id: Phase2ModuleId) => {
    rememberVisited(id);
    setLocalActive(id);
    onSelectModule?.(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="phase2-shell min-w-0 max-w-full overflow-x-clip space-y-6">
      {!moduleOpen ? (
      <section className="surface-panel p-4 sm:p-5 space-y-3.5 overflow-hidden min-w-0">
        <div className="phase2-shell min-w-0 max-w-full overflow-x-clip flex flex min-w-0 flex-wrap-wrap items-center justify-between gap-2">
          <div className="phase2-shell min-w-0 max-w-full overflow-x-clip flex items-center gap-2.5 text-gold-300 font-bold text-[15px] sm:text-lg min-w-0">
            <div className="phase2-shell min-w-0 max-w-full overflow-x-clip w-9 h-9 rounded-xl bg-gold-500/15 border border-gold-500/35 flex min-w-0 flex-wrap items-center justify-center shrink-0">
              <Layers className="w-4 h-4 text-gold-400" />
            </div>
            <h2 className="leading-snug break-words">
              {lang === 'kn'
                ? 'ಸುಧಾರಿತ ನಾಗರಿಕ ಕಿಟ್‌ಗಳು & ಮಾರ್ಗದರ್ಶಿಗಳು'
                : 'Citizen Legal Kits & Guides'}
            </h2>
          </div>
          <span className="inline-flex min-w-0 flex-wrap items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 font-semibold shrink-0">
            <ShieldCheck className="w-3.5 h-3.5" />
            {lang === 'kn' ? '100% ಬ್ರೌಸರ್-ಲೋಕಲ್' : '100% Browser-Local'}
          </span>
        </div>

        <div className="phase2-shell min-w-0 max-w-full overflow-x-clip lg:hidden flex min-w-0 flex-wrap items-center justify-between text-[11.5px] text-slateMuted px-0.5">
          <span>{lang === 'kn' ? '9 ಪ್ರಾಯೋಗಿಕ ಕಿಟ್‌ಗಳು' : '9 practical action kits'}</span>
          <span className="text-gold-300/90 font-semibold">
            {lang === 'kn' ? 'ಕಿಟ್ ಆಯ್ಕೆಮಾಡಿ' : 'Choose a kit'}
          </span>
        </div>

        <div className="phase2-shell min-w-0 max-w-full overflow-x-clip relative min-w-0">
          <div className="phase2-shell min-w-0 max-w-full overflow-x-clip snap-rail lg:grid lg:grid-cols-3 lg:overflow-visible gap-2.5 no-scrollbar pb-1 lg:pb-0 pr-8 lg:pr-0 w-full min-w-0 hub-spoke-grid">
            {CITIZEN_KIT_MODULES.map((m, idx) => {
              const Icon = m.icon;
              const isSelected = moduleOpen && active === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActive(m.id)}
                  className={`hub-spoke-card snap-rail-item lg:flex-shrink min-w-0 lg:min-w-0 min-h-[56px] h-full flex flex-col justify-between gap-2 p-3 rounded-xl text-left border tactile-press ${
                    isSelected
                      ? 'bg-gold-500 text-navy-950 border-gold-300 shadow-lg shadow-gold-500/20'
                      : 'bg-navy-950/85 text-ivory/90 border-gold-500/20 hover:border-gold-400/50 hover:bg-navy-800/90'
                  }`}
                >
                  <div className="phase2-shell min-w-0 max-w-full overflow-x-clip flex min-w-0 flex-wrap items-center justify-between gap-2 w-full">
                    <span
                      className={`inline-flex items-center gap-1 text-[11px] font-bold ${
                        isSelected ? 'text-navy-950' : 'text-gold-300'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      0{idx + 1}
                    </span>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                        isSelected
                          ? 'bg-navy-950/20 text-navy-950'
                          : 'bg-emerald-500/20 text-emerald-300'
                      }`}
                    >
                      {lang === 'kn' ? 'ಸಕ್ರಿಯ' : 'ACTIVE'}
                    </span>
                  </div>
                  <span className="text-[13px] lg:text-xs font-semibold leading-snug break-words">
                    {lang === 'kn' ? m.kn : m.en}
                  </span>
                  {lastVisited === m.id && (
                    <span className="last-visited-pill">{lang === 'kn' ? 'ಕೊನೆಯದು' : 'Last'}</span>
                  )}
                </button>
              );
            })}
          </div>
          <div
            aria-hidden="true"
            className="phase2-shell min-w-0 max-w-full overflow-x-clip hub-spoke-fade lg:hidden pointer-events-none absolute right-0 top-0 bottom-1 w-9 bg-gradient-to-l from-navy-900 to-transparent"
          />
        </div>
      </section>

      ) : (
      <>
      <button type="button" onClick={onBackToHub} className="hub-spoke-back tactile-press">
        {lang === 'kn' ? '← ಹಿಂದಕ್ಕೆ' : '← Back to Citizen Kits'}
      </button>
      {children}
      {active === 'ni138' && <Ni138TrackerTool lang={lang} />}
      {active === 'ka-property' && <KaPropertyDecoderTool lang={lang} />}
      {active === 'blr-rental' && <BlrRentalGuideTool lang={lang} />}
      {active === 'wa-exhibit' && <WaExhibitFormatterTool lang={lang} />}
      {active === 'draft-grader' && <DraftQualityGraderTool lang={lang} />}
      {active === 'client-intake' && <ClientIntakeTool lang={lang} />}
      {active === 'notice-xray' && <NoticeXrayTool lang={lang} />}
      {active === 'contract-redflag' && <ContractRedFlagTool lang={lang} />}
      {active === 'citation-ai' && <CitationExplainerTool lang={lang} />}
      </>
      )}
    </div>
  );
}