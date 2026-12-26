import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  KeyRound,
  Laptop,
  Link2,
  Loader2,
  MessageCircle,
  Pause,
  ShieldCheck,
  Smartphone
} from 'lucide-react';
import type { Lang } from '../i18n/config';
import {
  requestRazorpayOrder,
  restoreProPassWithPaymentId,
  restoreProPassWithToken,
  verifyRazorpayCheckout
} from '../utils/proPassClient';
import {
  ANNUAL_PLAN_INR,
  buildProPassMagicLink,
  buildWhatsAppPassShareUrl,
  getActiveProPassSummary,
  loadLocalSubscription,
  type SubscriptionReceipt
} from '../utils/subscriptionManager';

interface RazorpaySuccessResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

interface RazorpayDisplayBlock {
  name: string;
  instruments: Array<{ method: string }>;
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  theme: { color: string };
  config?: {
    display?: {
      blocks?: Record<string, RazorpayDisplayBlock>;
      sequence?: string[];
      preferences?: { show_default_blocks?: boolean };
      hide?: Array<{ method: string }>;
    };
  };
  handler: (response: RazorpaySuccessResponse) => void | Promise<void>;
  modal?: { ondismiss?: () => void };
}

interface RazorpayInstance {
  open: () => void;
  on: (event: string, cb: (resp: { error?: { description?: string } }) => void) => void;
}

type RazorpayCtor = new (options: RazorpayOptions) => RazorpayInstance;

interface RazorpayCheckoutBoxProps {
  lang: Lang;
  serverVerified: boolean;
  receipt?: SubscriptionReceipt | null;
  onVerifiedPass: (receipt: SubscriptionReceipt, token: string) => void;
  onAutoReturn?: () => void;
  showInlineRestore?: boolean;
}

const INPUT_CLS =
  'w-full min-h-[44px] rounded-xl bg-navy-950/90 border border-gold-500/30 px-3.5 py-2.5 text-sm text-ivory placeholder:text-slateMuted/75 focus:outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20';

let razorpayScriptPromise: Promise<boolean> | null = null;

function loadRazorpayCheckoutScript(): Promise<boolean> {
  if (typeof window === 'undefined') return Promise.resolve(false);
  if ((window as unknown as { Razorpay?: RazorpayCtor }).Razorpay) {
    return Promise.resolve(true);
  }
  if (!razorpayScriptPromise) {
    razorpayScriptPromise = new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.async = true;
      script.onload = () =>
        resolve(Boolean((window as unknown as { Razorpay?: RazorpayCtor }).Razorpay));
      script.onerror = () => {
        razorpayScriptPromise = null;
        resolve(false);
      };
      document.body.appendChild(script);
    });
  }
  return razorpayScriptPromise;
}

export function buildUpiFirstRazorpayOptions(params: {
  keyId: string;
  orderId: string;
  amount: number;
  currency: string;
  lang: Lang;
  onDismiss: () => void;
  onSuccess: (response: RazorpaySuccessResponse) => void | Promise<void>;
}): RazorpayOptions {
  const isKn = params.lang === 'kn';
  return {
    key: params.keyId,
    amount: params.amount,
    currency: params.currency,
    name: 'ನ್ಯಾಯ ದೇವತೆ',
    description: `1-Year Pro Pass (365 Days) • ₹${ANNUAL_PLAN_INR}`,
    order_id: params.orderId,
    theme: { color: '#0B1426' },
    config: {
      display: {
        blocks: {
          upi: {
            name: isKn
              ? 'UPI — GPay / PhonePe / Paytm / QR'
              : 'UPI — GPay / PhonePe / Paytm / QR',
            instruments: [{ method: 'upi' }]
          },
          other: {
            name: isKn ? 'ಕಾರ್ಡ್ / ನೆಟ್‌ಬ್ಯಾಂಕಿಂಗ್' : 'Cards / NetBanking',
            instruments: [{ method: 'card' }, { method: 'netbanking' }, { method: 'wallet' }]
          }
        },
        sequence: ['block.upi', 'block.other'],
        preferences: {
          show_default_blocks: false
        },
        hide: [{ method: 'emi' }, { method: 'paylater' }]
      }
    },
    modal: {
      ondismiss: params.onDismiss
    },
    handler: params.onSuccess
  };
}

