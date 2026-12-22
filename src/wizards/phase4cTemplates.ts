import { BRAND, type Lang } from '../i18n/config';
import type {
  Cheque138Input,
  GeneratedDocument,
  Rental11mInput,
  RtiSecondAppealInput,
  SeniorCitizenInput,
  SimpleWillInput,
  SpecialPoaInput,
  WizardId
} from './types';

export const PHASE4C_VERIFIED_DATE = '2026-12-18';

export const PHASE4C_WIZARDS: ReadonlyArray<{ id: WizardId; kn: string; en: string }> = [
  { id: 'rental-11m', kn: '11-ತಿಂಗಳ ಬಾಡಿಗೆ ಒಪ್ಪಂದ', en: '11-Month Rental Agreement' },
  { id: 'cheque-138', kn: 'Sec. 138 ಚೆಕ್ ಬೌನ್ಸ್ ನೋಟಿಸ್', en: 'Sec. 138 Cheque Notice' },
  { id: 'rti-second-appeal', kn: 'RTI ದ್ವಿತೀಯ ಮೇಲ್ಮನವಿ (19(3))', en: 'RTI Second Appeal (19(3))' },
  { id: 'senior-citizen', kn: 'ಹಿರಿಯ ನಾಗರಿಕರ ಪೋಷಣಾ ಅರ್ಜಿ', en: 'Senior Citizen Maintenance' },
  { id: 'simple-will', kn: 'ಸರಳ ಉಯಿಲು (ಸ್ವಯಾರ್ಜಿತ ಆಸ್ತಿ)', en: 'Simple Will (Self-Acquired)' },
  { id: 'special-poa', kn: 'ವಿಶೇಷ ಅಧಿಕಾರ ಪತ್ರ (SPA)', en: 'Special Power of Attorney' }
];

const blank = (v: string, fallback: string) => (v.trim() ? v.trim() : fallback);

function formatInr(amount: number): string {
  return `₹${Math.max(0, Math.round(amount)).toLocaleString('en-IN')}`;
}

function diffDaysUtc(startIso: string, endIso: string): number | null {
  const s = startIso.trim().slice(0, 10).split('-').map(Number);
  const e = endIso.trim().slice(0, 10).split('-').map(Number);
  if (s.length !== 3 || e.length !== 3 || !s[0] || !e[0]) return null;
  const t1 = Date.UTC(s[0], s[1] - 1, s[2]);
  const t2 = Date.UTC(e[0], e[1] - 1, e[2]);
  if (Number.isNaN(t1) || Number.isNaN(t2)) return null;
  return Math.round((t2 - t1) / 86400000);
}

export function estimateKa11mResidentialStampDuty(
  monthlyRentInr: number,
  securityDepositInr: number
): number {
  const rent11 = Math.max(0, Number(monthlyRentInr) || 0) * 11;
  const deposit = Math.max(0, Number(securityDepositInr) || 0);
  // Karnataka Stamp Act, 1957 — Art. 30(1)(i): 0.5% on (rent + deposit/advance), capped at ₹500 for residential <= 1 year
  const raw = Math.ceil((rent11 + deposit) * 0.005);
  return Math.min(500, Math.max(20, raw));
}

// ============================================================================
// WIZARD 4: 11-MONTH RESIDENTIAL RENTAL AGREEMENT (KARNATAKA)
// ============================================================================
export function buildRental11mDoc(input: Rental11mInput, lang: Lang): GeneratedDocument {
  const isKn = lang === 'kn';
  const warnings: string[] = [];

  if (!input.landlordName.trim()) warnings.push(isKn ? 'ಮನೆ ಮಾಲೀಕರ ಹೆಸರು ನಮೂದಿಸಿ.' : 'Enter Landlord full name.');
  if (!input.tenantName.trim()) warnings.push(isKn ? 'ಬಾಡಿಗೆದಾರರ ಹೆಸರು ನಮೂದಿಸಿ.' : 'Enter Tenant full name.');
  if (!input.propertyAddress.trim()) warnings.push(isKn ? 'ಬಾಡಿಗೆ ಮನೆಯ ಪೂರ್ಣ ವಿಳಾಸ ನಮೂದಿಸಿ.' : 'Enter rented premises full address.');
  if (input.monthlyRentInr <= 0) warnings.push(isKn ? 'ಮಾಸಿಕ ಬಾಡಿಗೆ ಮೊತ್ತ ನಮೂದಿಸಿ.' : 'Enter monthly rent amount.');
  if (input.securityDepositInr <= 0) {
    warnings.push(isKn ? 'ಭದ್ರತಾ ಠೇವಣಿ (Security Deposit) ಮೊತ್ತವನ್ನು ಪರಿಶೀಲಿಸಿ.' : 'Verify Security Deposit amount.');
  }

  const stampDutyEst = estimateKa11mResidentialStampDuty(input.monthlyRentInr, input.securityDepositInr);
  const landlord = blank(input.landlordName, isKn ? '[ಮಾಲೀಕರ ಹೆಸರು]' : '[Landlord Name]');
  const landlordAddr = blank(input.landlordAddress, isKn ? '[ಮಾಲೀಕರ ವಿಳಾಸ]' : '[Landlord Address]');
  const tenant = blank(input.tenantName, isKn ? '[ಬಾಡಿಗೆದಾರರ ಹೆಸರು]' : '[Tenant Name]');
  const tenantAddr = blank(input.tenantAddress, isKn ? '[ಬಾಡಿಗೆದಾರರ ಶಾಶ್ವತ ವಿಳಾಸ]' : '[Tenant Permanent Address]');
  const propAddr = blank(input.propertyAddress, isKn ? '[ಬಾಡಿಗೆ ಮನೆಯ ವಿಳಾಸ]' : '[Premises Address]');
  const city = blank(input.city, isKn ? 'ಬೆಂಗಳೂರು' : 'Bengaluru');
  const start = blank(input.startDate, 'YYYY-MM-DD');
  const dueDay = Math.min(28, Math.max(1, input.rentDueDay || 5));
  const noticeDays = Math.max(15, input.noticePeriodDays || 30);

  return {
    wizardId: 'rental-11m',
    lang,
    fileStem: `rental-agreement-11m-${lang}`,
    title: isKn ? '11 ತಿಂಗಳ ವಸತಿ ಬಾಡಿಗೆ ಒಪ್ಪಂದ ಪತ್ರ' : 'RESIDENTIAL RENTAL AGREEMENT (11 MONTHS)',
    subtitle: isKn
      ? 'ಕರ್ನಾಟಕ ಮುದ್ರಾಂಕ ಕಾಯ್ದೆ Art. 30(1)(i) & TPA 1882 ಆಧಾರಿತ ಮಾದರಿ'
      : 'Draft Template — Karnataka Stamp Act Art. 30(1)(i) & TPA, 1882',
    statutoryBasis:
      'Transfer of Property Act, 1882 — Secs. 105–108; Registration Act, 1908 — Sec. 17(1)(d); Karnataka Stamp Act, 1957 — Art. 30(1)(i)',
    officialUrl: 'https://kaveri.karnataka.gov.in',
    lastVerifiedDate: PHASE4C_VERIFIED_DATE,
    sections: isKn
      ? [
          {
            heading: '1. ಪಕ್ಷಗಾರರ ವಿವರ (Parties)',
            paragraphs: [
              `ಈ ವಸತಿ ಬಾಡಿಗೆ ಒಪ್ಪಂದವನ್ನು ದಿನಾಂಕ ${start} ರಂದು ${city} ನಗರದಲ್ಲಿ ಮಾಡಿಕೊಳ್ಳಲಾಗಿದೆ:\n• ಪ್ರಥಮ ಪಕ್ಷ (ಮನೆ ಮಾಲೀಕರು / Lessor): ${landlord}, ವಿಳಾಸ: ${landlordAddr}.\n• ದ್ವಿತೀಯ ಪಕ್ಷ (ಬಾಡಿಗೆದಾರರು / Lessee): ${tenant}, ಶಾಶ್ವತ ವಿಳಾಸ: ${tenantAddr}.`
            ]
          },
          {
            heading: '2. ಬಾಡಿಗೆ ಆಸ್ತಿ ಮತ್ತು ಅವಧಿ (11 ತಿಂಗಳು)',
            paragraphs: [
              `ಮಾಲೀಕರು ತಮ್ಮ ಸ್ವಾಮ್ಯದ ವಸತಿ ಆಸ್ತಿಯಾದ "${propAddr}" ಅನ್ನು ದ್ವಿತೀಯ ಪಕ್ಷಕ್ಕೆ ಕೇವಲ ವಾಸದ ಉದ್ದೇಶಕ್ಕಾಗಿ ದಿನಾಂಕ ${start} ರಿಂದ ಸತತ 11 (ಹನ್ನೊಂದು) ತಿಂಗಳ ಅವಧಿಗೆ ಬಾಡಿಗೆಗೆ ನೀಡಲು ಒಪ್ಪಿದ್ದಾರೆ. 1 ವರ್ಷದೊಳಗಿನ ಒಪ್ಪಂದವಾದ್ದರಿಂದ ನೋಂದಣಿ ಕಾಯ್ದೆ Sec. 17(1)(d) ಅಡಿ ಕಡ್ಡಾಯ ನೋಂದಣಿ ಅಗತ್ಯವಿಲ್ಲ.`
            ]
          },
          {
            heading: '3. ಮಾಸಿಕ ಬಾಡಿಗೆ, ನಿರ್ವಹಣೆ ಮತ್ತು ಭದ್ರತಾ ಠೇವಣಿ',
            paragraphs: [
              `• ಮಾಸಿಕ ಬಾಡಿಗೆ: ${formatInr(input.monthlyRentInr)} (ಪ್ರತಿ ತಿಂಗಳ ${dueDay}ನೇ ತಾರೀಖಿನೊಳಗೆ ಬ್ಯಾಂಕ್/UPI ಮೂಲಕ ಪಾವತಿ).\n• ಮಾಸಿಕ ನಿರ್ವಹಣಾ ಶುಲ್ಕ (Maintenance): ${formatInr(input.maintenanceInr)}.\n• ಮರುಪಾವತಿಸಬಹುದಾದ ಭದ್ರತಾ ಠೇವಣಿ (Security Deposit): ${formatInr(input.securityDepositInr)} (ಬಡ್ಡಿ ರಹಿತ). ವಿದ್ಯುತ್ ಮತ್ತು ನೀರಿನ ಬಿಲ್‌ಗಳನ್ನು ಬಾಡಿಗೆದಾರರು ವಾಸ್ತವಿಕ ಬಳಕೆಗೆ ಅನುಗುಣವಾಗಿ ಪಾವತಿಸಬೇಕು.`
            ]
          },
          {
            heading: '4. ಭದ್ರತಾ ಠೇವಣಿ ಮರುಪಾವತಿ, ಸಹಜ ಸವೆತ & ನೋಟಿಸ್ ಅವಧಿ',
            paragraphs: [
              `• ಒಪ್ಪಂದ ಮುಕ್ತಾಯಕ್ಕೆ ಅಥವಾ ಮುಂಚಿತವಾಗಿ ಖಾಲಿ ಮಾಡಲು ಎರಡೂ ಪಕ್ಷಗಳು ಕನಿಷ್ಠ ${noticeDays} ದಿನಗಳ ಲಿಖಿತ ಪೂರ್ವ ನೋಟಿಸ್ ನೀಡಬೇಕು.\n• ಮನೆ ಖಾಲಿ ಮಾಡಿ ಕೀಲಿ ಹಸ್ತಾಂತರಿಸಿದ ತಕ್ಷಣ, ಬಾಕಿ ಬಾಡಿಗೆ/ಬಿಲ್ ಹಾಗೂ ಉದ್ದೇಶಪೂರ್ವಕ ಹಾನಿಯ ಬಿಲ್‌ಗಳನ್ನು ಮಾತ್ರ ಕಳೆದು ಉಳಿದ ಠೇವಣಿಯನ್ನು ಮರಳಿಸಬೇಕು. ಸಹಜ ಬಳಕೆಯ ಸವೆತಕ್ಕೆ (Normal Wear & Tear) ಯಾವುದೇ ಕಡಿತ ಮಾಡುವಂತಿಲ್ಲ.${
                input.paintingDeductionClause
                  ? '\n• ಪೇಂಟಿಂಗ್ ಷರತ್ತು: ಖಾಲಿ ಮಾಡುವಾಗ ಒಪ್ಪಿತ ರೀತಿಯಲ್ಲಿ ಗರಿಷ್ಠ 1 ತಿಂಗಳ ಬಾಡಿಗೆ ಮೀರದಂತೆ ವಾಸ್ತವಿಕ ಪೇಂಟಿಂಗ್ ವೆಚ್ಚ (ರಶೀದಿ ಸಹಿತ) ಹೊಂದಾಣಿಕೆ ಮಾಡಬಹುದು.'
                  : '\n• ಪೇಂಟಿಂಗ್ ಷರತ್ತು: ಯಾವುದೇ ಪೂರ್ವನಿಗದಿತ ಪೇಂಟಿಂಗ್ ಕಡಿತ ಇರುವುದಿಲ್ಲ; ಮನೆ ಸ್ವಚ್ಛ ಸ್ಥಿತಿಯಲ್ಲಿ ಹಸ್ತಾಂತರಿಸಿದರೆ ಪೂರ್ಣ ಠೇವಣಿ ಮರಳಿಸಬೇಕು.'
              }`
            ]
          },
          {
            heading: '5. ಬಳಕೆ ನಿಯಮಗಳು ಮತ್ತು ಸಹಿ',
            paragraphs: [
              '• ಬಾಡಿಗೆದಾರರು ಮಾಲೀಕರ ಲಿಖಿತ ಅನುಮತಿಯಿಲ್ಲದೆ ಉಪ-ಬಾಡಿಗೆಗೆ (Sub-let) ನೀಡುವಂತಿಲ್ಲ ಅಥವಾ ಶಾಶ್ವತ ಕಟ್ಟಡ ಮಾರ್ಪಾಡು ಮಾಡುವಂತಿಲ್ಲ.\n• ಈ ಒಪ್ಪಂದವನ್ನು ಕರ್ನಾಟಕ ಮುದ್ರಾಂಕ ಕಾಯ್ದೆ Art. 30(1)(i) ಅಡಿ ಅಂದಾಜು ' +
                formatInr(stampDutyEst) +
                ' ಮೌಲ್ಯದ ಇ-ಸ್ಟ್ಯಾಂಪ್ ಪೇಪರ್ ಮೇಲೆ ಮುದ್ರಿಸಿ ಸಹಿ ಮಾಡಬೇಕು.\n\nಮಾಲೀಕರ ಸಹಿ: ___________________   ಬಾಡಿಗೆದಾರರ ಸಹಿ: ___________________\nಸಾಕ್ಷಿ 1: _______________________   ಸಾಕ್ಷಿ 2: _______________________'
            ]
          }
        ]
      : [
          {
            heading: '1. Parties to the Agreement',
            paragraphs: [
              `This Residential Rental Agreement is executed on ${start} at ${city} between:\n• LESSOR (Landlord): ${landlord}, residing at ${landlordAddr}.\n• LESSEE (Tenant): ${tenant}, permanently residing at ${tenantAddr}.`
            ]
          },
          {
            heading: '2. Premises & 11-Month Term',
            paragraphs: [
              `The Lessor lets out the residential premises at "${propAddr}" to the Lessee strictly for residential use for a fixed term of 11 (eleven) months commencing from ${start}. Being under 1 year, compulsory registration is not mandated under Sec. 17(1)(d) of the Registration Act, 1908.`
            ]
          },
          {
            heading: '3. Monthly Rent, Maintenance & Refundable Security Deposit',
            paragraphs: [
              `• Monthly Rent: ${formatInr(input.monthlyRentInr)}, payable on or before the ${dueDay}th of each month via bank transfer/UPI.\n• Monthly Maintenance: ${formatInr(input.maintenanceInr)}.\n• Refundable Interest-Free Security Deposit: ${formatInr(input.securityDepositInr)}. Electricity and water charges shall be paid by the Lessee as per actual meter bills.`
            ]
          },
          {
            heading: '4. Deposit Refund, Normal Wear & Tear & Notice Period',
            paragraphs: [
              `• Either party may terminate this agreement by giving at least ${noticeDays} days prior written notice.\n• Upon peaceful handover of keys, the Lessor shall refund the Security Deposit after deducting only verified unpaid rent/utility dues and documented damage beyond normal wear and tear.${
                input.paintingDeductionClause
                  ? '\n• Painting Clause: Actual repainting expense (supported by bill, capped at max 1 month rent) may be adjusted at vacating.'
                  : '\n• Painting Clause: No blanket painting deduction shall apply if premises are returned in clean, habitable condition.'
              }`
            ]
          },
          {
            heading: '5. Covenants & Execution Signatures',
            paragraphs: [
              `• The Lessee shall not sub-let the premises or carry out structural alterations without prior written consent.\n• Estimated Karnataka e-Stamp Duty under Art. 30(1)(i) (0.5% residential, capped at ₹500): ${formatInr(stampDutyEst)}.\n\nLessor Signature: ___________________   Lessee Signature: ___________________\nWitness 1: __________________________   Witness 2: __________________________`
            ]
          }
        ],
    checklist: isKn
      ? [
          `ಕರ್ನಾಟಕ Art. 30(1)(i) ಪ್ರಕಾರ ಅಂದಾಜು ${formatInr(stampDutyEst)} (ವಸತಿ ≤1 ವರ್ಷ ಗರಿಷ್ಠ ₹500) ಇ-ಸ್ಟ್ಯಾಂಪ್ ಪೇಪರ್ ಮೇಲೆ ಮುದ್ರಿಸಿ.`,
          'ಮಾಲೀಕರು ಮತ್ತು ಬಾಡಿಗೆದಾರರ ಆಧಾರ್/PAN ಪ್ರತಿ ಹಾಗೂ ಮನೆಯ ಫಿಟ್ಟಿಂಗ್ಸ್ (ಫ್ಯಾನ್, ಗೀಸರ್, ಮೀಟರ್ ರೀಡಿಂಗ್) ಪಟ್ಟಿ ಲಗತ್ತಿಸಿ.',
          'ಭದ್ರತಾ ಠೇವಣಿಯನ್ನು ನಗದಿನ ಬದಲು ಬ್ಯಾಂಕ್/UPI ಮೂಲಕ ಪಾವತಿಸಿ UTR ರಶೀದಿ ಉಳಿಸಿ.',
          'ಮನೆಗೆ ಪ್ರವೇಶಿಸುವ ದಿನದ ವೀಡಿಯೋ/ಫೋಟೋ ತೆಗೆದಿಟ್ಟುಕೊಳ್ಳಿ (ಖಾಲಿ ಮಾಡುವಾಗ ವಿವಾದ ತಪ್ಪಿಸಲು).'
        ]
      : [
          `Print on Karnataka e-Stamp paper of estimated ${formatInr(stampDutyEst)} (Art. 30(1)(i): 0.5% residential, capped at ₹500).`,
          'Attach copy of Landlord & Tenant ID proofs plus an inventory of fixtures and initial BESCOM/BWSSB meter readings.',
          'Pay security deposit via bank transfer/UPI and retain transaction proof.',
          'Record move-in date photos/video of walls and fittings to prevent unfair deposit deductions.'
        ],
    linterWarnings: warnings,
    disclaimer: isKn ? BRAND.disclaimerKn : BRAND.disclaimerEn
  };
}

