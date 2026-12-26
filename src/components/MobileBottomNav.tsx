import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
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
import { useDocumentScrollLock } from '../hooks/useDocumentScrollLock';
import { useDialogAccessibility } from '../hooks/useDialogAccessibility';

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
  const moreTriggerRef = useRef<HTMLButtonElement>(null);
  const moreCloseRef = useRef<HTMLButtonElement>(null);
  const moreDialogRef = useRef<HTMLDivElement>(null);
  const previousTabRef = useRef(activeTab);
  const isKn = lang === 'kn';
  useDocumentScrollLock(moreOpen);
  useDialogAccessibility(moreOpen, moreDialogRef, () => setMoreOpen(false), moreCloseRef, undefined, true);
  const isMoreActive =
    activeTab === 'guides' ||
    activeTab === 'study' ||
    activeTab === 'glossary' ||
    activeTab === 'vault' ||
    activeTab === 'legal';

  useEffect(() => {
    if (previousTabRef.current !== activeTab) setMoreOpen(false);
    previousTabRef.current = activeTab;
  }, [activeTab]);

  const handleNav = (tab: NavTab) => {
    setMoreOpen(false);
    onSelectTab(tab);
  };

  const tileCls = (id: NavTab, horizontal = false) =>
    `flex ${horizontal ? 'flex-row items-center' : 'flex-col items-start'} gap-2 p-3 min-h-20 rounded-2xl border text-left tactile-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900 ${
      activeTab === id
        ? 'bg-amber-500/15 border-amber-400/70 text-amber-100'
        : 'bg-navy-800/75 border-gold-500/20 text-ivory hover:border-gold-400/50 hover:bg-navy-800'
    }`;

  const iconBoxCls = (id: NavTab) =>
    `w-8 h-8 rounded-lg flex items-center justify-center border ${
      activeTab === id
        ? 'bg-amber-500/20 border-amber-300/50 text-amber-100'
        : 'bg-gold-500/10 border-gold-500/25 text-gold-400'
    }`;

  const moreSheet = moreOpen ? (
    <div
      ref={moreDialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={isKn ? 'ಹೆಚ್ಚುವರಿ ವಿಭಾಗಗಳು' : 'More sections'}
      aria-labelledby="mobile-more-heading"
      aria-describedby="mobile-more-description"
      onClick={() => setMoreOpen(false)}
      className="no-print nd-modal-backdrop lg:hidden fixed inset-0 z-[10025] flex items-end soft-fade"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="nd-modal-card w-full max-w-full max-h-[88dvh] overflow-y-auto overflow-x-hidden rounded-t-3xl bg-navy-900 border-t border-gold-500/40 px-4 pt-3 pb-5 safe-bottom-pad space-y-3 shadow-2xl page-unfold"
      >
            {/* Grab Handle */}
            <div className="flex justify-center" aria-hidden="true">
              <span className="w-10 h-1 rounded-full bg-gold-500/40" />
            </div>

            <div className="flex items-center justify-between border-b border-gold-500/20 pb-2.5">
              <div>
                <span id="mobile-more-heading" className="text-sm font-bold text-gold-300 block">
                  {isKn ? 'ಹೆಚ್ಚುವರಿ ವಿಭಾಗಗಳು' : 'More Legal Resources'}
                </span>
                <span id="mobile-more-description" className="text-[11px] text-slateMuted">
                  {isKn
                    ? 'ಮಾರ್ಗದರ್ಶಿಗಳು, ಅಧ್ಯಯನ, ಶಬ್ದಕೋಶ & ನಿಯಮಗಳು'
                    : 'Guides, Study, Glossary & Legal'}
                </span>
              </div>
              <button
                ref={moreCloseRef}
                type="button"
                onClick={() => setMoreOpen(false)}
                aria-label={isKn ? 'ಮುಚ್ಚಿ' : 'Close menu'}
                className="w-10 h-10 rounded-xl bg-navy-800 border border-gold-500/25 text-ivory flex items-center justify-center tactile-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Featured Private Vault Banner */}
            <button
              type="button"
              onClick={() => handleNav('vault')}
              aria-current={activeTab === 'vault' ? 'page' : undefined}
              className={`w-full min-h-14 flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl border text-left tactile-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900 ${
                activeTab === 'vault'
                  ? 'bg-emerald-500/20 border-emerald-400 text-emerald-100'
                  : 'bg-emerald-950/45 border-emerald-500/40 text-ivory hover:border-emerald-400/70 hover:bg-emerald-950/70'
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
                    {isKn ? 'AES-256-GCM • 100% ಖಾಸಗಿ' : 'AES-256-GCM • 100% Private'}
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-emerald-300 shrink-0" />
            </button>

            {/* Compact grid with a full-width legal row */}
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => handleNav('guides')}
                aria-current={activeTab === 'guides' ? 'page' : undefined}
                className={tileCls('guides')}
              >
                <div className={iconBoxCls('guides')}>
                  <BookOpen className="w-4 h-4" />
                </div>
                <div className="min-w-0 w-full">
                  <div className={`text-[13px] font-bold leading-snug ${activeTab === 'guides' ? 'text-amber-100' : 'text-ivory'}`}>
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
                aria-current={activeTab === 'study' ? 'page' : undefined}
                className={tileCls('study')}
              >
                <div className={iconBoxCls('study')}>
                  <GraduationCap className="w-4 h-4" />
                </div>
                <div className="min-w-0 w-full">
                  <div className={`text-[13px] font-bold leading-snug ${activeTab === 'study' ? 'text-amber-100' : 'text-ivory'}`}>
                    {isKn ? 'ಅಧ್ಯಯನ & ಶಬ್ದಕೋಶ' : 'Study & Glossary'}
                  </div>
                  <div className="text-[11px] text-slateMuted mt-0.5 leading-snug">
                    {isKn
                      ? 'ವಿದ್ಯಾರ್ಥಿ ಹಬ್, 50+ ದೃಷ್ಟಾಂತ & ಕಾನೂನು ಶಬ್ದಕೋಶ'
                      : 'Student Hub, 50+ Drills & Legal Glossary'}
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleNav('legal')}
                aria-current={activeTab === 'legal' ? 'page' : undefined}
                className={`${tileCls('legal', true)} col-span-2`}
              >
                <div className={iconBoxCls('legal')}>
                  <Scale className="w-4 h-4" />
                </div>
                <div className="min-w-0 w-full">
                  <div className={`text-[13px] font-bold leading-snug ${activeTab === 'legal' ? 'text-amber-100' : 'text-ivory'}`}>
                    {isKn ? 'ಗೌಪ್ಯತೆ & ನಿಯಮಗಳು' : 'Legal, 31 Courts & Privacy'}
                  </div>
                  <div className="text-[11px] text-slateMuted mt-0.5 leading-snug">
                    {isKn ? '31 ಜಿಲ್ಲಾ ನ್ಯಾಯಾಲಯಗಳು, DPDP & ನಿಯಮಗಳು' : 'District courts, DPDP & terms'}
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
  ) : null;

  return (
    <>
      {moreSheet && (typeof document !== 'undefined' ? createPortal(moreSheet, document.body) : moreSheet)}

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
            ref={moreTriggerRef}
            onClick={() => setMoreOpen((v) => !v)}
            aria-haspopup="dialog"
            className={`relative min-h-[48px] flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold tactile-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900 ${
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