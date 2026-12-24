import { useState, type FormEvent } from 'react';
import { RazorpayCheckoutBox } from './RazorpayCheckoutBox';
import {
  CheckCircle2,
  Copy,
  CreditCard,
  KeyRound,
  Lock,
  Mail,
  Printer,
  Receipt,
  ShieldCheck,
  Sparkles,
  Trash2
} from 'lucide-react';
import type { Lang } from '../i18n/config';
import { CollapsibleSection } from './CollapsibleSection';
import { verifySignedEntitlementToken } from '../utils/entitlementToken';
import {
  ANNUAL_PLAN_INR,
  SUPPORT_EMAIL,
  buildReceiptText,
  buildSupportEmailLink,
  clearLocalSubscription,
  createReceiptFromSignedPayload,
  createSubscriptionReceipt,
  hasVerifiedServerEntitlement,
  isSubscriptionActive,
  loadLocalSubscription,
  saveLocalSubscription,
  validatePaymentReference,
  type PaymentProvider,
  type SubscriptionReceipt
} from '../utils/subscriptionManager';

const INPUT_CLS =
  'w-full rounded-xl bg-navy-950/85 border border-gold-500/25 px-3 py-2 text-xs text-ivory placeholder:text-slateMuted/70 focus:outline-none focus:border-gold-400';