// ============================================================================
// WIZARD 5: SEC. 138 NI ACT CHEQUE BOUNCE STATUTORY DEMAND NOTICE
// ============================================================================
export function buildCheque138NoticeDoc(input: Cheque138Input, lang: Lang): GeneratedDocument {
  const isKn = lang === 'kn';
  const warnings: string[] = [];

  if (!input.payeeName.trim()) warnings.push(isKn ? 'ನೋಟಿಸ್ ಕಳುಹಿಸುವವರ (Payee) ಹೆಸರು ನಮೂದಿಸಿ.' : 'Enter Payee (Sender) full name.');
  if (!input.drawerName.trim()) warnings.push(isKn ? 'ಚೆಕ್ ನೀಡಿದವರ (Drawer) ಹೆಸರು ನಮೂದಿಸಿ.' : 'Enter Drawer (Accused) full name.');
  if (!input.chequeNumber.trim()) warnings.push(isKn ? 'ಚೆಕ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.' : 'Enter Cheque Number.');
  if (input.chequeAmountInr <= 0) warnings.push(isKn ? 'ಚೆಕ್ ಮೊತ್ತ (₹) ನಮೂದಿಸಿ.' : 'Enter exact Cheque Amount (₹).');
  if (!input.returnMemoDate.trim()) {
    warnings.push(isKn ? 'ಬ್ಯಾಂಕ್ ರಿಟರ್ನ್ ಮೆಮೊ ದಿನಾಂಕ ನಮೂದಿಸಿ (30 ದಿನಗಳ ಕಡ್ಡಾಯ ಗಡುವು).' : 'Enter Bank Return Memo date (mandatory 30-day statutory clock).');
  } else {
    const todayIso = new Date().toISOString().slice(0, 10);
    const elapsed = diffDaysUtc(input.returnMemoDate, todayIso);
    if (elapsed !== null && elapsed > 30) {
      warnings.push(
        isKn
          ? `ಎಚ್ಚರಿಕೆ: ಬ್ಯಾಂಕ್ ರಿಟರ್ನ್ ಮೆಮೊ ದಿನಾಂಕದಿಂದ ${elapsed} ದಿನಗಳು ಕಳೆದಿವೆ! NI Act Sec. 138(b) ಪ್ರಕಾರ 30 ದಿನಗಳೊಳಗೆ ನೋಟಿಸ್ ಕಳುಹಿಸುವುದು ಕಡ್ಡಾಯ — ತಕ್ಷಣ ನೋಂದಾಯಿತ ವಕೀಲರನ್ನು ಸಂಪರ್ಕಿಸಿ.`
          : `WARNING: ${elapsed} days have elapsed since the Bank Return Memo! Sec. 138(b) mandates sending notice strictly within 30 days — consult an enrolled advocate urgently.`
      );
    }
  }
  if (input.underlyingDebtDetails.trim().length < 15) {
    warnings.push(isKn ? 'ಕಾನೂನುಬದ್ಧ ಸಾಲ/ವ್ಯವಹಾರದ ವಿವರ ಕನಿಷ್ಠ 1–2 ವಾಕ್ಯಗಳಲ್ಲಿ ಬರೆಯಿರಿ.' : 'Describe the legally enforceable debt/transaction in at least 1–2 sentences.');
  }

  const payee = blank(input.payeeName, isKn ? '[ನೋಟಿಸ್ ಕಳುಹಿಸುವವರ ಹೆಸರು]' : '[Payee Name]');
  const payeeAddr = blank(input.payeeAddress, isKn ? '[ವಿಳಾಸ]' : '[Payee Address]');
  const drawer = blank(input.drawerName, isKn ? '[ಚೆಕ್ ನೀಡಿದವರ ಹೆಸರು]' : '[Drawer Name]');
  const drawerAddr = blank(input.drawerAddress, isKn ? '[ಚೆಕ್ ನೀಡಿದವರ ವಿಳಾಸ]' : '[Drawer Address]');
  const chqNo = blank(input.chequeNumber, '[Cheque No.]');
  const chqDate = blank(input.chequeDate, 'YYYY-MM-DD');
  const bank = blank(input.draweeBankBranch, isKn ? '[ಬ್ಯಾಂಕ್ ಮತ್ತು ಶಾಖೆ]' : '[Drawee Bank & Branch]');
  const memoDate = blank(input.returnMemoDate, 'YYYY-MM-DD');
  const reason = blank(input.dishonourReason, 'Funds Insufficient');
  const debt = blank(input.underlyingDebtDetails, isKn ? '[ಕಾನೂನುಬದ್ಧ ಸಾಲ/ಬಿಲ್/ವ್ಯವಹಾರದ ವಿವರ]' : '[Details of enforceable debt/invoice]');

  return {
    wizardId: 'cheque-138',
    lang,
    fileStem: `sec138-cheque-bounce-notice-${lang}`,
    title: isKn ? 'ಕಾನೂನು ಬೇಡಿಕೆ ನೋಟಿಸ್ (NI Act, 1881 — ಕಲಂ 138)' : 'STATUTORY DEMAND NOTICE UNDER SECTION 138, NI ACT, 1881',
    subtitle: isKn
      ? 'ನೋಂದಾಯಿತ ಅಂಚೆ ಸ್ವೀಕೃತಿ ಸಹಿತ (RPAD / Speed Post AD) ಕಳುಹಿಸಲು'
      : 'To Be Sent Strictly via Registered Post AD (RPAD) / Speed Post AD Within 30 Days',
    statutoryBasis: 'Negotiable Instruments Act, 1881 — Secs. 138, 139, 141 & 142',
    officialUrl: 'https://indiacode.gov.in/handle/123456789/548923',
    lastVerifiedDate: PHASE4C_VERIFIED_DATE,
    sections: isKn
      ? [
          {
            heading: 'ಇವರಿಗೆ (To — Drawer)',
            paragraphs: [`ಶ್ರೀ/ಶ್ರೀಮತಿ ${drawer}\n${drawerAddr}\n\nರವಾನೆ ವಿಧಾನ: RPAD / Speed Post AD`]
          },
          {
            heading: 'ವಿಷಯ (Subject)',
            paragraphs: [
              `ಚೆಕ್ ಸಂಖ್ಯೆ ${chqNo} (ದಿನಾಂಕ ${chqDate}, ಮೊತ್ತ ${formatInr(input.chequeAmountInr)}) ಅಮಾನ್ಯಗೊಂಡ (Dishonour) ಕುರಿತು NI Act, 1881 ಕಲಂ 138(b) ಅಡಿ 15 ದಿನಗಳ ಶಾಸನಬದ್ಧ ಬೇಡಿಕೆ ನೋಟಿಸ್.`
            ]
          },
          {
            heading: '1. ಕಾನೂನುಬದ್ಧ ಹೊಣೆಗಾರಿಕೆ ಮತ್ತು ಚೆಕ್ ವಿವರ',
            paragraphs: [
              `1. ನೀವು ನನಗೆ (${payee}) ಈ ಕೆಳಗಿನ ಕಾನೂನುಬದ್ಧ ಸಾಲ/ಹೊಣೆಗಾರಿಕೆ ಪಾವತಿಸಬೇಕಾಗಿತ್ತು: ${debt}.\n2. ಆ ಬಾಕಿ ತೀರಿಸಲು ನೀವು ${bank} ಖಾತೆಯ ಚೆಕ್ ಸಂಖ್ಯೆ ${chqNo}, ದಿನಾಂಕ ${chqDate}, ಮೊತ್ತ ${formatInr(input.chequeAmountInr)} ಅನ್ನು ಸಹಿ ಮಾಡಿ ನೀಡಿದ್ದೀರಿ.`
            ]
          },
          {
            heading: '2. ಚೆಕ್ ಅಮಾನ್ಯತೆ (Dishonour)',
            paragraphs: [
              `3. ಸದರಿ ಚೆಕ್ ಅನ್ನು ನಾನು ನನ್ನ ಬ್ಯಾಂಕ್ ಖಾತೆಯ ಮೂಲಕ ವಸೂಲಾತಿಗೆ ಸಲ್ಲಿಸಿದಾಗ, ದಿನಾಂಕ ${memoDate} ರ ಬ್ಯಾಂಕ್ ರಿಟರ್ನ್ ಮೆಮೊ ಪ್ರಕಾರ "${reason}" ಎಂಬ ಕಾರಣದಿಂದ ಚೆಕ್ ಪಾವತಿಯಾಗದೆ ವಾಪಸ್ ಬಂದಿದೆ.`
            ]
          },
          {
            heading: '3. 15 ದಿನಗಳ ಕಡ್ಡಾಯ ಪಾವತಿ ಬೇಡಿಕೆ',
            paragraphs: [
              `4. ಆದ್ದರಿಂದ, ಈ ನೋಟಿಸ್ ತಲುಪಿದ 15 (ಹದಿನೈದು) ಸ್ಪಷ್ಟ ದಿನಗಳೊಳಗೆ ಚೆಕ್ ಮೊತ್ತವಾದ ${formatInr(input.chequeAmountInr)} ಅನ್ನು ಪೂರ್ಣವಾಗಿ ಪಾವತಿಸಬೇಕೆಂದು ಈ ಮೂಲಕ ಶಾಸನಬದ್ಧವಾಗಿ ಕೋರಲಾಗಿದೆ.\n5. ನಿಗದಿತ 15 ದಿನಗಳಲ್ಲಿ ಪಾವತಿಸಲು ವಿಫಲರಾದರೆ, NI Act ಕಲಂ 138 ಹಾಗೂ 142 ಅಡಿ ಸಕ್ಷಮ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಕ್ರಿಮಿನಲ್ ದೂರು (ಚೆಕ್ ಮೊತ್ತದ ದುಪ್ಪಟ್ಟು ದಂಡ ಮತ್ತು/ಅಥವಾ 2 ವರ್ಷದವರೆಗೆ ಜೈಲು ಶಿಕ್ಷೆ) ಹಾಗೂ ಸಿವಿಲ್ ವಸೂಲಾತಿ ಕ್ರಮ ಕೈಗೊಳ್ಳಲಾಗುವುದು.\n\nಇಂತಿ,\n${payee}\n${payeeAddr}${input.payeePhone ? `\nಮೊಬೈಲ್: ${input.payeePhone}` : ''}`
            ]
          }
        ]
      : [
          {
            heading: 'To (Drawer of Dishonoured Cheque)',
            paragraphs: [`Mr./Ms. ${drawer}\n${drawerAddr}\n\nMode: Registered Post with Acknowledgement Due (RPAD) / Speed Post AD`]
          },
          {
            heading: 'Subject',
            paragraphs: [
              `Statutory Demand Notice under Section 138(b) of the Negotiable Instruments Act, 1881 for dishonour of Cheque No. ${chqNo} dated ${chqDate} for ${formatInr(input.chequeAmountInr)}.`
            ]
          },
          {
            heading: '1. Legally Enforceable Debt & Issuance of Cheque',
            paragraphs: [
              `1. Towards discharge of your legally enforceable debt/liability arising from: ${debt}, you issued Cheque No. ${chqNo} dated ${chqDate} for ${formatInr(input.chequeAmountInr)} drawn on ${bank} in favour of ${payee}.`
            ]
          },
          {
            heading: '2. Dishonour of Cheque',
            paragraphs: [
              `2. Upon presentation within its validity period through my banker, the said cheque was returned unpaid vide Bank Return Memo dated ${memoDate} with the remark "${reason}".`
            ]
          },
          {
            heading: '3. Mandatory 15-Day Payment Demand',
            paragraphs: [
              `3. You are hereby called upon to pay the exact cheque amount of ${formatInr(input.chequeAmountInr)} within 15 (fifteen) clear days from receipt of this notice.\n4. Failing payment within 15 days, I shall be constrained to initiate criminal prosecution under Sections 138 and 142 of the NI Act, 1881 (punishable with imprisonment up to 2 years and/or fine up to twice the cheque amount) alongside civil recovery proceedings at your risk and cost.\n\nSincerely,\n${payee}\n${payeeAddr}${input.payeePhone ? `\nPhone: ${input.payeePhone}` : ''}`
            ]
          }
        ],
    checklist: isKn
      ? [
          'ಬ್ಯಾಂಕ್ ರಿಟರ್ನ್ ಮೆಮೊ ಬಂದ 30 ದಿನಗಳೊಳಗೆ RPAD / Speed Post AD ಮೂಲಕ ಕಡ್ಡಾಯವಾಗಿ ಕಳುಹಿಸಿ.',
          'ಅಂಚೆ ರಶೀದಿ, India Post ಟ್ರ್ಯಾಕಿಂಗ್ ಪ್ರಿಂಟ್‌ಔಟ್, ಮೂಲ ಚೆಕ್ ಮತ್ತು ಬ್ಯಾಂಕ್ ರಿಟರ್ನ್ ಮೆಮೊ ಸುರಕ್ಷಿತವಾಗಿ ಇಡಿ.',
          'ನೋಟಿಸ್ ತಲುಪಿದ ನಂತರ ಪೂರ್ತಿ 15 ದಿನ ಕಾಯಿರಿ; ಪಾವತಿಸದಿದ್ದರೆ 16ನೇ ದಿನದಿಂದ ಮುಂದಿನ 30 ದಿನಗಳೊಳಗೆ ವಕೀಲರ ಮೂಲಕ ದೂರು ಸಲ್ಲಿಸಿ.',
          'ಚೆಕ್ ಕಂಪನಿಯದ್ದಾಗಿದ್ದರೆ ಕಂಪನಿ + ವ್ಯವಹಾರ ನಿರ್ವಹಿಸುವ ನಿರ್ದೇಶಕರಿಗೆ ಪ್ರತ್ಯೇಕವಾಗಿ ನೋಟಿಸ್ ಕಳುಹಿಸಿ (Sec. 141).'
        ]
      : [
          'Dispatch strictly within 30 days of Bank Return Memo via RPAD / Speed Post AD and retain postal receipt + delivery tracking proof.',
          'Preserve original dishonoured cheque, original Bank Return Memo, and underlying invoice/agreement.',
          'Wait 15 clear days from receipt of notice; if unpaid, file Sec. 138 complaint within the next 30 days through an enrolled advocate.',
          'If issued by a company/firm, serve notice on both the Company and responsible Directors/Partners (Sec. 141, Aneeta Hada).'
        ],
    linterWarnings: warnings,
    disclaimer: isKn ? BRAND.disclaimerKn : BRAND.disclaimerEn
  };
}

