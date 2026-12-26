import { getOrCreateDeviceId, DEVICE_ID_STORAGE_KEY } from './deviceId';
import {
  createReceiptFromServerPass,
  hasVerifiedServerEntitlement,
  loadLocalSubscription,
  saveLocalSubscription,
  type SubscriptionReceipt
} from './subscriptionManager';

export { getOrCreateDeviceId, DEVICE_ID_STORAGE_KEY };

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
  devicesUsed?: number;
  maxDevices?: number;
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
  deviceId?: string;
}): Promise<ServerPassResult> {
  const deviceId = payload.deviceId?.trim() || getOrCreateDeviceId();

  try {
    const res = await fetch('/api/razorpay-verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        razorpay_order_id: payload.razorpay_order_id,
        razorpay_payment_id: payload.razorpay_payment_id,
        razorpay_signature: payload.razorpay_signature,
        deviceId
      })
    });
    const data = await safeParseJson<{
      ok?: boolean;
      valid?: boolean;
      code?: string;
      paymentId?: string;
      issuedAt?: number;
      expiresAt?: number;
      passToken?: string;
      devicesUsed?: number;
      maxDevices?: number;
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
        code: data?.code,
        devicesUsed: data?.devicesUsed,
        maxDevices: data?.maxDevices,
        errorKn:
          data?.errorKn ||
          data?.error ||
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
      holderContact: data.contact,
      devicesUsed: data.devicesUsed,
      maxDevices: data.maxDevices
    });
    await persistVerifiedPass(receipt);
    return {
      ok: true,
      valid: true,
      receipt,
      passToken: data.passToken,
      devicesUsed: data.devicesUsed,
      maxDevices: data.maxDevices
    };
  } catch {
    return {
      ok: false,
      valid: false,
      code: 'NETWORK_ERROR',
      errorKn: `ನೆಟ್‌ವರ್ಕ್ ದೋಷ. Restore Pass ನಲ್ಲಿ Payment ID (${payload.razorpay_payment_id}) ಬಳಸಿ ಅನ್‌ಲಾಕ್ ಮಾಡಿ.`,
      errorEn: `Network error during verification. Use Restore Pass with Payment ID ${payload.razorpay_payment_id}.`
    };
  }
}

export async function restoreProPassWithPaymentId(
  paymentId: string,
  contact: string,
  explicitDeviceId?: string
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

  const deviceId = explicitDeviceId?.trim() || getOrCreateDeviceId();

  try {
    const res = await fetch('/api/razorpay-restore', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ paymentId: cleanId, contact: cleanContact, deviceId })
    });
    const data = await safeParseJson<{
      ok?: boolean;
      valid?: boolean;
      code?: string;
      paymentId?: string;
      issuedAt?: number;
      expiresAt?: number;
      passToken?: string;
      devicesUsed?: number;
      maxDevices?: number;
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
        devicesUsed: data?.devicesUsed,
        maxDevices: data?.maxDevices,
        errorKn:
          data?.errorKn ||
          data?.error ||
          'ಪಾವತಿ ವಿವರ ದೃಢೀಕರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. Payment ID ಮತ್ತು ಮೊಬೈಲ್ ನಂಬರ್ ಪರಿಶೀಲಿಸಿ.',
        errorEn:
          data?.errorEn ||
          data?.error ||
          'Could not verify payment. Please check your Payment ID and phone/email.'
      };
    }

    const receipt = createReceiptFromServerPass({
      paymentId: data.paymentId,
      issuedAt: data.issuedAt,
      expiresAt: data.expiresAt,
      passToken: data.passToken,
      holderEmail: data.email,
      holderContact: data.contact,
      devicesUsed: data.devicesUsed,
      maxDevices: data.maxDevices
    });
    await persistVerifiedPass(receipt);
    return {
      ok: true,
      valid: true,
      receipt,
      passToken: data.passToken,
      devicesUsed: data.devicesUsed,
      maxDevices: data.maxDevices
    };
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
