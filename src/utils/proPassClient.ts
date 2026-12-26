import { verifySignedEntitlementToken } from './entitlementToken';
import { extractPassTokenFromInput } from './proPassToken';
import {
  createReceiptFromServerPass,
  createReceiptFromSignedPayload,
  hasVerifiedServerEntitlement,
  loadLocalSubscription,
  saveLocalSubscription,
  type SubscriptionReceipt
} from './subscriptionManager';

const IDB_NAME = 'nyaya-devate-pro-pass-v1';
const IDB_STORE = 'entitlement';
const IDB_KEY = 'active';

export interface ServerOrderResult {
  ok: boolean;
  keyId?: string;
  orderId?: string;
  amount?: number;
  currency?: string;
  errorKn?: string;
  errorEn?: string;
}

export interface ServerPassResult {
  ok: boolean;
  valid?: boolean;
  code?: string;
  receipt?: SubscriptionReceipt;
  passToken?: string;
  errorKn?: string;
  errorEn?: string;
}

export interface StartupMagicLinkResult {
  found: boolean;
  ok: boolean;
  receipt?: SubscriptionReceipt;
  errorKn?: string;
  errorEn?: string;
}

function openPassDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function mirrorProPassToIndexedDb(receipt: SubscriptionReceipt): Promise<void> {
  const db = await openPassDb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put(receipt, IDB_KEY);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    } catch {
      db.close();
      resolve();
    }
  });
}

export async function syncProPassFromIndexedDb(): Promise<SubscriptionReceipt | null> {
  const existing = loadLocalSubscription();
  if (hasVerifiedServerEntitlement(existing)) return existing;

  const db = await openPassDb();
  if (!db) return existing;

  const stored = await new Promise<SubscriptionReceipt | null>((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(IDB_KEY);
      req.onsuccess = () => {
        db.close();
        resolve((req.result as SubscriptionReceipt | undefined) ?? null);
      };
      req.onerror = () => {
        db.close();
        resolve(null);
      };
    } catch {
      db.close();
      resolve(null);
    }
  });

  if (stored && hasVerifiedServerEntitlement(stored)) {
    saveLocalSubscription(stored);
    return stored;
  }
  return existing;
}

export async function persistVerifiedPass(receipt: SubscriptionReceipt): Promise<void> {
  saveLocalSubscription(receipt);
  await mirrorProPassToIndexedDb(receipt);
}

