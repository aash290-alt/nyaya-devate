import type { VerifiedLegalMeta } from './types';

export const KARNATAKA_INCOME_LIMIT_INR = 300_000;
export const SUPREME_COURT_INCOME_LIMIT_INR = 500_000;

export const LEGAL_AID_META: VerifiedLegalMeta = {
  officialSourceName: 'Legal Services Authorities Act, 1987 (Sec. 12 & 13) & KSLSA',
  officialUrl: 'https://karnataka.nalsa.gov.in/',
  effectiveFrom: '1995-11-09',
  lastVerifiedDate: '2026-12-17'
};

export interface Sec12Category {
  id: string;
  clause: string;
  labelKn: string;
  labelEn: string;
}

export const SEC12_UNCONDITIONAL_CATEGORIES: readonly Sec12Category[] = [
  {
    id: 'sc-st',
    clause: 'Sec. 12(a)',
    labelKn: 'ಪರಿಶಿಷ್ಟ ಜಾತಿ ಅಥವಾ ಪರಿಶಿಷ್ಟ ಪಂಗಡ (SC / ST) ಸದಸ್ಯರು',
    labelEn: 'Member of a Scheduled Caste (SC) or Scheduled Tribe (ST)'
  },
  {
    id: 'trafficking',
    clause: 'Sec. 12(b)',
    labelKn: 'ಮಾನವ ಕಳ್ಳಸಾಗಣೆ ಅಥವಾ ಬಲವಂತದ ದುಡಿಮೆ (Begar) ಸಂತ್ರಸ್ತರು',
    labelEn: 'Victim of trafficking in human beings or begar'
  },
  {
    id: 'woman-child',
    clause: 'Sec. 12(c)',
    labelKn: 'ಮಹಿಳೆ ಅಥವಾ 18 ವರ್ಷದೊಳಗಿನ ಮಗು (ಆದಾಯ ಮಿತಿ ಅನ್ವಯಿಸುವುದಿಲ್ಲ)',
    labelEn: 'Woman or Child under 18 years (no income limit)'
  },
  {
    id: 'disability',
    clause: 'Sec. 12(d)',
    labelKn: 'ವಿಕಲಚೇತನ ವ್ಯಕ್ತಿ (Person with Disability)',
    labelEn: 'Person with Disability (RPwD Act)'
  },
  {
    id: 'disaster-atrocity',
    clause: 'Sec. 12(e)',
    labelKn: 'ಪ್ರಕೃತಿ ವಿಕೋಪ, ಜಾತಿ ದೌರ್ಜನ್ಯ, ಜನಾಂಗೀಯ ಹಿಂಸೆ ಅಥವಾ ಕೈಗಾರಿಕಾ ದುರಂತದ ಸಂತ್ರಸ್ತರು',
    labelEn: 'Victim of mass disaster, ethnic/caste atrocity, flood, drought, earthquake, or industrial disaster'
  },
  {
    id: 'industrial-workman',
    clause: 'Sec. 12(f)',
    labelKn: 'ಕೈಗಾರಿಕಾ ಕಾರ್ಮಿಕ (Industrial Workman)',
    labelEn: 'Industrial workman'
  },
  {
    id: 'custody',
    clause: 'Sec. 12(g)',
    labelKn: 'ನ್ಯಾಯಾಂಗ ಬಂಧನದಲ್ಲಿರುವವರು / ಬಾಲಮಂದಿರ / ರಕ್ಷಣಾ ಗೃಹದಲ್ಲಿರುವವರು',
    labelEn: 'Person in custody (including protective home, juvenile home, or psychiatric hospital)'
  }
] as const;

export interface LegalAidInput {
  selectedCategories: string[];
  annualIncomeInr: number;
  courtLevel: 'KARNATAKA_COURTS' | 'SUPREME_COURT';
}

export interface LegalAidResult {
  eligible: boolean;
  basisClause: string;
  headlineKn: string;
  headlineEn: string;
  detailsKn: string;
  detailsEn: string;
  sec13NoteKn: string;
  sec13NoteEn: string;
}

