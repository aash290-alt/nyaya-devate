// Browser-local Smart Bilingual (Kannada + English) Spoken Query Analyzer & Relevance Ranker

const STOP_WORDS = new Set([
  // Kannada conversational fillers
  'ನನಗೆ', 'ನನ್ನ', 'ನಮ್ಮ', 'ಅಥವಾ', 'ಮತ್ತು', 'ಹಾಗೂ', 'ಬಗ್ಗೆ', 'ಕುರಿತು',
  'ಅಂದರೆ', 'ಅಂದ್ರೆ', 'ಏನು', 'ಹೇಗೆ', 'ಎಲ್ಲಿ', 'ಯಾವ', 'ಯಾರು', 'ಇದೆ', 'ಇವೆ',
  'ಆಗಿದೆ', 'ಆಯಿತು', 'ಮಾಡುವುದು', 'ಮಾಡಬೇಕು', 'ಬೇಕು', 'ಕೊಡಿ', 'ಹೇಳಿ', 'ತಿಳಿಸಿ',
  'ಒಂದು', 'ಇದು', 'ಅದು', 'ಬರಿ', 'ಮಾತ್ರ', 'ಅಂತ', 'ಎಂದು', 'ಬಾರ್', 'ಸ್ಲ್ಯಾಶ್',
  'ಸಮಸ್ಯೆ', 'ವಿಷಯ', 'ಮಾಹಿತಿ', 'ಯಾವುದು',
  // English conversational fillers
  'a', 'an', 'the', 'is', 'are', 'am', 'was', 'were', 'be', 'to', 'of', 'in',
  'on', 'at', 'for', 'from', 'by', 'with', 'about', 'or', 'and', 'my', 'me',
  'i', 'we', 'you', 'what', 'how', 'where', 'when', 'who', 'which', 'does',
  'do', 'can', 'please', 'tell', 'explain', 'meaning', 'means', 'issue', 'problem'
]);

const KANNADA_CASE_SUFFIXES = [
  'ಗಳನ್ನು', 'ಗಳಲ್ಲಿ', 'ಗಳಿಂದ', 'ಗಳಿಗೆ', 'ಗಳ',
  'ವನ್ನು', 'ದಲ್ಲಿ', 'ಯಲ್ಲಿ', 'ನಿಂದ', 'ರಿಂದ', 'ಯಿಂದ',
  'ನಿಗೆ', 'ರಿಗೆ', 'ಯನ್ನು', 'ನ್ನು', 'ಯರು', 'ರು', 'ಗೆ', 'ಯ', 'ದ'
];

