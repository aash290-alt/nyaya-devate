/**
 * NYAYA DEVATE — Hardened Cloudflare Worker Payment Webhook & Signed Entitlement API
 * Deploy after Razorpay / Cashfree KYC approval with secrets:
 *   wrangler secret put RAZORPAY_WEBHOOK_SECRET
 *   wrangler secret put CASHFREE_WEBHOOK_SECRET
 *   wrangler secret put ENTITLEMENT_PRIVATE_JWK   (generated via node docs/billing/generate-entitlement-keys.mjs)
 */

const ALLOWED_ORIGINS = new Set([
  'https://nyayadevate.in',
  'https://www.nyayadevate.in',
  'http://localhost:4173',
  'http://localhost:5173'
]);

function corsHeaders(request) {
  const origin = request.headers.get('origin') || '';
  const allowOrigin = ALLOWED_ORIGINS.has(origin) ? origin : 'https://nyayadevate.in';
  return {
    'content-type': 'application/json; charset=utf-8',
    'access-control-allow-origin': allowOrigin,
    'access-control-allow-methods': 'GET, POST, OPTIONS',
    'access-control-allow-headers': 'content-type',
    'cache-control': 'no-store'
  };
}

function timingSafeEqualStr(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function bytesToBase64Url(bytes) {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

async function computeHmacSha256Bytes(payload, secret) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sigBuf = await crypto.subtle.sign('HMAC', key, enc.encode(payload));
  return new Uint8Array(sigBuf);
}

async function verifyRazorpaySignature(rawBody, secret, expectedHex) {
  if (!secret || !expectedHex) return false;
  const bytes = await computeHmacSha256Bytes(rawBody, secret);
  const computedHex = [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');
  return timingSafeEqualStr(computedHex, expectedHex.trim().toLowerCase());
}

async function verifyCashfreeSignature(timestamp, rawBody, secret, expectedB64) {
  if (!secret || !timestamp || !expectedB64) return false;
  const bytes = await computeHmacSha256Bytes(`${timestamp}${rawBody}`, secret);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return timingSafeEqualStr(btoa(binary), expectedB64.trim());
}

async function signEntitlementToken(payload, privateJwkJson) {
  if (!privateJwkJson) return null;
  const privateJwk = typeof privateJwkJson === 'string' ? JSON.parse(privateJwkJson) : privateJwkJson;
  const payloadB64 = bytesToBase64Url(new TextEncoder().encode(JSON.stringify(payload)));
  const signingInput = `NDT1.${payloadB64}`;
  const key = await crypto.subtle.importKey(
    'jwk',
    privateJwk,
    { name: 'ECDSA', namedCurve: 'P-256' },
    false,
    ['sign']
  );
  const sigBuf = await crypto.subtle.sign(
    { name: 'ECDSA', hash: 'SHA-256' },
    key,
    new TextEncoder().encode(signingInput)
  );
  return `${signingInput}.${bytesToBase64Url(new Uint8Array(sigBuf))}`;
}

async function issueSubscriptionAndToken(env, { provider, paymentId, orderId, email, name, amountInr }) {
  const nowMs = Date.now();
  const nowIso = new Date(nowMs).toISOString();
  const validMs = nowMs + 365 * 24 * 60 * 60 * 1000;
  const validUntilIso = new Date(validMs).toISOString();
  const receiptNo = `ND-${nowIso.slice(0, 4)}-${paymentId.replace(/[^A-Za-z0-9]/g, '').slice(-6).toUpperCase().padStart(6, '0')}`;
  const jti = `jti_${paymentId.replace(/[^A-Za-z0-9]/g, '')}`;

  await env.DB.prepare(
    `INSERT OR IGNORE INTO subscriptions
     (receipt_no, user_email, provider, payment_id, order_id, amount_inr, status, issued_at, valid_until)
     VALUES (?, ?, ?, ?, ?, ?, 'ACTIVE', ?, ?)`
  )
    .bind(receiptNo, email, provider, paymentId, orderId || '', amountInr, nowIso, validUntilIso)
    .run();

  const signedToken = await signEntitlementToken(
    {
      v: 1,
      jti,
      rcpt: receiptNo,
      email,
      name: name || 'Nyaya Devate Member',
      plan: 'ANNUAL_99',
      prov: provider,
      pref: paymentId,
      amt: amountInr,
      iat: Math.floor(nowMs / 1000),
      exp: Math.floor(validMs / 1000)
    },
    env.ENTITLEMENT_PRIVATE_JWK
  );

  if (signedToken) {
    await env.DB.prepare(
      `INSERT OR IGNORE INTO entitlement_tokens
       (token_jti, receipt_no, payment_id, user_email, plan_code, signed_token, issued_at, valid_until, revoked)
       VALUES (?, ?, ?, ?, 'ANNUAL_99', ?, ?, ?, 0)`
    )
      .bind(jti, receiptNo, paymentId, email, signedToken, nowIso, validUntilIso)
      .run();
  }
}

async function revokeByPaymentId(env, paymentId, reason) {
  if (!paymentId || !env.DB) return;
  await env.DB.prepare(`UPDATE subscriptions SET status = 'REFUNDED' WHERE payment_id = ?`)
    .bind(paymentId)
    .run();
  await env.DB.prepare(`UPDATE entitlement_tokens SET revoked = 1, revoked_reason = ? WHERE payment_id = ?`)
    .bind(reason, paymentId)
    .run();
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const headers = corsHeaders(request);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers });
    }

    if (request.method === 'GET' && url.pathname === '/api/health') {
      return new Response(
        JSON.stringify({
          ok: true,
          service: 'nyaya-devate-billing',
          signingReady: Boolean(env.ENTITLEMENT_PRIVATE_JWK)
        }),
        { status: 200, headers }
      );
    }

    // 1. Razorpay Webhook (constant-time HMAC-SHA256 + idempotency + refund revocation)
    if (request.method === 'POST' && url.pathname === '/api/webhooks/razorpay') {
      const rawBody = await request.text();
      const signature = request.headers.get('x-razorpay-signature') || '';
      const eventId = request.headers.get('x-razorpay-event-id') || `rzp_${Date.now()}`;
      const valid = await verifyRazorpaySignature(rawBody, env.RAZORPAY_WEBHOOK_SECRET || '', signature);

      if (!valid) {
        return new Response(JSON.stringify({ ok: false, error: 'Invalid webhook signature' }), {
          status: 401,
          headers
        });
      }

      const evt = JSON.parse(rawBody);
      const payment = evt?.payload?.payment?.entity;
      const refund = evt?.payload?.refund?.entity;
      const paymentId = payment?.id || refund?.payment_id || '';

      if (env.DB) {
        await env.DB.prepare(
          `INSERT OR IGNORE INTO payment_events (event_id, provider, event_type, payment_id, signature_valid, received_at)
           VALUES (?, 'razorpay', ?, ?, 1, ?)`
        )
          .bind(eventId, evt?.event || 'unknown', paymentId, new Date().toISOString())
          .run();

        if (evt?.event === 'payment.captured' && paymentId) {
          const amountInr = Math.round((payment?.amount || 0) / 100);
          if (amountInr >= 99) {
            await issueSubscriptionAndToken(env, {
              provider: 'razorpay',
              paymentId,
              orderId: payment?.order_id || '',
              email: payment?.email || 'member@nyayadevate.in',
              name: payment?.notes?.name || 'Nyaya Devate Member',
              amountInr
            });
          }
        } else if (evt?.event === 'refund.processed' || evt?.event === 'payment.refunded') {
          await revokeByPaymentId(env, paymentId, evt.event);
        }
      }

      return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
    }

    // 2. Cashfree Webhook (constant-time HMAC-SHA256 + refund revocation)
    if (request.method === 'POST' && url.pathname === '/api/webhooks/cashfree') {
      const rawBody = await request.text();
      const ts = request.headers.get('x-webhook-timestamp') || '';
      const sig = request.headers.get('x-webhook-signature') || '';
      const valid = await verifyCashfreeSignature(ts, rawBody, env.CASHFREE_WEBHOOK_SECRET || '', sig);

      if (!valid) {
        return new Response(JSON.stringify({ ok: false, error: 'Invalid Cashfree signature' }), {
          status: 401,
          headers
        });
      }

      const evt = JSON.parse(rawBody);
      const paymentId = String(evt?.data?.payment?.cf_payment_id || evt?.data?.refund?.cf_payment_id || '');
      const eventType = evt?.type || 'unknown';

      if (env.DB && paymentId) {
        await env.DB.prepare(
          `INSERT OR IGNORE INTO payment_events (event_id, provider, event_type, payment_id, signature_valid, received_at)
           VALUES (?, 'cashfree', ?, ?, 1, ?)`
        )
          .bind(`cf_${eventType}_${paymentId}`, eventType, paymentId, new Date().toISOString())
          .run();

        if (eventType === 'PAYMENT_SUCCESS_WEBHOOK') {
          const amountInr = Math.round(Number(evt?.data?.payment?.payment_amount || 0));
          if (amountInr >= 99) {
            await issueSubscriptionAndToken(env, {
              provider: 'cashfree',
              paymentId: `CF${paymentId}`,
              orderId: evt?.data?.order?.order_id || '',
              email: evt?.data?.customer_details?.customer_email || 'member@nyayadevate.in',
              name: evt?.data?.customer_details?.customer_name || 'Nyaya Devate Member',
              amountInr
            });
          }
        } else if (eventType === 'REFUND_STATUS_WEBHOOK') {
          await revokeByPaymentId(env, `CF${paymentId}`, eventType);
        }
      }

      return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
    }

    // 3. Verify Payment & Fetch Signed NDT1 Entitlement Token
    if (request.method === 'GET' && url.pathname === '/api/verify-payment') {
      const paymentId = (url.searchParams.get('paymentId') || '').trim();
      if (!paymentId || !env.DB) {
        return new Response(JSON.stringify({ active: false }), { status: 400, headers });
      }

      const row = await env.DB.prepare(
        `SELECT s.receipt_no, s.user_email, s.amount_inr, s.status, s.issued_at, s.valid_until,
                t.signed_token, t.revoked
         FROM subscriptions s
         LEFT JOIN entitlement_tokens t ON t.payment_id = s.payment_id
         WHERE s.payment_id = ? LIMIT 1`
      )
        .bind(paymentId)
        .first();

      const notExpired = Boolean(row && Date.parse(row.valid_until) > Date.now());
      const active = Boolean(row && row.status === 'ACTIVE' && row.revoked !== 1 && notExpired);

      return new Response(
        JSON.stringify({
          active,
          receipt: active ? row : null,
          entitlementToken: active ? row.signed_token || null : null
        }),
        { status: 200, headers }
      );
    }

    return new Response(JSON.stringify({ ok: true, message: 'Nyaya Devate Billing Worker Ready' }), {
      status: 200,
      headers
    });
  }
};