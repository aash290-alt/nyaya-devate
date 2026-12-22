import { describe, it, expect } from 'vitest';
import {
  BARE_ACT_COMPARISONS,
  GUIDED_CASE_BRIEFS,
  RATIO_OBITER_DRILLS,
  STUDENT_HUB_VERIFIED_DATE,
  filterBareActComparisons,
  filterCaseBriefs,
  evaluateRatioObiterDrill,
  type RatioOrObiter
} from '../src/data/studentHubData';
import { GLOSSARY_TERMS, GLOSSARY_TOTAL_COUNT, searchGlossary } from '../src/data/glossary';

describe('Phase 3A — Law Student & Knowledge Hub Data & Logic', () => {
  it('provides at least 8 bilingual Bare Act comparison entries with verified official URLs', () => {
    expect(BARE_ACT_COMPARISONS.length).toBeGreaterThanOrEqual(8);
    const ids = new Set<string>();
    for (const item of BARE_ACT_COMPARISONS) {
      expect(ids.has(item.id)).toBe(false);
      ids.add(item.id);
      expect(item.topicKn.trim().length).toBeGreaterThan(3);
      expect(item.topicEn.trim().length).toBeGreaterThan(3);
      expect(item.officialUrl).toContain('indiacode.gov.in');
      expect(item.officialUrl).not.toContain('indiacode.nic.in');
      expect(item.officialUrl).not.toContain('/simple-search');
      expect(item.lastVerifiedDate).toBe(STUDENT_HUB_VERIFIED_DATE);
    }
  });

  it('provides at least 6 Guided Case Briefs with Facts, Issues, Ratio, Obiter, and Holding', () => {
    expect(GUIDED_CASE_BRIEFS.length).toBeGreaterThanOrEqual(6);
    for (const brief of GUIDED_CASE_BRIEFS) {
      expect(brief.caseName.trim().length).toBeGreaterThan(5);
      expect(brief.citation.trim().length).toBeGreaterThan(4);
      expect(brief.issuesKn.length).toBeGreaterThanOrEqual(1);
      expect(brief.issuesEn.length).toBeGreaterThanOrEqual(1);
      expect(brief.ratioKn.trim().length).toBeGreaterThan(20);
      expect(brief.ratioEn.trim().length).toBeGreaterThan(20);
      expect(brief.officialUrl).toMatch(/^https:\/\/(indiacode\.gov\.in\/handle\/123456789\/\d+|legislative\.gov\.in\/constitution-of-india\/|www\.india\.gov\.in\/my-government\/constitution-india)$/);
      expect(brief.officialUrl).not.toMatch(/^https:\/\/indiacode\.gov\.in\/?$/);
    }
  });

  it('provides balanced Ratio vs. Obiter interactive drills with bilingual explanations', () => {
    expect(RATIO_OBITER_DRILLS.length).toBeGreaterThanOrEqual(8);
    const ratioCount = RATIO_OBITER_DRILLS.filter((d) => d.correctType === 'ratio').length;
    const obiterCount = RATIO_OBITER_DRILLS.filter((d) => d.correctType === 'obiter').length;
    expect(ratioCount).toBeGreaterThanOrEqual(3);
    expect(obiterCount).toBeGreaterThanOrEqual(3);
    for (const drill of RATIO_OBITER_DRILLS) {
      expect(['ratio', 'obiter']).toContain(drill.correctType);
      expect(drill.explanationKn.trim().length).toBeGreaterThan(15);
      expect(drill.explanationEn.trim().length).toBeGreaterThan(15);
      expect(drill.officialUrl).toMatch(/^https:\/\/(indiacode\.gov\.in\/handle\/123456789\/\d+|legislative\.gov\.in\/constitution-of-india\/|www\.india\.gov\.in\/my-government\/constitution-india)$/);
      expect(drill.officialUrl).not.toMatch(/^https:\/\/indiacode\.gov\.in\/?$/);
    }
  });

  it('filters Bare Act comparisons and Case Briefs by category and search query', () => {
    const evidenceOnly = filterBareActComparisons('evidence', '');
    expect(evidenceOnly.length).toBeGreaterThanOrEqual(3);
    expect(evidenceOnly.every((i) => i.category === 'evidence')).toBe(true);

    const bsaHits = filterBareActComparisons('all', '65b');
    expect(bsaHits.some((i) => i.id === 'cmp-electronic')).toBe(true);

    const constCases = filterCaseBriefs('constitutional', 'privacy');
    expect(constCases.length).toBe(1);
    expect(constCases[0].id).toBe('case-puttaswamy');
  });

  it('evaluates Ratio vs. Obiter drill scores accurately', () => {
    expect(evaluateRatioObiterDrill({})).toEqual({
      total: RATIO_OBITER_DRILLS.length,
      answered: 0,
      correct: 0,
      accuracyPercent: 0
    });

    const partial: Record<string, RatioOrObiter> = {
      'drill-01': 'ratio',
      'drill-02': 'ratio'
    };
    const res = evaluateRatioObiterDrill(partial);
    expect(res.answered).toBe(2);
    expect(res.correct).toBe(1);
    expect(res.accuracyPercent).toBe(50);
  });

  it('enforces strict ethical guardrails across Phase 3 data', () => {
    const serialized = JSON.stringify({
      BARE_ACT_COMPARISONS,
      GUIDED_CASE_BRIEFS,
      RATIO_OBITER_DRILLS
    }).toLowerCase();
    const bannedPhrases = [
      ['ai', 'lawyer'].join(' '),
      ['virtual', 'advocate'].join(' '),
      ['win', 'probability'].join(' '),
      ['guaranteed', 'win'].join(' '),
      ['zero', 'hallucination'].join(' ')
    ];
    for (const phrase of bannedPhrases) {
      expect(serialized).not.toContain(phrase);
    }
  });

  it('merges expanded Phase 3C glossary packs with unique IDs and bilingual accuracy', () => {
    expect(GLOSSARY_TOTAL_COUNT).toBeGreaterThanOrEqual(500);
    expect(GLOSSARY_TERMS.length).toBe(GLOSSARY_TOTAL_COUNT);

    const seen = new Set<string>();
    for (const term of GLOSSARY_TERMS) {
      expect(seen.has(term.id)).toBe(false);
      seen.add(term.id);
      expect(term.termKn.trim().length).toBeGreaterThan(1);
      expect(term.termEn.trim().length).toBeGreaterThan(1);
      expect(term.meaningKn.trim().length).toBeGreaterThan(12);
      expect(term.meaningEn.trim().length).toBeGreaterThan(12);
      expect(term.lawRef.trim().length).toBeGreaterThan(3);
    }

    expect(searchGlossary('Habeas Corpus', 'CONSTITUTIONAL').length).toBeGreaterThanOrEqual(1);
    expect(searchGlossary('Default Bail', 'CRIMINAL').length).toBeGreaterThanOrEqual(1);
    expect(searchGlossary('Audi Alteram', 'LATIN_MAXIMS').length).toBeGreaterThanOrEqual(1);
    expect(searchGlossary('Plea of Alibi', 'EVIDENCE_ADR').length).toBeGreaterThanOrEqual(1);
    expect(searchGlossary('Permanent Lok Adalat', 'EVIDENCE_ADR').length).toBeGreaterThanOrEqual(1);
    expect(searchGlossary('Order VII Rule 11', 'CIVIL_COURT').length).toBeGreaterThanOrEqual(1);
    expect(searchGlossary('Condonation of Delay', 'CIVIL_COURT').length).toBeGreaterThanOrEqual(1);
    expect(searchGlossary('Doctrine of Frustration', 'CONTRACT_FAMILY').length).toBeGreaterThanOrEqual(1);
    expect(searchGlossary('Absolute Liability', 'CONTRACT_FAMILY').length).toBeGreaterThanOrEqual(1);
    expect(searchGlossary('PTCL Act', 'PROPERTY_KA').length).toBeGreaterThanOrEqual(1);
    expect(searchGlossary('RERA', 'PROPERTY_KA').length).toBeGreaterThanOrEqual(5);
    expect(searchGlossary('Streedhan', 'CONTRACT_FAMILY').length).toBeGreaterThanOrEqual(1);
    expect(searchGlossary('Vineeta Sharma', 'CONTRACT_FAMILY').length).toBeGreaterThanOrEqual(1);
    expect(searchGlossary('Pauti Khata', 'CONTRACT_FAMILY').length).toBeGreaterThanOrEqual(1);
    expect(searchGlossary('Succession Certificate', 'CONTRACT_FAMILY').length).toBeGreaterThanOrEqual(1);
    expect(searchGlossary('Dark Patterns', 'CONSUMER_RTI').length).toBeGreaterThanOrEqual(1);
    expect(searchGlossary('Sakala', 'CONSUMER_RTI').length).toBeGreaterThanOrEqual(1);
    expect(searchGlossary('143A', 'CONSUMER_RTI').length).toBeGreaterThanOrEqual(1);
    expect(searchGlossary('Shreya Singhal', 'CONSUMER_RTI').length).toBeGreaterThanOrEqual(1);
    expect(searchGlossary('DPDP Rules, 2025', 'CONSUMER_RTI').length).toBeGreaterThanOrEqual(1);
    expect(searchGlossary('POSH', 'CONSUMER_RTI').length).toBeGreaterThanOrEqual(1);
  });
});