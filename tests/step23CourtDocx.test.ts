import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  buildPrintPageCss,
  DOCUMENT_LAYOUT_SPECS,
  generateDocxBytes,
  inferDefaultLayout
} from '../src/wizards/docxExporter';
import type { GeneratedDocument } from '../src/wizards/types';

const SAMPLE_DOC: GeneratedDocument = {
  wizardId: 'rental-11m',
  title: '11-ತಿಂಗಳ ವಸತಿ ಬಾಡಿಗೆ ಒಪ್ಪಂದ',
  subtitle: 'ಕರ್ನಾಟಕ ಸ್ಟ್ಯಾಂಪ್ ಕಾಯ್ದೆ Art. 30(1)(i)',
  lang: 'kn',
  fileStem: 'karnataka-11m-rental-agreement',
  statutoryBasis: 'Karnataka Stamp Act, 1957 — Art. 30(1)(i)',
  lastVerifiedDate: '2026-12-19',
  officialUrl: 'https://kaveri.karnataka.gov.in/',
  disclaimer: 'ಸಾರ್ವಜನಿಕ ಮಾಹಿತಿ ಮಾತ್ರ — ಇದು ಕಾನೂನು ಸಲಹೆ ಅಲ್ಲ.',
  linterWarnings: [],
  checklist: ['ಕರ್ನಾಟಕ ಇ-ಸ್ಟ್ಯಾಂಪ್ ಪೇಪರ್ ಮೇಲೆ ಮುದ್ರಿಸಿ.'],
  sections: [
    {
      heading: '1. ಪಕ್ಷಕಾರರ ವಿವರ',
      paragraphs: [
        'ಈ ಬಾಡಿಗೆ ಒಪ್ಪಂದವನ್ನು ಮಾಲೀಕರು ಮತ್ತು ಬಾಡಿಗೆದಾರರ ನಡುವೆ ಮಾಡಿಕೊಳ್ಳಲಾಗಿದೆ.',
        'ಮಾಲೀಕರ ಸಹಿ: ___________________   ಬಾಡಿಗೆದಾರರ ಸಹಿ: ___________________'
      ]
    }
  ]
};

describe('Week 2 Step 2.3 — Court-Grade .docx & A4 PDF e-Stamp Formatting', () => {
  it('defines accurate A4 court binding (1.5 in left) and Karnataka e-Stamp (3.8 in Page 1) specs', () => {
    expect(DOCUMENT_LAYOUT_SPECS.standard.marginLeftTwips).toBe(1440);
    expect(DOCUMENT_LAYOUT_SPECS.court.marginLeftTwips).toBe(2160);
    expect(DOCUMENT_LAYOUT_SPECS.court.lineSpacingTwips).toBe(360);
    expect(DOCUMENT_LAYOUT_SPECS.estamp.marginTopTwips + DOCUMENT_LAYOUT_SPECS.estamp.page1ExtraTopTwips).toBe(5472);
  });

  it('infers smart default layout per document type (Rental/SPA -> estamp, Consumer/138 -> court, Will/RTI -> standard)', () => {
    expect(inferDefaultLayout({ fileStem: 'karnataka-11m-rental', statutoryBasis: 'KA Stamp Act Art. 30' })).toBe('estamp');
    expect(inferDefaultLayout({ fileStem: 'special-poa-ka', statutoryBasis: 'KA Stamp Act Art. 41(b)' })).toBe('estamp');
    expect(inferDefaultLayout({ fileStem: 'consumer-complaint-ejagriti', statutoryBasis: 'CPA 2019' })).toBe('court');
    expect(inferDefaultLayout({ fileStem: 'cheque-bounce-138-notice', statutoryBasis: 'NI Act 138' })).toBe('court');
    expect(inferDefaultLayout({ fileStem: 'simple-will-self-acquired', statutoryBasis: 'Indian Succession Act' })).toBe('standard');
  });

  it('generates native @page A4 print CSS with 3.8in Page-1 e-Stamp header and 1.5in court binding margin', () => {
    const estampCss = buildPrintPageCss('estamp');
    expect(estampCss).toContain('size: A4 portrait');
    expect(estampCss).toContain('@page :first { margin-top: 3.8in; }');

    const courtCss = buildPrintPageCss('court');
    expect(courtCss).toContain('margin: 1in 1in 1in 1.5in');
  });

  it('produces valid ZIP/OOXML .docx bytes across standard, court & estamp modes', async () => {
    const stdBytes = await generateDocxBytes(SAMPLE_DOC, 'standard');
    const courtBytes = await generateDocxBytes(SAMPLE_DOC, 'court');
    const estampBytes = await generateDocxBytes(SAMPLE_DOC, 'estamp');

    for (const b of [stdBytes, courtBytes, estampBytes]) {
      expect(b[0]).toBe(0x50);
      expect(b[1]).toBe(0x4b);
      expect(b.byteLength).toBeGreaterThan(2000);
    }
    expect(estampBytes.byteLength).toBeGreaterThanOrEqual(stdBytes.byteLength);
  });

  it('wires layout selector into WizardsHub.tsx with zero external network calls', () => {
    const hubSrc = fs.readFileSync(path.join(process.cwd(), 'src/wizards/WizardsHub.tsx'), 'utf8');
    const expSrc = fs.readFileSync(path.join(process.cwd(), 'src/wizards/docxExporter.ts'), 'utf8');
    expect(hubSrc).toContain('buildPrintPageCss(layoutMode)');
    expect(hubSrc).toContain('downloadDocumentAsDocx(generated, layoutMode)');
    expect(hubSrc).toContain('if (!hasProPass) {');
    expect(/\bfetch\s*\(|XMLHttpRequest|axios/i.test(expSrc)).toBe(false);
  });
});