export function RazorpayCheckoutBox({
  lang,
  serverVerified,
  receipt: receiptProp,
  onVerifiedPass,
  onAutoReturn,
  showInlineRestore = true
}: RazorpayCheckoutBoxProps) {
  const isKn = lang === 'kn';
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeReceipt, setActiveReceipt] = useState<SubscriptionReceipt | null>(
    () => receiptProp ?? loadLocalSubscription()
  );
  const [justUnlocked, setJustUnlocked] = useState(false);
  const [autoReturnPaused, setAutoReturnPaused] = useState(false);
  const [copiedId, setCopiedId] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Collapsed cross-device restore panel state
  const [restoreOpen, setRestoreOpen] = useState(false);
  const [restoreTab, setRestoreTab] = useState<'payment' | 'link'>('payment');
  const [restorePaymentId, setRestorePaymentId] = useState('');
  const [restoreContact, setRestoreContact] = useState('');
  const [restoreLinkInput, setRestoreLinkInput] = useState('');
  const [restoreBusy, setRestoreBusy] = useState(false);
  const [restoreError, setRestoreError] = useState<string | null>(null);

  useEffect(() => {
    if (receiptProp !== undefined) {
      setActiveReceipt(receiptProp);
    }
  }, [receiptProp]);

  // Smooth ~2s auto-return after fresh payment/restore unless paused by the citizen
  useEffect(() => {
    if (!justUnlocked || !onAutoReturn || autoReturnPaused) return;
    const timer = window.setTimeout(() => {
      onAutoReturn();
    }, 2200);
    return () => window.clearTimeout(timer);
  }, [justUnlocked, onAutoReturn, autoReturnPaused]);

  const effectiveReceipt = receiptProp ?? activeReceipt;
  const passSummary = getActiveProPassSummary(effectiveReceipt);
  const isActivePro = serverVerified || Boolean(passSummary);

  const handlePayNow = async () => {
    if (busy) return;
    setError(null);
    setBusy(true);

    try {
      const [loaded, orderData] = await Promise.all([
        loadRazorpayCheckoutScript(),
        requestRazorpayOrder()
      ]);

      const Razorpay = (window as unknown as { Razorpay?: RazorpayCtor }).Razorpay;
      if (!loaded || !Razorpay) {
        setError(
          isKn
            ? 'Razorpay ಚೆಕ್‌ಔಟ್ ಲೋಡ್ ಆಗಲಿಲ್ಲ. ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕ ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'
            : 'Could not load Razorpay Checkout. Check your internet connection and try again.'
        );
        setBusy(false);
        return;
      }

      if (!orderData.ok || !orderData.keyId || !orderData.orderId) {
        setError(
          isKn
            ? orderData.errorKn || 'ಪಾವತಿ ಪ್ರಾರಂಭಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'
            : orderData.errorEn || 'Could not start payment. Please try again.'
        );
        setBusy(false);
        return;
      }

      const rzp = new Razorpay(
        buildUpiFirstRazorpayOptions({
          keyId: orderData.keyId,
          orderId: orderData.orderId,
          amount: orderData.amount ?? ANNUAL_PLAN_INR * 100,
          currency: orderData.currency ?? 'INR',
          lang,
          onDismiss: () => {
            setBusy(false);
          },
          onSuccess: async (response: RazorpaySuccessResponse) => {
            const verifyRes = await verifyRazorpayCheckout(response);
            if (!verifyRes.ok || !verifyRes.receipt || !verifyRes.passToken) {
              setError(
                isKn
                  ? verifyRes.errorKn || 'ಪಾವತಿ ದೃಢೀಕರಣ ವಿಫಲವಾಯಿತು.'
                  : verifyRes.errorEn || 'Payment verification failed.'
              );
              setBusy(false);
              return;
            }

            setActiveReceipt(verifyRes.receipt);
            setJustUnlocked(true);
            setAutoReturnPaused(false);
            setError(null);
            setBusy(false);
            onVerifiedPass(verifyRes.receipt, verifyRes.passToken);
          }
        })
      );

      rzp.on('payment.failed', (resp) => {
        setError(
          resp?.error?.description ||
            (isKn ? 'ಪಾವತಿ ಪೂರ್ಣಗೊಳ್ಳಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.' : 'Payment could not be completed. Please try again.')
        );
        setBusy(false);
      });

      rzp.open();
    } catch {
      setError(
        isKn
          ? 'ಸರ್ವರ್ ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'
          : 'Unable to connect to payment server. Please try again.'
      );
      setBusy(false);
    }
  };

  const handleRestorePayment = async (e: FormEvent) => {
    e.preventDefault();
    setRestoreError(null);
    setRestoreBusy(true);
    try {
      const res = await restoreProPassWithPaymentId(restorePaymentId, restoreContact);
      if (!res.ok || !res.receipt || !res.passToken) {
        setRestoreError(
          isKn
            ? res.errorKn || 'ಪಾಸ್ ಅನ್‌ಲಾಕ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.'
            : res.errorEn || 'Could not unlock Pro Pass.'
        );
        return;
      }
      setActiveReceipt(res.receipt);
      setJustUnlocked(true);
      setAutoReturnPaused(false);
      setRestoreOpen(false);
      onVerifiedPass(res.receipt, res.passToken);
    } finally {
      setRestoreBusy(false);
    }
  };

  const handleRestoreLink = async (e: FormEvent) => {
    e.preventDefault();
    setRestoreError(null);
    setRestoreBusy(true);
    try {
      const res = await restoreProPassWithToken(restoreLinkInput);
      if (!res.ok || !res.receipt || !res.passToken) {
        setRestoreError(
          isKn
            ? res.errorKn || 'ತಪ್ಪಾದ ಅಥವಾ ಅವಧಿ ಮುಗಿದ ಪಾಸ್ ಲಿಂಕ್.'
            : res.errorEn || 'Invalid or expired pass link.'
        );
        return;
      }
      setActiveReceipt(res.receipt);
      setJustUnlocked(true);
      setAutoReturnPaused(false);
      setRestoreOpen(false);
      onVerifiedPass(res.receipt, res.passToken);
    } finally {
      setRestoreBusy(false);
    }
  };

  const handleCopyPaymentId = async () => {
    if (!passSummary?.paymentId) return;
    setAutoReturnPaused(true);
    try {
      await navigator.clipboard.writeText(passSummary.paymentId);
      setCopiedId(true);
      window.setTimeout(() => setCopiedId(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleCopyMagicLink = async () => {
    if (!passSummary?.passToken) return;
    setAutoReturnPaused(true);
    try {
      const link = buildProPassMagicLink(passSummary.passToken);
      await navigator.clipboard.writeText(link);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  // Active Pro Status Card (shown immediately after payment/restore OR anytime user is already Pro)
  if (isActivePro) {
    const validUntilDMY = passSummary?.validUntilDMY || '';
    const paymentId = passSummary?.paymentId || effectiveReceipt?.paymentRef || '';
    const passToken = passSummary?.passToken || '';
    const whatsappShareUrl = passToken
      ? buildWhatsAppPassShareUrl(passToken, validUntilDMY, lang)
      : '';

    return (
      <div className="rounded-2xl bg-emerald-950/35 border border-emerald-400/40 p-4 space-y-3.5 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-2.5 min-w-0">
            <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" />
            <div className="min-w-0">
              <p className="text-sm font-bold text-emerald-200 leading-snug">
                {isKn ? '1 ವರ್ಷದ Pro ಪಾಸ್ ಸಕ್ರಿಯವಾಗಿದೆ ✓' : '1-Year Pro Pass Active ✓'}
              </p>
              {validUntilDMY && (
                <p className="text-xs text-ivory/90 mt-0.5 font-medium">
                  {isKn
                    ? `ಮಾನ್ಯತೆ: ${validUntilDMY} ವರೆಗೆ`
                    : `Valid until: ${validUntilDMY}`}
                </p>
              )}
            </div>
          </div>
          <span className="shrink-0 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-200">
            PRO
          </span>
        </div>

        {paymentId && (
          <div className="flex items-center justify-between gap-2 rounded-xl bg-navy-950/80 border border-ivory/15 px-3 py-2 min-w-0">
            <div className="min-w-0">
              <span className="block text-[10px] text-slateMuted">Payment ID</span>
              <code className="block text-xs font-mono text-gold-200 truncate">{paymentId}</code>
            </div>
            <button
              type="button"
              onClick={handleCopyPaymentId}
              className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-navy-900 border border-gold-500/35 text-gold-200 text-xs font-semibold hover:border-gold-400 transition"
            >
              {copiedId ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedId ? (isKn ? 'ಕಾಪಿ ✓' : 'Copied') : isKn ? 'ಕಾಪಿ' : 'Copy'}
            </button>
          </div>
        )}

        {passToken && (
          <div className="rounded-xl bg-navy-900/90 border border-gold-500/30 p-3.5 space-y-2.5 min-w-0">
            <div className="flex items-center gap-2 text-xs font-bold text-gold-300">
              <Laptop className="w-4 h-4 shrink-0" />
              <span>
                {isKn
                  ? '💻 ಕಂಪ್ಯೂಟರ್ / ಬೇರೆ ಫೋನ್‌ನಲ್ಲಿ ಬಳಸಿ'
                  : '💻 Use on Computer / Another Phone'}
              </span>
            </div>
            <p className="text-[11.5px] text-slateMuted leading-relaxed">
              {isKn
                ? 'ಈ ವೈಯಕ್ತಿಕ ಲಿಂಕ್ ಅನ್ನು ನಿಮ್ಮ WhatsApp ನಲ್ಲಿ ಉಳಿಸಿ — ಕಂಪ್ಯೂಟರ್ ಅಥವಾ ಹೊಸ ಫೋನ್‌ನಲ್ಲಿ 1 ಟ್ಯಾಪ್‌ನಲ್ಲಿ Pro ಅನ್‌ಲಾಕ್ ಆಗುತ್ತದೆ.'
                : 'Save this personal Magic Link on WhatsApp — 1 tap unlocks Pro on your laptop or any new phone.'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <a
                href={whatsappShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setAutoReturnPaused(true)}
                className="min-h-[42px] px-3 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 text-xs font-bold inline-flex items-center justify-center gap-1.5 text-center hover:bg-emerald-500/30 transition"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>
                  {isKn ? '📲 WhatsApp ನಲ್ಲಿ ಪಾಸ್ ಲಿಂಕ್ ಉಳಿಸಿ' : '📲 Save Pass Link on WhatsApp'}
                </span>
              </a>
              <button
                type="button"
                onClick={handleCopyMagicLink}
                className="min-h-[42px] px-3 py-2 rounded-xl bg-gold-500/15 border border-gold-400/45 text-gold-200 text-xs font-bold inline-flex items-center justify-center gap-1.5 hover:bg-gold-500/25 transition"
              >
                {copiedLink ? (
                  <Check className="w-4 h-4 shrink-0 text-emerald-300" />
                ) : (
                  <Link2 className="w-4 h-4 shrink-0" />
                )}
                <span>
                  {copiedLink
                    ? isKn
                      ? 'ಲಿಂಕ್ ಕಾಪಿ ಆಯಿತು ✓'
                      : 'Magic Link Copied ✓'
                    : isKn
                      ? '🔗 ಲಿಂಕ್ ಕಾಪಿ ಮಾಡಿ'
                      : '🔗 Copy Pass Link'}
                </span>
              </button>
            </div>
          </div>
        )}

        {onAutoReturn && (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            {justUnlocked && !autoReturnPaused ? (
              <button
                type="button"
                onClick={() => setAutoReturnPaused(true)}
                className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-slateMuted hover:text-ivory underline underline-offset-2"
              >
                <Pause className="w-3.5 h-3.5" />
                {isKn
                  ? 'ಪಾಸ್ ಲಿಂಕ್ ಕಾಪಿ ಮಾಡಲು ನಿಲ್ಲಿಸಿ'
                  : 'Pause auto-return to copy link'}
              </button>
            ) : (
              <span className="text-[11px] text-slateMuted">
                {isKn ? 'ಈ ಡಿವೈಸ್‌ನಲ್ಲಿ 365 ದಿನ ಆಫ್‌ಲೈನ್ ಸಿದ್ಧ' : 'Works 100% offline on this device for 365 days'}
              </span>
            )}
            <button
              type="button"
              onClick={onAutoReturn}
              className="btn-gold-luxury px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5"
            >
              <span>{isKn ? 'ಮುಂದುವರಿಸಿ' : 'Continue'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-3 min-w-0">
      {error && (
        <p
          role="alert"
          className="text-xs text-rose-300 bg-rose-950/40 border border-rose-500/40 rounded-xl px-3.5 py-2.5 leading-relaxed"
        >
          {error}
        </p>
      )}

      {/* ONE Prominent Royal Gold UPI-First CTA Button (Zero Pre-Checkout Forms) */}
      <button
        type="button"
        onClick={handlePayNow}
        disabled={busy}
        className="btn-gold-luxury w-full min-h-[52px] px-4 py-3.5 rounded-2xl text-sm sm:text-[15px] font-bold flex items-center justify-center gap-2 disabled:opacity-65"
      >
        {busy ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin shrink-0" />
            <span>{isKn ? 'ತೆರೆಯುತ್ತಿದೆ...' : 'Opening...'}</span>
          </>
        ) : (
          <>
            <Smartphone className="w-4 h-4 shrink-0" />
            <span>
              {isKn
                ? `₹${ANNUAL_PLAN_INR} ಪಾವತಿಸಿ — UPI / GPay / PhonePe`
                : `Pay ₹${ANNUAL_PLAN_INR} — UPI / GPay / PhonePe`}
            </span>
          </>
        )}
      </button>

      <div className="flex items-center justify-center gap-1.5 text-[11px] text-slateMuted text-center">
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
        <span>
          {isKn
            ? 'Razorpay ಸುರಕ್ಷಿತ UPI / QR / Card • Auto-Debit ಇಲ್ಲ'
            : 'Secured by Razorpay UPI / QR / Card • Zero Auto-Debit'}
        </span>
      </div>

      {/* Quiet Expandable Cross-Device Restore Toggle */}
      {showInlineRestore && (
        <div className="pt-1 border-t border-ivory/10">
          <button
            type="button"
            onClick={() => {
              setRestoreOpen((v) => !v);
              setRestoreError(null);
            }}
            aria-expanded={restoreOpen}
            className="w-full py-2 text-xs font-semibold text-slateMuted hover:text-gold-300 inline-flex items-center justify-center gap-1.5 transition text-center"
          >
            <span>
              {isKn
                ? 'ಈಗಾಗಲೇ ಪಾವತಿಸಿದ್ದೀರಾ? ಬೇರೆ ಡಿವೈಸ್‌ನಲ್ಲಿ ಅನ್‌ಲಾಕ್ ಮಾಡಿ (Restore Pass)'
                : 'Already paid? Unlock on another device (Restore Pass)'}
            </span>
            {restoreOpen ? (
              <ChevronUp className="w-3.5 h-3.5 shrink-0" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 shrink-0" />
            )}
          </button>

          {restoreOpen && (
            <div className="mt-2 rounded-2xl bg-navy-950/75 border border-gold-500/25 p-3.5 space-y-3 min-w-0 max-w-full overflow-x-hidden">
              <div className="flex items-center gap-1.5 min-w-0">
                <button
                  type="button"
                  aria-pressed={restoreTab === 'payment'}
                  onClick={() => {
                    setRestoreTab('payment');
                    setRestoreError(null);
                  }}
                  className={`flex-1 min-w-0 py-2 px-2.5 rounded-lg text-[11.5px] font-bold border transition ${
                    restoreTab === 'payment'
                      ? 'bg-gold-500/20 border-gold-400/50 text-gold-200'
                      : 'bg-navy-900 border-ivory/15 text-slateMuted hover:text-ivory'
                  }`}
                >
                  {isKn ? 'Payment ID + ಫೋನ್' : 'Payment ID + Phone'}
                </button>
                <button
                  type="button"
                  aria-pressed={restoreTab === 'link'}
                  onClick={() => {
                    setRestoreTab('link');
                    setRestoreError(null);
                  }}
                  className={`flex-1 min-w-0 py-2 px-2.5 rounded-lg text-[11.5px] font-bold border transition ${
                    restoreTab === 'link'
                      ? 'bg-gold-500/20 border-gold-400/50 text-gold-200'
                      : 'bg-navy-900 border-ivory/15 text-slateMuted hover:text-ivory'
                  }`}
                >
                  {isKn ? 'ಪಾಸ್ ಲಿಂಕ್ / ಕೋಡ್' : 'Pass Link / Code'}
                </button>
              </div>

              {restoreTab === 'payment' ? (
                <form onSubmit={handleRestorePayment} className="space-y-2.5">
                  <label className="block space-y-1">
                    <span className="text-[11.5px] font-semibold text-gold-300">
                      {isKn ? 'Payment ID (pay_...)' : 'Payment ID (pay_...)'}
                    </span>
                    <input
                      type="text"
                      className={INPUT_CLS}
                      placeholder="pay_P1234567890"
                      value={restorePaymentId}
                      onChange={(e) => setRestorePaymentId(e.target.value)}
                      disabled={restoreBusy}
                      autoComplete="off"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-[11.5px] font-semibold text-gold-300">
                      {isKn
                        ? 'ಪಾವತಿಸಿದ ಮೊಬೈಲ್ ನಂಬರ್ / ಇಮೇಲ್'
                        : 'Mobile Number or Email Used for Payment'}
                    </span>
                    <input
                      type="text"
                      className={INPUT_CLS}
                      placeholder={isKn ? '9876543210 ಅಥವಾ name@email.com' : '9876543210 or name@email.com'}
                      value={restoreContact}
                      onChange={(e) => setRestoreContact(e.target.value)}
                      disabled={restoreBusy}
                    />
                  </label>

                  {restoreError && (
                    <p
                      role="alert"
                      className="text-xs text-rose-300 bg-rose-950/40 border border-rose-500/40 rounded-xl px-3 py-2 leading-relaxed"
                    >
                      {restoreError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={restoreBusy}
                    className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 text-xs font-bold inline-flex items-center justify-center gap-1.5 hover:bg-emerald-500/30 transition disabled:opacity-60"
                  >
                    {restoreBusy ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>{isKn ? 'ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...' : 'Verifying...'}</span>
                      </>
                    ) : (
                      <>
                        <KeyRound className="w-3.5 h-3.5" />
                        <span>{isKn ? 'Pro ಪಾಸ್ ಅನ್‌ಲಾಕ್ ಮಾಡಿ' : 'Unlock Pro Pass'}</span>
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleRestoreLink} className="space-y-2.5">
                  <label className="block space-y-1">
                    <span className="text-[11.5px] font-semibold text-gold-300">
                      {isKn
                        ? 'ಪಾಸ್ ಲಿಂಕ್ ಅಥವಾ ಕೋಡ್ ಪೇಸ್ಟ್ ಮಾಡಿ'
                        : 'Paste Pass Link or Code'}
                    </span>
                    <textarea
                      rows={2}
                      className={`${INPUT_CLS} font-mono text-xs`}
                      placeholder="https://nyayadevate.in/?pro_pass=ND1..."
                      value={restoreLinkInput}
                      onChange={(e) => setRestoreLinkInput(e.target.value)}
                      disabled={restoreBusy}
                    />
                  </label>

                  {restoreError && (
                    <p
                      role="alert"
                      className="text-xs text-rose-300 bg-rose-950/40 border border-rose-500/40 rounded-xl px-3 py-2 leading-relaxed"
                    >
                      {restoreError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={restoreBusy}
                    className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 text-xs font-bold inline-flex items-center justify-center gap-1.5 hover:bg-emerald-500/30 transition disabled:opacity-60"
                  >
                    {restoreBusy ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>{isKn ? 'ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...' : 'Verifying...'}</span>
                      </>
                    ) : (
                      <>
                        <KeyRound className="w-3.5 h-3.5" />
                        <span>{isKn ? 'ಲಿಂಕ್ ಮೂಲಕ ಅನ್‌ಲಾಕ್ ಮಾಡಿ' : 'Unlock with Pass Link'}</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
