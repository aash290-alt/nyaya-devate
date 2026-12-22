export const WA_EXHIBIT_META = {
  officialSourceName:
    'India Code — Bharatiya Sakshya Adhiniyam, 2023 (Section 63 & Schedule Part A / Part B Certificate)',
  officialUrl: 'https://indiacode.gov.in/handle/123456789/496549',
  lastVerifiedDate: '2026-12-17',
  jurisdiction: 'All India (Effective 01 July 2024 — Replaces Sec. 65B of the Indian Evidence Act, 1872)'
};

export interface ParsedWaMessage {
  index: number;
  timestamp: string;
  sender: string;
  text: string;
  isSystem: boolean;
}

// Matches common Android ("12/08/2026, 10:15 am - Name: Msg") and iOS ("[12/08/2026, 10:15:30 AM] Name: Msg") exports
const ANDROID_LINE_RE =
  /^(\d{1,2}\/\d{1,2}\/\d{2,4},\s+\d{1,2}:\d{2}(?::\d{2})?(?:\s?[apAP][mM])?)\s+-\s+(.*)$/;
const IOS_LINE_RE =
  /^\[(\d{1,2}\/\d{1,2}\/\d{2,4},\s+\d{1,2}:\d{2}(?::\d{2})?(?:\s?[apAP][mM])?)\]\s+(.*)$/;

export function parseWhatsAppExport(rawText: string): ParsedWaMessage[] {
  const normalized = rawText.replace(/\r\n/g, '\n').replace(/\u200e|\u202f/g, ' ');
  const lines = normalized.split('\n');
  const messages: ParsedWaMessage[] = [];

  for (const rawLine of lines) {
    const line = rawLine.trimEnd();
    if (!line.trim()) continue;

    const match = line.match(ANDROID_LINE_RE) || line.match(IOS_LINE_RE);
    if (match) {
      const timestamp = match[1].trim();
      const body = match[2];
      const colonIdx = body.indexOf(': ');

      if (colonIdx > 0) {
        messages.push({
          index: messages.length + 1,
          timestamp,
          sender: body.slice(0, colonIdx).trim(),
          text: body.slice(colonIdx + 2).trim(),
          isSystem: false
        });
      } else {
        messages.push({
          index: messages.length + 1,
          timestamp,
          sender: 'System',
          text: body.trim(),
          isSystem: true
        });
      }
    } else if (messages.length > 0) {
      // Continuation line of the previous multi-line message
      const prev = messages[messages.length - 1];
      prev.text = `${prev.text}\n${line.trim()}`;
    }
  }

  return messages;
}

export const WA_EXHIBIT_CHECKLIST = [
  {
    kn: 'ಮೂಲ ಫೋನ್‌ನಲ್ಲಿರುವ WhatsApp ಚಾಟ್ ಅನ್ನು ಅಳಿಸಬೇಡಿ — ನ್ಯಾಯಾಲಯ ಕೇಳಿದಾಗ ಮೂಲ ಸಾಧನ ಹಾಜರುಪಡಿಸಬೇಕಾಗಬಹುದು',
    en: 'Do NOT delete the original WhatsApp chat on the source phone — the original device may be required for inspection'
  },
  {
    kn: 'ಪ್ರತಿ ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ನಲ್ಲಿ ಕಳುಹಿಸಿದವರ ಹೆಸರಿನ ಬದಲು ಅವರ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ (+91...) ಕಾಣುವಂತೆ ಕಾಂಟ್ಯಾಕ್ಟ್ ಹೆಸರು ತಾತ್ಕಾಲಿಕವಾಗಿ ತೆಗೆದು ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ತೆಗೆಯಿರಿ',
    en: 'Capture screenshots showing the actual phone number (+91...) rather than a saved contact nickname'
  },
  {
    kn: 'WhatsApp "Export Chat (Without Media / Include Media)" .txt ಫೈಲ್ ಅನ್ನು ಮೂಲ ರೂಪದಲ್ಲೇ ಸುರಕ್ಷಿತವಾಗಿಡಿ',
    en: 'Preserve the unmodified WhatsApp Export Chat (.txt) file as exported from the device'
  },
  {
    kn: 'BSA ಸೆಕ್ಷನ್ 63(4) ಪ್ರಮಾಣಪತ್ರ (Schedule Part A — ಅರ್ಜಿದಾರರ ಘೋಷಣೆ & Part B — ತಜ್ಞರ ದೃಢೀಕರಣ) ವಕೀಲರ ಮೂಲಕ ಸಿದ್ಧಪಡಿಸಿ',
    en: 'Prepare the mandatory BSA Sec. 63(4) Certificate (Schedule Part A by party & Part B by expert) with counsel'
  },
  {
    kn: 'ಯಾವುದೇ ಸಂದೇಶವನ್ನು ಎಡಿಟ್ ಮಾಡಬೇಡಿ ಅಥವಾ ಆಯ್ದ ಭಾಗಗಳನ್ನು ಮಾತ್ರ ತಿರುಚಬೇಡಿ — ಪೂರ್ಣ ಸಂದರ್ಭ (Context) ಉಳಿಸಿಕೊಳ್ಳಿ',
    en: 'Never edit or alter exported timestamps/messages — preserve complete chronological context'
  }
] as const;

