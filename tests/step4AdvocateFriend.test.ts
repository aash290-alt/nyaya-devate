import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { generateDocxBytes } from '../src/wizards/docxExporter';
import { buildAdvocateBriefDoc, buildAdvocateBriefText } from '../src/utils/advocateBrief';
import {
  COURTROOM_PHRASES,
  PHRASE_CATEGORIES,
  searchCourtroomPhrases
} from '../src/data/courtroomPhrasebook';

describe('Sankranti Upgrade Step 4 — Advocate Brief DOCX & Karnataka Courtroom Phrasebook', () => {
  it('provides 60 authentic bilingual Karnataka courtroom phrases across 6 categories', () => {
    expect(COURTROOM_PHRASES.length).toBe(60);
    expect(PHRASE_CATEGORIES.length).toBe(7);
    for (const p of COURTROOM_PHRASES) {
      expect(p.kn.length).toBeGreaterThan(4);
      expect(p.en.length).toBeGreaterThan(4);
    }
  });

  it('searches courtroom phrases accurately across Kannada, English & category filters', () => {
    expect(searchCourtroomPhrases('without prejudice').some((p) => p.id === 'nt-01')).toBe(true);
    expect(searchCourtroomPhrases('ಚಕ್ಕುಬಂದಿ', 'PROPERTY_REVENUE').some((p) => p.id === 'pr-02')).toBe(true);
    expect(searchCourtroomPhrases('BNSS', 'CRIMINAL_BAIL').length).toBeGreaterThanOrEqual(4);
    expect(searchCourtroomPhrases('', 'HEARING_ORDERS').length).toBe(10);
  });

  it('builds a structured 6-section bilingual Advocate Brief with BCI Rule 36 notice', () => {
    const docKn = buildAdvocateBriefDoc(
      {
        clientName: 'ಸುರೇಶ್ ಗೌಡ',
        cityDistrict: 'ಬೆಂಗಳೂರು',
        matterCategory: 'ಬಾಡಿಗೆ ಠೇವಣಿ ವಸೂಲಿ',
        oppositeParty: 'ಮನೆ ಮಾಲೀಕರು',
        disputeAmount: '₹1,20,000',
        urgentDeadline: '30 ದಿನ',
        summaryText: 'ಮನೆ ಖಾಲಿ ಮಾಡಿದ 45 ದಿನಗಳ ನಂತರವೂ ಠೇವಣಿ ಮರಳಿಸಿಲ್ಲ.',
        timeline: [{ id: '1', date: '2026-11-01', event: 'ಕೀ ಹಸ್ತಾಂತರ ಮಾಡಲಾಗಿದೆ' }],
        availableDocuments: 'ಬಾಡಿಗೆ ಒಪ್ಪಂದ\nUPI ರಸೀದಿ',
        questionsForAdvocate: 'RPAD ನೋಟಿಸ್ ಕಳುಹಿಸಬೇಕೇ?'
      },
      'kn'
    );
    expect(docKn.sections.length).toBe(6);
    expect(docKn.disclaimer).toContain('BCI Rule 36');
    const txt = buildAdvocateBriefText(docKn);
    expect(txt).toContain('ಸುರೇಶ್ ಗೌಡ');
    expect(txt).toContain('2026-11-01');
  });

  it('exports Advocate Brief as valid MS Word .docx bytes for both standard and court layouts', async () => {
    const briefEn = buildAdvocateBriefDoc(
      {
        clientName: 'Ramesh Kumar',
        cityDistrict: 'Mysuru, Karnataka',
        matterCategory: 'Money Recovery',
        oppositeParty: 'XYZ Traders',
        disputeAmount: '₹2,50,000',
        urgentDeadline: '2027-01-31',
        summaryText: 'Loan given via NEFT remains unpaid despite written promise.',
        timeline: [{ id: '1', date: '2026-06-15', event: 'Transferred ₹2,50,000 via NEFT' }],
        availableDocuments: 'Bank statement\nWhatsApp confirmation',
        questionsForAdvocate: 'Should we proceed under Order XXXVII CPC?'
      },
      'en'
    );
    const stdBytes = await generateDocxBytes(briefEn, 'standard');
    const courtBytes = await generateDocxBytes(briefEn, 'court');
    expect(stdBytes.byteLength).toBeGreaterThan(2000);
    expect(courtBytes.byteLength).toBeGreaterThan(2000);
    expect(stdBytes[0]).toBe(0x50);
    expect(stdBytes[1]).toBe(0x4b);
  });

  it('uses CollapsibleSection (Click-to-Open) in both AdvocateBriefPanel and CourtroomPhrasebookPanel', () => {
    const briefUi = fs.readFileSync(path.join(process.cwd(), 'src/components/AdvocateBriefPanel.tsx'), 'utf8');
    const pbUi = fs.readFileSync(path.join(process.cwd(), 'src/components/CourtroomPhrasebookPanel.tsx'), 'utf8');
    expect(briefUi).toContain('CollapsibleSection');
    expect(pbUi).toContain('CollapsibleSection');
  });

  it('wires AdvocateBriefPanel into WizardsHub and CourtroomPhrasebookPanel into GlossaryView', () => {
    const wh = fs.readFileSync(path.join(process.cwd(), 'src/wizards/WizardsHub.tsx'), 'utf8');
    const gl = fs.readFileSync(path.join(process.cwd(), 'src/components/GlossaryView.tsx'), 'utf8');
    expect(wh).toContain('AdvocateBriefPanel');
    expect(gl).toContain('CourtroomPhrasebookPanel');
  });

  it('keeps all Step 4 modules 100% browser-local with zero external fetch calls', () => {
    const files = [
      'src/utils/advocateBrief.ts',
      'src/components/AdvocateBriefPanel.tsx',
      'src/data/courtroomPhrasebook.ts',
      'src/components/CourtroomPhrasebookPanel.tsx'
    ];
    for (const rel of files) {
      const src = fs.readFileSync(path.join(process.cwd(), rel), 'utf8');
      expect(/\bfetch\s*\(|XMLHttpRequest|axios/i.test(src)).toBe(false);
    }
  });

  it('preserves waitForAppReady protection in scripts/browser-audit.mjs', () => {
    const ba = fs.readFileSync(path.join(process.cwd(), 'scripts/browser-audit.mjs'), 'utf8');
    expect(ba).toContain('waitForAppReady');
  });
});