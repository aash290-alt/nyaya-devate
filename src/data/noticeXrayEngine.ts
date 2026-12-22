export type NoticeCategory =
  | 'empty'
  | 'scam-digital-arrest'
  | 'sec-138'
  | 'bank-sarfaesi'
  | 'rera-property'
  | 'court-summons'
  | 'general-legal';

export type ScamVerdict = 'empty' | 'high-scam-risk' | 'verify-caution' | 'likely-genuine';

export interface NoticeSignalFlag {
  id: string;
  severity: 'danger' | 'warning' | 'info';
  kn: string;
  en: string;
}

export interface NoticeXrayResult {
  category: NoticeCategory;
  categoryLabelKn: string;
  categoryLabelEn: string;
  verdict: ScamVerdict;
  scamScore: number;
  cnrNumbers: string[];
  deadlines: string[];
  dates: string[];
  amounts: string[];
  statutes: string[];
  scamFlags: NoticeSignalFlag[];
  nextStepsKn: string[];
  nextStepsEn: string[];
}

const SCAM_RULES: Array<{
  id: string;
  weight: number;
  pattern: RegExp;
  kn: string;
  en: string;
}> = [
  {
    id: 'digital-arrest',
    weight: 45,
    pattern: /(digital\s+arrest|skype\s+interrogation|whatsapp\s+video\s+call|stay\s+on\s+camera|ಡಿಜಿಟಲ್\s*ಅರೆಸ್ಟ್)/i,
    kn: '“ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್” ಅಥವಾ ವೀಡಿಯೊ ಕರೆ ವಿಚಾರಣೆ — ಭಾರತೀಯ ಕಾನೂನಿನಲ್ಲಿ ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ ಎಂಬುದೇ ಇಲ್ಲ (100% ವಂಚನೆ).',
    en: '“Digital Arrest” or video-call interrogation — No such procedure exists in Indian law (100% scam).'
  },
  {
    id: 'agency-parcel-fear',
    weight: 30,
    pattern: /(fedex|dhl|customs\s+seized|trai\s+disconnect|aadhaar\s+misused|money\s+laundering\s+case|cbi\s+arrest|ಆಧಾರ್\s*ದುರ್ಬಳಕೆ)/i,
    kn: 'CBI / ED / TRAI / ಪಾರ್ಸೆಲ್ ಹೆಸರಿನಲ್ಲಿ ಭಯ ಹುಟ್ಟಿಸುವ ವಂಚನೆ ಮಾದರಿ ಪತ್ತೆಯಾಗಿದೆ.',
    en: 'Fear-based impersonation pattern (CBI / ED / TRAI / Customs parcel / Aadhaar misuse) detected.'
  },
  {
    id: 'upi-safe-account',
    weight: 40,
    pattern: /(rbi\s+verification\s+account|safe\s+custody\s+account|transfer\s+.*(upi|rtgs|neft).*clear|pay\s+fine\s+via\s+upi|ತಕ್ಷಣ\s*ಹಣ\s*ವರ್ಗಾಯಿಸಿ)/i,
    kn: '“ಪರಿಶೀಲನೆಗಾಗಿ” UPI / ಸೇಫ್ ಅಕೌಂಟ್‌ಗೆ ಹಣ ವರ್ಗಾಯಿಸಲು ಕೇಳಲಾಗಿದೆ — ಯಾವ ಪೊಲೀಸ್ ಅಥವಾ ಕೋರ್ಟ್ ಹೀಗೆ ಕೇಳುವುದಿಲ್ಲ.',
    en: 'Demands money transfer to an “RBI verification / safe account” or via UPI — Police/Courts never ask for this.'
  },
  {
    id: 'instant-arrest-threat',
    weight: 25,
    pattern: /(arrest\s+within\s+\d+\s+hour|immediate\s+arrest\s+warrant\s+whatsapp|non-bailable\s+warrant\s+on\s+whatsapp|2\s*ಗಂಟೆ.*ಬಂಧನ)/i,
    kn: 'ಕೆಲವೇ ಗಂಟೆಗಳಲ್ಲಿ ಬಂಧನ ಅಥವಾ WhatsApp ನಲ್ಲಿ ಅರೆಸ್ಟ್ ವಾರಂಟ್ ಬೆದರಿಕೆ — ಇದು ನಕಲಿ ನೋಟಿಸ್ ಲಕ್ಷಣ.',
    en: 'Threat of arrest within hours or WhatsApp arrest warrant — classic fake-notice pressure tactic.'
  },
  {
    id: 'unofficial-email',
    weight: 15,
    pattern: /(court|police|cbi|judge|magistrate)[\s\S]{0,80}@(gmail|yahoo|hotmail|outlook)\.com/i,
    kn: 'ಕೋರ್ಟ್/ಪೊಲೀಸ್ ಹೆಸರಿನಲ್ಲಿ ಉಚಿತ Gmail/Yahoo ಇಮೇಲ್ ಬಳಸಲಾಗಿದೆ (ಅಧಿಕೃತ ಡೊಮೇನ್ .gov.in / .nic.in ಆಗಿರಬೇಕು).',
    en: 'Uses free Gmail/Yahoo email while claiming to be Police/Court (official emails use .gov.in / .nic.in).'
  }
];

