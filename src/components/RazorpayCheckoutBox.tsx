import { useState, type FormEvent } from 'react';
import { CheckCircle2, Copy, CreditCard, Loader2, ShieldCheck } from 'lucide-react';
import type { Lang } from '../i18n/config';
import type { EntitlementPayload } from '../utils/entitlementToken';
import {
  ANNUAL_PLAN_INR,
  createReceiptFromSignedPayload,
  saveLocalSubscription,
  type SubscriptionReceipt
} from '../utils/subscriptionManager';

interface RazorpaySuccessResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill: { name: string; email: string };
  theme: { color: string };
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
  onVerifiedPass: (receipt: SubscriptionReceipt, token: string) => void;
}

const INPUT_CLS =
  'w-full rounded-xl bg-navy-950/90 border border-gold-500/30 px-3 py-2 text-xs text-ivory placeholder:text-slateMuted/70 focus:outline-none focus:border-gold-400';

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
      script.onload = () => resolve(Boolean((window as unknown as { Razorpay?: RazorpayCtor }).Razorpay));
      script.onerror = () => {
        razorpayScriptPromise = null;
        resolve(false);
      };
      document.body.appendChild(script);
    });
  }
  return razorpayScriptPromise;
}

export function RazorpayCheckoutBox({
  lang,
  serverVerified,
  onVerifiedPass
}: RazorpayCheckoutBoxProps) {
  const isKn = lang === 'kn';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [issuedToken, setIssuedToken] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState(false);

  const handlePayNow = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    if (cleanName.length < 2) {
      setError(isKn ? 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರು ನಮೂದಿಸಿ.' : 'Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError(isKn ? 'ದಯವಿಟ್ಟು ಮಾನ್ಯ ಇಮೇಲ್ ವಿಳಾಸ ನಮೂದಿಸಿ.' : 'Please enter a valid email address.');
      return;
    }

    setBusy(true);
    try {
      const loaded = await loadRazorpayCheckoutScript();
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

      const orderRes = await fetch('/api/razorpay-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: cleanName, email: cleanEmail })
      });

      const orderData = (await orderRes.json().catch(() => null)) as {
        ok?: boolean;
        keyId?: string;
        orderId?: string;
        amount?: number;
        currency?: string;
        error?: string;
      } | null;

      if (!orderRes.ok || !orderData?.ok || !orderData.keyId || !orderData.orderId) {
        setError(
          orderData?.error ||
            (isKn
              ? 'ಪಾವತಿ ಆರ್ಡರ್ ರಚಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಪ್ರಯತ್ನಿಸಿ.'
              : 'Could not start payment order. Please try again on nyayadevate.in.')
        );
        setBusy(false);
        return;
      }

      const rzp = new Razorpay({
        key: orderData.keyId,
        amount: orderData.amount ?? ANNUAL_PLAN_INR * 100,
        currency: orderData.currency ?? 'INR',
        name: 'Nyaya Devate',
        description: `Annual Software Pass (365 Days) - INR ${ANNUAL_PLAN_INR}`,
        order_id: orderData.orderId,
        prefill: { name: cleanName, email: cleanEmail },
        theme: { color: '#D4AF37' },
        modal: {
          ondismiss: () => setBusy(false)
        },
        handler: async (response: RazorpaySuccessResponse) => {
          try {
            const verifyRes = await fetch('/api/razorpay-verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                ...response,
                name: cleanName,
                email: cleanEmail
              })
            });
            const verifyData = (await verifyRes.json().catch(() => null)) as {
              ok?: boolean;
              token?: string;
              payload?: EntitlementPayload;
              error?: string;
            } | null;

            if (!verifyRes.ok || !verifyData?.ok || !verifyData.token || !verifyData.payload) {
              setError(
                verifyData?.error ||
                  (isKn
                    ? `ಪಾವತಿ ದೃಢೀಕರಣ ವಿಫಲವಾಯಿತು. Payment ID: ${response.razorpay_payment_id} ಅನ್ನು nyayadevate@gmail.com ಗೆ ಕಳುಹಿಸಿ.`
                    : `Verification failed. Please email Payment ID ${response.razorpay_payment_id} to nyayadevate@gmail.com.`)
              );
              return;
            }

            const verified = createReceiptFromSignedPayload(verifyData.payload, verifyData.token);
            saveLocalSubscription(verified);
            setIssuedToken(verifyData.token);
            onVerifiedPass(verified, verifyData.token);
          } catch {
            setError(
              isKn
                ? `ನೆಟ್‌ವರ್ಕ್ ದೋಷ. ನಿಮ್ಮ Payment ID (${response.razorpay_payment_id}) ಅನ್ನು nyayadevate@gmail.com ಗೆ ಕಳುಹಿಸಿ.`
                : `Network error during verification. Email Payment ID (${response.razorpay_payment_id}) to nyayadevate@gmail.com.`
            );
          } finally {
            setBusy(false);
          }
        }
      });

      rzp.on('payment.failed', (resp) => {
        setError(
          resp?.error?.description ||
            (isKn ? 'ಪಾವತಿ ವಿಫಲವಾಗಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.' : 'Payment failed. Please try again.')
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

  const handleCopyToken = async () => {
    if (!issuedToken) return;
    try {
      await navigator.clipboard.writeText(issuedToken);
      setCopiedKey(true);
      window.setTimeout(() => setCopiedKey(false), 2000);
    } catch {
      // Clipboard fallback
    }
  };

  if (serverVerified && !issuedToken) {
    return (
      <div className="rounded-xl bg-emerald-950/35 border border-emerald-400/40 p-3 text-xs text-emerald-200 flex items-center gap-2">
        <CheckCircle2 className="w-4 h-4 shrink-0" />
        <span>
          {isKn
            ? `₹${ANNUAL_PLAN_INR}/ವರ್ಷದ ಅಧಿಕೃತ ಪಾಸ್ ಈ ಸಾಧನದಲ್ಲಿ ಸಕ್ರಿಯವಾಗಿದೆ.`
            : `Your verified ₹${ANNUAL_PLAN_INR}/year pass is active on this device.`}
        </span>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-gradient-to-br from-gold-500/12 via-navy-900/95 to-navy-950 border border-gold-400/40 p-3.5 space-y-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-xs font-bold text-gold-300 flex items-start gap-1.5">
            <CreditCard className="w-3.5 h-3.5 shrink-0 mt-0.5" />
            {isKn
              ? `₹${ANNUAL_PLAN_INR}/ವರ್ಷ ಪಾಸ್ — ತಕ್ಷಣ ಆನ್‌ಲೈನ್ ಪಾವತಿಸಿ (UPI / Card)`
              : `₹${ANNUAL_PLAN_INR}/Year Pass — Pay Instantly Online (UPI / Card)`}
          </p>
          <p className="text-[11px] text-slateMuted mt-0.5">
            {isKn
              ? 'ಒಮ್ಮೆ ಪಾವತಿ (Auto-debit ಇಲ್ಲ). Razorpay ದೃಢೀಕರಣದ ತಕ್ಷಣ ಪಾಸ್ ಸಕ್ರಿಯವಾಗುತ್ತದೆ.'
              : 'One-time 365-day pass (no auto-debit). Activates automatically after Razorpay confirmation.'}
          </p>
        </div>
        <span className="text-[11px] font-bold px-2 py-0.5 rounded-lg bg-gold-500/20 border border-gold-400/40 text-gold-200 shrink-0">
          ₹{ANNUAL_PLAN_INR}
        </span>
      </div>

      {issuedToken ? (
        <div className="rounded-xl bg-emerald-950/40 border border-emerald-400/40 p-3 space-y-2">
          <p className="text-xs font-bold text-emerald-200 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" />
            {isKn
              ? 'ಪಾವತಿ ಯಶಸ್ವಿಯಾಗಿದೆ! ನಿಮ್ಮ 365-ದಿನದ ಪಾಸ್ ಸಕ್ರಿಯಗೊಂಡಿದೆ.'
              : 'Payment confirmed! Your 365-day pass is now active.'}
          </p>
          <p className="text-[11px] text-ivory/80">
            {isKn
              ? 'ಭವಿಷ್ಯದಲ್ಲಿ ಬೇರೆ ಫೋನ್/ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಬಳಸಲು ಈ Pass Key ಕಾಪಿ ಮಾಡಿಟ್ಟುಕೊಳ್ಳಿ:'
              : 'Save this Pass Key to restore your pass on another device:'}
          </p>
          <div className="flex items-center gap-2">
            <code className="flex-1 text-[10px] font-mono text-gold-200 bg-navy-950/90 border border-ivory/15 rounded-lg px-2 py-1.5 truncate">
              {issuedToken}
            </code>
            <button
              type="button"
              onClick={handleCopyToken}
              className="px-2.5 py-1.5 rounded-lg bg-gold-500/20 border border-gold-400/50 text-gold-200 text-[11px] font-semibold inline-flex items-center gap-1 shrink-0"
            >
              <Copy className="w-3 h-3" />
              {copiedKey ? (isKn ? 'ಕಾಪಿ ಆಯಿತು' : 'Copied') : isKn ? 'ಕಾಪಿ' : 'Copy'}
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handlePayNow} className="space-y-2.5">
          <div className="grid sm:grid-cols-2 gap-2.5">
            <input
              type="text"
              className={INPUT_CLS}
              placeholder={isKn ? 'ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರು' : 'Your Full Name'}
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={busy}
            />
            <input
              type="email"
              className={INPUT_CLS}
              placeholder={isKn ? 'ಇಮೇಲ್ ವಿಳಾಸ (ರಸೀದಿಗಾಗಿ)' : 'Email Address (for Receipt)'}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={busy}
            />
          </div>

          {error && (
            <p className="text-xs text-rose-300 bg-rose-950/40 border border-rose-500/40 rounded-xl px-3 py-2">
              {error}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="submit"
              disabled={busy}
              className="btn-gold-luxury px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-60"
            >
              {busy ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  {isKn ? 'Razorpay ತೆರೆಯಲಾಗುತ್ತಿದೆ...' : 'Opening Razorpay...'}
                </>
              ) : (
                <>
                  <CreditCard className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  {isKn ? `₹${ANNUAL_PLAN_INR} ಪಾವತಿಸಿ (Razorpay)` : `Pay ₹${ANNUAL_PLAN_INR} via Razorpay`}
                </>
              )}
            </button>
            <span className="text-[10px] text-slateMuted inline-flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
              {isKn ? 'ಸುರಕ್ಷಿತ UPI / Card / NetBanking' : 'Secured by Razorpay UPI / Cards'}
            </span>
          </div>
        </form>
      )}
    </div>
  );
}