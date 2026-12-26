import { describe, it, expect, vi, afterEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  PRO_PASS_VALIDITY_MS,
  bytesToHex,
  doesContactMatchPayment,
  normalizeIndianPhoneLast10,
  signProPassToken,
  verifyProPassToken,
  verifyRazorpayCheckoutSignature
} from '../src/utils/proPassToken';
import {
  DEVICE_LIMIT_REACHED_ERROR,
  MAX_KV_TTL_SECONDS,
  MIN_KV_TTL_SECONDS,
  computeKvExpirationTtl,
  type ProDevicesKvNamespace
} from '../src/utils/proDevicesKv';
import {
  createReceiptFromServerPass,
  formatValidityDateDMY,
  getActiveProPassSummary,
  hasVerifiedServerEntitlement
} from '../src/utils/subscriptionManager';
import {
  DEVICE_ID_STORAGE_KEY,
  getOrCreateDeviceId,
  restoreProPassWithPaymentId,
  verifyRazorpayCheckout
} from '../src/utils/proPassClient';
import { buildUpiFirstRazorpayOptions } from '../src/components/RazorpayCheckoutBox';
import { onRequestPost as orderPost } from '../functions/api/razorpay-order';
import { onRequestPost as verifyPost } from '../functions/api/razorpay-verify';
import { onRequestPost as restorePost } from '../functions/api/razorpay-restore';

interface MockKvEntry {
  value: string;
  expirationTtl?: number;
}

function createMockProDevicesKv(): ProDevicesKvNamespace & {
  store: Map<string, MockKvEntry>;
} {
  const store = new Map<string, MockKvEntry>();
  return {
    store,
    async get(key: string, type: 'json'): Promise<unknown> {
      const entry = store.get(key);
      if (!entry) return null;
      return type === 'json' ? JSON.parse(entry.value) : entry.value;
    },
    async put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void> {
      store.set(key, { value, expirationTtl: options?.expirationTtl });
    }
  };
}

async function computeRazorpayHexSignature(
  orderId: string,
  paymentId: string,
  secret: string
): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign(
    'HMAC',
    key,
    new TextEncoder().encode(`${orderId}|${paymentId}`)
  );
  return bytesToHex(new Uint8Array(sig));
}

