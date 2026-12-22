import { BRAND, type Lang } from '../i18n/config';
import type { GeneratedDocument, MoneyRecoveryInput, PauthiKhataInput, WizardId } from './types';

export const WEEK2_WIZARDS: ReadonlyArray<{ id: WizardId; kn: string; en: string }> = [
  {
    id: 'money-recovery',
    kn: '10. ಹಣ ವಸೂಲಾತಿ ಲೀಗಲ್ ನೋಟಿಸ್',
    en: '10. Money Recovery Legal Notice'
  },
  {
    id: 'pauthi-khata',
    kn: '11. ಕರ್ನಾಟಕ ಪೌತಿ ಖಾತಾ ಅರ್ಜಿ',
    en: '11. Karnataka Pauthi Khata Application'
  }
];

function fmtInr(amount: number): string {
  const safe = Number.isFinite(amount) && amount > 0 ? Math.round(amount) : 0;
  return `₹${safe.toLocaleString('en-IN')}`;
}

export function buildMoneyRecoveryNoticeDoc(
  input: MoneyRecoveryInput,
  lang: Lang
): GeneratedDocument {
  const isKn = lang === 'kn';
  const warnings: string[] = [];

  if (!input.senderName.trim()) {
    warnings.push(isKn ? 'ನಿಮ್ಮ (ಸಾಲ ನೀಡಿದವರ) ಪೂರ್ಣ ಹೆಸರು ನಮೂದಿಸಿ.' : 'Enter sender (creditor) full name.');
  }
  if (!input.debtorName.trim()) {
    warnings.push(isKn ? 'ಹಣ ಬಾಕಿ ಉಳಿಸಿಕೊಂಡವರ (Debtor) ಹೆಸರು ನಮೂದಿಸಿ.' : 'Enter debtor full name.');
  }
  if (!input.principalInr || input.principalInr <= 0) {
    warnings.push(isKn ? 'ಬಾಕಿ ಇರುವ ಅಸಲು ಮೊತ್ತ (₹) ನಮೂದಿಸಿ.' : 'Enter valid principal amount due (₹).');
  }
  if (!input.transactionProof.trim()) {
    warnings.push(
      isKn
        ? 'UPI/ಬ್ಯಾಂಕ್ ವಹಿವಾಟು ಸಂಖ್ಯೆ, ಪ್ರಾಮಿಸರಿ ನೋಟ್ ಅಥವಾ ಇನ್‌ವಾಯ್ಸ್ ಸಾಕ್ಷ್ಯ ನಮೂದಿಸಿ.'
        : 'Mention transaction proof (UPI UTR, bank transfer, promissory note, or invoice).'
    );
  }
  if (input.transactionDate) {
    const txTime = Date.parse(input.transactionDate);
    if (!Number.isNaN(txTime)) {
      const yearsElapsed = (Date.now() - txTime) / (1000 * 60 * 60 * 24 * 365.25);
      if (yearsElapsed > 3) {
        warnings.push(
          isKn
            ? 'ಕಾಲಮಿತಿ ಎಚ್ಚರಿಕೆ: ವಹಿವಾಟು ನಡೆದು 3 ವರ್ಷ ಮೀರಿದೆ (Limitation Act Art. 19/21). 3 ವರ್ಷದೊಳಗಿನ ಲಿಖಿತ ಒಪ್ಪಿಗೆ (Sec. 18) ಇದೆಯೇ ಎಂದು ವಕೀಲರೊಂದಿಗೆ ಪರಿಶೀಲಿಸಿ.'
            : 'Limitation Alert: Over 3 years have elapsed (Limitation Act Art. 19/21). Verify written acknowledgment (Sec. 18) with an advocate.'
        );
      }
    }
  }

  const dueDays = Math.max(7, Math.min(30, input.dueDays || 15));
  const amountStr = fmtInr(input.principalInr);
  const interestClauseKn =
    input.interestPercent > 0
      ? `ಹಾಗೂ ವಾರ್ಷಿಕ ${input.interestPercent}% ಬಡ್ಡಿಯೊಂದಿಗೆ`
      : 'ಯಾವುದೇ ಹೆಚ್ಚುವರಿ ಬಡ್ಡಿ ಇಲ್ಲದೆ ಅಸಲು ಮೊತ್ತವನ್ನು';
  const interestClauseEn =
    input.interestPercent > 0
      ? `together with agreed/reasonable interest at ${input.interestPercent}% per annum`
      : 'the principal amount without additional interest';

  return {
    wizardId: 'money-recovery',
    lang,
    fileStem: 'money-recovery-legal-notice',
    title: isKn ? 'ಹಣ ವಸೂಲಾತಿ ಕಾನೂನು ನೋಟಿಸ್ (DEMAND NOTICE)' : 'LEGAL DEMAND NOTICE FOR RECOVERY OF MONEY',
    subtitle: isKn
      ? 'ಭಾರತೀಯ ಒಪ್ಪಂದ ಕಾಯ್ದೆ, 1872 (Sec. 73) & CPC Order XXXVII ಪೂರ್ವ-ದಾವೆ ನೋಟಿಸ್'
      : 'Pre-Litigation Demand Notice — Indian Contract Act, 1872 (Sec. 73) & CPC Order XXXVII',
    statutoryBasis: 'Indian Contract Act, 1872 — Sec. 73; CPC, 1908 — Order XXXVII; Limitation Act, 1963 — Arts. 19 & 21',
    officialUrl: 'https://ecourts.gov.in/',
    lastVerifiedDate: '2026-12-19',
    disclaimer: isKn ? BRAND.disclaimerKn : BRAND.disclaimerEn,
    linterWarnings: warnings,
    sections: isKn
      ? [
          {
            heading: '1. ಕಳುಹಿಸುವವರು ಮತ್ತು ಸ್ವೀಕರಿಸುವವರ ವಿವರ',
            paragraphs: [
              `ದಿನಾಂಕ: ${new Date().toISOString().slice(0, 10)} | ಸ್ಥಳ: ${input.city || 'ಬೆಂಗಳೂರು'}\nಮೂಲಕ: ನೋಂದಾಯಿತ ಅಂಚೆ (RPAD) / ಸ್ಪೀಡ್ ಪೋಸ್ಟ್`,
              `ಕಳುಹಿಸುವವರು:\n${input.senderName || '[ನಿಮ್ಮ ಹೆಸರು]'}\n${input.senderAddress || '[ನಿಮ್ಮ ವಿಳಾಸ]'}\nಮೊಬೈಲ್: ${input.senderPhone || '[ಮೊಬೈಲ್ ಸಂಖ್ಯೆ]'}`,
              `ಗೆ (ಸ್ವೀಕರಿಸುವವರು):\n${input.debtorName || '[ಬಾಕಿದಾರರ ಹೆಸರು]'}\n${input.debtorAddress || '[ಬಾಕಿದಾರರ ಪೂರ್ಣ ವಿಳಾಸ]'}`
            ]
          },
          {
            heading: '2. ವಿಷಯ ಮತ್ತು ಬಾಕಿ ಹಣದ ವಿವರ',
            paragraphs: [
              `ವಿಷಯ: ಬಾಕಿ ಇರುವ ${amountStr} ಹಣವನ್ನು ${dueDays} ದಿನಗಳೊಳಗೆ ಮರುಪಾವತಿಸಲು ಕಾನೂನುಬದ್ಧ ಬೇಡಿಕೆ ನೋಟಿಸ್.`,
              `1. ದಿನಾಂಕ ${input.transactionDate || '[ವಹಿವಾಟು ದಿನಾಂಕ]'} ರಂದು ನೀವು ನನ್ನಿಂದ ${amountStr} ಮೊತ್ತವನ್ನು ಪಡೆದುಕೊಂಡಿದ್ದು, ಈ ಕುರಿತು ದಾಖಲೆ/ಸಾಕ್ಷ್ಯ: ${input.transactionProof || '[UPI UTR / ಬ್ಯಾಂಕ್ ವರ್ಗಾವಣೆ / ರಸೀದಿ ವಿವರ]'}.`,
              `2. ಹಲವು ಬಾರಿ ಮೌಖಿಕವಾಗಿ ಹಾಗೂ ಸಂದೇಶಗಳ ಮೂಲಕ ಕೇಳಿಕೊಂಡರೂ ನೀವು ಇಂದಿನವರೆಗೆ ಸದರಿ ${amountStr} ಮೊತ್ತವನ್ನು ಮರುಪಾವತಿಸದೆ ಬಾಕಿ ಉಳಿಸಿಕೊಂಡಿದ್ದೀರಿ.`
            ]
          },
          {
            heading: '3. ಅಂತಿಮ ಗಡುವು ಮತ್ತು ಕಾನೂನು ಕ್ರಮದ ಸೂಚನೆ',
            paragraphs: [
              `3. ಈ ನೋಟಿಸ್ ತಲುಪಿದ ${dueDays} ದಿನಗಳೊಳಗೆ ಬಾಕಿ ಇರುವ ${amountStr} ಮೊತ್ತವನ್ನು ${interestClauseKn} ನನ್ನ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಅಥವಾ ಡಿಡಿ/ಚೆಕ್ ಮೂಲಕ ಪಾವತಿಸತಕ್ಕದ್ದು.`,
              `4. ನಿಗದಿತ ${dueDays} ದಿನಗಳಲ್ಲಿ ಪಾವತಿಸಲು ವಿಫಲರಾದಲ್ಲಿ, ಸಿವಿಲ್ ಪ್ರಕ್ರಿಯಾ ಸಂಹಿತೆ (CPC, 1908) ಅಡಿ ಹಣ ವಸೂಲಾತಿ ಸಿವಿಲ್ ದಾವೆ / Order XXXVII ಸಾರಾಂಶ ದಾವೆ ಹೂಡಲಾಗುವುದು ಹಾಗೂ ಅದರ ಸಂಪೂರ್ಣ ನ್ಯಾಯಾಲಯದ ವೆಚ್ಚ ಮತ್ತು ಬಡ್ಡಿಗೆ ನೀವೇ ಜವಾಬ್ದಾರರಾಗಿರುತ್ತೀರಿ.`,
              `\nನಿಮ್ಮ ವಿಶ್ವಾಸಿ,\n\nಸಹಿ: ___________________________\nಹೆಸರು: ${input.senderName || '[ನಿಮ್ಮ ಹೆಸರು]'}\nದಿನಾಂಕ: ${new Date().toISOString().slice(0, 10)}`
            ]
          }
        ]
      : [
          {
            heading: '1. Parties & Mode of Dispatch',
            paragraphs: [
              `Date: ${new Date().toISOString().slice(0, 10)} | Place: ${input.city || 'Bengaluru'}\nMode: Registered Post with Acknowledgement Due (RPAD) / Speed Post`,
              `FROM:\n${input.senderName || '[Creditor Name]'}\n${input.senderAddress || '[Creditor Address]'}\nPhone: ${input.senderPhone || '[Phone]'}`,
              `TO:\n${input.debtorName || '[Debtor Name]'}\n${input.debtorAddress || '[Debtor Full Address]'}`
            ]
          },
          {
            heading: '2. Subject & Statement of Debt',
            paragraphs: [
              `Subject: Legal Demand Notice for recovery of outstanding sum of ${amountStr} within ${dueDays} days.`,
              `1. On ${input.transactionDate || '[Transaction Date]'}, you received/owed a legally enforceable sum of ${amountStr}, evidenced by: ${input.transactionProof || '[UPI UTR / Bank Transfer / Promissory Note / Invoice]'}.`,
              `2. Despite repeated reminders, you have failed and neglected to repay the outstanding sum of ${amountStr}.`
            ]
          },
          {
            heading: '3. Final Demand & Notice of Civil Action',
            paragraphs: [
              `3. You are hereby called upon to pay the outstanding sum of ${amountStr} ${interestClauseEn} within ${dueDays} days from receipt of this notice.`,
              `4. Failing compliance within ${dueDays} days, I shall be constrained to initiate appropriate civil recovery proceedings (including Summary Suit under Order XXXVII CPC, 1908, where applicable) entirely at your risk as to costs and consequences.`,
              `\nYours sincerely,\n\nSignature: ___________________________\nName: ${input.senderName || '[Creditor Name]'}\nDate: ${new Date().toISOString().slice(0, 10)}`
            ]
          }
        ],
    checklist: isKn
      ? [
          'ನೋಟಿಸ್‌ನ ಎರಡು ಪ್ರತಿಗಳಿಗೆ ಸಹಿ ಮಾಡಿ — ಒಂದನ್ನು RPAD / Speed Post ಮೂಲಕ ಕಳುಹಿಸಿ, ಅಂಚೆ ರಸೀದಿ ಮತ್ತು ಟ್ರ್ಯಾಕಿಂಗ್ ಪ್ರಿಂಟ್ ಸುರಕ್ಷಿತವಾಗಿ ಇಟ್ಟುಕೊಳ್ಳಿ.',
          'ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್, UPI UTR ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಅಥವಾ ಪ್ರಾಮಿಸರಿ ನೋಟ್ ಪ್ರತಿಯನ್ನು ಲಗತ್ತಿಸಿ.',
          '3 ವರ್ಷಗಳ ಕಾಲಮಿತಿ (Limitation Act Art. 19/21) ಮೀರುವ ಮುನ್ನವೇ ಸಿವಿಲ್ ದಾವೆ ಹೂಡಲು ಅರ್ಹ ವಕೀಲರನ್ನು ಸಂಪರ್ಕಿಸಿ.'
        ]
      : [
          'Sign two copies; dispatch one via RPAD / Speed Post and preserve the postal receipt & India Post delivery tracking printout.',
          'Keep copies of bank statement, UPI UTR, written loan agreement, or invoice ready as annexures.',
          'Consult an advocate before the 3-year limitation period (Limitation Act Art. 19/21) expires.'
        ]
  };
}