// Spoken Kannada transliteration & everyday legal synonym groups
const SYNONYM_GROUPS: readonly (readonly string[])[] = [
  ['ಪೊಲೀಸ್', 'ಪೋಲಿಸ್', 'ಪೊಲೀಸ', 'ಪೋಲೀಸ್', 'police', 'sho', 'ಠಾಣೆ', 'ತಾಣೆ', 'station'],
  ['ನಕಲಿ', 'fake', 'ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್', 'digital', 'arrest', 'scam', 'ಬೆದರಿಕೆ'],
  ['ವಂಚನೆ', 'ಮೋಸ', 'fraud', 'scam', 'cheating', 'ಸೈಬರ್', 'cyber', 'ಯುಪಿಐ', 'upi', '1930'],
  ['ಡೆಪಾಸಿಟ್', 'ಡಿಪಾಸಿಟ್', 'ಡಿಪೋಸಿಟ್', 'ಡೆಪೋಸಿಟ್', 'deposit', 'ಅಡ್ವಾನ್ಸ್', 'advance', 'ಮುಂಗಡ'],
  ['ಬಾಡಿಗೆ', 'ಬಾಡಿಗೆದಾರ', 'rent', 'rental', 'tenant', 'landlord', 'ಮಾಲೀಕ', 'ಮನೆಬಾಡಿಗೆ'],
  ['ಪೌತಿ', 'ಪೌತಿಖಾತಾ', 'ಖಾತಾ', 'ಖಾತೆ', 'khata', 'khatha', 'pauthi', 'pauti', 'mutation', 'ಮ್ಯುಟೇಷನ್', 'ವಾರಸುದಾರ', 'ಉತ್ತರಾಧಿಕಾರ'],
  ['ಆಸ್ತಿ', 'ಜಮೀನು', 'ಭೂಮಿ', 'ಸೈಟ್', 'property', 'land', 'rtc', 'ಪಹಣಿ', 'ec', 'ಕಾವೇರಿ', 'kaveri'],
  ['ಚೆಕ್', 'ಚೆಕ್ಕು', 'cheque', 'check', 'ಬೌನ್ಸ್', 'ಬೌನ್ಸು', 'bounce', '138', 'ಅಮಾನ್ಯ'],
  ['ಸಾಲ', 'ಹಣ', 'ವಸೂಲಾತಿ', 'ವಸೂಲಿ', 'loan', 'debt', 'money', 'recovery', 'unpaid', 'ಬಾಕಿ'],
  ['ಎಫ್ಐಆರ್', 'fir', 'ದೂರು', 'complaint', 'ನಿರಾಕರಣೆ', 'refusal', '173'],
  ['ಗ್ರಾಹಕ', 'ಕನ್ಸ್ಯೂಮರ್', 'consumer', 'ರಿಫಂಡ್', 'ರೀಫಂಡ್', 'refund', 'ದೋಷ', 'ejagriti'],
  ['ಆರ್ಟಿಐ', 'rti', 'ಮಾಹಿತಿಹಕ್ಕು', 'ಸರ್ಕಾರಿ', 'ವಿಳಂಬ', 'delay', 'pio'],
  ['ಹಿರಿಯ', 'ವೃದ್ಧ', 'ಪೋಷಕರು', 'ತಂದೆ', 'ತಾಯಿ', 'senior', 'elder', 'maintenance', 'ಜೀವನಾಂಶ', '14567'],
  ['ಉಯಿಲು', 'ವಿಲ್', 'will', 'spa', 'ಪವರ್', 'poa', 'ಗ್ರ್ಯಾಚುಟಿ', 'gratuity', 'ಸಂಬಳ', 'ವೇತನ', 'salary', 'pf'],
  ['ಜಾಮೀನು', 'ಬೇಲ್', 'bail', 'ನಿರೀಕ್ಷಣಾ', 'anticipatory'],
  ['ಬಂಧನ', 'ಅರೆಸ್ಟ್', 'arrest', 'ಕಸ್ಟಡಿ', 'custody'],
  ['ಸಮನ್ಸ್', 'ಸಮ್ಮನ್ಸ್', 'summons', 'ನೋಟಿಸ್', 'notice', 'ವಾರಂಟ್', 'warrant'],
  ['ಮಹಿಳೆ', 'ಮಹಿಳಾ', 'ಹೆಂಗಸು', 'women', 'woman', 'ಕೌಟುಂಬಿಕ', 'ದೌರ್ಜನ್ಯ', '181'],
  ['ವಿಚ್ಛೇದನ', 'ಡೈವೋರ್ಸ್', 'divorce', 'ವಿವಾಹ', 'ಮದುವೆ', 'marriage'],
  ['ಸಾಕ್ಷ್ಯ', 'ಪುರಾವೆ', 'evidence', 'whatsapp', 'ವಾಟ್ಸಾಪ್', 'bsa', '63'],
  ['ಕಾಲಮಿತಿ', 'ಅವಧಿ', 'limitation', 'ಗಡುವು', 'deadline']
];

