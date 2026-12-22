import type { Lang } from '../i18n/config';
import { formatIstTimestamp } from './bsaEvidencePackager';

export type EvidenceCategory = 'photo' | 'receipt' | 'chat' | 'notice' | 'other';
export type EvidenceKind = 'image' | 'text' | 'pdf-ref';

export interface CourtBinderMeta {
  courtName: string;
  caseTitle: string;
  caseNumber: string;
  filingParty: string;
  oppositeParty: string;
  place: string;
  includeBsaCert: boolean;
}

export interface BinderExhibitInput {
  id: string;
  exhibitCode: string;
  title: string;
  dateStr: string;
  category: EvidenceCategory;
  kind: EvidenceKind;
  fileName: string;
  sizeBytes: number;
  sha256: string;
  notes: string;
  imageDataUrl?: string;
  textContent?: string;
}

export interface BinderIndexEntry {
  exhibitCode: string;
  title: string;
  dateStr: string;
  category: EvidenceCategory;
  kind: EvidenceKind;
  fileName: string;
  sha256: string;
  startPage: number;
  endPage: number;
  pageCount: number;
}

export interface BinderPlan {
  coverPage: number;
  indexPageStart: number;
  indexPageCount: number;
  entries: BinderIndexEntry[];
  bsaCertPageStart: number | null;
  totalPages: number;
  safeFileName: string;
}

export interface JpegPagePayload {
  bytes: Uint8Array;
  width: number;
  height: number;
}

const A4_WIDTH_PX = 1240; // 150 DPI A4 width
const A4_HEIGHT_PX = 1754; // 150 DPI A4 height
const A4_WIDTH_PT = 595.28;
const A4_HEIGHT_PT = 841.89;
const INDEX_ROWS_PER_PAGE = 12;
const TEXT_LINES_PER_PAGE = 34;
const TEXT_MAX_CHARS_PER_LINE = 74;

/**
 * Sanitizes binder filename to comply with Karnataka e-Filing Rule 9.x (max 45 characters including extension).
 */
export function sanitizeCourtFileName(caseTitle: string, lang: Lang): string {
  const asciiSlug = caseTitle
    .normalize('NFKD')
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/[^A-Za-z0-9\s_-]+/g, ' ')
    .trim()
    .replace(/\s+/g, '_')
    .slice(0, 26);

  const prefix = asciiSlug || (lang === 'kn' ? 'Court_Binder_KN' : 'Court_Binder');
  const suffix = '_Binder.pdf';
  const maxPrefixLen = 45 - suffix.length;
  const trimmedPrefix = prefix.slice(0, maxPrefixLen).replace(/_+$/, '') || 'Evidence';
  return `${trimmedPrefix}${suffix}`;
}

export function wrapBinderLines(text: string, maxChars = TEXT_MAX_CHARS_PER_LINE): string[] {
  const paragraphs = text.replace(/\r\n/g, '\n').split('\n');
  const out: string[] = [];

  for (const para of paragraphs) {
    const trimmed = para.trimEnd();
    if (!trimmed) {
      out.push('');
      continue;
    }
    const words = trimmed.split(/\s+/);
    let line = '';
    for (const word of words) {
      if (word.length > maxChars) {
        if (line) {
          out.push(line);
          line = '';
        }
        for (let i = 0; i < word.length; i += maxChars) {
          out.push(word.slice(i, i + maxChars));
        }
        continue;
      }
      const candidate = line ? `${line} ${word}` : word;
      if (candidate.length <= maxChars) {
        line = candidate;
      } else {
        if (line) out.push(line);
        line = word;
      }
    }
    if (line) out.push(line);
  }

  return out.length > 0 ? out : ['(No text content provided)'];
}

export function computeBinderPagination(
  meta: CourtBinderMeta,
  exhibits: readonly BinderExhibitInput[],
  lang: Lang
): BinderPlan {
  const coverPage = 1;
  const indexPageStart = 2;
  const indexPageCount = Math.max(1, Math.ceil(exhibits.length / INDEX_ROWS_PER_PAGE));

  let cursor = indexPageStart + indexPageCount;
  const entries: BinderIndexEntry[] = [];

  for (const ex of exhibits) {
    let pageCount = 1;
    if (ex.kind === 'text') {
      const wrapped = wrapBinderLines(ex.textContent || ex.notes || '', TEXT_MAX_CHARS_PER_LINE);
      pageCount = Math.max(1, Math.ceil(wrapped.length / TEXT_LINES_PER_PAGE));
    }
    const startPage = cursor;
    const endPage = cursor + pageCount - 1;
    entries.push({
      exhibitCode: ex.exhibitCode,
      title: ex.title.trim() || ex.fileName,
      dateStr: ex.dateStr || '—',
      category: ex.category,
      kind: ex.kind,
      fileName: ex.fileName,
      sha256: ex.sha256,
      startPage,
      endPage,
      pageCount
    });
    cursor = endPage + 1;
  }

  const bsaCertPageStart = meta.includeBsaCert ? cursor : null;
  const totalPages = meta.includeBsaCert ? cursor : cursor - 1;

  return {
    coverPage,
    indexPageStart,
    indexPageCount,
    entries,
    bsaCertPageStart,
    totalPages,
    safeFileName: sanitizeCourtFileName(meta.caseTitle, lang)
  };
}

