import { FullScreenSpokeView } from './FullScreenSpokeView';
import { SubscriptionBillingPanel } from './SubscriptionBillingPanel';
import { CollapsibleSectionProvider } from './CollapsibleSection';
import type { Lang } from '../i18n/config';

interface ProPassViewProps {
  lang: Lang;
  onBack: () => void;
}

export function ProPassView({ lang, onBack }: ProPassViewProps) {
  const isKn = lang === 'kn';
  const freeFeatures = isKn
    ? [
        'ಕಾನೂನು ಅರಿವು ಮತ್ತು ಮಾರ್ಗದರ್ಶಿಗಳು',
        '31 ಜಿಲ್ಲಾ ಕೋರ್ಟ್ ಲಿಂಕ್‌ಗಳು',
        'ಅಧ್ಯಯನ ಕೇಂದ್ರ ಮತ್ತು ಎಲ್ಲಾ ಕ್ಯಾಲ್ಕುಲೇಟರ್‌ಗಳು',
        'ನೋಟಿಸ್/ಕರಾರುಗಳ ಪ್ರಾಥಮಿಕ ಪರಿಶೀಲನೆ'
      ]
    : [
        'Legal awareness and guides',
        'Links to all 31 district courts',
        'Study hub and all calculators',
        'Preliminary notice and contract checks'
      ];
  const proFeatures = isKn
    ? [
        'ಅನಿಯಮಿತ, ವಾಟರ್‌ಮಾರ್ಕ್-ರಹಿತ ಕೋರ್ಟ್-ರೆಡಿ DOCX/PDF ಅರ್ಜಿ ಕರಡುಗಳು',
        'ಲೀಗಲ್ ನೋಟಿಸ್ X-Ray ಮತ್ತು ಕರಾರು Red-Flag ಪೂರ್ಣ PDF ವರದಿಗಳು',
        'BSA Sec. 63 ಸಾಕ್ಷ್ಯಕ್ಕಾಗಿ Court Binder PDF ಪ್ಯಾಕೇಜ್'
      ]
    : [
        'Unlimited, watermark-free, court-ready DOCX/PDF application drafts',
        'Full PDF reports for Legal Notice X-Ray and Contract Red-Flag checks',
        'Court Binder PDF package for BSA Sec. 63 evidence'
      ];

  return (
    <FullScreenSpokeView
      lang={lang}
      title={isKn ? 'ನ್ಯಾಯ ದೇವತೆ Pro — ₹99' : 'Nyaya Devate Pro — ₹99'}
      onBack={onBack}
      className="pro-pass-view"
    >
      <div className="space-y-5">
        <section className="surface-panel p-4 sm:p-6 space-y-2">
          <h2 className="text-lg sm:text-xl font-bold text-gold-300">
            {isKn ? 'ಉಚಿತವೇನು, Pro ನಲ್ಲಿ ಏನು ಸಿಗುತ್ತದೆ?' : 'What is free, and what Pro adds'}
          </h2>
          <p className="text-sm text-slateMuted leading-relaxed">
            {isKn
              ? 'ಮುಖ್ಯ ಕಾನೂನು ಅರಿವು ಉಚಿತ. Pro ಪಾಸ್ ವಾರ್ಷಿಕ ₹99ರ ಒಮ್ಮೆ ಪಾವತಿಯ ಸಾಫ್ಟ್‌ವೇರ್ ಸೌಲಭ್ಯ.'
              : 'Core legal awareness is free. Pro is an optional ₹99 annual software pass with a one-time payment.'}
          </p>
        </section>

        <div className="grid sm:grid-cols-2 gap-3">
          <section className="rounded-2xl bg-navy-900 border border-emerald-500/35 p-4 sm:p-5 space-y-3">
            <div>
              <h3 className="font-bold text-emerald-300">
                {isKn ? 'ಉಚಿತ (₹0 — ಲಾಗಿನ್ ಬೇಡ)' : 'Free (₹0 — no login required)'}
              </h3>
            </div>
            <ul className="space-y-2 text-sm text-ivory/90 leading-relaxed">
              {freeFeatures.map((feature) => <li key={feature}>• {feature}</li>)}
            </ul>
          </section>

          <section className="rounded-2xl bg-gold-500/10 border border-gold-400/45 p-4 sm:p-5 space-y-3">
            <h3 className="font-bold text-gold-300">
              {isKn ? 'ನ್ಯಾಯ ದೇವತೆ Pro (₹99/ವರ್ಷ)' : 'Nyaya Devate Pro (₹99/year)'}
            </h3>
            <ul className="space-y-2 text-sm text-ivory/90 leading-relaxed">
              {proFeatures.map((feature) => <li key={feature}>• {feature}</li>)}
            </ul>
          </section>
        </div>

        <CollapsibleSectionProvider>
          <SubscriptionBillingPanel lang={lang} defaultOpen />
        </CollapsibleSectionProvider>
      </div>
    </FullScreenSpokeView>
  );
}