export const WA_EXHIBIT_FIVE_QUESTIONS = [
  {
    id: 1,
    qKn: '1. ಕಾನೂನು ಏನು ಹೇಳುತ್ತದೆ?',
    qEn: '1. What does the law say?',
    aKn: 'ಭಾರತೀಯ ಸಾಕ್ಷ್ಯ ಅಧಿನಿಯಮ, 2023 (BSA) ಸೆಕ್ಷನ್ 63 ರ ಅಡಿ, WhatsApp ಚಾಟ್, ಇಮೇಲ್, PDF ಅಥವಾ ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ನಂತಹ ವಿದ್ಯುನ್ಮಾನ ದಾಖಲೆಗಳನ್ನು (Electronic Records) ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಸಾಕ್ಷ್ಯವಾಗಿ ಸಲ್ಲಿಸಲು ಸೆಕ್ಷನ್ 63(4) ರ ಪ್ರಮಾಣಪತ್ರ (Certificate) ಕಡ್ಡಾಯವಾಗಿದೆ.',
    aEn: 'Under Section 63 of the Bharatiya Sakshya Adhiniyam, 2023 (BSA), electronic records such as WhatsApp chats, emails, and printouts require a statutory certificate under Sec. 63(4) to be admissible as secondary electronic evidence in court.'
  },
  {
    id: 2,
    qKn: '2. ಅಧಿಕೃತ ಮೂಲ ಎಲ್ಲಿದೆ?',
    qEn: '2. Where does it come from?',
    aKn: 'ಭಾರತ ಸರ್ಕಾರದ India Code ಪೋರ್ಟಲ್‌ನಲ್ಲಿರುವ Bharatiya Sakshya Adhiniyam, 2023 (ಸೆಕ್ಷನ್ 63 ಮತ್ತು ಅನುಸೂಚಿ — Schedule Part A & Part B).',
    aEn: 'Bharatiya Sakshya Adhiniyam, 2023 (Section 63 and the Schedule containing Part A & Part B Certificate formats) on India Code.'
  },
  {
    id: 3,
    qKn: '3. ಇದು ಈಗ ಮತ್ತು ಇಲ್ಲಿ ಅನ್ವಯಿಸುತ್ತದೆಯೇ?',
    qEn: '3. Is it current and applicable here?',
    aKn: 'ಹೌದು. ಜುಲೈ 1, 2024 ರಿಂದ ಹಳೆಯ Indian Evidence Act ಸೆಕ್ಷನ್ 65B ಬದಲಿಗೆ BSA ಸೆಕ್ಷನ್ 63 ಜಾರಿಯಲ್ಲಿದೆ. ವಿಶೇಷವಾಗಿ BSA ಅನುಸೂಚಿಯಲ್ಲಿ Part A (ದಾಖಲೆ ಸಲ್ಲಿಸುವವರ ಭಾಗ) ಮತ್ತು Part B (ತಜ್ಞರ ಭಾಗ + ಹ್ಯಾಶ್ ಮೌಲ್ಯ) ಎರಡನ್ನೂ ಸೇರಿಸಲಾಗಿದೆ.',
    aEn: 'Yes. Effective 1 July 2024, BSA Sec. 63 replaced Sec. 65B of the Indian Evidence Act, 1872. Notably, the BSA Schedule mandates both Part A (by the person in control of the device) and Part B (by an expert, including hash value).'
  },
  {
    id: 4,
    qKn: '4. ಪ್ರಮುಖ ಮಿತಿಗಳು ಮತ್ತು ಎಚ್ಚರಿಕೆಗಳು ಏನು?',
    qEn: '4. What are the key limitations and legal risks?',
    aKn: '• SHA-256 ಹ್ಯಾಶ್ ಮೌಲ್ಯ ಅಥವಾ ಈ ಅನೆಕ್ಸರ್ PDF ಒಂದೇ ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಸ್ವಯಂಚಾಲಿತ ಸಾಕ್ಷ್ಯ ಸ್ವೀಕಾರಾರ್ಹತೆ (Automatic Admissibility) ನೀಡುವುದಿಲ್ಲ.\n• ಹ್ಯಾಶ್ ಕೇವಲ ಫೈಲ್ ಬದಲಾಗಿಲ್ಲ (Integrity) ಎಂಬುದನ್ನು ತೋರಿಸುತ್ತದೆ; ಆದರೆ ಸೆಕ್ಷನ್ 63(4) ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ನ್ಯಾಯಾಲಯದ ಪರಿಶೀಲನೆ ಅತ್ಯಗತ್ಯ.\n• ಫೋನ್ ಕಳೆದುಹೋದರೆ ಅಥವಾ ಚಾಟ್ ಅಳಿಸಿದರೆ ಸಾಕ್ಷ್ಯ ಸಾಬೀತುಪಡಿಸುವುದು ಕಷ್ಟವಾಗುತ್ತದೆ.',
    aEn: '• A SHA-256 hash or formatted Annexure PDF does NOT grant automatic court admissibility.\n• The hash only demonstrates file integrity; a signed BSA Sec. 63(4) certificate and judicial scrutiny remain mandatory.\n• Deleting the source chat or losing the original device can severely weaken evidentiary value.'
  },
  {
    id: 5,
    qKn: '5. ಮುಂದಿನ ಸರಿಯಾದ ಹೆಜ್ಜೆ ಏನು?',
    qEn: '5. What is the next appropriate step?',
    aKn: 'ಈ ಸಾಧನದಲ್ಲಿ ನಿಮ್ಮ WhatsApp .txt ಚಾಟ್‌ನ ಕ್ರಮಬದ್ಧ ಅನೆಕ್ಸರ್ PDF ಮತ್ತು SHA-256 ಹ್ಯಾಶ್ ತಯಾರಿಸಿಕೊಳ್ಳಿ. ಅದರ ಜೊತೆಗೆ ಮೂಲ .txt ಫೈಲ್ ಮತ್ತು ಫೋನ್ ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳನ್ನು ವಕೀಲರಿಗೆ ನೀಡಿ BSA Sec. 63(4) ಪ್ರಮಾಣಪತ್ರ ಸಿದ್ಧಪಡಿಸಿಕೊಳ್ಳಿ.',
    aEn: 'Use this utility to generate a clean, numbered Annexure PDF and local SHA-256 hash of your WhatsApp .txt export. Hand over the PDF, untouched .txt file, and phone screenshots to your advocate to complete the BSA Sec. 63(4) certificate.'
  }
] as const;