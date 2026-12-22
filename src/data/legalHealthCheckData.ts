import type { Lang } from '../i18n/config';
import type { ToolId } from '../tools/ToolsHub';
import type { WizardId } from '../wizards/types';
import type { Phase2ModuleId } from '../phase2/Phase2Hub';

export type HealthPillarId = 'property' | 'succession' | 'finance' | 'cyber' | 'family';
export type HealthAnswer = 'yes' | 'partial' | 'no' | 'na';

export type HealthActionTarget =
  | { kind: 'wizard'; id: WizardId; labelKn: string; labelEn: string }
  | { kind: 'tool'; id: ToolId; labelKn: string; labelEn: string }
  | { kind: 'kit'; id: Phase2ModuleId; labelKn: string; labelEn: string }
  | { kind: 'vault'; labelKn: string; labelEn: string };

export interface HealthPillarMeta {
  id: HealthPillarId;
  titleKn: string;
  titleEn: string;
  maxPoints: number;
}

export interface HealthQuestion {
  id: string;
  pillar: HealthPillarId;
  weight: number;
  questionKn: string;
  questionEn: string;
  whyKn: string;
  whyEn: string;
  lawNote: string;
  action: HealthActionTarget;
}

export interface PillarScoreSummary {
  pillar: HealthPillarMeta;
  answeredCount: number;
  applicableCount: number;
  scorePercent: number | null;
}

export interface HealthGapItem {
  question: HealthQuestion;
  answer: 'no' | 'partial';
  priority: 'HIGH' | 'MEDIUM';
}

export interface LegalHealthEvaluation {
  answeredCount: number;
  applicableCount: number;
  totalQuestions: number;
  score: number | null;
  band: 'PENDING' | 'STRONG' | 'MODERATE' | 'AT_RISK' | 'CRITICAL';
  pillars: PillarScoreSummary[];
  gaps: HealthGapItem[];
}

export const HEALTH_PILLARS: readonly HealthPillarMeta[] = [
  { id: 'property', titleKn: 'ಆಸ್ತಿ & ಖಾತಾ ಸುರಕ್ಷತೆ', titleEn: 'Property & Khata Safety', maxPoints: 25 },
  { id: 'succession', titleKn: 'ಉತ್ತರಾಧಿಕಾರ & ನಾಮಿನಿ', titleEn: 'Succession & Nomination', maxPoints: 25 },
  { id: 'finance', titleKn: 'ಬಾಡಿಗೆ & ಹಣಕಾಸು ಒಪ್ಪಂದ', titleEn: 'Rental & Money Agreements', maxPoints: 20 },
  { id: 'cyber', titleKn: 'ಸೈಬರ್ & ಡಿಜಿಟಲ್ ರಕ್ಷಣೆ', titleEn: 'Cyber & Digital Evidence', maxPoints: 15 },
  { id: 'family', titleKn: 'ಕುಟುಂಬ ದಾಖಲೆ & ಸಿದ್ಧತೆ', titleEn: 'Family Records & Readiness', maxPoints: 15 }
] as const;