const AUTHORITY_META: Record<
  PauthiKhataInput['authorityType'],
  { titleKn: string; titleEn: string; actKn: string; actEn: string; url: string }
> = {
  BHOOMI_RTC: {
    titleKn: 'ತಹಶೀಲ್ದಾರ್ / ನಾಡಕಚೇರಿ (ಭೂಮಿ ಪಹಣಿ — ಪೌತಿ ಖಾತಾ)',
    titleEn: 'Tahsildar / Nadakacheri (Bhoomi RTC — Pauthi Khata)',
    actKn: 'ಕರ್ನಾಟಕ ಭೂ ಕಂದಾಯ ಕಾಯ್ದೆ, 1964 — ಕಲಂ 128 & 129',
    actEn: 'Karnataka Land Revenue Act, 1964 — Secs. 128 & 129',
    url: 'https://landrecords.karnataka.gov.in/'
  },
  BBMP_EAASTHI: {
    titleKn: 'ಸಹಾಯಕ ಕಂದಾಯ ಅಧಿಕಾರಿ (ARO), ಬಿಬಿಎಂಪಿ / GBA ಇ-ಆಸ್ತಿ',
    titleEn: 'Assistant Revenue Officer (ARO), BBMP / GBA e-Aasthi',
    actKn: 'BBMP Act, 2020 — ಖಾತಾ ವರ್ಗಾವಣೆ (ಉತ್ತರಾಧಿಕಾರ / ಪೌತಿ)',
    actEn: 'BBMP Act, 2020 — Khata Transfer by Inheritance / Succession',
    url: 'https://bbmpeaasthi.karnataka.gov.in/'
  },
  ULB_EAASTHI: {
    titleKn: 'ಆಯುಕ್ತರು / ಮುಖ್ಯಾಧಿಕಾರಿಗಳು, ನಗರಸಭೆ / ಪುರಸಭೆ (ULB ಇ-ಆಸ್ತಿ)',
    titleEn: 'Commissioner / Chief Officer, Municipal Council (ULB e-Aasthi)',
    actKn: 'ಕರ್ನಾಟಕ ಪೌರಸಭೆಗಳ ಕಾಯ್ದೆ, 1964 — Form 2/3 ಖಾತಾ ವರ್ಗಾವಣೆ',
    actEn: 'Karnataka Municipalities Act, 1964 — Form 2/3 Khata Mutation',
    url: 'https://eaasthi.karnataka.gov.in/'
  },
  GP_ESWATHU: {
    titleKn: 'ಪಂಚಾಯತ್ ಅಭಿವೃದ್ಧಿ ಅಧಿಕಾರಿ (PDO), ಗ್ರಾಮ ಪಂಚಾಯತಿ (ಇ-ಸ್ವತ್ತು)',
    titleEn: 'Panchayat Development Officer (PDO), Gram Panchayat (e-Swathu)',
    actKn: 'ಕರ್ನಾಟಕ ಗ್ರಾಮ ಸ್ವರಾಜ್ & ಪಂಚಾಯತ್ ರಾಜ್ ಕಾಯ್ದೆ — ಇ-ಸ್ವತ್ತು Form 9 & 11B',
    actEn: 'Karnataka Gram Swaraj & Panchayat Raj Act — e-Swathu Form 9 & 11B',
    url: 'https://eswathu.karnataka.gov.in/'
  }
};