export function normalizeSearchText(input: string): string {
  return input
    .toLowerCase()
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/[\/\\|_,.;:!?()[\]{}"'“”‘’–—-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function extractQueryTokens(rawQuery: string): string[] {
  const normalized = normalizeSearchText(rawQuery);
  if (!normalized) return [];

  // Pad with spaces so Unicode-safe acronym joining works identically for Kannada & English
  const compactAcronyms = ` ${normalized} `
    .replace(/\s+ಎಫ್\s+ಐ\s+ಆರ್(?=\s)/g, ' ಎಫ್ಐಆರ್ ')
    .replace(/\s+ಆರ್\s+ಟಿ\s+ಐ(?=\s)/g, ' ಆರ್ಟಿಐ ')
    .replace(/\s+ಯು\s+ಪಿ\s+ಐ(?=\s)/g, ' ಯುಪಿಐ ')
    .replace(/\s+f\s+i\s+r(?=\s)/g, ' fir ')
    .replace(/\s+r\s+t\s+i(?=\s)/g, ' rti ')
    .replace(/\s+u\s+p\s+i(?=\s)/g, ' upi ')
    .trim();

  const rawTokens = compactAcronyms.split(/\s+/).filter(Boolean);
  const meaningful = rawTokens.filter((tok) => !STOP_WORDS.has(tok) && tok.length >= 2);
  const selected = meaningful.length > 0 ? meaningful : rawTokens;

  return Array.from(new Set(selected));
}

export function getTokenVariants(token: string): { direct: string[]; synonyms: string[] } {
  const direct = new Set<string>([token]);

  // Add Kannada stem by removing common case suffixes when stem remains meaningful (>= 3 chars)
  for (const suffix of KANNADA_CASE_SUFFIXES) {
    if (token.endsWith(suffix) && token.length - suffix.length >= 3) {
      direct.add(token.slice(0, token.length - suffix.length));
    }
  }

  // Strip basic English plural 's' for >= 4 char words
  if (/^[a-z]{4,}s$/.test(token) && !token.endsWith('ss')) {
    direct.add(token.slice(0, -1));
  }

  const synonyms = new Set<string>();
  const directList = Array.from(direct);

  for (const group of SYNONYM_GROUPS) {
    const hitsGroup = group.some((entry) =>
      directList.some((d) => entry === d || (d.length >= 3 && entry.includes(d)) || (entry.length >= 3 && d.includes(entry)))
    );
    if (hitsGroup) {
      for (const entry of group) {
        if (!direct.has(entry)) synonyms.add(entry);
      }
    }
  }

  return {
    direct: directList,
    synonyms: Array.from(synonyms)
  };
}

export interface SmartMatchResult {
  score: number;
  matchedTokens: number;
  totalTokens: number;
}

export function scoreSmartMatch(
  rawQuery: string,
  primaryText: string,
  secondaryText: string
): SmartMatchResult {
  const normQuery = normalizeSearchText(rawQuery);
  const tokens = extractQueryTokens(rawQuery);
  if (!normQuery || tokens.length === 0) {
    return { score: 1, matchedTokens: 0, totalTokens: 0 };
  }

  const normPrimary = normalizeSearchText(primaryText);
  const normSecondary = normalizeSearchText(secondaryText);
  const normAll = `${normPrimary} ${normSecondary}`;

  let score = 0;
  let matchedTokens = 0;

  // Full normalized phrase boost
  if (normPrimary.includes(normQuery)) {
    score += 120;
  } else if (normSecondary.includes(normQuery)) {
    score += 75;
  }

  for (const tok of tokens) {
    const { direct, synonyms } = getTokenVariants(tok);
    let tokenBest = 0;

    for (const d of direct) {
      if (normPrimary.includes(d)) {
        tokenBest = Math.max(tokenBest, d === tok ? 34 : 26);
      } else if (normSecondary.includes(d)) {
        tokenBest = Math.max(tokenBest, d === tok ? 20 : 15);
      }
    }

    if (tokenBest === 0) {
      for (const syn of synonyms) {
        if (normPrimary.includes(syn)) {
          tokenBest = Math.max(tokenBest, 22);
        } else if (normAll.includes(syn)) {
          tokenBest = Math.max(tokenBest, 12);
        }
      }
    }

    if (tokenBest > 0) {
      matchedTokens++;
      score += tokenBest;
    }
  }

  if (matchedTokens === 0) {
    return { score: 0, matchedTokens: 0, totalTokens: tokens.length };
  }

  // Coverage bonus so items matching ALL spoken words always outrank partial hits
  const coverageRatio = matchedTokens / tokens.length;
  score += Math.round(coverageRatio * 45);
  if (matchedTokens === tokens.length) {
    score += 30;
  }

  return { score, matchedTokens, totalTokens: tokens.length };
}

export function rankSmartMatches<T>(
  items: readonly T[],
  rawQuery: string,
  extractFields: (item: T) => { primary: string; secondary: string }
): T[] {
  const tokens = extractQueryTokens(rawQuery);
  if (tokens.length === 0) return [...items];

  const scored = items
    .map((item, idx) => {
      const { primary, secondary } = extractFields(item);
      const res = scoreSmartMatch(rawQuery, primary, secondary);
      return { item, idx, ...res };
    })
    .filter((entry) => entry.score > 0 && entry.matchedTokens > 0);

  if (scored.length === 0) return [];

  const maxMatched = Math.max(...scored.map((s) => s.matchedTokens));
  const minRequired = tokens.length >= 2 && maxMatched >= 2 ? Math.max(2, maxMatched - 1) : 1;

  return scored
    .filter((s) => s.matchedTokens >= minRequired)
    .sort((a, b) => {
      if (b.matchedTokens !== a.matchedTokens) return b.matchedTokens - a.matchedTokens;
      if (b.score !== a.score) return b.score - a.score;
      return a.idx - b.idx;
    })
    .map((s) => s.item);
}