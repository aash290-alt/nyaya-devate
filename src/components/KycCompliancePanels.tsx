import {
  AlertTriangle,
  CheckCircle2,
  CreditCard,
  FileText,
  Mail,
  RefreshCw,
  ShieldCheck
} from 'lucide-react';
import type { Lang } from '../i18n/config';

export const KYC_SUPPORT_EMAIL = 'nyayadevate@gmail.com';
export const ANNUAL_SUBSCRIPTION_INR = 99;

export function KycCompliancePanels({ lang }: { lang: Lang }) {
  const isKn = lang === 'kn';

  const jumpLinks = [
    { id: 'not-legal-advice', kn: 'ಇದು ಕಾನೂನು ಸಲಹೆ ಅಲ್ಲ', en: 'Not Legal Advice' },
    { id: 'pricing-plans', kn: 'ದರ ಪಟ್ಟಿ (₹99/ವರ್ಷ)', en: 'Pricing (₹99/yr)' },
    { id: 'refund-delivery', kn: 'ಮರುಪಾವತಿ & ರದ್ದತಿ ನೀತಿ', en: 'Refund & Delivery' },
    { id: 'grievance-support', kn: 'ಕುಂದುಕೊರತೆ & ಸಂಪರ್ಕ', en: 'Grievance & Support' }
  ];

  return (
    <div className="space-y-6">
      {/* Quick Jump Bar for Payment Gateway KYC & Citizens */}
      <div className="flex flex-wrap items-center gap-2">
        {jumpLinks.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="px-3 py-1.5 rounded-xl bg-navy-900/90 border border-gold-500/30 hover:border-gold-400 text-gold-200 text-xs font-semibold transition"
          >
            {isKn ? item.kn : item.en}
          </a>
        ))}
      </div>

      {/* 1. STANDALONE MANDATORY "NOT LEGAL ADVICE" DISCLAIMER (BCI RULE 36) */}
      <section
        id="not-legal-advice"
        aria-label={isKn ? 'ಇದು ಕಾನೂನು ಸಲಹೆ ಅಲ್ಲ' : 'Not Legal Advice Disclaimer'}
        className="surface-panel border-amber-500/45 bg-amber-950/15 p-5 sm:p-6 space-y-3"
      >
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-400/40 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5 text-amber-300" />
          </div>
          <div className="space-y-1 min-w-0">
            <h3 className="text-sm sm:text-base font-bold text-amber-200 leading-snug">
              {isKn
                ? 'ಕಡ್ಡಾಯ ಘೋಷಣೆ: ಇದು ಕಾನೂನು ಸಲಹೆ ಅಲ್ಲ (Not Legal Advice — BCI Rule 36)'
                : 'Mandatory Disclaimer: This Is Not Legal Advice (BCI Rule 36 Compliant)'}
            </h3>
            <p className="text-xs sm:text-sm text-ivory/90 leading-relaxed">
              {isKn
                ? 'ನ್ಯಾಯ ದೇವತೆ (NYAYA DEVATE) ಒಂದು ಸ್ವತಂತ್ರ ಸಾರ್ವಜನಿಕ ಕಾನೂನು ಸಾಕ್ಷರತೆ, ದಾಖಲೆ ಫಾರ್ಮ್ಯಾಟಿಂಗ್ ಸಾಫ್ಟ್‌ವೇರ್ ಮತ್ತು ಪರೀಕ್ಷಾ ಅಭ್ಯಾಸ ವೇದಿಕೆಯಾಗಿದೆ. ನಾವು ವಕೀಲರ ಸಂಸ್ಥೆಯಲ್ಲ, ಕಾನೂನು ಪ್ರತಿನಿಧಿತ್ವ ನೀಡುವುದಿಲ್ಲ ಮತ್ತು ಯಾವುದೇ ವಕೀಲರ ಜಾಹೀರಾತು ಅಥವಾ ದಲ್ಲಾಳಿ ಸೇವೆ ನಡೆಸುವುದಿಲ್ಲ.'
                : 'NYAYA DEVATE is an independent public legal-literacy, self-help document formatting software, and exam-study platform. We are not a law firm, do not provide legal representation or bespoke counsel, and do not advertise or solicit clients for advocates.'}
            </p>
          </div>
        </div>

        <ul className="grid sm:grid-cols-2 gap-2.5 text-xs text-slateMuted pt-1">
          <li className="rounded-xl bg-navy-950/60 border border-ivory/10 p-3">
            {isKn
              ? '• ಈ ವೇದಿಕೆ ಬಳಸುವುದರಿಂದ ವಕೀಲ–ಕಕ್ಷಿದಾರ ಸಂಬಂಧ (Advocate–Client Relationship) ಉಂಟಾಗುವುದಿಲ್ಲ.'
              : '• Using this software does not create an Advocate–Client relationship.'}
          </li>
          <li className="rounded-xl bg-navy-950/60 border border-ivory/10 p-3">
            {isKn
              ? '• ಇಲ್ಲಿ ಸಿದ್ಧವಾಗುವ ಕರಡು ದಾಖಲೆಗಳನ್ನು ನ್ಯಾಯಾಲಯ ಅಥವಾ ಕಚೇರಿಗೆ ಸಲ್ಲಿಸುವ ಮುನ್ನ ಅರ್ಹ ವಕೀಲರಿಂದ ಪರಿಶೀಲಿಸಿಕೊಳ್ಳಿ.'
              : '• Verify every drafted template with a qualified advocate before court or statutory filing.'}
          </li>
        </ul>
      </section>

      {/* 2. PRICING & TRANSPARENT SUBSCRIPTION TERMS (₹0 FREE vs ₹99/YEAR PRO SOFTWARE) */}
      <section
        id="pricing-plans"
        className="surface-panel border-gold-500/35 p-5 sm:p-6 space-y-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div className="w-full flex-1 min-w-0 flex items-start gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gold-500/15 border border-gold-400/40 flex items-center justify-center shrink-0">
              <CreditCard className="w-5 h-5 text-gold-300" />
            </div>
            <div className="w-full flex-1 min-w-0">
              <h3 className="text-sm sm:text-base font-bold text-gold-300 leading-[1.65] break-words">
                {isKn
                  ? 'ಪಾರದರ್ಶಕ ದರ ಪಟ್ಟಿ — ಸಾಫ್ಟ್‌ವೇರ್ & ಕಾನೂನು ಅರಿವು ಸದಸ್ಯತ್ವ'
                  : 'Transparent Pricing — Document Software & Legal Literacy Plans'}
              </h3>
              <p className="text-xs text-slateMuted">
                {isKn
                  ? 'ಮುಖ್ಯ ಸಾರ್ವಜನಿಕ ಮಾಹಿತಿ ಶಾಶ್ವತವಾಗಿ ಉಚಿತ • ಪ್ರೀಮಿಯಂ ಸಾಧನಗಳಿಗೆ ವಾರ್ಷಿಕ ₹99 (ತಿಂಗಳಿಗೆ ₹8.25).'
                  : 'Core public legal literacy stays free forever • Optional ₹99/year digital utility software plan.'}
              </p>
            </div>
          </div>
          <span className="self-start shrink-0 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-200 text-xs font-bold">
            {isKn ? '₹99 / ವರ್ಷ (UPI / Card)' : '₹99 / Year (INR)'}
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {/* Free Tier */}
          <div className="rounded-2xl bg-navy-950/65 border border-ivory/15 p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-ivory">
                {isKn ? 'ನಾಗರಿಕ ಉಚಿತ ಆವೃತ್ತಿ' : 'Citizen Free Access'}
              </span>
              <span className="text-sm font-bold text-emerald-300">₹0</span>
            </div>
            <ul className="space-y-1.5 text-xs text-slateMuted">
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  {isKn
                    ? 'ಲಾಗಿನ್ ಇಲ್ಲದೆ ತುರ್ತು ಸಹಾಯವಾಣಿಗಳು (112, 1930, 181, 15100) & 31 ಜಿಲ್ಲೆಗಳ DLSA ಪಟ್ಟಿ'
                    : 'No-login emergency helplines (112, 1930, 181, 15100) & 31-district DLSA directory'}
                </span>
              </li>
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  {isKn
                    ? '16 ಕನ್ನಡ ಕಾನೂನು ಮಾರ್ಗದರ್ಶಿಗಳು, BNS/BNSS/BSA ಪರಿವರ್ತಕ, Forum Triage & 500+ ಶಬ್ದಕೋಶ'
                    : '16 bilingual legal guides, BNS/BNSS/BSA converter, Forum Triage & 500+ glossary'}
                </span>
              </li>
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  {isKn
                    ? 'ಎಲ್ಲಾ ದಾಖಲೆ ವಿಝಾರ್ಡ್‌ಗಳ ಲೈವ್ ಪ್ರಿವ್ಯೂ ಮತ್ತು “ಇಂದಿನ ಕಾನೂನು” ದೈನಂದಿನ ಅರಿವು'
                    : 'Live preview of document wizards and Daily Legal Fact awareness cards'}
                </span>
              </li>
            </ul>
          </div>

          {/* Pro Tier */}
          <div className="rounded-2xl bg-navy-950/80 border border-gold-500/45 p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-gold-300">
                {isKn ? 'ನ್ಯಾಯ ದೇವತೆ ವಾರ್ಷಿಕ ಸದಸ್ಯತ್ವ' : 'Nyaya Devate Annual Utility Plan'}
              </span>
              <span className="text-sm font-bold text-gold-300">
                ₹{ANNUAL_SUBSCRIPTION_INR}/{isKn ? 'ವರ್ಷ' : 'yr'}
              </span>
            </div>
            <ul className="space-y-1.5 text-xs text-ivory/90">
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5" />
                <span>
                  {isKn
                    ? 'ಎಲ್ಲಾ ದ್ವಿಭಾಷಾ ವಿಝಾರ್ಡ್‌ಗಳ ಅನಿಯಮಿತ Editable Word (.docx) & A4 PDF ಡೌನ್‌ಲೋಡ್'
                    : 'Unlimited Editable Word (.docx) & A4 print-ready PDF exports across all wizards'}
                </span>
              </li>
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5" />
                <span>
                  {isKn
                    ? '.nyayavault AES-256 ಖಾಸಗಿ ಕೇಸ್ ವಾಲ್ಟ್, WhatsApp BSA Sec. 63 ಹ್ಯಾಶ್ & 5 ಕ್ಯಾಲ್ಕುಲೇಟರ್‌ಗಳು'
                    : '.nyayavault AES-256 local vault, WhatsApp BSA Sec. 63 hash pack & 5 calculators'}
                </span>
              </li>
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5" />
                <span>
                  {isKn
                    ? 'ಪೂರ್ಣ AIBE Timed Mock Test, 500+ Flashcards ಪ್ರಗತಿ ಟ್ರ್ಯಾಕಿಂಗ್ & ಡಿಜಿಟಲ್ ರಸೀದಿ'
                    : 'Full AIBE timed mock quiz, 500+ flashcards mastery tracking & instant payment receipt'}
                </span>
              </li>
            </ul>
            <p className="text-[11px] text-slateMuted pt-1 border-t border-ivory/10">
              {isKn
                ? 'ಗೌಪ್ಯತೆ ಖಾತರಿ: ಪಾವತಿ ನಂತರವೂ ನಿಮ್ಮ ದಾಖಲೆಗಳು ಮತ್ತು .nyayavault 100% ನಿಮ್ಮ ಸಾಧನದಲ್ಲೇ ಉಳಿಯುತ್ತವೆ; ಸರ್ವರ್‌ನಲ್ಲಿ ಕೇವಲ ಸದಸ್ಯತ್ವದ ಮಾನ್ಯತೆ ದಿನಾಂಕ ಮಾತ್ರ ಇರುತ್ತದೆ.'
                : 'Zero-upload privacy preserved: even for subscribers, all documents and .nyayavault records remain 100% on your device; only membership validity date is tracked.'}
            </p>
          </div>
        </div>
      </section>

      {/* 3. REFUND, CANCELLATION & DIGITAL DELIVERY + GRIEVANCE OFFICER (2-COLUMN) */}
      <div className="grid md:grid-cols-2 gap-6">
        <section
          id="refund-delivery"
          className="surface-panel border-ivory/15 p-5 sm:p-6 space-y-3"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gold-500/15 border border-gold-400/35 flex items-center justify-center shrink-0">
              <RefreshCw className="w-4 h-4 text-gold-300" />
            </div>
            <h3 className="text-sm sm:text-base font-bold text-gold-300">
              {isKn
                ? 'ಮರುಪಾವತಿ, ರದ್ದತಿ & ಡಿಜಿಟಲ್ ವಿತರಣಾ ನೀತಿ'
                : 'Refund, Cancellation & Digital Delivery Policy'}
            </h3>
          </div>

          <ul className="space-y-2 text-xs text-slateMuted leading-relaxed">
            <li>
              <strong className="text-ivory">{isKn ? '100% ಡಿಜಿಟಲ್ ವಿತರಣೆ (No Physical Shipping):' : '100% Digital Access (No Shipping):'}</strong>{' '}
              {isKn
                ? 'ಇದು ಸಂಪೂರ್ಣ ಡಿಜಿಟಲ್ ಸಾಫ್ಟ್‌ವೇರ್ ಸೇವೆ. ಯಶಸ್ವಿ UPI/ಕಾರ್ಡ್ ಪಾವತಿ ದೃಢೀಕರಣವಾದ ತಕ್ಷಣ (ಸಾಮಾನ್ಯವಾಗಿ 1 ನಿಮಿಷದೊಳಗೆ) ಸದಸ್ಯತ್ವ ಸಕ್ರಿಯಗೊಳ್ಳುತ್ತದೆ.'
                : 'This is a purely digital web utility with no physical goods or shipping. Access activates immediately upon payment verification (typically within 1 minute).'}
            </li>
            <li>
              <strong className="text-ivory">{isKn ? '7 ದಿನಗಳ ಮರುಪಾವತಿ ನೀತಿ:' : '7-Day Refund Eligibility:'}</strong>{' '}
              {isKn
                ? 'ಒಂದೇ ಚಂದಾದಾರಿಕೆಗೆ ಎರಡು ಬಾರಿ ಹಣ ಕಟ್ ಆಗಿದ್ದರೆ, ಅಥವಾ ಪಾವತಿ ನಂತರವೂ ತಾಂತ್ರಿಕ ದೋಷದಿಂದ ಸೇವೆ ಸಕ್ರಿಯಗೊಳ್ಳದಿದ್ದರೆ 7 ದಿನಗಳೊಳಗೆ ವಹಿವಾಟು ಸಂಖ್ಯೆ (UTR/Payment ID) ಸಮೇತ ಇಮೇಲ್ ಮಾಡಿ — ದೃಢೀಕರಿಸಿದ 5–7 ಕೆಲಸದ ದಿನಗಳಲ್ಲಿ ಮೂಲ ಬ್ಯಾಂಕ್/UPI ಖಾತೆಗೆ ಪೂರ್ಣ ಮರುಪಾವತಿ ಮಾಡಲಾಗುತ್ತದೆ.'
                : 'For duplicate debits or verified technical non-activation, email us with your Payment ID/UTR within 7 days. Approved refunds are credited back to the original payment method within 5–7 business days.'}
            </li>
            <li>
              <strong className="text-ivory">{isKn ? 'ರದ್ದತಿ & Auto-Debit ಇಲ್ಲ:' : 'Cancellation & No Forced Auto-Debit:'}</strong>{' '}
              {isKn
                ? 'ವಾರ್ಷಿಕ ₹99 ಪ್ಲಾನ್ ಒಮ್ಮೆ ಪಾವತಿಸುವ 365-ದಿನಗಳ ಅವಧಿಯದ್ದಾಗಿದ್ದು, ನಿಮ್ಮ ಅನುಮತಿ ಇಲ್ಲದೆ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಹಣ ಕಟ್ ಆಗುವುದಿಲ್ಲ. ಸಕ್ರಿಯ ಬಳಕೆ ನಂತರದ ಭಾಗಶಃ ಅವಧಿಗೆ ಮರುಪಾವತಿ ಅನ್ವಯಿಸುವುದಿಲ್ಲ.'
                : 'The ₹99 annual plan is a one-time 365-day pass without forced recurring auto-debit. Once digital exports are actively used, partial-period refunds do not apply.'}
            </li>
          </ul>
        </section>

        <section
          id="grievance-support"
          className="surface-panel border-emerald-500/30 p-5 sm:p-6 space-y-3"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-400/35 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4 text-emerald-300" />
            </div>
            <h3 className="text-sm sm:text-base font-bold text-emerald-300">
              {isKn
                ? 'ಕುಂದುಕೊರತೆ ಅಧಿಕಾರಿ & ಪಾವತಿ ಸಪೋರ್ಟ್'
                : 'Grievance Officer & Payment Support'}
            </h3>
          </div>

          <div className="rounded-xl bg-navy-950/70 border border-ivory/10 p-3.5 space-y-2 text-xs">
            <div className="flex items-center gap-2 text-ivory">
              <Mail className="w-4 h-4 text-gold-300 shrink-0" />
              <span className="font-semibold">{isKn ? 'ಅಧಿಕೃತ ಸಪೋರ್ಟ್ & ಕುಂದುಕೊರತೆ ಇಮೇಲ್:' : 'Official Support & Grievance Email:'}</span>
            </div>
            <a
              href={`mailto:${KYC_SUPPORT_EMAIL}`}
              className="inline-block font-mono text-sm text-gold-300 hover:text-gold-200 underline break-all"
            >
              {KYC_SUPPORT_EMAIL}
            </a>
            <div className="text-slateMuted pt-1">
              {isKn
                ? 'ನಿರ್ವಹಣೆ: ವಿಶ್ವನಾಥ್ ಎಸ್.ಎನ್ (Vishwanath S.N) | ವಿಳಾಸ: ಜಿ.ಕೆ.ಎಂ ಹಾಲ್, ವೈಕುಂಠ ಬಾಳಿಗಾ ಕಾಲೇಜು ರಸ್ತೆ ಹತ್ತಿರ, ಶಿವಳ್ಳಿ ಗ್ರಾಮ, ಕುಂಜಿಬೆಟ್ಟು, ಉಡುಪಿ - 576102, ಕರ್ನಾಟಕ | ಇಮೇಲ್ ಸಪೋರ್ಟ್ ಮಾತ್ರ • ಕಾರ್ಯಾವಧಿ: ಸೋಮವಾರ–ಶನಿವಾರ, ಬೆಳಿಗ್ಗೆ 10:00 – ಸಂಜೆ 6:00 IST'
                : 'Operated by: Vishwanath S.N | Address: G.K.M Hall, Near Vaikunta Baliga College Road, Shivalli Village, Kunjibettu, Udupi - 576102, Karnataka | Email-only support • Support Hours: Mon–Sat, 10:00 AM – 6:00 PM IST'}
            </div>
          </div>

          <ul className="space-y-1.5 text-xs text-slateMuted leading-relaxed">
            <li className="flex items-start gap-1.5">
              <FileText className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5" />
              <span>
                {isKn
                  ? 'ಪ್ರತಿ ದೂರು/ಪಾವತಿ ವಿಚಾರಣೆಗೆ 48 ಗಂಟೆಗಳೊಳಗೆ ಪ್ರಾಥಮಿಕ ಪ್ರತಿಕ್ರಿಯೆ ಮತ್ತು 15 ಕೆಲಸದ ದಿನಗಳೊಳಗೆ ಅಂತಿಮ ಇತ್ಯರ್ಥ (DPDP Act, 2023 & Consumer E-Commerce Rules).'
                  : 'Acknowledgement within 48 hours and final resolution within 15 business days under DPDP Act, 2023 & Consumer Protection (E-Commerce) Rules.'}
              </span>
            </li>
            <li className="flex items-start gap-1.5">
              <FileText className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5" />
              <span>
                {isKn
                  ? 'ಪಾವತಿ ಸಮಸ್ಯೆ ಇದ್ದರೆ ನಿಮ್ಮ ನೋಂದಾಯಿತ ಇಮೇಲ್ ಮತ್ತು UPI UTR / Payment ID ಕಳುಹಿಸಿ.'
                  : 'For billing or receipt queries, include your registered email and UPI UTR / Payment ID.'}
              </span>
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}