import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  generateEntitlementKeyPair,
  signEntitlementToken,
  verifySignedEntitlementToken,
  type EntitlementPayload
} from '../src/utils/entitlementToken';
import {
  createReceiptFromSignedPayload,
  createSubscriptionReceipt,
  hasVerifiedServerEntitlement
} from '../src/utils/subscriptionManager';

describe('Sankranti Upgrade Step 5 — Signed Entitlement Token & Cloudflare Worker/D1 Hardening', () => {
  const samplePayload: EntitlementPayload = {
    v: 1,
    jti: 'jti_payNyaya202701',
    rcpt: 'ND-2027-202701',
    email: 'citizen@nyayadevate.in',
    name: 'ವಿಶ್ವನಾಥ ಶರ್ಮಾ',
    plan: 'ANNUAL_99',
    prov: 'razorpay',
    pref: 'pay_Nyaya202701',
    amt: 99,
    iat: Math.floor(Date.parse('2027-01-14T00:00:00Z') / 1000),
    exp: Math.floor(Date.parse('2028-01-14T00:00:00Z') / 1000)
  };

  it('signs and cryptographically verifies a valid ECDSA P-256 NDT1 entitlement token (including Kannada names)', async () => {
    const { publicJwk, privateJwk } = await generateEntitlementKeyPair();
    const token = await signEntitlementToken(samplePayload, privateJwk);
    expect(token.startsWith('NDT1.')).toBe(true);

    const res = await verifySignedEntitlementToken(
      token,
      publicJwk,
      Date.parse('2027-02-01T00:00:00Z')
    );
    expect(res.valid).toBe(true);
    expect(res.payload?.name).toBe('ವಿಶ್ವನಾಥ ಶರ್ಮಾ');
    expect(res.payload?.rcpt).toBe('ND-2027-202701');
  });

  it('rejects tampered payloads immediately (prevents localStorage / token forgery)', async () => {
    const { publicJwk, privateJwk } = await generateEntitlementKeyPair();
    const token = await signEntitlementToken(samplePayload, privateJwk);
    const [prefix, payloadB64, sigB64] = token.split('.');
    const tamperedB64 = `${payloadB64.slice(0, -2)}${payloadB64.endsWith('AA') ? 'BB' : 'AA'}`;

    const res = await verifySignedEntitlementToken(
      `${prefix}.${tamperedB64}.${sigB64}`,
      publicJwk,
      Date.parse('2027-02-01T00:00:00Z')
    );
    expect(res.valid).toBe(false);
  });

  it('rejects tokens signed by an unauthorized/forged private key', async () => {
    const realKeys = await generateEntitlementKeyPair();
    const attackerKeys = await generateEntitlementKeyPair();
    const forgedToken = await signEntitlementToken(samplePayload, attackerKeys.privateJwk);

    const res = await verifySignedEntitlementToken(
      forgedToken,
      realKeys.publicJwk,
      Date.parse('2027-02-01T00:00:00Z')
    );
    expect(res.valid).toBe(false);
    expect(res.reason).toBe('INVALID_SIGNATURE');
  });

  it('rejects expired signed entitlement tokens after 365 days', async () => {
    const { publicJwk, privateJwk } = await generateEntitlementKeyPair();
    const token = await signEntitlementToken(samplePayload, privateJwk);

    const res = await verifySignedEntitlementToken(
      token,
      publicJwk,
      Date.parse('2028-02-01T00:00:00Z')
    );
    expect(res.valid).toBe(false);
    expect(res.reason).toBe('EXPIRED');
  });

  it('distinguishes SERVER_SIGNED entitlements from spoofable LOCAL_UNVERIFIED or DEMO receipts', async () => {
    const localOnly = createSubscriptionReceipt({
      holderName: 'Local Test',
      holderEmail: 'test@example.com',
      provider: 'razorpay',
      paymentRef: 'pay_Fake123456',
      issuedAtIso: '2027-01-14T00:00:00Z',
      isDemo: false
    });
    expect(hasVerifiedServerEntitlement(localOnly, Date.parse('2027-02-01T00:00:00Z'))).toBe(false);

    const { privateJwk } = await generateEntitlementKeyPair();
    const token = await signEntitlementToken(samplePayload, privateJwk);
    const verified = createReceiptFromSignedPayload(samplePayload, token);
    expect(hasVerifiedServerEntitlement(verified, Date.parse('2027-02-01T00:00:00Z'))).toBe(true);
  });

  it('keeps entitlementToken.ts, subscriptionManager.ts & SubscriptionBillingPanel.tsx 100% zero-fetch', () => {
    const files = [
      'src/utils/entitlementToken.ts',
      'src/utils/subscriptionManager.ts',
      'src/components/SubscriptionBillingPanel.tsx'
    ];
    for (const rel of files) {
      const src = fs.readFileSync(path.join(process.cwd(), rel), 'utf8');
      expect(/\bfetch\s*\(|XMLHttpRequest|axios/i.test(src)).toBe(false);
    }
  });

  it('hardens Cloudflare D1 schema with entitlement_tokens revocation support', () => {
    const sql = fs.readFileSync(path.join(process.cwd(), 'docs/billing/d1-schema.sql'), 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS entitlement_tokens');
    expect(sql).toContain('revoked INTEGER');
    expect(sql).toContain('payment_events');
  });

  it('hardens Cloudflare Worker with constant-time HMAC, Razorpay+Cashfree, refund revocation & ECDSA signing', () => {
    const worker = fs.readFileSync(
      path.join(process.cwd(), 'docs/billing/cloudflare-worker-webhook.mjs'),
      'utf8'
    );
    expect(worker).toContain('timingSafeEqualStr');
    expect(worker).toContain('/api/webhooks/razorpay');
    expect(worker).toContain('/api/webhooks/cashfree');
    expect(worker).toContain('ENTITLEMENT_PRIVATE_JWK');
    expect(worker).toContain('revokeByPaymentId');
  });

  it('provides January launch keygen script and wrangler.toml.example', () => {
    expect(fs.existsSync(path.join(process.cwd(), 'docs/billing/generate-entitlement-keys.mjs'))).toBe(true);
    expect(fs.existsSync(path.join(process.cwd(), 'docs/billing/wrangler.toml.example'))).toBe(true);
  });
});