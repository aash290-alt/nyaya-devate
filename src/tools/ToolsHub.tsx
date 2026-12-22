import { Wrench, ShieldCheck, Calculator } from 'lucide-react';
import { PHASE1_MODULES, type Lang } from '../i18n/config';
import { BnsComparatorTool } from './BnsComparatorTool';
import { LimitationTool } from './LimitationTool';
import { CyberFraudTool } from './CyberFraudTool';
import { DigitalEvidenceTool } from './DigitalEvidenceTool';
import { LegalAidTool } from './LegalAidTool';
import { CalculatorsHubView } from '../components/CalculatorsHubView';

export type ToolId =
  | 'bns-converter'
  | 'limitation'
  | 'cyber-fraud'
  | 'digital-evidence'
  | 'legal-aid'
  | 'calculators';

interface ToolsHubProps {
  lang: Lang;
  activeTool: ToolId;
  onSelectTool: (id: ToolId) => void;
}

export function ToolsHub({ lang, activeTool, onSelectTool }: ToolsHubProps) {
  const allTabs: Array<{ id: ToolId; kn: string; en: string; isCalc?: boolean }> = [
    ...PHASE1_MODULES.tools.map((t) => ({ id: t.id as ToolId, kn: t.kn, en: t.en })),
    {
      id: 'calculators',
      kn: '7 ಪ್ರಾಯೋಗಿಕ ಕ್ಯಾಲ್ಕುಲೇಟರ್‌ಗಳು',
      en: '7 Practical Legal Calculators',
      isCalc: true
    }
  ];

  return (
    <div className="space-y-6">
      <div className="surface-panel p-4 sm:p-5 space-y-3.5 overflow-hidden min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 text-gold-300 font-bold text-[15px] sm:text-lg min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gold-500/15 border border-gold-500/35 flex items-center justify-center shrink-0">
              <Wrench className="w-4 h-4 text-gold-400" />
            </div>
            <h2 className="leading-snug break-words">
              {lang === 'kn'
                ? '6 ಉಚಿತ ಕಾನೂನು ಸಾಧನಗಳು & ಕ್ಯಾಲ್ಕುಲೇಟರ್‌ಗಳು'
                : '6 Free Evergreen Legal Tools & Calculators'}
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 font-semibold shrink-0">
            <ShieldCheck className="w-3.5 h-3.5" />
            {lang === 'kn' ? '100% ಬ್ರೌಸರ್-ಲೋಕಲ್' : '100% Browser-Local'}
          </span>
        </div>

        <div className="lg:hidden flex items-center justify-between text-[11.5px] text-slateMuted px-0.5">
          <span>{lang === 'kn' ? '6 ಕಾನೂನು ಸಾಧನಗಳು' : '6 legal utilities'}</span>
          <span className="text-gold-300/90 font-semibold">
            {lang === 'kn' ? 'ಬಲಕ್ಕೆ ಸ್ವೈಪ್ ಮಾಡಿ →' : 'Swipe right →'}
          </span>
        </div>

        {/* 6 Balanced Tabs on Desktop, Horizontal Snap-Rail on Mobile/Tablet */}
        <div className="relative min-w-0">
          <div className="snap-rail lg:grid lg:grid-cols-6 lg:overflow-visible gap-2.5 no-scrollbar pb-1 lg:pb-0 pr-8 lg:pr-0 w-full min-w-0">
            {allTabs.map((t, idx) => {
              const active = activeTool === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSelectTool(t.id)}
                  className={`snap-rail-item lg:flex-shrink min-w-[196px] lg:min-w-0 min-h-[56px] h-full flex flex-col justify-between gap-2 p-3 rounded-xl text-left border tactile-press ${
                    active
                      ? 'bg-gold-500 text-navy-950 border-gold-300 shadow-lg shadow-gold-500/20'
                      : 'bg-navy-950/85 text-ivory/90 border-gold-500/20 hover:border-gold-400/50 hover:bg-navy-800/90'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`inline-flex items-center justify-center w-6 h-6 rounded-lg text-[11px] font-bold ${
                        active
                          ? 'bg-navy-950/20 text-navy-950'
                          : 'bg-gold-500/15 text-gold-300 border border-gold-500/25'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    {t.isCalc && (
                      <Calculator
                        className={`w-3.5 h-3.5 ${active ? 'text-navy-950' : 'text-gold-400'}`}
                      />
                    )}
                  </div>
                  <span className="text-[13px] lg:text-xs font-semibold leading-snug break-words">
                    {lang === 'kn' ? t.kn : t.en}
                  </span>
                </button>
              );
            })}
          </div>
          <div
            aria-hidden="true"
            className="lg:hidden pointer-events-none absolute right-0 top-0 bottom-1 w-9 bg-gradient-to-l from-navy-900 to-transparent"
          />
        </div>
      </div>

      {activeTool === 'bns-converter' && <BnsComparatorTool lang={lang} />}
      {activeTool === 'limitation' && <LimitationTool lang={lang} />}
      {activeTool === 'cyber-fraud' && <CyberFraudTool lang={lang} />}
      {activeTool === 'digital-evidence' && <DigitalEvidenceTool lang={lang} />}
      {activeTool === 'legal-aid' && <LegalAidTool lang={lang} />}
      {activeTool === 'calculators' && <CalculatorsHubView lang={lang} />}
    </div>
  );
}