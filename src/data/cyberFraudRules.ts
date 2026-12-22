import type { VerifiedLegalMeta } from './types';

export interface CyberRedFlag {
  id: string;
  weight: number;
  labelKn: string;
  labelEn: string;
}

export const CYBER_META: VerifiedLegalMeta = {
  officialSourceName: 'National Cyber Crime Reporting Portal (MHA — 1930)',
  officialUrl: 'https://cybercrime.gov.in',
  effectiveFrom: '2021-01-01',
  lastVerifiedDate: '2026-12-17'
};

export const GOLDEN_HOUR_STEPS = [
  {
    step: 1,
    kn: 'ತಕ್ಷಣ 1930 ಕ್ಕೆ ಕರೆ ಮಾಡಿ (0–2 ಗಂಟೆ ಗೋಲ್ಡನ್ ಅವರ್): ಬ್ಯಾಂಕ್ ಖಾತೆ/UPI ವಂಚನೆಯಾದ ತಕ್ಷಣ ಕರೆ ಮಾಡಿದರೆ ವಂಚಕರ ಖಾತೆಯಲ್ಲಿರುವ ಹಣ ಫ್ರೀಜ್ ಮಾಡುವ ಸಾಧ್ಯತೆ ಹೆಚ್ಚು.',
    en: 'Call 1930 immediately (0–2 Hour Golden Hour): Rapid reporting helps the CFCFRMS system freeze defrauded funds across beneficiary bank accounts.'
  },
  {
    step: 2,
    kn: 'cybercrime.gov.in ನಲ್ಲಿ ಲಿಖಿತ ದೂರು ದಾಖಲಿಸಿ: ದೂರು ಸಂಖ್ಯೆ (Acknowledgement Number) ಮತ್ತು PDF ಪ್ರತಿಯನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಇಟ್ಟುಕೊಳ್ಳಿ.',
    en: 'Register formal complaint at cybercrime.gov.in and download your official Acknowledgement PDF.'
  },
  {
    step: 3,
    kn: 'ನಿಮ್ಮ ಬ್ಯಾಂಕ್‌ಗೆ 3 ಕೆಲಸದ ದಿನಗಳೊಳಗೆ ತಿಳಿಸಿ: ಕಾರ್ಡ್/UPI ಬ್ಲಾಕ್ ಮಾಡಿ ಮತ್ತು RBI ಸುತ್ತೋಲೆಯಡಿ ಅನಧಿಕೃತ ವಹಿವಾಟಿನ ಲಿಖಿತ ದೂರು (UTR/Transaction ID ಸಹಿತ) ನೀಡಿ.',
    en: 'Notify your bank within 3 working days: Block compromised UPI/cards and submit a written dispute citing UTR/Transaction ID under RBI customer liability norms.'
  },
  {
    step: 4,
    kn: 'ಸಾಕ್ಷ್ಯ ಅಳಿಸಬೇಡಿ: ವಂಚಕರ ಫೋನ್ ಸಂಖ್ಯೆ, WhatsApp ಚಾಟ್, SMS, ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್ ಮತ್ತು ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳನ್ನು ಮೂಲ ಫೋನ್‌ನಲ್ಲೇ ಉಳಿಸಿ.',
    en: 'Preserve all evidence untouched: Keep caller numbers, SMS alerts, WhatsApp chats, UTR receipts, and bank statements on the original device.'
  }
] as const;

export const FAKE_SUMMONS_RED_FLAGS: readonly CyberRedFlag[] = [
  {
    id: 'video-arrest',
    weight: 4,
    labelKn: 'WhatsApp / Skype ವಿಡಿಯೋ ಕರೆಯಲ್ಲಿ CBI, ED, TRAI, Customs ಅಥವಾ ಪೊಲೀಸ್ ಎಂದು ಹೇಳಿ "Digital Arrest" ಬೆದರಿಕೆ ಹಾಕಿದ್ದಾರೆ',
    labelEn: 'Caller on WhatsApp/Skype video claims to be CBI/ED/TRAI/Customs/Police and threatens "Digital Arrest"'
  },
  {
    id: 'money-verify',
    weight: 4,
    labelKn: '"RBI / Supreme Court / ಸರ್ಕಾರಿ ಖಾತೆಗೆ" ಹಣ ವರ್ಗಾಯಿಸಿದರೆ ಪರಿಶೀಲಿಸಿ ವಾಪಸ್ ಕೊಡುತ್ತೇವೆ ಎಂದು ಕೇಳಿದ್ದಾರೆ',
    labelEn: 'Asked to transfer money to an "RBI / Supreme Court / Secret Verification Account" to prove innocence'
  },
  {
    id: 'stay-on-cam',
    weight: 3,
    labelKn: 'ಕುಟುಂಬದವರಿಗೆ ಅಥವಾ ಬ್ಯಾಂಕ್ ಸಿಬ್ಬಂದಿಗೆ ಹೇಳಬಾರದು ಮತ್ತು ಕ್ಯಾಮೆರಾ ಮುಂದೆಯೇ ಇರಬೇಕು ಎಂದು ಒತ್ತಾಯಿಸಿದ್ದಾರೆ',
    labelEn: 'Ordered not to tell family or bank staff and forced to stay continuously on video camera'
  },
  {
    id: 'whatsapp-warrant',
    weight: 3,
    labelKn: 'WhatsApp ನಲ್ಲಿ "Arrest Warrant" ಅಥವಾ "Court Notice" PDF ಕಳುಹಿಸಿದ್ದು, ಅದರಲ್ಲಿ ಪರಿಶೀಲಿಸಬಹುದಾದ eCourts CNR ಸಂಖ್ಯೆ ಇಲ್ಲ',
    labelEn: 'Sent an "Arrest Warrant" or "Court Notice" PDF via WhatsApp without a verifiable eCourts CNR number'
  },
  {
    id: 'urgent-upi-link',
    weight: 2,
    labelKn: 'ಪಾರ್ಸೆಲ್/ಸಿಮ್ ಬ್ಲಾಕ್/ವಿದ್ಯುತ್ ಬಿಲ್ ನೆಪ ಹೇಳಿ ತಕ್ಷಣ APK ಫೈಲ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಲು ಅಥವಾ UPI PIN ಹಾಕಲು ಹೇಳಿದ್ದಾರೆ',
    labelEn: 'Cited courier/SIM-block/bill disconnection and urged installing an APK file or entering UPI PIN'
  }
] as const;

