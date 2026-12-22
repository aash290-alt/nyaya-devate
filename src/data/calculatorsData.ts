export const PHASE4A_VERIFIED_DATE = '2026-12-18';

// ============================================================================
// 1. KARNATAKA STAMP DUTY & REGISTRATION FEE ESTIMATOR
//    Karnataka Stamp Act, 1957 (Art. 20, Art. 28, Sec. 45A) & Aug 31, 2025 Reg Fee Revision
// ============================================================================
export type KaInstrumentType =
  | 'sale-general'
  | 'sale-first-flat'
  | 'gift-family'
  | 'gift-non-family';

export type KaAreaZone = 'urban-bbmp' | 'urban-municipal' | 'rural-gp';

export interface KaStampDutyInput {
  instrument: KaInstrumentType;
  areaZone: KaAreaZone;
  considerationValue: number;
  guidanceValue: number;
}

export interface KaStampDutyResult {
  assessableValue: number;
  baseStampRatePercent: number | null;
  baseStampDuty: number;
  cessAmount: number;
  surchargeAmount: number;
  surchargeRateOnDutyPercent: number;
  totalStampDuty: number;
  effectiveStampPercent: number | null;
  registrationFeeRatePercent: number | null;
  registrationFee: number;
  isFixedRegistrationEstimate: boolean;
  grandTotal: number;
  lawRef: string;
  officialUrl: string;
  noteKn: string;
  noteEn: string;
}

