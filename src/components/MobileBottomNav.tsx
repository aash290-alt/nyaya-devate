import { useEffect, useState } from 'react';
import {
  BookOpen,
  FileText,
  GraduationCap,
  Home,
  Layers,
  Lock,
  Menu,
  Scale,
  Wrench,
  X
} from 'lucide-react';
import type { Lang } from '../i18n/config';
import { GLOSSARY_TOTAL_COUNT } from '../data/glossary';

export type NavTab =
  | 'home'
  | 'tools'
  | 'wizards'
  | 'kits'
  | 'guides'
  | 'study'
  | 'glossary'
  | 'vault'
  | 'legal';

interface MobileBottomNavProps {
  lang: Lang;
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
}

export function MobileBottomNav({ lang, activeTab, onSelectTab }: MobileBottomNavProps) {
  const [moreOpen, setMoreOpen] = useState(false);
  const isKn = lang === 'kn';
  const isMoreActive =
    activeTab === 'guides' ||
    activeTab === 'study' ||
    activeTab === 'glossary' ||
    activeTab === 'vault' ||
    activeTab === 'legal';

  useEffect(() => {
    if (!moreOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMoreOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [moreOpen]);

  const handleNav = (tab: NavTab) => {
    setMoreOpen(false);
    onSelectTab(tab);
  };

  return (
    <>
      {moreOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isKn ? 'ಹೆಚ್ಚುವರಿ ವಿಭಾಗಗಳು' : 'More sections'}
          onClick={() => setMoreOpen(false)}
          className="no-print lg:hidden fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end soft-fade"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-h-[85vh] overflow-y-auto rounded-t-3xl bg-navy-900 border-t border-gold-500/40 p-4 sm:p-5 pb-8 safe-bottom-pad space-y-2.5 shadow-2xl page-unfold"
          >
            {/* Grab Handle */}
            <div className="flex justify-center -mt-1 mb-1" aria-hidden="true">
              <span className="w-10 h-1 rounded-full bg-gold-500/40" />
            </div>

            <div className="flex items-center justify-between border-b border-gold-500/20 pb-3">
              <div>
                <span className="text-sm font-bold text-gold-300 block">
                  {isKn ? 'ಹೆಚ್ಚುವರಿ ವಿಭಾಗಗಳು' : 'More Legal Resources'}
                </span>
                <span className="text-[11px] text-slateMuted">
                  {isKn ? 'ಮಾರ್ಗದರ್ಶಿಗಳು, AIBE, ಶಬ್ದಕೋಶ, ವಾಲ್ಟ್ & ನಿಯಮಗಳು' : 'Guides, AIBE Study, Glossary, Vault & Legal'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMoreOpen(false)}
                aria-label={isKn ? 'ಮುಚ್ಚಿ' : 'Close menu'}
                className="touch-target w-11 h-11 rounded-xl bg-navy-800 border border-gold-500/25 text-ivory flex items-center justify-center tactile-press"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleNav('guides')}
              className={`w-full min-h-[56px] flex items-center gap-3 px-4 py-3 rounded-xl border text-left tactile-press ${
                activeTab === 'guides'
                  ? 'bg-gold-500/20 border-gold-400 text-gold-200'
                  : 'bg-navy-800/80 border-gold-500/15 text-ivory'
              }`}
            >
              <BookOpen className="w-5 h-5 text-gold-400 shrink-0" />
              <div className="min-w-0">
                <div className="text-[14px] font-bold leading-snug">
                  {isKn ? '16 ಕಾನೂನು ಮಾರ್ಗದರ್ಶಿಗಳು & ಫೋರಂ ಟ್ರಯೇಜ್' : '16 Citizen Guides & Forum Triage'}
                </div>
                <div className="text-xs text-slateMuted mt-0.5">
                  {isKn
                    ? 'FIR, ಸೈಬರ್, ಗ್ರಾಹಕ, RTI, ಆಸ್ತಿ, ಬಾಡಿಗೆ, ಚೆಕ್ & BNS'
                    : 'FIR, Cyber, Consumer, RTI, Property, Rent & BNS'}
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleNav('study')}
              className={`w-full min-h-[56px] flex items-center gap-3 px-4 py-3 rounded-xl border text-left tactile-press ${
                activeTab === 'study'
                  ? 'bg-gold-500/20 border-gold-400 text-gold-200'
                  : 'bg-navy-800/80 border-gold-500/15 text-ivory'
              }`}
            >
              <GraduationCap className="w-5 h-5 text-gold-400 shrink-0" />
              <div className="min-w-0">
                <div className="text-[14px] font-bold leading-snug">
                  {isKn ? 'ಕಾನೂನು ಅಧ್ಯಯನ ಕೇಂದ್ರ & 50 AIBE ಪ್ರಶ್ನೆಗಳು' : 'Law Study Hub & 50 AIBE Practice MCQs'}
                </div>
                <div className="text-xs text-slateMuted mt-0.5">
                  {isKn
                    ? 'ಬೇರ್ ಆಕ್ಟ್ ತುಲನೆ, ಕೇಸ್ ಬ್ರೀಫ್ & ಫ್ಲ್ಯಾಶ್‌ಕಾರ್ಡ್ ಅಭ್ಯಾಸ'
                    : 'Bare Act Comparator, Case Briefs & Timed AIBE Drills'}
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleNav('glossary')}
              className={`w-full min-h-[56px] flex items-center gap-3 px-4 py-3 rounded-xl border text-left tactile-press ${
                activeTab === 'glossary'
                  ? 'bg-gold-500/20 border-gold-400 text-gold-200'
                  : 'bg-navy-800/80 border-gold-500/15 text-ivory'
              }`}
            >
              <BookOpen className="w-5 h-5 text-gold-400 shrink-0" />
              <div className="min-w-0">
                <div className="text-[14px] font-bold leading-snug">
                  {isKn ? 'ಶಬ್ದಕೋಶ & 60 ನ್ಯಾಯಾಲಯ ಕನ್ನಡ ವಾಕ್ಯಗಳು' : 'Legal Glossary & 60 Courtroom Phrases'}
                </div>
                <div className="text-xs text-slateMuted mt-0.5">
                  {isKn
                    ? `${GLOSSARY_TOTAL_COUNT}+ ಕಾನೂನು ಪದಗಳು & ಕೋರ್ಟ್ ಪದಕೋಶ`
                    : `${GLOSSARY_TOTAL_COUNT}+ bilingual legal terms & courtroom phrasebook`}
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleNav('vault')}
              className={`w-full min-h-[56px] flex items-center gap-3 px-4 py-3 rounded-xl border text-left tactile-press ${
                activeTab === 'vault'
                  ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                  : 'bg-emerald-950/30 border-emerald-500/30 text-ivory'
              }`}
            >
              <Lock className="w-5 h-5 text-emerald-300 shrink-0" />
              <div className="min-w-0">
                <div className="text-[14px] font-bold text-emerald-200 leading-snug">
                  {isKn ? '.nyayavault — 100% ಖಾಸಗಿ ಕೇಸ್ ವಾಲ್ಟ್' : '.nyayavault — 100% Private Local Vault'}
                </div>
                <div className="text-xs text-slateMuted mt-0.5">
                  {isKn
                    ? 'AES-256-GCM ಬ್ರೌಸರ್-ಲೋಕಲ್ ಬ್ಯಾಕಪ್ (Zero-Upload)'
                    : 'AES-256-GCM encrypted browser-local case backup'}
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleNav('legal')}
              className={`w-full min-h-[56px] flex items-center gap-3 px-4 py-3 rounded-xl border text-left tactile-press ${
                activeTab === 'legal'
                  ? 'bg-gold-500/20 border-gold-400 text-gold-200'
                  : 'bg-navy-800/80 border-gold-500/15 text-ivory'
              }`}
            >
              <Scale className="w-5 h-5 text-gold-400 shrink-0" />
              <div className="min-w-0">
                <div className="text-[14px] font-bold leading-snug">
                  {isKn ? 'ಗೌಪ್ಯತೆ (DPDP), ಶುಲ್ಕ & Pass Key' : 'Privacy (DPDP), Pricing & Pass Key'}
                </div>
                <div className="text-xs text-slateMuted mt-0.5">
                  {isKn
                    ? 'BCI Rule 36, ₹0/₹99 ಯೋಜನೆಗಳು & ಡಿಜಿಟಲ್ ರಸೀದಿ'
                    : 'BCI Rule 36 boundary, ₹0/₹99 plans & receipt check'}
                </div>
              </div>
            </button>
          </div>
        </div>
      )}

      <nav
        aria-label={isKn ? 'ಮೊಬೈಲ್ ನ್ಯಾವಿಗೇಷನ್' : 'Mobile navigation'}
        className="no-print lg:hidden fixed bottom-0 inset-x-0 z-40 bg-navy-900/95 backdrop-blur-xl border-t border-gold-500/30 shadow-[0_-8px_24px_-12px_rgba(0,0,0,0.65)] safe-bottom-pad"
      >
        <div className="grid grid-cols-5 h-[62px] max-w-lg mx-auto px-1">
          {(
            [
              ['home', Home, 'ಮುಖಪುಟ', 'Home'],
              ['tools', Wrench, 'ಸಾಧನ', 'Tools'],
              ['wizards', FileText, 'ದಾಖಲೆ', 'Wizards'],
              ['kits', Layers, 'ಕಿಟ್‌ಗಳು', 'Kits']
            ] as const
          ).map(([id, Icon, kn, en]) => {
            const active = activeTab === id && !moreOpen;
            return (
              <button
                key={id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => handleNav(id)}
                className={`relative min-h-[48px] flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold tactile-press ${
                  active ? 'text-gold-300' : 'text-slateMuted hover:text-ivory'
                }`}
              >
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute top-0 inset-x-3 h-[2.5px] rounded-b-full bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500"
                  />
                )}
                <Icon className={`w-5 h-5 transition-transform ${active ? 'scale-105' : ''}`} />
                <span className="truncate max-w-[68px] leading-tight">{isKn ? kn : en}</span>
              </button>
            );
          })}

          <button
            type="button"
            aria-expanded={moreOpen}
            onClick={() => setMoreOpen((v) => !v)}
            className={`relative min-h-[48px] flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold tactile-press ${
              moreOpen || isMoreActive ? 'text-gold-300' : 'text-slateMuted hover:text-ivory'
            }`}
          >
            {(moreOpen || isMoreActive) && (
              <span
                aria-hidden="true"
                className="absolute top-0 inset-x-3 h-[2.5px] rounded-b-full bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500"
              />
            )}
            <Menu className="w-5 h-5" />
            <span className="leading-tight">{isKn ? 'ಇನ್ನಷ್ಟು' : 'More'}</span>
          </button>
        </div>
      </nav>
    </>
  );
}