export const BLR_RENTAL_META = {
  officialSourceName:
    'Transfer of Property Act, 1882 (Sec. 106–111) • Registration Act, 1908 (Sec. 17) • Karnataka Rent Act, 1999 • Karnataka Stamp Act, 1957 (Art. 30)',
  officialUrl: 'https://kaveri.karnataka.gov.in',
  lastVerifiedDate: '2026-12-17',
  jurisdiction: 'Bengaluru & State of Karnataka (Note: Model Tenancy Act, 2021 is not yet enacted in Karnataka)'
};

export interface RentalCheckInput {
  monthlyRentInr: number;
  securityDepositInr: number;
  durationMonths: number;
  noticePeriodMonths: number;
  hasOneMonthPaintingDeduction: boolean;
}

export interface RentalCheckResult {
  depositMonthsRatio: number;
  depositRisk: 'NORMAL' | 'HIGH' | 'EXCESSIVE';
  registrationMandatory: boolean;
  indicativeStampDutyInr: number;
  annualRentInr: number;
  hraPanRequired: boolean;
  alertsKn: string[];
  alertsEn: string[];
}

export function analyzeBengaluruRental(input: RentalCheckInput): RentalCheckResult {
  const rent = Math.max(1, input.monthlyRentInr);
  const deposit = Math.max(0, input.securityDepositInr);
  const months = Math.max(1, input.durationMonths);

  const depositMonthsRatio = Number((deposit / rent).toFixed(1));
  const depositRisk: RentalCheckResult['depositRisk'] =
    depositMonthsRatio > 10 ? 'EXCESSIVE' : depositMonthsRatio > 6 ? 'HIGH' : 'NORMAL';

  // Registration Act, 1908 Sec. 17(1)(d): Leases from year to year or >= 12 months require mandatory registration
  const registrationMandatory = months >= 12;

  // Indicative Karnataka Stamp Duty estimate (Art. 30 Karnataka Stamp Act — verify exact duty on Kaveri 2.0)
  const annualRentInr = rent * Math.min(months, 12);
  const baseValue = annualRentInr + deposit;
  const rate = months >= 12 ? 0.01 : 0.005;
  const indicativeStampDutyInr = Math.max(500, Math.round(baseValue * rate));

  // Income Tax Rule: Landlord PAN required if annual rent exceeds ₹1,00,000 for HRA exemption
  const hraPanRequired = rent * 12 > 100000;

  const alertsKn: string[] = [];
  const alertsEn: string[] = [];

  if (depositRisk === 'EXCESSIVE') {
    alertsKn.push(
      `ಭದ್ರತಾ ಠೇವಣಿ (${depositMonthsRatio} ತಿಂಗಳ ಬಾಡಿಗೆ) ಬೆಂಗಳೂರು ಮಾರುಕಟ್ಟೆ ರೂಢಿಗಿಂತ (6–10 ತಿಂಗಳು) ಹೆಚ್ಚಾಗಿದೆ. ಕಡಿಮೆ ಮಾಡಲು ಮಾತುಕತೆ ನಡೆಸಿ ಮತ್ತು ಮರುಪಾವತಿ ದಿನಾಂಕವನ್ನು ಒಪ್ಪಂದದಲ್ಲಿ ಸ್ಪಷ್ಟವಾಗಿ ಬರೆಸಿ.`
    );
    alertsEn.push(
      `Security deposit (${depositMonthsRatio}x monthly rent) exceeds typical Bengaluru practice (6–10 months). Negotiate lower and mandate an exact refund timeline in writing.`
    );
  }

  if (registrationMandatory) {
    alertsKn.push(
      '12 ತಿಂಗಳು ಅಥವಾ ಅದಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಬಾಡಿಗೆ ಒಪ್ಪಂದವನ್ನು ಸಬ್-ರಿಜಿಸ್ಟ್ರಾರ್ ಕಚೇರಿಯಲ್ಲಿ (ಕಾವೇರಿ 2.0) ನೋಂದಣಿ ಮಾಡುವುದು ಕಡ್ಡಾಯ (Registration Act Sec. 17). ನೋಂದಣಿ ಇಲ್ಲದಿದ್ದರೆ ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಸಾಕ್ಷ್ಯವಾಗಿ ಸ್ವೀಕಾರವಾಗುವುದಿಲ್ಲ.'
    );
    alertsEn.push(
      'Leases of 12 months or more MUST be registered at the Sub-Registrar office (Kaveri 2.0) under Sec. 17 of the Registration Act, 1908, or they are inadmissible as evidence of lease terms.'
    );
  }

  if (input.hasOneMonthPaintingDeduction) {
    alertsKn.push(
      'ಪೇಂಟಿಂಗ್ ಕಡಿತ ಎಚ್ಚರಿಕೆ: "1 ತಿಂಗಳ ಬಾಡಿಗೆ ಕಡ್ಡಾಯ ಪೇಂಟಿಂಗ್ ಕಡಿತ" ಎಂಬ ಷರತ್ತು ಸಾಮಾನ್ಯ ಬಳಕೆಯ ಸವೆತಕ್ಕೆ (Normal Wear & Tear) ಅನ್ಯಾಯವಾಗಬಹುದು. "ವಾಸ್ತವಿಕ ಬಿಲ್ ಆಧಾರಿತ ಅಥವಾ ಬಾಡಿಗೆದಾರರೇ ಪೇಂಟ್ ಮಾಡಿಸಿಕೊಡುವ ಆಯ್ಕೆ" ಸೇರಿಸಿ.'
    );
    alertsEn.push(
      'Painting Deduction Alert: Blanket "1-month rent painting deduction" clauses are frequently disputed. Negotiate "actual billed cost for damage beyond normal wear & tear, or tenant-arranged repainting".'
    );
  }

  if (input.noticePeriodMonths > 2) {
    alertsKn.push(
      `ನೋಟಿಸ್ ಅವಧಿ (${input.noticePeriodMonths} ತಿಂಗಳು) ದೀರ್ಘವಾಗಿದೆ. ಮನೆ ಮಾಲೀಕರು ಮತ್ತು ಬಾಡಿಗೆದಾರರು ಇಬ್ಬರಿಗೂ ಸಮಾನ (1 ಅಥವಾ 2 ತಿಂಗಳು) ನೋಟಿಸ್ ಅವಧಿ ಇರಲಿ.`
    );
    alertsEn.push(
      `Notice period (${input.noticePeriodMonths} months) is long. Ensure a symmetrical 1-to-2 month notice clause binding both landlord and tenant equally.`
    );
  }

  if (hraPanRequired) {
    alertsKn.push(
      'ವಾರ್ಷಿಕ ಬಾಡಿಗೆ ₹1,00,000 ಮೀರುವುದರಿಂದ HRA ತೆರಿಗೆ ವಿನಾಯಿತಿಗೆ ಮನೆ ಮಾಲೀಕರ PAN ಸಂಖ್ಯೆ ಒಪ್ಪಂದದಲ್ಲೇ ಇರುವುದು ಅತ್ಯಗತ್ಯ.'
    );
    alertsEn.push(
      'Since annual rent exceeds ₹1,00,000, include the landlord’s PAN in the agreement to claim Income Tax HRA exemption.'
    );
  }

  return {
    depositMonthsRatio,
    depositRisk,
    registrationMandatory,
    indicativeStampDutyInr,
    annualRentInr,
    hraPanRequired,
    alertsKn,
    alertsEn
  };
}