export interface ScamAssessment {
  score: number;
  level: 'LOW' | 'SUSPICIOUS' | 'CRITICAL_SCAM';
  verdictKn: string;
  verdictEn: string;
}

export function assessFakeSummonsRisk(selectedFlagIds: string[]): ScamAssessment {
  const unique = new Set(selectedFlagIds);
  let score = 0;
  for (const f of FAKE_SUMMONS_RED_FLAGS) {
    if (unique.has(f.id)) score += f.weight;
  }

  if (score >= 4) {
    return {
      score,
      level: 'CRITICAL_SCAM',
      verdictKn:
        'ಅತಿ ಗಂಭೀರ ವಂಚನೆ (SCAM ALERT)! ಭಾರತೀಯ ಕಾನೂನಿನಲ್ಲಿ "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ಎಂಬ ವ್ಯವಸ್ಥೆಯೇ ಇಲ್ಲ. ಯಾವುದೇ ಪೊಲೀಸ್, CBI, RBI ಅಥವಾ ನ್ಯಾಯಾಲಯ ಹಣ ವರ್ಗಾಯಿಸಲು ಕೇಳುವುದಿಲ್ಲ. ತಕ್ಷಣ ಕರೆ ಕಟ್ ಮಾಡಿ, ಹಣ ಕಳುಹಿಸಬೇಡಿ ಮತ್ತು 1930 ಗೆ ದೂರು ನೀಡಿ.',
      verdictEn:
        'CRITICAL SCAM ALERT! Indian law has NO concept of "Digital Arrest". No police agency, CBI, ED, RBI, or Court ever asks you to transfer money to verify innocence. Disconnect immediately, do NOT pay, and report on 1930.'
    };
  }
  if (score >= 2) {
    return {
      score,
      level: 'SUSPICIOUS',
      verdictKn:
        'ಸಂಶಯಾಸ್ಪದ ಲಕ್ಷಣಗಳಿವೆ! ಯಾವುದೇ ಲಿಂಕ್ ಒತ್ತಬೇಡಿ ಅಥವಾ OTP/UPI PIN ಹಂಚಿಕೊಳ್ಳಬೇಡಿ. ನಿಜವಾದ ನ್ಯಾಯಾಲಯದ ಪ್ರಕರಣವಿದ್ದರೆ services.ecourts.gov.in ನಲ್ಲಿ CNR ಸಂಖ್ಯೆಯಿಂದ ಮಾತ್ರ ಪರಿಶೀಲಿಸಿ.',
      verdictEn:
        'Suspicious signs detected! Do not click unknown links, install APKs, or share OTP/UPI PIN. Genuine court cases can be independently checked via CNR number on services.ecourts.gov.in.'
    };
  }
  return {
    score,
    level: 'LOW',
    verdictKn:
      'ಯಾವುದೇ ವಂಚನೆಯ ಲಕ್ಷಣಗಳನ್ನು ಆಯ್ಕೆ ಮಾಡಿಲ್ಲ. ಆದರೂ ಅಪರಿಚಿತ ಕರೆಗಳಲ್ಲಿ ವೈಯಕ್ತಿಕ ದಾಖಲೆ ಅಥವಾ ಹಣ ಹಂಚಿಕೊಳ್ಳುವ ಮುನ್ನ ಅಧಿಕೃತ ಮೂಲದಿಂದ ಪರಿಶೀಲಿಸಿ.',
    verdictEn:
      'No red flags selected. Still, always verify unknown legal calls independently through official police stations or eCourts before sharing personal details.'
  };
}