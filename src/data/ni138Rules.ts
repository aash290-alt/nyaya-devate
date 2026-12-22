export interface Ni138Provenance {
  officialSourceName: string;
  officialUrl: string;
  lastVerifiedDate: string;
  jurisdiction: string;
}

export const NI138_META: Ni138Provenance = {
  officialSourceName:
    'India Code — Negotiable Instruments Act, 1881 (Sections 138, 142, 143A, 147 & 148) + RBI 3-Month Cheque Validity Circular',
  officialUrl: 'https://indiacode.gov.in/handle/123456789/548923',
  lastVerifiedDate: '2026-12-17',
  jurisdiction: 'All India (Central Act) — Magistrate Court having jurisdiction over Payee Bank Branch (Sec. 142(2))'
};

export interface Ni138TimelineInput {
  chequeDate: string;
  returnMemoDate: string;
  noticeSentDate?: string;
  noticeReceivedDate?: string;
  todayIso?: string;
}

export type StageStatus = 'OK' | 'WARNING' | 'EXPIRED' | 'PENDING';

export interface Ni138TimelineResult {
  chequeExpiryDate: string;
  presentedWithinValidity: boolean;
  noticeDeadlineDate: string;
  noticeDaysRemaining: number;
  noticeStatus: StageStatus;
  paymentWindowEndDate: string | null;
  causeOfActionDate: string | null;
  complaintDeadlineDate: string | null;
  complaintDaysRemaining: number | null;
  complaintStatus: StageStatus;
}

function parseIsoUtc(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, (m || 1) - 1, d || 1));
}

