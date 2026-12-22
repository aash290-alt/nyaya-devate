import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  ANNUAL_PLAN_INR,
  SUPPORT_EMAIL,
  buildReceiptText,
  buildSupportEmailLink,
  createSubscriptionReceipt,
  isSubscriptionActive,
  validatePaymentReference
} from '../src/utils/subscriptionManager';

describe('Week 3 Step 3.2 — ₹99/Year Subscription Verification, Digital Receipt & Webhook Scaffold', () => {
  it('validates Razorpay, Cashfree & 12-digit UPI UTR references and rejects malformed inputs', () => {
    expect(validatePaymentReference('pay_NyayaDevate01', 'razorpay').valid).toBe(true);
    expect(validatePaymentReference('bad_123', 'razorpay').valid).toBe(false);
    expect(validatePaymentReference('CF2026121901', 'cashfree').valid).toBe(true);
    expect(validatePaymentReference('435412345678', 'upi_utr').valid).toBe(true);
    expect(validatePaymentReference('12345', 'upi_utr').valid).toBe(false);
  });

  it('issues a ₹99 365-day receipt with deterministic receipt number and accurate expiry checks', () => {
    const issued = '2026-12-19T05:30:00.000Z';
    const rec = createSubscriptionReceipt({
      holderName: 'ವಿಶ್ವನಾಥ ಶರ್ಮಾ',
      holderEmail: 'member@nyayadevate.in',
      provider: 'razorpay',
      paymentRef: 'pay_Nyaya202699',
      issuedAtIso: issued
    });

    expect(rec.amountInr).toBe(ANNUAL_PLAN_INR);
    expect(rec.receiptNo).toBe('ND-2026-202699');
    expect(rec.validUntilIso.slice(0, 10)).toBe('2027-12-19');
    expect(isSubscriptionActive(rec, Date.parse('2027-01-15T00:00:00.000Z'))).toBe(true);
    expect(isSubscriptionActive(rec, Date.parse('2028-01-01T00:00:00.000Z'))).toBe(false);
  });

  it('includes BCI Rule 36 Not Legal Advice disclaimer & official support email in bilingual receipts', () => {
    const rec = createSubscriptionReceipt({
      holderName: 'Test User',
      holderEmail: 'user@example.com',
      provider: 'upi_utr',
      paymentRef: '435412345678'
    });
    const knText = buildReceiptText(rec, 'kn');
    const enText = buildReceiptText(rec, 'en');

    expect(knText).toContain('BCI Rule 36');
    expect(knText).toContain('ಕಾನೂನು ಸಲಹೆ ಅಲ್ಲ');
    expect(knText).toContain(SUPPORT_EMAIL);
    expect(enText).toContain('Not legal advice');
    expect(buildSupportEmailLink(rec, 'kn')).toContain(`mailto:${SUPPORT_EMAIL}`);
  });

  it('keeps client-side subscriptionManager & SubscriptionBillingPanel 100% browser-local with zero external fetch', () => {
    const mgrSrc = fs.readFileSync(path.join(process.cwd(), 'src/utils/subscriptionManager.ts'), 'utf8');
    const uiSrc = fs.readFileSync(path.join(process.cwd(), 'src/components/SubscriptionBillingPanel.tsx'), 'utf8');
    expect(/\bfetch\s*\(|XMLHttpRequest|axios/i.test(mgrSrc)).toBe(false);
    expect(/\bfetch\s*\(|XMLHttpRequest|axios/i.test(uiSrc)).toBe(false);
  });

  it('wires SubscriptionBillingPanel into LegalHubView.tsx', () => {
    const legalSrc = fs.readFileSync(path.join(process.cwd(), 'src/components/LegalHubView.tsx'), 'utf8');
    expect(legalSrc).toContain('SubscriptionBillingPanel');
  });

  it('provides Cloudflare Workers HMAC-SHA256 webhook & D1 schema in docs/billing/', () => {
    const workerSrc = fs.readFileSync(path.join(process.cwd(), 'docs/billing/cloudflare-worker-webhook.mjs'), 'utf8');
    const schemaSrc = fs.readFileSync(path.join(process.cwd(), 'docs/billing/d1-schema.sql'), 'utf8');
    expect(workerSrc).toContain('crypto.subtle');
    expect(workerSrc).toContain('x-razorpay-signature');
    expect(workerSrc).toContain('/api/verify-payment');
    expect(schemaSrc).toContain('CREATE TABLE IF NOT EXISTS subscriptions');
    expect(schemaSrc).toContain('CREATE TABLE IF NOT EXISTS payment_events');
  });
});