export function calculateKarnatakaStampDuty(input: KaStampDutyInput): KaStampDutyResult {
  const consideration = Math.max(0, Number(input.considerationValue) || 0);
  const guidance = Math.max(0, Number(input.guidanceValue) || 0);
  const assessableValue = Math.max(consideration, guidance);

  const isRural = input.areaZone === 'rural-gp';
  const cessRateOnDuty = 0.10; // 10% cess on stamp duty
  const surchargeRateOnDuty = isRural ? 0.03 : 0.02; // 2% Urban / 3% Rural

  if (input.instrument === 'gift-family') {
    const fixedBase =
      input.areaZone === 'urban-bbmp'
        ? 5000
        : input.areaZone === 'urban-municipal'
          ? 3000
          : 1000;
    const cessAmount = Math.round(fixedBase * cessRateOnDuty);
    const surchargeAmount = Math.round(fixedBase * surchargeRateOnDuty);
    const totalStampDuty = fixedBase + cessAmount + surchargeAmount;
    const registrationFee = 1000; // Nominal fixed family gift fee estimate
    return {
      assessableValue,
      baseStampRatePercent: null,
      baseStampDuty: fixedBase,
      cessAmount,
      surchargeAmount,
      surchargeRateOnDutyPercent: surchargeRateOnDuty * 100,
      totalStampDuty,
      effectiveStampPercent: null,
      registrationFeeRatePercent: null,
      registrationFee,
      isFixedRegistrationEstimate: true,
      grandTotal: totalStampDuty + registrationFee,
      lawRef: 'Karnataka Stamp Act, 1957 — Art. 28(b) (Family Members)',
      officialUrl: 'https://kaveri.karnataka.gov.in',
      noteKn:
        'ಕುಟುಂಬ ಸದಸ್ಯರಿಗೆ (ಪತಿ/ಪತ್ನಿ, ತಂದೆ-ತಾಯಿ, ಮಕ್ಕಳು, ಸೊಸೆ, ಸಹೋದರ-ಸಹೋದರಿ ಹಾಗೂ ಮೃತ ಮಗ/ಮಗಳ ಮಕ್ಕಳು) ಮಾತ್ರ ನಿಗದಿತ ರಿಯಾಯಿತಿ ಶುಲ್ಕ ಅನ್ವಯಿಸುತ್ತದೆ. ಅಂತಿಮ ಚಲನ್ ಮೊತ್ತವನ್ನು Kaveri 2.0 ನಲ್ಲಿ ದೃಢಪಡಿಸಿಕೊಳ್ಳಿ.',
      noteEn:
        'Concessional fixed stamp duty applies strictly to statutorily defined family members (spouse, parents, children, daughter-in-law, siblings, and children of a predeceased son or daughter). Verify exact final challan on Kaveri 2.0 before payment.'
    };
  }

  let baseRate = 0.05; // 5% standard
  let lawRef = 'Karnataka Stamp Act, 1957 — Art. 20 & Sec. 45A; Reg. Fee 2% (w.e.f. 31-08-2025)';

  if (input.instrument === 'sale-first-flat') {
    if (assessableValue <= 2000000) {
      baseRate = 0.02;
    } else if (assessableValue <= 4500000) {
      baseRate = 0.03;
    } else {
      baseRate = 0.05;
    }
    lawRef = 'Karnataka Stamp Act, 1957 — Art. 20(1) Proviso (1st-Time Flat) & 2% Reg. Fee (2025)';
  } else if (input.instrument === 'gift-non-family') {
    baseRate = 0.05;
    lawRef = 'Karnataka Stamp Act, 1957 — Art. 28(a) (Non-Family Gift) & 2% Reg. Fee (2025)';
  }

  const baseStampDuty = Math.round(assessableValue * baseRate);
  const cessAmount = Math.round(baseStampDuty * cessRateOnDuty);
  const surchargeAmount = Math.round(baseStampDuty * surchargeRateOnDuty);
  const totalStampDuty = baseStampDuty + cessAmount + surchargeAmount;
  const registrationFeeRate = 0.02; // Revised from 1% to 2% w.e.f. 31 Aug 2025
  const registrationFee = Math.round(assessableValue * registrationFeeRate);
  const effectiveStampPercent = Number((baseRate * (1 + cessRateOnDuty + surchargeRateOnDuty) * 100).toFixed(2));

  return {
    assessableValue,
    baseStampRatePercent: baseRate * 100,
    baseStampDuty,
    cessAmount,
    surchargeAmount,
    surchargeRateOnDutyPercent: surchargeRateOnDuty * 100,
    totalStampDuty,
    effectiveStampPercent,
    registrationFeeRatePercent: registrationFeeRate * 100,
    registrationFee,
    isFixedRegistrationEstimate: false,
    grandTotal: totalStampDuty + registrationFee,
    lawRef,
    officialUrl: 'https://kaveri.karnataka.gov.in',
    noteKn:
      'ಕಲಂ 45A ಪ್ರಕಾರ ಮಾರಾಟ ಬೆಲೆ ಅಥವಾ ಸರ್ಕಾರಿ ಮಾರ್ಗಸೂಚಿ ದರ — ಯಾವುದು ಹೆಚ್ಚೋ ಅದರ ಮೇಲೆ ಶುಲ್ಕ ವಿಧಿಸಲಾಗುತ್ತದೆ. ಆಗಸ್ಟ್ 31, 2025 ರಿಂದ ಕರ್ನಾಟಕದಲ್ಲಿ ನೋಂದಣಿ ಶುಲ್ಕ 2% ಆಗಿದೆ. ಸ್ಕ್ಯಾನಿಂಗ್ ಶುಲ್ಕ ಪ್ರತ್ಯೇಕವಾಗಿರುತ್ತದೆ.',
    noteEn:
      'Under Sec. 45A, duty is levied on actual consideration or Government Guidance Value, whichever is higher. Karnataka Registration Fee is 2% w.e.f. 31 Aug 2025 (excluding nominal scanning fees).'
  };
}

// ============================================================================
// 2. CONSUMER COMMISSION PECUNIARY JURISDICTION & FILING FEE CALCULATOR
//    Consumer Protection Act, 2019 + Jurisdiction Rules, 2021 + Rule 7 (2020 Rules)
// ============================================================================
export type ConsumerForumLevel = 'DISTRICT' | 'STATE' | 'NATIONAL';

export interface ConsumerForumFeeResult {
  considerationPaid: number;
  forum: ConsumerForumLevel;
  forumNameKn: string;
  forumNameEn: string;
  filingFee: number;
  appealForumKn: string;
  appealForumEn: string;
  appealDays: number;
  limitationYears: number;
  needsEjagritiCheck: boolean;
  lawRef: string;
  officialUrl: string;
  noteKn: string;
  noteEn: string;
}

