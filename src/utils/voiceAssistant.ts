import type { Lang } from '../i18n/config';

interface BrowserSpeechRecognitionAlternative {
  transcript: string;
}

interface BrowserSpeechRecognitionResult {
  0: BrowserSpeechRecognitionAlternative;
  length: number;
}

interface BrowserSpeechRecognitionEvent {
  results: {
    0?: BrowserSpeechRecognitionResult;
    length: number;
  };
}

interface BrowserSpeechRecognitionErrorEvent {
  error?: string;
}

interface BrowserSpeechRecognitionInstance {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((ev: BrowserSpeechRecognitionEvent) => void) | null;
  onerror: ((ev: BrowserSpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type BrowserSpeechRecognitionCtor = new () => BrowserSpeechRecognitionInstance;

interface WindowWithSpeech extends Window {
  SpeechRecognition?: BrowserSpeechRecognitionCtor;
  webkitSpeechRecognition?: BrowserSpeechRecognitionCtor;
}

export type VoiceErrorCode = 'unsupported' | 'not-allowed' | 'no-speech' | 'failed';
export type SpeechSpeed = 0.9 | 1.0 | 1.1;

export interface ActiveVoiceInfo {
  name: string;
  lang: string;
  isNatural: boolean;
}

export function getSpeechLocale(lang: Lang): string {
  return lang === 'kn' ? 'kn-IN' : 'en-IN';
}

export function isVoiceInputSupported(): boolean {
  if (typeof window === 'undefined') return false;
  const w = window as WindowWithSpeech;
  return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition);
}

export function isSpeechOutputSupported(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    typeof window.speechSynthesis !== 'undefined' &&
    typeof window.SpeechSynthesisUtterance !== 'undefined'
  );
}

export function normalizeVoiceTranscript(raw: string): string {
  return raw
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[.,!?;:"'()[\]{}।]+$/g, '')
    .trim();
}

// Smooth, natural Kannada spoken forms (no jerky spaced-out syllables)
const KANNADA_SPEECH_REPLACEMENTS: readonly [RegExp, string][] = [
  // Multi-word phrases & official portals first
  [/\bDigital\s+Arrest\b/gi, 'ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್'],
  [/\bZero\s+FIR\b/gi, 'ಜೀರೋ ಎಫ್‌ಐಆರ್'],
  [/\bGolden\s+Hour\b/gi, 'ಗೋಲ್ಡನ್ ಅವರ್'],
  [/\bSpeed\s+Post\b/gi, 'ಸ್ಪೀಡ್ ಪೋಸ್ಟ್'],
  [/\bRegistered\s+Post\b/gi, 'ರಿಜಿಸ್ಟರ್ಡ್ ಪೋಸ್ಟ್'],
  [/\bFirst\s+Appeal\b/gi, 'ಪ್ರಥಮ ಮೇಲ್ಮನವಿ'],
  [/\bSecond\s+Appeal\b/gi, 'ದ್ವಿತೀಯ ಮೇಲ್ಮನವಿ'],
  [/\bSecurity\s+Deposit\b/gi, 'ಭದ್ರತಾ ಡೆಪಾಸಿಟ್'],
  [/\bCheque\s+Bounce\b/gi, 'ಚೆಕ್ ಬೌನ್ಸ್'],
  [/\bMoney\s+Recovery\b/gi, 'ಹಣ ವಸೂಲಾತಿ'],
  [/\bPauthi\s+Khata\b/gi, 'ಪೌತಿ ಖಾತಾ'],
  [/\bSimple\s+Will\b/gi, 'ಸರಳ ಉಯಿಲು'],
  [/\bSpecial\s+Power\s+of\s+Attorney\b/gi, 'ವಿಶೇಷ ಪವರ್ ಆಫ್ ಅಟಾರ್ನಿ'],
  [/\bPower\s+of\s+Attorney\b/gi, 'ಪವರ್ ಆಫ್ ಅಟಾರ್ನಿ'],
  [/\bLegal\s+Notice\b/gi, 'ಕಾನೂನು ನೋಟಿಸ್'],
  [/\bLegal\s+Aid\b/gi, 'ಉಚಿತ ಕಾನೂನು ನೆರವು'],
  [/\bSupreme\s+Court\b/gi, 'ಸುಪ್ರೀಂ ಕೋರ್ಟ್'],
  [/\bHigh\s+Court\b/gi, 'ಹೈಕೋರ್ಟ್'],
  [/\bDistrict\s+Court\b/gi, 'ಜಿಲ್ಲಾ ನ್ಯಾಯಾಲಯ'],
  [/\bPolice\s+Station\b/gi, 'ಪೊಲೀಸ್ ಠಾಣೆ'],
  [/\bVideo\s+Call\b/gi, 'ವಿಡಿಯೋ ಕರೆ'],
  [/\bBank\s+Statement\b/gi, 'ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್'],
  [/\bCall\s+Log\b/gi, 'ಕಾಲ್ ಲಾಗ್'],
  [/\bFree\s+Copy\b/gi, 'ಉಚಿತ ಪ್ರತಿ'],
  [/\bKaveri\s*2\.0\b/gi, 'ಕಾವೇರಿ ಎರಡು ಪಾಯಿಂಟ್ ಸೊನ್ನೆ'],
  [/\bNI\s+Act\b/gi, 'ಎನ್‌ಐ ಕಾಯ್ದೆ'],
  [/\bRTI\s+Act\b/gi, 'ಆರ್‌ಟಿಐ ಕಾಯ್ದೆ'],
  [/\bMWPSC\s+Act\b/gi, 'ಹಿರಿಯ ನಾಗರಿಕರ ರಕ್ಷಣಾ ಕಾಯ್ದೆ'],
  [/\bDPDP\s+Act\b/gi, 'ಡಿಪಿಡಿಪಿ ಕಾಯ್ದೆ'],
  [/\bKLR\s+Act\b/gi, 'ಕರ್ನಾಟಕ ಭೂ ಕಂದಾಯ ಕಾಯ್ದೆ'],
  [/\bBCI\s+Rule\s*36\b/gi, 'ಬಿಸಿಐ ನಿಯಮ ಮೂವತ್ತಾರು'],
  [/\be-?Khata\b/gi, 'ಇ-ಖಾತಾ'],
  [/\be-?Aasthi\b/gi, 'ಇ-ಆಸ್ತಿ'],
  [/\be-?Swathu\b/gi, 'ಇ-ಸ್ವತ್ತು'],
  [/\be-?Jagriti\b/gi, 'ಇ-ಜಾಗೃತಿ'],
  [/\be-?Courts?\b/gi, 'ಇ-ಕೋರ್ಟ್ಸ್'],
  [/\be-?Stamp\b/gi, 'ಇ-ಸ್ಟ್ಯಾಂಪ್'],
  [/\bTele-?Law\b/gi, 'ಟೆಲಿ-ಲಾ'],
  [/\bCyber\s*crime\.gov\.in\b/gi, 'ಸೈಬರ್ ಕ್ರೈಮ್ ಡಾಟ್ ಗವ್ ಡಾಟ್ ಇನ್'],
  [/\bnyayadevate\.in\b/gi, 'ನ್ಯಾಯ ದೇವತೆ ಡಾಟ್ ಇನ್'],
  [/\b24\s*[x×]\s*7\b/gi, 'ಇಪ್ಪತ್ತನಾಲ್ಕು ಗಂಟೆ'],

  // Natural, unambiguous spoken Kannada helpline numbers
  [/\b1930\b/g, 'ಹತ್ತೊಂಬತ್ತು ಮೂವತ್ತು'],
  [/\b15100\b/g, 'ಒಂದು ಐದು ಒಂದು, ಸೊನ್ನೆ ಸೊನ್ನೆ'],
  [/\b14567\b/g, 'ಒಂದು ನಾಲ್ಕು ಐದು, ಆರು ಏಳು'],
  [/\b1098\b/g, 'ಹತ್ತು ತೊಂಬತ್ತೆಂಟು'],
  [/\b181\b/g, 'ನೂರಾ ಎಂಬತ್ತೊಂದು'],
  [/\b112\b/g, 'ನೂರಾ ಹನ್ನೆರಡು'],

  // Smooth connected Kannada acronyms (avoids robotic staccato pauses)
  [/\bSecs?\.?\s*(?=\d)/gi, 'ಕಲಂ '],
  [/\bSections?\b/gi, 'ಕಲಂ'],
  [/\bArts?\.?\s*(?=\d)/gi, 'ವಿಧಿ '],
  [/\bArticles?\b/gi, 'ವಿಧಿ'],
  [/\bBNSS\b/g, 'ಬಿಎನ್‌ಎಸ್‌ಎಸ್'],
  [/\bBNS\b/g, 'ಬಿಎನ್‌ಎಸ್'],
  [/\bBSA\b/g, 'ಬಿಎಸ್‌ಎ'],
  [/\bIPC\b/g, 'ಐಪಿಸಿ'],
  [/\bCrPC\b/gi, 'ಸಿಆರ್‌ಪಿಸಿ'],
  [/\bFIR\b/g, 'ಎಫ್‌ಐಆರ್'],
  [/\bUPI\b/g, 'ಯುಪಿಐ'],
  [/\bUTR\b/g, 'ಯುಟಿಆರ್'],
  [/\bRTI\b/g, 'ಆರ್‌ಟಿಐ'],
  [/\bPIO\b/g, 'ಪಿಐಒ'],
  [/\bSP\b/g, 'ಎಸ್‌ಪಿ'],
  [/\bDCP\b/g, 'ಡಿಸಿಪಿ'],
  [/\bSHO\b/g, 'ಎಸ್‌ಎಚ್‌ಒ'],
  [/\bCBI\b/g, 'ಸಿಬಿಐ'],
  [/\bED\b/g, 'ಇಡಿ'],
  [/\bRBI\b/g, 'ಆರ್‌ಬಿಐ'],
  [/\bOTP\b/g, 'ಒಟಿಪಿ'],
  [/\bKYC\b/g, 'ಕೆವೈಸಿ'],
  [/\bPAN\b/g, 'ಪ್ಯಾನ್'],
  [/\bEPFO\b/g, 'ಇಪಿಎಫ್‌ಒ'],
  [/\bPF\b/g, 'ಪಿಎಫ್'],
  [/\bESIC\b/g, 'ಇಎಸ್‌ಐಸಿ'],
  [/\bRERA\b/g, 'ರೇರಾ'],
  [/\bDLSA\b/g, 'ಡಿಎಲ್‌ಎಸ್‌ಎ'],
  [/\bNALSA\b/g, 'ನಾಲ್ಸಾ'],
  [/\bKSLSA\b/g, 'ಕೆಎಸ್‌ಎಲ್‌ಎಸ್‌ಎ'],
  [/\bRPAD\b/g, 'ಆರ್‌ಪಿಎಡಿ'],
  [/\bSPA\b/g, 'ಎಸ್‌ಪಿಎ'],
  [/\bPOA\b/g, 'ಪಿಒಎ'],
  [/\bRTC\b/g, 'ಆರ್‌ಟಿಸಿ'],
  [/\bEC\b/g, 'ಇಸಿ'],
  [/\bBBMP\b/g, 'ಬಿಬಿಎಂಪಿ'],
  [/\bBDA\b/g, 'ಬಿಡಿಎ'],
  [/\bBPL\b/g, 'ಬಿಪಿಎಲ್'],
  [/\bKIC\b/g, 'ಕೆಐಸಿ'],
  [/\bCIC\b/g, 'ಸಿಐಸಿ'],
  [/\bKSAIC\b/g, 'ಕೆಎಸ್‌ಎಐಸಿ'],
  [/\bMWPSC\b/g, 'ಹಿರಿಯ ನಾಗರಿಕರ ಕಾಯ್ದೆ'],
  [/\bCPA\b/g, 'ಗ್ರಾಹಕ ರಕ್ಷಣಾ ಕಾಯ್ದೆ'],
  [/\bPOSH\b/g, 'ಪಾಶ್'],
  [/\bMRP\b/g, 'ಎಂಆರ್‌ಪಿ'],
  [/\bCNR\b/g, 'ಸಿಎನ್‌ಆರ್'],
  [/\bPDF\b/g, 'ಪಿಡಿಎಫ್'],
  [/\bDOCX\b/gi, 'ವರ್ಡ್ ಫೈಲ್'],
  [/\bSMS\b/g, 'ಎಸ್‌ಎಂಎಸ್'],
  [/\bSHA-?256\b/gi, 'ಶಾ ಇನ್ನೂರ ಐವತ್ತಾರು'],
  [/\bAC\b/g, 'ಎಸಿ'],
  [/\bDC\b/g, 'ಡಿಸಿ'],
  [/\bIPO\b/g, 'ಅಂಚೆ ಆದೇಶ'],
  [/\bCSR\b/g, 'ಸಿಎಸ್‌ಆರ್'],
  [/\bNCR\b/g, 'ಎನ್‌ಸಿಆರ್'],
  [/\bIMPS\b/g, 'ಐಎಂಪಿಎಸ್'],
  [/\bNEFT\b/g, 'ನೆಫ್ಟ್'],
  [/\bRTGS\b/g, 'ಆರ್‌ಟಿಜಿಎಸ್'],
  [/\bAIBE\b/g, 'ಎಐಬಿಇ'],
  [/\bBCI\b/g, 'ಬಿಸಿಐ'],

  // Common single English words inside Kannada prose
  [/\bWhatsApp\b/gi, 'ವಾಟ್ಸಾಪ್'],
  [/\bBhoomi\b/gi, 'ಭೂಮಿ'],
  [/\bKaveri\b/gi, 'ಕಾವೇರಿ'],
  [/\bSakala\b/gi, 'ಸಕಾಲ'],
  [/\bElderline\b/gi, 'ಎಲ್ಡರ್‌ಲೈನ್'],
  [/\bSakhi\b/gi, 'ಸಖಿ'],
  [/\bCybercrime\b/gi, 'ಸೈಬರ್ ಕ್ರೈಮ್'],
  [/\bCyber\b/gi, 'ಸೈಬರ್'],
  [/\bPolice\b/gi, 'ಪೊಲೀಸ್'],
  [/\bCourt\b/gi, 'ಕೋರ್ಟ್'],
  [/\bNotice\b/gi, 'ನೋಟಿಸ್'],
  [/\bDeposit\b/gi, 'ಡೆಪಾಸಿಟ್'],
  [/\bCheque\b/gi, 'ಚೆಕ್'],
  [/\bBounce\b/gi, 'ಬೌನ್ಸ್'],
  [/\bOnline\b/gi, 'ಆನ್‌ಲೈನ್'],
  [/\bOffline\b/gi, 'ಆಫ್‌ಲೈನ್'],
  [/\bPortal\b/gi, 'ಪೋರ್ಟಲ್'],
  [/\bWebsite\b/gi, 'ವೆಬ್‌ಸೈಟ್'],
  [/\bEmail\b/gi, 'ಇಮೇಲ್'],
  [/\bBank\b/gi, 'ಬ್ಯಾಂಕ್'],
  [/\bAccount\b/gi, 'ಖಾತೆ'],
  [/\bReceipt\b/gi, 'ರಸೀದಿ'],
  [/\bScreenshot\b/gi, 'ಸ್ಕ್ರೀನ್‌ಶಾಟ್'],
  [/\bRefund\b/gi, 'ರಿಫಂಡ್'],
  [/\bReturn\b/gi, 'ರಿಟರ್ನ್'],
  [/\bMemo\b/gi, 'ಮೆಮೊ'],
  [/\bHash\b/gi, 'ಹ್ಯಾಶ್'],
  [/\bKhata\b/gi, 'ಖಾತಾ'],
  [/\bPauthi\b/gi, 'ಪೌತಿ'],
  [/\bMutation\b/gi, 'ಮ್ಯುಟೇಷನ್'],
  [/\bAadhaar\b/gi, 'ಆಧಾರ್'],
  [/\bNominee\b/gi, 'ನಾಮಿನಿ'],
  [/\bWill\b/gi, 'ಉಯಿಲು'],
  [/\bAgreement\b/gi, 'ಕರಾರು'],
  [/\bGratuity\b/gi, 'ಗ್ರ್ಯಾಚುಟಿ'],
  [/\bTribunal\b/gi, 'ಟ್ರಿಬ್ಯುನಲ್'],
  [/\bWarrant\b/gi, 'ವಾರಂಟ್'],
  [/\bSummons\b/gi, 'ಸಮನ್ಸ್'],
  [/\bBail\b/gi, 'ಜಾಮೀನು'],
  [/\bFraud\b/gi, 'ವಂಚನೆ'],
  [/\bScam\b/gi, 'ವಂಚನೆ'],
  [/\bFake\b/gi, 'ನಕಲಿ'],
  [/\bHelpline\b/gi, 'ಸಹಾಯವಾಣಿ'],
  [/\bRule\b/gi, 'ನಿಯಮ'],
  [/\bAct\b/gi, 'ಕಾಯ್ದೆ'],
  [/\bDays?\b/gi, 'ದಿನ'],
  [/\bMonths?\b/gi, 'ತಿಂಗಳು'],
  [/\bYears?\b/gi, 'ವರ್ಷ'],
  [/\bvs\.?\b/gi, 'ವಿರುದ್ಧ'],
  [/\bForm\b/gi, 'ಫಾರ್ಮ್']
];

const ENGLISH_SPEECH_REPLACEMENTS: readonly [RegExp, string][] = [
  [/₹\s*/g, 'Rupees '],
  [/\bRs\.?\s*/gi, 'Rupees '],
  [/\bSecs?\.?\s*(?=\d)/gi, 'Section '],
  [/\bArts?\.?\s*(?=\d)/gi, 'Article '],
  [/\bvs\.?\s+/gi, 'versus '],
  [/\be\.g\.?\s*/gi, 'for example, '],
  [/\bi\.e\.?\s*/gi, 'that is, '],
  [/\bGovt\.?\b/gi, 'Government'],
  [/\bDist\.?\b/gi, 'District'],
  [/\bNo\.\s*(?=\d)/gi, 'Number '],
  [/\b24\s*[x×]\s*7\b/gi, '24 by 7'],
  [/\b1930\b/g, '19 30'],
  [/\b15100\b/g, '15 100'],
  [/\b14567\b/g, '14 567'],
  [/\b1098\b/g, '10 98'],
  [/\b181\b/g, '1 8 1'],
  [/\b112\b/g, '1 1 2']
];

const KANNADA_ORDINALS = [
  'ಮೊದಲನೇ ಹೆಜ್ಜೆ',
  'ಎರಡನೇ ಹೆಜ್ಜೆ',
  'ಮೂರನೇ ಹೆಜ್ಜೆ',
  'ನಾಲ್ಕನೇ ಹೆಜ್ಜೆ',
  'ಐದನೇ ಹೆಜ್ಜೆ',
  'ಆರನೇ ಹೆಜ್ಜೆ'
];

export function formatNarrationScript(
  lang: Lang,
  parts: {
    title: string;
    leadLabel?: string;
    leadText?: string;
    steps?: readonly string[];
  }
): string {
  const isKn = lang === 'kn';
  const ensureEnd = (s: string) => {
    const t = s.trim();
    if (!t) return '';
    return /[.!?।]$/.test(t) ? t : `${t}.`;
  };

  const segments: string[] = [ensureEnd(parts.title)];

  if (parts.leadText?.trim()) {
    const prefix = parts.leadLabel?.trim() ? `${parts.leadLabel.trim()}: ` : '';
    segments.push(ensureEnd(`${prefix}${parts.leadText.trim()}`));
  }

  if (parts.steps && parts.steps.length > 0) {
    parts.steps.forEach((step, idx) => {
      const cleanStep = step.trim();
      if (!cleanStep) return;
      const stepLabel = isKn
        ? KANNADA_ORDINALS[idx] ?? `ಹೆಜ್ಜೆ ${idx + 1}`
        : `Step ${idx + 1}`;
      segments.push(ensureEnd(`${stepLabel}: ${cleanStep}`));
    });
  }

  return segments.filter(Boolean).join(' ');
}

export function prepareTextForSpeech(rawText: string, lang: Lang): string {
  let text = rawText.replace(/[\u200B-\u200D\uFEFF]/g, '').trim();
  if (!text) return '';

  if (lang === 'kn') {
    text = text.replace(/₹\s*/g, 'ರೂಪಾಯಿ ');
    for (const [pattern, replacement] of KANNADA_SPEECH_REPLACEMENTS) {
      text = text.replace(pattern, replacement);
    }
    text = text
      .replace(/\s*\/\s*/g, ' ಅಥವಾ ')
      .replace(/\s*&\s*/g, ' ಮತ್ತು ')
      .replace(/\s*[•|]+\s*/g, '. ')
      .replace(/\s*[—–]+\s*/g, ', ')
      .replace(/\(([^)]+)\)/g, ', $1, ')
      .replace(/[[\]]+/g, ' ')
      .replace(/\s*,\s*\./g, '.')
      .replace(/\.\s*,/g, '.')
      .replace(/,\s*,+/g, ', ')
      .replace(/\.\s*\.+/g, '.')
      .replace(/\s+/g, ' ')
      .trim();
    return text;
  }

  for (const [pattern, replacement] of ENGLISH_SPEECH_REPLACEMENTS) {
    text = text.replace(pattern, replacement);
  }
  text = text
    .replace(/\s*\/\s*/g, ' or ')
    .replace(/\s*&\s*/g, ' and ')
    .replace(/\s*[•|]+\s*/g, '. ')
    .replace(/\s*[—–]+\s*/g, ', ')
    .replace(/\s*,\s*\./g, '.')
    .replace(/,\s*,+/g, ', ')
    .replace(/\.\s*\.+/g, '.')
    .replace(/\s+/g, ' ')
    .trim();

  return text;
}

export function splitTextIntoSpeechChunks(rawText: string, maxLen = 300): string[] {
  const cleaned = rawText
    .replace(/\s+/g, ' ')
    .replace(/[•|]+/g, '. ')
    .trim();
  if (!cleaned) return [];
  if (cleaned.length <= maxLen) return [cleaned];

  const sentences = cleaned.split(/(?<=[.!?।])\s+|\n+/);
  const chunks: string[] = [];
  let current = '';

  const pushOversizedSentence = (sentence: string) => {
    const clauses = sentence.split(/(?<=[,;:])\s+/);
    let clauseBuf = '';
    for (const cl of clauses) {
      if (cl.length > maxLen) {
        if (clauseBuf) {
          chunks.push(clauseBuf.trim());
          clauseBuf = '';
        }
        const words = cl.split(' ');
        let wordBuf = '';
        for (const word of words) {
          if ((wordBuf + ' ' + word).trim().length > maxLen) {
            if (wordBuf) chunks.push(wordBuf.trim());
            wordBuf = word;
          } else {
            wordBuf = (wordBuf + ' ' + word).trim();
          }
        }
        if (wordBuf) chunks.push(wordBuf.trim());
      } else if ((clauseBuf + ' ' + cl).trim().length > maxLen) {
        if (clauseBuf) chunks.push(clauseBuf.trim());
        clauseBuf = cl;
      } else {
        clauseBuf = (clauseBuf + ' ' + cl).trim();
      }
    }
    if (clauseBuf) chunks.push(clauseBuf.trim());
  };

  for (const rawSentence of sentences) {
    const s = rawSentence.trim();
    if (!s) continue;

    if (s.length > maxLen) {
      if (current) {
        chunks.push(current.trim());
        current = '';
      }
      pushOversizedSentence(s);
      continue;
    }

    if ((current + ' ' + s).trim().length > maxLen) {
      if (current) chunks.push(current.trim());
      current = s;
    } else {
      current = (current + ' ' + s).trim();
    }
  }

  if (current) chunks.push(current.trim());
  return chunks;
}

export function scoreVoiceForLang(lang: Lang, voice: SpeechSynthesisVoice): number {
  const vLang = (voice.lang ?? '').toLowerCase();
  const vName = (voice.name ?? '').toLowerCase();

  if (lang === 'kn') {
    if (!vLang.startsWith('kn') && !vName.includes('kannada') && !vName.includes('ಕನ್ನಡ')) {
      return -1;
    }
    let score = vLang === 'kn-in' ? 100 : 80;
    if (/natural|neural/.test(vName)) score += 95;
    if (/google/.test(vName)) score += 75;
    if (/online|wavenet|enhanced|premium/.test(vName)) score += 45;
    if (/sapna|gagan/.test(vName)) score += 15;
    if (/espeak|compact/.test(vName)) score -= 45;
    return Math.max(1, score);
  }

  if (!vLang.startsWith('en')) return -1;

  let score = vLang === 'en-in' ? 130 : vLang === 'en-gb' ? 50 : 15;
  if (/natural|neural/.test(vName)) score += 95;
  if (/google/.test(vName)) score += 75;
  if (/online|wavenet|enhanced|premium/.test(vName)) score += 45;
  if (/neerja|prabhat|rishi|veena|heera|ravi/.test(vName)) score += 25;
  if (/zira|david|mark|espeak|compact/.test(vName)) score -= 40;
  return Math.max(1, score);
}

export function pickVoiceForLang(
  lang: Lang,
  voices: readonly SpeechSynthesisVoice[]
): SpeechSynthesisVoice | null {
  if (!voices || voices.length === 0) return null;
  let bestVoice: SpeechSynthesisVoice | null = null;
  let bestScore = -1;

  for (const voice of voices) {
    const sc = scoreVoiceForLang(lang, voice);
    if (sc > bestScore) {
      bestScore = sc;
      bestVoice = voice;
    }
  }

  return bestVoice;
}

function getAvailableVoicesAsync(timeoutMs = 450): Promise<SpeechSynthesisVoice[]> {
  if (!isSpeechOutputSupported()) return Promise.resolve([]);
  const synth = window.speechSynthesis;
  const immediate = synth.getVoices?.() ?? [];
  if (immediate.length > 0) return Promise.resolve(immediate);

  return new Promise<SpeechSynthesisVoice[]>((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      resolve(synth.getVoices?.() ?? []);
    };

    const timer = window.setTimeout(finish, timeoutMs);
    if (typeof synth.addEventListener === 'function') {
      const onVoices = () => {
        window.clearTimeout(timer);
        synth.removeEventListener('voiceschanged', onVoices);
        finish();
      };
      synth.addEventListener('voiceschanged', onVoices);
    }
  });
}

