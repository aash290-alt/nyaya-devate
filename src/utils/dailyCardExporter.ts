import type { Lang } from '../i18n/config';
import type { DailyLegalFact } from '../data/studyPracticeData';

export type CardAspect = 'square' | 'status';

export function getStaticCardPath(day: number): string {
  return `/cards/daily-fact-${String(day).padStart(2, '0')}.svg`;
}

export function wrapCardText(text: string, maxCharsPerLine: number): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxCharsPerLine) current = candidate;
    else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function buildDailyFactShareText(fact: DailyLegalFact, lang: Lang): string {
  if (lang === 'kn') {
    return [
      `⚖️ ಇಂದಿನ ಕಾನೂನು (#${fact.day}/31) — ನ್ಯಾಯ ದೇವತೆ`,
      '',
      `*${fact.titleKn}*`,
      `${fact.factKn}`,
      '',
      `📌 ಕಾನೂನು ಆಧಾರ: ${fact.lawRef}`,
      `ℹ️ ಸಾರ್ವಜನಿಕ ಕಾನೂನು ಅರಿವು ಮಾತ್ರ (ಕಾನೂನು ಸಲಹೆ ಅಲ್ಲ) • nyayadevate.in`
    ].join('\n');
  }
  return [
    `⚖️ Daily Legal Fact (#${fact.day}/31) — NYAYA DEVATE`,
    '',
    `*${fact.titleEn}*`,
    `${fact.factEn}`,
    '',
    `📌 Law Reference: ${fact.lawRef}`,
    `ℹ️ Public legal literacy only (Not legal advice) • nyayadevate.in`
  ].join('\n');
}

function drawRoundedRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapCanvasLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width <= maxWidth) line = test;
    else {
      if (line) lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export async function renderDailyFactCardBlob(
  fact: DailyLegalFact,
  lang: Lang,
  aspect: CardAspect = 'square'
): Promise<Blob> {
  const isKn = lang === 'kn';
  const isStatus = aspect === 'status';
  const width = 1080;
  const height = isStatus ? 1920 : 1080;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');

  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#0b132b');
  bg.addColorStop(0.55, '#111d3a');
  bg.addColorStop(1, '#18284e');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = 'rgba(212, 175, 55, 0.5)';
  ctx.lineWidth = 3;
  drawRoundedRect(ctx, 34, 34, width - 68, height - 68, 34);
  ctx.stroke();

  const padX = 90;
  const contentW = width - padX * 2;
  const topOffset = isStatus ? 180 : 96;

  drawRoundedRect(ctx, padX, topOffset, 410, 56, 28);
  ctx.fillStyle = 'rgba(212, 175, 55, 0.16)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.55)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#f3d27a';
  ctx.font = '700 24px "Noto Sans Kannada", "Nirmala UI", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(isKn ? `ಇಂದಿನ ಕಾನೂನು • #${fact.day}/31` : `DAILY LEGAL FACT • #${fact.day}/31`, padX + 26, topOffset + 37);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#f3d27a';
  ctx.font = '700 32px "Noto Sans Kannada", "Nirmala UI", sans-serif';
  ctx.fillText('ನ್ಯಾಯ ದೇವತೆ', width - padX, topOffset + 32);
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '600 16px Georgia, serif';
  ctx.fillText('NYAYA DEVATE', width - padX, topOffset + 58);
  ctx.textAlign = 'left';

  const refY = topOffset + (isStatus ? 130 : 96);
  drawRoundedRect(ctx, padX, refY, contentW, 60, 14);
  ctx.fillStyle = 'rgba(9, 16, 36, 0.85)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.38)';
  ctx.stroke();

  ctx.fillStyle = '#e5c76b';
  ctx.font = '600 22px Consolas, monospace';
  ctx.fillText(fact.lawRef, padX + 24, refY + 38, contentW - 48);

  let cursorY = refY + (isStatus ? 160 : 126);
  ctx.fillStyle = '#f8f6f0';
  ctx.font = isStatus
    ? '700 50px "Noto Sans Kannada", "Nirmala UI", sans-serif'
    : '700 44px "Noto Sans Kannada", "Nirmala UI", sans-serif';
  for (const ln of wrapCanvasLines(ctx, isKn ? fact.titleKn : fact.titleEn, contentW).slice(0, 4)) {
    ctx.fillText(ln, padX, cursorY);
    cursorY += isStatus ? 72 : 62;
  }

  cursorY += 12;
  ctx.fillStyle = '#d4af37';
  drawRoundedRect(ctx, padX, cursorY, 210, 6, 3);
  ctx.fill();

  cursorY += isStatus ? 86 : 64;
  ctx.fillStyle = '#e2e8f0';
  ctx.font = isStatus
    ? '400 36px "Noto Sans Kannada", "Nirmala UI", sans-serif'
    : '400 30px "Noto Sans Kannada", "Nirmala UI", sans-serif';
  for (const ln of wrapCanvasLines(ctx, isKn ? fact.factKn : fact.factEn, contentW).slice(0, isStatus ? 9 : 6)) {
    ctx.fillText(ln, padX, cursorY);
    cursorY += isStatus ? 58 : 48;
  }

  const footerLineY = height - (isStatus ? 210 : 148);
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.35)';
  ctx.beginPath();
  ctx.moveTo(padX, footerLineY);
  ctx.lineTo(width - padX, footerLineY);
  ctx.stroke();

  ctx.fillStyle = '#f3d27a';
  ctx.font = '700 23px "Noto Sans Kannada", "Nirmala UI", sans-serif';
  ctx.fillText(isKn ? 'ಹಕ್ಕುಗಳನ್ನು ತಿಳಿಯಿರಿ • ನ್ಯಾಯ ಪಡೆಯಿರಿ' : 'Know Your Rights • Seek Justice', padX, footerLineY + 46);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '600 22px "Segoe UI", Arial, sans-serif';
  ctx.fillText('nyayadevate.in', width - padX, footerLineY + 46);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#94a3b8';
  ctx.font = '400 17px "Noto Sans Kannada", "Nirmala UI", sans-serif';
  ctx.fillText(
    isKn
      ? 'ಸಾರ್ವಜನಿಕ ಕಾನೂನು ಅರಿವು ಮಾತ್ರ • ಇದು ವಕೀಲರ ಸಲಹೆಗೆ ಪರ್ಯಾಯವಲ್ಲ (BCI Rule 36)'
      : 'Public legal literacy only • Not legal advice (BCI Rule 36)',
    padX,
    footerLineY + 86
  );

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('PNG encode failed'))), 'image/png');
  });
}

function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export async function downloadDailyFactPng(
  fact: DailyLegalFact,
  lang: Lang,
  aspect: CardAspect = 'square'
): Promise<void> {
  const blob = await renderDailyFactCardBlob(fact, lang, aspect);
  const suffix = aspect === 'status' ? 'status-9x16' : 'post-1x1';
  triggerBlobDownload(blob, `nyaya-devate-fact-${String(fact.day).padStart(2, '0')}-${lang}-${suffix}.png`);
}

export async function shareDailyFactCard(
  fact: DailyLegalFact,
  lang: Lang,
  aspect: CardAspect = 'square'
): Promise<'shared' | 'downloaded'> {
  const blob = await renderDailyFactCardBlob(fact, lang, aspect);
  const suffix = aspect === 'status' ? 'status-9x16' : 'post-1x1';
  const filename = `nyaya-devate-fact-${String(fact.day).padStart(2, '0')}-${lang}-${suffix}.png`;
  const shareText = buildDailyFactShareText(fact, lang);

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      const file = new File([blob], filename, { type: 'image/png' });
      if (typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] })) {
        await navigator.share({ title: lang === 'kn' ? fact.titleKn : fact.titleEn, text: shareText, files: [file] });
        return 'shared';
      }
    } catch {
      // Fallback to direct PNG download
    }
  }
  triggerBlobDownload(blob, filename);
  return 'downloaded';
}