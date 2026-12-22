import { rankSmartMatches } from '../utils/smartLegalSearch';
import type { ToolId } from '../tools/ToolsHub';
import type { WizardId } from '../wizards/types';
import type { Phase2ModuleId } from '../phase2/Phase2Hub';

export type TriageActionTarget =
  | { kind: 'wizard'; id: WizardId; labelKn: string; labelEn: string }
  | { kind: 'tool'; id: ToolId; labelKn: string; labelEn: string }
  | { kind: 'kit'; id: Phase2ModuleId; labelKn: string; labelEn: string };

export interface EverydaySituation {
  id: string;
  chipKn: string;
  chipEn: string;
  headlineKn: string;
  headlineEn: string;
  urgency: 'CRITICAL' | 'HIGH' | 'STANDARD';
  keywords: string[];
  lawBasis: string;
  deadlineKn: string;
  deadlineEn: string;
  helplineCode: string;
  helplineLabelKn: string;
  helplineLabelEn: string;
  officialPortalLabel: string;
  officialUrl: string;
  stepsKn: string[];
  stepsEn: string[];
  primaryAction: TriageActionTarget;
  secondaryAction: TriageActionTarget;
}

export const EVERYDAY_SITUATIONS: readonly EverydaySituation[] = [
  {
    id: 'digital-arrest-cyber-scam',
    chipKn: 'ನಕಲಿ ಪೊಲೀಸ್ / UPI ವಂಚನೆ',
    chipEn: 'Fake Police Call / UPI Fraud',
    headlineKn: 'ನಕಲಿ "Digital Arrest" ವಿಡಿಯೋ ಕರೆ ಅಥವಾ ಬ್ಯಾಂಕ್/UPI ಹಣ ಕಟ್ ಆಯಿತು',
    headlineEn: 'Fake "Digital Arrest" Video Call or Unauthorized UPI/Bank Debit',
    urgency: 'CRITICAL',
    keywords: [
      'digital arrest', 'cyber', 'upi', 'scam', 'fraud', 'cbi', 'ed', 'trai', 'fedex', '1930', 'warrant', 'cnr',
      'ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್', 'ಸೈಬರ್', 'ವಂಚನೆ', 'ಹಣ ಕಟ್', 'ನಕಲಿ ಪೊಲೀಸ್', 'ವಿಡಿಯೋ ಕಾಲ್'
    ],
    lawBasis: 'IT Act, 2000 • BNSS Sec. 173 • RBI Zero-Liability Circular',
    deadlineKn: '0–2 ಗಂಟೆ ಗೋಲ್ಡನ್ ಅವರ್ (1930) • ಬ್ಯಾಂಕ್ ದೂರು: 3 ದಿನದೊಳಗೆ',
    deadlineEn: '0–2 Hour Golden Hour (1930) • Bank dispute within 3 days',
    helplineCode: '1930',
    helplineLabelKn: 'ಸೈಬರ್ ಸಹಾಯವಾಣಿ 1930',
    helplineLabelEn: 'Cyber Helpline 1930',
    officialPortalLabel: 'cybercrime.gov.in',
    officialUrl: 'https://cybercrime.gov.in',
    stepsKn: [
      'ತಕ್ಷಣ ಕರೆ ಕಟ್ ಮಾಡಿ — ಭಾರತೀಯ ಕಾನೂನಿನಲ್ಲಿ "Digital Arrest" ಇಲ್ಲವೇ ಇಲ್ಲ; ಯಾರಿಗೂ ಹಣ ವರ್ಗಾಯಿಸಬೇಡಿ.',
      'ಹಣ ಕಟ್ ಆಗಿದ್ದರೆ ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ, 12-ಅಂಕಿಯ UPI UTR ಸಂಖ್ಯೆ ಕೊಟ್ಟು ಖಾತೆ ಫ್ರೀಜ್ ಮಾಡಿಸಿ.',
      'ನಕಲಿ PDF/ವಾರೆಂಟ್ ಇದ್ದರೆ ಕೆಳಗಿನ 16-ಅಕ್ಷರ CNR ಪರಿಶೀಲಕದಲ್ಲಿ ಪರೀಕ್ಷಿಸಿ ಮತ್ತು cybercrime.gov.in ನಲ್ಲಿ ದೂರು ದಾಖಲಿಸಿ.'
    ],
    stepsEn: [
      'Hang up immediately — Indian law has NO "Digital Arrest"; never transfer money for "verification".',
      'If money was debited, call 1930 immediately with the 12-digit UPI UTR to freeze funds.',
      'Test any suspicious PDF warrant in our 16-char CNR verifier and file on cybercrime.gov.in.'
    ],
    primaryAction: {
      kind: 'tool',
      id: 'cyber-fraud',
      labelKn: 'ನಕಲಿ ನೋಟಿಸ್ & 1930 ಪರಿಶೀಲಕ ತೆರೆಯಿರಿ',
      labelEn: 'Open Fake Notice & 1930 Shield'
    },
    secondaryAction: {
      kind: 'wizard',
      id: 'police-bnss',
      labelKn: 'ಪೊಲೀಸ್ ದೂರು (BNSS 173) ತಯಾರಿಸಿ',
      labelEn: 'Draft Police Complaint (BNSS 173)'
    }
  },
  {
    id: 'landlord-deposit-rental',
    chipKn: 'ಮನೆ ಬಾಡಿಗೆ / ಡೆಪಾಸಿಟ್',
    chipEn: 'Rent / Security Deposit',
    headlineKn: 'ಮನೆ ಮಾಲೀಕ ಡೆಪಾಸಿಟ್ ವಾಪಸ್ ಕೊಡ್ತಿಲ್ಲ ಅಥವಾ 11-ತಿಂಗಳ ಬಾಡಿಗೆ ಒಪ್ಪಂದ ಬೇಕು',
    headlineEn: 'Landlord Withholding Deposit or Need Karnataka 11-Month Rental Agreement',
    urgency: 'STANDARD',
    keywords: [
      'rent', 'rental', 'deposit', 'landlord', 'tenant', 'bengaluru', 'house', 'eviction', 'e-stamp', 'advance',
      'ಬಾಡಿಗೆ', 'ಡೆಪಾಸಿಟ್', 'ಠೇವಣಿ', 'ಮನೆ ಮಾಲೀಕ', 'ಒಪ್ಪಂದ', 'ಮುಂಗಡ'
    ],
    lawBasis: 'Karnataka Stamp Act Art. 30 • Transfer of Property Act Sec. 106',
    deadlineKn: 'ಠೇವಣಿ ವಸೂಲಿ ಸಿವಿಲ್ ಕಾಲಮಿತಿ: 3 ವರ್ಷ • 11-ತಿಂಗಳ ಒಪ್ಪಂದಕ್ಕೆ ಇ-ಸ್ಟ್ಯಾಂಪ್ ಅಗತ್ಯ',
    deadlineEn: 'Deposit recovery limitation: 3 years • Use e-Stamp for 11-month agreement',
    helplineCode: '15100',
    helplineLabelKn: 'ಕಾನೂನು ನೆರವು 15100',
    helplineLabelEn: 'Legal Aid 15100',
    officialPortalLabel: 'Kaveri 2.0 (KA Stamps)',
    officialUrl: 'https://kaveri.karnataka.gov.in/',
    stepsKn: [
      'ಬಾಡಿಗೆ ಒಪ್ಪಂದ, ಬ್ಯಾಂಕ್/UPI ಪಾವತಿ ರಸೀದಿ, ಕೀ ಹಸ್ತಾಂತರ ದಿನಾಂಕ ಹಾಗೂ ಮನೆ ಖಾಲಿ ಮಾಡಿದ ಫೋಟೋಗಳನ್ನು ಉಳಿಸಿ.',
      'ಅನ್ಯಾಯದ ಕಡಿತಕ್ಕೆ 15 ದಿನಗಳ ಗಡುವು ನೀಡಿ RPAD ಹಣ ವಸೂಲಾತಿ ನೋಟಿಸ್ ಕಳುಹಿಸಿ.',
      'ಹೊಸ ಬಾಡಿಗೆಗೆ ಕರ್ನಾಟಕ ಇ-ಸ್ಟ್ಯಾಂಪ್ (ಪುಟ 1 ರಲ್ಲಿ 3.8" ಖಾಲಿ ಮಾರ್ಜಿನ್) 11-ತಿಂಗಳ ಒಪ್ಪಂದ ಸಿದ್ಧಪಡಿಸಿ.'
    ],
    stepsEn: [
      'Preserve the rental agreement, UPI/bank deposit receipts, key-handover date, and move-out photos.',
      'Send a 15-day RPAD Money Recovery Legal Notice detailing wrongful deductions.',
      'For new tenancies, generate a Karnataka e-Stamp (3.8" Page-1 margin) 11-month agreement.'
    ],
    primaryAction: {
      kind: 'kit',
      id: 'blr-rental',
      labelKn: 'ಬೆಂಗಳೂರು ಬಾಡಿಗೆ & ಡೆಪಾಸಿಟ್ ಕಿಟ್ ತೆರೆಯಿರಿ',
      labelEn: 'Open Bengaluru Rental & Deposit Kit'
    },
    secondaryAction: {
      kind: 'wizard',
      id: 'rental-11m',
      labelKn: '11-ತಿಂಗಳ ಬಾಡಿಗೆ ಒಪ್ಪಂದ (.docx)',
      labelEn: 'Draft 11-Month Rental Agreement'
    }
  },
  {
    id: 'pauthi-khata-property',
    chipKn: 'ಪೌತಿ ಖಾತಾ / ಆಸ್ತಿ ವರ್ಗಾವಣೆ',
    chipEn: 'Pauthi Khata / Inheritance',
    headlineKn: 'ತಂದೆ/ತಾಯಿ ಮರಣದ ನಂತರ ಜಮೀನು/ಮನೆ ಪೌತಿ ಖಾತಾ ವರ್ಗಾವಣೆ ಮಾಡಿಸಬೇಕು',
    headlineEn: 'Transfer Deceased Parent’s Land/House via Karnataka Pauthi Khata',
    urgency: 'STANDARD',
    keywords: [
      'pauthi', 'pauti', 'khata', 'rtc', 'pahani', 'bhoomi', 'e-aasthi', 'e-swathu', 'property', 'mutation', 'land', 'family tree',
      'ಪೌತಿ', 'ಖಾತಾ', 'ಪಹಣಿ', 'ಜಮೀನು', 'ಆಸ್ತಿ', 'ವಂಶವೃಕ್ಷ', 'ಭೂಮಿ', 'ಇ-ಸ್ವತ್ತು', 'ಮ್ಯುಟೇಷನ್'
    ],
    lawBasis: 'Karnataka Land Revenue Act Secs. 128–129 • BBMP e-Aasthi • RDPR e-Swathu',
    deadlineKn: 'ಮರಣ ಪ್ರಮಾಣಪತ್ರ & ನಾಡಕಚೇರಿ ವಂಶವೃಕ್ಷ ಪಡೆದ ತಕ್ಷಣ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ (Sec. 129 ನೋಟಿಸ್ ಅವಧಿ)',
    deadlineEn: 'Apply once Death Certificate & Nadakacheri Family Tree are ready (Sec. 129 notice)',
    helplineCode: '1902',
    helplineLabelKn: 'ಕರ್ನಾಟಕ ಜನಸ್ಪಂದನ 1902',
    helplineLabelEn: 'Karnataka Janaspandana 1902',
    officialPortalLabel: 'Bhoomi Land Records (080-22113255)',
    officialUrl: 'https://landrecords.karnataka.gov.in/Service2/',
    stepsKn: [
      'ಅಧಿಕೃತ ಮರಣ ಪ್ರಮಾಣಪತ್ರ, ನಾಡಕಚೇರಿ ವಂಶವೃಕ್ಷ (Family Tree), ಹಳೆಯ RTC/ಖಾತಾ ಹಾಗೂ ತೆರಿಗೆ ರಸೀದಿ ಸಂಗ್ರಹಿಸಿ.',
      'ಕೃಷಿ ಭೂಮಿಗೆ ತಹಶೀಲ್ದಾರ್/ನಾಡಕಚೇರಿ (Bhoomi), ನಗರ ಆಸ್ತಿಗೆ BBMP/ULB e-Aasthi, ಗ್ರಾಮ ಪಂಚಾಯತಿಗೆ PDO (e-Swathu Form 9 & 11B) ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
      'ಕೆಳಗಿನ ಪೌತಿ ಖಾತಾ ವಿಝಾರ್ಡ್‌ನಲ್ಲಿ ದ್ವಿಭಾಷಾ ಅರ್ಜಿ ಮತ್ತು ಕಡ್ಡಾಯ ಲಗತ್ತು ಪಟ್ಟಿ ತಯಾರಿಸಿ.'
    ],
    stepsEn: [
      'Gather Death Certificate, Nadakacheri Family Tree (Vamshavruksha), latest RTC/Khata & tax receipt.',
      'Submit at Tahsildar/Nadakacheri (Bhoomi) for agricultural land, e-Aasthi for BBMP/ULB, or PDO for e-Swathu.',
      'Generate your bilingual Karnataka Pauthi Khata application & annexure checklist below.'
    ],
    primaryAction: {
      kind: 'wizard',
      id: 'pauthi-khata',
      labelKn: 'ಕರ್ನಾಟಕ ಪೌತಿ ಖಾತಾ ಅರ್ಜಿ (.docx)',
      labelEn: 'Draft Karnataka Pauthi Khata Application'
    },
    secondaryAction: {
      kind: 'kit',
      id: 'ka-property',
      labelKn: 'RTC / e-Khata / ಆಸ್ತಿ ಡಿಕೋಡರ್',
      labelEn: 'Open KA Property Decoder Kit'
    }
  },
  {
    id: 'cheque-bounce-138',
    chipKn: 'ಚೆಕ್ ಬೌನ್ಸ್ (Sec. 138)',
    chipEn: 'Cheque Bounce (Sec. 138)',
    headlineKn: 'ಬ್ಯಾಂಕ್‌ನಲ್ಲಿ ಹಾಕಿದ ಚೆಕ್ ಬೌನ್ಸ್ (Dishonour) ಆಯಿತು — ಮುಂದೇನು?',
    headlineEn: 'Cheque Bounced by Bank — Strict 30-Day Statutory Action Plan',
    urgency: 'HIGH',
    keywords: [
      'cheque', 'check', 'bounce', 'dishonour', '138', 'ni act', 'memo', 'return',
      'ಚೆಕ್', 'ಬೌನ್ಸ್', 'ಬ್ಯಾಂಕ್', '138', 'ನೋಟಿಸ್'
    ],
    lawBasis: 'Negotiable Instruments Act, 1881 — Secs. 138, 142 & 143A',
    deadlineKn: 'ಕಡ್ಡಾಯ 30 ದಿನ (Return Memo ದಿಂದ ನೋಟಿಸ್ — ವಿಳಂಬ ಮನ್ನಾ ಇಲ್ಲ!) → 15 ದಿನ ಗಡುವು → 1 ತಿಂಗಳು ಕೋರ್ಟ್ ದೂರು',
    deadlineEn: 'STRICT 30 days from Return Memo for notice (no condonation) → 15-day cure → 1-month filing',
    helplineCode: '15100',
    helplineLabelKn: 'ಲೋಕ ಅದಾಲತ್ / 15100',
    helplineLabelEn: 'Lok Adalat / 15100',
    officialPortalLabel: 'eCourts India',
    officialUrl: 'https://ecourts.gov.in/ecourts_home/',
    stepsKn: [
      'ಮೂಲ ಬೌನ್ಸ್ ಆದ ಚೆಕ್ ಮತ್ತು ಬ್ಯಾಂಕ್ ಸೀಲ್ ಇರುವ Return Memo ಅನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಇಡಿ.',
      'Return Memo ದಿನಾಂಕದಿಂದ ನಿಖರ 30 ದಿನಗಳೊಳಗೆ RPAD ಮೂಲಕ Sec. 138 ಲೀಗಲ್ ನೋಟಿಸ್ ಕಳುಹಿಸಿ.',
      'NI 138 ಟ್ರ್ಯಾಕರ್‌ನಲ್ಲಿ ದಿನಾಂಕ ಲೆಕ್ಕ ಹಾಕಿ `.ics` ಕ್ಯಾಲೆಂಡರ್ ರಿಮೈಂಡರ್ ಸೇವ್ ಮಾಡಿಕೊಳ್ಳಿ.'
    ],
    stepsEn: [
      'Preserve the original dishonoured cheque and bank-stamped Cheque Return Memo.',
      'Dispatch a statutory Sec. 138 RPAD demand notice strictly within 30 days of Return Memo.',
      'Calculate exact dates in our NI 138 Tracker and save the `.ics` calendar reminder.'
    ],
    primaryAction: {
      kind: 'wizard',
      id: 'cheque-138',
      labelKn: 'ಚೆಕ್ ಬೌನ್ಸ್ Sec. 138 ನೋಟಿಸ್ (.docx)',
      labelEn: 'Draft Sec. 138 Demand Notice'
    },
    secondaryAction: {
      kind: 'kit',
      id: 'ni138',
      labelKn: '30/15/30 ದಿನದ ಟ್ರ್ಯಾಕರ್ & .ics ರಿಮೈಂಡರ್',
      labelEn: 'Open NI 138 Tracker & .ics Alert'
    }
  },
  {
    id: 'unpaid-loan-money-recovery',
    chipKn: 'ಸಾಲ / ಹಣ ವಸೂಲಾತಿ',
    chipEn: 'Unpaid Loan / Money Recovery',
    headlineKn: 'ಸ್ನೇಹಿತರು, ಸಂಬಂಧಿಕರು ಅಥವಾ ವ್ಯಾಪಾರಿ ಕೊಟ್ಟ ಹಣ ವಾಪಸ್ ಕೊಡ್ತಿಲ್ಲ',
    headlineEn: 'Friend, Relative, or Business Client Refusing to Repay Owed Money',
    urgency: 'STANDARD',
    keywords: [
      'loan', 'money', 'recovery', 'debt', 'unpaid', 'dues', 'invoice', 'promissory', 'order 37', 'sala',
      'ಸಾಲ', 'ಹಣ', 'ವಸೂಲಾತಿ', 'ಬಾಕಿ', 'ವಾಪಸ್', 'ನೋಟಿಸ್'
    ],
    lawBasis: 'Indian Contract Act Sec. 73 • CPC Order XXXVII • Limitation Act Arts. 19–21 (3 Yrs)',
    deadlineKn: 'ಸಿವಿಲ್ ದಾವೆ ಕಾಲಮಿತಿ: 3 ವರ್ಷ (ಲಿಖಿತ ಒಪ್ಪಿಗೆ Sec. 18 ಇದ್ದರೆ ಹೊಸ 3 ವರ್ಷ)',
    deadlineEn: 'Civil recovery limitation: 3 years (fresh 3 years on signed acknowledgment under Sec. 18)',
    helplineCode: '15100',
    helplineLabelKn: 'ಲೋಕ ಅದಾಲತ್ / 15100',
    helplineLabelEn: 'Lok Adalat / 15100',
    officialPortalLabel: 'eCourts Civil Services',
    officialUrl: 'https://ecourts.gov.in/ecourts_home/',
    stepsKn: [
      'ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್, UPI UTR, ಪ್ರಾಮಿಸರಿ ನೋಟ್ ಮತ್ತು WhatsApp ಒಪ್ಪಿಗೆ ಸಂದೇಶಗಳನ್ನು ಒಟ್ಟುಗೂಡಿಸಿ.',
      '15 ದಿನಗಳ ಗಡುವು ನೀಡಿ RPAD ಹಣ ವಸೂಲಾತಿ ಲೀಗಲ್ ನೋಟಿಸ್ ಕಳುಹಿಸಿ ಅಂಚೆ ರಸೀದಿ ಉಳಿಸಿ.',
      'ಕಾಲಮಿತಿ ಕ್ಯಾಲ್ಕುಲೇಟರ್‌ನಲ್ಲಿ 3 ವರ್ಷಗಳ ಕೊನೆ ದಿನಾಂಕ ಪರಿಶೀಲಿಸಿ `.ics` ರಿಮೈಂಡರ್ ಸೇವ್ ಮಾಡಿ.'
    ],
    stepsEn: [
      'Compile bank statements, UPI UTRs, promissory notes, and WhatsApp admissions (with BSA Sec. 63).',
      'Send a 15-day RPAD Money Recovery Demand Notice and preserve the postal tracking copy.',
      'Verify your 3-year civil deadline in the Limitation Calculator and save an `.ics` alert.'
    ],
    primaryAction: {
      kind: 'wizard',
      id: 'money-recovery',
      labelKn: 'ಹಣ ವಸೂಲಾತಿ ಲೀಗಲ್ ನೋಟಿಸ್ (.docx)',
      labelEn: 'Draft Money Recovery Notice'
    },
    secondaryAction: {
      kind: 'tool',
      id: 'limitation',
      labelKn: '3 ವರ್ಷದ ಕಾಲಮಿತಿ & .ics ರಿಮೈಂಡರ್',
      labelEn: 'Check 3-Year Limitation & .ics'
    }
  },
  {
    id: 'police-fir-refusal',
    chipKn: 'ಪೊಲೀಸ್ FIR ನಿರಾಕರಣೆ',
    chipEn: 'Police Refusing FIR',
    headlineKn: 'ಪೊಲೀಸ್ ಠಾಣೆಯಲ್ಲಿ ದೂರು ಅಥವಾ FIR ದಾಖಲಿಸಲು ನಿರಾಕರಿಸುತ್ತಿದ್ದಾರೆ',
    headlineEn: 'Police Station Refusing to Register Complaint or FIR (BNSS Sec. 173)',
    urgency: 'HIGH',
    keywords: [
      'police', 'fir', 'zero fir', 'station', 'sp', 'bnss', '173', 'crime', 'theft', 'assault', 'threat',
      'ಪೊಲೀಸ್', 'ದೂರು', 'ಎಫ್ಐಆರ್', 'ಠಾಣೆ', 'ಕಳ್ಳತನ', 'ಬೆದರಿಕೆ', 'ಹಲ್ಲೆ'
    ],
    lawBasis: 'BNSS, 2023 — Sec. 173(1) (Zero FIR & e-FIR), Sec. 173(4) (SP Escalation)',
    deadlineKn: 'ತುರ್ತು ಅಪಾಯಕ್ಕೆ ತಕ್ಷಣ 112 • ಠಾಣೆ ನಿರಾಕರಿಸಿದರೆ ತಕ್ಷಣ SP ಗೆ RPAD ದೂರು (Sec. 173(4))',
    deadlineEn: 'Call 112 for immediate danger • Escalate refusal in writing to SP under BNSS Sec. 173(4)',
    helplineCode: '112',
    helplineLabelKn: 'ತುರ್ತು ಪೊಲೀಸ್ 112',
    helplineLabelEn: 'Emergency Police 112',
    officialPortalLabel: 'Karnataka State Police',
    officialUrl: 'https://ksp.karnataka.gov.in/',
    stepsKn: [
      'ದೂರನ್ನು ಲಿಖಿತವಾಗಿ ನೀಡಿ ಠಾಣೆಯಿಂದ ಸ್ವೀಕೃತಿ ರಸೀದಿ (Acknowledgement / NCR / FIR ಪ್ರತಿ) ಕೇಳಿ — Zero FIR ಯಾವುದೇ ಠಾಣೆಯಲ್ಲಿ ದಾಖಲಿಸಬಹುದು.',
      'ಠಾಣೆ ನಿರಾಕರಿಸಿದರೆ BNSS ಕಲಂ 173(4) ಅಡಿ ಜಿಲ್ಲಾ ಪೊಲೀಸ್ ವರಿಷ್ಠಾಧಿಕಾರಿ (SP / DCP) ಗೆ RPAD ಮೂಲಕ ದೂರು ಕಳುಹಿಸಿ.',
      'ಅದಕ್ಕೂ ಕ್ರಮವಾಗದಿದ್ದರೆ ವಕೀಲರ ಮೂಲಕ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ನ್ಯಾಯಾಲಯದಲ್ಲಿ BNSS Sec. 175(3) ಅರ್ಜಿ ಪರಿಶೀಲಿಸಿ.'
    ],
    stepsEn: [
      'Submit a written complaint and request an acknowledgement / free FIR copy (Zero FIR applies anywhere).',
      'If refused, dispatch a written BNSS Sec. 173(4) complaint to the SP / DCP via RPAD.',
      'If still unresolved, consult an advocate regarding a Magistrate application under BNSS Sec. 175(3).'
    ],
    primaryAction: {
      kind: 'wizard',
      id: 'police-bnss',
      labelKn: 'ಪೊಲೀಸ್ ದೂರು / SP ಎಸ್ಕಲೇಷನ್ (.docx)',
      labelEn: 'Draft BNSS 173 Police / SP Complaint'
    },
    secondaryAction: {
      kind: 'tool',
      id: 'bns-converter',
      labelKn: 'IPC → BNS / BNSS ಕಲಂ ಪರಿಶೀಲಿಸಿ',
      labelEn: 'Check IPC → BNS / BNSS Sections'
    }
  },
  {
    id: 'consumer-fraud-ejagriti',
    chipKn: 'ಗ್ರಾಹಕ ಮೋಸ / ರಿಫಂಡ್',
    chipEn: 'Consumer Fraud / Refund',
    headlineKn: 'ಆನ್‌ಲೈನ್ ಶಾಪಿಂಗ್, ವಿಮೆ, ಬಿಲ್ಡರ್ ಅಥವಾ ಸೇವಾ ಕಂಪನಿ ಮೋಸ ಮಾಡಿದೆ',
    headlineEn: 'Defective Product, Denied Insurance/Refund, or Service Deficiency',
    urgency: 'STANDARD',
    keywords: [
      'consumer', 'refund', 'ecommerce', 'amazon', 'flipkart', 'insurance', 'builder', 'hospital', 'ejagriti', '1915', 'warranty',
      'ಗ್ರಾಹಕ', 'ಮೋಸ', 'ರಿಫಂಡ್', 'ವಿಮೆ', 'ದೋಷಯುಕ್ತ', 'ಕಂಪನಿ', 'ಬಿಲ್'
    ],
    lawBasis: 'Consumer Protection Act, 2019 — Secs. 35 & 69 (2-Year Limitation)',
    deadlineKn: 'ಕಾರಣ ಉದ್ಭವಿಸಿದ 2 ವರ್ಷದೊಳಗೆ e-Jagriti ದೂರು • ₹5 ಲಕ್ಷದವರೆಗೆ ಕೋರ್ಟ್ ಶುಲ್ಕ ₹0',
    deadlineEn: 'File on e-Jagriti within 2 years • ₹0 filing fee for consideration up to ₹5 lakh',
    helplineCode: '1915',
    helplineLabelKn: 'ಗ್ರಾಹಕ ಸಹಾಯವಾಣಿ 1915',
    helplineLabelEn: 'Consumer Helpline 1915',
    officialPortalLabel: 'e-Jagriti (e-jagriti.gov.in)',
    officialUrl: 'https://e-jagriti.gov.in/',
    stepsKn: [
      'ಬಿಲ್/ಇನ್‌ವಾಯ್ಸ್, ಪಾವತಿ ರಸೀದಿ, ದೋಷದ ಫೋಟೋ ಹಾಗೂ ಕಂಪನಿಗೆ ಕಳಿಸಿದ ಇಮೇಲ್/ಚಾಟ್ ದೂರುಗಳನ್ನು ಉಳಿಸಿ.',
      'ಮೊದಲು ರಾಷ್ಟ್ರೀಯ ಗ್ರಾಹಕ ಸಹಾಯವಾಣಿ (1915 / consumerhelpline.gov.in) ನಲ್ಲಿ ಉಚಿತ ಪೂರ್ವ-ದೂರು ದಾಖಲಿಸಿ.',
      'ಪರಿಹಾರ ಸಿಗದಿದ್ದರೆ e-Jagriti (e-jagriti.gov.in) ನಲ್ಲಿ ಜಿಲ್ಲಾ ಗ್ರಾಹಕ ಆಯೋಗಕ್ಕೆ (₹50 ಲಕ್ಷದವರೆಗೆ) ದೂರು ಸಲ್ಲಿಸಿ.'
    ],
    stepsEn: [
      'Save tax invoice, payment proof, defect photos, and written emails/tickets sent to the seller.',
      'First lodge a free pre-litigation grievance on National Consumer Helpline (1915 / consumerhelpline.gov.in).',
      'If unresolved, file online on e-Jagriti (e-jagriti.gov.in — District Commission up to ₹50 lakh).'
    ],
    primaryAction: {
      kind: 'wizard',
      id: 'consumer',
      labelKn: 'e-Jagriti ಗ್ರಾಹಕ ದೂರು (.docx)',
      labelEn: 'Draft e-Jagriti Consumer Complaint'
    },
    secondaryAction: {
      kind: 'tool',
      id: 'limitation',
      labelKn: '2 ವರ್ಷದ ಗ್ರಾಹಕ ಕಾಲಮಿತಿ ಲೆಕ್ಕ ಹಾಕಿ',
      labelEn: 'Calculate 2-Year Consumer Deadline'
    }
  },
  {
    id: 'govt-delay-rti',
    chipKn: 'ಸರ್ಕಾರಿ ವಿಳಂಬ / RTI',
    chipEn: 'Govt Delay / RTI',
    headlineKn: 'ಸರ್ಕಾರಿ ಕಚೇರಿಯಲ್ಲಿ ಅರ್ಜಿ/ಕಡತ ವಿಳಂಬವಾಗಿದೆ ಅಥವಾ ಮಾಹಿತಿ ಕೊಡ್ತಿಲ್ಲ',
    headlineEn: 'Government Office Delaying File/Service or Refusing Information (RTI)',
    urgency: 'STANDARD',
    keywords: [
      'rti', 'govt', 'government', 'office', 'delay', 'sakala', 'janaspandana', '1902', 'pio', 'appeal', 'bbmp', 'tahsildar',
      'ಆರ್‌ಟಿಐ', 'ಸರ್ಕಾರಿ', 'ವಿಳಂಬ', 'ಕಚೇರಿ', 'ಮಾಹಿತಿ', 'ಸಕಾಲ', 'ಜನಸ್ಪಂದನ', 'ತಹಶೀಲ್ದಾರ್'
    ],
    lawBasis: 'RTI Act, 2005 — Secs. 6(1), 7(1) (30 Days) & 19(1)/(3) • Karnataka Sakala / iPGRS',
    deadlineKn: 'PIO ಉತ್ತರ: 30 ದಿನ • ಪ್ರಥಮ ಮೇಲ್ಮನವಿ: 30 ದಿನ • 2ನೇ ಮೇಲ್ಮನವಿ (KSAIC): 90 ದಿನ',
    deadlineEn: 'PIO reply: 30 days • First Appeal: 30 days • Second Appeal (KSAIC): 90 days',
    helplineCode: '1902',
    helplineLabelKn: 'ಜನಸ್ಪಂದನ 1902',
    helplineLabelEn: 'Janaspandana 1902',
    officialPortalLabel: 'Janaspandana iPGRS (1902)',
    officialUrl: 'https://ipgrs.karnataka.gov.in/',
    stepsKn: [
      'ಸಕಾಲ/ಸೇವಾ ಸಿಂಧು ಅರ್ಜಿ ಸಂಖ್ಯೆ ಇದ್ದರೆ ಮೊದಲು Janaspandana (1902 / ipgrs.karnataka.gov.in) ನಲ್ಲಿ ದೂರು ದಾಖಲಿಸಿ.',
      'ಕಡತದ ದೈನಂದಿನ ಸ್ಥಿತಿ ಮತ್ತು ಜವಾಬ್ದಾರ ಅಧಿಕಾರಿ ವಿವರ ಕೇಳಿ ₹10 ಶುಲ್ಕದೊಂದಿಗೆ RTI ಅರ್ಜಿ (Sec. 6(1)) ಸಲ್ಲಿಸಿ.',
      '30 ದಿನದಲ್ಲಿ ಉತ್ತರ ಬರದಿದ್ದರೆ ಪ್ರಥಮ ಮೇಲ್ಮನವಿ (Sec. 19(1)) ಹಾಗೂ ನಂತರ KSAIC 2ನೇ ಮೇಲ್ಮನವಿ ಸಲ್ಲಿಸಿ.'
    ],
    stepsEn: [
      'If a Sakala/Seva Sindhu service is stuck, log a grievance on Janaspandana (1902 / ipgrs.karnataka.gov.in).',
      'File a ₹10 RTI application (Sec. 6(1)) seeking daily progress and officer accountability.',
      'If no reply arrives within 30 days, file First Appeal (Sec. 19(1)) and then KSAIC Second Appeal.'
    ],
    primaryAction: {
      kind: 'wizard',
      id: 'rti',
      labelKn: 'RTI ಅರ್ಜಿ / ಪ್ರಥಮ ಮೇಲ್ಮನವಿ (.docx)',
      labelEn: 'Draft RTI / First Appeal'
    },
    secondaryAction: {
      kind: 'wizard',
      id: 'rti-second-appeal',
      labelKn: 'KSAIC / CIC 2ನೇ ಮೇಲ್ಮನವಿ (.docx)',
      labelEn: 'Draft RTI Second Appeal'
    }
  },
  {
    id: 'senior-citizen-care',
    chipKn: 'ಹಿರಿಯ ನಾಗರಿಕರ ರಕ್ಷಣೆ',
    chipEn: 'Senior Citizen Maintenance',
    headlineKn: 'ಮಕ್ಕಳು ಪೋಷಣೆ ಮಾಡುತ್ತಿಲ್ಲ ಅಥವಾ ದಾನಪತ್ರದ ನಂತರ ಮನೆಯಿಂದ ಹೊರಹಾಕುತ್ತಿದ್ದಾರೆ',
    headlineEn: 'Senior Citizen Maintenance Claim or Sec. 23 Gift Deed Cancellation',
    urgency: 'HIGH',
    keywords: [
      'senior', 'elder', 'parents', 'maintenance', 'gift deed', 'sec 23', 'mwpsc', '14567', 'ac tribunal',
      'ಹಿರಿಯ ನಾಗರಿಕ', 'ತಂದೆ ತಾಯಿ', 'ಪೋಷಣೆ', 'ದಾನಪತ್ರ', 'ಉಪವಿಭಾಗಾಧಿಕಾರಿ'
    ],
    lawBasis: 'Maintenance & Welfare of Parents and Senior Citizens Act, 2007 — Secs. 5 & 23',
    deadlineKn: 'ಉಪವಿಭಾಗಾಧಿಕಾರಿ (AC) ನ್ಯಾಯಮಂಡಳಿಯಲ್ಲಿ 90 ದಿನಗಳಲ್ಲಿ ವಿಲೇವಾರಿ ಗುರಿ (ವಕೀಲರ ಅಗತ್ಯವಿಲ್ಲ)',
    deadlineEn: 'AC Tribunal targets disposal within 90 days (no advocate required under Sec. 17)',
    helplineCode: '14567',
    helplineLabelKn: 'ಹಿರಿಯರ ಸಹಾಯವಾಣಿ 14567',
    helplineLabelEn: 'Elderline 14567',
    officialPortalLabel: 'NALSA Free Legal Aid',
    officialUrl: 'https://nalsa.gov.in/',
    stepsKn: [
      'ವಯಸ್ಸಿನ ಪುರಾವೆ (60+ ಆಧಾರ್), ಆದಾಯ/ವೈದ್ಯಕೀಯ ಬಿಲ್ ಹಾಗೂ ಆಸ್ತಿ ದಾನಪತ್ರ (Sec. 23 ಷರತ್ತು ಇದ್ದರೆ) ಪ್ರತಿ ಸಂಗ್ರಹಿಸಿ.',
      'ಸಹಾಯಕ ಆಯುಕ್ತರ (Assistant Commissioner / SDM) ಹಿರಿಯ ನಾಗರಿಕರ ನ್ಯಾಯಮಂಡಳಿಗೆ ಸರಳ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
      'ತುರ್ತು ಮಾರ್ಗದರ್ಶನಕ್ಕೆ ರಾಷ್ಟ್ರೀಯ ಹಿರಿಯರ ಸಹಾಯವಾಣಿ 14567 ಅಥವಾ DLSA (15100) ಸಂಪರ್ಕಿಸಿ.'
    ],
    stepsEn: [
      'Gather 60+ age proof (Aadhaar), medical/living bills, and gift/transfer deed copy (for Sec. 23).',
      'Submit a direct petition to the Assistant Commissioner (SDM) Senior Citizens Maintenance Tribunal.',
      'Call national Elderline 14567 or Karnataka DLSA (15100) for free assistance.'
    ],
    primaryAction: {
      kind: 'wizard',
      id: 'senior-citizen',
      labelKn: 'ಹಿರಿಯ ನಾಗರಿಕರ ಪೋಷಣಾ ಅರ್ಜಿ (.docx)',
      labelEn: 'Draft Senior Citizen Tribunal Petition'
    },
    secondaryAction: {
      kind: 'tool',
      id: 'calculators',
      labelKn: 'ಪೋಷಣೆ & ಜೀವನಾಂಶ ಕ್ಯಾಲ್ಕುಲೇಟರ್',
      labelEn: 'Open Maintenance Calculator'
    }
  },
  {
    id: 'will-poa-family-planning',
    chipKn: 'ಉಯಿಲು / SPA / ಗ್ರ್ಯಾಚುಟಿ',
    chipEn: 'Will / SPA / Salary & Gratuity',
    headlineKn: 'ಸ್ವಯಾರ್ಜಿತ ಆಸ್ತಿ ಉಯಿಲು, ವಿಶೇಷ SPA ಅಥವಾ ಉದ್ಯೋಗ ಗ್ರ್ಯಾಚುಟಿ ಲೆಕ್ಕ ಬೇಕು',
    headlineEn: 'Draft Self-Acquired Will, Special POA, or Check Gratuity / Stamp Duty',
    urgency: 'STANDARD',
    keywords: [
      'will', 'poa', 'spa', 'power of attorney', 'gratuity', 'salary', 'stamp duty', 'nri', 'succession',
      'ಉಯಿಲು', 'ವಿಲ್', 'ಪಿಒಎ', 'ಗ್ರ್ಯಾಚುಟಿ', 'ವೇತನ', 'ಸ್ಟ್ಯಾಂಪ್ ಶುಲ್ಕ'
    ],
    lawBasis: 'Indian Succession Act Sec. 63 • KA Stamp Act Art. 41(b) • Payment of Gratuity Act',
    deadlineKn: 'ಉಯಿಲಿಗೆ 2 ಸಾಕ್ಷಿಗಳ ಸಹಿ ಕಡ್ಡಾಯ • NRI POA ಭಾರತಕ್ಕೆ ಬಂದ 3 ತಿಂಗಳೊಳಗೆ Adjudication',
    deadlineEn: 'Will requires 2 attesting witnesses • NRI POA needs adjudication within 3 months',
    helplineCode: '15100',
    helplineLabelKn: 'ಕಾನೂನು ನೆರವು 15100',
    helplineLabelEn: 'Legal Aid 15100',
    officialPortalLabel: 'Kaveri 2.0 (KA Registration)',
    officialUrl: 'https://kaveri.karnataka.gov.in/',
    stepsKn: [
      'ಸ್ವಯಾರ್ಜಿತ ಆಸ್ತಿಗೆ ಮಾತ್ರ ಸರಳ ಉಯಿಲು ಬರೆಯಿರಿ (2 ಸ್ವತಂತ್ರ ಸಾಕ್ಷಿಗಳ ಸಹಿ ಕಡ್ಡಾಯ; ನೋಂದಣಿ ಐಚ್ಛಿಕ ಆದರೆ ಸುರಕ್ಷಿತ).',
      'ಬ್ಯಾಂಕ್/ಕಚೇರಿ ಕೆಲಸಕ್ಕೆ ವಿಶೇಷ SPA (₹500 ಇ-ಸ್ಟ್ಯಾಂಪ್) ಬಳಸಿ — ಆಸ್ತಿ ಮಾರಾಟ POA ಗೆ 2025 ನಿಯಮದಂತೆ ಕಡ್ಡಾಯ ನೋಂದಣಿ ಇದೆ.',
      'ಗ್ರ್ಯಾಚುಟಿ, ಕುಟುಂಬ ದಾನಪತ್ರ ಅಥವಾ ಆಸ್ತಿ ಸ್ಟ್ಯಾಂಪ್ ಶುಲ್ಕವನ್ನು ಪ್ರಾಯೋಗಿಕ ಕ್ಯಾಲ್ಕುಲೇಟರ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.'
    ],
    stepsEn: [
      'Draft a Simple Will for self-acquired assets only (2 independent witnesses mandatory; registration optional).',
      'Use Special POA (₹500 e-Stamp) for administrative tasks — property transfer POAs require mandatory registration.',
      'Compute statutory Gratuity, Maintenance, or Karnataka Stamp Duty in our Calculators Hub.'
    ],
    primaryAction: {
      kind: 'wizard',
      id: 'simple-will',
      labelKn: 'ಸರಳ ಉಯಿಲು (Will) ತಯಾರಿಸಿ (.docx)',
      labelEn: 'Draft Simple Will (.docx)'
    },
    secondaryAction: {
      kind: 'tool',
      id: 'calculators',
      labelKn: 'ಸ್ಟ್ಯಾಂಪ್ ಶುಲ್ಕ & ಗ್ರ್ಯಾಚುಟಿ ಕ್ಯಾಲ್ಕುಲೇಟರ್',
      labelEn: 'Open Stamp Duty & Gratuity Calculators'
    }
  }
];

export function matchEverydaySituations(query: string): EverydaySituation[] {
  return rankSmartMatches(EVERYDAY_SITUATIONS, query, (item) => ({
    primary: `${item.chipKn} ${item.chipEn} ${item.headlineKn} ${item.headlineEn}`,
    secondary: [
      item.lawBasis,
      item.deadlineKn,
      item.deadlineEn,
      ...item.keywords,
      ...item.stepsKn,
      ...item.stepsEn
    ].join(' ')
  }));
}