import { describe, it, expect, vi, afterEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  PRO_PASS_VALIDITY_MS,
  bytesToHex,
  doesContactMatchPayment,
  extractPassTokenFromInput,
  normalizeIndianPhoneLast10,
  signProPassToken,
  verifyProPassToken,
  verifyRazorpayCheckoutSignature
} from '../src/utils/proPassToken';
import {
  buildProPassMagicLink,
  buildWhatsAppPassShareUrl,
  createReceiptFromServerPass,
  formatValidityDateDMY,
  getActiveProPassSummary,
  hasVerifiedServerEntitlement
} from '../src/utils/subscriptionManager';
import {
  consumeStartupMagicLink,
  restoreProPassWithPaymentId,
  restoreProPassWithToken
} from '../src/utils/proPassClient';
import { buildUpiFirstRazorpayOptions } from '../src/components/RazorpayCheckoutBox';
import { onRequestPost as orderPost } from '../functions/api/razorpay-order';
import { onRequestPost as verifyPost } from '../functions/api/razorpay-verify';
import { onRequestPost as restorePost } from '../functions/api/razorpay-restore';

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

describe('₹99 1-Year Pro Pass — UPI-First Checkout & Cross-Device Recognition', () => {
  const originalFetch = globalThis.fetch;

  afterEach(() => {
    globalThis.fetch = originalFetch;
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

    // Extracts token cleanly from full Magic Link URL
    const magicUrl = buildProPassMagicLink(token);
    expect(magicUrl).toBe(`https://nyayadevate.in/?pro_pass=${encodeURIComponent(token)}`);
    expect(extractPassTokenFromInput(magicUrl)).toBe(token);
    const urlRes = await verifyProPassToken(magicUrl, secret, issuedAt + 60_000);
    expect(urlRes.valid).toBe(true);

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

  it('verifies Razorpay signature via /api/razorpay-verify and mints a 365-day ND1 passToken', async () => {
    const keySecret = 'rzp_secret_verify_test';
    const passSecret = 'dedicated_pass_hmac_secret';
    const orderId = 'order_Verify9901';
    const paymentId = 'pay_Verify9901';
    const createdAtSec = Math.floor(Date.now() / 1000) - 10;
    const signature = await computeRazorpayHexSignature(orderId, paymentId, keySecret);

    expect(await verifyRazorpayCheckoutSignature(orderId, paymentId, signature, keySecret)).toBe(true);

    globalThis.fetch = vi.fn().mockResolvedValue(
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

    const res = await verifyPost({
      request: new Request('https://nyayadevate.in/api/razorpay-verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          razorpay_order_id: orderId,
          razorpay_payment_id: paymentId,
          razorpay_signature: signature
        })
      }),
      env: {
        RAZORPAY_KEY_ID: 'rzp_live_test',
        RAZORPAY_KEY_SECRET: keySecret,
        PASS_SIGNING_SECRET: passSecret
      }
    });

    expect(res.status).toBe(200);
    const data = (await res.json()) as {
      ok: boolean;
      valid: boolean;
      paymentId: string;
      issuedAt: number;
      expiresAt: number;
      passToken: string;
    };
    expect(data.ok).toBe(true);
    expect(data.valid).toBe(true);
    expect(data.paymentId).toBe(paymentId);
    expect(data.issuedAt).toBe(createdAtSec * 1000);
    expect(data.expiresAt).toBe(createdAtSec * 1000 + PRO_PASS_VALIDITY_MS);
    expect(data.passToken.startsWith('ND1.')).toBe(true);

    const check = await verifyProPassToken(data.passToken, passSecret);
    expect(check.valid).toBe(true);
    expect(check.payload?.paymentId).toBe(paymentId);
  });

  it('restores Pro Pass via /api/razorpay-restore Mode A (Magic Link / ND1 token) with zero Razorpay API calls', async () => {
    const passSecret = 'restore_mode_a_secret';
    const issuedAt = Date.now() - 5 * 24 * 60 * 60 * 1000;
    const expiresAt = issuedAt + PRO_PASS_VALIDITY_MS;
    const token = await signProPassToken(
      { paymentId: 'pay_ModeARestore01', issuedAt, expiresAt },
      passSecret
    );

    const mockFetch = vi.fn();
    globalThis.fetch = mockFetch as unknown as typeof fetch;

    const res = await restorePost({
      request: new Request('https://nyayadevate.in/api/razorpay-restore', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passToken: buildProPassMagicLink(token) })
      }),
      env: { PASS_SIGNING_SECRET: passSecret }
    });

    expect(res.status).toBe(200);
    expect(mockFetch).not.toHaveBeenCalled();
    const data = (await res.json()) as { valid: boolean; paymentId: string; expiresAt: number; passToken: string };
    expect(data.valid).toBe(true);
    expect(data.paymentId).toBe('pay_ModeARestore01');
    expect(data.expiresAt).toBe(expiresAt);
    expect(data.passToken).toBe(token);

    // Expired token returns 403 with polite Kannada expiry error
    const expiredToken = await signProPassToken(
      {
        paymentId: 'pay_OldExpired01',
        issuedAt: Date.now() - 400 * 24 * 60 * 60 * 1000,
        expiresAt: Date.now() - 35 * 24 * 60 * 60 * 1000
      },
      passSecret
    );
    const expRes = await restorePost({
      request: new Request('https://nyayadevate.in/api/razorpay-restore', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passToken: expiredToken })
      }),
      env: { PASS_SIGNING_SECRET: passSecret }
    });
    expect(expRes.status).toBe(403);
    const expJson = (await expRes.json()) as { valid: boolean; errorKn: string };
    expect(expJson.valid).toBe(false);
    expect(expJson.errorKn).toContain('1 ವರ್ಷದ ಅವಧಿ ಮುಗಿದಿದೆ');
  });

  it('restores Pro Pass via /api/razorpay-restore Mode B (Payment ID + Phone/Email) preserving original expiry and blocking mismatches', async () => {
    const keySecret = 'rzp_mode_b_secret';
    const paidAtSec = Math.floor((Date.now() - 100 * 24 * 60 * 60 * 1000) / 1000); // 100 days ago
    const expectedExpiresAt = paidAtSec * 1000 + PRO_PASS_VALIDITY_MS;

    const env = { RAZORPAY_KEY_ID: 'rzp_live_modeb', RAZORPAY_KEY_SECRET: keySecret };

    // 1. Valid captured payment + matching phone
    globalThis.fetch = vi.fn().mockImplementation(async () =>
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

    const okRes = await restorePost({
      request: new Request('https://nyayadevate.in/api/razorpay-restore', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paymentId: 'pay_ModeBValid01', contact: '98765-43210' })
      }),
      env
    });
    expect(okRes.status).toBe(200);
    const okData = (await okRes.json()) as {
      valid: boolean;
      paymentId: string;
      issuedAt: number;
      expiresAt: number;
      passToken: string;
    };
    expect(okData.valid).toBe(true);
    expect(okData.issuedAt).toBe(paidAtSec * 1000);
    expect(okData.expiresAt).toBe(expectedExpiresAt); // Exact remaining validity, NEVER reset!
    expect(okData.passToken.startsWith('ND1.')).toBe(true);

    // 2. Mismatched phone number -> 403
    const mismatchRes = await restorePost({
      request: new Request('https://nyayadevate.in/api/razorpay-restore', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paymentId: 'pay_ModeBValid01', contact: '9000000000' })
      }),
      env
    });
    expect(mismatchRes.status).toBe(403);
    const mismatchData = (await mismatchRes.json()) as { code: string; errorKn: string };
    expect(mismatchData.code).toBe('CONTACT_MISMATCH');
    expect(mismatchData.errorKn).toContain('ಮೊಬೈಲ್ ನಂಬರ್');

    // 3. Uncaptured payment -> 400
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
        body: JSON.stringify({ paymentId: 'pay_Uncaptured01', contact: '9876543210' })
      }),
      env
    });
    expect(failRes.status).toBe(400);
    const failData = (await failRes.json()) as { code: string };
    expect(failData.code).toBe('PAYMENT_NOT_CAPTURED');

    // 4. Payment older than 365 days -> 403 EXPIRED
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
        body: JSON.stringify({ paymentId: 'pay_Expired370d', contact: '9876543210' })
      }),
      env
    });
    expect(expiredRes.status).toBe(403);
    const expiredData = (await expiredRes.json()) as { code: string; errorKn: string };
    expect(expiredData.code).toBe('EXPIRED');
    expect(expiredData.errorKn).toContain('1 ವರ್ಷದ ಅವಧಿ ಮುಗಿದಿದೆ');
  });

  it('persists ND1 pass receipts, builds Magic Link / WhatsApp URLs, and handles startup ?pro_pass= restoration', async () => {
    const issuedAt = Date.parse('2026-12-26T00:00:00Z');
    const expiresAt = issuedAt + PRO_PASS_VALIDITY_MS;
    const token = 'ND1.eyJwYXltZW50SWQiOiJwYXlfQ2xpZW50MDEifQ.mockhmacsig';

    const rec = createReceiptFromServerPass({
      paymentId: 'pay_Client01',
      issuedAt,
      expiresAt,
      passToken: token
    });
    expect(hasVerifiedServerEntitlement(rec, issuedAt + 1000)).toBe(true);
    expect(hasVerifiedServerEntitlement(rec, expiresAt + 1000)).toBe(false);

    const summary = getActiveProPassSummary(rec, issuedAt + 1000);
    expect(summary?.paymentId).toBe('pay_Client01');
    expect(summary?.validUntilDMY).toBe(formatValidityDateDMY(expiresAt));

    const waUrl = buildWhatsAppPassShareUrl(token, '26/12/2027', 'kn');
    expect(waUrl.startsWith('https://wa.me/?text=')).toBe(true);
    expect(decodeURIComponent(waUrl)).toContain('https://nyayadevate.in/?pro_pass=');

    // Mocked startup Magic Link verification
    globalThis.fetch = vi.fn().mockImplementation(async () =>
      new Response(
        JSON.stringify({
          ok: true,
          valid: true,
          paymentId: 'pay_MagicLink01',
          issuedAt,
          expiresAt,
          passToken: token
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      )
    ) as unknown as typeof fetch;

    const startupRes = await consumeStartupMagicLink(`?pro_pass=${encodeURIComponent(token)}`);
    expect(startupRes.found).toBe(true);
    expect(startupRes.ok).toBe(true);
    expect(startupRes.receipt?.paymentId).toBe('pay_MagicLink01');

    const restoreTokenRes = await restoreProPassWithToken(token);
    expect(restoreTokenRes.ok).toBe(true);

    const restoreIdRes = await restoreProPassWithPaymentId('pay_MagicLink01', '9876543210');
    expect(restoreIdRes.ok).toBe(true);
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

  it('enforces ultra-clean ₹99 ProPassView UI with zero pre-checkout Name/Email form and collapsed restore toggle', () => {
    const proViewSrc = fs.readFileSync(path.join(process.cwd(), 'src/components/ProPassView.tsx'), 'utf8');
    const checkoutSrc = fs.readFileSync(path.join(process.cwd(), 'src/components/RazorpayCheckoutBox.tsx'), 'utf8');
    const appSrc = fs.readFileSync(path.join(process.cwd(), 'src/App.tsx'), 'utf8');

    expect(proViewSrc).toContain('ಒಮ್ಮೆ ಮಾತ್ರ • 1 ವರ್ಷದ Pro • ಎಲ್ಲಾ ಡಿವೈಸ್‌ಗಳಲ್ಲಿ ಬಳಸಿ • Auto-Debit ಇಲ್ಲ');
    expect(proViewSrc).not.toContain('SubscriptionBillingPanel');
    expect(checkoutSrc).toContain('ಪಾವತಿಸಿ — UPI / GPay / PhonePe');
    expect(checkoutSrc).toContain('ತೆರೆಯುತ್ತಿದೆ...');
    expect(checkoutSrc).toContain('ಈಗಾಗಲೇ ಪಾವತಿಸಿದ್ದೀರಾ? ಬೇರೆ ಡಿವೈಸ್‌ನಲ್ಲಿ ಅನ್‌ಲಾಕ್ ಮಾಡಿ (Restore Pass)');
    expect(checkoutSrc).toContain('💻 ಕಂಪ್ಯೂಟರ್ / ಬೇರೆ ಫೋನ್‌ನಲ್ಲಿ ಬಳಸಿ');
    expect(checkoutSrc).toContain('📲 WhatsApp ನಲ್ಲಿ ಪಾಸ್ ಲಿಂಕ್ ಉಳಿಸಿ');
    expect(checkoutSrc).toContain('🔗 ಲಿಂಕ್ ಕಾಪಿ ಮಾಡಿ');
    expect(checkoutSrc).not.toContain('ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರು');
    expect(checkoutSrc).not.toContain('ಇಮೇಲ್ ವಿಳಾಸ (ರಸೀದಿಗಾಗಿ)');
    expect(appSrc).toContain('pro_pass');
    expect(appSrc).toContain('✓ 1 ವರ್ಷದ Pro ಈ ಡಿವೈಸ್‌ನಲ್ಲೂ ಸಕ್ರಿಯಗೊಂಡಿದೆ!');
  });
});
