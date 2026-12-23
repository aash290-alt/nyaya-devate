import { useEffect, useState } from 'react';
import {
  BookOpen,
  ChevronRight,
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

  const tileCls = (id: NavTab) =>
    `flex flex-col items-start gap-2 p-3 rounded-2xl border text-left tactile-press ${
      activeTab === id
        ? 'bg-gold-500/20 border-gold-400 text-gold-200'
        : 'bg-navy-800/75 border-gold-500/20 text-ivory'
    }`;

  const iconBoxCls = (id: NavTab) =>
    `w-8 h-8 rounded-lg flex items-center justify-center border ${
      activeTab === id
        ? 'bg-gold-500/25 border-gold-400/50 text-gold-200'
        : 'bg-gold-500/10 border-gold-500/25 text-gold-400'
    }`;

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
            className="w-full max-h-[85vh] overflow-y-auto rounded-t-3xl bg-navy-900 border-t border-gold-500/40 px-4 pt-3 pb-5 safe-bottom-pad space-y-3 shadow-2xl page-unfold"
          >
            {/* Grab Handle */}
            <div className="flex justify-center" aria-hidden="true">
              <span className="w-10 h-1 rounded-full bg-gold-500/40" />
            </div>

            <div className="flex items-center justify-between border-b border-gold-500/20 pb-2.5">
              <div>
                <span className="text-sm font-bold text-gold-300 block">
                  {isKn ? 'ಹೆಚ್ಚುವರಿ ವಿಭಾಗಗಳು' : 'More Legal Resources'}
                </span>
                <span className="text-[11px] text-slateMuted">
                  {isKn ? 'ವಾಲ್ಟ್, ಮಾರ್ಗದರ್ಶಿ, AIBE, ಶಬ್ದಕೋಶ & ನಿಯಮಗಳು' : 'Vault, Guides, AIBE, Glossary & Legal'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMoreOpen(false)}
                aria-label={isKn ? 'ಮುಚ್ಚಿ' : 'Close menu'}
                className="w-9 h-9 rounded-xl bg-navy-800 border border-gold-500/25 text-ivory flex items-center justify-center tactile-press"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Featured Private Vault Banner */}
            <button
              type="button"
              onClick={() => handleNav('vault')}
              className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl border text-left tactile-press ${
                activeTab === 'vault'
                  ? 'bg-emerald-500/20 border-emerald-400 text-emerald-100'
                  : 'bg-emerald-950/45 border-emerald-500/40 text-ivory'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center shrink-0">
                  <Lock className="w-4 h-4 text-emerald-300" />
                </div>
                <div className="min-w-0">
                  <div className="text-[13.5px] font-bold text-emerald-200 leading-snug truncate">
                    {isKn ? '.nyayavault — ಖಾಸಗಿ ಕೇಸ್ ವಾಲ್ಟ್' : '.nyayavault — Private Case Vault'}
                  </div>
                  <div className="text-[11px] text-emerald-100/70 truncate">
                    {isKn ? 'AES-256-GCM • 100% ಲೋಕಲ್ (Zero-Upload)' : 'AES-256-GCM • 100% Local Zero-Upload'}
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-emerald-300 shrink-0" />
            </button>

            {/* Compact 2x2 Tile Grid — No Scrolling */}
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => handleNav('guides')}
                className={tileCls('guides')}
              >
                <div className={iconBoxCls('guides')}>
                  <BookOpen className="w-4 h-4" />
                </div>
                <div className="min-w-0 w-full">
                  <div className="text-[13px] font-bold leading-snug text-ivory">
                    {isKn ? '16 ಮಾರ್ಗದರ್ಶಿಗಳು' : '16 Citizen Guides'}
                  </div>
                  <div className="text-[11px] text-slateMuted mt-0.5 leading-snug">
                    {isKn ? 'FIR, ಸೈಬರ್, ಆಸ್ತಿ & BNS' : 'FIR, Cyber, Rent & BNS'}
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleNav('study')}
                className={tileCls('study')}
              >
                <div className={iconBoxCls('study')}>
                  <GraduationCap className="w-4 h-4" />
                </div>
                <div className="min-w-0 w-full">
                  <div className="text-[13px] font-bold leading-snug text-ivory">
                    {isKn ? 'ಅಧ್ಯಯನ & 50 AIBE' : 'Study & 50 AIBE'}
                  </div>
                  <div className="text-[11px] text-slateMuted mt-0.5 leading-snug">
                    {isKn ? 'ಬೇರ್ ಆಕ್ಟ್ & ಅಭ್ಯಾಸ' : 'Bare Acts & MCQ Drills'}
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleNav('glossary')}
                className={tileCls('glossary')}
              >
                <div className={iconBoxCls('glossary')}>
                  <BookOpen className="w-4 h-4" />
                </div>
                <div className="min-w-0 w-full">
                  <div className="text-[13px] font-bold leading-snug text-ivory">
                    {isKn ? 'ಶಬ್ದಕೋಶ & ಕೋರ್ಟ್' : 'Glossary & Court'}
                  </div>
                  <div className="text-[11px] text-slateMuted mt-0.5 leading-snug">
                    {isKn
                      ? `${GLOSSARY_TOTAL_COUNT}+ ಪದ & 60 ವಾಕ್ಯ`
                      : `${GLOSSARY_TOTAL_COUNT}+ terms & 60 phrases`}
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleNav('legal')}
                className={tileCls('legal')}
              >
                <div className={iconBoxCls('legal')}>
                  <Scale className="w-4 h-4" />
                </div>
                <div className="min-w-0 w-full">
                  <div className="text-[13px] font-bold leading-snug text-ivory">
                    {isKn ? 'ಗೌಪ್ಯತೆ & ಶುಲ್ಕ' : 'Privacy & Plans'}
                  </div>
                  <div className="text-[11px] text-slateMuted mt-0.5 leading-snug">
                    {isKn ? 'DPDP, ₹0/₹99 & Pass Key' : 'DPDP, ₹0/₹99 & Pass Key'}
                  </div>
                </div>
              </button>
            </div>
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