async function safeParseJson<T>(res: Response): Promise<T | null> {
  try {
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function requestRazorpayOrder(): Promise<ServerOrderResult> {
  try {
    const res = await fetch('/api/razorpay-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({})
    });
    const data = await safeParseJson<{
      ok?: boolean;
      keyId?: string;
      orderId?: string;
      amount?: number;
      currency?: string;
      error?: string;
      errorKn?: string;
      errorEn?: string;
    }>(res);

    if (!res.ok || !data?.ok || !data.keyId || !data.orderId) {
      return {
        ok: false,
        errorKn:
          data?.errorKn ||
          'ಪಾವತಿ ಆರ್ಡರ್ ಪ್ರಾರಂಭಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು nyayadevate.in ನಲ್ಲಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
        errorEn:
          data?.errorEn ||
          data?.error ||
          'Could not start payment order. Please try again on nyayadevate.in.'
      };
    }

    return {
      ok: true,
      keyId: data.keyId,
      orderId: data.orderId,
      amount: data.amount,
      currency: data.currency
    };
  } catch {
    return {
      ok: false,
      errorKn: 'ಪಾವತಿ ಸರ್ವರ್ ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಇಂಟರ್ನೆಟ್ ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
      errorEn: 'Unable to connect to the payment server. Check your internet connection and try again.'
    };
  }
}

export async function verifyRazorpayCheckout(payload: {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}): Promise<ServerPassResult> {
  try {
    const res = await fetch('/api/razorpay-verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await safeParseJson<{
      ok?: boolean;
      valid?: boolean;
      paymentId?: string;
      issuedAt?: number;
      expiresAt?: number;
      passToken?: string;
      email?: string;
      contact?: string;
      error?: string;
      errorKn?: string;
      errorEn?: string;
    }>(res);

    if (
      !res.ok ||
      !data?.ok ||
      !data.paymentId ||
      typeof data.issuedAt !== 'number' ||
      typeof data.expiresAt !== 'number' ||
      !data.passToken
    ) {
      return {
        ok: false,
        valid: false,
        errorKn:
          data?.errorKn ||
          `ಪಾವತಿ ದೃಢೀಕರಣ ವಿಫಲವಾಯಿತು. Restore Pass ನಲ್ಲಿ Payment ID (${payload.razorpay_payment_id}) ಬಳಸಿ ಅಥವಾ nyayadevate@gmail.com ಗೆ ಕಳುಹಿಸಿ.`,
        errorEn:
          data?.errorEn ||
          data?.error ||
          `Verification failed. Try Restore Pass with Payment ID ${payload.razorpay_payment_id} or email nyayadevate@gmail.com.`
      };
    }

    const receipt = createReceiptFromServerPass({
      paymentId: data.paymentId,
      issuedAt: data.issuedAt,
      expiresAt: data.expiresAt,
      passToken: data.passToken,
      holderEmail: data.email,
      holderContact: data.contact
    });
    await persistVerifiedPass(receipt);
    return { ok: true, valid: true, receipt, passToken: data.passToken };
  } catch {
    return {
      ok: false,
      valid: false,
      errorKn: `ನೆಟ್‌ವರ್ಕ್ ದೋಷ. Restore Pass ನಲ್ಲಿ Payment ID (${payload.razorpay_payment_id}) ಬಳಸಿ ಅನ್‌ಲಾಕ್ ಮಾಡಿ.`,
      errorEn: `Network error during verification. Use Restore Pass with Payment ID ${payload.razorpay_payment_id}.`
    };
  }
}

export async function restoreProPassWithToken(rawInput: string): Promise<ServerPassResult> {
  const token = extractPassTokenFromInput(rawInput);
  if (!token) {
    return {
      ok: false,
      valid: false,
      code: 'EMPTY',
      errorKn: 'ದಯವಿಟ್ಟು ಪಾಸ್ ಲಿಂಕ್ ಅಥವಾ ಕೋಡ್ ಪೇಸ್ಟ್ ಮಾಡಿ.',
      errorEn: 'Please paste your Pro Pass link or code.'
    };
  }

  // Legacy ECDSA P-256 NDT1 offline token support
  if (token.startsWith('NDT1.')) {
    const verified = await verifySignedEntitlementToken(token);
    if (!verified.valid || !verified.payload) {
      return {
        ok: false,
        valid: false,
        code: verified.reason,
        errorKn: verified.errorKn || 'ತಪ್ಪಾದ Pass Key.',
        errorEn: verified.errorEn || 'Invalid Pass Key.'
      };
    }
    const receipt = createReceiptFromSignedPayload(verified.payload, token);
    await persistVerifiedPass(receipt);
    return { ok: true, valid: true, receipt, passToken: token };
  }

  try {
    const res = await fetch('/api/razorpay-restore', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ passToken: token })
    });
    const data = await safeParseJson<{
      ok?: boolean;
      valid?: boolean;
      code?: string;
      paymentId?: string;
      issuedAt?: number;
      expiresAt?: number;
      passToken?: string;
      email?: string;
      contact?: string;
      error?: string;
      errorKn?: string;
      errorEn?: string;
    }>(res);

    if (
      !res.ok ||
      !data?.valid ||
      !data.paymentId ||
      typeof data.issuedAt !== 'number' ||
      typeof data.expiresAt !== 'number' ||
      !data.passToken
    ) {
      return {
        ok: false,
        valid: false,
        code: data?.code,
        errorKn: data?.errorKn || 'ಈ ಪಾಸ್ ಲಿಂಕ್ / ಕೋಡ್ ಮಾನ್ಯವಾಗಿಲ್ಲ ಅಥವಾ ಅವಧಿ ಮುಗಿದಿದೆ.',
        errorEn: data?.errorEn || data?.error || 'This Pro Pass link or code is invalid or expired.'
      };
    }

    const receipt = createReceiptFromServerPass({
      paymentId: data.paymentId,
      issuedAt: data.issuedAt,
      expiresAt: data.expiresAt,
      passToken: data.passToken,
      holderEmail: data.email,
      holderContact: data.contact
    });
    await persistVerifiedPass(receipt);
    return { ok: true, valid: true, receipt, passToken: data.passToken };
  } catch {
    return {
      ok: false,
      valid: false,
      code: 'NETWORK_ERROR',
      errorKn: 'ಪಾಸ್ ಪರಿಶೀಲಿಸಲು ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕ ಅಗತ್ಯ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
      errorEn: 'Internet connection is required to verify your pass on a new device. Please try again.'
    };
  }
}

