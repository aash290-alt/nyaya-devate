import { useEffect, useRef, type RefObject } from 'react';

export function useDialogAccessibility(
  open: boolean,
  dialogRef: RefObject<HTMLElement | null>,
  onClose: () => void,
  initialFocusRef?: RefObject<HTMLElement | null>,
  returnFocusRef?: RefObject<HTMLElement | null>,
  closeOnPopState = false
) {
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;

    const previouslyFocused =
      returnFocusRef?.current ??
      (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    const focusableElements = () =>
      Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter(
        (element) =>
          element.getClientRects().length > 0 &&
          !element.closest('[aria-hidden="true"]')
      );

    (initialFocusRef?.current ?? focusableElements()[0] ?? dialog).focus();

    const isTopmostDialog = () => {
      const dialogs = Array.from(
        document.querySelectorAll<HTMLElement>('[role="dialog"][aria-modal="true"]')
      ).filter((element) => {
        const style = window.getComputedStyle(element);
        return style.visibility !== 'hidden' && style.display !== 'none';
      });
      const topmost = dialogs.reduce<HTMLElement | null>((current, candidate) => {
        if (!current) return candidate;
        const currentZ = Number.parseInt(window.getComputedStyle(current).zIndex, 10) || 0;
        const candidateZ = Number.parseInt(window.getComputedStyle(candidate).zIndex, 10) || 0;
        return candidateZ >= currentZ ? candidate : current;
      }, null);
      return topmost === dialog;
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (!isTopmostDialog()) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        onCloseRef.current();
        return;
      }
      if (event.key !== 'Tab') return;

      const focusable = focusableElements();
      if (focusable.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const focusIsOutside = !dialog.contains(document.activeElement);
      if (event.shiftKey && (document.activeElement === first || focusIsOutside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || focusIsOutside)) {
        event.preventDefault();
        first.focus();
      }
    };
    const onPopState = () => {
      if (closeOnPopState && isTopmostDialog()) onCloseRef.current();
    };

    window.addEventListener('keydown', onKeyDown);
    if (closeOnPopState) window.addEventListener('popstate', onPopState);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (closeOnPopState) window.removeEventListener('popstate', onPopState);
      if (previouslyFocused?.isConnected && previouslyFocused.getClientRects().length > 0) {
        previouslyFocused.focus();
      }
    };
  }, [closeOnPopState, dialogRef, initialFocusRef, open, returnFocusRef]);
}
