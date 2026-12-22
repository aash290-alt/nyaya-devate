import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { calculateHinduSuccession } from '../src/data/hinduSuccessionEngine';

describe('Phase 2.6 — Hindu Succession Property Share Simulator', () => {
  it('divides male self-acquired property equally among Class I heirs (Sec. 8)', () => {
    const res = calculateHinduSuccession({
      track: 'male-self',
      propertyValue: 4000000,
      hasSpouse: true,
      hasMother: true,
      sons: 1,
      daughters: 1
    });
    expect(res.rows).toHaveLength(4);
    for (const r of res.rows) {
      expect(r.eachPercent).toBeCloseTo(25, 2);
      expect(r.eachAmount).toBeCloseTo(1000000, 0);
    }
  });

  it('computes Sec. 6 Notional Partition + Vineeta Sharma equal daughter coparcenary share', () => {
    const res = calculateHinduSuccession({
      track: 'male-ancestral',
      propertyValue: 1200000,
      hasSpouse: true,
      hasMother: true,
      sons: 1,
      daughters: 1
    });
    const son = res.rows.find((r) => r.id === 'sons')!;
    const daughter = res.rows.find((r) => r.id === 'daughters')!;
    const widow = res.rows.find((r) => r.id === 'widow')!;
    const mother = res.rows.find((r) => r.id === 'mother')!;

    expect(son.eachAmount).toBeCloseTo(500000, 0);
    expect(daughter.eachAmount).toBeCloseTo(500000, 0);
    expect(widow.eachAmount).toBeCloseTo(100000, 0);
    expect(mother.eachAmount).toBeCloseTo(100000, 0);
    const totalPct = res.rows.reduce((s, r) => s + r.totalPercent, 0);
    expect(totalPct).toBeCloseTo(100, 2);
  });

  it('divides female self-acquired property equally among husband and children (Sec. 15(1)(a))', () => {
    const res = calculateHinduSuccession({
      track: 'female-self',
      propertyValue: 3000000,
      hasSpouse: true,
      hasMother: false,
      sons: 1,
      daughters: 1
    });
    expect(res.rows).toHaveLength(3);
    for (const r of res.rows) {
      expect(r.eachAmount).toBeCloseTo(1000000, 0);
    }
  });

  it('reverts female parental property to father’s heirs when no children survive (Sec. 15(2)(a))', () => {
    const res = calculateHinduSuccession({
      track: 'female-parents',
      propertyValue: 2500000,
      hasSpouse: true,
      hasMother: false,
      sons: 0,
      daughters: 0
    });
    expect(res.rows).toHaveLength(1);
    expect(res.rows[0].id).toBe('fathers-heirs');
    expect(res.rows[0].totalPercent).toBe(100);
  });

  it('devolves female in-laws property to husband’s heirs when no children survive (Sec. 15(2)(b))', () => {
    const res = calculateHinduSuccession({
      track: 'female-inlaws',
      propertyValue: 2500000,
      hasSpouse: false,
      hasMother: false,
      sons: 0,
      daughters: 0
    });
    expect(res.rows).toHaveLength(1);
    expect(res.rows[0].id).toBe('husbands-heirs');
    expect(res.rows[0].totalPercent).toBe(100);
  });

  it('returns Class II fallback guidance when no Class I heirs exist for male self-acquired', () => {
    const res = calculateHinduSuccession({
      track: 'male-self',
      propertyValue: 1000000,
      hasSpouse: false,
      hasMother: false,
      sons: 0,
      daughters: 0
    });
    expect(res.rows).toHaveLength(0);
    expect(res.fallbackRuleEn).toContain('Class II');
  });

  it('handles zero or negative property values safely without NaN', () => {
    const res = calculateHinduSuccession({
      track: 'male-ancestral',
      propertyValue: -5000,
      hasSpouse: true,
      hasMother: false,
      sons: 2,
      daughters: 1
    });
    expect(res.totalValue).toBe(0);
    for (const r of res.rows) {
      expect(Number.isNaN(r.totalAmount)).toBe(false);
      expect(r.totalAmount).toBe(0);
    }
  });

  it('wires HinduSuccessionPanel as 6th tab inside CalculatorsHubView.tsx', () => {
    const hubSrc = fs.readFileSync(
      path.join(process.cwd(), 'src/components/CalculatorsHubView.tsx'),
      'utf8'
    );
    expect(hubSrc).toContain("import { HinduSuccessionPanel } from './HinduSuccessionPanel';");
    expect(hubSrc).toContain("'succession'");
    expect(hubSrc).toContain('<HinduSuccessionPanel lang={lang} />');
  });
});