import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { DAILY_LEGAL_FACTS } from '../src/data/studyPracticeData';
import { buildDailyFactShareText, getStaticCardPath, wrapCardText } from '../src/utils/dailyCardExporter';

describe('Week 2 Step 2.1 — Daily Legal Fact Static + Dynamic Image Cards', () => {
  it('generates all 31 valid static SVG cards in public/cards/ with BCI disclaimer', () => {
    for (const fact of DAILY_LEGAL_FACTS) {
      const fullPath = path.join(process.cwd(), 'public', getStaticCardPath(fact.day).replace(/^\//, ''));
      expect(fs.existsSync(fullPath)).toBe(true);
      const svg = fs.readFileSync(fullPath, 'utf8');
      expect(svg).toContain('<svg');
      expect(svg).toContain('ನ್ಯಾಯ ದೇವತೆ');
      expect(svg).toContain('BCI Rule 36');
    }
  });

  it('wraps long Kannada text cleanly without losing words', () => {
    const sample = DAILY_LEGAL_FACTS[0].factKn;
    const lines = wrapCardText(sample, 36);
    expect(lines.length).toBeGreaterThan(1);
    expect(lines.join(' ')).toBe(sample);
  });

  it('builds bilingual WhatsApp share text with law reference and Not Legal Advice notice', () => {
    expect(buildDailyFactShareText(DAILY_LEGAL_FACTS[0], 'kn')).toContain('ಕಾನೂನು ಸಲಹೆ ಅಲ್ಲ');
    expect(buildDailyFactShareText(DAILY_LEGAL_FACTS[0], 'en')).toContain('Not legal advice');
  });

  it('keeps dailyCardExporter.ts 100% browser-local with zero external network calls', () => {
    const src = fs.readFileSync(path.join(process.cwd(), 'src/utils/dailyCardExporter.ts'), 'utf8');
    expect(/\bfetch\s*\(|XMLHttpRequest|axios/i.test(src)).toBe(false);
  });
});