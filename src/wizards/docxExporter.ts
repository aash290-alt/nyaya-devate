import {
  AlignmentType,
  BorderStyle,
  Document,
  Footer,
  HeadingLevel,
  Packer,
  PageNumber,
  Paragraph,
  TextRun
} from 'docx';
import { BRAND } from '../i18n/config';
import type { GeneratedDocument } from './types';

export type DocumentLayoutMode = 'standard' | 'court' | 'estamp';
export const FREE_SAMPLE_NOTICE =
  'NYAYA DEVATE — FREE SAMPLE / ಮಾದರಿ ಪ್ರತಿ — ನ್ಯಾಯಾಲಯದ ಸಲ್ಲಿಕೆಗೆ Pro ಪಡೆಯಿರಿ';

export interface DocumentLayoutSpec {
  id: DocumentLayoutMode;
  labelKn: string;
  labelEn: string;
  hintKn: string;
  hintEn: string;
  // Dimensions in twips (1 inch = 1440 twips; A4 = 210mm x 297mm = 11906 x 16838 twips)
  marginTopTwips: number;
  marginRightTwips: number;
  marginBottomTwips: number;
  marginLeftTwips: number;
  page1ExtraTopTwips: number;
  lineSpacingTwips: number;
  justified: boolean;
  // CSS print margins
  printMarginCss: string;
  printFirstPageTopCss: string;
}

const A4_WIDTH_TWIPS = 11906;
const A4_HEIGHT_TWIPS = 16838;

export const DOCUMENT_LAYOUT_SPECS: Record<DocumentLayoutMode, DocumentLayoutSpec> = {
  standard: {
    id: 'standard',
    labelKn: 'ಸಾಮಾನ್ಯ A4',
    labelEn: 'Standard A4',
    hintKn: 'RTI, ಪೊಲೀಸ್ ದೂರು ಮತ್ತು ಸರಳ ಉಯಿಲಿಗೆ (ಎಲ್ಲಾ ಬದಿ 1.0 in ಮಾರ್ಜಿನ್)',
    hintEn: 'Clean 1.0 in margins for RTI, Police Complaints & Plain-Paper Wills',
    marginTopTwips: 1440,
    marginRightTwips: 1440,
    marginBottomTwips: 1440,
    marginLeftTwips: 1440,
    page1ExtraTopTwips: 0,
    lineSpacingTwips: 336, // 1.4x
    justified: false,
    printMarginCss: '1in',
    printFirstPageTopCss: '1in'
  },
  court: {
    id: 'court',
    labelKn: 'ಕೋರ್ಟ್ ಫೈಲಿಂಗ್ (1.5" ಎಡ)',
    labelEn: 'Court Binding (1.5" Left)',
    hintKn: 'ಕೋರ್ಟ್/ಆಯೋಗ ಫೈಲ್ ಬೈಂಡಿಂಗ್‌ಗೆ 1.5 in ಎಡ ಮಾರ್ಜಿನ್, 1.5x ಸಾಲು ಅಂತರ & ಪುಟ ಸಂಖ್ಯೆ',
    hintEn: '1.5 in left binding margin, 1.5x line spacing, justified body & page numbers',
    marginTopTwips: 1440,
    marginRightTwips: 1440,
    marginBottomTwips: 1440,
    marginLeftTwips: 2160, // 1.5 in left court binding margin
    page1ExtraTopTwips: 0,
    lineSpacingTwips: 360, // 1.5x
    justified: true,
    printMarginCss: '1in 1in 1in 1.5in',
    printFirstPageTopCss: '1in'
  },
  estamp: {
    id: 'estamp',
    labelKn: 'ಕರ್ನಾಟಕ ಇ-ಸ್ಟ್ಯಾಂಪ್ (3.8" ಮೇಲೆ)',
    labelEn: 'Karnataka e-Stamp (3.8" Top)',
    hintKn: 'ಪುಟ 1 ರ ಮೇಲ್ಭಾಗದಲ್ಲಿ 3.8 in (~9.6 cm) ಇ-ಸ್ಟ್ಯಾಂಪ್ ಖಾಲಿ ಜಾಗ; ಪುಟ 2 ರಿಂದ ಸಾಮಾನ್ಯ 1.0 in',
    hintEn: 'Leaves 3.8 in (~9.6 cm) blank header on Page 1 for Karnataka e-Stamp; 1.0 in from Page 2+',
    marginTopTwips: 1440,
    marginRightTwips: 1440,
    marginBottomTwips: 1440,
    marginLeftTwips: 1440,
    page1ExtraTopTwips: 4032, // 1.0 in margin + 2.8 in spacer = 3.8 in Page 1 top clearance
    lineSpacingTwips: 336, // 1.4x
    justified: true,
    printMarginCss: '1in',
    printFirstPageTopCss: '3.8in'
  }
};