// ============================================================================
// WIZARD 6: RTI SECOND APPEAL (SEC. 19(3) — KSIC / CIC)
// ============================================================================
export function buildRtiSecondAppealDoc(input: RtiSecondAppealInput, lang: Lang): GeneratedDocument {
  const isKn = lang === 'kn';
  const warnings: string[] = [];

  if (!input.appellantName.trim()) warnings.push(isKn ? 'ಮೇಲ್ಮನವಿದಾರರ ಹೆಸರು ನಮೂದಿಸಿ.' : 'Enter Appellant full name.');
  if (!input.publicAuthorityName.trim()) warnings.push(isKn ? 'ಸಾರ್ವಜನಿಕ ಪ್ರಾಧಿಕಾರ / ಇಲಾಖೆಯ ಹೆಸರು ನಮೂದಿಸಿ.' : 'Enter Public Authority / Department name.');
  if (!input.originalRtiDate.trim()) warnings.push(isKn ? 'ಮೂಲ RTI ಅರ್ಜಿ ದಿನಾಂಕ ನಮೂದಿಸಿ.' : 'Enter Original RTI application date.');
  if (!input.firstAppealDate.trim()) warnings.push(isKn ? 'ಪ್ರಥಮ ಮೇಲ್ಮನವಿ (Sec. 19(1)) ಸಲ್ಲಿಸಿದ ದಿನಾಂಕ ನಮೂದಿಸಿ.' : 'Enter First Appeal (Sec. 19(1)) filing date.');
  if (input.groundsOfAppeal.trim().length < 15) {
    warnings.push(isKn ? 'ದ್ವಿತೀಯ ಮೇಲ್ಮನವಿಯ ಸ್ಪಷ್ಟ ಕಾರಣಗಳನ್ನು ನಮೂದಿಸಿ.' : 'Specify clear grounds for Second Appeal.');
  }

  const isKa = input.jurisdiction === 'KARNATAKA_STATE';
  const commissionTo = isKa
    ? isKn
      ? 'ಮಾನ್ಯ ಮುಖ್ಯ ಮಾಹಿತಿ ಆಯುಕ್ತರು,\nಕರ್ನಾಟಕ ಮಾಹಿತಿ ಆಯೋಗ (KSIC),\nಮಹತಿ ಸೌಧ, ದೇವರಾಜ ಅರಸು ರಸ್ತೆ, ಬೆಂಗಳೂರು - 560001'
      : 'The Hon’ble Chief Information Commissioner,\nKarnataka Information Commission (KSIC),\nMahithi Soudha, Devaraj Urs Road, Bengaluru - 560001'
    : isKn
      ? 'ಮಾನ್ಯ ಮುಖ್ಯ ಮಾಹಿತಿ ಆಯುಕ್ತರು,\nಕೇಂದ್ರ ಮಾಹಿತಿ ಆಯೋಗ (CIC),\nಬಾಬಾ ಗಂಗನಾಥ್ ಮಾರ್ಗ್, ಮುನಿರ್ಕಾ, ನವದೆಹಲಿ - 110067'
      : 'The Hon’ble Chief Information Commissioner,\nCentral Information Commission (CIC),\nBaba Gangnath Marg, Munirka, New Delhi - 110067';

  const appellant = blank(input.appellantName, isKn ? '[ಮೇಲ್ಮನವಿದಾರರ ಹೆಸರು]' : '[Appellant Name]');
  const appellantAddr = blank(input.appellantAddress, isKn ? '[ವಿಳಾಸ]' : '[Address]');
  const authority = blank(input.publicAuthorityName, isKn ? '[ಇಲಾಖೆ / ಪ್ರಾಧಿಕಾರ]' : '[Public Authority]');
  const pio = blank(input.pioDetails, isKn ? '[PIO ಹುದ್ದೆ ಮತ್ತು ಕಚೇರಿ ವಿಳಾಸ]' : '[PIO Designation & Address]');
  const faa = blank(input.faaDetails, isKn ? '[ಪ್ರಥಮ ಮೇಲ್ಮನವಿ ಅಧಿಕಾರಿ (FAA) ವಿವರ]' : '[First Appellate Authority Details]');

  return {
    wizardId: 'rti-second-appeal',
    lang,
    fileStem: `rti-second-appeal-${isKa ? 'ksic' : 'cic'}-${lang}`,
    title: isKn ? 'ಮಾಹಿತಿ ಹಕ್ಕು ಕಾಯ್ದೆ ಕಲಂ 19(3) ಅಡಿ ದ್ವಿತೀಯ ಮೇಲ್ಮನವಿ' : 'SECOND APPEAL UNDER SECTION 19(3) OF THE RTI ACT, 2005',
    subtitle: isKa
      ? isKn
        ? 'ಕರ್ನಾಟಕ ಮಾಹಿತಿ ಆಯೋಗ (KSIC) — 90 ದಿನಗಳ ಕಾಲಮಿತಿ'
        : 'Before the Karnataka Information Commission (KSIC) — 90-Day Limitation'
      : isKn
        ? 'ಕೇಂದ್ರ ಮಾಹಿತಿ ಆಯೋಗ (CIC) — 90 ದಿನಗಳ ಕಾಲಮಿತಿ'
        : 'Before the Central Information Commission (CIC) — 90-Day Limitation',
    statutoryBasis: 'Right to Information Act, 2005 — Secs. 19(3), 7(6) & 20; RTI Rules, 2012 (Rules 8–9)',
    officialUrl: isKa ? 'https://kic.karnataka.gov.in' : 'https://cic.gov.in/second-appeal-guidelines',
    lastVerifiedDate: PHASE4C_VERIFIED_DATE,
    sections: isKn
      ? [
          { heading: 'ಇವರಿಗೆ (To)', paragraphs: [commissionTo] },
          {
            heading: '1. ಮೇಲ್ಮನವಿದಾರರು ಮತ್ತು ಎದುರುದಾರರ ವಿವರ',
            paragraphs: [
              `• ಮೇಲ್ಮನವಿದಾರರು: ${appellant}, ವಿಳಾಸ: ${appellantAddr}${input.appellantPhone ? `, ಫೋನ್: ${input.appellantPhone}` : ''}.\n• ಸಾರ್ವಜನಿಕ ಪ್ರಾಧಿಕಾರ: ${authority}\n• PIO ವಿವರ: ${pio}\n• ಪ್ರಥಮ ಮೇಲ್ಮನವಿ ಅಧಿಕಾರಿ (FAA): ${faa}`
            ]
          },
          {
            heading: '2. ಅರ್ಜಿ ಮತ್ತು ಮೇಲ್ಮನವಿಯ ಕಾಲಾನುಕ್ರಮ',
            paragraphs: [
              `• ಮೂಲ RTI ಅರ್ಜಿ ದಿನಾಂಕ: ${blank(input.originalRtiDate, 'YYYY-MM-DD')}\n• ಪ್ರಥಮ ಮೇಲ್ಮನವಿ (Sec. 19(1)) ದಿನಾಂಕ: ${blank(input.firstAppealDate, 'YYYY-MM-DD')}\n• FAA ಆದೇಶ ದಿನಾಂಕ / ಸ್ಥಿತಿ: ${blank(input.faaOrderDate, '45 ದಿನ ಕಳೆದರೂ ಯಾವುದೇ ಆದೇಶ ಬಂದಿಲ್ಲ (Deemed Refusal)')}\n• ಕೋರಿದ ಮಾಹಿತಿಯ ಸಾರಾಂಶ: ${blank(input.infoSoughtSummary, '[ಮೂಲ ಅರ್ಜಿಯಲ್ಲಿ ಕೇಳಿದ ದಾಖಲೆಗಳ ಸಾರಾಂಶ]')}`
            ]
          },
          {
            heading: '3. ದ್ವಿತೀಯ ಮೇಲ್ಮನವಿಯ ಕಾರಣಗಳು & ಪ್ರಾರ್ಥನೆ (Prayer)',
            paragraphs: [
              `ಕಾರಣಗಳು: ${blank(input.groundsOfAppeal, '[PIO/FAA ಮಾಹಿತಿ ನೀಡದಿರುವ ಅಥವಾ ಅಸಮಂಜಸ ತಿರಸ್ಕಾರದ ಕಾರಣ]')}\n\nಪ್ರಾರ್ಥನೆ:\n1. ಕಲಂ 7(6) ರ ಪ್ರಕಾರ ಕೋರಿದ ಸಂಪೂರ್ಣ ಮಾಹಿತಿಯನ್ನು ನಕಲು ಶುಲ್ಕವಿಲ್ಲದೆ ಉಚಿತವಾಗಿ ಒದಗಿಸಲು PIO ಗೆ ಆದೇಶಿಸಬೇಕು.${
                input.seekSec20Penalty
                  ? '\n2. ಸಮಂಜಸ ಕಾರಣವಿಲ್ಲದೆ ವಿಳಂಬ/ನಿರಾಕರಣೆ ಮಾಡಿದ PIO ವಿರುದ್ಧ ಕಲಂ 20(1) ಅಡಿ ದಿನಕ್ಕೆ ₹250 ರಂತೆ (ಗರಿಷ್ಠ ₹25,000) ದಂಡ ಮತ್ತು ಕಲಂ 20(2) ಅಡಿ ಶಿಸ್ತುಕ್ರಮಕ್ಕೆ ಶಿಫಾರಸು ಮಾಡಬೇಕು.'
                  : ''
              }\n\nಸತ್ಯಾಪನೆ (Verification): ಮೇಲಿನ ವಿವರಗಳು ನನ್ನ ತಿಳುವಳಿಕೆಯಂತೆ ಸತ್ಯವಾಗಿವೆ. ಇದೇ ವಿಷಯದಲ್ಲಿ ಬೇರೆ ಯಾವುದೇ ದ್ವಿತೀಯ ಮೇಲ್ಮನವಿ ಬಾಕಿ ಇಲ್ಲ.\n\nಸಹಿ: ___________________ (${appellant})`
            ]
          }
        ]
      : [
          { heading: 'To', paragraphs: [commissionTo] },
          {
            heading: '1. Particulars of Appellant & Public Authority',
            paragraphs: [
              `• Appellant: ${appellant}, Address: ${appellantAddr}${input.appellantPhone ? `, Phone: ${input.appellantPhone}` : ''}.\n• Public Authority: ${authority}\n• PIO Details: ${pio}\n• First Appellate Authority (FAA): ${faa}`
            ]
          },
          {
            heading: '2. Chronology of RTI & First Appeal',
            paragraphs: [
              `• Original RTI Application Date: ${blank(input.originalRtiDate, 'YYYY-MM-DD')}\n• First Appeal (Sec. 19(1)) Date: ${blank(input.firstAppealDate, 'YYYY-MM-DD')}\n• FAA Order Date / Status: ${blank(input.faaOrderDate, 'No order received within 45 days (Deemed Refusal)')}\n• Summary of Information Sought: ${blank(input.infoSoughtSummary, '[Brief summary of records requested]')}`
            ]
          },
          {
            heading: '3. Grounds of Second Appeal & Prayer',
            paragraphs: [
              `Grounds: ${blank(input.groundsOfAppeal, '[Specific reasons why PIO/FAA response is unlawful or absent]')}\n\nPrayer:\n1. Direct the PIO to furnish complete, point-wise certified information free of charge under Sec. 7(6) of the RTI Act, 2005.${
                input.seekSec20Penalty
                  ? '\n2. Initiate penalty proceedings under Sec. 20(1) (₹250/day up to ₹25,000) and disciplinary action under Sec. 20(2) against the erring PIO for unjustified delay/denial.'
                  : ''
              }\n\nVerification: I verify that the facts stated above are true to the best of my knowledge and no other second appeal on this matter is pending.\n\nSignature: ___________________ (${appellant})`
            ]
          }
        ],
    checklist: isKn
      ? [
          'FAA ಆದೇಶ ಬಂದ ದಿನದಿಂದ (ಅಥವಾ 45 ದಿನ ಕಳೆದ ದಿನದಿಂದ) 90 ದಿನಗಳೊಳಗೆ ಸಲ್ಲಿಸಿ (ದ್ವಿತೀಯ ಮೇಲ್ಮನವಿಗೆ ಸರ್ಕಾರಿ ಶುಲ್ಕ ₹0).',
          'ಕಡ್ಡಾಯ ಸ್ವಯಂ-ದೃಢೀಕೃತ (Self-Attested) ಲಗತ್ತುಗಳು: (1) ಮೂಲ RTI ಅರ್ಜಿ & ₹10 ಶುಲ್ಕದ ರಶೀದಿ, (2) PIO ಉತ್ತರ (ಇದ್ದರೆ), (3) ಪ್ರಥಮ ಮೇಲ್ಮನವಿ ಪ್ರತಿ, (4) FAA ಆದೇಶ (ಇದ್ದರೆ), (5) ಅಂಚೆ ರಶೀದಿಗಳು, (6) ಸೂಚ್ಯಂಕ (Index).',
          'ದ್ವಿತೀಯ ಮೇಲ್ಮನವಿಯ ಒಂದು ಪ್ರತಿಯನ್ನು PIO ಗೂ ಕಳುಹಿಸಿ ಅದರ ಅಂಚೆ ಪುರಾವೆ ಲಗತ್ತಿಸಿ (CIC/KSIC ನಿಯಮ).'
        ]
      : [
          'File within 90 days of receipt of FAA order or expiry of 45 days from First Appeal (no statutory filing fee).',
          'Attach self-attested & indexed copies of: (1) Original RTI + fee proof, (2) PIO reply if any, (3) First Appeal, (4) FAA order if any, (5) Postal dispatch/receipt proofs.',
          'Serve one advance copy of the Second Appeal on the PIO and enclose proof of dispatch per Rule 8/9 guidelines.'
        ],
    linterWarnings: warnings,
    disclaimer: isKn ? BRAND.disclaimerKn : BRAND.disclaimerEn
  };
}