export const LEGAL_HEALTH_QUESTIONS: readonly HealthQuestion[] = [
  {
    id: 'prop-ekhata',
    pillar: 'property',
    weight: 9,
    questionKn: 'ನಿಮ್ಮ ಮನೆ/ನಿವೇಶನದ ಅಂತಿಮ e-Khata (e-Aasthi / e-Swathu) ಅಥವಾ ಪಹಣಿ (RTC) ಈಗಿನ ಮಾಲೀಕರ ಹೆಸರಿನಲ್ಲಿಯೇ ಇದೆಯೇ?',
    questionEn: 'Is the Final e-Khata (e-Aasthi / e-Swathu) or RTC currently updated in the exact owner name?',
    whyKn: 'ಕರ್ನಾಟಕದಲ್ಲಿ Kaveri 2.0 ನೋಂದಣಿ, ಮಾರಾಟ ಅಥವಾ ಬ್ಯಾಂಕ್ ಸಾಲಕ್ಕೆ ಅಂತಿಮ e-Khata ಮತ್ತು ಹೆಸರು ಹೊಂದಾಣಿಕೆ ಕಡ್ಡಾಯವಾಗಿದೆ.',
    whyEn: 'In Karnataka, a verified Final e-Khata matching the registered title deed is mandatory for Kaveri 2.0 registration and loans.',
    lawNote: 'Karnataka e-Aasthi / e-Swathu & KLR Act',
    action: {
      kind: 'kit',
      id: 'ka-property',
      labelKn: 'ಕರ್ನಾಟಕ ಆಸ್ತಿ ಡಿಕೋಡರ್ ತೆರೆಯಿರಿ',
      labelEn: 'Open Karnataka Property Decoder'
    }
  },
  {
    id: 'prop-ec',
    pillar: 'property',
    weight: 8,
    questionKn: 'ಕಳೆದ 1–2 ವರ್ಷದಲ್ಲಿ Kaveri 2.0 ಮೂಲಕ ಋಣಭಾರ ಪತ್ರ (EC) ಪರಿಶೀಲಿಸಿ, ಮೂಲ ಕ್ರಯಪತ್ರ ಸುರಕ್ಷಿತವಾಗಿ ಇಟ್ಟಿದ್ದೀರಾ?',
    questionEn: 'Have you checked the Encumbrance Certificate (EC) recently and secured your original title deeds?',
    whyKn: 'ನಿಯಮಿತ EC ಪರಿಶೀಲನೆಯಿಂದ ಅಕ್ರಮ ಅಡಮಾನ, ನಕಲಿ ಕ್ರಯ ಅಥವಾ ತಪ್ಪು ದಾಖಲಾತಿಗಳನ್ನು ಮುಂಚಿತವಾಗಿ ಪತ್ತೆಹಚ್ಚಬಹುದು.',
    whyEn: 'Periodic EC verification detects unauthorized mortgages, forged deeds, or clerical title entries early.',
    lawNote: 'Registration Act, 1908 • Kaveri 2.0',
    action: {
      kind: 'kit',
      id: 'ka-property',
      labelKn: '25-ಪಾಯಿಂಟ್ ಆಸ್ತಿ ರಿಸ್ಕ್ ಪರಿಶೀಲಿಸಿ',
      labelEn: 'Check 25-Point Property Risk'
    }
  },
  {
    id: 'prop-pauthi',
    pillar: 'property',
    weight: 8,
    questionKn: 'ಮೃತ ಹಿರಿಯರ ಹೆಸರಿನಲ್ಲಿರುವ ಕುಟುಂಬದ ಆಸ್ತಿಗಳಿಗೆ ಪೌತಿ ಖಾತಾ (Inheritance Mutation) ವರ್ಗಾವಣೆ ಪೂರ್ಣಗೊಂಡಿದೆಯೇ?',
    questionEn: 'Has Pauthi Khata (inheritance mutation) been completed for any property still in a deceased elder’s name?',
    whyKn: 'ಪೌತಿ ಖಾತಾ ವಿಳಂಬವಾದರೆ ಮುಂದಿನ ಪೀಳಿಗೆಯಲ್ಲಿ ವಂಶವೃಕ್ಷ, ಸಾಲ ಮತ್ತು ಮಾರಾಟದ ಸಮಯದಲ್ಲಿ ಗಂಭೀರ ಕಾನೂನು ಅಡೆತಡೆ ಎದುರಾಗುತ್ತದೆ.',
    whyEn: 'Delaying Pauthi Khata creates serious succession, loan, and sale hurdles across generations.',
    lawNote: 'KLR Act Sec. 128–129 • Pauthi Khata',
    action: {
      kind: 'wizard',
      id: 'pauthi-khata',
      labelKn: 'ಪೌತಿ ಖಾತಾ ಅರ್ಜಿ ಸಿದ್ಧಪಡಿಸಿ',
      labelEn: 'Draft Pauthi Khata Application'
    }
  },
  {
    id: 'succ-nominee',
    pillar: 'succession',
    weight: 9,
    questionKn: 'ನಿಮ್ಮ ಎಲ್ಲಾ ಬ್ಯಾಂಕ್ ಖಾತೆ, FD, ಲಾಕರ್, PF ಮತ್ತು ವಿಮೆಗಳಿಗೆ ನಾಮಿನಿ (ಹೊಸ ನಿಯಮದಂತೆ ಗರಿಷ್ಠ 4 ನಾಮಿನಿಗಳವರೆಗೆ) ಅಪ್‌ಡೇಟ್ ಆಗಿದೆಯೇ?',
    questionEn: 'Are nominations updated across all bank accounts, FDs, lockers, PF, and insurance (up to 4 nominees allowed for banks)?',
    whyKn: 'Banking Laws (Amendment) Act, 2025 (Nov 1, 2025 ರಿಂದ ಜಾರಿ) ಅಡಿ ಬ್ಯಾಂಕ್ ಖಾತೆ/ಲಾಕರ್‌ಗೆ 4 ನಾಮಿನಿಗಳವರೆಗೆ ಸೂಚಿಸಬಹುದು — ಇದರಿಂದ ತುರ್ತು ಕ್ಲೈಮ್ ಸುಲಭವಾಗುತ್ತದೆ.',
    whyEn: 'Under the Banking Laws (Amendment) Act, 2025 (effective Nov 1, 2025), depositors may register up to 4 nominees to avoid frozen family claims.',
    lawNote: 'Banking Laws (Amendment) Act, 2025',
    action: {
      kind: 'vault',
      labelKn: '.nyayavault ನಲ್ಲಿ ದಾಖಲೆ ಪಟ್ಟಿ ಇಡಿ',
      labelEn: 'Store Checklist in .nyayavault'
    }
  },
  {
    id: 'succ-will',
    pillar: 'succession',
    weight: 8,
    questionKn: 'ಸ್ವಯಾರ್ಜಿತ ಆಸ್ತಿಗೆ ಸ್ಪಷ್ಟ ಲಿಖಿತ ಉಯಿಲು (Simple Will) ಸಿದ್ಧಪಡಿಸಿದ್ದೀರಾ?',
    questionEn: 'Have you written a clear Simple Will for your self-acquired assets?',
    whyKn: 'ಬ್ಯಾಂಕ್ ನಾಮಿನಿ ಕೇವಲ ಹಣ ಸ್ವೀಕರಿಸುವ ಟ್ರಸ್ಟಿ ಮಾತ್ರ — ಕಾನೂನುಬದ್ಧ ಅಂತಿಮ ಮಾಲೀಕತ್ವಕ್ಕೆ ಸ್ಪಷ್ಟ ಉಯಿಲು ಅತ್ಯಂತ ಸುರಕ್ಷಿತ.',
    whyEn: 'A bank nominee is only a temporary trustee — a clear signed Will protects actual legal distribution of self-acquired assets.',
    lawNote: 'Indian Succession Act, 1925 Sec. 63',
    action: {
      kind: 'wizard',
      id: 'simple-will',
      labelKn: 'ಸರಳ ಉಯಿಲು ಕರಡು ರಚಿಸಿ',
      labelEn: 'Draft Simple Will'
    }
  },
  {
    id: 'succ-vault',
    pillar: 'succession',
    weight: 8,
    questionKn: 'ತುರ್ತು ಸಂದರ್ಭದಲ್ಲಿ ಕುಟುಂಬಕ್ಕೆ ಬೇಕಾಗುವ ದಾಖಲೆಗಳ ವಿವರವನ್ನು ಎನ್‌ಕ್ರಿಪ್ಟ್ ಮಾಡಿದ ಖಾಸಗಿ ಬ್ಯಾಕಪ್‌ನಲ್ಲಿ ಇಟ್ಟಿದ್ದೀರಾ?',
    questionEn: 'Do you keep an encrypted offline backup of critical family legal & asset records?',
    whyKn: 'ಫೋನ್ ಕಳೆದುಹೋದರೆ ಅಥವಾ ತುರ್ತು ಪರಿಸ್ಥಿತಿ ಬಂದರೆ, AES-256 ಎನ್‌ಕ್ರಿಪ್ಟ್ ಆದ `.nyayavault` ಬ್ಯಾಕಪ್ ಕುಟುಂಬಕ್ಕೆ ದೊಡ್ಡ ಆಸರೆಯಾಗುತ್ತದೆ.',
    whyEn: 'An AES-256 encrypted `.nyayavault` backup keeps critical case and document records safe without cloud exposure.',
    lawNote: 'DPDP Act, 2023 • Zero-Upload Privacy',
    action: {
      kind: 'vault',
      labelKn: '.nyayavault ತೆರೆಯಿರಿ',
      labelEn: 'Open .nyayavault'
    }
  },
  {
    id: 'fin-rental',
    pillar: 'finance',
    weight: 10,
    questionKn: 'ಬಾಡಿಗೆ ಮನೆ ಇದ್ದರೆ, ಡೆಪಾಸಿಟ್ ಮರುಪಾವತಿ, ಬಣ್ಣದ ವೆಚ್ಚ & ನೋಟಿಸ್ ಅವಧಿ ಸ್ಪಷ್ಟವಾಗಿರುವ ಲಿಖಿತ 11-ತಿಂಗಳ ಕರಾರು ಇದೆಯೇ?',
    questionEn: 'If renting, do you have a written 11-month agreement clearly stating security deposit refund, painting deductions & notice period?',
    whyKn: 'ಮೌಖಿಕ ಒಪ್ಪಂದ ಅಥವಾ ಅಸ್ಪಷ್ಟ ಷರತ್ತುಗಳು ಮನೆ ಖಾಲಿ ಮಾಡುವಾಗ ಡೆಪಾಸಿಟ್ ಕಡಿತದ ವಿವಾದಗಳಿಗೆ ಮುಖ್ಯ ಕಾರಣ.',
    whyEn: 'Verbal understandings or vague clauses are the primary cause of security-deposit disputes in Bengaluru and Karnataka.',
    lawNote: 'Transfer of Property Act & Karnataka Rent Rules',
    action: {
      kind: 'wizard',
      id: 'rental-11m',
      labelKn: '11-ತಿಂಗಳ ಬಾಡಿಗೆ ಕರಡು ರಚಿಸಿ',
      labelEn: 'Draft 11-Month Rental Agreement'
    }
  },
  {
    id: 'fin-loan',
    pillar: 'finance',
    weight: 10,
    questionKn: 'ಸ್ನೇಹಿತರು/ವ್ಯವಹಾರಕ್ಕೆ ಹಣ ನೀಡುವಾಗ ನಗದು ಬದಲು ಬ್ಯಾಂಕ್/UPI ವರ್ಗಾವಣೆ + ಲಿಖಿತ ದಾಖಲೆ ಅಥವಾ ಚೆಕ್ ಪುರಾವೆ ಇಟ್ಟುಕೊಳ್ಳುತ್ತೀರಾ?',
    questionEn: 'When lending money, do you avoid undocumented cash and keep bank/UPI proof with a written acknowledgment or cheque?',
    whyKn: 'ಕಾನೂನುಬದ್ಧ ದಾಖಲೆ ಇಲ್ಲದ ನಗದು ಸಾಲ ವಸೂಲಿ ಮಾಡುವುದು ಅತ್ಯಂತ ಕಷ್ಟ; ಬ್ಯಾಂಕ್ ವರ್ಗಾವಣೆ ಮತ್ತು 3 ವರ್ಷದ ಕಾಲಮಿತಿ ಪಾಲನೆ ನಿರ್ಣಾಯಕ.',
    whyEn: 'Unrecorded cash loans are extremely hard to recover in court; bank trail plus 3-year limitation awareness is essential.',
    lawNote: 'Limitation Act Art. 19 • NI Act Sec. 138',
    action: {
      kind: 'wizard',
      id: 'money-recovery',
      labelKn: 'ಹಣ ವಸೂಲಾತಿ ನೋಟಿಸ್ ನೋಡಿ',
      labelEn: 'Open Money Recovery Notice'
    }
  },
  {
    id: 'cyb-scam',
    pillar: 'cyber',
    weight: 8,
    questionKn: '"Digital Arrest" 100% ವಂಚನೆ ಮತ್ತು ಹಣ ಕಟ್ ಆದ 1 ಗಂಟೆಯೊಳಗೆ 1930 ಗೆ ಕರೆ ಮಾಡಬೇಕು ಎಂಬುದು ಮನೆಯ ಹಿರಿಯರಿಗೂ ಗೊತ್ತಿದೆಯೇ?',
    questionEn: 'Do all family members (especially elders) know that "Digital Arrest" is 100% fake and to dial 1930 within 1 hour of fraud?',
    whyKn: 'ಭಾರತದಲ್ಲಿ ಪೊಲೀಸ್/CBI/ಕೋರ್ಟ್ ಎಂದಿಗೂ ವಿಡಿಯೋ ಕರೆಯಲ್ಲಿ ಬಂಧಿಸುವುದಿಲ್ಲ; 1930 ಗೋಲ್ಡನ್ ಅವರ್ ಅರಿವು ಜೀವಮಾನದ ಉಳಿತಾಯ ಕಾಪಾಡುತ್ತದೆ.',
    whyEn: 'Police, CBI, or Courts never conduct video-call arrests; Golden Hour 1930 awareness protects life savings.',
    lawNote: 'BNS Sec. 318 • National Cyber Helpline 1930',
    action: {
      kind: 'tool',
      id: 'cyber-fraud',
      labelKn: 'ಸೈಬರ್ ವಂಚನೆ & ನಕಲಿ ಸಮನ್ಸ್ ಪರಿಶೀಲಕ',
      labelEn: 'Open Cyber Fraud Shield'
    }
  },
  {
    id: 'cyb-evidence',
    pillar: 'cyber',
    weight: 7,
    questionKn: 'ಪ್ರಮುಖ ಹಣಕಾಸು/ವ್ಯವಹಾರಿಕ WhatsApp ಚಾಟ್, ಇಮೇಲ್ ಮತ್ತು ರಸೀದಿಗಳನ್ನು ಮೂಲ ಫೈಲ್‌ನಲ್ಲಿ ಉಳಿಸಿಟ್ಟುಕೊಳ್ಳುತ್ತೀರಾ?',
    questionEn: 'Do you preserve important financial/dispute WhatsApp chats, emails, and receipts in original form rather than cropped screenshots?',
    whyKn: 'Bharatiya Sakshya Adhiniyam (BSA) Sec. 63(4)(c) ಪ್ರಕಾರ ಮೂಲ ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಫೈಲ್ & SHA-256 ಹ್ಯಾಶ್ ದಾಖಲೆ ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಸಾಕ್ಷ್ಯದ ವಿಶ್ವಾಸಾರ್ಹತೆ ಹೆಚ್ಚಿಸುತ್ತದೆ.',
    whyEn: 'Under BSA Sec. 63(4)(c), preserving original files and SHA-256 hashes strengthens admissibility in court.',
    lawNote: 'BSA, 2023 Sec. 63(4)(c)',
    action: {
      kind: 'tool',
      id: 'digital-evidence',
      labelKn: 'BSA Sec. 63 ಸಾಕ್ಷ್ಯ ಪ್ಯಾಕೇಜರ್ ತೆರೆಯಿರಿ',
      labelEn: 'Open BSA Sec. 63 Evidence Tool'
    }
  },
  {
    id: 'fam-ids',
    pillar: 'family',
    weight: 8,
    questionKn: 'ಆಧಾರ್, PAN, ಬ್ಯಾಂಕ್ ಖಾತೆ ಮತ್ತು ಆಸ್ತಿ ಪತ್ರಗಳಲ್ಲಿ ನಿಮ್ಮ ಹಾಗೂ ಕುಟುಂಬದವರ ಹೆಸರು/ಜನ್ಮದಿನಾಂಕ ಒಂದೇ ರೀತಿ (Mismatch ಇಲ್ಲದೆ) ಇದೆಯೇ?',
    questionEn: 'Do names and initials match consistently across Aadhaar, PAN, bank accounts, and property deeds?',
    whyKn: 'ಹೆಸರಿನ ಅಕ್ಷರ ವ್ಯತ್ಯಾಸ (Initial/Spelling mismatch) ಆಸ್ತಿ ನೋಂದಣಿ, ಪೌತಿ ಖಾತಾ, PF ಮತ್ತು ಬ್ಯಾಂಕ್ ಕ್ಲೈಮ್‌ಗಳನ್ನು ತಿಂಗಳುಗಟ್ಟಲೆ ತಡೆಹಿಡಿಯುತ್ತದೆ.',
    whyEn: 'Spelling or initial mismatches routinely stall property mutation, PF withdrawals, and insurance claims.',
    lawNote: 'KYC & Gazette / Affidavit Compliance',
    action: {
      kind: 'vault',
      labelKn: 'ದಾಖಲೆ ಚೆಕ್‌ಲಿಸ್ಟ್ ವಾಲ್ಟ್‌ನಲ್ಲಿ ಇಡಿ',
      labelEn: 'Track Records in .nyayavault'
    }
  },
  {
    id: 'fam-seniors',
    pillar: 'family',
    weight: 7,
    questionKn: 'ಮನೆಯಲ್ಲಿರುವ ಹಿರಿಯ ನಾಗರಿಕರ ಕಾನೂನು ಹಕ್ಕುಗಳು, ಆರೋಗ್ಯ ವಿಮೆ ಮತ್ತು ತುರ್ತು ಸಂಖ್ಯೆಗಳು (112, 1930, 14567, 15100) ಸುಲಭವಾಗಿ ಲಭ್ಯವಿವೆಯೇ?',
    questionEn: 'Are senior citizen rights, medical insurance copies, and emergency numbers (112, 1930, 14567, 15100) easily accessible at home?',
    whyKn: 'ಹಿರಿಯ ನಾಗರಿಕರ ಪೋಷಣೆ ಮತ್ತು ಕಲ್ಯಾಣ ಕಾಯ್ದೆ (MWPSC Act, 2007) ಅಡಿ ತ್ವರಿತ ಟ್ರಿಬ್ಯುನಲ್ ರಕ್ಷಣೆ ಮತ್ತು Elderline 14567 ಸೌಲಭ್ಯ ಲಭ್ಯವಿದೆ.',
    whyEn: 'The MWPSC Act, 2007 provides fast tribunal protection for senior citizens alongside Elderline 14567.',
    lawNote: 'MWPSC Act, 2007 • Elderline 14567',
    action: {
      kind: 'wizard',
      id: 'senior-citizen',
      labelKn: 'ಹಿರಿಯ ನಾಗರಿಕರ ರಕ್ಷಣೆ ಅರ್ಜಿ ನೋಡಿ',
      labelEn: 'Open Senior Citizen Protection Wizard'
    }
  }
];