describe('₹99 1-Year Pro Pass — Strict 2-Device Anti-Sharing & UPI-First Checkout', () => {
  const originalFetch = globalThis.fetch;
  const originalLocalStorage = globalThis.localStorage;

  afterEach(() => {
    globalThis.fetch = originalFetch;
    Object.defineProperty(globalThis, 'localStorage', {
      value: originalLocalStorage,
      configurable: true,
      writable: true
    });
    vi.restoreAllMocks();
  });

  it('signs and verifies compact ND1 HMAC-SHA256 tokens and rejects tampering or expiry', async () => {
    const secret = 'test-pass-signing-secret-2026';
    const issuedAt = Date.parse('2026-12-26T10:00:00Z');
    const expiresAt = issuedAt + PRO_PASS_VALIDITY_MS;

    const token = await signProPassToken(
      { paymentId: 'pay_TestCrossDev01', issuedAt, expiresAt },
      secret
    );
    expect(token.startsWith('ND1.')).toBe(true);
    expect(token.split('.')).toHaveLength(3);

    const validRes = await verifyProPassToken(token, secret, issuedAt + 60_000);
    expect(validRes.valid).toBe(true);
    expect(validRes.payload).toEqual({
      paymentId: 'pay_TestCrossDev01',
      issuedAt,
      expiresAt
    });

    // Rejects tampered payload
    const [prefix, payloadB64, sigB64] = token.split('.');
    const tampered = `${prefix}.${payloadB64.slice(0, -1)}${payloadB64.endsWith('A') ? 'B' : 'A'}.${sigB64}`;
    const tamperedRes = await verifyProPassToken(tampered, secret, issuedAt + 60_000);
    expect(tamperedRes.valid).toBe(false);
    expect(tamperedRes.code).toBe('INVALID_SIGNATURE');

    // Rejects wrong secret
    const wrongSecretRes = await verifyProPassToken(token, 'other-secret', issuedAt + 60_000);
    expect(wrongSecretRes.valid).toBe(false);

    // Rejects expired token after 365 days
    const expiredRes = await verifyProPassToken(token, secret, expiresAt + 1000);
    expect(expiredRes.valid).toBe(false);
    expect(expiredRes.code).toBe('EXPIRED');
    expect(expiredRes.errorKn).toContain('1 ವರ್ಷದ ಅವಧಿ ಮುಗಿದಿದೆ');
  });

  it('normalizes Indian phone numbers (last 10 digits) and emails for payer ownership matching', () => {
    expect(normalizeIndianPhoneLast10('+91 98765-43210')).toBe('9876543210');
    expect(normalizeIndianPhoneLast10('09876543210')).toBe('9876543210');
    expect(normalizeIndianPhoneLast10('12345')).toBe('');

    expect(doesContactMatchPayment('9876543210', '+919876543210', 'a@b.com')).toBe(true);
    expect(doesContactMatchPayment('+91 98765 43210', '9876543210', null)).toBe(true);
    expect(doesContactMatchPayment('Citizen@Example.COM', '+919876543210', 'citizen@example.com')).toBe(true);
    expect(doesContactMatchPayment('9999999999', '+919876543210', 'citizen@example.com')).toBe(false);
    expect(doesContactMatchPayment('other@example.com', '+919876543210', 'citizen@example.com')).toBe(false);
  });

  it('clamps Cloudflare KV expirationTtl cleanly between 60 seconds and 366 days', () => {
    const now = Date.parse('2026-12-26T00:00:00Z');
    expect(computeKvExpirationTtl(now + 10_000, now)).toBe(MIN_KV_TTL_SECONDS);
    expect(computeKvExpirationTtl(now + 1000 * 24 * 60 * 60 * 1000, now)).toBe(MAX_KV_TTL_SECONDS);
    expect(computeKvExpirationTtl(now + 365 * 24 * 60 * 60 * 1000, now)).toBe(365 * 24 * 60 * 60);
  });

  it('creates a ₹99 Razorpay order via /api/razorpay-order with empty {} body (zero pre-checkout form)', async () => {
    const mockFetch = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ id: 'order_ZeroForm01', amount: 9900, currency: 'INR' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      })
    );
    globalThis.fetch = mockFetch as unknown as typeof fetch;

    const res = await orderPost({
      request: new Request('https://nyayadevate.in/api/razorpay-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      }),
      env: { RAZORPAY_KEY_ID: 'rzp_live_key', RAZORPAY_KEY_SECRET: 'rzp_secret_123' }
    });

    expect(res.status).toBe(200);
    const data = (await res.json()) as Record<string, unknown>;
    expect(data.ok).toBe(true);
    expect(data.orderId).toBe('order_ZeroForm01');
    expect(data.amount).toBe(9900);
    expect(data.keyId).toBe('rzp_live_key');
    expect(mockFetch).toHaveBeenCalledTimes(1);
  });

  it('enforces strict 2-device limit: (a) Device 1 activates 1/2, (b) Device 1 re-check stays 1/2, (c) Device 2 restores 2/2, (d) Device 3 blocked with 403 DEVICE_LIMIT_REACHED', async () => {
    const kv = createMockProDevicesKv();
    const keySecret = 'rzp_secret_2device_test';
    const passSecret = 'dedicated_pass_hmac_secret';
    const orderId = 'order_TwoDev9901';
    const paymentId = 'pay_TwoDev9901';
    const createdAtSec = Math.floor((Date.now() - 30 * 24 * 60 * 60 * 1000) / 1000); // 30 days ago
    const expectedExpiresAt = createdAtSec * 1000 + PRO_PASS_VALIDITY_MS;
    const signature = await computeRazorpayHexSignature(orderId, paymentId, keySecret);

    expect(await verifyRazorpayCheckoutSignature(orderId, paymentId, signature, keySecret)).toBe(true);

    globalThis.fetch = vi.fn().mockImplementation(async () =>
      new Response(
        JSON.stringify({
          id: paymentId,
          order_id: orderId,
          amount: 9900,
          currency: 'INR',
          status: 'captured',
          created_at: createdAtSec,
          contact: '+919845012345',
          email: 'citizen@nyayadevate.in'
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      )
    ) as unknown as typeof fetch;

    const env = {
      RAZORPAY_KEY_ID: 'rzp_live_test',
      RAZORPAY_KEY_SECRET: keySecret,
      PASS_SIGNING_SECRET: passSecret,
      PRO_DEVICES_KV: kv
    };

    const device1 = 'device-phone-1111-aaaa';
    const device2 = 'device-laptop-2222-bbbb';
    const device3 = 'device-friend-3333-cccc';

    // (a) 1st device activation via /api/razorpay-verify -> 1/2
    const res1 = await verifyPost({
      request: new Request('https://nyayadevate.in/api/razorpay-verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          razorpay_order_id: orderId,
          razorpay_payment_id: paymentId,
          razorpay_signature: signature,
          deviceId: device1
        })
      }),
      env
    });

    expect(res1.status).toBe(200);
    const data1 = (await res1.json()) as {
      ok: boolean;
      valid: boolean;
      paymentId: string;
      issuedAt: number;
      expiresAt: number;
      passToken: string;
      devicesUsed: number;
      maxDevices: number;
    };
    expect(data1.ok).toBe(true);
    expect(data1.valid).toBe(true);
    expect(data1.paymentId).toBe(paymentId);
    expect(data1.issuedAt).toBe(createdAtSec * 1000);
    expect(data1.expiresAt).toBe(expectedExpiresAt);
    expect(data1.devicesUsed).toBe(1);
    expect(data1.maxDevices).toBe(2);
    expect(data1.passToken.startsWith('ND1.')).toBe(true);

    const storedAfter1 = kv.store.get(`pro_devices:${paymentId}`);
    expect(storedAfter1).toBeDefined();
    expect(JSON.parse(storedAfter1!.value).devices).toEqual([device1]);
    expect(storedAfter1!.expirationTtl).toBeGreaterThanOrEqual(MIN_KV_TTL_SECONDS);
    expect(storedAfter1!.expirationTtl).toBeLessThanOrEqual(MAX_KV_TTL_SECONDS);

    // (b) Same Device 1 re-activation via /api/razorpay-restore -> stays 1/2 (no slot wasted!)
    const res1Again = await restorePost({
      request: new Request('https://nyayadevate.in/api/razorpay-restore', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          paymentId,
          contact: '98450-12345',
          deviceId: device1
        })
      }),
      env
    });

    expect(res1Again.status).toBe(200);
    const data1Again = (await res1Again.json()) as {
      valid: boolean;
      devicesUsed: number;
      maxDevices: number;
      expiresAt: number;
    };
    expect(data1Again.valid).toBe(true);
    expect(data1Again.devicesUsed).toBe(1);
    expect(data1Again.maxDevices).toBe(2);
    expect(data1Again.expiresAt).toBe(expectedExpiresAt);

    // (c) 2nd device restore via /api/razorpay-restore -> 2/2 (preserves exact original expiry)
    const res2 = await restorePost({
      request: new Request('https://nyayadevate.in/api/razorpay-restore', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          paymentId,
          contact: 'citizen@nyayadevate.in',
          deviceId: device2
        })
      }),
      env
    });

    expect(res2.status).toBe(200);
    const data2 = (await res2.json()) as {
      valid: boolean;
      devicesUsed: number;
      maxDevices: number;
      expiresAt: number;
      passToken: string;
    };
    expect(data2.valid).toBe(true);
    expect(data2.devicesUsed).toBe(2);
    expect(data2.maxDevices).toBe(2);
    expect(data2.expiresAt).toBe(expectedExpiresAt);
    expect(data2.passToken.startsWith('ND1.')).toBe(true);

    const storedAfter2 = kv.store.get(`pro_devices:${paymentId}`);
    expect(JSON.parse(storedAfter2!.value).devices).toEqual([device1, device2]);

    // (d) 3rd device rejected with HTTP 403 DEVICE_LIMIT_REACHED and exact Kannada error
    const res3 = await restorePost({
      request: new Request('https://nyayadevate.in/api/razorpay-restore', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          paymentId,
          contact: '9845012345',
          deviceId: device3
        })
      }),
      env
    });

    expect(res3.status).toBe(403);
    const data3 = (await res3.json()) as {
      valid: boolean;
      code: string;
      error: string;
      errorKn: string;
      devicesUsed: number;
      maxDevices: number;
    };
    expect(data3.valid).toBe(false);
    expect(data3.code).toBe('DEVICE_LIMIT_REACHED');
    expect(data3.error).toBe(DEVICE_LIMIT_REACHED_ERROR);
    expect(data3.errorKn).toBe(DEVICE_LIMIT_REACHED_ERROR);
    expect(data3.devicesUsed).toBe(2);
    expect(data3.maxDevices).toBe(2);

    // Existing Device 2 re-check still succeeds even when 2/2 full
    const res2Again = await restorePost({
      request: new Request('https://nyayadevate.in/api/razorpay-restore', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          paymentId,
          contact: '9845012345',
          deviceId: device2
        })
      }),
      env
    });
    expect(res2Again.status).toBe(200);
    const data2Again = (await res2Again.json()) as { valid: boolean; devicesUsed: number };
    expect(data2Again.valid).toBe(true);
    expect(data2Again.devicesUsed).toBe(2);
  });

  it('(e) rejects old ?pro_pass= / passToken-only restore with HTTP 403 MAGIC_LINK_DISABLED', async () => {
    const passSecret = 'restore_mode_a_disabled_secret';
    const issuedAt = Date.now() - 5 * 24 * 60 * 60 * 1000;
    const expiresAt = issuedAt + PRO_PASS_VALIDITY_MS;
    const token = await signProPassToken(
      { paymentId: 'pay_OldMagicLink01', issuedAt, expiresAt },
      passSecret
    );

    const mockFetch = vi.fn();
    globalThis.fetch = mockFetch as unknown as typeof fetch;

    const res = await restorePost({
      request: new Request('https://nyayadevate.in/api/razorpay-restore', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          passToken: `https://nyayadevate.in/?pro_pass=${encodeURIComponent(token)}`
        })
      }),
      env: {
        RAZORPAY_KEY_ID: 'rzp_live_test',
        RAZORPAY_KEY_SECRET: 'rzp_secret',
        PASS_SIGNING_SECRET: passSecret,
        PRO_DEVICES_KV: createMockProDevicesKv()
      }
    });

    expect(res.status).toBe(403);
    expect(mockFetch).not.toHaveBeenCalled();
    const data = (await res.json()) as { valid: boolean; code: string; errorKn: string };
    expect(data.valid).toBe(false);
    expect(data.code).toBe('MAGIC_LINK_DISABLED');
    expect(data.errorKn).toContain('Payment ID');
  });

  it('fails closed with HTTP 503 when PRO_DEVICES_KV is missing in production and rejects invalid deviceId with 400', async () => {
    const keySecret = 'rzp_kv_missing_secret';
    const orderId = 'order_NoKv01';
    const paymentId = 'pay_NoKv01';
    const signature = await computeRazorpayHexSignature(orderId, paymentId, keySecret);

    // Missing KV on /api/razorpay-verify -> 503
    const verifyNoKv = await verifyPost({
      request: new Request('https://nyayadevate.in/api/razorpay-verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          razorpay_order_id: orderId,
          razorpay_payment_id: paymentId,
          razorpay_signature: signature,
          deviceId: 'valid-device-1234'
        })
      }),
      env: {
        RAZORPAY_KEY_ID: 'rzp_live_test',
        RAZORPAY_KEY_SECRET: keySecret
      }
    });
    expect(verifyNoKv.status).toBe(503);
    const verifyNoKvJson = (await verifyNoKv.json()) as { valid: boolean; code: string };
    expect(verifyNoKvJson.valid).toBe(false);
    expect(verifyNoKvJson.code).toBe('KV_NOT_CONFIGURED');

    // Missing KV on /api/razorpay-restore -> 503
    const restoreNoKv = await restorePost({
      request: new Request('https://nyayadevate.in/api/razorpay-restore', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          paymentId,
          contact: '9876543210',
          deviceId: 'valid-device-1234'
        })
      }),
      env: {
        RAZORPAY_KEY_ID: 'rzp_live_test',
        RAZORPAY_KEY_SECRET: keySecret
      }
    });
    expect(restoreNoKv.status).toBe(503);
    const restoreNoKvJson = (await restoreNoKv.json()) as { valid: boolean; code: string };
    expect(restoreNoKvJson.valid).toBe(false);
    expect(restoreNoKvJson.code).toBe('KV_NOT_CONFIGURED');

    // Short/missing deviceId -> 400 INVALID_DEVICE_ID
    const shortDeviceRes = await restorePost({
      request: new Request('https://nyayadevate.in/api/razorpay-restore', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          paymentId,
          contact: '9876543210',
          deviceId: 'short'
        })
      }),
      env: {
        RAZORPAY_KEY_ID: 'rzp_live_test',
        RAZORPAY_KEY_SECRET: keySecret,
        PRO_DEVICES_KV: createMockProDevicesKv()
      }
    });
    expect(shortDeviceRes.status).toBe(400);
    const shortDeviceJson = (await shortDeviceRes.json()) as { code: string };
    expect(shortDeviceJson.code).toBe('INVALID_DEVICE_ID');
  });

  it('blocks contact mismatches, uncaptured payments, and payments older than 365 days on /api/razorpay-restore', async () => {
    const kv = createMockProDevicesKv();
    const paidAtSec = Math.floor((Date.now() - 100 * 24 * 60 * 60 * 1000) / 1000);
    const env = {
      RAZORPAY_KEY_ID: 'rzp_live_modeb',
      RAZORPAY_KEY_SECRET: 'rzp_mode_b_secret',
      PRO_DEVICES_KV: kv
    };

    // 1. Mismatched phone number -> 403 CONTACT_MISMATCH
    globalThis.fetch = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          id: 'pay_ModeBValid01',
          amount: 9900,
          currency: 'INR',
          status: 'captured',
          created_at: paidAtSec,
          contact: '+919876543210',
          email: 'citizen@example.com'
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      )
    ) as unknown as typeof fetch;

    const mismatchRes = await restorePost({
      request: new Request('https://nyayadevate.in/api/razorpay-restore', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          paymentId: 'pay_ModeBValid01',
          contact: '9000000000',
          deviceId: 'device-mismatch-001'
        })
      }),
      env
    });
    expect(mismatchRes.status).toBe(403);
    const mismatchData = (await mismatchRes.json()) as { code: string; errorKn: string };
    expect(mismatchData.code).toBe('CONTACT_MISMATCH');
    expect(mismatchData.errorKn).toContain('ಮೊಬೈಲ್ ನಂಬರ್');

    // 2. Uncaptured payment -> 400 PAYMENT_NOT_CAPTURED
    globalThis.fetch = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          id: 'pay_Uncaptured01',
          amount: 9900,
          currency: 'INR',
          status: 'failed',
          created_at: paidAtSec,
          contact: '+919876543210'
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      )
    ) as unknown as typeof fetch;

    const failRes = await restorePost({
      request: new Request('https://nyayadevate.in/api/razorpay-restore', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          paymentId: 'pay_Uncaptured01',
          contact: '9876543210',
          deviceId: 'device-uncaptured-001'
        })
      }),
      env
    });
    expect(failRes.status).toBe(400);
    const failData = (await failRes.json()) as { code: string };
    expect(failData.code).toBe('PAYMENT_NOT_CAPTURED');

    // 3. Payment older than 365 days -> 403 EXPIRED
    const oldPaidSec = Math.floor((Date.now() - 370 * 24 * 60 * 60 * 1000) / 1000);
    globalThis.fetch = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          id: 'pay_Expired370d',
          amount: 9900,
          currency: 'INR',
          status: 'captured',
          created_at: oldPaidSec,
          contact: '+919876543210'
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      )
    ) as unknown as typeof fetch;

    const expiredRes = await restorePost({
      request: new Request('https://nyayadevate.in/api/razorpay-restore', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          paymentId: 'pay_Expired370d',
          contact: '9876543210',
          deviceId: 'device-expired-001'
        })
      }),
      env
    });
    expect(expiredRes.status).toBe(403);
    const expiredData = (await expiredRes.json()) as { code: string; errorKn: string };
    expect(expiredData.code).toBe('EXPIRED');
    expect(expiredData.errorKn).toContain('1 ವರ್ಷದ ಅವಧಿ ಮುಗಿದಿದೆ');
  });

  it('persists anonymous deviceId in localStorage and sends it automatically in verify and restore client calls', async () => {
    const storageMap = new Map<string, string>();
    Object.defineProperty(globalThis, 'localStorage', {
      value: {
        getItem: (k: string) => storageMap.get(k) ?? null,
        setItem: (k: string, v: string) => {
          storageMap.set(k, v);
        },
        removeItem: (k: string) => {
          storageMap.delete(k);
        }
      },
      configurable: true,
      writable: true
    });

    const id1 = getOrCreateDeviceId();
    const id2 = getOrCreateDeviceId();
    expect(id1.length).toBeGreaterThanOrEqual(8);
    expect(id2).toBe(id1);
    expect(storageMap.get(DEVICE_ID_STORAGE_KEY)).toBe(id1);

    const issuedAt = Date.parse('2026-12-26T00:00:00Z');
    const expiresAt = issuedAt + PRO_PASS_VALIDITY_MS;
    const token = 'ND1.eyJwYXltZW50SWQiOiJwYXlfQ2xpZW50MDEifQ.mockhmacsig';

    const rec = createReceiptFromServerPass({
      paymentId: 'pay_Client01',
      issuedAt,
      expiresAt,
      passToken: token,
      devicesUsed: 1,
      maxDevices: 2
    });
    expect(hasVerifiedServerEntitlement(rec, issuedAt + 1000)).toBe(true);
    expect(hasVerifiedServerEntitlement(rec, expiresAt + 1000)).toBe(false);

    const summary = getActiveProPassSummary(rec, issuedAt + 1000);
    expect(summary?.paymentId).toBe('pay_Client01');
    expect(summary?.validUntilDMY).toBe(formatValidityDateDMY(expiresAt));
    expect(summary?.devicesUsed).toBe(1);
    expect(summary?.maxDevices).toBe(2);

    const sentBodies: Array<Record<string, unknown>> = [];
    globalThis.fetch = vi.fn().mockImplementation(async (_url: unknown, init?: RequestInit) => {
      sentBodies.push(JSON.parse(String(init?.body ?? '{}')) as Record<string, unknown>);
      return new Response(
        JSON.stringify({
          ok: true,
          valid: true,
          paymentId: 'pay_Client01',
          issuedAt,
          expiresAt,
          passToken: token,
          devicesUsed: 1,
          maxDevices: 2
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    }) as unknown as typeof fetch;

    const verifyRes = await verifyRazorpayCheckout({
      razorpay_order_id: 'order_Client01',
      razorpay_payment_id: 'pay_Client01',
      razorpay_signature: 'deadbeef'
    });
    expect(verifyRes.ok).toBe(true);
    expect(verifyRes.devicesUsed).toBe(1);
    expect(verifyRes.maxDevices).toBe(2);
    expect(sentBodies[0].deviceId).toBe(id1);

    const restoreRes = await restoreProPassWithPaymentId('pay_Client01', '9876543210');
    expect(restoreRes.ok).toBe(true);
    expect(restoreRes.receipt?.devicesUsed).toBe(1);
    expect(sentBodies[1]).toEqual({
      paymentId: 'pay_Client01',
      contact: '9876543210',
      deviceId: id1
    });
  });

  it('configures Razorpay Checkout UPI-first with Nyaya Devate branding and hides EMI/PayLater', () => {
    const opts = buildUpiFirstRazorpayOptions({
      keyId: 'rzp_live_abc',
      orderId: 'order_abc',
      amount: 9900,
      currency: 'INR',
      lang: 'kn',
      onDismiss: () => {},
      onSuccess: () => {}
    });

    expect(opts.name).toBe('ನ್ಯಾಯ ದೇವತೆ');
    expect(opts.theme.color).toBe('#0B1426');
    expect(opts.config?.display?.sequence?.[0]).toBe('block.upi');
    expect(opts.config?.display?.blocks?.upi?.instruments).toEqual([{ method: 'upi' }]);
    expect(opts.config?.display?.hide).toEqual([{ method: 'emi' }, { method: 'paylater' }]);
  });

  it('removes all shareable Magic Link / WhatsApp Pass Link UI and ?pro_pass= auto-unlock while displaying honest 2-device UI copy', () => {
    const proViewSrc = fs.readFileSync(path.join(process.cwd(), 'src/components/ProPassView.tsx'), 'utf8');
    const checkoutSrc = fs.readFileSync(path.join(process.cwd(), 'src/components/RazorpayCheckoutBox.tsx'), 'utf8');
    const appSrc = fs.readFileSync(path.join(process.cwd(), 'src/App.tsx'), 'utf8');

    // Honest 2-device badge copy
    expect(proViewSrc).toContain('ಗರಿಷ್ಠ 2 ಡಿವೈಸ್‌ಗಳಲ್ಲಿ ಬಳಸಿ (1 ಫೋನ್ + 1 ಕಂಪ್ಯೂಟರ್)');
    expect(proViewSrc).not.toContain('ಎಲ್ಲಾ ಡಿವೈಸ್‌ಗಳಲ್ಲಿ ಬಳಸಿ');
    expect(proViewSrc).not.toContain('SubscriptionBillingPanel');

    // Clean UPI-first checkout, Active Pro status card, and 2-field Restore form
    expect(checkoutSrc).toContain('ಪಾವತಿಸಿ — UPI / GPay / PhonePe');
    expect(checkoutSrc).toContain('ತೆರೆಯುತ್ತಿದೆ...');
    expect(checkoutSrc).toContain('1 ವರ್ಷದ Pro ಪಾಸ್ ಸಕ್ರಿಯವಾಗಿದೆ ✓');
    expect(checkoutSrc).toContain('📋 ಕಾಪಿ');
    expect(checkoutSrc).toContain('ಸಕ್ರಿಯ ಡಿವೈಸ್‌ಗಳು:');
    expect(checkoutSrc).toContain(
      '💻 2ನೇ ಡಿವೈಸ್ (ಕಂಪ್ಯೂಟರ್ / ಬೇರೆ ಫೋನ್) ನಲ್ಲಿ ಬಳಸಲು: ನಿಮ್ಮ Payment ID ಮತ್ತು ಪಾವತಿಸಿದ ಮೊಬೈಲ್ ನಂಬರ್ ಬಳಸಿ ಅನ್‌ಲಾಕ್ ಮಾಡಿ (ಗರಿಷ್ಠ 2 ಡಿವೈಸ್).'
    );
    expect(checkoutSrc).toContain('ಈಗಾಗಲೇ ಪಾವತಿಸಿದ್ದೀರಾ? ಬೇರೆ ಡಿವೈಸ್‌ನಲ್ಲಿ ಅನ್‌ಲಾಕ್ ಮಾಡಿ (Restore Pass)');
    expect(checkoutSrc).toContain('Payment ID (pay_...)');
    expect(checkoutSrc).toContain('ಪಾವತಿಸಿದ ಮೊಬೈಲ್ ನಂಬರ್ / ಇಮೇಲ್');

    // Shareable Magic Link / WhatsApp Pass Link completely removed
    expect(checkoutSrc).not.toContain('WhatsApp ನಲ್ಲಿ ಪಾಸ್ ಲಿಂಕ್ ಉಳಿಸಿ');
    expect(checkoutSrc).not.toContain('ಲಿಂಕ್ ಕಾಪಿ ಮಾಡಿ');
    expect(checkoutSrc).not.toContain('1 ಟ್ಯಾಪ್‌ನಲ್ಲಿ');
    expect(checkoutSrc).not.toContain('pro_pass');
    expect(checkoutSrc).not.toContain('ಪಾಸ್ ಲಿಂಕ್ / ಕೋಡ್');
    expect(checkoutSrc).not.toContain('ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರು');
    expect(checkoutSrc).not.toContain('ಇಮೇಲ್ ವಿಳಾಸ (ರಸೀದಿಗಾಗಿ)');

    // Startup ?pro_pass= auto-unlock completely removed from App.tsx
    expect(appSrc).not.toContain('pro_pass');
    expect(appSrc).not.toContain('consumeStartupMagicLink');
  });
});
