import type { VerifiedLegalMeta } from './types';

export const BSA_EVIDENCE_META: VerifiedLegalMeta = {
  officialSourceName: 'India Code — Bharatiya Sakshya Adhiniyam, 2023 (Section 63)',
  officialUrl: 'https://indiacode.gov.in/handle/123456789/496549',
  effectiveFrom: '2024-07-01',
  lastVerifiedDate: '2026-12-17'
};

export const BSA_ADMISSIBILITY_CAVEAT = {
  kn: 'ಕಡ್ಡಾಯ ಕಾನೂನು ಎಚ್ಚರಿಕೆ: ಬ್ರೌಸರ್‌ನಲ್ಲಿ SHA-256 ಹ್ಯಾಶ್ (Hash) ರಚಿಸಿದ ಮಾತ್ರಕ್ಕೆ ಆ ದಾಖಲೆಯು ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಸಾಬೀತಾಗುವುದಿಲ್ಲ ಅಥವಾ ಸ್ವೀಕಾರಾರ್ಹವಾಗುವುದಿಲ್ಲ. ಇದು ಕೇವಲ ಇಂದಿನ ಸಮಯದಲ್ಲಿ ಫೈಲ್ ಬದಲಾಗಿಲ್ಲ ಎಂಬ ಡಿಜಿಟಲ್ ಗುರುತನ್ನು (Integrity Fingerprint) ನೀಡುತ್ತದೆ. ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಸಲ್ಲಿಸಲು BSA ಸೆಕ್ಷನ್ 63 ರ ಶೆಡ್ಯೂಲ್ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ಮೂಲ ಸಾಧನದ ವಿವರ ಕಡ್ಡಾಯ.',
  en: 'MANDATORY LEGAL CAVEAT: Generating a SHA-256 hash in your browser does NOT automatically prove authenticity or guarantee court admissibility. It only records a point-in-time integrity fingerprint. Court admissibility requires formal compliance with Section 63 of the Bharatiya Sakshya Adhiniyam, 2023 and its Schedule certificate.'
} as const;

export const BSA_CHECKLIST_ITEMS = [
  {
    id: 'original-device',
    kn: 'ಮೂಲ ಸಾಧನ (ಫೋನ್ / ಲ್ಯಾಪ್‌ಟಾಪ್ / CCTV DVR) ಸುರಕ್ಷಿತವಾಗಿದೆ ಮತ್ತು ಅದರಲ್ಲಿನ ಮೂಲ ಸಂದೇಶ/ಫೈಲ್ ಅಳಿಸಿಲ್ಲ',
    en: 'Original source device (phone / laptop / CCTV DVR) is preserved and original message/file has not been deleted'
  },
  {
    id: 'unedited-copy',
    kn: 'ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳನ್ನು ಕ್ರಾಪ್/ಎಡಿಟ್ ಮಾಡಿಲ್ಲ; ಕಳುಹಿಸಿದವರ ಫೋನ್ ನಂಬರ್ (ಕೇವಲ ಸೇವ್ ಮಾಡಿದ ಹೆಸರಲ್ಲ) ಮತ್ತು ದಿನಾಂಕ-ಸಮಯ ಸ್ಪಷ್ಟವಾಗಿ ಕಾಣುತ್ತದೆ',
    en: 'Screenshots are unedited; sender’s actual phone number (not just saved contact name) and date/time stamps are visible'
  },
  {
    id: 'full-export',
    kn: 'WhatsApp "Export Chat" (.txt + media) ಅಥವಾ ಇಮೇಲ್‌ನ ಪೂರ್ಣ ಮೂಲ ಹೆಡರ್ (.eml/.pdf) ಉಳಿಸಿಕೊಳ್ಳಲಾಗಿದೆ',
    en: 'Full WhatsApp chat export (.txt + media) or complete email with original headers (.eml/.pdf) is saved'
  },
  {
    id: 'device-details',
    kn: 'ಸಾಧನದ ವಿವರ (ಮಾಡೆಲ್, IMEI / ಸೀರಿಯಲ್ ನಂಬರ್, OS, ಮಾಲೀಕರ ಹೆಸರು ಮತ್ತು ಪ್ರಿಂಟ್/ಕಾಪಿ ತೆಗೆದ ದಿನಾಂಕ) ಬರೆದಿಟ್ಟುಕೊಳ್ಳಲಾಗಿದೆ',
    en: 'Device details recorded (Model, IMEI/Serial No., OS, lawful owner name, and exact date/time output was extracted)'
  },
  {
    id: 'schedule-cert',
    kn: 'BSA Sec. 63(4) ಶೆಡ್ಯೂಲ್ ಪ್ರಮಾಣಪತ್ರ (Part A: ಸಾಧನದ ಉಸ್ತುವಾರಿ ವ್ಯಕ್ತಿ + Part B: ತಜ್ಞರ ದೃಢೀಕರಣ ಹಾಗೂ ಹ್ಯಾಶ್ ಮೌಲ್ಯ) ಸಿದ್ಧತೆಗೆ ವಕೀಲರ ಸಲಹೆ ಪಡೆಯುವ ಅರಿವಿದೆ',
    en: 'Prepared to execute the BSA Sec. 63(4) Schedule Certificate (Part A by person in charge + Part B by expert with hash value) with advocate guidance'
  }
] as const;