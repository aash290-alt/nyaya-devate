import type { Lang } from '../i18n/config';
import {
  RIGHTS_CARD_THEMES,
  buildRightsCardShareText,
  sanitizeSharedByLabel,
  type CitizenRightsCard,
  type RightsCardAspect,
  type RightsCardThemeId
} from '../data/rightsCardsData';

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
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

function wrapCanvasLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      line = candidate;
    } else {
      if (line) lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export async function renderRightsCardBlob(
  card: CitizenRightsCard,
  lang: Lang,
  aspect: RightsCardAspect,
  themeId: RightsCardThemeId,
  sharedBy?: string
): Promise<Blob> {
  const isKn = lang === 'kn';
  const isStatus = aspect === 'status';
  const theme = RIGHTS_CARD_THEMES[themeId];
  const width = 1080;
  const height = isStatus ? 1920 : 1080;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');

  // Background gradient
  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, theme.bgStart);
  grad.addColorStop(0.55, theme.bgMid);
  grad.addColorStop(1, theme.bgEnd);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Outer institutional frame
  ctx.strokeStyle = theme.borderHex;
  ctx.globalAlpha = 0.55;
  ctx.lineWidth = 3;
  drawRoundedRect(ctx, 32, 32, width - 64, height - 64, 34);
  ctx.stroke();
  ctx.globalAlpha = 1;

  const padX = 76;
  const contentW = width - padX * 2;
  let y = isStatus ? 128 : 74;

  // Header: Category Pill (left) + Brand (right)
  const badgeText = isKn ? card.badgeKn : card.badgeEn;
  ctx.font = '700 22px "Noto Sans Kannada", "Nirmala UI", sans-serif';
  const pillW = Math.min(contentW - 290, Math.max(250, ctx.measureText(badgeText).width + 48));
  drawRoundedRect(ctx, padX, y, pillW, 50, 25);
  ctx.fillStyle = theme.boxFill;
  ctx.fill();
  ctx.strokeStyle = theme.borderHex;
  ctx.lineWidth = 1.6;
  ctx.stroke();

  ctx.fillStyle = theme.accentHex;
  ctx.textAlign = 'left';
  ctx.fillText(badgeText, padX + 24, y + 33);

  ctx.textAlign = 'right';
  ctx.fillStyle = theme.accentHex;
  ctx.font = '700 30px "Noto Sans Kannada", "Nirmala UI", sans-serif';
  ctx.fillText('ನ್ಯಾಯ ದೇವತೆ', width - padX, y + 28);
  ctx.fillStyle = theme.mutedHex;
  ctx.font = '600 15px Georgia, serif';
  ctx.fillText('NYAYA DEVATE', width - padX, y + 52);
  ctx.textAlign = 'left';

  y += isStatus ? 102 : 76;

  // Poster Title
  ctx.fillStyle = theme.titleHex;
  const titleFontSize = isStatus ? 44 : 34;
  const titleLineHeight = isStatus ? 62 : 46;
  ctx.font = `700 ${titleFontSize}px "Noto Sans Kannada", "Nirmala UI", sans-serif`;
  const titleLines = wrapCanvasLines(ctx, isKn ? card.titleKn : card.titleEn, contentW);
  for (const tl of titleLines.slice(0, 3)) {
    ctx.fillText(tl, padX, y);
    y += titleLineHeight;
  }

  y += isStatus ? 28 : 14;

  // Law Reference + Optional Helpline Strip
  drawRoundedRect(ctx, padX, y, contentW, 52, 14);
  ctx.fillStyle = theme.boxFill;
  ctx.fill();
  ctx.strokeStyle = theme.borderHex;
  ctx.globalAlpha = 0.45;
  ctx.lineWidth = 1.4;
  ctx.stroke();
  ctx.globalAlpha = 1;

  ctx.fillStyle = theme.accentHex;
  ctx.font = '600 20px Consolas, "Noto Sans Kannada", monospace';
  const refLine = card.helpline
    ? `${card.lawRef}  •  SOS: ${card.helpline}`
    : card.lawRef;
  ctx.fillText(refLine, padX + 22, y + 33);

  y += isStatus ? 88 : 68;

  // 4 Numbered Rights Points
  const points = isKn ? card.pointsKn : card.pointsEn;
  const ptFontSize = isStatus ? 29 : 22;
  const ptLineHeight = isStatus ? 44 : 31;
  const cardGap = isStatus ? 24 : 14;
  const innerPadX = 24;
  const innerPadY = isStatus ? 22 : 14;
  const textStartX = padX + innerPadX + 54;
  const textMaxW = contentW - innerPadX * 2 - 58;

  ctx.font = `500 ${ptFontSize}px "Noto Sans Kannada", "Nirmala UI", sans-serif`;

  for (let i = 0; i < points.length; i++) {
    const wrapped = wrapCanvasLines(ctx, points[i], textMaxW).slice(0, 3);
    const boxH = Math.max(isStatus ? 120 : 88, wrapped.length * ptLineHeight + innerPadY * 2);

    drawRoundedRect(ctx, padX, y, contentW, boxH, 18);
    ctx.fillStyle = theme.boxFill;
    ctx.fill();
    ctx.strokeStyle = theme.borderHex;
    ctx.globalAlpha = 0.35;
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Number badge
    drawRoundedRect(ctx, padX + innerPadX, y + innerPadY, 40, 40, 10);
    ctx.fillStyle = theme.accentHex;
    ctx.fill();
    ctx.fillStyle = theme.id === 'daylight-ivory' ? '#ffffff' : '#081022';
    ctx.font = '700 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`0${i + 1}`, padX + innerPadX + 20, y + innerPadY + 27);
    ctx.textAlign = 'left';

    // Point text
    ctx.fillStyle = theme.bodyHex;
    ctx.font = `500 ${ptFontSize}px "Noto Sans Kannada", "Nirmala UI", sans-serif`;
    let py = y + innerPadY + ptFontSize;
    for (const ln of wrapped) {
      ctx.fillText(ln, textStartX, py);
      py += ptLineHeight;
    }

    y += boxH + cardGap;
  }

  // Footer Bar
  const footerY = height - (isStatus ? 168 : 112);
  ctx.strokeStyle = theme.borderHex;
  ctx.globalAlpha = 0.35;
  ctx.beginPath();
  ctx.moveTo(padX, footerY - 18);
  ctx.lineTo(width - padX, footerY - 18);
  ctx.stroke();
  ctx.globalAlpha = 1;

  const cleanSharedBy = sharedBy ? sanitizeSharedByLabel(sharedBy) : '';
  if (cleanSharedBy) {
    ctx.fillStyle = theme.accentHex;
    ctx.font = '700 20px "Noto Sans Kannada", "Nirmala UI", sans-serif';
    ctx.fillText(
      isKn ? `ಹಂಚಿಕೊಂಡವರು: ${cleanSharedBy}` : `Shared by: ${cleanSharedBy}`,
      padX,
      footerY + 8
    );
  }

  ctx.fillStyle = theme.mutedHex;
  ctx.font = '500 18px "Noto Sans Kannada", "Nirmala UI", sans-serif';
  ctx.fillText(
    isKn
      ? 'ಸಾರ್ವಜನಿಕ ಕಾನೂನು ಅರಿವು ಮಾತ್ರ • ವೈಯಕ್ತಿಕ ಕಾನೂನು ಸಲಹೆಯಲ್ಲ (BCI Rule 36)'
      : 'Public legal awareness only • Not legal advice (BCI Rule 36)',
    padX,
    footerY + (cleanSharedBy ? 38 : 16)
  );

  ctx.textAlign = 'right';
  ctx.fillStyle = theme.accentHex;
  ctx.font = '700 22px Georgia, serif';
  ctx.fillText('nyayadevate.in', width - padX, footerY + (cleanSharedBy ? 38 : 16));
  ctx.textAlign = 'left';

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error('PNG export failed'));
    }, 'image/png');
  });
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export async function downloadRightsCardPng(
  card: CitizenRightsCard,
  lang: Lang,
  aspect: RightsCardAspect,
  themeId: RightsCardThemeId,
  sharedBy?: string
): Promise<string> {
  const blob = await renderRightsCardBlob(card, lang, aspect, themeId, sharedBy);
  const filename = `nyaya-devate-${card.id}-${lang}-${aspect}.png`;
  triggerDownload(blob, filename);
  return filename;
}

export async function shareRightsCardPng(
  card: CitizenRightsCard,
  lang: Lang,
  aspect: RightsCardAspect,
  themeId: RightsCardThemeId,
  sharedBy?: string
): Promise<'shared' | 'downloaded'> {
  const blob = await renderRightsCardBlob(card, lang, aspect, themeId, sharedBy);
  const filename = `nyaya-devate-${card.id}-${lang}-${aspect}.png`;
  const file = new File([blob], filename, { type: 'image/png' });
  const text = buildRightsCardShareText(card, lang, sharedBy);

  if (
    typeof navigator !== 'undefined' &&
    typeof navigator.share === 'function' &&
    typeof navigator.canShare === 'function' &&
    navigator.canShare({ files: [file] })
  ) {
    await navigator.share({
      title: lang === 'kn' ? card.titleKn : card.titleEn,
      text,
      files: [file]
    });
    return 'shared';
  }

  triggerDownload(blob, filename);
  return 'downloaded';
}