export function buildPauthiKhataDoc(
  input: PauthiKhataInput,
  lang: Lang
): GeneratedDocument {
  const isKn = lang === 'kn';
  const auth = AUTHORITY_META[input.authorityType];
  const warnings: string[] = [];

  if (!input.applicantName.trim()) {
    warnings.push(isKn ? 'ಅರ್ಜಿದಾರರ (ವಾರಸುದಾರರ) ಹೆಸರು ನಮೂದಿಸಿ.' : 'Enter applicant (legal heir) name.');
  }
  if (!input.deceasedOwnerName.trim()) {
    warnings.push(isKn ? 'ಮೃತ ಖಾತೆದಾರರ ಪೂರ್ಣ ಹೆಸರು ನಮೂದಿಸಿ.' : 'Enter deceased khata-holder name.');
  }
  if (!input.deathCertNumber.trim()) {
    warnings.push(
      isKn
        ? 'ಮರಣ ಪ್ರಮಾಣಪತ್ರ ಸಂಖ್ಯೆ (Death Certificate No.) ನಮೂದಿಸಿ.'
        : 'Enter official Death Certificate number.'
    );
  }
  if (!input.propertyIdDetails.trim()) {
    warnings.push(
      isKn
        ? 'ಸರ್ವೇ ನಂಬರ್ / PID / EPID / ಇ-ಸ್ವತ್ತು ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.'
        : 'Enter Survey No. / PID / EPID / e-Swathu property number.'
    );
  }
  if (!input.hasFamilyTree) {
    warnings.push(
      isKn
        ? 'ವಂಶವೃಕ್ಷ (Family Tree) ಪ್ರಮಾಣಪತ್ರವನ್ನು ನಾಡಕಚೇರಿ / ಅಟಲ್‌ಜಿ ಜನಸ್ನೇಹಿ ಕೇಂದ್ರದಿಂದ ಪಡೆದು ಲಗತ್ತಿಸುವುದು ಕಡ್ಡಾಯ.'
        : 'Obtain and attach a verified Family Tree (Vamshavruksha) certificate from Nadakacheri / Atalji Janasnehi Kendra.'
    );
  }

  return {
    wizardId: 'pauthi-khata',
    lang,
    fileStem: `karnataka-pauthi-khata-${input.authorityType.toLowerCase()}`,
    title: isKn ? 'ಪೌತಿ ಖಾತಾ / ಉತ್ತರಾಧಿಕಾರ ಖಾತಾ ವರ್ಗಾವಣೆ ಅರ್ಜಿ' : 'APPLICATION FOR PAUTHI KHATA / SUCCESSION KHATA TRANSFER',
    subtitle: isKn ? auth.titleKn : auth.titleEn,
    statutoryBasis: isKn ? auth.actKn : auth.actEn,
    officialUrl: auth.url,
    lastVerifiedDate: '2026-12-19',
    disclaimer: isKn ? BRAND.disclaimerKn : BRAND.disclaimerEn,
    linterWarnings: warnings,
    sections: isKn
      ? [
          {
            heading: '1. ಪ್ರಾಧಿಕಾರ ಮತ್ತು ಅರ್ಜಿದಾರರ ವಿವರ',
            paragraphs: [
              `ಗೆ,\n${auth.titleKn}\nತಾಲ್ಲೂಕು / ವಾರ್ಡ್: ${input.talukOrWard || '[ತಾಲ್ಲೂಕು/ವಾರ್ಡ್]'}\nಜಿಲ್ಲೆ: ${input.district || 'ಬೆಂಗಳೂರು ನಗರ'}`,
              `ಇಂದ (ಅರ್ಜಿದಾರರು):\n${input.applicantName || '[ಅರ್ಜಿದಾರರ ಹೆಸರು]'} (${input.applicantRelation || 'ಮಗ / ಮಗಳು / ಪತ್ನಿ'})\n${input.applicantAddress || '[ಪೂರ್ಣ ವಿಳಾಸ]'}\nಮೊಬೈಲ್: ${input.applicantPhone || '[ಮೊಬೈಲ್ ಸಂಖ್ಯೆ]'}`
            ]
          },
          {
            heading: '2. ಮೃತ ಖಾತೆದಾರರು ಹಾಗೂ ಆಸ್ತಿ ವಿವರ',
            paragraphs: [
              `ವಿಷಯ: ಮೃತ ${input.deceasedOwnerName || '[ಮೃತ ಖಾತೆದಾರರ ಹೆಸರು]'} ಇವರ ಹೆಸರಿನಲ್ಲಿದ್ದ ಆಸ್ತಿಯನ್ನು ಕಾನೂನುಬದ್ಧ ವಾರಸುದಾರರ ಹೆಸರಿಗೆ ಪೌತಿ ಖಾತಾ ವರ್ಗಾವಣೆ ಮಾಡುವ ಬಗ್ಗೆ.`,
              `1. ಮೃತ ಖಾತೆದಾರರ ಹೆಸರು: ${input.deceasedOwnerName || '[ಹೆಸರು]'} | ಮರಣ ದಿನಾಂಕ: ${input.dateOfDeath || '[ದಿನಾಂಕ]'} | ಮರಣ ಪ್ರಮಾಣಪತ್ರ ಸಂಖ್ಯೆ: ${input.deathCertNumber || '[ಸಂಖ್ಯೆ]'}.`,
              `2. ಆಸ್ತಿಯ ವಿವರ (ಗ್ರಾಮ/ಪ್ರದೇಶ: ${input.villageOrArea || '[ಗ್ರಾಮ/ಬಡಾವಣೆ]'}): ${input.propertyIdDetails || '[ಸರ್ವೇ ನಂ. / EPID / ಖಾತಾ ಸಂಖ್ಯೆ]'}.`,
              `3. ವಂಶವೃಕ್ಷದ ಪ್ರಕಾರ ಕಾನೂನುಬದ್ಧ ವಾರಸುದಾರರು:\n${input.legalHeirsList || '[ಎಲ್ಲಾ ವಾರಸುದಾರರ ಹೆಸರು ಮತ್ತು ಸಂಬಂಧ]'}`
            ]
          },
          {
            heading: '3. ಕೋರಿಕೆ ಮತ್ತು ಘೋಷಣೆ',
            paragraphs: [
              `4. ಆದ್ದರಿಂದ, ${auth.actKn} ಅಡಿಯಲ್ಲಿ ನಿಯಮಾನುಸಾರ ನೋಟಿಸ್/ಮ್ಯುಟೇಷನ್ ಪ್ರಕ್ರಿಯೆ ನಡೆಸಿ, ಸದರಿ ಆಸ್ತಿಯ ಖಾತೆಯನ್ನು ಮೇಲ್ಕಂಡ ಕಾನೂನುಬದ್ಧ ವಾರಸುದಾರರ ಹೆಸರಿಗೆ ವರ್ಗಾಯಿಸಿ (ಪೌತಿ ಖಾತಾ) ಹೊಸ RTC / ಇ-ಖಾತಾ ನೀಡಬೇಕೆಂದು ವಿನಂತಿಸುತ್ತೇನೆ.`,
              `ಘೋಷಣೆ: ಈ ಅರ್ಜಿಯಲ್ಲಿ ನೀಡಿರುವ ಎಲ್ಲಾ ವಾರಸುದಾರರ ವಿವರಗಳು ಸತ್ಯವಾಗಿದ್ದು, ಯಾವುದೇ ವಾರಸುದಾರರನ್ನು ಮರೆಮಾಚಿರುವುದಿಲ್ಲ.`,
              `\nದಿನಾಂಕ: ${new Date().toISOString().slice(0, 10)}\nಸ್ಥಳ: ${input.villageOrArea || input.district || 'ಕರ್ನಾಟಕ'}\n\nಅರ್ಜಿದಾರರ ಸಹಿ: ___________________________\nಹೆಸರು: ${input.applicantName || '[ಅರ್ಜಿದಾರರ ಹೆಸರು]'}`
            ]
          }
        ]
      : [
          {
            heading: '1. Authority & Applicant Details',
            paragraphs: [
              `To,\n${auth.titleEn}\nTaluk / Ward: ${input.talukOrWard || '[Taluk / Ward]'}\nDistrict: ${input.district || 'Bengaluru Urban'}`,
              `From (Applicant):\n${input.applicantName || '[Applicant Name]'} (${input.applicantRelation || 'Son / Daughter / Spouse'})\n${input.applicantAddress || '[Full Address]'}\nPhone: ${input.applicantPhone || '[Phone]'}`
            ]
          },
          {
            heading: '2. Deceased Khata-Holder & Property Particulars',
            paragraphs: [
              `Subject: Application for Pauthi Khata / Succession Mutation of property standing in the name of late ${input.deceasedOwnerName || '[Deceased Owner]'}.`,
              `1. Deceased Khata-Holder: ${input.deceasedOwnerName || '[Name]'} | Date of Death: ${input.dateOfDeath || '[Date]'} | Death Certificate No.: ${input.deathCertNumber || '[Certificate No.]'}.`,
              `2. Property Details (Village/Locality: ${input.villageOrArea || '[Village/Area]'}): ${input.propertyIdDetails || '[Survey No. / EPID / Khata No.]'}.`,
              `3. Surviving Legal Heirs as per Family Tree:\n${input.legalHeirsList || '[Names & relationships of all Class-I legal heirs]'}`
            ]
          },
          {
            heading: '3. Prayer & Verification',
            paragraphs: [
              `4. I respectfully request your good office to process inheritance mutation under ${auth.actEn} after statutory notice and issue updated RTC / e-Khata in the names of the lawful legal heirs.`,
              `Declaration: All details of surviving legal heirs furnished above are true and complete to the best of my knowledge.`,
              `\nDate: ${new Date().toISOString().slice(0, 10)}\nPlace: ${input.villageOrArea || input.district || 'Karnataka'}\n\nSignature of Applicant: ___________________________\nName: ${input.applicantName || '[Applicant Name]'}`
            ]
          }
        ],
    checklist: isKn
      ? [
          'ಮೂಲ ಮರಣ ಪ್ರಮಾಣಪತ್ರದ ದೃಢೀಕೃತ ಪ್ರತಿ (Death Certificate).',
          'ನಾಡಕಚೇರಿ / ಅಟಲ್‌ಜಿ ಜನಸ್ನೇಹಿ ಕೇಂದ್ರದಿಂದ ಪಡೆದ ಅಧಿಕೃತ ವಂಶವೃಕ್ಷ (Family Tree / Vamshavruksha).',
          'ಇತ್ತೀಚಿನ ಪಹಣಿ (RTC) / ಹಳೆಯ ಖಾತಾ / ತೆರಿಗೆ ಪಾವತಿ ರಸೀದಿ ಮತ್ತು ಆಸ್ತಿ ಕ್ರಯಪತ್ರದ ಪ್ರತಿ.',
          'ಎಲ್ಲಾ ವಾರಸುದಾರರ ಆಧಾರ್ ಕಾರ್ಡ್ ಪ್ರತಿಗಳು ಹಾಗೂ ಜಂಟಿ ಅಫಿಡವಿಟ್ / ಒಪ್ಪಿಗೆ ಪತ್ರ (ಅಗತ್ಯವಿದ್ದಲ್ಲಿ).'
        ]
      : [
          'Certified copy of Death Certificate of the deceased khata-holder.',
          'Official Family Tree (Vamshavruksha) issued by Nadakacheri / Atalji Janasnehi Kendra.',
          'Latest RTC / previous Khata extract, up-to-date property tax receipt, and title deed copy.',
          'Aadhaar copies of all legal heirs and joint affidavit / NOC (if mutation is requested in one heir’s name).'
        ]
  };
}