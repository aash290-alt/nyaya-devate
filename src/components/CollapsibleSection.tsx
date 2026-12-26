import { createContext, useContext, useEffect, useId, useMemo, useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import type { Lang } from '../i18n/config';
import { useNyayaHistoryValue } from '../hooks/useNyayaHistoryValue';
import { FullScreenSpokeView } from './FullScreenSpokeView';

interface CollapsibleSectionContextValue {
  openId: string | null;
  setOpenId: (id: string | null) => void;
}

const CollapsibleSectionContext = createContext<CollapsibleSectionContextValue | null>(null);

export function CollapsibleSectionProvider({ children }: { children: ReactNode }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const value = useMemo(() => ({ openId, setOpenId }), [openId]);

  return (
    <CollapsibleSectionContext.Provider value={value}>
      {children}
    </CollapsibleSectionContext.Provider>
  );
}

interface CollapsibleSectionProps {
  id?: string;
  lang: Lang;
  icon: ReactNode;
  title: string;
  subtitle?: string;
  badge?: string;
  badgeClassName?: string;
  defaultOpen?: boolean;
  borderClassName?: string;
  fullScreenOnOpen?: boolean;
  backToHome?: boolean;
  children: ReactNode;
}

export function CollapsibleSection({
  id,
  lang,
  icon,
  title,
  subtitle,
  badge,
  badgeClassName = 'bg-emerald-500/15 border-emerald-400/35 text-emerald-200',
  defaultOpen = false,
  borderClassName = 'border-gold-500/35',
  fullScreenOnOpen = false,
  backToHome = false,
  children
}: CollapsibleSectionProps) {
  const [localOpen, setLocalOpen] = useState(defaultOpen);
  const panelId = useId();
  const isKn = lang === 'kn';
  const sectionKey = id ?? title;
  const context = useContext(CollapsibleSectionContext);
  const [fullScreenSection, setFullScreenSection, backFromFullScreen] =
    useNyayaHistoryValue<string>('homeFullScreenPanel', null);
  const fullScreenOpen = fullScreenOnOpen && fullScreenSection === sectionKey;
  const open = fullScreenOnOpen
    ? fullScreenOpen
    : context
      ? context.openId === sectionKey
      : localOpen;

  useEffect(() => {
    if (context && defaultOpen && context.openId === null) {
      context.setOpenId(sectionKey);
    }
  }, [context, defaultOpen, sectionKey]);

  useEffect(() => {
    if (fullScreenOnOpen && context && !fullScreenOpen && context.openId === sectionKey) {
      context.setOpenId(null);
    }
  }, [context, fullScreenOnOpen, fullScreenOpen, sectionKey]);

  function toggleSection() {
    if (fullScreenOnOpen) {
      if (fullScreenOpen) {
        backFromFullScreen();
        return;
      }
      context?.setOpenId(sectionKey);
      setFullScreenSection(sectionKey);
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    if (context) {
      context.setOpenId(open ? null : sectionKey);
    } else {
      setLocalOpen((previous) => !previous);
    }
  }

  return (
    <section
      id={id}
      className={`surface-panel ${borderClassName} overflow-hidden transition-colors duration-200 ${
        open ? 'border-gold-400/50' : ''
      }`}
    >
      <button
        type="button"
        onClick={toggleSection}
        aria-expanded={open}
        aria-controls={panelId}
        className="w-full min-h-[56px] text-left p-4 sm:p-5 flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-3 hover:bg-navy-800/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold-400 tactile-press"
      >
        <div className="flex items-start gap-3 min-w-0 w-full sm:w-auto sm:flex-1">
          <div className="w-10 h-10 rounded-xl bg-gold-500/15 border border-gold-400/40 flex items-center justify-center shrink-0 mt-0.5">
            {icon}
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-[15px] sm:text-base font-bold text-gold-300 leading-[1.42] break-words">
              {title}
            </h3>
            {subtitle && (
              <p className="text-[13px] sm:text-xs text-slateMuted mt-1 leading-[1.65] break-words">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2 shrink-0 w-full sm:w-auto sm:ml-0 pt-2 border-t border-ivory/10 sm:pt-0 sm:border-t-0">
          {badge && (
            <span
              className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${badgeClassName}`}
            >
              {badge}
            </span>
          )}
          <span
            className={`inline-flex items-center gap-1.5 min-h-[36px] text-xs font-bold px-3 py-1.5 rounded-xl border transition-colors ${
              open
                ? 'bg-gold-500/20 border-gold-400/55 text-gold-200'
                : 'bg-navy-950/90 border-gold-500/35 text-gold-200'
            }`}
          >
            <span>{open ? (isKn ? 'ಮುಚ್ಚಿ' : 'Hide') : isKn ? 'ತೆರೆಯಿರಿ' : 'Open'}</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
            />
          </span>
        </div>
      </button>

      {fullScreenOpen ? (
        <FullScreenSpokeView
          lang={lang}
          title={title}
          onBack={backFromFullScreen}
          backToHome={backToHome}
        >
          <div
            id={panelId}
            className="collapsible-reveal px-0 sm:px-2 pb-5 pt-3 space-y-4 min-w-0 max-w-full overflow-x-hidden"
          >
            {children}
          </div>
        </FullScreenSpokeView>
      ) : open && !fullScreenOnOpen ? (
        <div
          id={panelId}
          className="collapsible-reveal px-4 sm:px-5 pb-5 pt-4 border-t border-ivory/10 space-y-4 min-w-0 max-w-full overflow-x-hidden"
        >
          {children}
        </div>
      ) : null}
    </section>
  );
}