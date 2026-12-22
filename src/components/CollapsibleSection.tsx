import { useId, useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import type { Lang } from '../i18n/config';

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
  children
}: CollapsibleSectionProps) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();
  const isKn = lang === 'kn';

  return (
    <section
      id={id}
      className={`surface-panel ${borderClassName} overflow-hidden transition-colors duration-200 ${
        open ? 'border-gold-400/50' : ''
      }`}
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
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

      {open && (
        <div
          id={panelId}
          className="collapsible-reveal px-4 sm:px-5 pb-5 pt-4 border-t border-ivory/10 space-y-4 min-w-0"
        >
          {children}
        </div>
      )}
    </section>
  );
}