export function calculateConsumerForumFee(considerationPaidRaw: number): ConsumerForumFeeResult {
  const paid = Math.max(0, Math.round(Number(considerationPaidRaw) || 0));

  let forum: ConsumerForumLevel = 'DISTRICT';
  let forumNameKn = 'ಜಿಲ್ಲಾ ಗ್ರಾಹಕ ಆಯೋಗ (DCDRC)';
  let forumNameEn = 'District Consumer Disputes Redressal Commission (DCDRC)';
  let appealForumKn = 'ರಾಜ್ಯ ಗ್ರಾಹಕ ಆಯೋಗ (SCDRC) — 45 ದಿನಗಳಲ್ಲಿ (50% ಠೇವಣಿ)';
  let appealForumEn = 'State Commission (SCDRC) within 45 days (50% pre-deposit)';
  let appealDays = 45;

  if (paid > 20000000) {
    forum = 'NATIONAL';
    forumNameKn = 'ರಾಷ್ಟ್ರೀಯ ಗ್ರಾಹಕ ಆಯೋಗ (NCDRC, ನವದೆಹಲಿ)';
    forumNameEn = 'National Consumer Disputes Redressal Commission (NCDRC)';
    appealForumKn = 'ಭಾರತದ ಸರ್ವೋಚ್ಚ ನ್ಯಾಯಾಲಯ (Supreme Court) — 30 ದಿನಗಳಲ್ಲಿ (50% ಠೇವಣಿ)';
    appealForumEn = 'Supreme Court of India within 30 days (50% pre-deposit)';
    appealDays = 30;
  } else if (paid > 5000000) {
    forum = 'STATE';
    forumNameKn = 'ರಾಜ್ಯ ಗ್ರಾಹಕ ಆಯೋಗ (KSCDRC, ಬೆಂಗಳೂರು)';
    forumNameEn = 'State Consumer Disputes Redressal Commission (SCDRC)';
    appealForumKn = 'ರಾಷ್ಟ್ರೀಯ ಗ್ರಾಹಕ ಆಯೋಗ (NCDRC) — 30 ದಿನಗಳಲ್ಲಿ (50% ಠೇವಣಿ)';
    appealForumEn = 'National Commission (NCDRC) within 30 days (50% pre-deposit)';
    appealDays = 30;
  }

  // Rule 7 fee bands (Consumer Protection Rules, 2020)
  let filingFee = 0;
  if (paid <= 500000) filingFee = 0;
  else if (paid <= 1000000) filingFee = 200;
  else if (paid <= 2000000) filingFee = 400;
  else if (paid <= 5000000) filingFee = 1000;
  else if (paid <= 10000000) filingFee = 2000;
  else if (paid <= 20000000) filingFee = 2500;
  else if (paid <= 40000000) filingFee = 3000;
  else if (paid <= 60000000) filingFee = 4000;
  else if (paid <= 80000000) filingFee = 5000;
  else if (paid <= 100000000) filingFee = 6000;
  else filingFee = 7500;

  const needsEjagritiCheck = paid > 20000000;

  return {
    considerationPaid: paid,
    forum,
    forumNameKn,
    forumNameEn,
    filingFee,
    appealForumKn,
    appealForumEn,
    appealDays,
    limitationYears: 2,
    needsEjagritiCheck,
    lawRef: 'CPA, 2019 — Secs. 34, 47, 58 & 69; Jurisdiction Rules, 2021; CDRC Rules, 2020 (Rule 7)',
    officialUrl: 'https://e-jagriti.gov.in',
    noteKn: needsEjagritiCheck
      ? 'ವ್ಯಾಪ್ತಿಯು ಕೇಳುವ ಪರಿಹಾರದ ಮೇಲೆ ಅಲ್ಲ, ವಾಸ್ತವವಾಗಿ ಪಾವತಿಸಿದ ಬೆಲೆಯ ಮೇಲೆ ನಿರ್ಧಾರವಾಗುತ್ತದೆ. ₹2 ಕೋಟಿ ಮೇಲ್ಪಟ್ಟ NCDRC ದೂರುಗಳ ಅಂತಿಮ ಚಲನ್ ಶುಲ್ಕವನ್ನು e-Jagriti ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ದೃಢಪಡಿಸಿ.'
      : 'ವ್ಯಾಪ್ತಿಯು ನೀವು ಕೇಳುವ ಪರಿಹಾರದ ಮೊತ್ತದ ಮೇಲೆ ಅಲ್ಲ, ವಸ್ತು/ಸೇವೆಗೆ ವಾಸ್ತವವಾಗಿ ಪಾವತಿಸಿದ ಬೆಲೆಯ ಮೇಲೆ ನಿರ್ಧಾರವಾಗುತ್ತದೆ. ₹5 ಲಕ್ಷದವರೆಗಿನ ದೂರುಗಳಿಗೆ ಶುಲ್ಕ ಸಂಪೂರ್ಣ ಉಚಿತ (₹0).',
    noteEn: needsEjagritiCheck
      ? 'Jurisdiction is decided strictly by consideration actually paid—not compensation claimed. For claims above ₹2 crore at NCDRC, verify the final filing fee challan on e-Jagriti.'
      : 'Jurisdiction is determined solely by the consideration actually paid for goods/services, not total damages claimed. Complaints up to ₹5 lakh carry zero filing fee.'
  };
}