export function evaluateLegalHealth(
  answers: Partial<Record<string, HealthAnswer>>
): LegalHealthEvaluation {
  let earnedTotal = 0;
  let applicableMax = 0;
  let answeredCount = 0;
  let applicableCount = 0;
  const gaps: HealthGapItem[] = [];

  const pillars: PillarScoreSummary[] = HEALTH_PILLARS.map((pillar) => {
    const qs = LEGAL_HEALTH_QUESTIONS.filter((q) => q.pillar === pillar.id);
    let pEarned = 0;
    let pMax = 0;
    let pAnswered = 0;
    let pApplicable = 0;

    for (const q of qs) {
      const ans = answers[q.id];
      if (!ans) continue;
      answeredCount++;
      pAnswered++;
      if (ans === 'na') continue;

      applicableCount++;
      pApplicable++;
      applicableMax += q.weight;
      pMax += q.weight;

      if (ans === 'yes') {
        earnedTotal += q.weight;
        pEarned += q.weight;
      } else if (ans === 'partial') {
        earnedTotal += q.weight * 0.5;
        pEarned += q.weight * 0.5;
        gaps.push({ question: q, answer: 'partial', priority: 'MEDIUM' });
      } else {
        gaps.push({ question: q, answer: 'no', priority: 'HIGH' });
      }
    }

    return {
      pillar,
      answeredCount: pAnswered,
      applicableCount: pApplicable,
      scorePercent: pMax > 0 ? Math.round((pEarned / pMax) * 100) : null
    };
  });

  // Sort gaps: HIGH ('no') before MEDIUM ('partial'), then higher statutory weight first
  gaps.sort((a, b) => {
    if (a.priority !== b.priority) return a.priority === 'HIGH' ? -1 : 1;
    return b.question.weight - a.question.weight;
  });

  const score = applicableMax > 0 ? Math.round((earnedTotal / applicableMax) * 100) : null;
  const band: LegalHealthEvaluation['band'] =
    score === null
      ? 'PENDING'
      : score >= 80
        ? 'STRONG'
        : score >= 60
          ? 'MODERATE'
          : score >= 40
            ? 'AT_RISK'
            : 'CRITICAL';

  return {
    answeredCount,
    applicableCount,
    totalQuestions: LEGAL_HEALTH_QUESTIONS.length,
    score,
    band,
    pillars,
    gaps
  };
}

