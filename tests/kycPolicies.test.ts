import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { ANNUAL_SUBSCRIPTION_INR, KYC_SUPPORT_EMAIL } from '../src/components/KycCompliancePanels';

describe('Step 1.5 — Payment Gateway KYC & Mandatory Disclaimer Compliance', () => {
  const kycSrc = fs.readFileSync(
    path.join(process.cwd(), 'src/components/KycCompliancePanels.tsx'),
    'utf8'
  );
  const legalHubSrc = fs.readFileSync(
    path.join(process.cwd(), 'src/components/LegalHubView.tsx'),
    'utf8'
  );

  it('locks annual software subscription price at ₹99 and support email at nyayadevate@gmail.com', () => {
    expect(ANNUAL_SUBSCRIPTION_INR).toBe(99);
    expect(KYC_SUPPORT_EMAIL).toBe('nyayadevate@gmail.com');
  });

  it('includes dedicated "ಇದು ಕಾನೂನು ಸಲಹೆ ಅಲ್ಲ" (Not Legal Advice) BCI Rule 36 section', () => {
    expect(kycSrc).toContain('ಇದು ಕಾನೂನು ಸಲಹೆ ಅಲ್ಲ');
    expect(kycSrc).toContain('Not Legal Advice');
    expect(kycSrc).toContain('BCI Rule 36');
    expect(legalHubSrc).toContain('KycCompliancePanels');
  });

  it('includes mandatory KYC Refund, Cancellation, Digital Delivery & Grievance SLA disclosures', () => {
    expect(kycSrc).toContain('5–7');
    expect(kycSrc).toContain('No Physical Shipping');
    expect(kycSrc).toContain('48');
    expect(kycSrc).toContain('15');
    expect(kycSrc).toContain('DPDP Act, 2023');
  });

  it('keeps KYC panels 100% static with zero external network calls or banned phrases', () => {
    expect(/\bfetch\s*\(|XMLHttpRequest|axios/i.test(kycSrc)).toBe(false);
    expect(kycSrc.toLowerCase()).not.toContain('ai lawyer');
    expect(kycSrc.toLowerCase()).not.toContain('win probability');
  });
});