export const BLR_RENTAL_RED_FLAGS = [
  {
    id: 'painting',
    kn: 'ಸಾಕ್ಷ್ಯ/ಬಿಲ್ ಇಲ್ಲದೆ ಕಡ್ಡಾಯವಾಗಿ "1 ತಿಂಗಳ ಬಾಡಿಗೆ ಪೇಂಟಿಂಗ್/ಕ್ಲೀನಿಂಗ್ ಕಡಿತ" ಎಂದು ಬರೆದಿರುವುದು',
    en: 'Blanket "1-month rent deduction for painting/cleaning" without actual bills or wear-and-tear exception'
  },
  {
    id: 'refund-timeline',
    kn: 'ಮನೆ ಖಾಲಿ ಮಾಡಿದ ಎಷ್ಟು ದಿನದೊಳಗೆ ಭದ್ರತಾ ಠೇವಣಿ (Deposit) ವಾಪಸ್ ಕೊಡಬೇಕು ಎಂಬ ದಿನಾಂಕ ಇಲ್ಲದಿರುವುದು',
    en: 'No fixed deadline (e.g., within 7–15 days of key handover) for Security Deposit refund'
  },
  {
    id: 'cash-deposit',
    kn: 'ಭದ್ರತಾ ಠೇವಣಿಯನ್ನು ನಗದು (Cash) ರೂಪದಲ್ಲಿ ಕೇಳುವುದು ಅಥವಾ ಬ್ಯಾಂಕ್/UPI ರಸೀದಿ ನೀಡದಿರುವುದು',
    en: 'Demanding Security Deposit in cash without bank/UPI trail or signed payment receipt'
  },
  {
    id: 'no-pan',
    kn: 'ವಾರ್ಷಿಕ ಬಾಡಿಗೆ ₹1 ಲಕ್ಷ ಮೀರಿದ್ದರೂ ಮನೆ ಮಾಲೀಕರು PAN ಸಂಖ್ಯೆ ನೀಡಲು ನಿರಾಕರಿಸುವುದು',
    en: 'Landlord refusing to share PAN despite annual rent exceeding ₹1,00,000 (blocks HRA claim)'
  },
  {
    id: 'asymmetric-notice',
    kn: 'ಬಾಡಿಗೆದಾರರಿಗೆ 2–3 ತಿಂಗಳು ನೋಟಿಸ್/ಲಾಕ್-ಇನ್ ಇದ್ದು, ಮಾಲೀಕರಿಗೆ ಮಾತ್ರ 15 ದಿನದಲ್ಲಿ ಖಾಲಿ ಮಾಡಿಸುವ ಷರತ್ತು',
    en: 'Asymmetrical notice/lock-in clause binding only the tenant while allowing landlord quick eviction'
  },
  {
    id: 'no-owner-proof',
    kn: 'ಮನೆ ಮಾಲೀಕರ ಗುರುತು/ಮಾಲೀಕತ್ವ (ಇತ್ತೀಚಿನ e-Khata / ತೆರಿಗೆ ರಸೀದಿ / BESCOM ಬಿಲ್) ತೋರಿಸದೆ ಬ್ರೋಕರ್ ಮೂಲಕವೇ ಒಪ್ಪಂದ',
    en: 'Signing via broker/agent without verifying actual owner identity (e-Khata / tax receipt / BESCOM bill)'
  },
  {
    id: 'utility-arrears',
    kn: 'ಹಿಂದಿನ ಬಾಡಿಗೆದಾರರ ಬಾಕಿ ಇರುವ BESCOM ವಿದ್ಯುತ್, BWSSB ನೀರು ಅಥವಾ ಅಪಾರ್ಟ್‌ಮೆಂಟ್ ಮೆಂಟೆನೆನ್ಸ್ ಬಿಲ್ ಪರಿಶೀಲಿಸದಿರುವುದು',
    en: 'Not recording zero-arrears meter readings for BESCOM, BWSSB, and society maintenance at move-in'
  },
  {
    id: 'no-inventory',
    kn: 'ಮನೆ ಸೇರುವಾಗ ಗೋಡೆ, ಫ್ಯಾನ್, ಗೀಸರ್, ಟ್ಯಾಪ್ ಸ್ಥಿತಿಯ ಫೋಟೋ/ವಿಡಿಯೋ ಮತ್ತು ಪೀಠೋಪಕರಣ ಪಟ್ಟಿ (Inventory) ಮಾಡದಿರುವುದು',
    en: 'Skipping move-in date-stamped photos/videos and signed fixture inventory list'
  }
] as const;