// ============================================================================
// 3. STATUTORY GRATUITY CALCULATOR
//    Payment of Gratuity Act, 1972 — Secs. 2A & 4
// ============================================================================
export type GratuityExitReason = 'resignation_retirement' | 'death_disablement';

export interface GratuityInput {
  lastDrawnBasicPlusDa: number;
  years: number;
  months: number;
  exitReason: GratuityExitReason;
  isCoveredEstablishment: boolean; // 10+ employees
}

export interface GratuityResult {
  eligible: boolean;
  borderline240DaysNote: boolean;
  effectiveYears: number;
  rawGratuity: number;
  statutoryCap: number;
  payableStatutoryGratuity: number;
  exceedsStatutoryCap: boolean;
  formulaLabel: string;
  lawRef: string;
  officialUrl: string;
  statusKn: string;
  statusEn: string;
}

export const STATUTORY_GRATUITY_CAP = 2000000; // ₹20 Lakh under Sec. 4(3)

export function calculateStatutoryGratuity(input: GratuityInput): GratuityResult {
  const wages = Math.max(0, Number(input.lastDrawnBasicPlusDa) || 0);
  const years = Math.max(0, Math.floor(Number(input.years) || 0));
  const months = Math.min(11, Math.max(0, Math.floor(Number(input.months) || 0)));

  const isDeathOrDisablement = input.exitReason === 'death_disablement';

  // Covered (10+ staff): months strictly > 6 rounds up to next full year (Sec. 4(2))
  const effectiveYears = input.isCoveredEstablishment
    ? months > 6
      ? years + 1
      : years
    : years;

  const borderline240DaysNote =
    !isDeathOrDisablement && years === 4 && months >= 8;

  const eligible = isDeathOrDisablement || years >= 5;

  const rawGratuity = input.isCoveredEstablishment
    ? Math.round((15 / 26) * wages * effectiveYears)
    : Math.round((15 / 30) * wages * effectiveYears);

  const payableStatutoryGratuity = eligible
    ? Math.min(rawGratuity, STATUTORY_GRATUITY_CAP)
    : 0;

  const exceedsStatutoryCap = eligible && rawGratuity > STATUTORY_GRATUITY_CAP;

  let statusKn = '';
  let statusEn = '';

  if (!input.isCoveredEstablishment) {
    statusKn =
      '10 ಕ್ಕಿಂತ ಕಡಿಮೆ ಸಿಬ್ಬಂದಿ ಇರುವ ಸಂಸ್ಥೆಗೆ ಗ್ರ್ಯಾಚುಟಿ ಕಾಯ್ದೆ ಕಡ್ಡಾಯವಾಗಿ ಅನ್ವಯಿಸುವುದಿಲ್ಲ. ಮಾಲೀಕರು ಸ್ವ-ಇಚ್ಛೆಯಿಂದ/ಒಪ್ಪಂದದಡಿ ನೀಡಿದರೆ ಮಾತ್ರ (Income Tax Sec. 10(10)(iii) — ಕೊನೆಯ 10 ತಿಂಗಳ ಸರಾಸರಿ ವೇತನದ 15/30 ಮಾದರಿ) ಈ ಅಂದಾಜು ಅನ್ವಯಿಸುತ್ತದೆ.';
    statusEn =
      'The Payment of Gratuity Act is not statutorily mandatory for establishments with fewer than 10 employees. This 15/30 figure is an illustrative estimate (Income Tax Act Sec. 10(10)(iii) uses 10-month average Basic+DA) if your employer pays gratuity voluntarily.';
  } else if (isDeathOrDisablement) {
    statusKn =
      effectiveYears === 0
        ? 'ಮರಣ/ಅಂಗವೈಕಲ್ಯದಲ್ಲಿ 5 ವರ್ಷದ ಷರತ್ತು ವಿನಾಯಿತಿ ಇದೆ; ಆದರೆ 6 ತಿಂಗಳೊಳಗಿನ ಸೇವೆಗೆ ಶಾಸನಬದ್ಧ ಸೂತ್ರ 0 ವರ್ಷವಾಗುತ್ತದೆ (6 ತಿಂಗಳಿಗಿಂತ ಹೆಚ್ಚಿದ್ದರೆ 1 ವರ್ಷವೆಂದು ಪರಿಗಣಿಸಲಾಗುತ್ತದೆ).'
        : 'ಮರಣ ಅಥವಾ ಅಂಗವೈಕಲ್ಯದ ಸಂದರ್ಭದಲ್ಲಿ 5 ವರ್ಷದ ಸತತ ಸೇವೆಯ ಷರತ್ತು ಅನ್ವಯಿಸುವುದಿಲ್ಲ — ಗ್ರ್ಯಾಚುಟಿ ಪಡೆಯಲು ಅರ್ಹರು (Sec. 4(1) Proviso).';
    statusEn =
      effectiveYears === 0
        ? 'The 5-year rule is waived on death/disablement, but service of 6 months or less yields 0 counted years under the statutory formula (service exceeding 6 months counts as 1 year).'
        : 'The 5-year continuous service rule is statutorily waived in cases of death or disablement (Sec. 4(1) Proviso).';
  } else if (eligible) {
    statusKn = `5+ ವರ್ಷ ಸತತ ಸೇವೆ ಪೂರ್ಣಗೊಂಡಿದೆ. ಲೆಕ್ಕಾಚಾರದ ವರ್ಷಗಳು: ${effectiveYears} ವರ್ಷ${
      months > 6 ? ' (6 ತಿಂಗಳಿಗಿಂತ ಹೆಚ್ಚಿದ್ದರಿಂದ ಮುಂದಿನ ವರ್ಷಕ್ಕೆ ಪೂರ್ಣಾಂಕ)' : ''
    }. (ಖಾಸಗಿ ವಲಯದ ಶಾಸನಬದ್ಧ ಮಿತಿ ₹20 ಲಕ್ಷ; ಕೇಂದ್ರ ಸರ್ಕಾರಿ ನೌಕರರಿಗೆ CCS ನಿಯಮದಡಿ ₹25 ಲಕ್ಷ).`;
    statusEn = `Eligible with 5+ years of continuous service. Counted service years: ${effectiveYears}${
      months > 6 ? ' (rounded up as service exceeds 6 months)' : ''
    }. (Private statutory cap under PGA Sec. 4(3) is ₹20 lakh; Central Govt CCS Pension limit is ₹25 lakh).`;
  } else if (borderline240DaysNote) {
    statusKn =
      'ಸಾಮಾನ್ಯವಾಗಿ 5 ವರ್ಷ ಕಡ್ಡಾಯ. ಆದರೆ 5ನೇ ವರ್ಷದಲ್ಲಿ 240 ಕೆಲಸದ ದಿನಗಳು (5-ದಿನದ ವಾರದಲ್ಲಿ 190 ದಿನಗಳು) ಪೂರ್ಣಗೊಂಡಿದ್ದರೆ Sec. 2A(2) ಅಡಿ ಅರ್ಹತೆ ಪಡೆಯುವ ಸಾಧ್ಯತೆ ಇರುತ್ತದೆ — ನಿಮ್ಮ ಹಾಜರಾತಿ ದಿನಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.';
    statusEn =
      'Generally 5 years are required. However, if you completed 240 working days in your 5th year (190 days in a 5-day week), you may qualify under Sec. 2A(2)—verify actual working days.';
  } else {
    statusKn =
      'ರಾಜೀನಾಮೆ ಅಥವಾ ನಿವೃತ್ತಿಯ ಸಂದರ್ಭದಲ್ಲಿ ಗ್ರ್ಯಾಚುಟಿ ಪಡೆಯಲು ಕನಿಷ್ಠ 5 ವರ್ಷ ಸತತ ಸೇವೆ ಅಗತ್ಯ (Sec. 4(1)).';
    statusEn =
      'Minimum 5 years of continuous service is required for gratuity on resignation or retirement under Sec. 4(1).';
  }

  return {
    eligible,
    borderline240DaysNote,
    effectiveYears,
    rawGratuity,
    statutoryCap: STATUTORY_GRATUITY_CAP,
    payableStatutoryGratuity,
    exceedsStatutoryCap,
    formulaLabel: input.isCoveredEstablishment
      ? '(15 / 26) × (Basic + DA) × Years'
      : '(15 / 30) × (Basic + DA) × Completed Years',
    lawRef: 'Payment of Gratuity Act, 1972 — Secs. 2A, 4(1), 4(2) & 4(3)',
    officialUrl: 'https://labour.gov.in',
    statusKn,
    statusEn
  };
}