export function inferDefaultLayout(docData: Pick<GeneratedDocument, 'fileStem' | 'statutoryBasis'>): DocumentLayoutMode {
  const hay = `${docData.fileStem} ${docData.statutoryBasis}`.toLowerCase();
  if ((hay.includes('rental') || hay.includes('rent') || hay.includes('poa') || hay.includes('spa')) && !hay.includes('will')) {
    return 'estamp';
  }
  if (
    hay.includes('consumer') ||
    hay.includes('cheque') ||
    hay.includes('138') ||
    hay.includes('senior') ||
    hay.includes('appeal')
  ) {
    return 'court';
  }
  return 'standard';
}

export function buildPrintPageCss(layout: DocumentLayoutMode): string {
  const spec = DOCUMENT_LAYOUT_SPECS[layout];
  return [
    '@media print {',
    `  @page { size: A4 portrait; margin: ${spec.printMarginCss}; }`,
    `  @page :first { margin-top: ${spec.printFirstPageTopCss}; }`,
    '}'
  ].join('\n');
}

function base64ToUint8Array(b64: string): Uint8Array<ArrayBuffer> {
  const binary = atob(b64);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}

function isSignatureBlock(text: string): boolean {
  return /ಸಹಿ|ಸಾಕ್ಷಿ|Signature|Witness|Lessor|Lessee|Deponent|Applicant|Complainant|ದಿನಾಂಕ.*ಸ್ಥಳ|Date.*Place/i.test(
    text
  );
}