export const BLR_RENTAL_FIVE_QUESTIONS = [
  {
    id: 1,
    qKn: '1. ಕಾನೂನು ಏನು ಹೇಳುತ್ತದೆ?',
    qEn: '1. What does the law say?',
    aKn: 'ಬೆಂಗಳೂರು ಮತ್ತು ಕರ್ನಾಟಕದಲ್ಲಿ ಬಾಡಿಗೆ ಒಪ್ಪಂದಗಳು Transfer of Property Act, 1882 (ಸೆಕ್ಷನ್ 106–111), Karnataka Rent Act, 1999 (ಸೀಮಿತ ವ್ಯಾಪ್ತಿ) ಮತ್ತು Indian Contract Act ಅಡಿ ಬರುತ್ತವೆ. 12 ತಿಂಗಳು ಅಥವಾ ಅದಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಒಪ್ಪಂದಕ್ಕೆ Registration Act, 1908 ಸೆಕ್ಷನ್ 17 ಅಡಿ ನೋಂದಣಿ ಕಡ್ಡಾಯ; 11 ತಿಂಗಳ ಒಪ್ಪಂದಕ್ಕೆ ಕಡ್ಡಾಯ ನೋಂದಣಿ ಅಗತ್ಯವಿಲ್ಲ, ಆದರೆ ಸರಿಯಾದ ಮುದ್ರಾಂಕ ಶುಲ್ಕ (e-Stamp) ಪಾವತಿಸಿರಬೇಕು.',
    aEn: 'Residential leases in Karnataka are governed by the Transfer of Property Act, 1882 (Sec. 106–111), the Karnataka Rent Act, 1999 (limited scope), and the Indian Contract Act. Leases of 12+ months require mandatory registration under Sec. 17 of the Registration Act, 1908; 11-month leases are exempt from mandatory registration but must bear proper Karnataka e-Stamp duty.'
  },
  {
    id: 2,
    qKn: '2. ಅಧಿಕೃತ ಮೂಲ ಎಲ್ಲಿದೆ?',
    qEn: '2. Where does it come from?',
    aKn: 'India Code (Transfer of Property Act, 1882 & Registration Act, 1908) ಮತ್ತು ಕರ್ನಾಟಕ ನೋಂದಣಿ & ಮುದ್ರಾಂಕ ಇಲಾಖೆಯ ಕಾವೇರಿ 2.0 ಪೋರ್ಟಲ್ (kaveri.karnataka.gov.in — Karnataka Stamp Act, 1957).',
    aEn: 'India Code (Transfer of Property Act, 1882 & Registration Act, 1908) and Karnataka Department of Stamps & Registration (Kaveri 2.0 — Karnataka Stamp Act, 1957).'
  },
  {
    id: 3,
    qKn: '3. ಕರ್ನಾಟಕದಲ್ಲಿ "2 ತಿಂಗಳ ಠೇವಣಿ ಮಿತಿ" (Model Tenancy Act) ಜಾರಿಯಲ್ಲಿದೆಯೇ?',
    qEn: '3. Is the 2-month deposit cap (Model Tenancy Act) active in Karnataka?',
    aKn: 'ಇಲ್ಲ — ಇದು ಬಹುತೇಕರಿಗೆ ಇರುವ ದೊಡ್ಡ ತಪ್ಪುಕಲ್ಪನೆ! ಕೇಂದ್ರದ Model Tenancy Act, 2021 ಅನ್ನು ಕರ್ನಾಟಕ ಸರ್ಕಾರ ಇನ್ನೂ ಕಾಯ್ದೆಯಾಗಿ ಜಾರಿಗೊಳಿಸಿಲ್ಲ. ಆದ್ದರಿಂದ ಕರ್ನಾಟಕದಲ್ಲಿ ಭದ್ರತಾ ಠೇವಣಿಗೆ ಕಾನೂನುಬದ್ಧ ಗರಿಷ್ಠ ಮಿತಿ ಇಲ್ಲ; ಒಪ್ಪಂದದಲ್ಲಿ ನೀವಿಬ್ಬರೂ ಒಪ್ಪಿಕೊಂಡ ಷರತ್ತುಗಳೇ ಅನ್ವಯಿಸುತ್ತವೆ.',
    aEn: 'No — this is a widespread misconception. Karnataka has NOT yet enacted the Model Tenancy Act, 2021. Hence, there is currently no statutory 2-month cap on residential security deposits in Bengaluru; mutually signed written contract terms govern.'
  },
  {
    id: 4,
    qKn: '4. ಹಕ್ಕುಗಳು, ಅಪಾಯಗಳು ಮತ್ತು ಕಾನೂನುಬದ್ಧ ಪರ್ಯಾಯ ಮಾರ್ಗಗಳು?',
    qEn: '4. Rights, risks & lawful remedies if deposit is withheld?',
    aKn: '• ಮನೆ ಮಾಲೀಕರು ಕಾನೂನು ಪ್ರಕ್ರಿಯೆ ಇಲ್ಲದೆ ಬಲವಂತವಾಗಿ ಬೀಗ ಹಾಕುವುದು, ವಿದ್ಯುತ್/ನೀರು ಕಡಿತಗೊಳಿಸುವುದು ಕಾನೂನುಬಾಹಿರ.\n• ಠೇವಣಿ (Deposit) ವಾಪಸ್ ಕೊಡದಿದ್ದರೆ: (1) ಲಿಖಿತ ಲೀಗಲ್ ನೋಟಿಸ್ (RPAD) ಕಳುಹಿಸಿ, (2) DLSA / ಲೋಕ ಅದಾಲತ್ ಮಧ್ಯಸ್ಥಿಕೆ (Pre-Litigation Mediation) ಬಳಸಿ, ಅಥವಾ (3) ಸಿವಿಲ್ ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಹಣ ವಸೂಲಿ ದಾವೆ (3 ವರ್ಷಗಳ ಕಾಲಮಿತಿ) ಹೂಡಬಹುದು.',
    aEn: '• Landlords cannot lawfully force eviction by changing locks or cutting electricity/water.\n• If Security Deposit is wrongfully withheld: (1) Send a written Legal Notice via RPAD, (2) Approach DLSA / Lok Adalat for fast pre-litigation mediation, or (3) File a Civil Recovery Suit (3-year limitation).'
  },
  {
    id: 5,
    qKn: '5. ಒಪ್ಪಂದಕ್ಕೆ ಸಹಿ ಹಾಕುವ ಮುನ್ನ ಏನು ಸಿದ್ಧಪಡಿಸಬೇಕು?',
    qEn: '5. What should you prepare before signing?',
    aKn: 'ಮನೆ ಸೇರುವ ದಿನವೇ ಪ್ರತಿ ಕೋಣೆ, ಗೋಡೆ, ಫ್ಯಾನ್, ಗೀಸರ್ ಮತ್ತು BESCOM/BWSSB ಮೀಟರ್ ರೀಡಿಂಗ್ ಫೋಟೋ ತೆಗೆದು ಮಾಲೀಕರಿಗೆ WhatsApp/ಇಮೇಲ್ ಮಾಡಿ ಇಟ್ಟುಕೊಳ್ಳಿ. ಠೇವಣಿ ಮತ್ತು ಬಾಡಿಗೆಯನ್ನು ಯಾವಾಗಲೂ ಬ್ಯಾಂಕ್/UPI ಮೂಲಕವೇ ಪಾವತಿಸಿ.',
    aEn: 'On move-in day, email/WhatsApp date-stamped photos of all rooms, fixtures, and BESCOM/BWSSB meter readings to the landlord. Always pay deposit and rent strictly via bank transfer/UPI.'
  }
] as const;