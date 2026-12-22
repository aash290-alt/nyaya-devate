import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { EVERYDAY_SITUATIONS, matchEverydaySituations } from '../src/data/situationTriageData';

describe('Sankranti Upgrade Step 2 — "What Happened to Me?" Situation Triage Engine', () => {
  it('provides 10 complete bilingual everyday Karnataka situations with 3 actionable steps each', () => {
    expect(EVERYDAY_SITUATIONS.length).toBe(10);
    for (const s of EVERYDAY_SITUATIONS) {
      expect(s.chipKn.length).toBeGreaterThan(3);
      expect(s.stepsKn.length).toBe(3);
      expect(s.stepsEn.length).toBe(3);
      expect(s.officialUrl.startsWith('https://')).toBe(true);
      expect(s.officialUrl).not.toBe('https://www.indiacode.nic.in/');
    }
  });

  it('matches plain Kannada, English & Kanglish symptom queries accurately', () => {
    expect(matchEverydaySituations('ಪೌತಿ ಖಾತಾ').some((s) => s.id === 'pauthi-khata-property')).toBe(true);
    expect(matchEverydaySituations('deposit landlord').some((s) => s.id === 'landlord-deposit-rental')).toBe(true);
    expect(matchEverydaySituations('digital arrest').some((s) => s.id === 'digital-arrest-cyber-scam')).toBe(true);
    expect(matchEverydaySituations('ಸಾಲ').some((s) => s.id === 'unpaid-loan-money-recovery')).toBe(true);
    expect(matchEverydaySituations('cheque bounce').some((s) => s.id === 'cheque-bounce-138')).toBe(true);
  });

  it('connects directly to both Week 2 wizards (money-recovery & pauthi-khata)', () => {
    const wizardTargets = EVERYDAY_SITUATIONS.flatMap((s) => [s.primaryAction, s.secondaryAction])
      .filter((a) => a.kind === 'wizard')
      .map((a) => a.id);
    expect(wizardTargets).toContain('money-recovery');
    expect(wizardTargets).toContain('pauthi-khata');
  });

  it('uses official 2026 portals (e-jagriti.gov.in, ipgrs.karnataka.gov.in, cybercrime.gov.in)', () => {
    const urls = EVERYDAY_SITUATIONS.map((s) => s.officialUrl);
    expect(urls).toContain('https://e-jagriti.gov.in/');
    expect(urls).toContain('https://ipgrs.karnataka.gov.in/');
    expect(urls).toContain('https://cybercrime.gov.in');
  });

  it('returns all 10 situations on empty query and empty array on unmatched gibberish', () => {
    expect(matchEverydaySituations('   ').length).toBe(10);
    expect(matchEverydaySituations('zzzznotalegalterm999').length).toBe(0);
  });

  it('includes BCI Rule 36 notice and stays 100% offline with zero network fetch calls', () => {
    const widgetSrc = fs.readFileSync(path.join(process.cwd(), 'src/components/SituationTriageWidget.tsx'), 'utf8');
    const dataSrc = fs.readFileSync(path.join(process.cwd(), 'src/data/situationTriageData.ts'), 'utf8');
    expect(widgetSrc).toContain('BCI Rule 36');
    expect(/\bfetch\s*\(|XMLHttpRequest|axios/i.test(widgetSrc)).toBe(false);
    expect(/\bfetch\s*\(|XMLHttpRequest|axios/i.test(dataSrc)).toBe(false);
  });

  it('wires SituationTriageWidget directly onto the Home view in src/App.tsx', () => {
    const appSrc = fs.readFileSync(path.join(process.cwd(), 'src/App.tsx'), 'utf8');
    expect(appSrc).toContain('SituationTriageWidget');
  });
});