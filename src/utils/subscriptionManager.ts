import type { Lang } from '../i18n/config';
import type { EntitlementPayload } from './entitlementToken';

export const ANNUAL_PLAN_INR = 99;
export const PLAN_VALIDITY_DAYS = 365;
export const SUPPORT_EMAIL = 'nyayadevate@gmail.com';
export const SUBSCRIPTION_STORAGE_KEY = 'nyaya-devate-subscription-v1';
export const SUBSCRIPTION_CHANGE_EVENT = 'nyaya:subscription-change';
export const PRO_PASS_CANONICAL_ORIGIN = 'https://nyayadevate.in';

export type PaymentProvider = 'razorpay' | 'cashfree' | 'upi_utr';
export type VerificationTier = 'SERVER_SIGNED' | 'LOCAL_UNVERIFIED' | 'DEMO_PREVIEW';

export interface SubscriptionReceipt {
  receiptNo: string;
  holderName: string;
  holderEmail: string;
  provider: PaymentProvider;
  paymentRef: string;
  amountInr: number;
  planNameKn: string;
  planNameEn: string;
  issuedAtIso: string;
  validUntilIso: string;
  isDemo: boolean;
  verificationTier?: VerificationTier;
  entitlementToken?: string;
  // Cross-device 1-Year Pro Pass fields (ND1 HMAC-SHA256)
  paymentId?: string;
  issuedAt?: number; // Unix ms
  expiresAt?: number; // Unix ms
  passToken?: string;
  holderContact?: string;
}

export interface StoredProPassSummary {
  paymentId: string;
  issuedAt: number;
  expiresAt: number;
  passToken: string;
  validUntilDMY: string;
}

export interface PaymentRefValidation {
  valid: boolean;
  normalizedRef: string;
  errorKn?: string;
  errorEn?: string;
}

export function validatePaymentReference(
  rawRef: string,
  provider: PaymentProvider
): PaymentRefValidation {
  const ref = rawRef.trim();
  if (!ref) {
    return {
      valid: false,
      normalizedRef: '',
      errorKn: 'ದಯವಿಟ್ಟು ಪಾವತಿ ID ಅಥವಾ 12-ಅಂಕಿಯ UPI UTR ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.',
      errorEn: 'Please enter your Payment ID or 12-digit UPI UTR reference.'
    };
  }

  if (provider === 'razorpay') {
    if (!/^(pay|order)_[A-Za-z0-9]{8,24}$/.test(ref)) {
      return {
        valid: false,
        normalizedRef: ref,
        errorKn: 'ಮಾನ್ಯ Razorpay ID (ಉದಾ: pay_Nyaya202601) ನಮೂದಿಸಿ.',
        errorEn: 'Enter a valid Razorpay ID (e.g., pay_Nyaya202601).'
      };
    }
    return { valid: true, normalizedRef: ref };
  }

  if (provider === 'cashfree') {
    if (!/^(CF|cf)[A-Za-z0-9_-]{6,28}$/.test(ref)) {
      return {
        valid: false,
        normalizedRef: ref,
        errorKn: 'ಮಾನ್ಯ Cashfree ID (ಉದಾ: CF2026121901) ನಮೂದಿಸಿ.',
        errorEn: 'Enter a valid Cashfree reference (e.g., CF2026121901).'
      };
    }
    return { valid: true, normalizedRef: ref };
  }

  if (!/^\d{12}$/.test(ref)) {
    return {
      valid: false,
      normalizedRef: ref,
      errorKn: 'ನಿಖರವಾಗಿ 12 ಅಂಕಿಗಳ UPI UTR ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.',
      errorEn: 'Enter an exact 12-digit UPI UTR reference number.'
    };
  }
  return { valid: true, normalizedRef: ref };
}

export function generateReceiptNumber(issuedAtIso: string, paymentRef: string): string {
  const year = issuedAtIso.slice(0, 4) || '2026';
  const cleaned = paymentRef.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
  const tail = cleaned.slice(-6).padStart(6, '0');
  return `ND-${year}-${tail}`;
}