// ============================================================================
// WIZARD 7: SENIOR CITIZEN MAINTENANCE & SEC. 23 PETITION (MWPSC ACT, 2007)
// ============================================================================
export function buildSeniorCitizenDoc(input: SeniorCitizenInput, lang: Lang): GeneratedDocument {
  const isKn = lang === 'kn';
  const warnings: string[] = [];

  if (!input.applicantName.trim()) warnings.push(isKn ? 'ಹಿರಿಯ ನಾಗರಿಕರು / ಪೋಷಕರ ಹೆಸರು ನಮೂದಿಸಿ.' : 'Enter Parent / Senior Citizen full name.');
  if (!input.respondentName.trim()) warnings.push(isKn ? 'ಎದುರುದಾರರ (ಮಕ್ಕಳು/ವಾರಸುದಾರರ) ಹೆಸರು ನಮೂದಿಸಿ.' : 'Enter Respondent (Children / Relative) name.');
  if (input.monthlyClaimInr > 10000) {
    warnings.push(
      isKn
        ? 'ಕಾನೂನು ಸೂಚನೆ: MWPSC Act ಕಲಂ 9(2) ಅಡಿ ಟ್ರಿಬ್ಯುನಲ್ ವಿಧಿಸಬಹುದಾದ ಗರಿಷ್ಠ ಮಾಸಿಕ ಮಿತಿ ₹10,000. ಇದಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಮೊತ್ತಕ್ಕೆ BNSS Sec. 144 ಅಡಿ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು.'
        : 'Statutory Note: Sec. 9(2) of MWPSC Act caps Tribunal maintenance at ₹10,000/month. For claims exceeding ₹10,000/month, consider filing before a Magistrate under BNSS Sec. 144.'
    );
  }
  if (input.includeSec23Relief && !input.hasMaintenanceConditionInDeed) {
    warnings.push(
      isKn
        ? 'Sec. 23 ಎಚ್ಚರಿಕೆ (Sudesh Chhikara 2022 & Karnataka HC): ದಾನ/ವರ್ಗಾವಣೆ ಪತ್ರದಲ್ಲಿ ಮೂಲಭೂತ ಆರೈಕೆ ನೀಡುವ ಷರತ್ತು ಉಲ್ಲೇಖವಿರುವುದು ಬಹಳ ಮುಖ್ಯ — ಆ ದಾಖಲೆಯನ್ನು ಪರಿಶೀಲಿಸಿ ಲಗತ್ತಿಸಿ.'
        : 'Sec. 23 Advisory (Sudesh Chhikara 2022): Establish clearly that the post-2007 transfer was conditioned on providing basic amenities and physical needs; attach full deed copy.'
    );
  }
  if (input.neglectFacts.trim().length < 15) {
    warnings.push(isKn ? 'ಪೋಷಣೆ ನಿರಾಕರಣೆ ಮತ್ತು ಮಾಸಿಕ ವೈದ್ಯಕೀಯ/ಜೀವನ ವೆಚ್ಚದ ವಿವರ ಬರೆಯಿರಿ.' : 'State specific facts of neglect and monthly medical/living needs.');
  }

  const subDiv = blank(input.subDivisionName, isKn ? '[ಉಪ-ವಿಭಾಗದ ಹೆಸರು]' : '[Sub-Division Name]');
  const dist = blank(input.district, isKn ? 'ಬೆಂಗಳೂರು ನಗರ' : 'Bengaluru Urban');
  const applicant = blank(input.applicantName, isKn ? '[ಅರ್ಜಿದಾರರ ಹೆಸರು]' : '[Applicant Name]');
  const resp = blank(input.respondentName, isKn ? '[ಎದುರುದಾರರ ಹೆಸರು]' : '[Respondent Name]');
  const rel = blank(input.respondentRelation, isKn ? 'ಮಗ / ಮಗಳು' : 'Son / Daughter');

  return {
    wizardId: 'senior-citizen',
    lang,
    fileStem: `senior-citizen-mwpsc-petition-${lang}`,
    title: isKn ? 'ಪೋಷಕರು ಮತ್ತು ಹಿರಿಯ ನಾಗರಿಕರ ಪೋಷಣಾ ಅರ್ಜಿ' : 'APPLICATION FOR MAINTENANCE & PROTECTION (MWPSC ACT, 2007)',
    subtitle: isKn
      ? 'ಉಪ-ವಿಭಾಗಾಧಿಕಾರಿ (Assistant Commissioner) ಹಿರಿಯ ನಾಗರಿಕರ ನ್ಯಾಯಾಧಿಕರಣದ ಮುಂದೆ'
      : 'Before the Maintenance Tribunal (Presided by Assistant Commissioner / SDO)',
    statutoryBasis: 'Maintenance and Welfare of Parents and Senior Citizens Act, 2007 — Secs. 4, 5, 9(2) & 23',
    officialUrl: 'https://socialjustice.gov.in',
    lastVerifiedDate: PHASE4C_VERIFIED_DATE,
    sections: isKn
      ? [
          {
            heading: 'ನ್ಯಾಯಾಧಿಕರಣ (Before)',
            paragraphs: [
              `ಮಾನ್ಯ ಅಧ್ಯಕ್ಷರು, ಹಿರಿಯ ನಾಗರಿಕರ ಪೋಷಣಾ ನ್ಯಾಯಾಧಿಕರಣ,\nಉಪ-ವಿಭಾಗಾಧಿಕಾರಿಗಳ (Assistant Commissioner) ಕಚೇರಿ, ${subDiv}, ${dist} ಜಿಲ್ಲೆ.`
            ]
          },
          {
            heading: '1. ಅರ್ಜಿದಾರರು ಮತ್ತು ಎದುರುದಾರರ ವಿವರ',
            paragraphs: [
              `• ಅರ್ಜಿದಾರರು: ${applicant}, ವಯಸ್ಸು: ${input.applicantAge || 65} ವರ್ಷ, ವಿಳಾಸ: ${blank(input.applicantAddress, '[ವಿಳಾಸ]')}${input.applicantPhone ? `, ಫೋನ್: ${input.applicantPhone}` : ''}.\n• ಸ್ವಂತ ಮಾಸಿಕ ಆದಾಯ: ${formatInr(input.ownMonthlyIncomeInr)}.\n• ಎದುರುದಾರರು: ${resp} (ಸಂಬಂಧ: ${rel}), ವಿಳಾಸ: ${blank(input.respondentAddress, '[ಎದುರುದಾರರ ವಿಳಾಸ]')}.`
            ]
          },
          {
            heading: '2. ಪ್ರಕರಣದ ವಿವರ ಮತ್ತು ಪೋಷಣಾ ಅಗತ್ಯ',
            paragraphs: [
              `ನಾನು ನನ್ನ ಸ್ವಂತ ಆದಾಯ ಅಥವಾ ಆಸ್ತಿಯಿಂದ ಸಾಮಾನ್ಯ ಜೀವನ ಮತ್ತು ವೈದ್ಯಕೀಯ ವೆಚ್ಚ ನಿರ್ವಹಿಸಲು ಅಸಮರ್ಥನಾಗಿದ್ದೇನೆ. ಎದುರುದಾರರು ನನ್ನ ಪೋಷಣೆಯನ್ನು ನಿರ್ಲಕ್ಷಿಸಿರುವ ವಿವರ: ${blank(input.neglectFacts, '[ನಿರ್ಲಕ್ಷ್ಯ ಮತ್ತು ಮಾಸಿಕ ವೆಚ್ಚದ ವಿವರ]')}.${
                input.includeSec23Relief
                  ? `\n\nಕಲಂ 23 ಆಸ್ತಿ ವರ್ಗಾವಣೆ ರದ್ದತಿ ವಿವರ: ನಾನು 2007ರ ಕಾಯ್ದೆಯ ನಂತರ ದಿನಾಂಕ/ದಾಖಲೆ ವಿವರ (${blank(input.transferDeedDetails, '[ದಾನಪತ್ರ/ವರ್ಗಾವಣೆ ಸಂಖ್ಯೆ ಮತ್ತು ದಿನಾಂಕ]')}) ಮೂಲಕ ನನ್ನ ಮೂಲಭೂತ ಅಗತ್ಯ ಮತ್ತು ಆರೈಕೆ ನೋಡಿಕೊಳ್ಳುವ ಷರತ್ತಿನೊಂದಿಗೆ ಆಸ್ತಿ ವರ್ಗಾವಣೆ ಮಾಡಿದ್ದು, ಎದುರುದಾರರು ಆರೈಕೆ ನಿರಾಕರಿಸಿದ್ದಾರೆ.`
                  : ''
              }`
            ]
          },
          {
            heading: '3. ಪ್ರಾರ್ಥನೆ (Prayer)',
            paragraphs: [
              `1. ಕಲಂ 5 & 9 ರ ಅಡಿ ಎದುರುದಾರರಿಂದ ಪ್ರತಿ ತಿಂಗಳು ${formatInr(Math.min(10000, Math.max(0, input.monthlyClaimInr)))} ಪೋಷಣಾ ಭತ್ಯೆ (ಹಾಗೂ ವಿಚಾರಣಾ ಅವಧಿಯ ಮಧ್ಯಂತರ ಭತ್ಯೆ) ಪಾವತಿಸಲು ಆದೇಶಿಸಬೇಕು.\n2. ಕಾಯ್ದೆ ಕಲಂ 5(4) ರ ಪ್ರಕಾರ 90 ದಿನಗಳೊಳಗೆ ಅರ್ಜಿಯನ್ನು ತ್ವರಿತವಾಗಿ ವಿಲೇವಾರಿ ಮಾಡಬೇಕು.${
                input.includeSec23Relief
                  ? '\n3. ಕಲಂ 23(1) ರ ಅಡಿ ಮೇಲ್ಕಂಡ ಷರತ್ತುಬದ್ಧ ಆಸ್ತಿ ವರ್ಗಾವಣೆಯನ್ನು ಶೂನ್ಯವೆಂದು ಘೋಷಿಸಿ ವಾಸದ ರಕ್ಷಣೆ ನೀಡಬೇಕು.'
                  : ''
              }\n\nಅರ್ಜಿದಾರರ ಸಹಿ / ಹೆಬ್ಬೆಟ್ಟು ಗುರುತು: ___________________ (${applicant})`
            ]
          }
        ]
      : [
          {
            heading: 'Before the Maintenance Tribunal',
            paragraphs: [
              `The Presiding Officer, Maintenance Tribunal,\nOffice of the Assistant Commissioner (Sub-Divisional Officer), ${subDiv}, ${dist} District.`
            ]
          },
          {
            heading: '1. Particulars of Applicant & Respondent',
            paragraphs: [
              `• Applicant: ${applicant}, Age: ${input.applicantAge || 65} years, Address: ${blank(input.applicantAddress, '[Address]')}${input.applicantPhone ? `, Phone: ${input.applicantPhone}` : ''}.\n• Applicant’s Own Monthly Income: ${formatInr(input.ownMonthlyIncomeInr)}.\n• Respondent: ${resp} (Relation: ${rel}), Address: ${blank(input.respondentAddress, '[Respondent Address]')}.`
            ]
          },
          {
            heading: '2. Statement of Facts & Financial Need',
            paragraphs: [
              `I am unable to maintain myself from my own earnings or property for basic food, shelter, and medical treatment. Facts of neglect: ${blank(input.neglectFacts, '[Details of neglect and monthly medical/living needs]')}.${
                input.includeSec23Relief
                  ? `\n\nSection 23 Property Transfer Details: After commencement of the 2007 Act, I transferred property vide (${blank(input.transferDeedDetails, '[Gift/Transfer Deed No. & Date]')}) on condition that the Respondent would provide basic amenities and physical needs, which the Respondent has failed/refused to honour.`
                  : ''
              }`
            ]
          },
          {
            heading: '3. Prayer for Relief',
            paragraphs: [
              `1. Direct the Respondent to pay monthly maintenance of ${formatInr(Math.min(10000, Math.max(0, input.monthlyClaimInr)))} (within the Sec. 9(2) ₹10,000 Tribunal ceiling) along with interim maintenance during pendency.\n2. Dispose of this application summarily within 90 days as mandated under Sec. 5(4).${
                input.includeSec23Relief
                  ? '\n3. Declare the above conditional property transfer void under Sec. 23(1) and ensure peaceful residence/possession.'
                  : ''
              }\n\nSignature / Thumb Impression of Applicant: ___________________ (${applicant})`
            ]
          }
        ],
    checklist: isKn
      ? [
          'ವಯಸ್ಸಿನ ಪುರಾವೆ (ಆಧಾರ್ / ಹಿರಿಯ ನಾಗರಿಕರ ಗುರುತಿನ ಚೀಟಿ) ಮತ್ತು ವೈದ್ಯಕೀಯ ಬಿಲ್‌ಗಳ ಪ್ರತಿ ಲಗತ್ತಿಸಿ.',
          'ಕಲಂ 17 ರ ಪ್ರಕಾರ ಈ ನ್ಯಾಯಾಧಿಕರಣದಲ್ಲಿ ವಕೀಲರ ಹಾಜರಾತಿ ಇಲ್ಲ — ಹಿರಿಯ ನಾಗರಿಕರು ಸ್ವತಃ ಅಥವಾ ಅಧಿಕೃತ ಪ್ರತಿನಿಧಿ/NGO ಮೂಲಕ ಸಲ್ಲಿಸಬಹುದು.',
          'ಅರ್ಜಿ ಶುಲ್ಕ ಇಲ್ಲ; ಟ್ರಿಬ್ಯುನಲ್ ಆದೇಶದ ವಿರುದ್ಧ ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ಮಾತ್ರ 60 ದಿನಗಳಲ್ಲಿ ಜಿಲ್ಲಾಧಿಕಾರಿ (DC) ಮೇಲ್ಮನವಿ ಟ್ರಿಬ್ಯುನಲ್‌ನಲ್ಲಿ ಮೇಲ್ಮನವಿ ಹಕ್ಕಿದೆ (Sec. 16).',
          'ಹಿರಿಯ ನಾಗರಿಕರ ಸಹಾಯವಾಣಿ (Elderline): 14567.'
        ]
      : [
          'Attach age proof (Aadhaar / Senior Citizen Card), bank passbook copy, and recent medical bills.',
          'Under Sec. 17, legal practitioners do not represent parties before the Tribunal—seniors may appear personally or through an authorised person/registered NGO.',
          'Appeals against Tribunal orders lie within 60 days to the Deputy Commissioner (Appellate Tribunal) under Sec. 16 (exclusively for senior citizens/parents).',
          'National Elderline Helpline: 14567.'
        ],
    linterWarnings: warnings,
    disclaimer: isKn ? BRAND.disclaimerKn : BRAND.disclaimerEn
  };
}