export function SubscriptionBillingPanel({ lang }: { lang: Lang }) {
  const isKn = lang === 'kn';
  const [receipt, setReceipt] = useState<SubscriptionReceipt | null>(() => loadLocalSubscription());
  const [mode, setMode] = useState<'signed_token' | 'local_receipt'>('signed_token');
  const [signedTokenInput, setSignedTokenInput] = useState('');
  const [holderName, setHolderName] = useState('');
  const [holderEmail, setHolderEmail] = useState('');
  const [provider, setProvider] = useState<PaymentProvider>('razorpay');
  const [paymentRef, setPaymentRef] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [verifyingToken, setVerifyingToken] = useState(false);
  const [copied, setCopied] = useState(false);

  const serverVerified = hasVerifiedServerEntitlement(receipt);
  const localActive = isSubscriptionActive(receipt);

  const handleVerifySignedToken = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setVerifyingToken(true);
    try {
      const res = await verifySignedEntitlementToken(signedTokenInput);
      if (!res.valid || !res.payload) {
        setErrorMsg(isKn ? res.errorKn ?? 'ತಪ್ಪಾದ Pass Key.' : res.errorEn ?? 'Invalid Pass Key.');
        return;
      }
      const verified = createReceiptFromSignedPayload(res.payload, signedTokenInput);
      saveLocalSubscription(verified);
      setReceipt(verified);
    } finally {
      setVerifyingToken(false);
    }
  };

  const handleLocalReceipt = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!holderName.trim()) {
      setErrorMsg(isKn ? 'ರಸೀದಿಗಾಗಿ ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರು ನಮೂದಿಸಿ.' : 'Enter your full name for the digital receipt.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(holderEmail.trim())) {
      setErrorMsg(isKn ? 'ಮಾನ್ಯ ಇಮೇಲ್ ವಿಳಾಸ ನಮೂದಿಸಿ.' : 'Enter a valid email address.');
      return;
    }
    const refCheck = validatePaymentReference(paymentRef, provider);
    if (!refCheck.valid) {
      setErrorMsg(isKn ? refCheck.errorKn ?? 'ತಪ್ಪಾದ ಪಾವತಿ ID.' : refCheck.errorEn ?? 'Invalid payment reference.');
      return;
    }

    const next = createSubscriptionReceipt({
      holderName,
      holderEmail,
      provider,
      paymentRef: refCheck.normalizedRef,
      isDemo: false,
      verificationTier: 'LOCAL_UNVERIFIED'
    });
    saveLocalSubscription(next);
    setReceipt(next);
  };

  const handleDemoPreview = () => {
    setErrorMsg(null);
    const demo = createSubscriptionReceipt({
      holderName: holderName.trim() || (isKn ? 'ಡೆಮೊ ಸದಸ್ಯರು (ಕರ್ನಾಟಕ)' : 'Demo Member (Karnataka)'),
      holderEmail: holderEmail.trim() || 'member@nyayadevate.in',
      provider: 'razorpay',
      paymentRef: 'pay_DemoNyaya2026',
      isDemo: true,
      verificationTier: 'DEMO_PREVIEW'
    });
    saveLocalSubscription(demo);
    setReceipt(demo);
  };

  const handleCopyReceipt = async () => {
    if (!receipt) return;
    try {
      await navigator.clipboard.writeText(buildReceiptText(receipt, lang));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback
    }
  };

  const handleClear = () => {
    clearLocalSubscription();
    setReceipt(null);
    setErrorMsg(null);
  };

  const badgeText = serverVerified
    ? isKn
      ? `ದೃಢೀಕೃತ ಪಾಸ್ ✓ (${receipt?.validUntilIso.slice(0, 10)})`
      : `Verified Pass ✓ (${receipt?.validUntilIso.slice(0, 10)})`
    : localActive
      ? isKn
        ? 'ಸ್ಥಳೀಯ ರಸೀದಿ ಪ್ರಿವ್ಯೂ'
        : 'Local Receipt Preview'
      : isKn
        ? '₹0 ಉಚಿತ ಆವೃತ್ತಿ'
        : '₹0 Free Tier';

  const badgeCls = serverVerified
    ? 'bg-emerald-500/15 border-emerald-400/45 text-emerald-200'
    : localActive
      ? 'bg-amber-500/15 border-amber-400/45 text-amber-200'
      : 'bg-navy-950/80 border-gold-500/30 text-gold-200';

  return (
    <CollapsibleSection
      id="subscription-verify-receipt"
      lang={lang}
      icon={<CreditCard className="w-4 h-4 text-gold-300" />}
      title={
        isKn
          ? `₹${ANNUAL_PLAN_INR}/ವರ್ಷ ಪಾಸ್ — ಸಹಿ ದೃಢೀಕರಣ (Signed Pass Key) & ಡಿಜಿಟಲ್ ರಸೀದಿ`
          : `₹${ANNUAL_PLAN_INR}/Year Pass — Cryptographic Pass Key Verification & Digital Receipt`
      }
      subtitle={
        isKn
          ? 'ECDSA P-256 ಸಹಿ ಇರುವ Pass Key (NDT1...) ಮೂಲಕ 100% ಆಫ್‌ಲೈನ್ ಪಾಸ್ ಸಕ್ರಿಯಗೊಳಿಸಿ ಅಥವಾ ಸ್ಥಳೀಯ ರಸೀದಿ ಪ್ರಿವ್ಯೂ ನೋಡಿ.'
          : 'Activate your 365-day pass offline with a server-signed ECDSA P-256 Pass Key (NDT1...) or generate a local receipt preview.'
      }
      badge={badgeText}
      badgeClassName={badgeCls}
    >
      <div className="grid lg:grid-cols-2 gap-5">
        <div className="no-print rounded-2xl bg-navy-950/65 border border-ivory/10 p-4 space-y-3.5">
                    <div id="free-vs-paid-compare" className="grid sm:grid-cols-2 gap-2.5 text-[11.5px]">
            <div className="rounded-xl bg-navy-900/80 border border-ivory/15 p-3 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-ivory">{isKn ? '₹0 ಉಚಿತ ಆವೃತ್ತಿ' : '₹0 Free Tier'}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 font-semibold">
                  {isKn ? 'ಸದಾ ಉಚಿತ' : 'Always Free'}
                </span>
              </div>
              <ul className="space-y-1 text-slateMuted leading-snug">
                <li>• {isKn ? 'ಎಲ್ಲಾ ಕಾನೂನು ಗೈಡ್‌ಗಳು & BNS/BNSS/BSA ಕನ್ವರ್ಟರ್' : 'All legal guides & BNS/BNSS/BSA converter'}</li>
                <li>• {isKn ? '500 ಪದಕೋಶ & 5 ಉಚಿತ ಕ್ಯಾಲ್ಕುಲೇಟರ್‌ಗಳು' : '500-term glossary & 5 free calculators'}</li>
                <li>• {isKn ? '11 ದಾಖಲೆಗಳ ಸ್ಕ್ರೀನ್ ಪ್ರಿವ್ಯೂ & DLSA ಸಹಾಯವಾಣಿ' : '11 draft previews & Karnataka DLSA helplines'}</li>
              </ul>
            </div>

            <div className="rounded-xl bg-gold-500/10 border border-gold-400/45 p-3 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-gold-300">{isKn ? `₹${ANNUAL_PLAN_INR}/ವರ್ಷ ಪಾಸ್` : `₹${ANNUAL_PLAN_INR}/Year Pass`}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-gold-500/20 text-gold-200 font-semibold">
                  {isKn ? '365 ದಿನ' : '365 Days'}
                </span>
              </div>
              <ul className="space-y-1 text-ivory/90 leading-snug">
                <li>• {isKn ? 'ಕೋರ್ಟ್-ರೆಡಿ Word (.DOCX) & ಕ್ಲೀನ್ PDF ರಫ್ತು' : 'Court-ready Word (.DOCX) & clean PDF export'}</li>
                <li>• {isKn ? 'WhatsApp ಸಾಕ್ಷ್ಯ ಫಾರ್ಮ್ಯಾಟರ್ (BSA 63) & Notice X-Ray' : 'WhatsApp Evidence Formatter (BSA 63) & Notice X-Ray'}</li>
                <li>• {isKn ? 'ಅನಿಯಮಿತ ಕೇಸ್ ವಾಲ್ಟ್, Case PDF & AIBE 50 ಮಾಕ್ ಟೆಸ್ಟ್' : 'Unlimited Case Vault, Case PDF & AIBE 50 mock tests'}</li>
              </ul>
            </div>
          </div>
          <RazorpayCheckoutBox
            lang={lang}
            serverVerified={serverVerified}
            onVerifiedPass={(verified, token) => {
              setReceipt(verified);
              setSignedTokenInput(token);
              setErrorMsg(null);
            }}
          />
          {/* Verification Mode Switch */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setMode('signed_token');
                setErrorMsg(null);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                mode === 'signed_token'
                  ? 'bg-emerald-500/20 border-emerald-400/55 text-emerald-200'
                  : 'bg-navy-900 border-ivory/15 text-slateMuted hover:text-ivory'
              }`}
            >
              <KeyRound className="w-3.5 h-3.5" />
              {isKn ? '1. ಸಹಿ ಇರುವ Pass Key (NDT1)' : '1. Signed Pass Key (NDT1)'}
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('local_receipt');
                setErrorMsg(null);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                mode === 'local_receipt'
                  ? 'bg-gold-500/20 border-gold-400/55 text-gold-200'
                  : 'bg-navy-900 border-ivory/15 text-slateMuted hover:text-ivory'
              }`}
            >
              <Receipt className="w-3.5 h-3.5" />
              {isKn ? '2. ಸ್ಥಳೀಯ ರಸೀದಿ / ಡೆಮೊ' : '2. Local Receipt / Demo'}
            </button>
          </div>

          {mode === 'signed_token' ? (
            <form onSubmit={handleVerifySignedToken} className="space-y-3">
              <div className="rounded-xl bg-navy-900/85 border border-emerald-500/25 p-3 text-[11px] text-ivory/85 flex items-start gap-2 leading-relaxed">
                <Lock className="w-3.5 h-3.5 text-emerald-300 shrink-0 mt-0.5" />
                <span>
                  {isKn
                    ? 'Razorpay / Cashfree ಪಾವತಿ ದೃಢೀಕರಣದ ನಂತರ ಸಿಗುವ NDT1... Pass Key ಅನ್ನು ಇಲ್ಲಿ ಪೇಸ್ಟ್ ಮಾಡಿ. ಬ್ರೌಸರ್‌ನಲ್ಲೇ ECDSA P-256 ಸಹಿ ತಪಾಸಣೆಯಾಗುತ್ತದೆ — ನಕಲಿ Payment ID ಗೆ ಪಾಸ್ ಸಕ್ರಿಯವಾಗುವುದಿಲ್ಲ.'
                    : 'Paste the NDT1... Pass Key issued after Razorpay/Cashfree confirmation. Signature is verified locally via ECDSA P-256 — spoofed IDs cannot activate a pass.'}
                </span>
              </div>

              <label className="block space-y-1 text-xs">
                <span className="text-gold-300 font-semibold">
                  {isKn ? 'ಅಧಿಕೃತ Signed Pass Key (NDT1...)' : 'Official Signed Pass Key (NDT1...)'}
                </span>
                <textarea
                  rows={3}
                  className={`${INPUT_CLS} font-mono`}
                  placeholder="NDT1.eyJ2IjoxLCJyY3B0IjoiTkQtMjAyNy0..."
                  value={signedTokenInput}
                  onChange={(e) => setSignedTokenInput(e.target.value)}
                />
              </label>

              {errorMsg && (
                <p className="text-xs text-rose-300 bg-rose-950/35 border border-rose-500/40 rounded-xl px-3 py-2">
                  {errorMsg}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="submit"
                  disabled={verifyingToken}
                  className="btn-gold-luxury px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {verifyingToken
                    ? isKn
                      ? 'ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...'
                      : 'Verifying Signature...'
                    : isKn
                      ? 'Pass Key ದೃಢೀಕರಿಸಿ'
                      : 'Verify Signed Pass Key'}
                </button>
                <button
                  type="button"
                  onClick={handleDemoPreview}
                  className="px-3.5 py-2 rounded-xl bg-navy-900 border border-gold-500/35 hover:border-gold-400 text-gold-200 text-xs font-semibold inline-flex items-center gap-1.5 transition"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  {isKn ? 'ಡೆಮೊ ರಸೀದಿ ನೋಡಿ' : 'Preview Demo Receipt'}
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleLocalReceipt} className="space-y-3">
              <div className="grid sm:grid-cols-2 gap-3">
                <label className="space-y-1 text-xs">
                  <span className="text-gold-300 font-semibold">{isKn ? 'ಪೂರ್ಣ ಹೆಸರು (ರಸೀದಿಗಾಗಿ)' : 'Full Name (for Receipt)'}</span>
                  <input
                    type="text"
                    className={INPUT_CLS}
                    placeholder={isKn ? 'ಉದಾ: ವಿಶ್ವನಾಥ ಶರ್ಮಾ' : 'e.g., Ramesh Kumar'}
                    value={holderName}
                    onChange={(e) => setHolderName(e.target.value)}
                  />
                </label>
                <label className="space-y-1 text-xs">
                  <span className="text-gold-300 font-semibold">{isKn ? 'ಇಮೇಲ್ ವಿಳಾಸ' : 'Email Address'}</span>
                  <input
                    type="email"
                    className={INPUT_CLS}
                    placeholder="name@example.com"
                    value={holderEmail}
                    onChange={(e) => setHolderEmail(e.target.value)}
                  />
                </label>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <label className="space-y-1 text-xs">
                  <span className="text-gold-300 font-semibold">{isKn ? 'ಪಾವತಿ ವಿಧಾನ' : 'Payment Method'}</span>
                  <select
                    className={INPUT_CLS}
                    value={provider}
                    onChange={(e) => setProvider(e.target.value as PaymentProvider)}
                  >
                    <option value="razorpay">Razorpay (pay_... / order_...)</option>
                    <option value="cashfree">Cashfree (CF...)</option>
                    <option value="upi_utr">{isKn ? 'UPI / ಬ್ಯಾಂಕ್ 12-ಅಂಕಿಯ UTR' : 'UPI / Bank 12-Digit UTR'}</option>
                  </select>
                </label>
                <label className="space-y-1 text-xs">
                  <span className="text-gold-300 font-semibold">{isKn ? 'Payment ID / UTR ಸಂಖ್ಯೆ' : 'Payment ID / UTR Number'}</span>
                  <input
                    type="text"
                    className={INPUT_CLS}
                    placeholder={
                      provider === 'razorpay'
                        ? 'pay_Nyaya202601'
                        : provider === 'cashfree'
                          ? 'CF2026121901'
                          : '435412345678'
                    }
                    value={paymentRef}
                    onChange={(e) => setPaymentRef(e.target.value)}
                  />
                </label>
              </div>

              {errorMsg && (
                <p className="text-xs text-rose-300 bg-rose-950/35 border border-rose-500/40 rounded-xl px-3 py-2">
                  {errorMsg}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="submit"
                  className="btn-gold-luxury px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <Receipt className="w-3.5 h-3.5" />
                  {isKn ? 'ಸ್ಥಳೀಯ ರಸೀದಿ ತಯಾರಿಸಿ' : 'Generate Local Receipt'}
                </button>
                <button
                  type="button"
                  onClick={handleDemoPreview}
                  className="px-3.5 py-2 rounded-xl bg-navy-900 border border-gold-500/35 hover:border-gold-400 text-gold-200 text-xs font-semibold inline-flex items-center gap-1.5 transition"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  {isKn ? 'ಡೆಮೊ ರಸೀದಿ ನೋಡಿ' : 'Preview Demo Receipt'}
                </button>
              </div>
            </form>
          )}

          <p className="text-[11px] text-slateMuted leading-relaxed pt-1">
            {isKn
              ? `ಪಾವತಿ ಕಟ್ ಆಗಿ Pass Key ಬರದಿದ್ದರೆ Payment ID ಯೊಂದಿಗೆ ${SUPPORT_EMAIL} ಗೆ ಮೇಲ್ ಮಾಡಿ — 48 ಗಂಟೆಗಳಲ್ಲಿ ಪರಿಹರಿಸಲಾಗುತ್ತದೆ.`
              : `If debited without receiving a Pass Key, email your Payment ID to ${SUPPORT_EMAIL} for resolution within 48 hours.`}
          </p>
        </div>

        {/* Receipt & Verification Status Card */}
        <div className="rounded-2xl bg-navy-950/80 border border-gold-500/30 p-4 sm:p-5 flex flex-col justify-between gap-4">
          {receipt ? (
            <>
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-ivory/10">
                  <div className="flex items-center gap-2 text-gold-300 font-bold text-xs sm:text-sm">
                    <Receipt className="w-4 h-4" />
                    <span>{isKn ? 'ಅಧಿಕೃತ ಡಿಜಿಟಲ್ ರಸೀದಿ' : 'Official Digital Receipt'}</span>
                  </div>
                  <span
                    className={`text-[11px] font-mono px-2 py-0.5 rounded-md ${
                      serverVerified
                        ? 'bg-emerald-500/20 text-emerald-200'
                        : 'bg-amber-500/20 text-amber-200'
                    }`}
                  >
                    {receipt.receiptNo}
                    {serverVerified
                      ? ' • SIGNED ✓'
                      : receipt.isDemo
                        ? ' • DEMO'
                        : ' • LOCAL'}
                  </span>
                </div>

                <dl className="grid grid-cols-2 gap-x-3 gap-y-2 text-xs">
                  <div>
                    <dt className="text-slateMuted text-[11px]">{isKn ? 'ಸದಸ್ಯರು' : 'Member'}</dt>
                    <dd className="text-ivory font-semibold break-words">{receipt.holderName}</dd>
                  </div>
                  <div>
                    <dt className="text-slateMuted text-[11px]">{isKn ? 'ಇಮೇಲ್' : 'Email'}</dt>
                    <dd className="text-ivory/90 break-all">{receipt.holderEmail}</dd>
                  </div>
                  <div>
                    <dt className="text-slateMuted text-[11px]">{isKn ? 'ಮೊತ್ತ' : 'Amount Paid'}</dt>
                    <dd className="text-emerald-300 font-bold">₹{receipt.amountInr}.00 INR</dd>
                  </div>
                  <div>
                    <dt className="text-slateMuted text-[11px]">{isKn ? 'ಪಾವತಿ Ref' : 'Payment Ref'}</dt>
                    <dd className="text-gold-200 font-mono break-all">{receipt.paymentRef}</dd>
                  </div>
                  <div>
                    <dt className="text-slateMuted text-[11px]">{isKn ? 'ಜಾರಿ ದಿನಾಂಕ' : 'Issued Date'}</dt>
                    <dd className="text-ivory/90 font-mono">{receipt.issuedAtIso.slice(0, 10)}</dd>
                  </div>
                  <div>
                    <dt className="text-slateMuted text-[11px]">{isKn ? 'ಮಾನ್ಯತೆ ಅವಧಿ' : 'Valid Until'}</dt>
                    <dd className="text-emerald-300 font-mono font-semibold">{receipt.validUntilIso.slice(0, 10)}</dd>
                  </div>
                </dl>

                <div className="rounded-xl bg-navy-900/90 border border-ivory/10 p-2.5 text-[11px] text-slateMuted flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                  <span>
                    {serverVerified
                      ? isKn
                        ? 'ಸರ್ವರ್ ಕ್ರಿಪ್ಟೋಗ್ರಾಫಿಕ್ ಸಹಿ ದೃಢಪಟ್ಟಿದೆ. ಇದು ಸಾಫ್ಟ್‌ವೇರ್ ಶುಲ್ಕ ಮಾತ್ರ — ಕಾನೂನು ಸಲಹೆ ಅಲ್ಲ (BCI Rule 36).'
                        : 'Server ECDSA signature verified. Software pass only — not legal advice or advocate fee (BCI Rule 36).'
                      : isKn
                        ? 'ಸ್ಥಳೀಯ ರಸೀದಿ ಪ್ರಿವ್ಯೂ ಮಾತ್ರ — ಪೂರ್ಣ ಪಾಸ್ ಸಕ್ರಿಯಗೊಳ್ಳಲು ಸರ್ವರ್ ಸಹಿ ಇರುವ NDT1 Pass Key ಅಗತ್ಯ (BCI Rule 36).'
                        : 'Local receipt preview only — server-signed NDT1 Pass Key is required for verified paid entitlement (BCI Rule 36).'}
                  </span>
                </div>
              </div>

              <div className="no-print flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gold-500/20 border border-gold-400/50 text-gold-200 text-xs font-semibold hover:bg-gold-500/30 transition"
                >
                  <Printer className="w-3.5 h-3.5" />
                  {isKn ? 'ರಸೀದಿ ಪ್ರಿಂಟ್ / PDF' : 'Print / Save PDF'}
                </button>
                <button
                  type="button"
                  onClick={handleCopyReceipt}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-navy-900 border border-ivory/20 text-ivory/90 text-xs font-semibold hover:border-gold-400/50 transition"
                >
                  <Copy className="w-3.5 h-3.5" />
                  {copied ? (isKn ? 'ಕಾಪಿ ಆಗಿದೆ ✓' : 'Copied ✓') : isKn ? 'ಕಾಪಿ ಮಾಡಿ' : 'Copy Text'}
                </button>
                <a
                  href={buildSupportEmailLink(receipt, lang)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-navy-900 border border-emerald-500/35 text-emerald-300 text-xs font-semibold hover:bg-navy-800 transition"
                >
                  <Mail className="w-3.5 h-3.5" />
                  {isKn ? 'ಸಪೋರ್ಟ್ ಮೇಲ್' : 'Support Email'}
                </a>
                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-navy-900 border border-rose-500/30 text-rose-300 text-xs hover:bg-rose-950/30 transition"
                  aria-label={isKn ? 'ರಸೀದಿ ತೆರವುಗೊಳಿಸಿ' : 'Clear local receipt'}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center py-6 space-y-2.5">
              <Receipt className="w-8 h-8 text-gold-400/70" />
              <p className="text-xs font-semibold text-ivory">
                {isKn
                  ? 'ನಿಮ್ಮ ದೃಢೀಕೃತ ಪಾಸ್ & ಡಿಜಿಟಲ್ ರಸೀದಿ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ'
                  : 'Your Verified Pass & Printable Receipt Appear Here'}
              </p>
              <p className="text-[11px] text-slateMuted max-w-sm leading-relaxed">
                {isKn
                  ? 'ಎಡಭಾಗದಲ್ಲಿ ಸಹಿ ಇರುವ NDT1 Pass Key ನಮೂದಿಸಿ ಅಥವಾ “ಡೆಮೊ ರಸೀದಿ ನೋಡಿ” ಒತ್ತಿ.'
                  : 'Paste a signed NDT1 Pass Key on the left or click "Preview Demo Receipt" to inspect the layout.'}
              </p>
              <a
                href={buildSupportEmailLink(null, lang)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-navy-900 border border-gold-500/30 text-gold-200 text-xs font-semibold"
              >
                <Mail className="w-3.5 h-3.5" />
                {SUPPORT_EMAIL}
              </a>
            </div>
          )}
        </div>
      </div>
    </CollapsibleSection>
  );
}