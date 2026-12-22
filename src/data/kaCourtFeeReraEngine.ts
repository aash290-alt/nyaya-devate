export type KaSuitType = 'ad-valorem' | 'partition-joint' | 'injunction-bare';

export interface KaCourtFeeInput {
  suitType: KaSuitType;
  claimValue: number;
}

export interface KaCourtFeeResult {
  claimValue: number;
  courtFee: number;
  lokAdalatRefund: number;
  effectivePercent: number;
  slabSummaryKn: string;
  slabSummaryEn: string;
  statutoryRefKn: string;
  statutoryRefEn: string;
}

const AD_VALOREM_SLABS: Array<{ limit: number; rate: number }> = [
  { limit: 15000, rate: 0.025 },
  { limit: 75000, rate: 0.075 },
  { limit: 250000, rate: 0.07 },
  { limit: 500000, rate: 0.065 },
  { limit: 1000000, rate: 0.06 },
  { limit: 1500000, rate: 0.055 },
  { limit: 2000000, rate: 0.05 },
  { limit: 2500000, rate: 0.045 },
  { limit: 3000000, rate: 0.04 },
  { limit: 4000000, rate: 0.035 },
  { limit: Number.POSITIVE_INFINITY, rate: 0.03 }
];

export function calculateKaCourtFee(input: KaCourtFeeInput): KaCourtFeeResult {
  const claimValue = Math.max(0, Number.isFinite(input.claimValue) ? input.claimValue : 0);

  if (input.suitType === 'partition-joint') {
    const fixedFee = claimValue <= 0 ? 0 : claimValue <= 500000 ? 100 : 200;
    return {
      claimValue,
      courtFee: fixedFee,
      lokAdalatRefund: fixedFee,
      effectivePercent: claimValue > 0 ? (fixedFee / claimValue) * 100 : 0,
      slabSummaryKn:
        claimValue <= 500000
          ? 'ಜಂಟಿ ಸ್ವಾಧೀನದ ವಿಭಾಗ ದಾವೆ (₹5 ಲಕ್ಷದವರೆಗೆ) — ನಿಗದಿತ ₹100'
          : 'ಜಂಟಿ ಸ್ವಾಧೀನದ ವಿಭಾಗ ದಾವೆ (₹5 ಲಕ್ಷ ಮೇಲ್ಪಟ್ಟು) — ನಿಗದಿತ ₹200',
      slabSummaryEn:
        claimValue <= 500000
          ? 'Joint-possession partition suit (up to ₹5L) — Fixed ₹100'
          : 'Joint-possession partition suit (above ₹5L) — Fixed ₹200',
      statutoryRefKn: 'ಕರ್ನಾಟಕ ಕೋರ್ಟ್ ಶುಲ್ಕ ಕಾಯ್ದೆ, 1958 — ಸೆಕ್ಷನ್ 35(2)',
      statutoryRefEn: 'Karnataka Court-Fees & Suits Valuation Act, 1958 — Section 35(2)'
    };
  }

  if (input.suitType === 'injunction-bare') {
    const notionalVal = Math.max(1000, Math.min(claimValue || 1000, 1000));
    const fee = Math.max(25, Math.round(notionalVal * 0.025));
    return {
      claimValue: claimValue || 1000,
      courtFee: fee,
      lokAdalatRefund: fee,
      effectivePercent: claimValue > 0 ? (fee / claimValue) * 100 : 2.5,
      slabSummaryKn: 'ಕೇವಲ ತಡೆಯಾಜ್ಞೆ (Bare Injunction) — ಕನಿಷ್ಠ ₹1,000 ಮೌಲ್ಯಮಾಪನದ ಮೇಲೆ ₹25 ಶುಲ್ಕ',
      slabSummaryEn: 'Bare injunction suit — ₹25 on minimum statutory valuation of ₹1,000',
      statutoryRefKn: 'ಕರ್ನಾಟಕ ಕೋರ್ಟ್ ಶುಲ್ಕ ಕಾಯ್ದೆ, 1958 — ಸೆಕ್ಷನ್ 26(c)',
      statutoryRefEn: 'Karnataka Court-Fees & Suits Valuation Act, 1958 — Section 26(c)'
    };
  }

  // Ad Valorem progressive slabs (Schedule I, Article 1)
  let fee = 0;
  let prevLimit = 0;
  for (const slab of AD_VALOREM_SLABS) {
    if (claimValue <= prevLimit) break;
    const taxable = Math.min(claimValue, slab.limit) - prevLimit;
    fee += taxable * slab.rate;
    prevLimit = slab.limit;
  }
  const roundedFee = Math.round(fee);

  return {
    claimValue,
    courtFee: roundedFee,
    lokAdalatRefund: roundedFee,
    effectivePercent: claimValue > 0 ? (roundedFee / claimValue) * 100 : 0,
    slabSummaryKn: 'Schedule I, Article 1 — ಹಂತಹಂತದ (Progressive) Ad Valorem ಶುಲ್ಕ (2.5% ರಿಂದ 7.5% → 3%)',
    slabSummaryEn: 'Schedule I, Article 1 — Progressive Ad Valorem slabs (2.5% to 7.5% tapering to 3%)',
    statutoryRefKn: 'ಕರ್ನಾಟಕ ಕೋರ್ಟ್ ಶುಲ್ಕ ಕಾಯ್ದೆ, 1958 — Schedule I Art. 1 & Sec. 66',
    statutoryRefEn: 'Karnataka Court-Fees & Suits Valuation Act, 1958 — Schedule I Art. 1 & Sec. 66'
  };
}

