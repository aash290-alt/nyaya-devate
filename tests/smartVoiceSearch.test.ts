import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { extractQueryTokens } from '../src/utils/smartLegalSearch';
import { matchEverydaySituations } from '../src/data/situationTriageData';
import { searchGlossary } from '../src/data/glossary';

describe('Smart Bilingual Voice & Multi-Word Search Analyzer (Home Triage, Glossary & Guides)', () => {
  const root = process.cwd();
  const utilSrc = fs.readFileSync(path.join(root, 'src/utils/smartLegalSearch.ts'), 'utf8');
  const triageSrc = fs.readFileSync(path.join(root, 'src/components/SituationTriageWidget.tsx'), 'utf8');
  const guidesSrc = fs.readFileSync(path.join(root, 'src/components/WeeklyGuidesView.tsx'), 'utf8');

  it('matches spoken multi-word Kannada query "ನಕಲಿ ಪೊಲೀಸ್ ವಂಚನೆ" with Cyber Scam ranked #1', () => {
    const res = matchEverydaySituations('ನಕಲಿ ಪೊಲೀಸ್ ವಂಚನೆ');
    expect(res.length).toBeGreaterThan(0);
    expect(res[0].id).toBe('digital-arrest-cyber-scam');
  });

  it('matches spoken Kannada rental variants ("ಮನೆ ಬಾಡಿಗೆ ಡೆಪಾಸಿಟ್", "ಡಿಪಾಸಿಟ್", "ಮನೆ ಬಾಡಿಗೆ ಅಥವಾ ಬರಿ ಡೆಪಾಸಿಟ್")', () => {
    for (const q of [
      'ಮನೆ ಬಾಡಿಗೆ ಡೆಪಾಸಿಟ್',
      'ಡಿಪಾಸಿಟ್',
      'ಡೆಪಾಸಿಟ್',
      'ಮನೆ ಬಾಡಿಗೆ',
      'ಮನೆ ಬಾಡಿಗೆ ಅಥವಾ ಬರಿ ಡೆಪಾಸಿಟ್'
    ]) {
      const res = matchEverydaySituations(q);
      expect(res.length).toBeGreaterThan(0);
      expect(res[0].id).toBe('landlord-deposit-rental');
    }
  });

  it('strips Kannada conversational fillers & rejoins spaced acronyms (ಎಫ್ ಐ ಆರ್ / ಆರ್ ಟಿ ಐ)', () => {
    expect(extractQueryTokens('ಮನೆ ಬಾಡಿಗೆ ಅಥವಾ ಬರಿ ಡೆಪಾಸಿಟ್')).toEqual([
      'ಮನೆ',
      'ಬಾಡಿಗೆ',
      'ಡೆಪಾಸಿಟ್'
    ]);
    expect(extractQueryTokens('ಪೊಲೀಸ್ ಎಫ್ ಐ ಆರ್ ನಿರಾಕರಣೆ')).toContain('ಎಫ್ಐಆರ್');
    const firRes = matchEverydaySituations('ಪೋಲಿಸ್ ಎಫ್ ಐ ಆರ್ ನಿರಾಕರಣೆ');
    expect(firRes.length).toBeGreaterThan(0);
    expect(firRes[0].id).toBe('police-fir-refusal');
  });

  it('analyzes multi-word and natural-sentence Kannada queries in Legal Glossary', () => {
    const bailHits = searchGlossary('ಜಾಮೀನು ಅಂದರೆ ಏನು');
    expect(bailHits.length).toBeGreaterThan(0);
    const rentHits = searchGlossary('ಮನೆ ಬಾಡಿಗೆ ಡೆಪಾಸಿಟ್');
    expect(rentHits.length).toBeGreaterThan(0);
    const scamHits = searchGlossary('ನಕಲಿ ಪೊಲೀಸ್ ವಂಚನೆ');
    expect(scamHits.length).toBeGreaterThan(0);
  });

  it('returns empty array for gibberish queries without false positives', () => {
    expect(matchEverydaySituations('zzzznotalegalterm999').length).toBe(0);
    expect(searchGlossary('zzzznotalegalterm999').length).toBe(0);
  });

  it('auto-opens the top ranked situation card when a citizen speaks in SituationTriageWidget', () => {
    expect(triageSrc).toContain('const ranked = matchEverydaySituations(spoken);');
    expect(triageSrc).toContain('setSelectedId(ranked.length > 0 ? ranked[0].id : null);');
  });

  it('wires VoiceMicButton and rankSmartMatches into WeeklyGuidesView search bar', () => {
    expect(guidesSrc).toContain('<VoiceMicButton');
    expect(guidesSrc).toContain('rankSmartMatches(categoryPool, query');
  });

  it('keeps smartLegalSearch 100% offline with zero network calls or unverified URLs', () => {
    expect(/\bfetch\s*\(|XMLHttpRequest|axios/i.test(utilSrc)).toBe(false);
    expect(/https?:\/\//i.test(utilSrc)).toBe(false);
  });
});