export function startVoiceRecognition(
  lang: Lang,
  callbacks: {
    onResult: (transcript: string) => void;
    onError: (code: VoiceErrorCode) => void;
    onEnd: () => void;
  }
): () => void {
  if (!isVoiceInputSupported()) {
    callbacks.onError('unsupported');
    callbacks.onEnd();
    return () => {};
  }

  const w = window as WindowWithSpeech;
  const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition;
  if (!Ctor) {
    callbacks.onError('unsupported');
    callbacks.onEnd();
    return () => {};
  }

  let recognition: BrowserSpeechRecognitionInstance | null = null;
  let ended = false;
  const finish = () => {
    if (ended) return;
    ended = true;
    callbacks.onEnd();
  };

  try {
    recognition = new Ctor();
    recognition.lang = getSpeechLocale(lang);
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      const raw = event.results?.[0]?.[0]?.transcript ?? '';
      const normalized = normalizeVoiceTranscript(raw);
      if (normalized) {
        callbacks.onResult(normalized);
      } else {
        callbacks.onError('no-speech');
      }
    };

    recognition.onerror = (event) => {
      const code = event.error ?? '';
      if (code === 'not-allowed' || code === 'service-not-allowed') {
        callbacks.onError('not-allowed');
      } else if (code === 'no-speech') {
        callbacks.onError('no-speech');
      } else {
        callbacks.onError('failed');
      }
      finish();
    };

    recognition.onend = () => {
      finish();
    };

    recognition.start();
  } catch {
    callbacks.onError('failed');
    finish();
  }

  return () => {
    try {
      recognition?.stop();
    } catch {
      // Ignore cleanup errors on already-stopped recognition instances
    }
    finish();
  };
}

