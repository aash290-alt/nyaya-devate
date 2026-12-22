import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  KJS_PRELIMS_MCQS,
  KJS_TRANSLATION_DRILLS,
  LEGAL_MYTH_BUSTERS,
  filterLegalMyths
} from '../src/data/kjsAndMythBusterData';

describe('Phase 2.9 — KJS Kannada Practice Hub & 50+ Legal Myth-Busters', () => {
  it('contains at least 50 curated bilingual legal myth-busters', () => {
    expect(LEGAL_MYTH_BUSTERS.length).toBeGreaterThanOrEqual(50);
  });

  it('ensures every myth-buster has Kannada, English, and statutory citation', () => {
    for (const m of LEGAL_MYTH_BUSTERS) {
      expect(m.statementKn.length).toBeGreaterThan(5);
      expect(m.statementEn.length).toBeGreaterThan(5);
      expect(m.truthKn.length).toBeGreaterThan(5);
      expect(m.citation.length).toBeGreaterThan(3);
    }
  });

  it('filters myth-busters accurately by category', () => {
    const police = filterLegalMyths('police', '');
    expect(police.length).toBeGreaterThanOrEqual(8);
    expect(police.every((m) => m.category === 'police')).toBe(true);
  });

  it('filters myth-busters accurately by Kannada and English search query', () => {
    const rtiHits = filterLegalMyths('all', 'RTI');
    const firHits = filterLegalMyths('all', 'FIR');
    expect(rtiHits.length).toBeGreaterThanOrEqual(2);
    expect(firHits.length).toBeGreaterThanOrEqual(3);
  });

  it('provides KJS Prelims MCQs with 4 options and valid correctIndex', () => {
    expect(KJS_PRELIMS_MCQS.length).toBeGreaterThanOrEqual(8);
    for (const q of KJS_PRELIMS_MCQS) {
      expect(q.optionsKn).toHaveLength(4);
      expect(q.optionsEn).toHaveLength(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThanOrEqual(3);
    }
  });

  it('provides KJS Mains Legal Kannada translation drills', () => {
    expect(KJS_TRANSLATION_DRILLS.length).toBeGreaterThanOrEqual(6);
  });

  it('includes both Myth (false) and Fact (true) cards for the interactive game', () => {
    const myths = LEGAL_MYTH_BUSTERS.filter((m) => !m.isFact);
    const facts = LEGAL_MYTH_BUSTERS.filter((m) => m.isFact);
    expect(myths.length).toBeGreaterThan(20);
    expect(facts.length).toBeGreaterThan(10);
  });

  it('wires KjsPracticeHubPanel and MythBusterGamePanel into StudentHubView.tsx', () => {
    const hubSrc = fs.readFileSync(
      path.join(process.cwd(), 'src/components/StudentHubView.tsx'),
      'utf8'
    );
    expect(hubSrc).toContain("import { KjsPracticeHubPanel, MythBusterGamePanel } from './KjsAndMythBusterPanels';");
    expect(hubSrc).toContain("'kjs-hub'");
    expect(hubSrc).toContain("'myth-buster'");
  });
});