export function createSubscriptionReceipt(params: {
  holderName: string;
  holderEmail: string;
  provider: PaymentProvider;
  paymentRef: string;
  issuedAtIso?: string;
  isDemo?: boolean;
  verificationTier?: VerificationTier;
  entitlementToken?: string;
}): SubscriptionReceipt {
  const issuedDate = params.issuedAtIso ? new Date(params.issuedAtIso) : new Date();
  const safeIssued = Number.isNaN(issuedDate.getTime()) ? new Date() : issuedDate;
  const issuedAtIso = safeIssued.toISOString();
  const validUntilDate = new Date(safeIssued.getTime() + PLAN_VALIDITY_DAYS * 24 * 60 * 60 * 1000);
  const isDemo = Boolean(params.isDemo);
  const tier: VerificationTier =
    params.verificationTier ?? (isDemo ? 'DEMO_PREVIEW' : 'LOCAL_UNVERIFIED');

  return {
    receiptNo: generateReceiptNumber(issuedAtIso, params.paymentRef),
    holderName: params.holderName.trim() || 'Nyaya Devate Member',
    holderEmail: params.holderEmail.trim(),
    provider: params.provider,
    paymentRef: params.paymentRef.trim(),
    amountInr: ANNUAL_PLAN_INR,
    planNameKn: 'ವಾರ್ಷಿಕ ದಾಖಲೆ ಫಾರ್ಮ್ಯಾಟಿಂಗ್ & ಕಾನೂನು ಅಧ್ಯಯನ ಸಾಫ್ಟ್‌ವೇರ್ ಪಾಸ್ (365 ದಿನ)',
    planNameEn: 'Annual Document Formatting & Legal Study Software Pass (365 Days)',
    issuedAtIso,
    validUntilIso: validUntilDate.toISOString(),
    isDemo,
    verificationTier: tier,
    entitlementToken: params.entitlementToken
  };
}

export function createReceiptFromSignedPayload(
  payload: EntitlementPayload,
  rawToken: string
): SubscriptionReceipt {
  const issuedAt = payload.iat * 1000;
  const expiresAt = payload.exp * 1000;
  const cleanToken = rawToken.trim();
  return {
    receiptNo: payload.rcpt,
    holderName: payload.name || 'Nyaya Devate Member',
    holderEmail: payload.email,
    provider: payload.prov,
    paymentRef: payload.pref,
    amountInr: payload.amt,
    planNameKn: 'ವಾರ್ಷಿಕ ದಾಖಲೆ ಫಾರ್ಮ್ಯಾಟಿಂಗ್ & ಕಾನೂನು ಅಧ್ಯಯನ ಸಾಫ್ಟ್‌ವೇರ್ ಪಾಸ್ (365 ದಿನ)',
    planNameEn: 'Annual Document Formatting & Legal Study Software Pass (365 Days)',
    issuedAtIso: new Date(issuedAt).toISOString(),
    validUntilIso: new Date(expiresAt).toISOString(),
    isDemo: false,
    verificationTier: 'SERVER_SIGNED',
    entitlementToken: cleanToken,
    paymentId: payload.pref,
    issuedAt,
    expiresAt,
    passToken: cleanToken
  };
}

export function createReceiptFromServerPass(params: {
  paymentId: string;
  issuedAt: number;
  expiresAt: number;
  passToken: string;
  holderName?: string;
  holderEmail?: string;
  holderContact?: string;
}): SubscriptionReceipt {
  const cleanPaymentId = params.paymentId.trim();
  const cleanToken = params.passToken.trim();
  const issuedAtIso = new Date(params.issuedAt).toISOString();
  const validUntilIso = new Date(params.expiresAt).toISOString();

  return {
    receiptNo: generateReceiptNumber(issuedAtIso, cleanPaymentId),
    holderName: params.holderName?.trim() || 'Nyaya Devate Pro Member',
    holderEmail: params.holderEmail?.trim() || params.holderContact?.trim() || '',
    provider: 'razorpay',
    paymentRef: cleanPaymentId,
    amountInr: ANNUAL_PLAN_INR,
    planNameKn: 'ವಾರ್ಷಿಕ ದಾಖಲೆ ಫಾರ್ಮ್ಯಾಟಿಂಗ್ & ಕಾನೂನು ಅಧ್ಯಯನ ಸಾಫ್ಟ್‌ವೇರ್ ಪಾಸ್ (365 ದಿನ)',
    planNameEn: 'Annual Document Formatting & Legal Study Software Pass (365 Days)',
    issuedAtIso,
    validUntilIso,
    isDemo: false,
    verificationTier: 'SERVER_SIGNED',
    entitlementToken: cleanToken,
    paymentId: cleanPaymentId,
    issuedAt: params.issuedAt,
    expiresAt: params.expiresAt,
    passToken: cleanToken,
    holderContact: params.holderContact?.trim() || undefined
  };
}

export function isSubscriptionActive(
  receipt: SubscriptionReceipt | null,
  nowMs: number = Date.now()
): boolean {
  if (!receipt) return false;
  if (typeof receipt.expiresAt === 'number' && Number.isFinite(receipt.expiresAt)) {
    return receipt.expiresAt > nowMs;
  }
  const expiryMs = Date.parse(receipt.validUntilIso);
  return !Number.isNaN(expiryMs) && expiryMs > nowMs;
}