function formatIsoUtc(dt: Date): string {
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const d = String(dt.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDaysIso(iso: string, days: number): string {
  const dt = parseIsoUtc(iso);
  dt.setUTCDate(dt.getUTCDate() + days);
  return formatIsoUtc(dt);
}

export function addCalendarMonthsIso(iso: string, months: number): string {
  const dt = parseIsoUtc(iso);
  const startDay = dt.getUTCDate();
  dt.setUTCDate(1);
  dt.setUTCMonth(dt.getUTCMonth() + months);
  const lastDayOfTargetMonth = new Date(
    Date.UTC(dt.getUTCFullYear(), dt.getUTCMonth() + 1, 0)
  ).getUTCDate();
  dt.setUTCDate(Math.min(startDay, lastDayOfTargetMonth));
  return formatIsoUtc(dt);
}

export function diffDaysIso(fromIso: string, toIso: string): number {
  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.round((parseIsoUtc(toIso).getTime() - parseIsoUtc(fromIso).getTime()) / msPerDay);
}

export function calculateNi138Timeline(input: Ni138TimelineInput): Ni138TimelineResult {
  const today = input.todayIso || new Date().toISOString().slice(0, 10);
  const chequeExpiryDate = addCalendarMonthsIso(input.chequeDate, 3);
  const presentedWithinValidity = diffDaysIso(input.returnMemoDate, chequeExpiryDate) >= 0;

  // Sec. 138 Proviso (b): Demand notice within 30 days of receipt of bank return memo
  const noticeDeadlineDate = addDaysIso(input.returnMemoDate, 30);
  const noticeDaysRemaining = diffDaysIso(today, noticeDeadlineDate);

  let noticeStatus: StageStatus;
  if (input.noticeSentDate) {
    noticeStatus =
      diffDaysIso(input.noticeSentDate, noticeDeadlineDate) >= 0 ? 'OK' : 'EXPIRED';
  } else if (noticeDaysRemaining < 0) {
    noticeStatus = 'EXPIRED';
  } else if (noticeDaysRemaining <= 7) {
    noticeStatus = 'WARNING';
  } else {
    noticeStatus = 'PENDING';
  }

  let paymentWindowEndDate: string | null = null;
  let causeOfActionDate: string | null = null;
  let complaintDeadlineDate: string | null = null;
  let complaintDaysRemaining: number | null = null;
  let complaintStatus: StageStatus = 'PENDING';

  if (input.noticeReceivedDate) {
    // Sec. 138 Proviso (c): 15-day payment window from receipt by drawer
    paymentWindowEndDate = addDaysIso(input.noticeReceivedDate, 15);
    // Cause of action arises on the 16th day if drawer fails to pay
    causeOfActionDate = addDaysIso(input.noticeReceivedDate, 16);
    // Sec. 142(1)(b): Complaint within 1 calendar month from cause of action
    complaintDeadlineDate = addCalendarMonthsIso(causeOfActionDate, 1);
    complaintDaysRemaining = diffDaysIso(today, complaintDeadlineDate);

    if (diffDaysIso(today, paymentWindowEndDate) >= 0) {
      complaintStatus = 'PENDING';
    } else if (complaintDaysRemaining < 0) {
      complaintStatus = 'EXPIRED';
    } else if (complaintDaysRemaining <= 7) {
      complaintStatus = 'WARNING';
    } else {
      complaintStatus = 'OK';
    }
  }

  return {
    chequeExpiryDate,
    presentedWithinValidity,
    noticeDeadlineDate,
    noticeDaysRemaining,
    noticeStatus,
    paymentWindowEndDate,
    causeOfActionDate,
    complaintDeadlineDate,
    complaintDaysRemaining,
    complaintStatus
  };
}

export const NI138_FIVE_QUESTIONS = [
  {
    id: 1,
    qKn: '1. ಕಾನೂನು ಏನು ಹೇಳುತ್ತದೆ?',
    qEn: '1. What does the law say?',
    aKn: 'ನೆಗೋಷಿಯಬಲ್ ಇನ್‌ಸ್ಟ್ರುಮೆಂಟ್ಸ್ ಕಾಯ್ದೆ (NI Act, 1881) ಸೆಕ್ಷನ್ 138 ರ ಅಡಿ, ಕಾನೂನುಬದ್ಧ ಸಾಲ/ಬಾಕಿ ತೀರಿಸಲು ನೀಡಿದ ಚೆಕ್ ಖಾತೆಯಲ್ಲಿ ಹಣವಿಲ್ಲದೆ ಅಥವಾ ನಿಗದಿತ ಮಿತಿ ಮೀರಿ ಬೌನ್ಸ್ ಆದರೆ ಅದು ಕ್ರಿಮಿನಲ್ ಅಪರಾಧವಾಗುತ್ತದೆ (2 ವರ್ಷದವರೆಗೆ ಜೈಲು ಅಥವಾ ಚೆಕ್ ಮೊತ್ತದ ದುಪ್ಪಟ್ಟು ದಂಡ, ಅಥವಾ ಎರಡೂ).',
    aEn: 'Under Section 138 of the Negotiable Instruments Act, 1881, dishonour of a cheque issued towards a legally enforceable debt or liability due to insufficient funds or exceeding arrangement is an offence punishable with up to 2 years imprisonment, fine up to twice the cheque amount, or both.'
  },
  {
    id: 2,
    qKn: '2. ಅಧಿಕೃತ ಮೂಲ ಎಲ್ಲಿದೆ?',
    qEn: '2. Where does it come from?',
    aKn: 'ಭಾರತ ಸರ್ಕಾರದ India Code ಪೋರ್ಟಲ್‌ನಲ್ಲಿರುವ Negotiable Instruments Act, 1881 (ಸೆಕ್ಷನ್ 138, 142, 143A, 147, 148) ಮತ್ತು RBI ಯ 3 ತಿಂಗಳ ಚೆಕ್ ಮಾನ್ಯತೆ ಸುತ್ತೋಲೆ (01 ಏಪ್ರಿಲ್ 2012 ರಿಂದ ಜಾರಿ).',
    aEn: 'Negotiable Instruments Act, 1881 (Sections 138, 142, 143A, 147, 148) on India Code, read with the RBI circular reducing cheque validity from 6 months to 3 months.'
  },
  {
    id: 3,
    qKn: '3. ಇದು ಈಗ ಮತ್ತು ಇಲ್ಲಿ ಅನ್ವಯಿಸುತ್ತದೆಯೇ?',
    qEn: '3. Is it current and applicable here?',
    aKn: 'ಹೌದು. NI Act ವಿಶೇಷ ಕೇಂದ್ರೀಯ ಕಾಯ್ದೆಯಾಗಿದ್ದು ಜುಲೈ 1, 2024 ರ ನಂತರವೂ ಯಥಾವತ್ತಾಗಿ ಜಾರಿಯಲ್ಲಿದೆ (ವಿಚಾರಣಾ ಪ್ರಕ್ರಿಯೆಗೆ BNSS, 2023 ಅನ್ವಯಿಸುತ್ತದೆ). ಸೆಕ್ಷನ್ 142(2) ಅಡಿ ಚೆಕ್ ಜಮಾ ಮಾಡಿದ ನಿಮ್ಮ (Payee) ಬ್ಯಾಂಕ್ ಶಾಖೆಯ ವ್ಯಾಪ್ತಿಯ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ನ್ಯಾಯಾಲಯದಲ್ಲಿ ದೂರು ಸಲ್ಲಿಸಬೇಕು.',
    aEn: 'Yes. The NI Act is a special central statute that continues in force post-1 July 2024 (with BNSS, 2023 governing procedural aspects). Under Sec. 142(2), territorial jurisdiction lies with the Magistrate court where the payee maintains the collection bank branch.'
  },
  {
    id: 4,
    qKn: '4. ಹಕ್ಕುಗಳು, ಮಿತಿಗಳು ಮತ್ತು ಪರ್ಯಾಯ ಮಾರ್ಗಗಳು?',
    qEn: '4. Rights, risks, limitations & lawful alternatives?',
    aKn: '• ಉಡುಗೊರೆ, ದಾನ ಅಥವಾ ಕಾಲಮಿತಿ ಮೀರಿದ (Time-barred) ಸಾಲಕ್ಕೆ ಕೊಟ್ಟ ಚೆಕ್‌ಗೆ Sec. 138 ಅನ್ವಯಿಸುವುದಿಲ್ಲ.\n• Sec. 142(1)(b) ಅಡಿ 1 ತಿಂಗಳು ಮೀರಿದರೆ ನ್ಯಾಯಾಲಯದ ವಿವೇಚನೆಯಂತೆ (Sufficient Cause) ಮಾತ್ರ ವಿಳಂಬ ಮನ್ನಾ ಸಾಧ್ಯ.\n• Sec. 143A ಅಡಿ ನ್ಯಾಯಾಲಯ ವಿವೇಚನೆಯಂತೆ 20% ವರೆಗೆ ಮಧ್ಯಂತರ ಪರಿಹಾರ ಆದೇಶಿಸಬಹುದು.\n• ಪರ್ಯಾಯ: Sec. 147 ಅಡಿ ಲೋಕ ಅದಾಲತ್ / ಮಧ್ಯಸ್ಥಿಕೆಯಲ್ಲಿ ರಾಜಿ (Compounding), ಅಥವಾ ಸಿವಿಲ್ ವಸೂಲಿ ದಾವೆ (3 ವರ್ಷಗಳ ಕಾಲಮಿತಿ).',
    aEn: '• Does not apply to cheques given as gifts, charity, or time-barred debts.\n• Delay past 1 month under Sec. 142(1)(b) may be condoned only on showing sufficient cause (discretionary).\n• Sec. 143A interim compensation (up to 20%) is discretionary, not automatic.\n• Lawful alternatives: Compounding/settlement via Lok Adalat or Mediation (Sec. 147), or Civil Summary Suit (Order XXXVII CPC, 3-year limitation).'
  },
  {
    id: 5,
    qKn: '5. ಮುಂದಿನ ಸರಿಯಾದ ಹೆಜ್ಜೆ & ಸಿದ್ಧಪಡಿಸಬೇಕಾದ ದಾಖಲೆಗಳು?',
    qEn: '5. What is the next step & what should I prepare?',
    aKn: 'ಬ್ಯಾಂಕ್ ರಿಟರ್ನ್ ಮೆಮೊ ಸಿಕ್ಕ 30 ದಿನದೊಳಗೆ ವಕೀಲರ ಮೂಲಕ ಲಿಖಿತ Statutory Demand Notice ಅನ್ನು RPAD / Speed Post ಮೂಲಕ ಕಳುಹಿಸಿ. ಮೂಲ ಚೆಕ್, ಬ್ಯಾಂಕ್ ರಿಟರ್ನ್ ಮೆಮೊ, ಅಂಚೆ ರಸೀದಿ ಮತ್ತು ಆನ್‌ಲೈನ್ ಟ್ರ್ಯಾಕಿಂಗ್ ವರದಿಯನ್ನು ಸುರಕ್ಷಿತವಾಗಿಡಿ.',
    aEn: 'Send a written Statutory Demand Notice via RPAD/Speed Post within 30 days of the bank return memo. Preserve the original cheque, stamped bank return memo, postal dispatch receipt, and delivery tracking report.'
  }
] as const;

export const NI138_CHECKLIST = [
  {
    kn: 'ಮೂಲ ಬೌನ್ಸ್ ಆದ ಚೆಕ್ (Original Dishonoured Cheque) — ಸ್ಟೇಪಲ್ ಅಥವಾ ಹಾನಿ ಮಾಡಬೇಡಿ',
    en: 'Original dishonoured cheque (do not damage or overwrite)'
  },
  {
    kn: 'ಬ್ಯಾಂಕ್ ಸೀಲ್ ಮತ್ತು ಕಾರಣ ಸಹಿತ Return Memo (ದಿನಾಂಕ ಸ್ಪಷ್ಟವಾಗಿರಬೇಕು)',
    en: 'Stamped Bank Return Memo clearly showing date & dishonour reason'
  },
  {
    kn: '30 ದಿನದೊಳಗೆ ಕಳುಹಿಸಿದ ಲಿಖಿತ Demand Notice ನ ಸಹಿ ಮಾಡಿದ ಪ್ರತಿ',
    en: 'Signed copy of Statutory Demand Notice dispatched within 30 days'
  },
  {
    kn: 'RPAD / Speed Post ಮೂಲ ರಸೀದಿ ಮತ್ತು India Post ಡೆಲಿವರಿ ಟ್ರ್ಯಾಕಿಂಗ್ / ಹಿಂತಿರುಗಿದ ಲಕೋಟೆ',
    en: 'Original RPAD / Speed Post receipt & India Post tracking or returned unclaimed cover'
  },
  {
    kn: 'ಸಾಲ ಅಥವಾ ವ್ಯವಹಾರ ಸಾಬೀತುಪಡಿಸುವ ದಾಖಲೆಗಳು (ಇನ್‌ವಾಯ್ಸ್, ಒಪ್ಪಂದ, ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್, WhatsApp/ಇಮೇಲ್)',
    en: 'Proof of legally enforceable debt (invoice, agreement, bank transfer, written messages)'
  },
  {
    kn: 'ನಿಮ್ಮ (Payee) ಬ್ಯಾಂಕ್ ಶಾಖೆಯ ವಿಳಾಸ ದೃಢೀಕರಣ (Sec. 142(2) ನ್ಯಾಯಾಲಯದ ವ್ಯಾಪ್ತಿಗಾಗಿ)',
    en: 'Proof of Payee bank branch location (for Sec. 142(2) Magistrate jurisdiction)'
  }
] as const;