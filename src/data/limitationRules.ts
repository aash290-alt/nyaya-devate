import type { VerifiedLegalMeta } from './types';

export interface LimitationRule extends VerifiedLegalMeta {
  id: string;
  categoryKn: string;
  categoryEn: string;
  actAndSection: string;
  unit: 'days' | 'months' | 'years';
  duration: number;
  triggerRuleKn: string;
  triggerRuleEn: string;
  sec5CondonationApplies: boolean;
  condonationNoteKn: string;
  condonationNoteEn: string;
  exceptionsKn: string[];
  exceptionsEn: string[];
  isChequeBounceChain?: boolean;
}

export const LIMITATION_RULES: readonly LimitationRule[] = [
  {
    id: 'consumer-complaint',
    categoryKn: 'ಗ್ರಾಹಕ ದೂರು (e-Jagriti — District/State/National)',
    categoryEn: 'Consumer Complaint (e-Jagriti Commission)',
    actAndSection: 'Consumer Protection Act, 2019 — Section 69',
    unit: 'years',
    duration: 2,
    triggerRuleKn: 'ಸರಕು ದೋಷ, ಸೇವಾ ಲೋಪ ಅಥವಾ ಕ್ಲೈಮ್ ತಿರಸ್ಕಾರ (Cause of Action) ಉಂಟಾದ ದಿನಾಂಕದಿಂದ.',
    triggerRuleEn: 'From the date on which the cause of action arose (defect, deficiency, or claim rejection).',
    sec5CondonationApplies: true,
    condonationNoteKn: 'ಸೂಕ್ತ ಕಾರಣ (Sufficient Cause) ತೋರಿಸಿ ಪ್ರತ್ಯೇಕ ವಿಳಂಬ ಮನ್ನಾ ಅರ್ಜಿ ಸಲ್ಲಿಸಿದರೆ ಆಯೋಗವು ವಿಳಂಬ ಮನ್ನಿಸಬಹುದು (Sec. 69(2)).',
    condonationNoteEn: 'Commission may condone delay under Sec. 69(2) if sufficient cause is shown via a formal condonation application.',
    exceptionsKn: [
      'ನಿರಂತರ ಸೇವಾ ಲೋಪ (Continuing Cause of Action — ಉದಾ: ಫ್ಲಾಟ್ ಹಸ್ತಾಂತರ ವಿಳಂಬ) ಇದ್ದರೆ ಅವಧಿ ಮುಂದುವರಿಯಬಹುದು.',
      'ಕೇವಲ ಇಮೇಲ್/ರಿಮೈಂಡರ್ ಕಳುಹಿಸುವುದರಿಂದ ಕಾನೂನು ಅವಧಿ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ವಿಸ್ತರಿಸುವುದಿಲ್ಲ.'
    ],
    exceptionsEn: [
      'Continuing cause of action (e.g., ongoing failure to hand over possession) may keep limitation alive.',
      'Merely sending repeated reminders or emails does not automatically extend limitation.'
    ],
    officialSourceName: 'India Code — Consumer Protection Act, 2019',
    officialUrl: 'https://indiacode.gov.in/handle/123456789/567968',
    effectiveFrom: '2020-07-20',
    lastVerifiedDate: '2026-12-17'
  },
  {
    id: 'money-recovery-suit',
    categoryKn: 'ಹಣ ಮರುಪಡೆಯುವಿಕೆ / ಸಾಲ / ಒಪ್ಪಂದ ಉಲ್ಲಂಘನೆ ಸಿವಿಲ್ ದಾವೆ',
    categoryEn: 'Civil Suit for Money Recovery / Unpaid Dues / Breach of Contract',
    actAndSection: 'Limitation Act, 1963 — Schedule Articles 19, 21, 55',
    unit: 'years',
    duration: 3,
    triggerRuleKn: 'ಸಾಲ ನೀಡಿದ ದಿನಾಂಕ, ಪಾವತಿಗೆ ನಿಗದಿಪಡಿಸಿದ ಕೊನೆಯ ದಿನಾಂಕ ಅಥವಾ ಒಪ್ಪಂದ ಉಲ್ಲಂಘನೆಯಾದ ದಿನಾಂಕದಿಂದ.',
    triggerRuleEn: 'From date loan was made, stipulated repayment due date, or date contract was broken.',
    sec5CondonationApplies: false,
    condonationNoteKn: 'ಗಮನಿಸಿ: ಮೂಲ ಸಿವಿಲ್ ದಾವೆಗಳಿಗೆ (Original Civil Suits) Limitation Act ಸೆಕ್ಷನ್ 5 ರ ವಿಳಂಬ ಮನ್ನಾ ಅನ್ವಯಿಸುವುದಿಲ್ಲ! 3 ವರ್ಷ ಮೀರಿದರೆ ದಾವೆ ವಜಾಗೊಳ್ಳುತ್ತದೆ.',
    condonationNoteEn: 'CRITICAL: Section 5 condonation of delay does NOT apply to original civil suits! Filing after 3 years makes the suit time-barred unless a statutory exclusion applies.',
    exceptionsKn: [
      'ಸೆಕ್ಷನ್ 18: 3 ವರ್ಷ ಮುಗಿಯುವ ಮೊದಲೇ ಸಾಲಗಾರನು ಲಿಖಿತವಾಗಿ ಸಾಲ ಒಪ್ಪಿಕೊಂಡರೆ (Written Acknowledgment — ಇಮೇಲ್/WhatsApp ಸಹಿತ) ಹೊಸದಾಗಿ 3 ವರ್ಷ ಆರಂಭವಾಗುತ್ತದೆ.',
      'ಸೆಕ್ಷನ್ 19: ಅವಧಿಯೊಳಗೆ ಭಾಗಶಃ ಹಣ ಪಾವತಿ (Part-payment) ಮಾಡಿದರೆ ಹೊಸ ಅವಧಿ ಆರಂಭವಾಗಬಹುದು.',
      'ಸೆಕ್ಷನ್ 6/7: ದೂರುದಾರರು ಅಪ್ರಾಪ್ತರಾಗಿದ್ದರೆ ವಯಸ್ಕರಾದ ನಂತರ ಅವಧಿ ಎಣಿಕೆ.'
    ],
    exceptionsEn: [
      'Sec. 18: A signed written acknowledgment of liability before expiry starts a fresh 3-year period.',
      'Sec. 19: A recorded part-payment before expiry can start a fresh limitation period.',
      'Sec. 6–7: Legal disability (minority/unsoundness of mind) pauses commencement until disability ceases.'
    ],
    officialSourceName: 'India Code — Limitation Act, 1963',
    officialUrl: 'https://indiacode.gov.in/handle/123456789/549125',
    effectiveFrom: '1964-01-01',
    lastVerifiedDate: '2026-12-17'
  },
  {
    id: 'cheque-bounce-138',
    categoryKn: 'ಚೆಕ್ ಬೌನ್ಸ್ (NI Act Sec. 138 — ನೋಟಿಸ್ & ದೂರು ಸರಣಿ)',
    categoryEn: 'Cheque Bounce (NI Act Sec. 138 — Notice & Complaint Chain)',
    actAndSection: 'Negotiable Instruments Act, 1881 — Sections 138 & 142',
    unit: 'days',
    duration: 30,
    triggerRuleKn: 'ಬ್ಯಾಂಕ್ ಚೆಕ್ ರಿಟರ್ನ್ ಮೆಮೊ (Cheque Return Memo) ನಿಮ್ಮ ಕೈಸೇರಿದ ದಿನಾಂಕದಿಂದ 30 ದಿನಗಳೊಳಗೆ ಲೀಗಲ್ ನೋಟಿಸ್ ಕಳುಹಿಸಬೇಕು.',
    triggerRuleEn: 'Send formal written demand notice within 30 days of receiving the Bank Return Memo.',
    sec5CondonationApplies: true,
    condonationNoteKn: '30 ದಿನಗಳ ನೋಟಿಸ್ ಅವಧಿಗೆ ವಿನಾಯಿತಿ ಇಲ್ಲ! ಆದರೆ ನೋಟಿಸ್‌ನ 15 ದಿನಗಳ ನಂತರ ದೂರು ದಾಖಲಿಸುವ 1 ತಿಂಗಳ ಅವಧಿಯಲ್ಲಿ ವಿಳಂಬವಾದರೆ Sec. 142(1)(b) ಅಡಿ ಸೂಕ್ತ ಕಾರಣಕ್ಕೆ ಮನ್ನಾ ಕೇಳಬಹುದು.',
    condonationNoteEn: 'The 30-day statutory notice deadline is STRICT (no condonation). Only delay in filing the court complaint after the 15-day grace window can be condoned for sufficient cause under Sec. 142(1)(b) proviso.',
    exceptionsKn: [
      'ಚೆಕ್ ದಿನಾಂಕದಿಂದ 3 ತಿಂಗಳೊಳಗೆ ಬ್ಯಾಂಕ್‌ಗೆ ಹಾಜರುಪಡಿಸಿರಬೇಕು (RBI ನಿಯಮ).',
      '15 ದಿನಗಳ ಪಾವತಿ ಅವಧಿಯು ಆರೋಪಿಗೆ ನೋಟಿಸ್ ತಲುಪಿದ (Service Date) ದಿನಾಂಕದಿಂದ ಆರಂಭವಾಗುತ್ತದೆ — ಕಳುಹಿಸಿದ ದಿನಾಂಕದಿಂದಲ್ಲ!'
    ],
    exceptionsEn: [
      'Cheque must first be presented to the bank within 3 months of its date.',
      'The 15-day repayment window starts when the drawer RECEIVES the notice (not when you post it).'
    ],
    isChequeBounceChain: true,
    officialSourceName: 'India Code — Negotiable Instruments Act, 1881',
    officialUrl: 'https://indiacode.gov.in/handle/123456789/548923',
    effectiveFrom: '1989-04-01',
    lastVerifiedDate: '2026-12-17'
  },
  {
    id: 'rti-first-appeal',
    categoryKn: 'RTI ಪ್ರಥಮ ಮೇಲ್ಮನವಿ (First Appeal)',
    categoryEn: 'RTI First Appeal (After PIO Refusal / 30-Day Silence)',
    actAndSection: 'Right to Information Act, 2005 — Section 19(1)',
    unit: 'days',
    duration: 30,
    triggerRuleKn: 'PIO ಉತ್ತರ ದೊರೆತ ದಿನಾಂಕದಿಂದ ಅಥವಾ ಅರ್ಜಿ ಸಲ್ಲಿಸಿದ 30 ದಿನ ಕಳೆದರೂ ಉತ್ತರ ಬಾರದಿದ್ದ ದಿನಾಂಕದಿಂದ.',
    triggerRuleEn: 'From receipt of PIO decision, or from expiry of the 30-day period if no reply was received.',
    sec5CondonationApplies: true,
    condonationNoteKn: 'ಸೂಕ್ತ ಕಾರಣದಿಂದ ಸಮಯಕ್ಕೆ ಸರಿಯಾಗಿ ಮೇಲ್ಮನವಿ ಸಲ್ಲಿಸಲಾಗದಿದ್ದರೆ ಪ್ರಥಮ ಮೇಲ್ಮನವಿ ಪ್ರಾಧಿಕಾರ (FAA) ವಿಳಂಬ ಮನ್ನಿಸಬಹುದು (Sec. 19(1) proviso).',
    condonationNoteEn: 'First Appellate Authority may admit an appeal after 30 days if satisfied the appellant was prevented by sufficient cause.',
    exceptionsKn: [
      'ಜೀವ ಅಥವಾ ಸ್ವಾತಂತ್ರ್ಯಕ್ಕೆ ಸಂಬಂಧಿಸಿದ RTI ಅರ್ಜಿಗೆ PIO ಉತ್ತರ ಅವಧಿ ಕೇವಲ 48 ಗಂಟೆಗಳು (Sec. 7(1)).',
      'ದ್ವಿತೀಯ ಮೇಲ್ಮನವಿ (Second Appeal — KIC/CIC) ಗಡುವು ಪ್ರಥಮ ಮೇಲ್ಮನವಿ ಆದೇಶದಿಂದ 90 ದಿನಗಳು.'
    ],
    exceptionsEn: [
      'If information concerns life or liberty of a person, PIO reply time is 48 hours (Sec. 7(1)).',
      'Second Appeal to KIC/CIC must be filed within 90 days of the First Appellate order.'
    ],
    officialSourceName: 'India Code — Right to Information Act, 2005',
    officialUrl: 'https://indiacode.gov.in/handle/123456789/587926',
    effectiveFrom: '2005-10-12',
    lastVerifiedDate: '2026-12-17'
  },
  {
    id: 'civil-appeal-hc',
    categoryKn: 'ಹೈಕೋರ್ಟ್ ಸಿವಿಲ್ ಮೇಲ್ಮನವಿ (Civil Appeal to High Court)',
    categoryEn: 'Civil Appeal to High Court (Under CPC)',
    actAndSection: 'Limitation Act, 1963 — Article 116(a)',
    unit: 'days',
    duration: 90,
    triggerRuleKn: 'ಕೆಳ ನ್ಯಾಯಾಲಯದ ಡಿಕ್ರಿ ಅಥವಾ ಆದೇಶ ಪ್ರಕಟವಾದ ದಿನಾಂಕದಿಂದ.',
    triggerRuleEn: 'From the date of the decree or order appealed against.',
    sec5CondonationApplies: true,
    condonationNoteKn: 'ಸೆಕ್ಷನ್ 5 ವಿಳಂಬ ಮನ್ನಾ ಅನ್ವಯಿಸುತ್ತದೆ; ಹಾಗೂ ಸೆಕ್ಷನ್ 12 ರಡಿ ಆದೇಶದ ದೃಢೀಕೃತ ಪ್ರತಿ (Certified Copy) ಪಡೆಯಲು ಬೇಕಾದ ದಿನಗಳನ್ನು ಕಳೆಯಲಾಗುತ್ತದೆ.',
    condonationNoteEn: 'Sec. 5 condonation applies for sufficient cause, and time taken to obtain a Certified Copy of the judgment/decree is excluded under Sec. 12.',
    exceptionsKn: [
      'ಸೆಕ್ಷನ್ 4: ಕೊನೆಯ ದಿನಾಂಕದಂದು ನ್ಯಾಯಾಲಯಕ್ಕೆ ರಜೆ ಇದ್ದರೆ, ನ್ಯಾಯಾಲಯ ಪುನರಾರಂಭವಾಗುವ ಮೊದಲ ದಿನ ಸಲ್ಲಿಸಬಹುದು.',
      'ವಿಶೇಷ ಕಾಯ್ದೆಗಳು (ಉದಾ: Commercial Courts Act 60 ದಿನ) ಪ್ರತ್ಯೇಕ ಕಡಿಮೆ ಅವಧಿ ಹೊಂದಿರಬಹುದು.'
    ],
    exceptionsEn: [
      'Sec. 4: If court is closed on the expiry day, filing on the next reopening day is valid.',
      'Special statutes (e.g., Commercial Courts Act: 60 days) override general Limitation Act periods.'
    ],
    officialSourceName: 'India Code — Limitation Act, 1963',
    officialUrl: 'https://indiacode.gov.in/handle/123456789/549125',
    effectiveFrom: '1964-01-01',
    lastVerifiedDate: '2026-12-17'
  },
  {
    id: 'immovable-property-title',
    categoryKn: 'ಸ್ಥಿರಾಸ್ತಿ ಸ್ವಾಧೀನ ದಾವೆ (Possession Based on Title)',
    categoryEn: 'Suit for Possession of Immovable Property Based on Title',
    actAndSection: 'Limitation Act, 1963 — Article 65',
    unit: 'years',
    duration: 12,
    triggerRuleKn: 'ಪ್ರತಿವಾದಿಯ ಸ್ವಾಧೀನವು ಮಾಲೀಕರ ಹಕ್ಕಿಗೆ ವಿರುದ್ಧವಾಗಿ (Adverse Possession) ಆರಂಭವಾದ ದಿನಾಂಕದಿಂದ.',
    triggerRuleEn: 'From when possession of the defendant becomes adverse to the plaintiff.',
    sec5CondonationApplies: false,
    condonationNoteKn: 'ಮೂಲ ಸಿವಿಲ್ ದಾವೆಯಾಗಿರುವುದರಿಂದ ಸೆಕ್ಷನ್ 5 ವಿಳಂಬ ಮನ್ನಾ ಅನ್ವಯಿಸುವುದಿಲ್ಲ.',
    condonationNoteEn: 'Original civil suit — Section 5 condonation does NOT apply.',
    exceptionsKn: [
      'ಕೇವಲ ಅನುಮತಿ-ಆಧಾರಿತ ವಾಸ (Permissive possession — ಬಾಡಿಗೆದಾರರು/ಸಂಬಂಧಿಕರು) ಸ್ವಯಂಚಾಲಿತವಾಗಿ Adverse Possession ಆಗುವುದಿಲ್ಲ.',
      'ಸರ್ಕಾರಿ ಆಸ್ತಿಗೆ ಸಂಬಂಧಿಸಿದಂತೆ ಪ್ರತ್ಯೇಕ 30 ವರ್ಷಗಳ ಅವಧಿ (Article 112) ಅನ್ವಯಿಸುತ್ತದೆ.'
    ],
    exceptionsEn: [
      'Permissive occupation (tenants/licensees) does not automatically start adverse possession.',
      'Suits by or on behalf of the Government carry a 30-year period under Article 112.'
    ],
    officialSourceName: 'India Code — Limitation Act, 1963',
    officialUrl: 'https://indiacode.gov.in/handle/123456789/549125',
    effectiveFrom: '1964-01-01',
    lastVerifiedDate: '2026-12-17'
  }
] as const;

