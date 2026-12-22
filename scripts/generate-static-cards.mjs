import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DATA_FILE = path.join(ROOT, 'src', 'data', 'studyPracticeData.ts');
const OUT_DIR = path.join(ROOT, 'public', 'cards');

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function wrapLines(text, maxChars, maxLines) {
  const words = String(text).trim().split(/\s+/).filter(Boolean);
  const lines = [];
  let current = '';
  for (const w of words) {
    const candidate = current ? `${current} ${w}` : w;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = w;
      if (lines.length >= maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) lines.push(current);
  return lines;
}

function extractField(block, field) {
  const reSingle = new RegExp(`${field}\\s*:\\s*'((?:\\\\'|[^'])*)'`);
  const m1 = block.match(reSingle);
  if (m1) return m1[1].replace(/\\'/g, "'");
  const reDouble = new RegExp(`${field}\\s*:\\s*"((?:\\\\"|[^"])*)"`);
  const m2 = block.match(reDouble);
  if (m2) return m2[1].replace(/\\"/g, '"');
  return '';
}

function parseFacts(src) {
  const marker = src.indexOf('export const DAILY_LEGAL_FACTS');
  if (marker < 0) throw new Error('DAILY_LEGAL_FACTS not found in studyPracticeData.ts');
  const eqIdx = src.indexOf('=', marker);
  const arrStart = src.indexOf('[', eqIdx);
  if (arrStart < 0) throw new Error('DAILY_LEGAL_FACTS array start not found');

  const blocks = [];
  let inQuote = null;
  let escaped = false;
  let bracketDepth = 0;
  let braceDepth = 0;
  let objStart = -1;

  for (let i = arrStart; i < src.length; i++) {
    const ch = src[i];
    if (inQuote) {
      if (escaped) {
        escaped = false;
      } else if (ch === '\\') {
        escaped = true;
      } else if (ch === inQuote) {
        inQuote = null;
      }
      continue;
    }
    if (ch === "'" || ch === '"' || ch === '`') {
      inQuote = ch;
      continue;
    }
    if (ch === '[') bracketDepth++;
    else if (ch === ']') {
      bracketDepth--;
      if (bracketDepth === 0) break;
    } else if (ch === '{') {
      if (braceDepth === 0) objStart = i;
      braceDepth++;
    } else if (ch === '}') {
      braceDepth--;
      if (braceDepth === 0 && objStart >= 0) {
        blocks.push(src.slice(objStart, i + 1));
        objStart = -1;
      }
    }
  }

  return blocks
    .map((b) => {
      const dayMatch = b.match(/day\s*:\s*(\d+)/);
      return {
        day: dayMatch ? Number(dayMatch[1]) : 0,
        titleKn: extractField(b, 'titleKn'),
        titleEn: extractField(b, 'titleEn'),
        factKn: extractField(b, 'factKn'),
        factEn: extractField(b, 'factEn'),
        lawRef: extractField(b, 'lawRef')
      };
    })
    .filter((f) => f.day > 0);
}

function buildStaticSvg(fact, total) {
  const titleLines = wrapLines(fact.titleKn, 28, 3);
  const factLines = wrapLines(fact.factKn, 42, 6);
  const enLines = wrapLines(fact.titleEn, 52, 2);

  const titleY0 = 335;
  const titleTspans = titleLines
    .map((ln, i) => `<tspan x="92" dy="${i === 0 ? 0 : 62}">${escapeXml(ln)}</tspan>`)
    .join('');

  const dividerY = titleY0 + titleLines.length * 62 + 24;
  const factY0 = dividerY + 64;
  const factTspans = factLines
    .map((ln, i) => `<tspan x="92" dy="${i === 0 ? 0 : 48}">${escapeXml(ln)}</tspan>`)
    .join('');

  const enY0 = Math.min(865, factY0 + factLines.length * 48 + 38);
  const enTspans = enLines
    .map((ln, i) => `<tspan x="92" dy="${i === 0 ? 0 : 32}">${escapeXml(ln)}</tspan>`)
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080" viewBox="0 0 1080 1080">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0b132b"/>
      <stop offset="100%" stop-color="#162447"/>
    </linearGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#f3d27a"/>
      <stop offset="100%" stop-color="#c99b2e"/>
    </linearGradient>
  </defs>
  <rect width="1080" height="1080" fill="url(#bg)"/>
  <rect x="34" y="34" width="1012" height="1012" rx="34" fill="none" stroke="#d4af37" stroke-opacity="0.45" stroke-width="3"/>
  <rect x="48" y="48" width="984" height="984" rx="26" fill="none" stroke="#d4af37" stroke-opacity="0.18" stroke-width="1.5"/>
  <rect x="92" y="96" width="380" height="54" rx="27" fill="#d4af37" fill-opacity="0.16" stroke="#d4af37" stroke-opacity="0.55" stroke-width="1.5"/>
  <text x="122" y="131" fill="#f3d27a" font-family="Noto Sans Kannada, Nirmala UI, sans-serif" font-size="24" font-weight="700">ಇಂದಿನ ಕಾನೂನು • #${fact.day}/${total}</text>
  <text x="988" y="128" text-anchor="end" fill="#f3d27a" font-family="Noto Sans Kannada, Nirmala UI, sans-serif" font-size="30" font-weight="700">ನ್ಯಾಯ ದೇವತೆ</text>
  <text x="988" y="158" text-anchor="end" fill="#cbd5e1" font-family="Georgia, serif" font-size="16" letter-spacing="4">NYAYA DEVATE</text>
  <rect x="92" y="192" width="896" height="58" rx="14" fill="#091024" stroke="#d4af37" stroke-opacity="0.35" stroke-width="1.5"/>
  <text x="116" y="229" fill="#e5c76b" font-family="Consolas, monospace" font-size="22" font-weight="600">${escapeXml(fact.lawRef)}</text>
  <text x="92" y="${titleY0}" fill="#f8f6f0" font-family="Noto Sans Kannada, Nirmala UI, sans-serif" font-size="44" font-weight="700">${titleTspans}</text>
  <rect x="92" y="${dividerY}" width="180" height="5" rx="2.5" fill="url(#gold)"/>
  <text x="92" y="${factY0}" fill="#e2e8f0" font-family="Noto Sans Kannada, Nirmala UI, sans-serif" font-size="30" font-weight="400">${factTspans}</text>
  <text x="92" y="${enY0}" fill="#94a3b8" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="600">${enTspans}</text>
  <line x1="92" y1="932" x2="988" y2="932" stroke="#d4af37" stroke-opacity="0.3" stroke-width="1.5"/>
  <text x="92" y="974" fill="#f3d27a" font-family="Noto Sans Kannada, Nirmala UI, sans-serif" font-size="22" font-weight="700">ಹಕ್ಕುಗಳನ್ನು ತಿಳಿಯಿರಿ • ನ್ಯಾಯ ಪಡೆಯಿರಿ</text>
  <text x="988" y="974" text-anchor="end" fill="#cbd5e1" font-family="Segoe UI, Arial, sans-serif" font-size="20">nyayadevate.in</text>
  <text x="92" y="1012" fill="#94a3b8" font-family="Noto Sans Kannada, Nirmala UI, sans-serif" font-size="17">ಸಾರ್ವಜನಿಕ ಕಾನೂನು ಅರಿವು ಮಾತ್ರ • ಇದು ವಕೀಲರ ಸಲಹೆಗೆ ಪರ್ಯಾಯವಲ್ಲ (BCI Rule 36)</text>
</svg>`;
}

const src = fs.readFileSync(DATA_FILE, 'utf8');
const facts = parseFacts(src);
if (facts.length !== 31) throw new Error(`Expected 31 daily facts, parsed ${facts.length}`);

fs.mkdirSync(OUT_DIR, { recursive: true });
const manifest = [];
for (const f of facts) {
  const filename = `daily-fact-${String(f.day).padStart(2, '0')}.svg`;
  fs.writeFileSync(path.join(OUT_DIR, filename), buildStaticSvg(f, facts.length), 'utf8');
  manifest.push({ day: f.day, file: `/cards/${filename}`, lawRef: f.lawRef });
}
fs.writeFileSync(path.join(OUT_DIR, 'manifest.json'), JSON.stringify(manifest, null, 2), 'utf8');
console.log(`[STATIC CARDS] Generated ${facts.length} SVG cards in public/cards/`);