import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { AIBE_MCQ_QUESTIONS, filterAibeMcqs } from '../src/data/studyPracticeData';

describe('Week 2 Step 2.2 — 50-Question AIBE Bank, Bookmarks & Local History', () => {
  it('expands AIBE_MCQ_QUESTIONS to exactly 50 unique bilingual verified items', () => {
    expect(AIBE_MCQ_QUESTIONS).toHaveLength(50);
    const ids = new Set(AIBE_MCQ_QUESTIONS.map((q) => q.id));
    expect(ids.size).toBe(50);
    expect(filterAibeMcqs('CONSTITUTIONAL')).toHaveLength(10);
    expect(filterAibeMcqs('BNS_BNSS_BSA')).toHaveLength(13);
    expect(filterAibeMcqs('CPC_LIMITATION')).toHaveLength(9);
    expect(filterAibeMcqs('CONTRACT_PROPERTY_NI')).toHaveLength(10);
    expect(filterAibeMcqs('FAMILY_ETHICS_CITIZEN')).toHaveLength(8);
  });

  it('includes critical 2026 BNSS section-number distinctions (Sec. 482 Anticipatory Bail vs Sec. 528 HC Inherent Powers)', () => {
    const q31 = AIBE_MCQ_QUESTIONS.find((q) => q.id === 'aibe-31');
    const q32 = AIBE_MCQ_QUESTIONS.find((q) => q.id === 'aibe-32');
    const q36 = AIBE_MCQ_QUESTIONS.find((q) => q.id === 'aibe-36');
    expect(q31?.statuteRef).toContain('Sec. 482');
    expect(q32?.statuteRef).toContain('Sec. 528');
    expect(q36?.statuteRef).toContain('Sec. 144');
  });

  it('keeps StudyPracticePanels bookmark & attempt history 100% browser-local with zero external calls', () => {
    const src = fs.readFileSync(path.join(process.cwd(), 'src/components/StudyPracticePanels.tsx'), 'utf8');
    expect(src).toContain('nyaya-devate-aibe-bookmarks');
    expect(src).toContain('nyaya-devate-aibe-history');
    expect(/\bfetch\s*\(|XMLHttpRequest|axios/i.test(src)).toBe(false);
  });

  it('confirms all 31 static SVG cards remain intact in public/cards/', () => {
    const dir = path.join(process.cwd(), 'public', 'cards');
    const svgs = fs.readdirSync(dir).filter((f) => /^daily-fact-\d{2}\.svg$/.test(f));
    expect(svgs).toHaveLength(31);
  });
});