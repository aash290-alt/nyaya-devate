interface Env {
  RAZORPAY_KEY_ID?: string;
  RAZORPAY_KEY_SECRET?: string;
  ENTITLEMENT_PRIVATE_JWK?: string;
}

interface PagesContext {
  request: Request;
  env: Env;
}

const ANNUAL_PASS_INR = 99;
const ANNUAL_PASS_PAISE = 9900;
const VALIDITY_SECONDS = 365 * 24 * 60 * 60;

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    }
  });
}

function toArrayBuffer(bytes: Uint8Array): ArrayBuffer {
  const buf = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(buf).set(bytes);
  return buf;
}

function bytesToHex(bytes: Uint8Array): string {
  let out = '';
  for (let i = 0; i < bytes.length; i++) {
    out += bytes[i].toString(16).padStart(2, '0');
  }
  return out;
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function generateReceiptNo(issuedAtIso: string, paymentId: string): string {
  const year = issuedAtIso.slice(0, 4) || '2026';
  const cleaned = paymentId.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
  const tail = cleaned.slice(-6).padStart(6, '0');
  return `ND-${year}-${tail}`;
}

async function verifyRazorpaySignature(
  orderId: string,
  paymentId: string,
  signature: string,
  secret: string
): Promise<boolean> {
  const key = await crypto.subtle.importKey(
    'raw',
    toArrayBuffer(new TextEncoder().encode(secret)),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sigBuf = await crypto.subtle.sign(
    'HMAC',
    key,
    toArrayBuffer(new TextEncoder().encode(`${orderId}|${paymentId}`))
  );
  const expectedHex = bytesToHex(new Uint8Array(sigBuf));
  return timingSafeEqual(expectedHex, signature.toLowerCase());
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  const keyId = context.env.RAZORPAY_KEY_ID?.trim();
  const keySecret = context.env.RAZORPAY_KEY_SECRET?.trim();
  const privateJwkRaw = context.env.ENTITLEMENT_PRIVATE_JWK?.trim();

  if (!keyId || !keySecret || !privateJwkRaw) {
    return json({ ok: false, error: 'Server payment or signing keys are not configured.' }, 500);
  }

  let body: {
    razorpay_order_id?: unknown;
    razorpay_payment_id?: unknown;
    razorpay_signature?: unknown;
    name?: unknown;
    email?: unknown;
  };
  try {
    body = (await context.request.json()) as typeof body;
  } catch {
    return json({ ok: false, error: 'Invalid request body.' }, 400);
  }

  const orderId = typeof body.razorpay_order_id === 'string' ? body.razorpay_order_id.trim() : '';
  const paymentId = typeof body.razorpay_payment_id === 'string' ? body.razorpay_payment_id.trim() : '';
  const signature = typeof body.razorpay_signature === 'string' ? body.razorpay_signature.trim() : '';
  const name = typeof body.name === 'string' ? body.name.trim().slice(0, 80) : 'Nyaya Devate Member';
  const email = typeof body.email === 'string' ? body.email.trim().slice(0, 120) : '';

  if (!orderId || !paymentId || !signature || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ ok: false, error: 'Missing required payment verification details.' }, 400);
  }

  const sigValid = await verifyRazorpaySignature(orderId, paymentId, signature, keySecret);
  if (!sigValid) {
    return json({ ok: false, error: 'Payment signature verification failed.' }, 400);
  }

  const auth = btoa(`${keyId}:${keySecret}`);
  const payRes = await fetch(`https://api.razorpay.com/v1/payments/${encodeURIComponent(paymentId)}`, {
    headers: { Authorization: `Basic ${auth}` }
  });
  if (!payRes.ok) {
    return json({ ok: false, error: 'Unable to confirm payment status with Razorpay.' }, 502);
  }
  const payment = (await payRes.json()) as {
    id?: string;
    order_id?: string;
    amount?: number;
    currency?: string;
    status?: string;
  };
  if (
    payment.id !== paymentId ||
    payment.order_id !== orderId ||
    payment.amount !== ANNUAL_PASS_PAISE ||
    payment.currency !== 'INR' ||
    (payment.status !== 'captured' && payment.status !== 'authorized')
  ) {
    return json({ ok: false, error: 'Payment amount or status did not match 99 INR order.' }, 400);
  }

  let privateJwk: JsonWebKey;
  try {
    privateJwk = JSON.parse(privateJwkRaw) as JsonWebKey;
  } catch {
    return json({ ok: false, error: 'Invalid server signing key format.' }, 500);
  }

  const nowSec = Math.floor(Date.now() / 1000);
  const issuedAtIso = new Date(nowSec * 1000).toISOString();
  const payload = {
    v: 1 as const,
    jti: crypto.randomUUID(),
    rcpt: generateReceiptNo(issuedAtIso, paymentId),
    email,
    name: name || 'Nyaya Devate Member',
    plan: 'ANNUAL_99' as const,
    prov: 'razorpay' as const,
    pref: paymentId,
    amt: ANNUAL_PASS_INR,
    iat: nowSec,
    exp: nowSec + VALIDITY_SECONDS
  };

  const payloadB64 = bytesToBase64Url(new TextEncoder().encode(JSON.stringify(payload)));
  const signingInput = `NDT1.${payloadB64}`;

  const signingKey = await crypto.subtle.importKey(
    'jwk',
    privateJwk,
    { name: 'ECDSA', namedCurve: 'P-256' },
    false,
    ['sign']
  );

  const ecdsaSig = await crypto.subtle.sign(
    { name: 'ECDSA', hash: 'SHA-256' },
    signingKey,
    toArrayBuffer(new TextEncoder().encode(signingInput))
  );

  const token = `${signingInput}.${bytesToBase64Url(new Uint8Array(ecdsaSig))}`;
  return json({ ok: true, token, payload });
}