// ============================================================================
// 4. LEGAL INTEREST CALCULATOR (NI ACT SEC. 80, CPC SEC. 34 & CUSTOM)
// ============================================================================
export type InterestPreset = 'ni-sec80' | 'cpc-sec34' | 'custom-simple' | 'custom-compound';

export interface LegalInterestInput {
  principal: number;
  annualRatePercent: number;
  startDateIso: string; // YYYY-MM-DD
  endDateIso: string; // YYYY-MM-DD
  preset: InterestPreset;
}

export interface LegalInterestResult {
  principal: number;
  appliedRatePercent: number;
  totalDays: number;
  yearsApprox: number;
  interestAmount: number;
  totalPayable: number;
  dailyInterest: number;
  isCompound: boolean;
  lawRef: string;
  officialUrl: string;
  noteKn: string;
  noteEn: string;
}

export function diffDaysUtc(startIso: string, endIso: string): number {
  const sParts = startIso.split('-').map(Number);
  const eParts = endIso.split('-').map(Number);
  if (sParts.length !== 3 || eParts.length !== 3) return 0;
  const [sy, sm, sd] = sParts;
  const [ey, em, ed] = eParts;
  if (!sy || !sm || !sd || !ey || !em || !ed) return 0;
  const t1 = Date.UTC(sy, sm - 1, sd);
  const t2 = Date.UTC(ey, em - 1, ed);
  if (Number.isNaN(t1) || Number.isNaN(t2)) return 0;
  return Math.max(0, Math.round((t2 - t1) / 86400000));
}