export function evaluateLegalAidEligibility(input: LegalAidInput): LegalAidResult {
  const matched = SEC12_UNCONDITIONAL_CATEGORIES.filter((c) =>
    input.selectedCategories.includes(c.id)
  );

  const sec13NoteKn =
    'ಸೆಕ್ಷನ್ 13 ಷರತ್ತು: ಉಚಿತ ಕಾನೂನು ನೆರವು ಪಡೆಯಲು ಪ್ರಾಥಮಿಕವಾಗಿ ವಾದಿಸಬಹುದಾದ ಕೇಸ್ (Prima Facie Case) ಇದೆ ಎಂದು ಸಂಬಂಧಪಟ್ಟ ಕಾನೂನು ಸೇವಾ ಪ್ರಾಧಿಕಾರಕ್ಕೆ (DLSA/KSLSA) ಮನವರಿಕೆಯಾಗಬೇಕು.';
  const sec13NoteEn =
    'Section 13 Condition: Entitlement is subject to the Authority (DLSA/KSLSA) being satisfied that you have a prima facie case to prosecute or defend.';

  if (matched.length > 0) {
    const clauses = matched.map((m) => m.clause).join(', ');
    return {
      eligible: true,
      basisClause: clauses,
      headlineKn: 'ನೀವು ಉಚಿತ ಕಾನೂನು ನೆರವಿಗೆ ಅರ್ಹರಾಗಿದ್ದೀರಿ (ಆದಾಯ ಮಿತಿಯಿಲ್ಲದೆ)',
      headlineEn: 'You Are Eligible for Free Legal Aid (No Income Cap)',
      detailsKn: `Legal Services Authorities Act, 1987 ರ ${clauses} ಅಡಿ ನೀವು ಆದಾಯ ಮಿತಿಯಿಲ್ಲದೆ ಉಚಿತ ವಕೀಲರು ಮತ್ತು ಕಾನೂನು ಸೇವೆ ಪಡೆಯಲು ಅರ್ಹರು.`,
      detailsEn: `Under ${clauses} of the Legal Services Authorities Act, 1987, you qualify for free legal services regardless of annual income.`,
      sec13NoteKn,
      sec13NoteEn
    };
  }

  const limit =
    input.courtLevel === 'SUPREME_COURT'
      ? SUPREME_COURT_INCOME_LIMIT_INR
      : KARNATAKA_INCOME_LIMIT_INR;

  if (input.annualIncomeInr >= 0 && input.annualIncomeInr <= limit) {
    return {
      eligible: true,
      basisClause: 'Sec. 12(h)',
      headlineKn: 'ನೀವು ಆದಾಯ ಆಧಾರಿತ ಉಚಿತ ಕಾನೂನು ನೆರವಿಗೆ ಅರ್ಹರಾಗಿದ್ದೀರಿ',
      headlineEn: 'You Are Eligible Under the Income Threshold (Sec. 12(h))',
      detailsKn: `ನಿಮ್ಮ ವಾರ್ಷಿಕ ಆದಾಯವು ನಿಗದಿತ ಮಿತಿ (₹${limit.toLocaleString('en-IN')}) ಒಳಗಿರುವುದರಿಂದ ಸೆಕ್ಷನ್ 12(h) ಅಡಿ ಉಚಿತ ಕಾನೂನು ನೆರವಿಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು (ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ / ಅಫಿಡವಿಟ್ ಅಗತ್ಯ).`,
      detailsEn: `Your annual income is within the statutory limit (₹${limit.toLocaleString('en-IN')}). You may apply under Sec. 12(h) with an income affidavit/certificate.`,
      sec13NoteKn,
      sec13NoteEn
    };
  }

  return {
    eligible: false,
    basisClause: 'Sec. 12(h) Exceeded',
    headlineKn: 'ಸಾಮಾನ್ಯ ಆದಾಯ ಮಿತಿಗಿಂತ ಹೆಚ್ಚಿದೆ — ಪರ್ಯಾಯ ದಾರಿಗಳಿವೆ',
    headlineEn: 'Above Statutory Income Threshold — Alternative Options Available',
    detailsKn: `ಈ ನ್ಯಾಯಾಲಯ ಮಟ್ಟದ ವಾರ್ಷಿಕ ಆದಾಯ ಮಿತಿ ₹${limit.toLocaleString('en-IN')}. ನೀವು ಉಚಿತ ಲೋಕ ಅದಾಲತ್ / ಮಧ್ಯಸ್ಥಿಕೆ, Tele-Law ಮಾಹಿತಿ ಅಥವಾ ನಿಮ್ಮದೇ ವಕೀಲರನ್ನು ಸಂಪರ್ಕಿಸಲು ನಮ್ಮ Advocate Handoff PDF ಬಳಸಬಹುದು.`,
    detailsEn: `Annual income exceeds the ₹${limit.toLocaleString('en-IN')} limit for this forum. You can still use Lok Adalat / Mediation, prepare your case locally in .nyayavault, and carry our Advocate Handoff PDF to private counsel.`,
    sec13NoteKn,
    sec13NoteEn
  };
}