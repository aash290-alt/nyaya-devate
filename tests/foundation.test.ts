import { describe, it, expect } from 'vitest';
import {
  BRAND,
  BRAND_ASSETS,
  EMERGENCY_HELPLINES,
  FIVE_QUESTIONS,
  PHASE1_MODULES
} from '../src/i18n/config';

describe('NYAYA DEVATE — Foundation, Brand & Compliance Tests', () => {
  it('maintains canonical Kannada and English brand identity', () => {
    expect(BRAND.knName).toBe('ನ್ಯಾಯ ದೇವತೆ');
    expect(BRAND.enName).toBe('NYAYA DEVATE');
    expect(BRAND.tagline).toContain('Know Your Rights');
  });

  it('defines all three finalized brand asset paths with bilingual alt text', () => {
    expect(BRAND_ASSETS.primaryLogo).toBe('/assets/logo-primary.png');
    expect(BRAND_ASSETS.compactIcon).toBe('/assets/icon-compact.png');
    expect(BRAND_ASSETS.officialSeal).toBe('/assets/seal-official.png');
    expect(BRAND_ASSETS.altKn.primaryLogo.length).toBeGreaterThan(5);
    expect(BRAND_ASSETS.altEn.officialSeal.length).toBeGreaterThan(5);
  });

  it('enforces all 5 foundational legal intelligence questions in Kannada & English', () => {
    expect(FIVE_QUESTIONS).toHaveLength(5);
    for (const q of FIVE_QUESTIONS) {
      expect(q.kn.trim().length).toBeGreaterThan(5);
      expect(q.en.trim().length).toBeGreaterThan(5);
    }
  });

  it('includes mandatory Indian emergency helplines (112, 1930, 181, 15100)', () => {
    const codes = EMERGENCY_HELPLINES.map((h) => h.code);
    expect(codes).toEqual(expect.arrayContaining(['112', '1930', '181', '15100']));
  });

  it('locks Phase 1 MVP scope to exactly 5 evergreen tools and 3 document wizards', () => {
    expect(PHASE1_MODULES.tools).toHaveLength(5);
    expect(PHASE1_MODULES.wizards).toHaveLength(3);
  });

  it('includes non-lawyer legal disclaimers in both languages', () => {
    expect(BRAND.disclaimerKn).toContain('ವಕೀಲರ ಸಲಹೆಗೆ ಪರ್ಯಾಯವಲ್ಲ');
    expect(BRAND.disclaimerEn.toLowerCase()).toContain('not a substitute for qualified legal counsel');
  });
});