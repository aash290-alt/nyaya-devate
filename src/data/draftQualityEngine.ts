export type DraftDocType =
  | 'legal-notice'
  | 'police-complaint'
  | 'consumer-complaint'
  | 'civil-plaint'
  | 'rti-application';

export interface DraftCheckItem {
  id: string;
  passed: boolean;
  points: number;
  maxPoints: number;
  labelKn: string;
  labelEn: string;
  tipKn: string;
  tipEn: string;
}

export interface DraftQualityResult {
  score: number;
  grade: 'A' | 'B' | 'C' | 'D';
  wordCount: number;
  checks: DraftCheckItem[];
  legacyCodeWarnings: string[];
  summaryKn: string;
  summaryEn: string;
}

export function evaluateDraftQuality(text: string, _docType: DraftDocType): DraftQualityResult {
  const clean = (text || '').trim();
  const words = clean ? clean.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;

  const hasDatePlace =
    /\b(\d{1,2}[./-]\d{1,2}[./-]\d{2,4}|\d{4}-\d{2}-\d{2}|date|dated|place)\b/i.test(clean) ||
    /(ದಿನಾಂಕ|ಸ್ಥಳ|ಬೆಂಗಳೂರು|ಕರ್ನಾಟಕ)/.test(clean);

  const hasParties =
    /\b(to|from|petitioner|complainant|plaintiff|respondent|accused|opposite party|addressee)\b/i.test(clean) ||
    /(ಇವರಿಗೆ|ಇವರಿಂದ|ಅರ್ಜಿದಾರ|ದೂರುದಾರ|ಪ್ರತಿವಾದಿ|ವಿಳಾಸ)/.test(clean);

  const hasSubject =
    /\b(subject|sub:|re:|notice under|complaint regarding|application under)\b/i.test(clean) ||
    /(ವಿಷಯ|ನೋಟಿಸ್|ದೂರು|ಅರ್ಜಿ)/.test(clean);

  const hasStatute =
    /\b(section|sec\.|u\/s|act|bns|bnss|bsa|rera|rti|ni act|138|consumer protection|cpc|hma)\b/i.test(clean) ||
    /(ಸೆಕ್ಷನ್|ಕಾಯ್ದೆ|ಕಲಂ|ಬಿಎನ್ಎಸ್|ಆರ್‌ಟಿಐ|ಗ್ರಾಹಕ)/.test(clean);

  const hasRelief =
    /\b(prayer|relief|demand|refund|compensation|within \d+ days|kindly|request|action)\b/i.test(clean) ||
    /(ಪ್ರಾರ್ಥನೆ|ಪರಿಹಾರ|ಮರುಪಾವತಿ|ಕ್ರಮ|ಕೋರುತ್ತೇನೆ|ದಿನಗಳ ಒಳಗೆ)/.test(clean);

  const hasSignVerify =
    /\b(yours|sincerely|faithfully|signature|signed|verification|verified|enclosure|annexure)\b/i.test(clean) ||
    /(ಇಂತಿ|ಸಹಿ|ಸತ್ಯಾಪನೆ|ಲಗತ್ತು|ಅನುಬಂಧ)/.test(clean);

  const hasLength = wordCount >= 40;

  const checks: DraftCheckItem[] = [
    {
      id: 'date-place',
      passed: hasDatePlace,
      points: hasDatePlace ? 15 : 0,
      maxPoints: 15,
      labelKn: 'ದಿನಾಂಕ ಮತ್ತು ಸ್ಥಳ (Date & Place)',
      labelEn: 'Date & Place',
      tipKn: 'ದಾಖಲೆಯ ಮೇಲ್ಭಾಗದಲ್ಲಿ ನಿಖರ ದಿನಾಂಕ ಮತ್ತು ಸ್ಥಳ (ಉದಾ: ಬೆಂಗಳೂರು) ನಮೂದಿಸಿ.',
      tipEn: 'Include an explicit date and place at the top or bottom of the draft.'
    },
    {
      id: 'parties',
      passed: hasParties,
      points: hasParties ? 15 : 0,
      maxPoints: 15,
      labelKn: 'ಪಕ್ಷಗಾರರ ಹೆಸರು & ವಿಳಾಸ (Parties)',
      labelEn: 'Parties & Addresses (From / To)',
      tipKn: 'ಅರ್ಜಿದಾರರು (ಇವರಿಂದ) ಮತ್ತು ಪ್ರತಿವಾದಿ/ಅಧಿಕಾರಿ (ಇವರಿಗೆ) ಪೂರ್ಣ ವಿಳಾಸ ಸೇರಿಸಿ.',
      tipEn: 'Clearly identify sender/complainant and recipient/opposite party with addresses.'
    },
    {
      id: 'subject',
      passed: hasSubject,
      points: hasSubject ? 15 : 0,
      maxPoints: 15,
      labelKn: 'ಸ್ಪಷ್ಟ ವಿಷಯ / ಶೀರ್ಷಿಕೆ (Subject Line)',
      labelEn: 'Clear Subject / Heading',
      tipKn: 'ಒಂದು ಸಾಲಿನಲ್ಲಿ ದಾಖಲೆಯ ಮುಖ್ಯ ಉದ್ದೇಶವನ್ನು "ವಿಷಯ:" ಎಂದು ಬರೆಯಿರಿ.',
      tipEn: 'Add a concise Subject / Re: line summarizing the core legal issue.'
    },
    {
      id: 'statute',
      passed: hasStatute,
      points: hasStatute ? 15 : 0,
      maxPoints: 15,
      labelKn: 'ಕಾನೂನು ಸೆಕ್ಷನ್ / ಕಾಯ್ದೆ ಉಲ್ಲೇಖ',
      labelEn: 'Statutory Section / Act Citation',
      tipKn: 'ಸಂಬಂಧಿತ ಕಾಯ್ದೆ ಮತ್ತು ಸೆಕ್ಷನ್ (ಉದಾ: BNS, BNSS, Sec. 138 NI Act, RTI Sec. 6) ಉಲ್ಲೇಖಿಸಿ.',
      tipEn: 'Cite the governing Act and Section (e.g., BNS/BNSS, Sec. 138 NI Act, RTI Sec. 6).'
    },
    {
      id: 'relief',
      passed: hasRelief,
      points: hasRelief ? 15 : 0,
      maxPoints: 15,
      labelKn: 'ಸ್ಪಷ್ಟ ಪರಿಹಾರ / ಪ್ರಾರ್ಥನೆ (Prayer / Demand)',
      labelEn: 'Specific Relief / Prayer / Timeline',
      tipKn: 'ನೀವು ಬಯಸುವ ನಿಖರ ಪರಿಹಾರ ಮತ್ತು ಕಾಲಮಿತಿ (ಉದಾ: 15 ದಿನಗಳ ಒಳಗೆ) ಸ್ಪಷ್ಟಪಡಿಸಿ.',
      tipEn: 'State the exact relief, refund, or action requested with a clear deadline.'
    },
    {
      id: 'sign-verify',
      passed: hasSignVerify,
      points: hasSignVerify ? 15 : 0,
      maxPoints: 15,
      labelKn: 'ಸಹಿ, ಸತ್ಯಾಪನೆ & ಲಗತ್ತುಗಳು (Sign & Annexures)',
      labelEn: 'Signature, Verification & Enclosures',
      tipKn: 'ಕೊನೆಯಲ್ಲಿ ಸಹಿ/ಸತ್ಯಾಪನೆ ಮತ್ತು ಲಗತ್ತಿಸಿದ ದಾಖಲೆಗಳ ಪಟ್ಟಿ (Annexures) ಸೇರಿಸಿ.',
      tipEn: 'Close with signature/verification and a list of attached annexures.'
    },
    {
      id: 'length',
      passed: hasLength,
      points: hasLength ? 10 : 0,
      maxPoints: 10,
      labelKn: 'ಸಮರ್ಪಕ ವಿವರಣೆ (ಕನಿಷ್ಠ 40 ಪದಗಳು)',
      labelEn: 'Sufficient Factual Detail (40+ words)',
      tipKn: 'ಘಟನೆಯ ದಿನಾಂಕ, ಮೊತ್ತ ಮತ್ತು ಮುಖ್ಯ ಸತ್ಯಾಂಶಗಳನ್ನು ಸಂಕ್ಷಿಪ್ತವಾಗಿ ವಿವರಿಸಿ.',
      tipEn: 'Provide at least 40 words covering key dates, amounts, and chronology.'
    }
  ];

  const score = checks.reduce((sum, c) => sum + c.points, 0);
  const grade: 'A' | 'B' | 'C' | 'D' =
    score >= 85 ? 'A' : score >= 65 ? 'B' : score >= 40 ? 'C' : 'D';

  const legacyCodeWarnings: string[] = [];
  if (/\bIPC\b/i.test(clean) && !/\bBNS\b/i.test(clean)) {
    legacyCodeWarnings.push('IPC detected without BNS — verify 2024 Bharatiya Nyaya Sanhita (BNS) equivalent.');
  }
  if (/\b(CrPC|Cr\.P\.C)\b/i.test(clean) && !/\bBNSS\b/i.test(clean)) {
    legacyCodeWarnings.push('CrPC detected without BNSS — verify Bharatiya Nagarik Suraksha Sanhita (BNSS) section.');
  }
  if (/\bIndian Evidence Act\b/i.test(clean) && !/\bBSA\b/i.test(clean)) {
    legacyCodeWarnings.push('Indian Evidence Act detected without BSA — verify Bharatiya Sakshya Adhiniyam (BSA) section.');
  }

  const summaryKn =
    score >= 85
      ? 'ಅತ್ಯುತ್ತಮ! ನಿಮ್ಮ ಕರಡು ಬಹುತೇಕ ಎಲ್ಲಾ ಕಡ್ಡಾಯ ಅಂಶಗಳನ್ನು ಹೊಂದಿದೆ.'
      : score >= 65
        ? 'ಉತ್ತಮ ಆರಂಭ — ಕೆಳಗಿನ 1–2 ಕೊರತೆಗಳನ್ನು ಸೇರಿಸಿದರೆ ಕರಡು ಇನ್ನಷ್ಟು ಬಲವಾಗುತ್ತದೆ.'
        : 'ಕರಡಿನಲ್ಲಿ ಹಲವು ಕಡ್ಡಾಯ ಅಂಶಗಳು ಕಾಣೆಯಾಗಿವೆ — ಕೆಳಗಿನ ಚೆಕ್‌ಲಿಸ್ಟ್ ಅನುಸರಿಸಿ.';

  const summaryEn =
    score >= 85
      ? 'Strong draft — covers almost all essential structural & legal elements.'
      : score >= 65
        ? 'Good foundation — add the missing items below before sending or filing.'
        : 'Several essential elements are missing — review the checklist below.';

  return { score, grade, wordCount, checks, legacyCodeWarnings, summaryKn, summaryEn };
}