export interface ReraDelayInput {
  amountPaid: number;
  promisedDate: string;
  actualOrTodayDate: string;
  sbiMclrPercent: number;
}

export interface ReraDelayResult {
  amountPaid: number;
  delayDays: number;
  delayMonths: number;
  statutoryRatePercent: number;
  totalInterest: number;
  monthlyInterest: number;
  totalRefundWithInterest: number;
  statutoryRefKn: string;
  statutoryRefEn: string;
}

export function calculateReraDelayInterest(input: ReraDelayInput): ReraDelayResult {
  const amountPaid = Math.max(0, Number.isFinite(input.amountPaid) ? input.amountPaid : 0);
  const mclr = Math.max(0, Math.min(25, Number.isFinite(input.sbiMclrPercent) ? input.sbiMclrPercent : 8.7));
  const statutoryRatePercent = Number((mclr + 2).toFixed(2));

  const startMs = Date.parse(input.promisedDate);
  const endMs = Date.parse(input.actualOrTodayDate);
  const diffDays =
    Number.isFinite(startMs) && Number.isFinite(endMs) && endMs > startMs
      ? Math.floor((endMs - startMs) / (1000 * 60 * 60 * 24))
      : 0;

  const delayMonths = Number((diffDays / 30.4375).toFixed(1));
  const totalInterest = Math.round((amountPaid * (statutoryRatePercent / 100) * diffDays) / 365);
  const monthlyInterest = Math.round((amountPaid * (statutoryRatePercent / 100)) / 12);

  return {
    amountPaid,
    delayDays: diffDays,
    delayMonths,
    statutoryRatePercent,
    totalInterest,
    monthlyInterest,
    totalRefundWithInterest: Math.round(amountPaid + totalInterest),
    statutoryRefKn: 'RERA ಕಾಯ್ದೆ, 2016 — ಸೆಕ್ಷನ್ 18(1) & ಕರ್ನಾಟಕ RERA ನಿಯಮ 16 (SBI MCLR + 2%)',
    statutoryRefEn: 'RERA Act, 2016 — Section 18(1) & Karnataka RERA Rule 16 (SBI MCLR + 2%)'
  };
}