// ============================================================================
// WIZARD 8: SIMPLE WILL FOR SELF-ACQUIRED PROPERTY (ISA, 1925 SEC. 63)
// ============================================================================
export function buildSimpleWillDoc(input: SimpleWillInput, lang: Lang): GeneratedDocument {
  const isKn = lang === 'kn';
  const warnings: string[] = [];

  if (!input.testatorName.trim()) warnings.push(isKn ? 'ಉಯಿಲು ಬರೆಯುವವರ (Testator) ಹೆಸರು ನಮೂದಿಸಿ.' : 'Enter Testator full name.');
  if (input.testatorAge > 0 && input.testatorAge < 18) {
    warnings.push(isKn ? 'ಕಲಂ 59 ರ ಪ್ರಕಾರ 18 ವರ್ಷ ಪೂರ್ಣಗೊಳಿಸಿದ ವಯಸ್ಕರು ಮಾತ್ರ ಸಿಂಧು ಉಯಿಲು ಬರೆಯಬಹುದು.' : 'Under Sec. 59, only an adult aged 18+ of sound mind can execute a valid Will.');
  }
  if (!input.selfAcquiredAssetsList.trim()) warnings.push(isKn ? 'ಸ್ವಯಾರ್ಜಿತ ಆಸ್ತಿ / ಬ್ಯಾಂಕ್ ಖಾತೆಗಳ ನಿಖರ ವಿವರ ನಮೂದಿಸಿ.' : 'List specific self-acquired properties/accounts clearly.');
  if (!input.beneficiariesAndShares.trim()) warnings.push(isKn ? 'ಫಲಾನುಭವಿಗಳ ಹೆಸರು ಮತ್ತು ಪಾಲಿನ ವಿವರ ನಮೂದಿಸಿ.' : 'Specify Beneficiaries and their exact shares.');
  if (!input.witness1Name.trim() || !input.witness2Name.trim()) {
    warnings.push(
      isKn
        ? 'ಕಡ್ಡಾಯ (Sec. 63 ISA): ಕನಿಷ್ಠ ಇಬ್ಬರು ಸ್ವತಂತ್ರ ಸಾಕ್ಷಿಗಳ (ಫಲಾನುಭವಿಗಳಲ್ಲದವರ) ಹೆಸರು ಮತ್ತು ಸಹಿ ಇಲ್ಲದೆ ಉಯಿಲು ಅಸಿಂಧುವಾಗುತ್ತದೆ.'
        : 'Mandatory (Sec. 63 ISA): At least TWO independent witnesses (not beneficiaries) must attest the Will for legal validity.'
    );
  }

  const testator = blank(input.testatorName, isKn ? '[ಉಯಿಲು ಬರೆಯುವವರ ಹೆಸರು]' : '[Testator Name]');
  const addr = blank(input.testatorAddress, isKn ? '[ಪೂರ್ಣ ವಿಳಾಸ]' : '[Full Address]');
  const city = blank(input.city, isKn ? 'ಬೆಂಗಳೂರು' : 'Bengaluru');
  const date = blank(input.executionDate, 'YYYY-MM-DD');
  const executor = blank(input.executorName, isKn ? '[ಕಾರ್ಯನಿರ್ವಾಹಕರ ಹೆಸರು]' : '[Executor Name]');

  return {
    wizardId: 'simple-will',
    lang,
    fileStem: `simple-will-self-acquired-${lang}`,
    title: isKn ? 'ಕೊನೆಯ ಉಯಿಲು ಮತ್ತು ಮರಣಶಾಸನ (ಸ್ವಯಾರ್ಜಿತ ಆಸ್ತಿ)' : 'LAST WILL AND TESTAMENT (SELF-ACQUIRED PROPERTY)',
    subtitle: isKn
      ? 'ಭಾರತೀಯ ಉತ್ತರಾಧಿಕಾರ ಕಾಯ್ದೆ, 1925 — ಕಲಂ 59 & 63 (ಇಬ್ಬರು ಸಾಕ್ಷಿಗಳ ಸಹಿ ಕಡ್ಡಾಯ)'
      : 'Indian Succession Act, 1925 — Secs. 59 & 63 (Mandatory Two-Witness Attestation)',
    statutoryBasis: 'Indian Succession Act, 1925 — Secs. 59 & 63; Hindu Succession Act, 1956 — Sec. 30; Registration Act, 1908 — Sec. 18(e)',
    officialUrl: 'https://kaveri.karnataka.gov.in',
    lastVerifiedDate: PHASE4C_VERIFIED_DATE,
    sections: isKn
      ? [
          {
            heading: '1. ಉಯಿಲು ಬರೆಯುವವರ ಘೋಷಣೆ (Declaration)',
            paragraphs: [
              `ನಾನು ${testator}, ವಯಸ್ಸು ${input.testatorAge || 55} ವರ್ಷ, ವಾಸ: ${addr}, ಸಂಪೂರ್ಣ ಸ್ವಸ್ಥ ಮನಸ್ಸಿನಿಂದ, ಯಾವುದೇ ಬಲವಂತ ಅಥವಾ ಪ್ರಭಾವವಿಲ್ಲದೆ ಸ್ವ-ಇಚ್ಛೆಯಿಂದ ಈ ನನ್ನ ಕೊನೆಯ ಉಯಿಲನ್ನು ದಿನಾಂಕ ${date} ರಂದು ${city} ನಲ್ಲಿ ಬರೆಯುತ್ತಿದ್ದೇನೆ. ಇದಕ್ಕೂ ಮುನ್ನ ನಾನು ಬರೆದಿರಬಹುದಾದ ಯಾವುದೇ ಹಳೆಯ ಉಯಿಲುಗಳನ್ನು ಈ ಮೂಲಕ ರದ್ದುಪಡಿಸುತ್ತಿದ್ದೇನೆ.`
            ]
          },
          {
            heading: '2. ಸ್ವಯಾರ್ಜಿತ ಆಸ್ತಿಗಳ ಪಟ್ಟಿ (Self-Acquired Assets)',
            paragraphs: [
              `ಈ ಕೆಳಗಿನ ಸ್ಥಿರ ಮತ್ತು ಚರಾಸ್ತಿಗಳು ನನ್ನ ಸ್ವಂತ ದುಡಿಮೆಯಿಂದ ಗಳಿಸಿದ ಸ್ವಯಾರ್ಜಿತ ಆಸ್ತಿಗಳಾಗಿವೆ (ಅಥವಾ HSA Sec. 30 ಅಡಿ ನನಗೆ ವಿಲೇವಾರಿ ಅಧಿಕಾರವಿರುವ ಪಾಲು):\n${blank(input.selfAcquiredAssetsList, '[ಸರ್ವೆ/ಖಾತಾ ಸಂಖ್ಯೆ, ಬ್ಯಾಂಕ್ ಖಾತೆ, FD, ಷೇರುಗಳ ನಿಖರ ವಿವರ]')}`
            ]
          },
          {
            heading: '3. ಫಲಾನುಭವಿಗಳು ಮತ್ತು ಹಂಚಿಕೆ (Bequest)',
            paragraphs: [
              `ನನ್ನ ಮರಣದ ನಂತರ ನನ್ನ ಮೇಲ್ಕಂಡ ಆಸ್ತಿಗಳು ಈ ಕೆಳಗಿನಂತೆ ಸಂಪೂರ್ಣ ಮಾಲೀಕತ್ವದೊಂದಿಗೆ ಹಂಚಿಕೆಯಾಗಬೇಕು:\n${blank(input.beneficiariesAndShares, '[ಫಲಾನುಭವಿಗಳ ಹೆಸರು, ಸಂಬಂಧ ಮತ್ತು ನಿರ್ದಿಷ್ಟ ಪಾಲು]')}\n\nಉಯಿಲು ಕಾರ್ಯನಿರ್ವಾಹಕರು (Executor): ${executor}${input.executorAddress ? `, ವಿಳಾಸ: ${input.executorAddress}` : ''}.`
            ]
          },
          {
            heading: '4. ಸಹಿ ಮತ್ತು ಕಡ್ಡಾಯ ಇಬ್ಬರು ಸಾಕ್ಷಿಗಳ ದೃಢೀಕರಣ (Sec. 63)',
            paragraphs: [
              `ಈ ಉಯಿಲನ್ನು ನಾನು ಓದಿ ಅರ್ಥಮಾಡಿಕೊಂಡು ಕೆಳಕಂಡ ಇಬ್ಬರು ಸಾಕ್ಷಿಗಳ ಸಮ್ಮುಖದಲ್ಲಿ ಸಹಿ ಮಾಡಿದ್ದೇನೆ.\n\nಉಯಿಲು ಬರೆಯುವವರ ಸಹಿ (Testator): ___________________   ದಿನಾಂಕ: ${date}\n\nಸಾಕ್ಷಿಗಳ ದೃಢೀಕರಣ: ಶ್ರೀ/ಶ್ರೀಮತಿ ${testator} ಅವರು ನಮ್ಮ ಸಮ್ಮುಖದಲ್ಲಿ ಈ ಉಯಿಲಿಗೆ ಸಹಿ ಹಾಕಿದ್ದಾರೆ ಮತ್ತು ಅವರ ಸಮ್ಮುಖದಲ್ಲೇ ನಾವು ಸಾಕ್ಷಿ ಸಹಿ ಹಾಕುತ್ತಿದ್ದೇವೆ:\n1. ಸಾಕ್ಷಿ 1: ${blank(input.witness1Name, '[ಸಾಕ್ಷಿ 1 ಹೆಸರು & ವಿಳಾಸ]')} — ಸಹಿ: ___________________\n2. ಸಾಕ್ಷಿ 2: ${blank(input.witness2Name, '[ಸಾಕ್ಷಿ 2 ಹೆಸರು & ವಿಳಾಸ]')} — ಸಹಿ: ___________________`
            ]
          }
        ]
      : [
          {
            heading: '1. Declaration & Revocation of Prior Wills',
            paragraphs: [
              `I, ${testator}, aged ${input.testatorAge || 55} years, residing at ${addr}, being of sound mind and free will without coercion or undue influence, hereby execute this my Last Will and Testament on ${date} at ${city}, revoking all prior Wills and Codicils made by me.`
            ]
          },
          {
            heading: '2. Schedule of Self-Acquired Assets',
            paragraphs: [
              `The following immovable and movable assets are my self-acquired properties (or share lawfully disposable under Sec. 30 HSA):\n${blank(input.selfAcquiredAssetsList, '[Exact property description, Khata/Survey No., bank accounts, investments]')}`
            ]
          },
          {
            heading: '3. Bequest to Beneficiaries & Executor',
            paragraphs: [
              `Upon my demise, my above-described estate shall devolve absolutely as follows:\n${blank(input.beneficiariesAndShares, '[Beneficiary names, relationship, and exact property/percentage shares]')}\n\nExecutor Appointed: ${executor}${input.executorAddress ? `, Address: ${input.executorAddress}` : ''}.`
            ]
          },
          {
            heading: '4. Execution & Mandatory Two-Witness Attestation (Sec. 63)',
            paragraphs: [
              `IN WITNESS WHEREOF, I have signed every page of this Will in the presence of the two attesting witnesses named below.\n\nTestator Signature: ___________________   Date: ${date}\n\nAttestation Clause: Signed by the Testator ${testator} in our presence, and we at their request and in their presence subscribe our names as independent witnesses:\n1. Witness 1: ${blank(input.witness1Name, '[Witness 1 Name & Address]')} — Signature: ___________________\n2. Witness 2: ${blank(input.witness2Name, '[Witness 2 Name & Address]')} — Signature: ___________________`
            ]
          }
        ],
    checklist: isKn
      ? [
          'ಸಾಕ್ಷಿಗಳಾಗಿ ಸಹಿ ಮಾಡುವ ಇಬ್ಬರೂ ಫಲಾನುಭವಿಗಳು ಅಥವಾ ಅವರ ಸಂಗಾತಿಯಾಗಿರಬಾರದು (ಸ್ವತಂತ್ರ ವ್ಯಕ್ತಿಗಳಾಗಿರಬೇಕು).',
          'ಉಯಿಲಿಗೆ ಸ್ಟ್ಯಾಂಪ್ ಪೇಪರ್ ಕಡ್ಡಾಯವಲ್ಲ (ಸಾದಾ ಬಿಳಿ ಹಾಳೆಯಲ್ಲಿ ಮುದ್ರಿಸಿ ಪ್ರತಿ ಪುಟಕ್ಕೂ ಸಹಿ ಮಾಡಬಹುದು).',
          'ಉಪನೋಂದಣಾಧಿಕಾರಿ ಕಚೇರಿಯಲ್ಲಿ ನೋಂದಣಿ ಕಡ್ಡಾಯವಲ್ಲ (Sec. 18(e)), ಆದರೆ ಭವಿಷ್ಯದ ವಿವಾದ ತಪ್ಪಿಸಲು ನೋಂದಣಿ ಮತ್ತು ಹಿರಿಯರಿಗೆ ವೈದ್ಯಕೀಯ ಮಾನಸಿಕ ಸ್ವಸ್ಥತಾ ಪ್ರಮಾಣಪತ್ರ ಲಗತ್ತಿಸುವುದು ಸುರಕ್ಷಿತ.',
          'ಮುಸ್ಲಿಂ ವೈಯಕ್ತಿಕ ಕಾನೂನಿನಲ್ಲಿ ವಸಿಯತ್ 1/3 ನಿವ್ವಳ ಆಸ್ತಿಗೆ ಸೀಮಿತವಾಗಿರುತ್ತದೆ; ಸಂಕೀರ್ಣ ಪಿತ್ರಾರ್ಜಿತ ಆಸ್ತಿಗೆ ವಕೀಲರ ಸಲಹೆ ಪಡೆಯಿರಿ.'
        ]
      : [
          'Both attesting witnesses must be independent adults—never use a beneficiary or beneficiary’s spouse as witness.',
          'No stamp paper is required; print on plain A4 paper and sign every page.',
          'Registration is optional (Sec. 18(e) Registration Act), but registering at the Sub-Registrar office + attaching a doctor’s soundness-of-mind certificate for elderly testators strongly reduces future challenges.',
          'Note: Under Muslim personal law, Wasiyat is generally capped at 1/3rd of net estate without heirs’ consent; consult an advocate for complex ancestral estates.'
        ],
    linterWarnings: warnings,
    disclaimer: isKn ? BRAND.disclaimerKn : BRAND.disclaimerEn
  };
}

