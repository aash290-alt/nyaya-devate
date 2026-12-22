import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

describe('Clean-UI Progressive Disclosure & Home Section Ordering', () => {
  const root = process.cwd();

  it('places SituationTriageWidget ABOVE the 4 "Start Here Based on Your Situation" cards in App.tsx', () => {
    const appSrc = fs.readFileSync(path.join(root, 'src/App.tsx'), 'utf8');
    const triagePos = appSrc.indexOf('<SituationTriageWidget');
    const fourCardsPos = appSrc.indexOf('Start Here Based on Your Situation');
    expect(triagePos).toBeGreaterThan(0);
    expect(fourCardsPos).toBeGreaterThan(triagePos);
  });

  it('keeps SituationTriageWidget details collapsed by default until a chip is selected', () => {
    const src = fs.readFileSync(path.join(root, 'src/components/SituationTriageWidget.tsx'), 'utf8');
    expect(src).toContain('useState<string | null>(null)');
    expect(src).toContain('{active && (');
  });

  it('provides reusable CollapsibleSection defaulting to collapsed with aria-expanded and aria-controls', () => {
    const src = fs.readFileSync(path.join(root, 'src/components/CollapsibleSection.tsx'), 'utf8');
    expect(src).toContain('defaultOpen = false');
    expect(src).toContain('aria-expanded={open}');
    expect(src).toContain('aria-controls={panelId}');
  });

  it('wraps heavy secondary panels across Tools, Kits & Legal in CollapsibleSection', () => {
    const files = [
      'src/components/AntiScamNoticeShield.tsx',
      'src/components/BsaEvidencePackager.tsx',
      'src/components/KaPropertyRiskScorer.tsx',
      'src/components/SubscriptionBillingPanel.tsx'
    ];
    for (const rel of files) {
      const src = fs.readFileSync(path.join(root, rel), 'utf8');
      expect(src).toContain('CollapsibleSection');
    }
  });

  it('preserves KycCompliancePanels directly visible for Payment Gateway KYC reviewers', () => {
    const kyc = fs.readFileSync(path.join(root, 'src/components/KycCompliancePanels.tsx'), 'utf8');
    expect(kyc).toContain('id="not-legal-advice"');
    expect(kyc).toContain('id="pricing-plans"');
    expect(kyc).toContain('id="refund-delivery"');
  });

  it('introduces zero external network calls in CollapsibleSection', () => {
    const src = fs.readFileSync(path.join(root, 'src/components/CollapsibleSection.tsx'), 'utf8');
    expect(/\bfetch\s*\(|XMLHttpRequest|axios/i.test(src)).toBe(false);
  });
});