function uniqueMatches(text: string, regex: RegExp, max = 6): string[] {
  const found = new Set<string>();
  const matches = text.match(regex) ?? [];
  for (const m of matches) {
    const cleaned = m.trim().replace(/\s+/g, ' ');
    if (cleaned) found.add(cleaned);
    if (found.size >= max) break;
  }
  return Array.from(found);
}

export function extractTextFromLocalPdfBuffer(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let latin = '';
  for (let i = 0; i < bytes.length; i++) {
    latin += String.fromCharCode(bytes[i]);
  }

  const chunks: string[] = [];
  const tjRegex = /\(([^()\\]*(?:\\.[^()\\]*)*)\)\s*Tj/g;
  let m: RegExpExecArray | null = tjRegex.exec(latin);
  while (m !== null) {
    const decoded = m[1]
      .replace(/\\n/g, '\n')
      .replace(/\\r/g, ' ')
      .replace(/\\t/g, ' ')
      .replace(/\\\(/g, '(')
      .replace(/\\\)/g, ')')
      .replace(/\\\\/g, '\\')
      .trim();
    if (decoded.length >= 2 && /[A-Za-z0-9]/.test(decoded)) {
      chunks.push(decoded);
    }
    m = tjRegex.exec(latin);
  }

  if (chunks.length > 0) {
    return chunks.join(' ').replace(/\s{2,}/g, ' ').trim();
  }

  // Fallback: extract printable ASCII sequences for uncompressed PDFs
  const fallback = latin
    .replace(/[^\x20-\x7E\n]/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();
  return fallback.length > 40 ? fallback.slice(0, 6000) : '';
}

export function analyzeLegalNotice(rawText: string): NoticeXrayResult {
  const clean = (rawText || '').trim();
  if (!clean) {
    return {
      category: 'empty',
      categoryLabelKn: 'ನೋಟಿಸ್ ಪಠ್ಯ ನಿರೀಕ್ಷಿಸಲಾಗುತ್ತಿದೆ',
      categoryLabelEn: 'Waiting for Notice Text',
      verdict: 'empty',
      scamScore: 0,
      cnrNumbers: [],
      deadlines: [],
      dates: [],
      amounts: [],
      statutes: [],
      scamFlags: [],
      nextStepsKn: ['ಪರಿಶೀಲಿಸಲು ನೋಟಿಸ್ ಪಠ್ಯ ಪೇಸ್ಟ್ ಮಾಡಿ ಅಥವಾ ಮೇಲಿನ ಮಾದರಿಗಳಲ್ಲಿ ಒಂದನ್ನು ಆಯ್ಕೆಮಾಡಿ.'],
      nextStepsEn: ['Paste notice text or load one of the sample notices above to run X-Ray analysis.']
    };
  }

  const cnrNumbers = uniqueMatches(clean.toUpperCase(), /\b[A-Z]{4}\d{12}\b/g, 4);
  const dates = uniqueMatches(
    clean,
    /\b(?:\d{1,2}[./-]\d{1,2}[./-]\d{2,4}|\d{4}-\d{2}-\d{2})\b/g,
    6
  );
  const amounts = uniqueMatches(
    clean,
    /(?:₹|\bRs\.?|\bINR)\s*\d[\d,]*(?:\.\d{1,2})?(?:\s*(?:lakh|lakhs|crore|crores|ಲಕ್ಷ|ಕೋಟಿ))?/gi,
    6
  );
  const deadlines = uniqueMatches(
    clean,
    /(?:within\s+\d+\s*(?:days?|hours?|months?)|\d+\s*(?:days?|hours?)\s*(?:from|of|notice|period)|\d+\s*(?:ದಿನಗಳ|ದಿನದ|ಗಂಟೆಗಳ)\s*(?:ಒಳಗೆ|ಒಳಗಾಗಿ|ಅವಧಿ))/gi,
    5
  );

  const statuteMatches = uniqueMatches(
    clean,
    /\b(?:Section|Sec\.?|u\/s)\s*\d+[A-Za-z0-9()/-]*\s*(?:of\s+)?(?:NI Act|BNS|BNSS|BSA|IPC|CrPC|RERA|SARFAESI|CPC|TPA|HMA|CPA|IT Act)?|(?:ಸೆಕ್ಷನ್|ಕಲಂ)\s*\d+[A-Za-z0-9()/-]*/gi,
    8
  );

  let scamScore = 0;
  const scamFlags: NoticeSignalFlag[] = [];
  for (const rule of SCAM_RULES) {
    if (rule.pattern.test(clean)) {
      scamScore += rule.weight;
      scamFlags.push({
        id: rule.id,
        severity: rule.weight >= 30 ? 'danger' : 'warning',
        kn: rule.kn,
        en: rule.en
      });
    }
  }

  const claimsCourtSummons =
    /\b(summons|court\s+order|magistrate\s+court|supreme\s+court|high\s+court|warrant)\b/i.test(clean) ||
    /(ಸಮನ್ಸ್|ನ್ಯಾಯಾಲಯದ\s*ನೋಟಿಸ್|ವಾರಂಟ್)/.test(clean);

  if (claimsCourtSummons && cnrNumbers.length === 0) {
    scamScore += 15;
    scamFlags.push({
      id: 'missing-cnr',
      severity: 'warning',
      kn: 'ಕೋರ್ಟ್ ಸಮನ್ಸ್/ಆದೇಶವೆಂದು ಹೇಳಿದ್ದರೂ 16-ಅಕ್ಷರದ eCourts CNR ಸಂಖ್ಯೆ ಕಂಡುಬಂದಿಲ್ಲ — ಅಧಿಕೃತ eCourts ನಲ್ಲಿ ದೃಢೀಕರಿಸಿ.',
      en: 'Claims to be a court summons/order without a 16-character eCourts CNR number — verify officially on eCourts.'
    });
  }

  if (/\bIPC\b/i.test(clean) && !/\bBNS\b/i.test(clean)) {
    scamFlags.push({
      id: 'legacy-ipc',
      severity: 'info',
      kn: 'ಹಳೆಯ IPC ಸೆಕ್ಷನ್ ಉಲ್ಲೇಖವಿದೆ — ಜುಲೈ 2024 ರ ನಂತರದ ಪ್ರಕರಣಗಳಿಗೆ BNS, 2023 ಸಮಾನ ಸೆಕ್ಷನ್ ಪರಿಶೀಲಿಸಿ.',
      en: 'References legacy IPC without BNS — verify the equivalent BNS, 2023 section for post-July 2024 incidents.'
    });
  }

  scamScore = Math.min(100, scamScore);

  let category: NoticeCategory = 'general-legal';
  let categoryLabelKn = 'ಸಾಮಾನ್ಯ ಕಾನೂನು / ವಕೀಲರ ನೋಟಿಸ್';
  let categoryLabelEn = 'General Legal / Advocate Notice';

  if (scamScore >= 40) {
    category = 'scam-digital-arrest';
    categoryLabelKn = 'ಶಂಕಿತ ನಕಲಿ / ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ ಸ್ಕ್ಯಾಮ್';
    categoryLabelEn = 'Suspected Fake / Digital Arrest Scam';
  } else if (/(138|cheque\s+bounce|dishonour|negotiable\s+instruments|ಚೆಕ್\s*ಬೌನ್ಸ್)/i.test(clean)) {
    category = 'sec-138';
    categoryLabelKn = 'ಸೆಕ್ಷನ್ 138 ಚೆಕ್ ಬೌನ್ಸ್ ಡಿಮ್ಯಾಂಡ್ ನೋಟಿಸ್';
    categoryLabelEn = 'Sec. 138 NI Act Cheque Bounce Notice';
  } else if (/(sarfaesi|13\(2\)|13\(4\)|npa|authorized\s+officer|secured\s+creditor|ಸರ್ಫೇಸಿ)/i.test(clean)) {
    category = 'bank-sarfaesi';
    categoryLabelKn = 'ಬ್ಯಾಂಕ್ ಸಾಲ / SARFAESI ಸೆಕ್ಷನ್ 13(2) ನೋಟಿಸ್';
    categoryLabelEn = 'Bank Loan / SARFAESI Sec. 13(2) Notice';
  } else if (/(rera|eviction|vacate|landlord|tenant|lease|rent\s+arrears|ಬಾಡಿಗೆ|ಖಾಲಿ\s*ಮಾಡಲು)/i.test(clean)) {
    category = 'rera-property';
    categoryLabelKn = 'ಆಸ್ತಿ / ಬಾಡಿಗೆ / RERA ನೋಟಿಸ್';
    categoryLabelEn = 'Property / Rental / RERA Notice';
  } else if (claimsCourtSummons || /(35\(3\)|41a|bnss|police\s+notice)/i.test(clean)) {
    category = 'court-summons';
    categoryLabelKn = 'ಕೋರ್ಟ್ ಸಮನ್ಸ್ / ಪೊಲೀಸ್ ವಿಚಾರಣಾ ನೋಟಿಸ್';
    categoryLabelEn = 'Court Summons / Police Appearance Notice';
  }

  const verdict: ScamVerdict =
    scamScore >= 40 ? 'high-scam-risk' : scamScore >= 15 ? 'verify-caution' : 'likely-genuine';

  const nextStepsKn: string[] = [];
  const nextStepsEn: string[] = [];

  if (verdict === 'high-scam-risk') {
    nextStepsKn.push(
      'ಯಾವುದೇ ಹಣ ವರ್ಗಾಯಿಸಬೇಡಿ ಮತ್ತು ವೀಡಿಯೊ ಕರೆಯಲ್ಲಿ ಮುಂದುವರಿಯಬೇಡಿ — ತಕ್ಷಣ ಕರೆ ಕಡಿತಗೊಳಿಸಿ.',
      'ವಂಚನೆಗೆ ಹಣ ಹೋಗಿದ್ದರೆ ತಕ್ಷಣ ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಸಹಾಯವಾಣಿ 1930 ಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ cybercrime.gov.in ನಲ್ಲಿ ದೂರು ದಾಖಲಿಸಿ.',
      'ನಿಜವಾದ ಕೋರ್ಟ್ ನೋಟಿಸ್ ಇದ್ದರೆ ಅಧಿಕೃತ eCourts (services.ecourts.gov.in) ನಲ್ಲಿ 16-ಅಕ್ಷರ CNR ಪರಿಶೀಲಿಸಿ.'
    );
    nextStepsEn.push(
      'DO NOT transfer any money or stay on a video call — disconnect immediately.',
      'If money was debited, call 1930 immediately or report on cybercrime.gov.in.',
      'Verify any claimed case independently via official eCourts portal using a 16-character CNR.'
    );
  } else if (category === 'sec-138') {
    nextStepsKn.push(
      'ನೋಟಿಸ್ ಬಂದ ಅಂಚೆ ಕವರ್ (RPAD/Speed Post) ಮತ್ತು ಸ್ವೀಕರಿಸಿದ ದಿನಾಂಕವನ್ನು ಜೋಪಾನವಾಗಿ ಇಟ್ಟುಕೊಳ್ಳಿ — 15 ದಿನಗಳ ಗಡುವು ಅಲ್ಲಿಂದಲೇ ಶುರುವಾಗುತ್ತದೆ.',
      'ಚೆಕ್ ಬೌನ್ಸ್ ಮೊತ್ತ, ಬ್ಯಾಂಕ್ ಮೆಮೊ ಮತ್ತು ವಹಿವಾಟಿನ ದಾಖಲೆಗಳನ್ನು ಸಂಗ್ರಹಿಸಿ 15 ದಿನದೊಳಗೆ ವಕೀಲರ ಮೂಲಕ ಲಿಖಿತ ಉತ್ತರ (Reply Notice) ಕಳುಹಿಸಿ.'
    );
    nextStepsEn.push(
      'Preserve the postal envelope (postmark date starts the statutory 15-day Sec. 138 clock).',
      'Gather payment proofs/bank records and send a formal written Reply Notice via an advocate within 15 days.'
    );
  } else if (category === 'bank-sarfaesi') {
    nextStepsKn.push(
      'SARFAESI ಸೆಕ್ಷನ್ 13(2) ನೋಟಿಸ್ ತಲುಪಿದ 60 ದಿನಗಳ ಒಳಗೆ ಸೆಕ್ಷನ್ 13(3A) ಅಡಿಯಲ್ಲಿ ಲಿಖಿತ ಆಕ್ಷೇಪಣೆ (Representation) ಸಲ್ಲಿಸಲು ಕಾನೂನು ಹಕ್ಕಿದೆ.',
      'ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್, NPA ದಿನಾಂಕ ಮತ್ತು OTS/ಪುನರ್‌ರಚನೆ ಆಯ್ಕೆಗಳ ಬಗ್ಗೆ ತಕ್ಷಣ ವಕೀಲರನ್ನು ಸಂಪರ್ಕಿಸಿ.'
    );
    nextStepsEn.push(
      'You have a statutory 60-day window under Sec. 13(3A) SARFAESI to file written objections with the Authorized Officer.',
      'Review loan statement & NPA classification and consult an advocate before the 60-day deadline.'
    );
  } else {
    nextStepsKn.push(
      'ನೋಟಿಸ್ ಅನ್ನು ನಿರ್ಲಕ್ಷಿಸಬೇಡಿ — ನೋಟಿಸ್ ಸ್ವೀಕರಿಸಿದ ದಿನಾಂಕ ಮತ್ತು ಅಂಚೆ ಕವರ್ ಅನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಇರಿಸಿ.',
      'ಕೋರ್ಟ್ ಸಮನ್ಸ್ ಆಗಿದ್ದರೆ eCourts ಪೋರ್ಟಲ್‌ನಲ್ಲಿ CNR ಸಂಖ್ಯೆ ಹಾಗೂ ಮುಂದಿನ ವಿಚಾರಣಾ ದಿನಾಂಕ ಪರಿಶೀಲಿಸಿ.',
      'ಸಂಬಂಧಿತ ದಾಖಲೆಗಳೊಂದಿಗೆ ನಿಗದಿತ ಗಡುವಿನೊಳಗೆ ವಕೀಲರ ಮೂಲಕ ಸಮರ್ಪಕ ಉತ್ತರ ಸಿದ್ಧಪಡಿಸಿ.'
    );
    nextStepsEn.push(
      'Do not ignore the notice — preserve the postal envelope and exact date of receipt.',
      'If it is a court summons, verify the 16-char CNR and hearing date on official eCourts.',
      'Compile supporting records and consult an advocate to issue a timely reply before the stated deadline.'
    );
  }

  return {
    category,
    categoryLabelKn,
    categoryLabelEn,
    verdict,
    scamScore,
    cnrNumbers,
    deadlines,
    dates,
    amounts,
    statutes: statuteMatches,
    scamFlags,
    nextStepsKn,
    nextStepsEn
  };
}