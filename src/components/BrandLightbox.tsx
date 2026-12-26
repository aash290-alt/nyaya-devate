import { useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, ZoomIn } from 'lucide-react';
import type { Lang } from '../i18n/config';
import { useDocumentScrollLock } from '../hooks/useDocumentScrollLock';
import { useDialogAccessibility } from '../hooks/useDialogAccessibility';

export interface LightboxImageItem {
  src: string;
  alt: string;
  titleKn: string;
  titleEn: string;
  captionKn: string;
  captionEn: string;
}

interface BrandLightboxProps {
  item: LightboxImageItem | null;
  lang: Lang;
  onClose: () => void;
}

export function BrandLightbox({ item, lang, onClose }: BrandLightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useDocumentScrollLock(item !== null);
  useDialogAccessibility(item !== null, dialogRef, onClose, closeBtnRef, undefined, true);

  if (!item) return null;

  const lightbox = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'kn' ? item.titleKn : item.titleEn}
      ref={dialogRef}
      tabIndex={-1}
      onClick={onClose}
      className="no-print nd-modal-backdrop fixed inset-0 z-[10030] flex items-center justify-center p-3 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="nd-modal-card relative w-[calc(100vw-24px)] max-w-md max-h-[88dvh] overflow-y-auto overflow-x-hidden rounded-2xl bg-navy-900 border border-gold-500/40 shadow-2xl shadow-black/80"
      >
        <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-gold-500/20 bg-navy-950/60">
          <div className="flex items-center gap-2 min-w-0">
            <ZoomIn className="w-4 h-4 text-gold-400 shrink-0" />
            <h3 className="text-sm font-semibold text-gold-300 truncate">
              {lang === 'kn' ? item.titleKn : item.titleEn}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={lang === 'kn' ? 'ಮುಚ್ಚಿ' : 'Close preview'}
            className="w-11 h-11 rounded-lg bg-navy-800 hover:bg-navy-700 border border-gold-500/30 text-ivory flex items-center justify-center transition shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-7 flex flex-col items-center justify-center bg-gradient-to-b from-black/80 to-navy-950">
          <div className="p-2 rounded-2xl bg-black border border-gold-500/35 shadow-emblemGlow">
            <img
              src={item.src}
              alt={item.alt}
              className="w-full max-w-[360px] max-h-[60vh] h-auto rounded-xl object-contain"
            />
          </div>
        </div>

        <div className="px-5 py-4 border-t border-gold-500/20 bg-navy-900/95 text-center space-y-1">
          <p className="text-xs sm:text-sm text-ivory/90 font-medium">
            {lang === 'kn' ? item.captionKn : item.captionEn}
          </p>
          <p className="text-[11px] text-slateMuted">
            {lang === 'kn'
              ? 'ಮುಚ್ಚಲು ESC ಒತ್ತಿ ಅಥವಾ ಹೊರಭಾಗದಲ್ಲಿ ಕ್ಲಿಕ್ ಮಾಡಿ'
              : 'Press ESC or tap outside to close'}
          </p>
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(lightbox, document.body) : lightbox;
}