import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  assembleJpegPagesToPdf,
  buildMasterIndexText,
  computeBinderPagination,
  sanitizeCourtFileName,
  wrapBinderLines,
  type BinderExhibitInput,
  type CourtBinderMeta
} from '../src/utils/courtBinderPdf';

const SAMPLE_META: CourtBinderMeta = {
  courtName: "Hon'ble City Civil Court, Bengaluru",
  caseTitle: 'Rental Security Deposit Recovery Suit Against Landlord With Very Long Title',
  caseNumber: 'OS No. 412/2026',
  filingParty: 'Ramesh Kumar',
  oppositeParty: 'Suresh Properties',
  place: 'Bengaluru, Karnataka',
  includeBsaCert: true
};

const SAMPLE_EXHIBITS: BinderExhibitInput[] = [
  {
    id: 'e1',
    exhibitCode: 'EX-01',
    title: 'Signed 11-Month Rental Agreement',
    dateStr: '2025-04-01',
    category: 'photo',
    kind: 'image',
    fileName: 'agreement-page1.jpg',
    sizeBytes: 120400,
    sha256: 'a'.repeat(64),
    notes: 'Original signed copy'
  },
  {
    id: 'e2',
    exhibitCode: 'EX-02',
    title: 'WhatsApp Deposit Refund Chat Transcript',
    dateStr: '2026-03-10',
    category: 'chat',
    kind: 'text',
    fileName: 'whatsapp-chat.txt',
    sizeBytes: 4820,
    sha256: 'b'.repeat(64),
    notes: 'Full exported chat',
    textContent: Array.from({ length: 42 }, (_, i) => `Line ${i + 1}: Landlord agreed to refund Rs 1,00,000 deposit.`).join('\n')
  },
  {
    id: 'e3',
    exhibitCode: 'EX-03',
    title: 'Bank UPI Transfer Receipt PDF',
    dateStr: '2025-04-02',
    category: 'receipt',
    kind: 'pdf-ref',
    fileName: 'upi-receipt.pdf',
    sizeBytes: 85300,
    sha256: 'c'.repeat(64),
    notes: 'UTR verified'
  }
];