export async function restoreProPassWithPaymentId(
  paymentId: string,
  contact: string
): Promise<ServerPassResult> {
  const cleanId = paymentId.trim();
  const cleanContact = contact.trim();

  if (!cleanId || !cleanContact) {
    return {
      ok: false,
      valid: false,
      code: 'MISSING_FIELDS',
      errorKn: 'ದಯವಿಟ್ಟು Payment ID (pay_...) ಮತ್ತು ಪಾವತಿಸಿದ ಮೊಬೈಲ್ ನಂಬರ್ / ಇಮೇಲ್ ನಮೂದಿಸಿ.',
      errorEn: 'Please enter both Payment ID (pay_...) and the mobile number or email used during payment.'
    };
  }

  try {
    const res = await fetch('/api/razorpay-restore', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ paymentId: cleanId, contact: cleanContact })
    });
    const data = await safeParseJson<{
      ok?: boolean;
      valid?: boolean;
      code?: string;
      paymentId?: string;
      issuedAt?: number;
      expiresAt?: number;
      passToken?: string;
      email?: string;
      contact?: string;
      error?: string;
      errorKn?: string;
      errorEn?: string;
    }>(res);

    if (
      !res.ok ||
      !data?.valid ||
      !data.paymentId ||
      typeof data.issuedAt !== 'number' ||
      typeof data.expiresAt !== 'number' ||
      !data.passToken
    ) {
      return {
        ok: false,
        valid: false,
        code: data?.code,
        errorKn: data?.errorKn || 'ಪಾವತಿ ವಿವರ ದೃಢೀಕರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. Payment ID ಮತ್ತು ಮೊಬೈಲ್ ನಂಬರ್ ಪರಿಶೀಲಿಸಿ.',
        errorEn: data?.errorEn || data?.error || 'Could not verify payment. Please check your Payment ID and phone/email.'
      };
    }

    const receipt = createReceiptFromServerPass({
      paymentId: data.paymentId,
      issuedAt: data.issuedAt,
      expiresAt: data.expiresAt,
      passToken: data.passToken,
      holderEmail: data.email,
      holderContact: data.contact
    });
    await persistVerifiedPass(receipt);
    return { ok: true, valid: true, receipt, passToken: data.passToken };
  } catch {
    return {
      ok: false,
      valid: false,
      code: 'NETWORK_ERROR',
      errorKn: 'ಸರ್ವರ್ ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಇಂಟರ್ನೆಟ್ ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
      errorEn: 'Unable to reach verification server. Check your internet connection and try again.'
    };
  }
}

export async function consumeStartupMagicLink(search: string): Promise<StartupMagicLinkResult> {
  const params = new URLSearchParams(search);
  const rawToken = params.get('pro_pass')?.trim() ?? '';
  if (!rawToken) {
    return { found: false, ok: false };
  }

  const res = await restoreProPassWithToken(rawToken);
  if (!res.ok || !res.receipt) {
    return {
      found: true,
      ok: false,
      errorKn: res.errorKn || 'ಪಾಸ್ ಲಿಂಕ್ ಪರಿಶೀಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
      errorEn: res.errorEn || 'Could not verify the Pro Pass link.'
    };
  }

  return {
    found: true,
    ok: true,
    receipt: res.receipt
  };
}
