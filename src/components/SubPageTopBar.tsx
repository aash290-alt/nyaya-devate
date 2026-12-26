import { ArrowLeft } from 'lucide-react';
import type { Lang } from '../i18n/config';

interface SubPageTopBarProps {
  lang: Lang;
  title: string;
  onBack: () => void;
  backToHome?: boolean;
  fullScreen?: boolean;
  className?: string;
}

export function SubPageTopBar({
  lang,
  title,
  onBack,
  backToHome = false,
  fullScreen = false,
  className = ''
}: SubPageTopBarProps) {
  const isKn = lang === 'kn';

  return (
    <header className={`subpage-top-bar ${fullScreen ? 'subpage-top-bar--fullscreen' : ''} ${className}`}>
      <button
        type="button"
        onClick={onBack}
        className="group inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-semibold transition-colors hover:bg-amber-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50"
      >
        <ArrowLeft className="w-4 h-4 shrink-0 transition-transform group-hover:-translate-x-0.5" />
        <span className="whitespace-nowrap">{isKn ? (backToHome ? 'ಮುಖಪುಟ' : 'ಹಿಂದಕ್ಕೆ') : (backToHome ? 'Home' : 'Back')}</span>
      </button>
      <h1 className="min-w-0 flex-1 truncate text-right text-xs font-semibold sm:text-sm">
        {title}
      </h1>
    </header>
  );
}
