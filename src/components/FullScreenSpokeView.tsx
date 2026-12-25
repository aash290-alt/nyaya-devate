import { useEffect, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import type { Lang } from '../i18n/config';
import { useDocumentScrollLock } from '../hooks/useDocumentScrollLock';
import { SubPageTopBar } from './SubPageTopBar';

interface FullScreenSpokeViewProps {
  lang: Lang;
  title: string;
  onBack: () => void;
  children: ReactNode;
  backToHome?: boolean;
  showBack?: boolean;
  className?: string;
}

export function FullScreenSpokeView({
  lang,
  title,
  onBack,
  children,
  backToHome = false,
  showBack = true,
  className = ''
}: FullScreenSpokeViewProps) {
  const [portalRoot, setPortalRoot] = useState<HTMLElement | null>(null);

  useDocumentScrollLock(true);

  useEffect(() => {
    setPortalRoot(document.body);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const view = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className={`fullscreen-spoke nd-view-enter ${className}`}
    >
      {showBack && (
        <SubPageTopBar
          lang={lang}
          title={title}
          onBack={onBack}
          backToHome={backToHome}
          fullScreen
        />
      )}
      <div className="fullscreen-spoke-content">{children}</div>
    </div>
  );

  return portalRoot ? createPortal(view, portalRoot) : view;
}
