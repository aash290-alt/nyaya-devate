import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  CITIZEN_RIGHTS_CARDS,
  RIGHTS_CARD_THEMES,
  buildRightsCardShareText,
  sanitizeSharedByLabel
} from '../src/data/rightsCardsData';

describe('WhatsApp Kannada Citizen Rights Card Studio (PNG Generator)', () => {
  const root = process.cwd();
  const dataSrc = fs.readFileSync(path.join(root, 'src/data/rightsCardsData.ts'), 'utf8');
  const canvasSrc = fs.readFileSync(path.join(root, 'src/utils/rightsCardCanvas.ts'), 'utf8');
  const panelSrc = fs.readFileSync(path.join(root, 'src/components/RightsCardStudioPanel.tsx'), 'utf8');
  const appSrc = fs.readFileSync(path.join(root, 'src/App.tsx'), 'utf8');

  it('defines 8 complete bilingual rights posters with 4 actionable points each', () => {
    expect(CITIZEN_RIGHTS_CARDS.length).toBe(8);
    for (const c of CITIZEN_RIGHTS_CARDS) {
      expect(c.titleKn.length).toBeGreaterThan(10);
      expect(c.titleEn.length).toBeGreaterThan(10);
      expect(c.pointsKn.length).toBe(4);
      expect(c.pointsEn.length).toBe(4);
      expect(c.lawRef.length).toBeGreaterThan(5);
    }
  });

  it('covers verified current statutory references (BNSS, BNS/1930, MWPSC, CPA 2019, RTI, e-Khata)', () => {
    const refs = CITIZEN_RIGHTS_CARDS.map((c) => c.lawRef).join(' | ');
    expect(refs).toContain('BNSS');
    expect(refs).toContain('1930');
    expect(refs).toContain('MWPSC Act, 2007');
    expect(refs).toContain('Consumer Protection Act, 2019');
    expect(refs).toContain('RTI Act, 2005');
    expect(refs).toContain('Kaveri 2.0');
  });

  it('sanitizes optional shared-by labels by removing newlines/angle brackets and capping length', () => {
    expect(sanitizeSharedByLabel('  <b>ಸಾರ್ವಜನಿಕ ಹಿತಾಸಕ್ತಿ</b>\nವೇದಿಕೆ  ')).toBe('b ಸಾರ್ವಜನಿಕ ಹಿತಾಸಕ್ತಿ /b ವೇದಿಕೆ');
    expect(sanitizeSharedByLabel('A'.repeat(80)).length).toBe(40);
  });

  it('builds bilingual WhatsApp share text with statutory reference, credit & BCI Rule 36 note', () => {
    const cyberCard = CITIZEN_RIGHTS_CARDS.find((c) => c.id === 'digital-arrest-scam')!;
    const knText = buildRightsCardShareText(cyberCard, 'kn', 'ನಾಗರಿಕ ಜಾಗೃತಿ ವೇದಿಕೆ');
    const enText = buildRightsCardShareText(cyberCard, 'en', 'Bengaluru Civic Group');
    expect(knText).toContain('1930');
    expect(knText).toContain('ಹಂಚಿಕೊಂಡವರು: ನಾಗರಿಕ ಜಾಗೃತಿ ವೇದಿಕೆ');
    expect(knText).toContain('BCI Rule 36');
    expect(enText).toContain('Shared by: Bengaluru Civic Group');
    expect(enText).toContain('BCI Rule 36');
  });

  it('provides 3 distinct visual themes (Royal Navy, Daylight Ivory, Urgent Alert)', () => {
    expect(Object.keys(RIGHTS_CARD_THEMES)).toEqual([
      'navy-gold',
      'daylight-ivory',
      'urgent-crimson'
    ]);
    for (const theme of Object.values(RIGHTS_CARD_THEMES)) {
      expect(theme.bgStart).toMatch(/^#[0-9a-f]{6}$/i);
      expect(theme.borderHex).toMatch(/^#[0-9a-f]{6}$/i);
    }
  });

  it('renders inside collapsed CollapsibleSection with snap-rail, 44px touch targets, ReadAloudButton & smooth narration', () => {
    expect(panelSrc).toContain('<CollapsibleSection');
    expect(panelSrc).toContain('defaultOpen={false}');
    expect(panelSrc).toContain('snap-rail sm:flex-wrap');
    expect(panelSrc).toContain('min-h-[44px]');
    expect(panelSrc).toContain('<ReadAloudButton');
    expect(panelSrc).toContain('formatNarrationScript');
  });

  it('wires RightsCardStudioPanel cleanly into App.tsx while preserving Home hierarchy', () => {
    expect(appSrc).toContain('<RightsCardStudioPanel');
    const triageIdx = appSrc.indexOf('<SituationTriageWidget');
    const cardsIdx = appSrc.indexOf('Start Here Based on Your Situation');
    expect(triageIdx).toBeGreaterThan(-1);
    expect(cardsIdx).toBeGreaterThan(triageIdx);
  });

  it('stays 100% browser-local with zero fetch calls, zero unverified URLs & zero version clutter', () => {
    for (const src of [dataSrc, canvasSrc, panelSrc]) {
      expect(/\bfetch\s*\(|XMLHttpRequest|axios/i.test(src)).toBe(false);
      expect(/\b(v0\.2|v0\.3|Wave\s*1|Beta)\b/i.test(src)).toBe(false);
    }
    const urls = (dataSrc + '\n' + canvasSrc + '\n' + panelSrc).match(/https?:\/\/[^\s'"`]+/g) ?? [];
    for (const u of urls) {
      expect(u.startsWith('https://wa.me/?text=')).toBe(true);
    }
  });
});