function parseIsoDate(iso: string): [number, number, number] {
  const parts = iso.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) {
    throw new Error(`Invalid ISO date: ${iso}`);
  }
  return [parts[0], parts[1], parts[2]];
}

function formatUtcIso(d: Date): string {
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function addCalendarDuration(
  startIso: string,
  amount: number,
  unit: 'days' | 'months' | 'years'
): string {
  const [y, m, d] = parseIsoDate(startIso);
  if (unit === 'days') {
    const dt = new Date(Date.UTC(y, m - 1, d + amount));
    return formatUtcIso(dt);
  }
  const targetMonths = unit === 'years' ? m - 1 + amount * 12 : m - 1 + amount;
  const targetYear = y + Math.floor(targetMonths / 12);
  const normalizedMonth = ((targetMonths % 12) + 12) % 12;
  const lastDayOfTargetMonth = new Date(Date.UTC(targetYear, normalizedMonth + 1, 0)).getUTCDate();
  const clampedDay = Math.min(d, lastDayOfTargetMonth);
  return formatUtcIso(new Date(Date.UTC(targetYear, normalizedMonth, clampedDay)));
}

export function diffDays(fromIso: string, toIso: string): number {
  const [y1, m1, d1] = parseIsoDate(fromIso);
  const [y2, m2, d2] = parseIsoDate(toIso);
  const ms1 = Date.UTC(y1, m1 - 1, d1);
  const ms2 = Date.UTC(y2, m2 - 1, d2);
  return Math.round((ms2 - ms1) / (24 * 60 * 60 * 1000));
}

export interface LimitationCalculation {
  rule: LimitationRule;
  startDate: string;
  deadlineDate: string;
  daysRemaining: number;
  isExpired: boolean;
  chequeChain?: {
    noticeDeadline: string;
    examplePaymentWindowEnd: string;
    exampleComplaintDeadline: string;
  };
}

export function calculateLimitation(
  ruleId: string,
  startDateIso: string,
  todayIso: string = new Date().toISOString().slice(0, 10)
): LimitationCalculation {
  const rule = LIMITATION_RULES.find((r) => r.id === ruleId);
  if (!rule) {
    throw new Error(`Unknown limitation rule: ${ruleId}`);
  }
  const deadlineDate = addCalendarDuration(startDateIso, rule.duration, rule.unit);
  const daysRemaining = diffDays(todayIso, deadlineDate);

  const result: LimitationCalculation = {
    rule,
    startDate: startDateIso,
    deadlineDate,
    daysRemaining,
    isExpired: daysRemaining < 0
  };

  if (rule.isChequeBounceChain) {
    const noticeDeadline = deadlineDate;
    const examplePaymentWindowEnd = addCalendarDuration(noticeDeadline, 15, 'days');
    const exampleComplaintDeadline = addCalendarDuration(examplePaymentWindowEnd, 1, 'months');
    result.chequeChain = {
      noticeDeadline,
      examplePaymentWindowEnd,
      exampleComplaintDeadline
    };
  }

  return result;
}