export async function generateDocxBytes(
  docData: GeneratedDocument,
  layout: DocumentLayoutMode = 'standard',
  options: { freeSample?: boolean } = {}
): Promise<Uint8Array<ArrayBuffer>> {
  const spec = DOCUMENT_LAYOUT_SPECS[layout];
  const font = 'Noto Sans Kannada';
  const children: Paragraph[] = [];

  if (spec.page1ExtraTopTwips > 0) {
    const spacerCount = 10;
    const eachAfter = Math.round(spec.page1ExtraTopTwips / spacerCount) - 20;
    for (let i = 0; i < spacerCount; i++) {
      children.push(
        new Paragraph({
          spacing: { before: 0, after: Math.max(0, eachAfter), line: 20 },
          children: [new TextRun({ text: ' ', font, size: 2 })]
        })
      );
    }
  }

  if (options.freeSample) {
    children.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        keepNext: true,
        spacing: { after: 180 },
        children: [
          new TextRun({
            text: FREE_SAMPLE_NOTICE,
            bold: true,
            font,
            size: 16,
            color: '8A8A8A'
          })
        ]
      })
    );
  }

  children.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      heading: HeadingLevel.HEADING_1,
      keepNext: true,
      spacing: { after: 100 },
      children: [new TextRun({ text: docData.title, bold: true, font, size: 28, color: '000000' })]
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      keepNext: true,
      spacing: { after: 180 },
      border: {
        bottom: { color: '222222', space: 6, style: BorderStyle.SINGLE, size: 8 }
      },
      children: [new TextRun({ text: docData.subtitle, italics: true, font, size: 20, color: '222222' })]
    }),
    new Paragraph({
      spacing: { before: 120, after: 200 },
      children: [
        new TextRun({
          text: `${docData.statutoryBasis} | Verified: ${docData.lastVerifiedDate}`,
          font,
          size: 18,
          color: '444444'
        })
      ]
    })
  );

  for (const sec of docData.sections) {
    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        keepNext: true,
        spacing: { before: 220, after: 80 },
        children: [new TextRun({ text: sec.heading, bold: true, font, size: 24, color: '000000' })]
      })
    );
    for (const p of sec.paragraphs) {
      const lines = p.split('\n');
      const sigBlock = isSignatureBlock(p);
      children.push(
        new Paragraph({
          alignment: spec.justified && !sigBlock && lines.length === 1 ? AlignmentType.JUSTIFIED : AlignmentType.LEFT,
          keepLines: sigBlock,
          spacing: { after: 110, line: spec.lineSpacingTwips },
          children: lines.map(
            (line, idx) =>
              new TextRun({
                text: line,
                font,
                size: 22,
                color: '000000',
                break: idx > 0 ? 1 : undefined
              })
          )
        })
      );
    }
  }

  if (docData.checklist.length > 0) {
    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        keepNext: true,
        spacing: { before: 280, after: 80 },
        border: {
          top: { color: 'AAAAAA', space: 6, style: BorderStyle.SINGLE, size: 4 }
        },
        children: [
          new TextRun({
            text: docData.lang === 'kn' ? 'ಸಲ್ಲಿಕೆ ಪೂರ್ವ ಚೆಕ್‌ಲಿಸ್ಟ್ (Filing Checklist):' : 'Pre-Filing Checklist:',
            bold: true,
            font,
            size: 22,
            color: '111111'
          })
        ]
      })
    );
    for (const item of docData.checklist) {
      children.push(
        new Paragraph({
          spacing: { after: 60, line: 312 },
          children: [new TextRun({ text: `• ${item}`, font, size: 20, color: '222222' })]
        })
      );
    }
  }

  children.push(
    new Paragraph({
      spacing: { before: 260 },
      children: [
        new TextRun({
          text: `${BRAND.knName} (${BRAND.enName}) — ${docData.disclaimer}`,
          italics: true,
          font,
          size: 17,
          color: '555555'
        })
      ]
    })
  );

  const pageFooter = new Footer({
    children: [
      new Paragraph({
        alignment: AlignmentType.RIGHT,
        children: [
          new TextRun({
            text:
              docData.lang === 'kn'
                ? `${BRAND.knName} • ಪುಟ `
                : `${BRAND.enName} • Page `,
            font,
            size: 16,
            color: '666666'
          }),
          new TextRun({
            children: [PageNumber.CURRENT],
            font,
            size: 16,
            color: '444444'
          }),
          new TextRun({
            text: docData.lang === 'kn' ? ' / ' : ' of ',
            font,
            size: 16,
            color: '666666'
          }),
          new TextRun({
            children: [PageNumber.TOTAL_PAGES],
            font,
            size: 16,
            color: '444444'
          })
        ]
      })
    ]
  });

  const wordDoc = new Document({
    sections: [
      {
        properties: {
          page: {
            size: {
              width: A4_WIDTH_TWIPS,
              height: A4_HEIGHT_TWIPS
            },
            margin: {
              top: spec.marginTopTwips,
              right: spec.marginRightTwips,
              bottom: spec.marginBottomTwips,
              left: spec.marginLeftTwips
            }
          }
        },
        footers: {
          default: pageFooter
        },
        children
      }
    ]
  });

  const base64 = await Packer.toBase64String(wordDoc);
  return base64ToUint8Array(base64);
}

export async function downloadDocumentAsDocx(
  docData: GeneratedDocument,
  layout: DocumentLayoutMode = 'standard',
  options: { freeSample?: boolean } = {}
): Promise<void> {
  const bytes = await generateDocxBytes(docData, layout, options);
  const blob = new Blob([bytes], {
    type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  });
  const layoutSuffix = layout === 'standard' ? '' : `-${layout}`;
  const sampleSuffix = options.freeSample ? '-free-sample' : '';
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${docData.fileStem}${layoutSuffix}${sampleSuffix}.docx`;
  a.click();
  URL.revokeObjectURL(url);
}