export function calculateLegalInterest(input: LegalInterestInput): LegalInterestResult {
  const principal = Math.max(0, Number(input.principal) || 0);
  const totalDays = diffDaysUtc(input.startDateIso, input.endDateIso);
  const yearsExact = totalDays / 365;

  let appliedRate = Math.max(0, Number(input.annualRatePercent) || 0);
  let isCompound = false;
  let lawRef = 'Indian Contract Act, 1872 & Interest Act, 1978';
  let officialUrl = 'https://indiacode.gov.in/handle/123456789/549122';
  let noteKn = 'ಲಿಖಿತ ಒಪ್ಪಂದದ ದರದ ಆಧಾರದ ಮೇಲೆ ಸರಳ ಬಡ್ಡಿ ಲೆಕ್ಕಾಚಾರ (365 ದಿನಗಳ ವರ್ಷ).';
  let noteEn = 'Simple interest calculation based on contractual rate using a 365-day year.';

  if (input.preset === 'ni-sec80') {
    appliedRate = 18;
    lawRef = 'Negotiable Instruments Act, 1881 — Sec. 80 (18% p.a. Statutory Rate)';
    officialUrl = 'https://indiacode.gov.in/handle/123456789/548923';
    noteKn =
      'ಚೆಕ್ ಅಥವಾ ಪ್ರಾಮಿಸರಿ ನೋಟ್‌ನಲ್ಲಿ ಬಡ್ಡಿ ದರವನ್ನು ನಮೂದಿಸದಿದ್ದಾಗ, NI Act ಕಲಂ 80 ರ ಅಡಿ ವಾರ್ಷಿಕ 18% ಸರಳ ಬಡ್ಡಿ ಅನ್ವಯಿಸುತ್ತದೆ.';
    noteEn:
      'When no interest rate is specified in a cheque or promissory note, Sec. 80 of the NI Act prescribes 18% p.a. statutory interest.';
  } else if (input.preset === 'cpc-sec34') {
    appliedRate = 6;
    lawRef = 'Code of Civil Procedure, 1908 — Sec. 34 (6% p.a. Future Interest Cap)';
    officialUrl = 'https://indiacode.gov.in/handle/123456789/547162';
    noteKn =
      'ವಾಣಿಜ್ಯೇತರ ಸಿವಿಲ್ ಡಿಕ್ರಿಗಳಲ್ಲಿ ತೀರ್ಪಿನ ದಿನಾಂಕದಿಂದ ವಸೂಲಾತಿಯವರೆಗಿನ ಭವಿಷ್ಯದ ಬಡ್ಡಿ ವಾರ್ಷಿಕ 6% ಮೀರುವಂತಿಲ್ಲ (ವಾಣಿಜ್ಯ ವ್ಯವಹಾರಗಳಿಗೆ ಒಪ್ಪಂದ/ಬ್ಯಾಂಕ್ ದರ ಅನ್ವಯಿಸಬಹುದು).';
    noteEn:
      'For non-commercial civil decrees, future interest from decree to realization cannot exceed 6% p.a. under Sec. 34 CPC (commercial transactions may attract contractual/bank rate).';
  } else if (input.preset === 'custom-compound') {
    isCompound = true;
    noteKn =
      'ವಾರ್ಷಿಕ ಚಕ್ರಬಡ್ಡಿ (Annual Compounding) — ಲಿಖಿತ ಒಪ್ಪಂದ ಅಥವಾ ಬ್ಯಾಂಕ್ ನಿಯಮಗಳಲ್ಲಿ ಸ್ಪಷ್ಟವಾಗಿ ಒಪ್ಪಿದ್ದರೆ ಮಾತ್ರ ಚಕ್ರಬಡ್ಡಿ ಅನ್ವಯಿಸುತ್ತದೆ.';
    noteEn:
      'Annual compounding estimate—compound interest is enforceable only where expressly agreed in writing or authorised by banking custom/statute.';
  }

  const interestAmount = isCompound
    ? Math.round(principal * (Math.pow(1 + appliedRate / 100, yearsExact) - 1))
    : Math.round((principal * appliedRate * yearsExact) / 100);

  const dailyInterest = Number(((principal * appliedRate) / 100 / 365).toFixed(2));

  return {
    principal,
    appliedRatePercent: appliedRate,
    totalDays,
    yearsApprox: Number(yearsExact.toFixed(2)),
    interestAmount,
    totalPayable: principal + interestAmount,
    dailyInterest,
    isCompound,
    lawRef,
    officialUrl,
    noteKn,
    noteEn
  };
}