export function hasVerifiedServerEntitlement(
  receipt: SubscriptionReceipt | null,
  nowMs: number = Date.now()
): boolean {
  if (!receipt || receipt.isDemo) return false;
  if (receipt.verificationTier !== 'SERVER_SIGNED') return false;
  const token = (receipt.passToken || receipt.entitlementToken || '').trim();
  if (!token || (!token.startsWith('ND1.') && !token.startsWith('NDT1.'))) return false;
  return isSubscriptionActive(receipt, nowMs);
}

export function formatValidityDateDMY(isoOrMs: string | number): string {
  const d = typeof isoOrMs === 'number' ? new Date(isoOrMs) : new Date(isoOrMs);
  if (Number.isNaN(d.getTime())) return '';
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

export function buildProPassMagicLink(
  passToken: string,
  origin: string = PRO_PASS_CANONICAL_ORIGIN
): string {
  const base = origin.replace(/\/+$/, '');
  return `${base}/?pro_pass=${encodeURIComponent(passToken.trim())}`;
}

export function buildWhatsAppPassShareUrl(
  passToken: string,
  validUntilDMY: string,
  lang: Lang
): string {
  const magicLink = buildProPassMagicLink(passToken);
  const text =
    lang === 'kn'
      ? `ನ್ಯಾಯ ದೇವತೆ 1 ವರ್ಷದ Pro ಪಾಸ್ (ಮಾನ್ಯತೆ: ${validUntilDMY} ವರೆಗೆ)\nಕಂಪ್ಯೂಟರ್ ಅಥವಾ ಬೇರೆ ಫೋನ್‌ನಲ್ಲಿ ಅನ್‌ಲಾಕ್ ಮಾಡಲು ಈ ಲಿಂಕ್ ತೆರೆಯಿರಿ:\n${magicLink}`
      : `Nyaya Devate 1-Year Pro Pass (Valid until: ${validUntilDMY})\nOpen this link on your computer or another phone to unlock Pro:\n${magicLink}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export function getActiveProPassSummary(
  receipt: SubscriptionReceipt | null,
  nowMs: number = Date.now()
): StoredProPassSummary | null {
  if (!hasVerifiedServerEntitlement(receipt, nowMs) || !receipt) return null;
  const paymentId = receipt.paymentId || receipt.paymentRef;
  const issuedAt =
    typeof receipt.issuedAt === 'number' && Number.isFinite(receipt.issuedAt)
      ? receipt.issuedAt
      : Date.parse(receipt.issuedAtIso);
  const expiresAt =
    typeof receipt.expiresAt === 'number' && Number.isFinite(receipt.expiresAt)
      ? receipt.expiresAt
      : Date.parse(receipt.validUntilIso);
  const passToken = (receipt.passToken || receipt.entitlementToken || '').trim();
  if (!paymentId || !passToken || Number.isNaN(expiresAt)) return null;
  return {
    paymentId,
    issuedAt: Number.isNaN(issuedAt) ? Date.now() : issuedAt,
    expiresAt,
    passToken,
    validUntilDMY: formatValidityDateDMY(expiresAt)
  };
}

export function loadLocalSubscription(): SubscriptionReceipt | null {
  try {
    if (typeof localStorage === 'undefined') return null;
    const raw = localStorage.getItem(SUBSCRIPTION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SubscriptionReceipt>;
    if (!parsed || typeof parsed.receiptNo !== 'string' || typeof parsed.validUntilIso !== 'string') {
      return null;
    }
    return {
      ...(parsed as SubscriptionReceipt),
      verificationTier:
        parsed.verificationTier ??
        (parsed.isDemo ? 'DEMO_PREVIEW' : 'LOCAL_UNVERIFIED')
    };
  } catch {
    return null;
  }
}

export function saveLocalSubscription(receipt: SubscriptionReceipt): void {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(SUBSCRIPTION_STORAGE_KEY, JSON.stringify(receipt));
    }
  } catch {
    // ignore restricted browser storage
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(SUBSCRIPTION_CHANGE_EVENT));
  }
}

export function clearLocalSubscription(): void {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(SUBSCRIPTION_STORAGE_KEY);
    }
  } catch {
    // ignore restricted browser storage
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(SUBSCRIPTION_CHANGE_EVENT));
  }
}

export function buildReceiptText(receipt: SubscriptionReceipt, lang: Lang): string {
  const issuedDay = receipt.issuedAtIso.slice(0, 10);
  const validDay = receipt.validUntilIso.slice(0, 10);
  const tier = receipt.verificationTier ?? (receipt.isDemo ? 'DEMO_PREVIEW' : 'LOCAL_UNVERIFIED');
  const modeTag =
    tier === 'SERVER_SIGNED'
      ? lang === 'kn'
        ? ' [ಸರ್ವರ್ ಸಹಿ ದೃಢೀಕೃತ ✓]'
        : ' [SERVER-SIGNED VERIFIED ✓]'
      : receipt.isDemo
        ? lang === 'kn'
          ? ' [ಡೆಮೊ ಪ್ರಿವ್ಯೂ]'
          : ' [DEMO PREVIEW]'
        : lang === 'kn'
          ? ' [ಸ್ಥಳೀಯ ರಸೀದಿ — ಸರ್ವರ್ ದೃಢೀಕರಣ ಬಾಕಿ]'
          : ' [LOCAL RECEIPT — SERVER VERIFICATION PENDING]';

  if (lang === 'kn') {
    return [
      `ನ್ಯಾಯ ದೇವತೆ (NYAYA DEVATE) — ಡಿಜಿಟಲ್ ಪಾವತಿ ರಸೀದಿ${modeTag}`,
      `--------------------------------------------------`,
      `ರಸೀದಿ ಸಂಖ್ಯೆ  : ${receipt.receiptNo}`,
      `ಸದಸ್ಯರ ಹೆಸರು  : ${receipt.holderName}`,
      `ಇಮೇಲ್        : ${receipt.holderEmail}`,
      `ಯೋಜನೆ        : ${receipt.planNameKn}`,
      `ಮೊತ್ತ         : ₹${receipt.amountInr}.00 INR (ಒಮ್ಮೆ ಪಾವತಿ — Auto-Debit ಇಲ್ಲ)`,
      `ಪಾವತಿ ವಿಧಾನ  : ${receipt.provider.toUpperCase()} | Ref: ${receipt.paymentRef}`,
      `ಜಾರಿ ದಿನಾಂಕ   : ${issuedDay} | ಮಾನ್ಯತೆ: ${validDay} ವರೆಗೆ`,
      `--------------------------------------------------`,
      `ಸೂಚನೆ: ಇದು ದಾಖಲೆ ಫಾರ್ಮ್ಯಾಟಿಂಗ್ & ಕಾನೂನು ಅರಿವು ಸಾಫ್ಟ್‌ವೇರ್ ಶುಲ್ಕ ಮಾತ್ರ — ವಕೀಲರ ಶುಲ್ಕ ಅಥವಾ ಕಾನೂನು ಸಲಹೆ ಅಲ್ಲ (BCI Rule 36).`,
      `ಸಪೋರ್ಟ್ & ಮರುಪಾವತಿ: ${SUPPORT_EMAIL} | https://nyayadevate.in/`
    ].join('\n');
  }

  return [
    `NYAYA DEVATE (ನ್ಯಾಯ ದೇವತೆ) — DIGITAL PAYMENT RECEIPT${modeTag}`,
    `--------------------------------------------------`,
    `Receipt No. : ${receipt.receiptNo}`,
    `Member Name : ${receipt.holderName}`,
    `Email       : ${receipt.holderEmail}`,
    `Plan        : ${receipt.planNameEn}`,
    `Amount Paid : ₹${receipt.amountInr}.00 INR (One-time 365-day pass, no auto-debit)`,
    `Payment Ref : ${receipt.provider.toUpperCase()} | ${receipt.paymentRef}`,
    `Issued On   : ${issuedDay} | Valid Until: ${validDay}`,
    `--------------------------------------------------`,
    `Notice: Software utility & legal literacy subscription only — Not legal advice or advocate fee (BCI Rule 36).`,
    `Support & Refund Help: ${SUPPORT_EMAIL} | https://nyayadevate.in/`
  ].join('\n');
}

export function buildSupportEmailLink(receipt: SubscriptionReceipt | null, lang: Lang): string {
  const subject = receipt
    ? `Nyaya Devate Payment Support — ${receipt.receiptNo} (${receipt.paymentRef})`
    : 'Nyaya Devate ₹99/Year Pass — Payment Support';
  const body = receipt
    ? buildReceiptText(receipt, lang)
    : lang === 'kn'
      ? 'ನಮಸ್ಕಾರ,\nನನ್ನ ₹99/ವರ್ಷ ಸದಸ್ಯತ್ವ ಪಾವತಿ / ಪರಿಶೀಲನೆ ಕುರಿತು ಸಹಾಯ ಬೇಕಾಗಿದೆ.\nPayment ID / UTR: '
      : 'Hello,\nI need assistance verifying my ₹99/year Nyaya Devate pass.\nPayment ID / UTR: ';
  return `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