// ============================================================================
// WIZARD 9: SPECIAL POWER OF ATTORNEY (NON-SALE / ADMINISTRATIVE SPA)
// ============================================================================
export function buildSpecialPoaDoc(input: SpecialPoaInput, lang: Lang): GeneratedDocument {
  const isKn = lang === 'kn';
  const warnings: string[] = [];

  if (!input.principalName.trim()) warnings.push(isKn ? 'ಅಧಿಕಾರ ನೀಡುವವರ (Principal) ಹೆಸರು ನಮೂದಿಸಿ.' : 'Enter Principal (Executant) full name.');
  if (!input.attorneyName.trim()) warnings.push(isKn ? 'ಪ್ರತಿನಿಧಿಯ (Attorney) ಹೆಸರು ನಮೂದಿಸಿ.' : 'Enter Attorney (Agent) full name.');
  if (input.specificPurpose.trim().length < 15) {
    warnings.push(isKn ? 'ಯಾವ ನಿರ್ದಿಷ್ಟ ಕೆಲಸಕ್ಕೆ ಅಧಿಕಾರ ನೀಡಲಾಗುತ್ತಿದೆ ಎಂದು ಸ್ಪಷ್ಟವಾಗಿ ಬರೆಯಿರಿ.' : 'Clearly specify the exact single/limited administrative act authorised.');
  }
  const purposeLower = input.specificPurpose.toLowerCase();
  if (/\b(sell|sale|gift|convey|transfer ownership)\b/.test(purposeLower) || input.specificPurpose.includes('ಮಾರಾಟ') || input.specificPurpose.includes('ಕ್ರಯ')) {
    warnings.push(
      isKn
        ? 'ಮುಖ್ಯ ಕಾನೂನು ಎಚ್ಚರಿಕೆ (Karnataka Registration Amendment Act, 2025 — Sec. 17(1)(f) & Art. 41(eb)): ಸ್ಥಿರಾಸ್ತಿ ಮಾರಾಟ/ವರ್ಗಾವಣೆಗೆ ಈ ಸರಳ SPA ಬಳಸುವಂತಿಲ್ಲ — ಅದಕ್ಕೆ ಉಪನೋಂದಣಾಧಿಕಾರಿ ಕಚೇರಿಯಲ್ಲಿ ಕಡ್ಡಾಯ ನೋಂದಣಿ ಮತ್ತು ವಕೀಲರ ಕರಡು ಅಗತ್ಯ!'
        : 'CRITICAL LEGAL WARNING (Registration Karnataka Amendment Act, 2025 — Sec. 17(1)(f)): Any POA authorising sale/gift/transfer of immovable property requires COMPULSORY registration before the Sub-Registrar and attracts Art. 41(e)/(eb) stamp duty if given outside close family. Do not use this non-transfer SPA for property sale.'
    );
  }

  const principal = blank(input.principalName, isKn ? '[ಅಧಿಕಾರ ನೀಡುವವರ ಹೆಸರು]' : '[Principal Name]');
  const attorney = blank(input.attorneyName, isKn ? '[ಪ್ರತಿನಿಧಿಯ ಹೆಸರು]' : '[Attorney Name]');
  const relation = blank(input.attorneyRelation, isKn ? '[ಸಂಬಂಧ]' : '[Relationship]');
  const city = blank(input.city, isKn ? 'ಬೆಂಗಳೂರು' : 'Bengaluru');
  const date = blank(input.executionDate, 'YYYY-MM-DD');

  return {
    wizardId: 'special-poa',
    lang,
    fileStem: `special-power-of-attorney-${lang}`,
    title: isKn ? 'ವಿಶೇಷ ಅಧಿಕಾರ ಪತ್ರ (Special Power of Attorney — ಆಸ್ತಿ ಮಾರಾಟ ರಹಿತ)' : 'SPECIAL POWER OF ATTORNEY (NON-TRANSFER / ADMINISTRATIVE)',
    subtitle: isKn
      ? 'ಕರ್ನಾಟಕ ಮುದ್ರಾಂಕ ಕಾಯ್ದೆ Art. 41(b) (₹500 ಶುಲ್ಕ) & Powers of Attorney Act, 1882'
      : 'Karnataka Stamp Act Art. 41(b) (₹500 Duty w.e.f. Feb 2024) & Powers of Attorney Act, 1882',
    statutoryBasis:
      'Powers of Attorney Act, 1882; Karnataka Stamp Act, 1957 — Art. 41(b) (2023 Amendment); Registration (Karnataka Amendment) Act, 2025 — Sec. 17(1)(f)',
    officialUrl: 'https://kaveri.karnataka.gov.in',
    lastVerifiedDate: PHASE4C_VERIFIED_DATE,
    sections: isKn
      ? [
          {
            heading: '1. ಅಧಿಕಾರ ನೀಡುವವರು ಮತ್ತು ಪ್ರತಿನಿಧಿ ವಿವರ',
            paragraphs: [
              `ನಾನು ${principal}, ವಯಸ್ಸು ${input.principalAge || 40} ವರ್ಷ, ವಾಸ: ${blank(input.principalAddress, '[ವಿಳಾಸ]')} (ಇನ್ನು ಮುಂದೆ "Principal"), ವೈಯಕ್ತಿಕವಾಗಿ ಹಾಜರಾಗಲು ಸಾಧ್ಯವಾಗದ ಕಾರಣ, ನನ್ನ ${relation} ಆದ ${attorney}, ವಾಸ: ${blank(input.attorneyAddress, '[ಪ್ರತಿನಿಧಿಯ ವಿಳಾಸ]')} ಅವರನ್ನು ನನ್ನ ಕಾನೂನುಬದ್ಧ ವಿಶೇಷ ಪ್ರತಿನಿಧಿಯಾಗಿ (Special Attorney) ದಿನಾಂಕ ${date} ರಂದು ${city} ನಲ್ಲಿ ನೇಮಿಸುತ್ತಿದ್ದೇನೆ.`
            ]
          },
          {
            heading: '2. ನೀಡಿದ ನಿರ್ದಿಷ್ಟ ಅಧಿಕಾರದ ವ್ಯಾಪ್ತಿ',
            paragraphs: [
              `ಸಂಬಂಧಿತ ಕಚೇರಿ / ಬ್ಯಾಂಕ್ / ಪ್ರಾಧಿಕಾರ: ${blank(input.authorityOrBankName, '[ಬ್ಯಾಂಕ್ / ಬಿಬಿಎಂಪಿ / ಕಚೇರಿ ಹೆಸರು]')}.\nನಿರ್ದಿಷ್ಟ ಕಾರ್ಯ: ${blank(input.specificPurpose, '[ಉದಾ: ಬ್ಯಾಂಕ್ ದಾಖಲೆ ಪಡೆಯುವುದು, ಖಾತಾ ಅರ್ಜಿ ಸಲ್ಲಿಸುವುದು, ಬಾಡಿಗೆ ಸಂಗ್ರಹಣೆ]')}.`
            ]
          },
          {
            heading: '3. ಕಟ್ಟುನಿಟ್ಟಿನ ಮಿತಿಗಳು (ಆಸ್ತಿ ಮಾರಾಟ / ಸಾಲ ನಿಷಿದ್ಧ)',
            paragraphs: [
              `• ಈ ವಿಶೇಷ ಅಧಿಕಾರ ಪತ್ರವು ಯಾವುದೇ ಸ್ಥಿರಾಸ್ತಿಯನ್ನು ಮಾರಾಟ ಮಾಡಲು, ದಾನ ನೀಡಲು, ಅಡಮಾನವಿಡಲು ಅಥವಾ ಮಾಲೀಕತ್ವ ವರ್ಗಾಯಿಸಲು (Suraj Lamp 2011 & ಕರ್ನಾಟಕ ನೋಂದಣಿ ತಿದ್ದುಪಡಿ ಕಾಯ್ದೆ 2025) ಯಾವುದೇ ಅಧಿಕಾರ ನೀಡುವುದಿಲ್ಲ.\n• ಈ ಅಧಿಕಾರ ಪತ್ರವು ಯಾವುದೇ ಪ್ರತಿಫಲವಿಲ್ಲದೆ ನೀಡಲ್ಪಟ್ಟಿದ್ದು, ದಿನಾಂಕ ${blank(input.validUntilDate, '[ಕೆಲಸ ಪೂರ್ಣಗೊಳ್ಳುವವರೆಗೆ / ರದ್ದುಪಡಿಸುವವರೆಗೆ]')} ವರೆಗೆ ಮಾತ್ರ ಮಾನ್ಯವಾಗಿರುತ್ತದೆ ಹಾಗೂ ನನ್ನ ಲಿಖಿತ ರದ್ದತಿ ಅಥವಾ ಮರಣದೊಂದಿಗೆ ತಕ್ಷಣ ಕೊನೆಗೊಳ್ಳುತ್ತದೆ.`
            ]
          },
          {
            heading: '4. ಸಹಿ ಮತ್ತು ದೃಢೀಕರಣ',
            paragraphs: [
              `ಅಧಿಕಾರ ನೀಡುವವರ ಸಹಿ (Principal): ___________________   ದಿನಾಂಕ: ${date}\nಪ್ರತಿನಿಧಿಯ ಮಾದರಿ ಸಹಿ (Attorney): ___________________\nಸಾಕ್ಷಿ 1: _______________________   ಸಾಕ್ಷಿ 2: _______________________`
            ]
          }
        ]
      : [
          {
            heading: '1. Appointment of Special Attorney',
            paragraphs: [
              `KNOW ALL MEN BY THESE PRESENTS that I, ${principal}, aged ${input.principalAge || 40} years, residing at ${blank(input.principalAddress, '[Principal Address]')} (the "Principal"), hereby appoint my ${relation}, ${attorney}, residing at ${blank(input.attorneyAddress, '[Attorney Address]')} as my true and lawful Special Attorney on ${date} at ${city}.`
            ]
          },
          {
            heading: '2. Strictly Defined Administrative Scope',
            paragraphs: [
              `Relevant Bank / Authority / Office: ${blank(input.authorityOrBankName, '[Bank / Municipal / Govt Office]')}.\nSpecific Authorised Act: ${blank(input.specificPurpose, '[e.g., Collecting original loan closure documents, submitting Khata application, collecting rent]')}.`
            ]
          },
          {
            heading: '3. Strict Exclusion of Property Transfer & Revocability',
            paragraphs: [
              `• This SPA expressly EXCLUDES any authority to sell, gift, mortgage, exchange, or alienate any immovable property (per Suraj Lamp 2011 & Registration (Karnataka Amendment) Act, 2025 Sec. 17(1)(f)).\n• Executed without consideration, this SPA remains valid until ${blank(input.validUntilDate, '[completion of the specific act or written revocation]')} and automatically terminates upon written revocation or death of the Principal.`
            ]
          },
          {
            heading: '4. Execution & Attestation',
            paragraphs: [
              `Principal Signature: ___________________   Date: ${date}\nSpecimen Signature of Attorney: ___________________\nWitness 1: __________________________   Witness 2: __________________________`
            ]
          }
        ],
    checklist: isKn
      ? [
          'ಕರ್ನಾಟಕ ಮುದ್ರಾಂಕ ತಿದ್ದುಪಡಿ (ಫೆ. 3, 2024 ರಿಂದ) Art. 41(b) ಪ್ರಕಾರ ₹500 ಇ-ಸ್ಟ್ಯಾಂಪ್ ಪೇಪರ್ ಮೇಲೆ ಮುದ್ರಿಸಿ ನೋಟರಿ ದೃಢೀಕರಣ ಮಾಡಿಸಿ.',
          'ಸ್ಥಿರಾಸ್ತಿ ಮಾರಾಟ/ದಾನ/ವರ್ಗಾವಣೆಗೆ POA ಬೇಕಿದ್ದರೆ ಕರ್ನಾಟಕ ನೋಂದಣಿ ತಿದ್ದುಪಡಿ ಕಾಯ್ದೆ 2025 (Sec. 17(1)(f)) ಪ್ರಕಾರ ಉಪನೋಂದಣಾಧಿಕಾರಿ ಕಚೇರಿಯಲ್ಲಿ ಕಡ್ಡಾಯ ನೋಂದಣಿ ಮಾಡಿಸಬೇಕು.',
          'ವಿದೇಶದಿಂದ (NRI) ಸಹಿ ಮಾಡಿದರೆ ಭಾರತೀಯ ರಾಯಭಾರ ಕಚೇರಿ/ನೋಟರಿ ದೃಢೀಕರಣ ಪಡೆದು, ಭಾರತಕ್ಕೆ ಬಂದ 90 ದಿನಗಳಲ್ಲಿ ಜಿಲ್ಲಾ ನೋಂದಣಾಧಿಕಾರಿಯಿಂದ Adjudication ಮಾಡಿಸಬೇಕು.',
          'ಕೆಲಸ ಮುಗಿದ ತಕ್ಷಣ ಲಿಖಿತವಾಗಿ ರದ್ದುಪಡಿಸಿ ಸಂಬಂಧಿತ ಬ್ಯಾಂಕ್/ಕಚೇರಿಗೆ ತಿಳಿಸಿ.'
        ]
      : [
          'Print on ₹500 Karnataka e-Stamp paper under Art. 41(b) (revised w.e.f. 3 Feb 2024) and have it notarised.',
          'Under the Registration (Karnataka Amendment) Act, 2025 (Sec. 17(1)(f)), any POA authorising transfer of immovable property MUST be registered at the Sub-Registrar office with proof that the Principal is alive.',
          'If executed abroad (NRI), get it attested by the Indian Embassy/Consulate or Notary and adjudicated by the District Registrar in Karnataka within 90 days of receipt in India.',
          'Revoke in writing immediately once the specific task is completed and notify the concerned authority/bank.'
        ],
    linterWarnings: warnings,
    disclaimer: isKn ? BRAND.disclaimerKn : BRAND.disclaimerEn
  };
}