// ============================================================================
// 5. MAINTENANCE PREPARATION WORKSHEET (RAJNESH v. NEHA & MWPSC ACT SEC. 9(2))
//    Strict Legal Accuracy: Zero fabricated alimony percentage formulas!
// ============================================================================
export type MaintenanceTrack = 'matrimonial-child' | 'senior-citizen';

export interface MaintenanceWorksheetInput {
  track: MaintenanceTrack;
  applicantMonthlyIncome: number;
  housingRent: number;
  foodUtilities: number;
  medicalCare: number;
  childEducationCare: number;
  respondentMonthlyIncome: number;
  respondentMandatoryOutflow: number;
}

export interface MaintenanceWorksheetResult {
  totalEssentialExpenses: number;
  applicantNetDeficit: number;
  respondentDisposableSurplus: number;
  mwpscStatutoryCap: number;
  exceedsMwpscCap: boolean;
  recommendedForumKn: string;
  recommendedForumEn: string;
  lawRef: string;
  officialUrl: string;
  guidanceKn: string;
  guidanceEn: string;
}

export const MWPSC_MONTHLY_CAP = 10000; // Sec. 9(2), MWPSC Act, 2007

export function calculateMaintenanceWorksheet(
  input: MaintenanceWorksheetInput
): MaintenanceWorksheetResult {
  const appIncome = Math.max(0, Number(input.applicantMonthlyIncome) || 0);
  const totalEssentialExpenses =
    Math.max(0, Number(input.housingRent) || 0) +
    Math.max(0, Number(input.foodUtilities) || 0) +
    Math.max(0, Number(input.medicalCare) || 0) +
    Math.max(0, Number(input.childEducationCare) || 0);

  const applicantNetDeficit = Math.max(0, totalEssentialExpenses - appIncome);

  const respIncome = Math.max(0, Number(input.respondentMonthlyIncome) || 0);
  const respOutflow = Math.max(0, Number(input.respondentMandatoryOutflow) || 0);
  const respondentDisposableSurplus = Math.max(0, respIncome - respOutflow);

  const isSenior = input.track === 'senior-citizen';
  const exceedsMwpscCap = isSenior && applicantNetDeficit > MWPSC_MONTHLY_CAP;

  if (isSenior) {
    return {
      totalEssentialExpenses,
      applicantNetDeficit,
      respondentDisposableSurplus,
      mwpscStatutoryCap: MWPSC_MONTHLY_CAP,
      exceedsMwpscCap,
      recommendedForumKn: exceedsMwpscCap
        ? 'ಉಪ-ವಿಭಾಗಾಧಿಕಾರಿ (AC) ನ್ಯಾಯಾಧಿಕರಣ (ಗರಿಷ್ಠ ₹10,000 ಮಿತಿ) ಅಥವಾ ಹೆಚ್ಚಿನ ಮೊತ್ತಕ್ಕೆ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ನ್ಯಾಯಾಲಯ (BNSS Sec. 144)'
        : 'ಉಪ-ವಿಭಾಗಾಧಿಕಾರಿ (Assistant Commissioner) ಹಿರಿಯ ನಾಗರಿಕರ ಪೋಷಣಾ ನ್ಯಾಯಾಧಿಕರಣ (90 ದಿನಗಳ ತ್ವರಿತ ಪ್ರಕ್ರಿಯೆ)',
      recommendedForumEn: exceedsMwpscCap
        ? 'AC Maintenance Tribunal (capped at ₹10,000/month under Sec. 9(2)) OR Magistrate Court under BNSS Sec. 144 (no statutory cap)'
        : 'Assistant Commissioner Maintenance Tribunal under MWPSC Act, 2007 (summary 90-day process)',
      lawRef: 'MWPSC Act, 2007 — Sec. 9(2) (₹10,000 Cap); BNSS, 2023 — Sec. 144',
      officialUrl: 'https://indiacode.gov.in/handle/123456789/568091',
      guidanceKn:
        'MWPSC ಕಾಯ್ದೆ ಕಲಂ 9(2) ಅಡಿ ಟ್ರಿಬ್ಯುನಲ್ ವಿಧಿಸಬಹುದಾದ ಗರಿಷ್ಠ ಮಾಸಿಕ ಪೋಷಣಾ ಭತ್ಯೆ ₹10,000. ವೈದ್ಯಕೀಯ ಮತ್ತು ಜೀವನ ವೆಚ್ಚ ಇದಕ್ಕಿಂತ ಹೆಚ್ಚಿದ್ದರೆ ಪೋಷಕರು BNSS ಕಲಂ 144 ಅಡಿ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಮಿತಿಯಿಲ್ಲದೆ ಜೀವನಾಂಶ ಕೋರಬಹುದು.',
      guidanceEn:
        'Under Sec. 9(2) of the MWPSC Act, 2007, the Maintenance Tribunal cap is ₹10,000/month. Where documented needs exceed ₹10,000/month, parents may seek maintenance before a Magistrate under BNSS Sec. 144 without a statutory ceiling.'
    };
  }

  return {
    totalEssentialExpenses,
    applicantNetDeficit,
    respondentDisposableSurplus,
    mwpscStatutoryCap: MWPSC_MONTHLY_CAP,
    exceedsMwpscCap: false,
    recommendedForumKn: 'ಕೌಟುಂಬಿಕ ನ್ಯಾಯಾಲಯ (Family Court) / ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ನ್ಯಾಯಾಲಯ (BNSS Sec. 144 / HMA Sec. 24–25 / PWDVA)',
    recommendedForumEn: 'Family Court / Magistrate Court (BNSS Sec. 144 / HMA Sec. 24–25 / PWDVA Sec. 20)',
    lawRef: 'Rajnesh v. Neha (2021) 2 SCC 324; BNSS, 2023 — Sec. 144',
    officialUrl: 'https://indiacode.gov.in/handle/123456789/568091',
    guidanceKn:
      'ಭಾರತೀಯ ಕಾನೂನಿನಲ್ಲಿ ಜೀವನಾಂಶಕ್ಕೆ ಯಾವುದೇ ನಿಗದಿತ ಶೇಕಡಾವಾರು ಸೂತ್ರವಿಲ್ಲ. ನ್ಯಾಯಾಲಯವು Rajnesh v. Neha (2021) ತೀರ್ಪಿನ ಪ್ರಕಾರ ಎರಡೂ ಪಕ್ಷಗಳ ಆದಾಯ-ಆಸ್ತಿ ಪ್ರಮಾಣಪತ್ರ, ಜೀವನಮಟ್ಟ, ಮಕ್ಕಳ ವೆಚ್ಚ ಮತ್ತು ಬಾಧ್ಯತೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ನ್ಯಾಯಯುತ ಮೊತ್ತ ನಿಗದಿಪಡಿಸುತ್ತದೆ.',
    guidanceEn:
      'Indian law prescribes no fixed statutory percentage for alimony/maintenance. Under Rajnesh v. Neha (2021), courts decide quantum based on both parties’ sworn Assets & Liabilities Affidavits, standard of living, child expenses, and genuine obligations.'
  };
}