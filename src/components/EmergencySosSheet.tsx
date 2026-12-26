import { useRef } from 'react';
import { createPortal } from 'react-dom';
import { useDocumentScrollLock } from '../hooks/useDocumentScrollLock';
import { useDialogAccessibility } from '../hooks/useDialogAccessibility';
import {
  AlertTriangle,
  HeartHandshake,
  PhoneCall,
  Scale,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
  X
} from 'lucide-react';
import type { Lang } from '../i18n/config';

interface EmergencySosSheetProps {
  open: boolean;
  lang: Lang;
  onClose: () => void;
}

interface SosCardItem {
  code: string;
  knTitle: string;
  enTitle: string;
  knHint: string;
  enHint: string;
  cardTone: string;
  badgeTone: string;
  icon: 'police' | 'cyber' | 'women' | 'elder' | 'aid';
}

const SOS_CARDS: readonly SosCardItem[] = [
  {
    code: '112',
    knTitle: 'ತುರ್ತು ಪೊಲೀಸ್ / ಅಗ್ನಿಶಾಮಕ / ಆಂಬ್ಯುಲೆನ್ಸ್',
    enTitle: 'National Emergency (Police / Medical / Fire)',
    knHint: 'ತಕ್ಷಣದ ದೈಹಿಕ ಬೆದರಿಕೆ ಅಥವಾ ತುರ್ತು ನೆರವಿಗಾಗಿ 24×7 ಕರೆ',
    enHint: '24×7 immediate dispatch for any urgent safety threat',
    cardTone: 'bg-rose-950/45 border-rose-500/45 hover:border-rose-400',
    badgeTone: 'bg-rose-500/20 border-rose-400/55 text-rose-200',
    icon: 'police'
  },
  {
    code: '1930',
    knTitle: 'ಸೈಬರ್ ವಂಚನೆ & "Digital Arrest" ಗೋಲ್ಡನ್ ಅವರ್',
    enTitle: 'Cyber Fraud & "Digital Arrest" Golden Hour',
    knHint: 'ಹಣ ಕಟ್ ಆದ 1 ಗಂಟೆಯೊಳಗೆ ಕರೆ ಮಾಡಿ ಬ್ಯಾಂಕ್ ಖಾತೆ ಫ್ರೀಜ್ ಮಾಡಿಸಿ',
    enHint: 'Call within 1 hour of UPI/bank fraud to freeze scammed funds',
    cardTone: 'bg-amber-950/40 border-amber-500/45 hover:border-amber-400',
    badgeTone: 'bg-amber-500/20 border-amber-400/55 text-amber-200',
    icon: 'cyber'
  },
  {
    code: '181',
    knTitle: 'ಮಹಿಳಾ ಸಹಾಯವಾಣಿ (ಸಖಿ — 24×7)',
    enTitle: 'Women Helpline (Sakhi — 24×7)',
    knHint: 'ಕೌಟುಂಬಿಕ ದೌರ್ಜನ್ಯ, ಕಿರುಕುಳ & ತುರ್ತು ರಕ್ಷಣೆಗಾಗಿ ಗೌಪ್ಯ ನೆರವು',
    enHint: 'Confidential support for domestic violence, stalking & safety',
    cardTone: 'bg-navy-950/90 border-gold-500/35 hover:border-gold-400',
    badgeTone: 'bg-gold-500/20 border-gold-400/50 text-gold-200',
    icon: 'women'
  },
  {
    code: '14567',
    knTitle: 'ಹಿರಿಯ ನಾಗರಿಕರ ಸಹಾಯವಾಣಿ (Elderline)',
    enTitle: 'Senior Citizens Helpline (Elderline)',
    knHint: 'ಪೋಷಣೆ, ಆಸ್ತಿ ರಕ್ಷಣೆ & ಹಿರಿಯರ ಮೇಲಿನ ಕಿರುಕುಳ ದೂರುಗಳಿಗೆ',
    enHint: 'Support for maintenance, abuse protection & elder welfare',
    cardTone: 'bg-navy-950/90 border-gold-500/30 hover:border-gold-400',
    badgeTone: 'bg-gold-500/15 border-gold-400/45 text-gold-200',
    icon: 'elder'
  },
  {
    code: '15100',
    knTitle: 'ಉಚಿತ ಕಾನೂನು ನೆರವು (NALSA / KSLSA)',
    enTitle: 'Free Legal Aid Helpline (NALSA / KSLSA)',
    knHint: 'ಅರ್ಹ ನಾಗರಿಕರಿಗೆ ಸರ್ಕಾರಿ ವೆಚ್ಚದಲ್ಲಿ ಉಚಿತ ವಕೀಲರು & ಲೋಕ ಅದಾಲತ್',
    enHint: 'Official free advocate & Lok Adalat support under LSA Act',
    cardTone: 'bg-emerald-950/35 border-emerald-500/40 hover:border-emerald-400',
    badgeTone: 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200',
    icon: 'aid'
  }
];