export function buildMasterIndexText(
  meta: CourtBinderMeta,
  plan: BinderPlan,
  lang: Lang,
  now: Date = new Date()
): string {
  const isKn = lang === 'kn';
  const { dateStr, timeIst } = formatIstTimestamp(now);
  const lines: string[] = [
    isKn
      ? 'ನ್ಯಾಯ ದೇವತೆ (NYAYA DEVATE) — ನ್ಯಾಯಾಲಯದ ಸಾಕ್ಷ್ಯ ಕಡತ (MASTER INDEX)'
      : 'NYAYA DEVATE — COURT EVIDENCE BINDER (MASTER INDEX)',
    '========================================================================',
    `${isKn ? 'ನ್ಯಾಯಾಲಯ / ವೇದಿಕೆ' : 'Court / Forum'} : ${meta.courtName.trim() || '______________________'}`,
    `${isKn ? 'ಪ್ರಕರಣದ ಶೀರ್ಷಿಕೆ' : 'Case Title'}   : ${meta.caseTitle.trim() || '______________________'}`,
    `${isKn ? 'ಪ್ರಕರಣ ಸಂಖ್ಯೆ' : 'Case / FIR No.'}: ${meta.caseNumber.trim() || 'To be allotted'}`,
    `${isKn ? 'ಅರ್ಜಿದಾರರು' : 'Filing Party'} : ${meta.filingParty.trim() || '______________________'}`,
    `${isKn ? 'ಎದುರುದಾರರು' : 'Opposite Party'}: ${meta.oppositeParty.trim() || '______________________'}`,
    `${isKn ? 'ಸ್ಥಳ & ದಿನಾಂಕ' : 'Place & Date'} : ${meta.place.trim() || 'Bengaluru, Karnataka'} • ${dateStr} (${timeIst})`,
    `${isKn ? 'ಒಟ್ಟು ಪುಟಗಳು' : 'Total Pages'}  : ${plan.totalPages} | File: ${plan.safeFileName}`,
    '------------------------------------------------------------------------',
    isKn
      ? 'ಕ್ರ.ಸಂ. | ಕೋಡ್  | ಸಾಕ್ಷ್ಯದ ವಿವರ | ದಿನಾಂಕ | ಪುಟ ಸಂಖ್ಯೆ'
      : 'Sl.No  | Code  | Exhibit Description | Date | Page Nos.',
    '------------------------------------------------------------------------',
    `00     | COVER | ${isKn ? 'ಮುಖಪುಟ (Cover Sheet)' : 'Cover Sheet'} | ${dateStr} | ${plan.coverPage}`,
    `00A    | INDEX | ${isKn ? 'ಮಾಸ್ಟರ್ ಇಂಡೆಕ್ಸ್ (Master Index)' : 'Master Index'} | ${dateStr} | ${
      plan.indexPageCount > 1
        ? `${plan.indexPageStart}-${plan.indexPageStart + plan.indexPageCount - 1}`
        : `${plan.indexPageStart}`
    }`
  ];

  plan.entries.forEach((entry, idx) => {
    const sl = String(idx + 1).padStart(2, '0');
    const pageSpan =
      entry.startPage === entry.endPage
        ? `${entry.startPage}`
        : `${entry.startPage}-${entry.endPage}`;
    lines.push(`${sl}     | ${entry.exhibitCode} | ${entry.title} | ${entry.dateStr} | ${pageSpan}`);
    lines.push(`       SHA-256: ${entry.sha256}`);
  });

  if (plan.bsaCertPageStart !== null) {
    lines.push(
      `--     | BSA63 | ${
        isKn
          ? 'BSA Sec. 63(4)(c) ಹ್ಯಾಶ್ ನೋಂದಣಿ & ಪ್ರಮಾಣಪತ್ರ ಕರಡು'
          : 'BSA Sec. 63(4)(c) Hash Register & Schedule Certificate Draft'
      } | ${dateStr} | ${plan.bsaCertPageStart}`
    );
  }

  lines.push('========================================================================');
  lines.push(
    isKn
      ? 'ಕಾನೂನು ಸೂಚನೆ (BCI Rule 36 & e-Filing): ಮೂಲ ದಾಖಲೆಗಳನ್ನು ನ್ಯಾಯಾಲಯದ ಪರಿಶೀಲನೆಗಾಗಿ ಸುರಕ್ಷಿತವಾಗಿ ಇಟ್ಟುಕೊಳ್ಳಿ. ಸಲ್ಲಿಕೆಯ ಮುನ್ನ ವಕೀಲರಿಂದ ಪರಿಶೀಲಿಸಿ.'
      : 'Legal Notice (BCI Rule 36 & e-Filing): Preserve all original documents for Bench inspection. Have your advocate review before filing.'
  );

  return lines.join('\n');
}

/**
 * Pure TypeScript PDF 1.4 binary assembler — zero external dependencies, zero encryption, zero watermarks.
 * Produces byte-accurate xref table compatible with Chrome, Edge, Adobe Acrobat, Preview & court portals.
 */
