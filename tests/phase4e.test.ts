import { describe, it, expect } from 'vitest';
import { RATIO_OBITER_DRILLS } from '../src/data/studentHubData';
import { GLOSSARY_TERMS } from '../src/data/glossary';
import {
  AIBE_MCQ_QUESTIONS,
  DAILY_LEGAL_FACTS,
  evaluateAibeQuiz,
  filterAibeMcqs,
  filterGlossaryFlashcards,
  getDailyLegalFact
} from '../src/data/studyPracticeData';

describe('Phase 4E — Study Hub (Flashcards, AIBE Timed Quiz, 14 Drills & Daily Legal Fact)', () => {
  it('provides 25 verified bilingual AIBE-style MCQs with 4 options, exact citations & zero banned phrases', () => {
    expect(AIBE_MCQ_QUESTIONS.length).toBeGreaterThanOrEqual(50);
    const ids = new Set<string>();
    for (const q of AIBE_MCQ_QUESTIONS) {
      expect(ids.has(q.id)).toBe(false);
      ids.add(q.id);
      expect(q.optionsKn).toHaveLength(4);
      expect(q.optionsEn).toHaveLength(4);
      expect([0, 1, 2, 3]).toContain(q.correctIndex);
      expect(q.statuteRef.length).toBeGreaterThan(4);
      expect(q.explanationKn.length).toBeGreaterThan(15);
      expect(q.explanationEn.length).toBeGreaterThan(15);
    }

    const dump = JSON.stringify(AIBE_MCQ_QUESTIONS).toLowerCase();
    expect(dump).not.toContain('ai lawyer');
    expect(dump).not.toContain('win probability');
  });

  it('evaluates AIBE quiz scores accurately with 45% General passing benchmark', () => {
    const subset = filterAibeMcqs('BNS_BNSS_BSA');
    expect(subset.length).toBeGreaterThanOrEqual(7);

    const allRight: Record<string, number> = {};
    for (const q of subset) allRight[q.id] = q.correctIndex;
    const passRes = evaluateAibeQuiz(subset, allRight);
    expect(passRes.scorePercent).toBe(100);
    expect(passRes.passedAibe45).toBe(true);

    const failRes = evaluateAibeQuiz(subset, { [subset[0].id]: (subset[0].correctIndex + 1) % 4 });
    expect(failRes.attempted).toBe(1);
    expect(failRes.correct).toBe(0);
    expect(failRes.passedAibe45).toBe(false);
  });

  it('filters 500+ glossary flashcards cleanly by category and mastery set', () => {
    const allCards = filterGlossaryFlashcards(GLOSSARY_TERMS, 'ALL', false, new Set());
    expect(allCards.length).toBeGreaterThanOrEqual(500);

    const firstTwo = new Set([allCards[0].id, allCards[1].id]);
    const unmastered = filterGlossaryFlashcards(GLOSSARY_TERMS, 'ALL', true, firstTwo);
    expect(unmastered.length).toBe(allCards.length - 2);

    const constCards = filterGlossaryFlashcards(GLOSSARY_TERMS, 'CONSTITUTIONAL', false, new Set());
    expect(constCards.length).toBeGreaterThan(20);
    expect(constCards.every((c) => c.category === 'CONSTITUTIONAL')).toBe(true);
  });

  it('expands Ratio vs. Obiter drills from 8 to 14 balanced Supreme Court items', () => {
    expect(RATIO_OBITER_DRILLS).toHaveLength(14);
    const ratios = RATIO_OBITER_DRILLS.filter((d) => d.correctType === 'ratio').length;
    const obiters = RATIO_OBITER_DRILLS.filter((d) => d.correctType === 'obiter').length;
    expect(ratios).toBeGreaterThanOrEqual(6);
    expect(obiters).toBeGreaterThanOrEqual(6);
    expect(RATIO_OBITER_DRILLS.some((d) => d.caseName.includes('Urmila Dixit'))).toBe(true);
    expect(RATIO_OBITER_DRILLS.some((d) => d.caseName.includes('Vineeta Sharma'))).toBe(true);
  });

  it('provides 31 verified bilingual Daily Legal Facts with deterministic daily rotation', () => {
    expect(DAILY_LEGAL_FACTS).toHaveLength(31);
    for (const f of DAILY_LEGAL_FACTS) {
      expect(f.titleKn.length).toBeGreaterThan(6);
      expect(f.titleEn.length).toBeGreaterThan(6);
      expect(f.factKn.length).toBeGreaterThan(20);
      expect(f.factEn.length).toBeGreaterThan(20);
      expect(f.lawRef.length).toBeGreaterThan(4);
    }

    const d1 = getDailyLegalFact(new Date(2026, 0, 1));
    const d2 = getDailyLegalFact(new Date(2026, 0, 2));
    expect(d1.index).toBe(0);
    expect(d2.index).toBe(1);
    expect(d1.fact.day).toBe(1);
  });

  it('keeps Study Hub UI completely free of internal "v2" / "V2" branding and external network calls', async () => {
    const fs = await import('node:fs');
    const path = await import('node:path');
    const uiSrc =
      fs.readFileSync(path.join(process.cwd(), 'src/components/StudentHubView.tsx'), 'utf8') +
      '\n' +
      fs.readFileSync(path.join(process.cwd(), 'src/components/StudyPracticePanels.tsx'), 'utf8') +
      '\n' +
      fs.readFileSync(path.join(process.cwd(), 'src/components/DailyLegalFactCard.tsx'), 'utf8');
    expect(/\bstudy hub v2\b|\bv2\b/i.test(uiSrc)).toBe(false);
    expect(/\bfetch\s*\(|XMLHttpRequest|axios/i.test(uiSrc)).toBe(false);
  });
});