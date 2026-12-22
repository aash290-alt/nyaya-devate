import { describe, it, expect } from 'vitest';
import { GLOSSARY_META, GLOSSARY_TERMS, searchGlossary } from '../src/data/glossary';

describe('Step 5: Bilingual Legal Glossary & Launch Tests', () => {
  it('has at least 30 unique bilingual terms with law references', () => {
    expect(GLOSSARY_TERMS.length).toBeGreaterThanOrEqual(30);
    expect(new Set(GLOSSARY_TERMS.map((t) => t.id)).size).toBe(GLOSSARY_TERMS.length);
  });
  it('supports bilingual search across Karnataka & national terms', () => {
    expect(searchGlossary('ಪಹಣಿ').some((t) => t.id === 'rtc-pahani')).toBe(true);
    expect(searchGlossary('khata').some((t) => t.id === 'khata-ab')).toBe(true);
    expect(searchGlossary('zero fir').some((t) => t.id === 'zero-fir')).toBe(true);
  });
  it('contains official provenance metadata', () => {
    expect(GLOSSARY_META.officialUrl.startsWith('https://')).toBe(true);
    expect(GLOSSARY_META.lastVerifiedDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});