// Retained utterance array prevents Chrome garbage collection from freezing speech mid-sentence
let activeSpeechToken = 0;
let activeUtterances: SpeechSynthesisUtterance[] = [];
let startDelayTimer: number | null = null;

export function stopSpeaking(): void {
  activeSpeechToken++;
  if (startDelayTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(startDelayTimer);
    startDelayTimer = null;
  }
  if (activeUtterances.length > 0) {
    activeUtterances = [];
  }
  if (!isSpeechOutputSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore browser speechSynthesis cancel quirks
  }
}

export function speakText(
  text: string,
  lang: Lang,
  callbacks: {
    speed?: SpeechSpeed;
    onStart?: (voiceInfo: ActiveVoiceInfo | null) => void;
    onEnd?: () => void;
    onError?: () => void;
  } = {}
): void {
  if (!isSpeechOutputSupported()) {
    callbacks.onError?.();
    return;
  }

  const prepared = prepareTextForSpeech(text, lang);
  const chunks = splitTextIntoSpeechChunks(prepared, 300);
  if (chunks.length === 0) {
    callbacks.onEnd?.();
    return;
  }

  const synth = window.speechSynthesis;
  const wasBusy = Boolean(synth.speaking || synth.pending);
  stopSpeaking();
  const token = activeSpeechToken;

  const beginQueue = () => {
    void getAvailableVoicesAsync(450)
      .then((voices) => {
        if (token !== activeSpeechToken) return;

        const chosenVoice = pickVoiceForLang(lang, voices);
        const locale = chosenVoice?.lang || getSpeechLocale(lang);
        const isNatural = Boolean(
          chosenVoice && /natural|neural|google/i.test(chosenVoice.name)
        );
        const voiceInfo: ActiveVoiceInfo | null = chosenVoice
          ? { name: chosenVoice.name, lang: chosenVoice.lang, isNatural }
          : null;

        const speedMultiplier = callbacks.speed ?? 1.0;
        const baseRate = lang === 'kn' ? (isNatural ? 0.98 : 0.95) : 0.99;
        const finalRate = Number(Math.min(1.25, Math.max(0.75, baseRate * speedMultiplier)).toFixed(2));

        // Pre-queue all sentence chunks into the browser audio pipeline for smooth, zero-stutter transitions
        activeUtterances = chunks.map((chunk, idx) => {
          const utter = new SpeechSynthesisUtterance(chunk);
          utter.lang = locale;
          utter.pitch = 1.0;
          utter.rate = finalRate;
          if (chosenVoice) {
            utter.voice = chosenVoice;
          }

          if (idx === chunks.length - 1) {
            utter.onend = () => {
              if (token !== activeSpeechToken) return;
              activeUtterances = [];
              callbacks.onEnd?.();
            };
          }

          utter.onerror = (ev) => {
            if (token !== activeSpeechToken) return;
            const errType = (ev as SpeechSynthesisErrorEvent).error;
            if (errType === 'canceled' || errType === 'interrupted') return;
            activeUtterances = [];
            callbacks.onEnd?.();
          };

          return utter;
        });

        callbacks.onStart?.(voiceInfo);

        for (const utter of activeUtterances) {
          if (token !== activeSpeechToken) return;
          synth.speak(utter);
        }
      })
      .catch(() => {
        if (token === activeSpeechToken) {
          activeUtterances = [];
          callbacks.onError?.();
        }
      });
  };

  if (wasBusy && typeof window !== 'undefined') {
    startDelayTimer = window.setTimeout(() => {
      startDelayTimer = null;
      if (token === activeSpeechToken) beginQueue();
    }, 35);
  } else {
    beginQueue();
  }
}