export function buildHealthActionPlanText(
  evaluation: LegalHealthEvaluation,
  lang: Lang
): string {
  const isKn = lang === 'kn';
  const lines: string[] = [
    isKn
      ? 'ನ್ಯಾಯ ದೇವತೆ — ಕುಟುಂಬ ಕಾನೂನು ಸುರಕ್ಷತಾ ತಪಾಸಣೆ ವರದಿ'
      : 'NYAYA DEVATE — Family Preventive Legal Health Summary',
    isKn
      ? `ಒಟ್ಟು ಸುರಕ್ಷತಾ ಅಂಕ: ${evaluation.score ?? '--'}/100 (${evaluation.answeredCount}/${evaluation.totalQuestions} ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಲಾಗಿದೆ)`
      : `Overall Safety Score: ${evaluation.score ?? '--'}/100 (${evaluation.answeredCount}/${evaluation.totalQuestions} answered)`,
    ''
  ];

  if (evaluation.gaps.length === 0) {
    lines.push(
      isKn
        ? 'ಅಭಿನಂದನೆಗಳು! ಉತ್ತರಿಸಿದ ಎಲ್ಲಾ ವಿಭಾಗಗಳಲ್ಲೂ ನಿಮ್ಮ ಕುಟುಂಬದ ಕಾನೂನು ಸಿದ್ಧತೆ ಉತ್ತಮವಾಗಿದೆ.'
        : 'Well done! Your answered areas show strong preventive legal readiness.'
    );
  } else {
    lines.push(
      isKn ? 'ಆದ್ಯತೆಯ ಮೇರೆಗೆ ಸರಿಪಡಿಸಬೇಕಾದ ಅಂಶಗಳು:' : 'Priority Items to Strengthen:'
    );
    evaluation.gaps.forEach((g, idx) => {
      const tag =
        g.priority === 'HIGH'
          ? isKn
            ? '[ಅತಿ ಮುಖ್ಯ]'
            : '[HIGH]'
          : isKn
            ? '[ಸುಧಾರಣೆ]'
            : '[IMPROVE]';
      lines.push(
        `${idx + 1}. ${tag} ${isKn ? g.question.questionKn : g.question.questionEn}`
      );
      lines.push(`   -> ${isKn ? g.question.whyKn : g.question.whyEn} (${g.question.lawNote})`);
    });
  }

  lines.push('');
  lines.push(
    isKn
      ? 'ಗಮನಿಸಿ: ಇದು 100% ಬ್ರೌಸರ್-ಲೋಕಲ್ ಸ್ವಯಂ-ಮೌಲ್ಯಮಾಪನ ಮತ್ತು ಕಾನೂನು ಅರಿವು ಮಾತ್ರ — ವೈಯಕ್ತಿಕ ಕಾನೂನು ಸಲಹೆಯಲ್ಲ (BCI Rule 36).'
      : 'Note: 100% browser-local self-assessment for legal awareness only — not legal advice (BCI Rule 36).'
  );

  return lines.join('\n');
}