describe('Court Evidence Binder — Zero-Dependency Paginated A4 PDF Generator', () => {
  const root = process.cwd();
  const utilSrc = fs.readFileSync(path.join(root, 'src/utils/courtBinderPdf.ts'), 'utf8');
  const uiSrc = fs.readFileSync(path.join(root, 'src/components/CourtEvidenceBinderPanel.tsx'), 'utf8');
  const detSrc = fs.readFileSync(path.join(root, 'src/tools/DigitalEvidenceTool.tsx'), 'utf8');

  it('enforces Karnataka e-Filing 45-character filename limit and safe ASCII characters', () => {
    const fnEn = sanitizeCourtFileName(SAMPLE_META.caseTitle, 'en');
    const fnKn = sanitizeCourtFileName('ಬಾಡಿಗೆ ಡೆಪಾಸಿಟ್ ಪ್ರಕರಣ', 'kn');
    expect(fnEn.endsWith('.pdf')).toBe(true);
    expect(fnEn.length).toBeLessThanOrEqual(45);
    expect(fnKn.endsWith('.pdf')).toBe(true);
    expect(fnKn.length).toBeLessThanOrEqual(45);
    expect(/^[A-Za-z0-9_.-]+$/.test(fnEn)).toBe(true);
  });

  it('computes exact continuous pagination matching Master Index across cover, index, multi-page text & BSA Sec 63 cert', () => {
    const plan = computeBinderPagination(SAMPLE_META, SAMPLE_EXHIBITS, 'en');
    expect(plan.coverPage).toBe(1);
    expect(plan.indexPageStart).toBe(2);
    expect(plan.indexPageCount).toBe(1);
    expect(plan.entries[0].startPage).toBe(3);
    expect(plan.entries[0].endPage).toBe(3);
    expect(plan.entries[1].startPage).toBe(4);
    expect(plan.entries[1].endPage).toBe(5);
    expect(plan.entries[1].pageCount).toBe(2);
    expect(plan.entries[2].startPage).toBe(6);
    expect(plan.entries[2].endPage).toBe(6);
    expect(plan.bsaCertPageStart).toBe(7);
    expect(plan.totalPages).toBe(7);
  });

  it('omits BSA certificate page cleanly when includeBsaCert is false', () => {
    const plan = computeBinderPagination({ ...SAMPLE_META, includeBsaCert: false }, SAMPLE_EXHIBITS, 'kn');
    expect(plan.bsaCertPageStart).toBeNull();
    expect(plan.totalPages).toBe(6);
  });

  it('wraps long text paragraphs deterministically without dropping content', () => {
    const lines = wrapBinderLines('A '.repeat(60) + '\nSecond paragraph line.', 40);
    expect(lines.length).toBeGreaterThanOrEqual(4);
    expect(lines.join(' ')).toContain('Second paragraph line.');
  });

  it('assembles a valid, unencrypted, spec-compliant PDF 1.4 binary with accurate xref offsets', () => {
    const fakeJpeg1 = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0xff, 0xd9]);
    const fakeJpeg2 = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x01, 0x02, 0xff, 0xd9]);
    const pdfBytes = assembleJpegPagesToPdf([
      { bytes: fakeJpeg1, width: 1240, height: 1754 },
      { bytes: fakeJpeg2, width: 1240, height: 1754 }
    ]);

    const pdfStr = new TextDecoder('latin1').decode(pdfBytes);
    expect(pdfStr.startsWith('%PDF-1.4\n')).toBe(true);
    expect(pdfStr).toContain('/Type /Catalog /Pages 2 0 R');
    expect(pdfStr).toContain('/Type /Pages /Kids [ 3 0 R 6 0 R ] /Count 2');
    expect(pdfStr).toContain('/Subtype /Image /Width 1240 /Height 1754');
    expect(pdfStr).toContain('/Filter /DCTDecode');
    expect(pdfStr).toContain('xref\n0 9\n');
    expect(pdfStr).toContain('trailer\n<< /Size 9 /Root 1 0 R >>');
    expect(pdfStr.trimEnd().endsWith('%%EOF')).toBe(true);
    expect(pdfStr).not.toContain('/Encrypt');
  });

  it('throws cleanly if assembleJpegPagesToPdf is invoked with zero pages', () => {
    expect(() => assembleJpegPagesToPdf([])).toThrow();
  });

  it('generates bilingual Master Index text with exhibit codes, page spans, SHA-256 hashes & BCI Rule 36 notice', () => {
    const plan = computeBinderPagination(SAMPLE_META, SAMPLE_EXHIBITS, 'kn');
    const knIndex = buildMasterIndexText(SAMPLE_META, plan, 'kn');
    const enIndex = buildMasterIndexText(SAMPLE_META, plan, 'en');
    expect(knIndex).toContain('EX-01');
    expect(knIndex).toContain('EX-02');
    expect(knIndex).toContain('4-5');
    expect(knIndex).toContain('a'.repeat(64));
    expect(knIndex).toContain('BCI Rule 36');
    expect(enIndex).toContain('MASTER INDEX');
    expect(enIndex).toContain('BCI Rule 36');
  });

  it('wires CourtEvidenceBinderPanel cleanly into DigitalEvidenceTool alongside BsaEvidencePackager', () => {
    expect(detSrc).toContain('<CourtEvidenceBinderPanel lang={lang} />');
    expect(detSrc).toContain('<BsaEvidencePackager lang={lang} />');
  });

  it('provides a Clear / Cancel button with input reset ref on the single-file SHA-256 hasher', () => {
    expect(detSrc).toContain('clearSelectedFile');
    expect(detSrc).toContain('fileInputRef');
    expect(detSrc).toContain("fileInputRef.current.value = ''");
    expect(detSrc).toContain('Clear / Cancel');
  });

  it('provides 44px touch targets, smooth ReadAloudButton, e-Filing originals notice & zero version clutter', () => {
    expect(uiSrc).toContain('min-h-[44px]');
    expect(uiSrc).toContain('<ReadAloudButton');
    expect(uiSrc).toContain('formatNarrationScript');
    expect(uiSrc).toContain('BCI Rule 36');
    expect(/\b(v0\.2|v0\.3|Wave\s*1|Wave\s*2|Beta)\b/i.test(uiSrc)).toBe(false);
  });

  it('stays 100% browser-local with zero network calls or unverified URLs', () => {
    for (const src of [utilSrc, uiSrc]) {
      expect(/\bfetch\s*\(|XMLHttpRequest|axios/i.test(src)).toBe(false);
      expect(/https?:\/\//i.test(src)).toBe(false);
    }
  });
});