import { useEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import type { Lang } from '../i18n/config';
import { useDocumentScrollLock } from '../hooks/useDocumentScrollLock';
import { useDialogAccessibility } from '../hooks/useDialogAccessibility';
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
  const portalRoot = typeof document !== 'undefined' ? document.body : null;
  const dialogRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(
    typeof document !== 'undefined' && document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null
  );

  useDocumentScrollLock(true);
  useDialogAccessibility(portalRoot !== null, dialogRef, onBack, undefined, returnFocusRef);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const view = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      tabIndex={-1}
      ref={dialogRef}
      className={`fullscreen-spoke nd-view-enter w-full max-w-full min-w-0 ${className}`}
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
      <div className="fullscreen-spoke-content w-full max-w-full min-w-0">{children}</div>
    </div>
  );

  return portalRoot ? createPortal(view, portalRoot) : view;
}
