import { useEffect, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft } from 'lucide-react';

interface FullScreenSpokeViewProps {
  title: string;
  backLabel: string;
  onBack: () => void;
  children: ReactNode;
  showBack?: boolean;
  className?: string;
}

export function FullScreenSpokeView({
  title,
  backLabel,
  onBack,
  children,
  showBack = true,
  className = ''
}: FullScreenSpokeViewProps) {
  const [portalRoot, setPortalRoot] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const body = document.body;
    const previousOverflow = body.style.overflow;
    body.style.overflow = 'hidden';
    setPortalRoot(body);
    window.scrollTo(0, 0);
    return () => {
      body.style.overflow = previousOverflow;
    };
  }, []);

  const view = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className={`fullscreen-spoke ${className}`}
    >
      {showBack && (
        <header className="fullscreen-spoke-header">
          <button type="button" onClick={onBack} className="hub-spoke-back tactile-press">
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>{backLabel}</span>
          </button>
          <h1 className="min-w-0 break-words text-base sm:text-lg font-bold leading-[1.65] text-gold-300">
            {title}
          </h1>
        </header>
      )}
      <div className="fullscreen-spoke-content">{children}</div>
    </div>
  );

  return portalRoot ? createPortal(view, portalRoot) : view;
}
