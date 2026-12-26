import { useState } from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { FullScreenSpokeView } from './FullScreenSpokeView';
import { RazorpayCheckoutBox } from './RazorpayCheckoutBox';
import { useProPassEntitlement } from '../hooks/useProPassEntitlement';
import {
  ANNUAL_PLAN_INR,
  loadLocalSubscription,
  type SubscriptionReceipt
} from '../utils/subscriptionManager';
import type { Lang } from '../i18n/config';

interface ProPassViewProps {
  lang: Lang;
  onBack: () => void;
}

export function ProPassView({ lang, onBack }: ProPassViewProps) {
  const isKn = lang === 'kn';
  const hasProPass = useProPassEntitlement();
  const [receipt, setReceipt] = useState<SubscriptionReceipt | null>(() => loadLocalSubscription());

  const benefits = isKn
    ? [
          'ಅನ್‌ಲಿಮಿಟೆಡ್ ಕೋರ್ಟ್-ರೆಡಿ PDF & DOCX ಕರಡುಗಳು',
          'ಸಂಪೂರ್ಣ Notice X-Ray / Contract Red-Flag PDF ವರದಿಗಳು',
          'BSA Sec. 63 ಕೋರ್ಟ್ ಬೈಂಡರ್ & Vault Summary PDF'
      ]
    : [
          'Unlimited Court-Ready PDF & DOCX Drafts',
          'Full Notice X-Ray / Contract Red-Flag PDF Reports',
          'BSA Sec. 63 Court Binder & Vault Summary PDF'
      ];

  return (
    <FullScreenSpokeView
      lang={lang}
      title={isKn ? `ನ್ಯಾಯ ದೇವತೆ Pro — ₹${ANNUAL_PLAN_INR}` : `Nyaya Devate Pro — ₹${ANNUAL_PLAN_INR}`}
      onBack={onBack}
      className="pro-pass-view"
    >
      <div className="w-full max-w-md mx-auto py-1 sm:py-3 min-w-0">
        <section className="nd-modal-card surface-panel w-full max-w-full overflow-x-hidden p-4 sm:p-6 space-y-4 min-w-0">
          {/* Crisp Price Header */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-baseline justify-center gap-1.5">
              <span className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gold-300 leading-none">
                ₹{ANNUAL_PLAN_INR}
              </span>
              <span className="text-xs sm:text-sm font-semibold text-slateMuted">
                {isKn ? '/ 1 ವರ್ಷ' : '/ 1 Year'}
              </span>
            </div>

            <div className="flex justify-center">
              <span className="inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-full bg-gold-500/15 border border-gold-400/40 text-gold-200 text-[11px] sm:text-xs font-bold leading-snug text-pretty">
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {isKn
                    ? 'ಒಮ್ಮೆ ಮಾತ್ರ • 1 ವರ್ಷದ Pro • ಗರಿಷ್ಠ 2 ಡಿವೈಸ್‌ಗಳಲ್ಲಿ ಬಳಸಿ (1 ಫೋನ್ + 1 ಕಂಪ್ಯೂಟರ್) • Auto-Debit ಇಲ್ಲ'
                    : 'One-time • 1-Year Pro • Use on up to 2 Devices (1 Phone + 1 Computer) • No Auto-Debit'}
                </span>
              </span>
            </div>
          </div>

          {/* Maximum 3 Concise Benefits */}
          {!hasProPass && (
            <div className="space-y-3">
              <p className="rounded-xl border border-emerald-700 bg-emerald-50 px-3.5 py-3 text-xs sm:text-sm font-bold leading-snug text-emerald-950 break-words">
                {isKn
                  ? 'ಉಚಿತ: ಕಾನೂನು ಅರಿವು, ಕ್ಯಾಲ್ಕುಲೇಟರ್, ಮೂಲ ವಾಲ್ಟ್ & ಅರ್ಜಿ ಭಾಗಶಃ ಪ್ರಿವ್ಯೂ'
                  : 'Free: Legal awareness, calculators, basic Vault & partial draft preview'}
              </p>
              <ul className="space-y-2 rounded-2xl bg-navy-950/85 border border-gold-300/40 p-3.5">
                {benefits.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-ivory/95 leading-snug"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="min-w-0 break-words">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-center text-xs font-extrabold text-gold-200">
                {isKn
                  ? '₹99 Pro (1 ವರ್ಷ • ಗರಿಷ್ಠ 2 ಡಿವೈಸ್)'
                  : '₹99 Pro (1 year • maximum 2 devices)'}
              </p>
            </div>
          )}

          {/* Ultra-Clean UPI-First Checkout / Active Pro Status Card / Collapsed Restore */}
          <RazorpayCheckoutBox
            lang={lang}
            serverVerified={hasProPass}
            receipt={receipt}
            onVerifiedPass={(verified) => setReceipt(verified)}
            onAutoReturn={onBack}
            showInlineRestore
          />
        </section>
      </div>
    </FullScreenSpokeView>
  );
}
