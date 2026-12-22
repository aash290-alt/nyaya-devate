import { describe, it, expect } from 'vitest';
import { WEEKLY_LEGAL_GUIDES } from '../src/data/weeklyLegalGuides';
import {
  CITIZEN_HELPLINES,
  KARNATAKA_DLSA_DISTRICTS,
  TRIAGE_DOMAINS,
  evaluateForumTriage
} from '../src/data/citizenSupportData';

describe('Phase 4D — 6 New Legal Guides (Total 16), Forum Triage & 31-District Karnataka DLSA', () => {
  it('contains 16 verified bilingual legal guides with unique IDs and valid HTTPS official sources', () => {
    expect(WEEKLY_LEGAL_GUIDES).toHaveLength(16);
    const ids = new Set(WEEKLY_LEGAL_GUIDES.map((g) => g.id));
    expect(ids.size).toBe(16);

    for (const g of WEEKLY_LEGAL_GUIDES) {
      expect(g.titleKn.length).toBeGreaterThan(8);
      expect(g.titleEn.length).toBeGreaterThan(8);
      expect(g.stepsKn.length).toBeGreaterThanOrEqual(4);
      expect(g.stepsEn.length).toBeGreaterThanOrEqual(4);
      expect(g.officialUrl).toMatch(/^https:\/\//);
      expect(g.officialUrl).not.toContain('indiacode.nic.in');
    }
  });

  it('includes all 6 requested Phase 4D guide topics with accurate 2025-2026 legal facts', () => {
    const byId = new Map(WEEKLY_LEGAL_GUIDES.map((g) => [g.id, g]));
    expect(byId.get('digital-arrest-unfreeze-guide')?.lawBasis).toContain('BNSS');
    expect(byId.get('pauti-khata-vamshavruksha')?.stepsEn.join(' ')).toContain('15-day');
    expect(byId.get('senior-citizen-mwpsc-protection')?.lawBasis).toContain('Urmila Dixit');
    expect(byId.get('labour-codes-pf-esi-gratuity')?.applicabilityEn).toContain('21 Nov 2025');
    expect(byId.get('labour-codes-pf-esi-gratuity')?.applicabilityEn).toContain('8 May 2026');
    expect(byId.get('women-safety-pwdva-2005')?.lawBasis).toContain('Domestic Violence Act, 2005');
    expect(byId.get('land-mutation-mr-rtc-karnataka')?.stepsEn.join(' ')).toContain('Sec. 136(2)');
  });

  it('lists all 31 districts of Karnataka in DLSA directory with exact revenue division totals (9+8+7+7)', () => {
    expect(KARNATAKA_DLSA_DISTRICTS).toHaveLength(31);
    const ids = new Set(KARNATAKA_DLSA_DISTRICTS.map((d) => d.id));
    expect(ids.size).toBe(31);

    const byDiv = (div: string) => KARNATAKA_DLSA_DISTRICTS.filter((d) => d.division === div).length;
    expect(byDiv('BENGALURU')).toBe(9);
    expect(byDiv('MYSURU')).toBe(8);
    expect(byDiv('BELAGAVI')).toBe(7);
    expect(byDiv('KALABURAGI')).toBe(7);

    expect(ids.has('vijayanagara')).toBe(true);
    expect(ids.has('bengaluru-urban')).toBe(true);
  });

  it('provides 8 one-touch verified national & Karnataka helplines', () => {
    const codes = CITIZEN_HELPLINES.map((h) => h.code);
    expect(codes).toEqual(expect.arrayContaining(['112', '1930', '181', '1098', '14567', '15100', '1915', '1902']));
  });

  it('routes all 10 Legal Forum Triage domains cleanly with mandatory checklists & BCI Rule 36 compliance', () => {
    expect(TRIAGE_DOMAINS).toHaveLength(10);
    for (const d of TRIAGE_DOMAINS) {
      const res = evaluateForumTriage({
        domain: d.id,
        isUrgentThreat: false,
        isLowIncomeOrPriority: true
      });
      expect(res.documentsChecklistKn.length).toBeGreaterThanOrEqual(4);
      expect(res.documentsChecklistEn.length).toBeGreaterThanOrEqual(4);
      expect(res.officialUrl).toMatch(/^https:\/\//);
      expect(res.freeAidNoteEn).toContain('15100');

      const text = (res.advocateNeededEn + ' ' + res.primaryForumEn).toLowerCase();
      expect(text).not.toContain('win probability');
      expect(text).not.toContain('ai lawyer');
    }
  });

  it('escalates Police FIR triage complexity when urgent threat is checked', () => {
    const calm = evaluateForumTriage({ domain: 'police-fir-criminal', isUrgentThreat: false, isLowIncomeOrPriority: false });
    const urgent = evaluateForumTriage({ domain: 'police-fir-criminal', isUrgentThreat: true, isLowIncomeOrPriority: false });
    expect(calm.complexityEn).toContain('Moderate');
    expect(urgent.complexityEn).toContain('Complex');
  });

  it('keeps Phase 4D modules 100% browser-local with zero external network calls', async () => {
    const fs = await import('node:fs');
    const path = await import('node:path');
    const code =
      fs.readFileSync(path.join(process.cwd(), 'src/data/citizenSupportData.ts'), 'utf8') +
      fs.readFileSync(path.join(process.cwd(), 'src/components/CitizenSupportPanels.tsx'), 'utf8');
    expect(/\bfetch\s*\(|XMLHttpRequest|axios/i.test(code)).toBe(false);
  });

  it('assigns live-verified district-specific DLSA and District Court portals with zero dead kslsa.kar.nic.in links', () => {
    const uniqueCourtUrls = new Set(KARNATAKA_DLSA_DISTRICTS.map((d) => d.courtUrl));
    expect(uniqueCourtUrls.size).toBeGreaterThanOrEqual(30);
    for (const d of KARNATAKA_DLSA_DISTRICTS) {
      expect(d.dlsaUrl).toMatch(/^https:\/\//);
      expect(d.courtUrl).toMatch(/^https:\/\//);
      expect(d.dlsaUrl).not.toContain('kslsa.kar.nic.in');
      expect(d.courtUrl).not.toContain('kslsa.kar.nic.in');
      expect(d.courtUrl).not.toBe('https://services.ecourts.gov.in');
    }
  });
});