export function assembleJpegPagesToPdf(
  jpegPages: readonly JpegPagePayload[],
  pageWidthPt = A4_WIDTH_PT,
  pageHeightPt = A4_HEIGHT_PT
): Uint8Array<ArrayBuffer> {
  if (jpegPages.length === 0) {
    throw new Error('Cannot assemble an empty PDF without pages');
  }

  const encoder = new TextEncoder();
  const chunks: Uint8Array[] = [];
  let byteOffset = 0;

  const pushStr = (s: string) => {
    const b = encoder.encode(s);
    chunks.push(b);
    byteOffset += b.length;
  };
  const pushBytes = (b: Uint8Array) => {
    chunks.push(b);
    byteOffset += b.length;
  };

  const pageCount = jpegPages.length;
  const totalObjects = 2 + pageCount * 3;
  const xrefOffsets: number[] = new Array(totalObjects + 1).fill(0);

  // Header with binary marker comment per PDF 1.4 spec
  pushStr('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');

  // 1: Catalog
  xrefOffsets[1] = byteOffset;
  pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  // 2: Pages
  const kidsRefs = jpegPages.map((_, i) => `${3 + i * 3} 0 R`).join(' ');
  xrefOffsets[2] = byteOffset;
  pushStr(`2 0 obj\n<< /Type /Pages /Kids [ ${kidsRefs} ] /Count ${pageCount} >>\nendobj\n`);

  const wStr = pageWidthPt.toFixed(2);
  const hStr = pageHeightPt.toFixed(2);

  jpegPages.forEach((page, i) => {
    const pageObjId = 3 + i * 3;
    const imgObjId = 4 + i * 3;
    const cntObjId = 5 + i * 3;
    const imgName = `Im${i + 1}`;

    xrefOffsets[pageObjId] = byteOffset;
    pushStr(
      `${pageObjId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [ 0 0 ${wStr} ${hStr} ] ` +
        `/Resources << /XObject << /${imgName} ${imgObjId} 0 R >> >> /Contents ${cntObjId} 0 R >>\nendobj\n`
    );

    xrefOffsets[imgObjId] = byteOffset;
    pushStr(
      `${imgObjId} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${page.width} /Height ${page.height} ` +
        `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${page.bytes.length} >>\nstream\n`
    );
    pushBytes(page.bytes);
    pushStr('\nendstream\nendobj\n');

    const drawCmd = `q\n${wStr} 0 0 ${hStr} 0 0 cm\n/${imgName} Do\nQ\n`;
    const drawBytes = encoder.encode(drawCmd);
    xrefOffsets[cntObjId] = byteOffset;
    pushStr(`${cntObjId} 0 obj\n<< /Length ${drawBytes.length} >>\nstream\n`);
    pushBytes(drawBytes);
    pushStr('endstream\nendobj\n');
  });

  const xrefStart = byteOffset;
  pushStr(`xref\n0 ${totalObjects + 1}\n`);
  pushStr('0000000000 65535 f \n');
  for (let objId = 1; objId <= totalObjects; objId++) {
    pushStr(`${String(xrefOffsets[objId]).padStart(10, '0')} 00000 n \n`);
  }

  pushStr(
    `trailer\n<< /Size ${totalObjects + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`
  );

  // Explicit ArrayBuffer backing ensures strict BlobPart compatibility in TypeScript 5.7+
  const backingBuffer = new ArrayBuffer(byteOffset);
  const merged = new Uint8Array(backingBuffer);
  let pos = 0;
  for (const c of chunks) {
    merged.set(c, pos);
    pos += c.length;
  }
  return merged;
}

function createA4Canvas(): { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D } {
  const canvas = document.createElement('canvas');
  canvas.width = A4_WIDTH_PX;
  canvas.height = A4_HEIGHT_PX;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, A4_WIDTH_PX, A4_HEIGHT_PX);
  return { canvas, ctx };
}

function canvasToJpegPayload(canvas: HTMLCanvasElement): JpegPagePayload {
  const dataUrl = canvas.toDataURL('image/jpeg', 0.88);
  const b64 = dataUrl.split(',')[1] ?? '';
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return { bytes, width: canvas.width, height: canvas.height };
}

function drawPageChrome(
  ctx: CanvasRenderingContext2D,
  headerLeft: string,
  headerRight: string,
  pageNum: number,
  totalPages: number,
  footerNote: string
) {
  const marginX = 95;
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(58, 56, A4_WIDTH_PX - 116, A4_HEIGHT_PX - 112);

  ctx.fillStyle = '#0f172a';
  ctx.font = '700 20px "Noto Sans Kannada", "Nirmala UI", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(headerLeft.slice(0, 68), marginX, 102);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#334155';
  ctx.font = '600 18px Consolas, monospace';
  ctx.fillText(headerRight, A4_WIDTH_PX - marginX, 102);

  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(marginX, 118);
  ctx.lineTo(A4_WIDTH_PX - marginX, 118);
  ctx.stroke();

  const footerY = A4_HEIGHT_PX - 82;
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(marginX, footerY - 26);
  ctx.lineTo(A4_WIDTH_PX - marginX, footerY - 26);
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#475569';
  ctx.font = '500 16px "Noto Sans Kannada", "Nirmala UI", sans-serif';
  ctx.fillText(footerNote.slice(0, 82), marginX, footerY);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#0f172a';
  ctx.font = '700 18px Georgia, serif';
  ctx.fillText(`Page ${pageNum} of ${totalPages}`, A4_WIDTH_PX - marginX, footerY);
  ctx.textAlign = 'left';
}

function loadHtmlImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Failed to load exhibit image'));
    img.src = src;
  });
}

function drawWrappedCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines = 4
): number {
  const words = text.trim().split(/\s+/).filter(Boolean);
  let line = '';
  let currY = y;
  let count = 0;
  for (const w of words) {
    const cand = line ? `${line} ${w}` : w;
    if (ctx.measureText(cand).width <= maxWidth) {
      line = cand;
    } else {
      if (line) {
        ctx.fillText(line, x, currY);
        currY += lineHeight;
        count++;
        if (count >= maxLines) return currY;
      }
      line = w;
    }
  }
  if (line && count < maxLines) {
    ctx.fillText(line, x, currY);
    currY += lineHeight;
  }
  return currY;
}

export async function renderCourtBinderPdfBlob(
  meta: CourtBinderMeta,
  exhibits: readonly BinderExhibitInput[],
  lang: Lang
): Promise<{ blob: Blob; fileName: string; plan: BinderPlan }> {
  const isKn = lang === 'kn';
  const plan = computeBinderPagination(meta, exhibits, lang);
  const { dateStr, timeIst } = formatIstTimestamp(new Date());
  const pages: JpegPagePayload[] = [];
  const marginX = 95;
  const contentW = A4_WIDTH_PX - marginX * 2;
  const footerBrand = isKn
    ? 'ನ್ಯಾಯ ದೇವತೆ • ಬ್ರೌಸರ್-ಲೋಕಲ್ ಸಾಕ್ಷ್ಯ ಕಡತ (BCI Rule 36 — ವಕೀಲರ ಪರಿಶೀಲನೆ ಅಗತ್ಯ)'
    : 'NYAYA DEVATE • Browser-Local Court Evidence Binder (BCI Rule 36 — Advocate Review Required)';

  // 1. COVER SHEET (Page 1)
  {
    const { canvas, ctx } = createA4Canvas();
    drawPageChrome(
      ctx,
      isKn ? 'ನ್ಯಾಯಾಲಯದ ಸಾಕ್ಷ್ಯ ಕಡತ — ಮುಖಪುಟ' : 'COURT EVIDENCE BINDER — COVER SHEET',
      `DATE: ${dateStr}`,
      1,
      plan.totalPages,
      footerBrand
    );

    ctx.textAlign = 'center';
    ctx.fillStyle = '#0f172a';
    ctx.font = '700 32px "Noto Sans Kannada", "Nirmala UI", sans-serif';
    ctx.fillText(
      meta.courtName.trim() ||
        (isKn ? 'ಮಾನ್ಯ ನ್ಯಾಯಾಲಯ / ವೇದಿಕೆಯ ಮುಂದೆ' : 'IN THE COURT / TRIBUNAL OF COMPETENT JURISDICTION'),
      A4_WIDTH_PX / 2,
      250
    );

    ctx.fillStyle = '#475569';
    ctx.font = '600 22px Consolas, monospace';
    ctx.fillText(
      meta.caseNumber.trim()
        ? `${isKn ? 'ಪ್ರಕರಣ ಸಂಖ್ಯೆ' : 'CASE / REF NO.'}: ${meta.caseNumber.trim()}`
        : isKn
          ? 'ಪ್ರಕರಣ ಸಂಖ್ಯೆ: _____________________'
          : 'CASE / REF NO.: _____________________',
      A4_WIDTH_PX / 2,
      306
    );

    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(marginX, 370, contentW, 250);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(marginX + 2, 372, contentW - 4, 246);

    ctx.fillStyle = '#0f172a';
    ctx.font = '700 28px "Noto Sans Kannada", "Nirmala UI", sans-serif';
    ctx.fillText(
      (meta.caseTitle.trim() || (isKn ? 'ಸಾಕ್ಷ್ಯ ದಾಖಲೆಗಳ ಸಂಕಲನ' : 'COMPILATION OF DOCUMENTARY & DIGITAL EVIDENCE')).slice(0, 62),
      A4_WIDTH_PX / 2,
      436
    );

    ctx.font = '600 23px "Noto Sans Kannada", "Nirmala UI", sans-serif';
    ctx.fillStyle = '#1e293b';
    ctx.fillText(
      `${meta.filingParty.trim() || (isKn ? 'ಅರ್ಜಿದಾರರು / ದೂರುದಾರರು' : 'Petitioner / Complainant')}   ...   ${
        isKn ? 'ಅರ್ಜಿದಾರರು' : 'FILING PARTY'
      }`,
      A4_WIDTH_PX / 2,
      504
    );
    ctx.font = '700 20px Georgia, serif';
    ctx.fillText('VERSUS', A4_WIDTH_PX / 2, 546);
    ctx.font = '600 23px "Noto Sans Kannada", "Nirmala UI", sans-serif';
    ctx.fillText(
      `${meta.oppositeParty.trim() || (isKn ? 'ಎದುರುದಾರರು / ಪ್ರತಿವಾದಿ' : 'Respondent / Opposite Party')}   ...   ${
        isKn ? 'ಎದುರುದಾರರು' : 'OPPOSITE PARTY'
      }`,
      A4_WIDTH_PX / 2,
      588
    );

    ctx.textAlign = 'left';
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(marginX, 690, contentW, 330);

    const rows: [string, string][] = [
      [isKn ? 'ಕಡತದ ಹೆಸರು (e-Filing <=45 chars)' : 'e-Filing Safe Filename', plan.safeFileName],
      [isKn ? 'ಒಟ್ಟು ಎಕ್ಸಿಬಿಟ್‌ಗಳು' : 'Total Exhibits Indexed', `${plan.entries.length}`],
      [isKn ? 'ಒಟ್ಟು ಪುಟಗಳು (Index ಸಹಿತ)' : 'Total Paginated Pages', `${plan.totalPages}`],
      [
        isKn ? 'BSA Sec. 63(4)(c) ಹ್ಯಾಶ್ ನೋಂದಣಿ' : 'BSA Sec. 63(4)(c) Hash Register',
        plan.bsaCertPageStart
          ? `${isKn ? 'ಸೇರಿಸಲಾಗಿದೆ — ಪುಟ' : 'Included — Page'} ${plan.bsaCertPageStart}`
          : isKn
            ? 'ಸೇರಿಸಿಲ್ಲ'
            : 'Not included'
      ],
      [isKn ? 'ಸ್ಥಳ & ಸಿದ್ಧಪಡಿಸಿದ ಸಮಯ' : 'Place & Timestamp', `${meta.place.trim() || 'Bengaluru, Karnataka'} • ${dateStr} ${timeIst}`]
    ];

    let ry = 746;
    for (const [k, v] of rows) {
      ctx.fillStyle = '#475569';
      ctx.font = '700 20px "Noto Sans Kannada", "Nirmala UI", sans-serif';
      ctx.fillText(`${k}:`, marginX + 28, ry);
      ctx.fillStyle = '#0f172a';
      ctx.font = '600 20px Consolas, "Noto Sans Kannada", monospace';
      ctx.fillText(v, marginX + 430, ry);
      ry += 58;
    }

    ctx.fillStyle = '#fffbeb';
    ctx.fillRect(marginX, 1100, contentW, 180);
    ctx.strokeStyle = '#b45309';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(marginX, 1100, contentW, 180);

    ctx.fillStyle = '#78350f';
    ctx.font = '700 21px "Noto Sans Kannada", "Nirmala UI", sans-serif';
    ctx.fillText(
      isKn ? 'e-Filing & ಮೂಲ ದಾಖಲೆಗಳ ಸಂರಕ್ಷಣಾ ಸೂಚನೆ:' : 'e-FILING & ORIGINAL PRESERVATION NOTICE:',
      marginX + 24,
      1144
    );
    ctx.font = '500 19px "Noto Sans Kannada", "Nirmala UI", sans-serif';
    drawWrappedCanvasText(
      ctx,
      isKn
        ? 'ಈ ಕಡತದಲ್ಲಿರುವ ಎಲ್ಲಾ ಸ್ಕ್ಯಾನ್ ಮತ್ತು ಡಿಜಿಟಲ್ ಸಾಕ್ಷ್ಯಗಳ ಮೂಲ ಪ್ರತಿಗಳನ್ನು ನ್ಯಾಯಾಲಯದ ಪರಿಶೀಲನೆಗಾಗಿ ಸುರಕ್ಷಿತವಾಗಿ ಸಂರಕ್ಷಿಸಬೇಕು. ಪ್ರತಿ ಪುಟದ ಸಂಖ್ಯೆ Master Index ಗೆ ನಿಖರವಾಗಿ ಹೊಂದುತ್ತದೆ.'
        : 'All original physical/electronic records compiled herein must be preserved for production before the Bench. Running page numbers match the Master Index.',
      marginX + 24,
      1182,
      contentW - 48,
      30,
      3
    );

    ctx.fillStyle = '#0f172a';
    ctx.font = '600 21px "Noto Sans Kannada", "Nirmala UI", sans-serif';
    ctx.fillText(
      isKn ? 'ಸಲ್ಲಿಕೆದಾರರು / ವಕೀಲರ ಸಹಿ: ____________________________' : 'Signature of Party / Advocate: ____________________________',
      marginX,
      1460
    );

    pages.push(canvasToJpegPayload(canvas));
  }

  // 2. MASTER INDEX PAGES
  for (let p = 0; p < plan.indexPageCount; p++) {
    const pageNum = plan.indexPageStart + p;
    const { canvas, ctx } = createA4Canvas();
    drawPageChrome(
      ctx,
      isKn ? 'ಮಾಸ್ಟರ್ ಇಂಡೆಕ್ಸ್ (MASTER INDEX)' : 'MASTER INDEX OF EXHIBITS',
      `INDEX ${p + 1}/${plan.indexPageCount}`,
      pageNum,
      plan.totalPages,
      footerBrand
    );

    let y = 174;
    ctx.fillStyle = '#0f172a';
    ctx.font = '700 25px "Noto Sans Kannada", "Nirmala UI", sans-serif';
    ctx.fillText(
      isKn ? 'ಸಾಕ್ಷ್ಯ ದಾಖಲೆಗಳ ಕ್ರಮಾನುಗತ ಪಟ್ಟಿ (INDEX)' : 'CHRONOLOGICAL INDEX OF EXHIBITS',
      marginX,
      y
    );
    y += 34;

    ctx.fillStyle = '#0f172a';
    ctx.fillRect(marginX, y, contentW, 46);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 18px "Noto Sans Kannada", "Nirmala UI", sans-serif';
    ctx.fillText(isKn ? 'ಕೋಡ್' : 'CODE', marginX + 14, y + 30);
    ctx.fillText(isKn ? 'ಸಾಕ್ಷ್ಯದ ವಿವರ & SHA-256 ಹ್ಯಾಶ್' : 'DESCRIPTION & SHA-256 FINGERPRINT', marginX + 120, y + 30);
    ctx.fillText(isKn ? 'ದಿನಾಂಕ' : 'DATE', marginX + 760, y + 30);
    ctx.fillText(isKn ? 'ಪುಟ' : 'PAGES', marginX + 930, y + 30);
    y += 46;

    const slice = plan.entries.slice(p * INDEX_ROWS_PER_PAGE, (p + 1) * INDEX_ROWS_PER_PAGE);
    slice.forEach((entry, rowIdx) => {
      const rowH = 98;
      ctx.fillStyle = rowIdx % 2 === 0 ? '#f8fafc' : '#ffffff';
      ctx.fillRect(marginX, y, contentW, rowH);
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.strokeRect(marginX, y, contentW, rowH);

      ctx.fillStyle = '#0f172a';
      ctx.font = '700 19px Consolas, monospace';
      ctx.fillText(entry.exhibitCode, marginX + 14, y + 36);

      ctx.font = '700 19px "Noto Sans Kannada", "Nirmala UI", sans-serif';
      ctx.fillText(entry.title.slice(0, 44), marginX + 120, y + 34);

      ctx.fillStyle = '#475569';
      ctx.font = '500 15px Consolas, monospace';
      ctx.fillText(`File: ${entry.fileName.slice(0, 38)}`, marginX + 120, y + 60);
      ctx.fillStyle = '#047857';
      ctx.fillText(`SHA-256: ${entry.sha256.slice(0, 36)}...`, marginX + 120, y + 84);

      ctx.fillStyle = '#1e293b';
      ctx.font = '600 17px Consolas, monospace';
      ctx.fillText(entry.dateStr.slice(0, 12), marginX + 760, y + 40);

      const span =
        entry.startPage === entry.endPage
          ? `${entry.startPage}`
          : `${entry.startPage}-${entry.endPage}`;
      ctx.fillStyle = '#0f172a';
      ctx.font = '700 20px Georgia, serif';
      ctx.fillText(span, marginX + 935, y + 40);

      y += rowH;
    });

    if (p === plan.indexPageCount - 1 && plan.bsaCertPageStart !== null) {
      const rowH = 64;
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(marginX, y, contentW, rowH);
      ctx.strokeStyle = '#d97706';
      ctx.strokeRect(marginX, y, contentW, rowH);

      ctx.fillStyle = '#78350f';
      ctx.font = '700 18px Consolas, monospace';
      ctx.fillText('BSA-63', marginX + 14, y + 38);
      ctx.font = '700 18px "Noto Sans Kannada", "Nirmala UI", sans-serif';
      ctx.fillText(
        isKn ? 'BSA Sec. 63(4)(c) ಹ್ಯಾಶ್ ನೋಂದಣಿ & ಪ್ರಮಾಣಪತ್ರ ಕರಡು' : 'BSA Sec. 63(4)(c) Hash Register & Schedule Certificate',
        marginX + 120,
        y + 38
      );
      ctx.fillText(dateStr, marginX + 760, y + 38);
      ctx.fillText(`${plan.bsaCertPageStart}`, marginX + 935, y + 38);
    }

    pages.push(canvasToJpegPayload(canvas));
  }

  // 3. EXHIBIT PAGES (Images, Text/Chat Logs, or PDF Annexure Reference Sheets)
  for (let i = 0; i < exhibits.length; i++) {
    const ex = exhibits[i];
    const idxEntry = plan.entries[i];

    if (ex.kind === 'image' && ex.imageDataUrl) {
      const { canvas, ctx } = createA4Canvas();
      drawPageChrome(
        ctx,
        `${ex.exhibitCode} — ${ex.title.trim() || ex.fileName}`,
        `DATE: ${ex.dateStr || dateStr}`,
        idxEntry.startPage,
        plan.totalPages,
        `SHA-256: ${ex.sha256}`
      );

      ctx.fillStyle = '#f1f5f9';
      ctx.fillRect(marginX, 138, contentW, 82);
      ctx.strokeStyle = '#94a3b8';
      ctx.strokeRect(marginX, 138, contentW, 82);

      ctx.fillStyle = '#0f172a';
      ctx.font = '700 20px "Noto Sans Kannada", "Nirmala UI", sans-serif';
      ctx.fillText(`[${ex.exhibitCode}] ${ex.title.trim() || ex.fileName}`.slice(0, 66), marginX + 18, 170);
      ctx.fillStyle = '#334155';
      ctx.font = '500 16px Consolas, "Noto Sans Kannada", monospace';
      ctx.fillText(
        `File: ${ex.fileName.slice(0, 38)}  |  ${ex.sizeBytes.toLocaleString('en-IN')} bytes${
          ex.notes ? `  |  ${ex.notes.slice(0, 34)}` : ''
        }`,
        marginX + 18,
        202
      );

      try {
        const img = await loadHtmlImage(ex.imageDataUrl);
        const boxX = marginX;
        const boxY = 242;
        const boxW = contentW;
        const boxH = A4_HEIGHT_PX - 374;
        const scale = Math.min(boxW / img.width, boxH / img.height, 1.5);
        const drawW = img.width * scale;
        const drawH = img.height * scale;
        const drawX = boxX + (boxW - drawW) / 2;
        const drawY = boxY + (boxH - drawH) / 2;

        ctx.strokeStyle = '#cbd5e1';
        ctx.strokeRect(boxX, boxY, boxW, boxH);
        ctx.drawImage(img, drawX, drawY, drawW, drawH);
      } catch {
        ctx.fillStyle = '#b91c1c';
        ctx.font = '700 22px sans-serif';
        ctx.fillText('Image preview could not be decoded — attach original file.', marginX + 20, 360);
      }

      pages.push(canvasToJpegPayload(canvas));
      continue;
    }

    if (ex.kind === 'text') {
      const wrapped = wrapBinderLines(ex.textContent || ex.notes || '', TEXT_MAX_CHARS_PER_LINE);
      const totalChunkPages = Math.max(1, Math.ceil(wrapped.length / TEXT_LINES_PER_PAGE));

      for (let tp = 0; tp < totalChunkPages; tp++) {
        const currentPageNum = idxEntry.startPage + tp;
        const { canvas, ctx } = createA4Canvas();
        drawPageChrome(
          ctx,
          `${ex.exhibitCode} — ${ex.title.trim() || ex.fileName}`,
          `PART ${tp + 1}/${totalChunkPages}`,
          currentPageNum,
          plan.totalPages,
          `SHA-256: ${ex.sha256}`
        );

        let y = 172;
        if (tp === 0) {
          ctx.fillStyle = '#f8fafc';
          ctx.fillRect(marginX, 136, contentW, 66);
          ctx.strokeStyle = '#94a3b8';
          ctx.strokeRect(marginX, 136, contentW, 66);
          ctx.fillStyle = '#0f172a';
          ctx.font = '700 19px "Noto Sans Kannada", "Nirmala UI", sans-serif';
          ctx.fillText(
            `${ex.exhibitCode} (${ex.dateStr || dateStr}) — ${ex.notes || ex.fileName}`.slice(0, 72),
            marginX + 16,
            177
          );
          y = 240;
        }

        ctx.fillStyle = '#0f172a';
        ctx.font = '500 20px "Noto Sans Kannada", Consolas, monospace';
        const lineSlice = wrapped.slice(tp * TEXT_LINES_PER_PAGE, (tp + 1) * TEXT_LINES_PER_PAGE);
        for (const ln of lineSlice) {
          ctx.fillText(ln, marginX + 10, y);
          y += 38;
        }

        pages.push(canvasToJpegPayload(canvas));
      }
      continue;
    }

    // PDF Annexure Reference Divider Page
    {
      const { canvas, ctx } = createA4Canvas();
      drawPageChrome(
        ctx,
        `${ex.exhibitCode} — ${isKn ? 'PDF ಸಾಕ್ಷ್ಯ ವಿಭಜಕ ಪುಟ' : 'PDF ANNEXURE DIVIDER SHEET'}`,
        `DATE: ${ex.dateStr || dateStr}`,
        idxEntry.startPage,
        plan.totalPages,
        `SHA-256: ${ex.sha256}`
      );

      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2;
      ctx.strokeRect(marginX, 340, contentW, 560);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(marginX + 2, 342, contentW - 4, 556);

      ctx.fillStyle = '#0f172a';
      ctx.font = '700 34px Consolas, monospace';
      ctx.fillText(ex.exhibitCode, marginX + 42, 430);

      ctx.font = '700 26px "Noto Sans Kannada", "Nirmala UI", sans-serif';
      drawWrappedCanvasText(ctx, ex.title.trim() || ex.fileName, marginX + 42, 490, contentW - 84, 38, 2);

      ctx.fillStyle = '#334155';
      ctx.font = '600 20px Consolas, monospace';
      ctx.fillText(`Original File : ${ex.fileName.slice(0, 52)}`, marginX + 42, 600);
      ctx.fillText(`File Size     : ${ex.sizeBytes.toLocaleString('en-IN')} bytes`, marginX + 42, 646);
      ctx.fillStyle = '#047857';
      ctx.font = '700 18px Consolas, monospace';
      ctx.fillText(`SHA-256 Hash  : ${ex.sha256}`, marginX + 42, 700);

      ctx.fillStyle = '#475569';
      ctx.font = '500 19px "Noto Sans Kannada", "Nirmala UI", sans-serif';
      drawWrappedCanvasText(
        ctx,
        isKn
          ? 'ಸೂಚನೆ: ಮೂಲ PDF ದಾಖಲೆಯ ಡಿಜಿಟಲ್ ಸಹಿ/ಪಠ್ಯ ಹಾಳಾಗದಂತೆ ಈ ವಿಭಜಕ ಪುಟದ ನಂತರ ಮೂಲ PDF ಅನ್ನು ನೇರವಾಗಿ ಲಗತ್ತಿಸಿ (SHA-256 ಹ್ಯಾಶ್ ಮೇಲೆ ದೃಢೀಕರಿಸಲಾಗಿದೆ).'
          : 'Note: To preserve original digital signatures and searchable text of the source PDF, attach the original PDF file immediately behind this divider sheet.',
        marginX + 42,
        772,
        contentW - 84,
        30,
        3
      );

      pages.push(canvasToJpegPayload(canvas));
    }
  }

  // 4. OPTIONAL BSA SEC. 63(4)(c) HASH REGISTER & CERTIFICATE DRAFT PAGE
  if (plan.bsaCertPageStart !== null) {
    const { canvas, ctx } = createA4Canvas();
    drawPageChrome(
      ctx,
      'BSA SECTION 63(4)(c) — DIGITAL EVIDENCE CERTIFICATE DRAFT',
      `DATE: ${dateStr}`,
      plan.bsaCertPageStart,
      plan.totalPages,
      footerBrand
    );

    let y = 172;
    ctx.fillStyle = '#0f172a';
    ctx.font = '700 23px Georgia, serif';
    ctx.fillText('THE SCHEDULE [See Section 63(4)(c) — Bharatiya Sakshya Adhiniyam, 2023]', marginX, y);
    y += 42;

    ctx.font = '500 19px "Noto Sans Kannada", "Nirmala UI", sans-serif';
    y = drawWrappedCanvasText(
      ctx,
      `PART A (Party / Person in Charge): I, ${meta.filingParty.trim() || '_____________________'}, solemnly affirm that the electronic exhibits listed below were produced from a lawfully controlled device operating properly in ordinary use, and their SHA-256 integrity hashes were computed locally on ${dateStr} at ${timeIst}.`,
      marginX,
      y,
      contentW,
      30,
      5
    );
    y += 22;

    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(marginX, y, contentW, Math.min(680, 56 + plan.entries.length * 56));
    ctx.strokeStyle = '#94a3b8';
    ctx.strokeRect(marginX, y, contentW, Math.min(680, 56 + plan.entries.length * 56));

    let hy = y + 36;
    ctx.fillStyle = '#0f172a';
    ctx.font = '700 17px Consolas, monospace';
    ctx.fillText('SHA-256 INTEGRITY REGISTER (100% BROWSER-LOCAL COMPUTATION):', marginX + 16, hy);
    hy += 34;

    for (const entry of plan.entries.slice(0, 10)) {
      ctx.fillStyle = '#0f172a';
      ctx.font = '700 15px Consolas, monospace';
      ctx.fillText(`[${entry.exhibitCode}] ${entry.fileName.slice(0, 46)} (Page ${entry.startPage})`, marginX + 16, hy);
      hy += 22;
      ctx.fillStyle = '#047857';
      ctx.font = '500 14px Consolas, monospace';
      ctx.fillText(`SHA-256: ${entry.sha256}`, marginX + 16, hy);
      hy += 32;
    }

    const sigY = Math.max(hy + 50, 1220);
    ctx.fillStyle = '#0f172a';
    ctx.font = '700 19px Georgia, serif';
    ctx.fillText('PART A Signature (Party / Deponent): ___________________________', marginX, sigY);
    ctx.fillText(`Place: ${meta.place.trim() || 'Bengaluru, Karnataka'}     Date: ${dateStr}`, marginX, sigY + 42);

    ctx.strokeStyle = '#cbd5e1';
    ctx.beginPath();
    ctx.moveTo(marginX, sigY + 76);
    ctx.lineTo(A4_WIDTH_PX - marginX, sigY + 76);
    ctx.stroke();

    ctx.fillText('PART B (Qualified Expert Verification per BSA Sec. 63(4)(c)):', marginX, sigY + 118);
    ctx.font = '500 18px Georgia, serif';
    ctx.fillText('Expert Name, Qualification & Signature: ___________________________', marginX, sigY + 164);

    pages.push(canvasToJpegPayload(canvas));
  }

  const pdfBytes = assembleJpegPagesToPdf(pages);
  const blob = new Blob([pdfBytes.buffer], { type: 'application/pdf' });
  return { blob, fileName: plan.safeFileName, plan };
}

export async function downloadCourtBinderPdf(
  meta: CourtBinderMeta,
  exhibits: readonly BinderExhibitInput[],
  lang: Lang
): Promise<{ fileName: string; totalPages: number }> {
  const { blob, fileName, plan } = await renderCourtBinderPdfBlob(meta, exhibits, lang);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  return { fileName, totalPages: plan.totalPages };
}