function renderSosIcon(kind: SosCardItem['icon']) {
  switch (kind) {
    case 'police':
      return <AlertTriangle className="w-5 h-5 text-rose-300 shrink-0" />;
    case 'cyber':
      return <ShieldAlert className="w-5 h-5 text-amber-300 shrink-0" />;
    case 'women':
      return <HeartHandshake className="w-5 h-5 text-gold-300 shrink-0" />;
    case 'elder':
      return <UserCheck className="w-5 h-5 text-gold-300 shrink-0" />;
    case 'aid':
      return <Scale className="w-5 h-5 text-emerald-300 shrink-0" />;
  }
}

export function EmergencySosSheet({ open, lang, onClose }: EmergencySosSheetProps) {
  const isKn = lang === 'kn';
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  useDocumentScrollLock(open);
  useDialogAccessibility(open, dialogRef, onClose, closeBtnRef, undefined, true);

  if (!open) return null;

  const sheet = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isKn ? 'ತುರ್ತು ಸಹಾಯವಾಣಿಗಳು (SOS)' : 'Emergency SOS Helplines'}
      ref={dialogRef}
      tabIndex={-1}
      onClick={onClose}
      className="no-print nd-modal-backdrop fixed inset-0 z-[10030] flex items-end sm:items-center justify-center p-0 sm:p-4 soft-fade"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="nd-modal-card w-full max-w-full sm:w-[calc(100vw-24px)] sm:max-w-lg max-h-[88dvh] overflow-y-auto overflow-x-hidden rounded-t-3xl sm:rounded-2xl bg-navy-900 border-t sm:border border-gold-500/40 shadow-2xl p-4 sm:p-6 safe-bottom-pad space-y-4 page-unfold"
      >
        {/* Mobile Sheet Grab Handle */}
        <div className="sm:hidden flex justify-center -mt-1 mb-1" aria-hidden="true">
          <span className="w-10 h-1 rounded-full bg-gold-500/40" />
        </div>

        {/* Sheet Header */}
        <div className="flex items-start justify-between gap-3 border-b border-gold-500/20 pb-3">
          <div className="flex items-start gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-rose-500/20 border border-rose-400/50 flex items-center justify-center shrink-0">
              <PhoneCall className="w-4 h-4 text-rose-300" />
            </div>
            <div className="min-w-0">
              <h3 className="text-base font-bold text-gold-300 leading-snug">
                {isKn ? 'ತುರ್ತು SOS ಸಹಾಯವಾಣಿಗಳು (1-ಟ್ಯಾಪ್ ಕರೆ)' : 'Emergency SOS Helplines (1-Tap Call)'}
              </h3>
              <p className="text-xs text-slateMuted mt-0.5 leading-relaxed">
                {isKn
                  ? 'ನೇರವಾಗಿ ಕರೆ ಮಾಡಲು ಕೆಳಗಿನ ಯಾವುದೇ ಕಾರ್ಡ್ ಒತ್ತಿ — 100% ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಸಂಖ್ಯೆಗಳು.'
                  : 'Tap any card below to dial immediately — official verified Indian helplines.'}
              </p>
            </div>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={isKn ? 'ಮುಚ್ಚಿ' : 'Close'}
            className="touch-target w-11 h-11 rounded-xl bg-navy-800 hover:bg-navy-700 border border-gold-500/25 text-ivory flex items-center justify-center shrink-0 tactile-press"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Calm Digital Arrest Reassurance Banner */}
        <div className="rounded-xl bg-rose-950/35 border border-rose-500/35 px-3.5 py-2.5 text-xs text-rose-100 flex items-start gap-2 leading-relaxed">
          <ShieldCheck className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
          <span>
            {isKn
              ? 'ಗಮನಿಸಿ: ಭಾರತದಲ್ಲಿ ಪೊಲೀಸ್ / CBI / ನ್ಯಾಯಾಲಯ ಎಂದಿಗೂ ವಿಡಿಯೋ ಕರೆಯಲ್ಲಿ "Digital Arrest" ಮಾಡುವುದಿಲ್ಲ. ಕರೆ ಕಟ್ ಮಾಡಿ ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ.'
              : 'Remember: Indian Police, CBI, or Courts NEVER conduct "Digital Arrest" on video calls. Hang up and dial 1930 immediately.'}
          </span>
        </div>

        {/* 5 Large One-Thumb Call Cards */}
        <div className="space-y-2.5">
          {SOS_CARDS.map((item) => (
            <a
              key={item.code}
              href={`tel:${item.code}`}
              className={`min-h-[64px] flex items-center justify-between gap-3 p-3.5 rounded-2xl border tactile-press ${item.cardTone}`}
            >
              <div className="flex items-start gap-3 min-w-0 flex-1">
                <div className="mt-0.5">{renderSosIcon(item.icon)}</div>
                <div className="min-w-0">
                  <div className="text-[14px] font-bold text-ivory leading-snug break-words">
                    {isKn ? item.knTitle : item.enTitle}
                  </div>
                  <div className="text-xs text-slateMuted mt-0.5 leading-relaxed break-words">
                    {isKn ? item.knHint : item.enHint}
                  </div>
                </div>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl border font-mono font-bold text-sm shrink-0 ${item.badgeTone}`}
              >
                <PhoneCall className="w-3.5 h-3.5" />
                {item.code}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(sheet, document.body) : sheet;
}