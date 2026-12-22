import type { Lang } from '../i18n/config';

export type PostDemisePhaseId = 'days-1-21' | 'days-21-60' | 'months-2-6' | 'tax-security';

export interface PostDemisePhase {
  id: PostDemisePhaseId;
  windowKn: string;
  windowEn: string;
  titleKn: string;
  titleEn: string;
}

export interface PostDemiseTask {
  id: string;
  phaseId: PostDemisePhaseId;
  titleKn: string;
  titleEn: string;
  authorityKn: string;
  authorityEn: string;
  guidanceKn: string;
  guidanceEn: string;
  docsKn: string;
  docsEn: string;
  lawNote: string;
  portalLabelKn?: string;
  portalLabelEn?: string;
  portalUrl?: string;
}

export interface PostDemiseProgress {
  completedCount: number;
  totalCount: number;
  percent: number;
  byPhase: Record<PostDemisePhaseId, { completed: number; total: number }>;
}

export const POST_DEMISE_PHASES: readonly PostDemisePhase[] = [
  {
    id: 'days-1-21',
    windowKn: '1–21 ದಿನಗಳು',
    windowEn: 'Days 1–21',
    titleKn: 'ತಕ್ಷಣದ ಪ್ರಮಾಣಪತ್ರ & ಖಾತೆ ಸುರಕ್ಷತೆ',
    titleEn: 'Immediate Certificates & Account Safety'
  },
  {
    id: 'days-21-60',
    windowKn: '21–60 ದಿನಗಳು',
    windowEn: 'Days 21–60',
    titleKn: 'ವಂಶವೃಕ್ಷ, ಬ್ಯಾಂಕ್, ವಿಮೆ & PF ಕ್ಲೈಮ್',
    titleEn: 'Family Tree, Bank, Insurance & PF Claims'
  },
  {
    id: 'months-2-6',
    windowKn: '2–6 ತಿಂಗಳು',
    windowEn: 'Months 2–6',
    titleKn: 'ಪೌತಿ ಖಾತಾ, ಆಸ್ತಿ, ವಾಹನ & ಯುಟಿಲಿಟಿ',
    titleEn: 'Pauthi Khata, Property, Vehicle & Utilities'
  },
  {
    id: 'tax-security',
    windowKn: 'ಅಂತಿಮ ಹಂತ',
    windowEn: 'Final Closure',
    titleKn: 'ಆದಾಯ ತೆರಿಗೆ, ಪಿಂಚಣಿ & ದಾಖಲೆ ಭದ್ರತೆ',
    titleEn: 'Income Tax, Family Pension & Record Archive'
  }
];

export const POST_DEMISE_TASKS: readonly PostDemiseTask[] = [
  {
    id: 'pd-death-cert',
    phaseId: 'days-1-21',
    titleKn: 'ಮರಣ ಪ್ರಮಾಣಪತ್ರ ನೋಂದಣಿ (6–10 ದೃಢೀಕೃತ ಪ್ರತಿಗಳು)',
    titleEn: 'Register Death Certificate (Obtain 6–10 Certified Copies)',
    authorityKn: 'BBMP / ನಗರಸಭೆ / ಗ್ರಾಮ ಪಂಚಾಯಿತಿ (e-JanMa)',
    authorityEn: 'BBMP / Municipality / Gram Panchayat (e-JanMa)',
    guidanceKn: 'ಮರಣ ಸಂಭವಿಸಿದ 21 ದಿನಗಳೊಳಗೆ ನೋಂದಾಯಿಸುವುದು ಉಚಿತ ಮತ್ತು ಸುಲಭ. ಬ್ಯಾಂಕ್, ಆಸ್ತಿ, ವಿಮೆ & RTO ಗೆ ಮೂಲ ಪ್ರತಿಗಳು ಬೇಕಾಗುವುದರಿಂದ ಒಮ್ಮೆಲೇ 6–10 ಪ್ರತಿಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಿ.',
    guidanceEn: 'Registration within 21 days is free and avoids late-order delays. Obtain 6–10 original certified copies for banks, property, insurance & RTO.',
    docsKn: 'ಆಸ್ಪತ್ರೆ Form 4 / 4A (MCCD), ಸ್ಮಶಾನ ರಸೀದಿ, ಮೃತರ & ಅರ್ಜಿದಾರರ ಆಧಾರ್',
    docsEn: 'Hospital Form 4 / 4A (MCCD), cremation/burial receipt, deceased & informant Aadhaar',
    lawNote: 'Registration of Births & Deaths Act, 1969 (21-day free window)'
  },
  {
    id: 'pd-bank-freeze',
    phaseId: 'days-1-21',
    titleKn: 'ಬ್ಯಾಂಕ್ ಖಾತೆಗಳಿಗೆ ಲಿಖಿತ ಮಾಹಿತಿ & ATM/UPI ಬಳಕೆ ತಡೆ',
    titleEn: 'Notify Banks in Writing & Stop Deceased ATM/UPI Usage',
    authorityKn: 'ಮೃತರ ಬ್ಯಾಂಕ್ ಶಾಖೆಗಳು',
    authorityEn: 'Home Bank Branches of the Deceased',
    guidanceKn: 'ಮರಣದ ನಂತರ ಮೃತರ ATM ಕಾರ್ಡ್ ಅಥವಾ UPI ನಿಂದ ಹಣ ತೆಗೆಯಬೇಡಿ — ಇದು ಕಾನೂನು ವಿವಾದಕ್ಕೆ ಕಾರಣವಾಗಬಹುದು. ಮರಣ ಪ್ರಮಾಣಪತ್ರದೊಂದಿಗೆ ಬ್ಯಾಂಕ್‌ಗೆ ತಿಳಿಸಿ ಅನಧಿಕೃತ ಡೆಬಿಟ್ ತಡೆಯಿರಿ.',
    guidanceEn: 'Do not withdraw cash via the deceased person’s ATM/UPI after demise. Inform the bank in writing with Death Certificate to prevent unauthorized debits.',
    docsKn: 'ಮರಣ ಪ್ರಮಾಣಪತ್ರ ಪ್ರತಿ, ಪಾಸ್‌ಬುಕ್ / ಖಾತೆ ಸಂಖ್ಯೆ, ಕುಟುಂಬದವರ ಗುರುತಿನ ಚೀಟಿ',
    docsEn: 'Death Certificate copy, account number/passbook, family member ID proof',
    lawNote: 'RBI Deceased Depositor Settlement Guidelines'
  },
  {
    id: 'pd-medical-ins',
    phaseId: 'days-1-21',
    titleKn: 'ಆಸ್ಪತ್ರೆ MCCD ಪ್ರತಿ & ಜೀವ/ಅಪಘಾತ ವಿಮೆ ಪ್ರಾಥಮಿಕ ಸೂಚನೆ',
    titleEn: 'Collect Hospital MCCD & File Insurance Claim Intimation',
    authorityKn: 'ಆಸ್ಪತ್ರೆ ದಾಖಲೆ ವಿಭಾಗ & LIC / ವಿಮಾ ಕಂಪನಿಗಳು',
    authorityEn: 'Hospital Medical Records & LIC / Insurance Companies',
    guidanceKn: 'ಅಸ್ವಾಭಾವಿಕ ಅಥವಾ ಅಪಘಾತ ಮರಣವಾಗಿದ್ದರೆ ಪೊಲೀಸ್ FIR/ಪೋಸ್ಟ್‌ಮಾರ್ಟಂ ಪ್ರತಿ ಸಂಗ್ರಹಿಸಿ; ಎಲ್ಲಾ ಜೀವ/ಅಪಘಾತ ವಿಮಾ ಕಂಪನಿಗಳಿಗೆ 30 ದಿನದೊಳಗೆ ಲಿಖಿತ ಮಾಹಿತಿ ನೀಡಿ.',
    guidanceEn: 'Preserve medical cause certificate (and FIR/PM report for accidental deaths) and send written death intimation to insurers within 30 days.',
    docsKn: 'ವಿಮಾ ಪಾಲಿಸಿ ಬಾಂಡ್, ಮರಣ ಪ್ರಮಾಣಪತ್ರ, MCCD / ಡಿಸ್ಚಾರ್ಜ್ ಸಾರಾಂಶ',
    docsEn: 'Policy bond, Death Certificate, MCCD / hospital summary',
    lawNote: 'IRDAI Policyholders’ Protection Regulations'
  },
  {
    id: 'pd-family-tree',
    phaseId: 'days-21-60',
    titleKn: 'ನಾಡಕಚೇರಿಯಿಂದ ವಂಶವೃಕ್ಷ (Family Tree / Genealogical Tree)',
    titleEn: 'Obtain Genealogical Family Tree from Nadakacheri',
    authorityKn: 'ನಾಡಕಚೇರಿ (Atalji Janasnehi Kendra) / ಉಪತಹಶೀಲ್ದಾರ್',
    authorityEn: 'Nadakacheri / Revenue Inspector / Deputy Tahsildar',
    guidanceKn: 'ಕರ್ನಾಟಕದಲ್ಲಿ ಪೌತಿ ಖಾತಾ, ಆಸ್ತಿ ವರ್ಗಾವಣೆ ಮತ್ತು ನಾಮಿನಿ-ರಹಿತ ಕ್ಲೈಮ್‌ಗಳಿಗೆ ನಾಡಕಚೇರಿ ದೃಢೀಕೃತ ವಂಶವೃಕ್ಷ ಅತ್ಯಗತ್ಯ.',
    guidanceEn: 'In Karnataka, a Nadakacheri-issued Family Tree is mandatory for Pauthi Khata, property mutation, and non-nominee legal-heir claims.',
    docsKn: 'ಮರಣ ಪ್ರಮಾಣಪತ್ರ, ₹20–50 ಸ್ಟ್ಯಾಂಪ್ ಅಫಿಡವಿಟ್, ಎಲ್ಲಾ ಕುಟುಂಬ ಸದಸ್ಯರ ಆಧಾರ್ & ರೇಷನ್ ಕಾರ್ಡ್',
    docsEn: 'Death Certificate, family affidavit, Aadhaar & ration card of all surviving heirs',
    lawNote: 'Karnataka Revenue Circular • Atalji Janasnehi Kendra'
  },
  {
    id: 'pd-bank-claim',
    phaseId: 'days-21-60',
    titleKn: 'ಬ್ಯಾಂಕ್ ಖಾತೆ, FD & ಲಾಕರ್ ಕ್ಲೈಮ್ (ನಾಮಿನಿ / ವಾರಸುದಾರರು)',
    titleEn: 'Settle Bank Accounts, FDs & Safe Deposit Lockers',
    authorityKn: 'ಸಂಬಂಧಿತ ಬ್ಯಾಂಕ್ ಶಾಖೆ',
    authorityEn: 'Concerned Bank Branch',
    guidanceKn: 'ನಾಮಿನಿ ಇದ್ದರೆ (Banking Laws Amendment Act 2025 ಅಡಿ ಗರಿಷ್ಠ 4 ನಾಮಿನಿಗಳ ಅವಕಾಶ) ನೇರವಾಗಿ 15 ದಿನಗಳಲ್ಲಿ ಕ್ಲೈಮ್ ಇತ್ಯರ್ಥವಾಗಬೇಕು. ನೆನಪಿಡಿ: ನಾಮಿನಿ ಕೇವಲ ಟ್ರಸ್ಟಿ — ಅಂತಿಮ ಮಾಲೀಕತ್ವ ಉಯಿಲು/ಉತ್ತರಾಧಿಕಾರದಂತೆ.',
    guidanceEn: 'With registered nomination (up to 4 nominees under Banking Laws Amendment Act 2025), RBI mandates settlement within 15 days. Remember: nominee is only a trustee for legal heirs.',
    docsKn: 'ಕ್ಲೈಮ್ ಫಾರ್ಮ್, ಮರಣ ಪ್ರಮಾಣಪತ್ರ, ನಾಮಿನಿ KYC (ನಾಮಿನಿ ಇಲ್ಲದಿದ್ದರೆ ವಂಶವೃಕ್ಷ + Indemnity Bond)',
    docsEn: 'Bank claim form, Death Certificate, nominee KYC (or Family Tree + Indemnity Bond if no nominee)',
    lawNote: 'Banking Laws (Amendment) Act, 2025 • RBI 15-Day Norm'
  },
  {
    id: 'pd-insurance-pf',
    phaseId: 'days-21-60',
    titleKn: 'LIC / ಜೀವ ವಿಮೆ, EPFO (PF, EDLI, ಪಿಂಚಣಿ) & ಗ್ರ್ಯಾಚುಟಿ ಕ್ಲೈಮ್',
    titleEn: 'Claim LIC / Life Insurance, EPFO (PF/EDLI) & Gratuity',
    authorityKn: 'ವಿಮಾ ಕಂಪನಿ / EPFO & ಮೃತರ ಕಂಪನಿ HR',
    authorityEn: 'Insurer / EPFO & Former Employer HR',
    guidanceKn: 'ಉದ್ಯೋಗದಲ್ಲಿದ್ದಾಗ ನಿಧನರಾಗಿದ್ದರೆ ಕಂಪನಿ HR ಮೂಲಕ ಗ್ರ್ಯಾಚುಟಿ, ಗುಂಪು ವಿಮೆ, EPF Form 20, EDLI ವಿಮೆ (Form 5-IF) ಮತ್ತು ಕುಟುಂಬ ಪಿಂಚಣಿ (Form 10D) ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
    guidanceEn: 'If employed, submit composite death claim via employer HR for Gratuity, Group Insurance, EPF Form 20, EDLI Form 5(IF), and Monthly Family Pension (Form 10D).',
    docsKn: 'UAN ಸಂಖ್ಯೆ, ಪಾಲಿಸಿ ಬಾಂಡ್, ಮರಣ ಪ್ರಮಾಣಪತ್ರ, ನಾಮಿನಿ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್ & KYC',
    docsEn: 'UAN number, policy bond, Death Certificate, cancelled cheque & claimant KYC',
    lawNote: 'EPF & MP Act, 1952 • Payment of Gratuity Act, 1972'
  },
  {
    id: 'pd-demat-mf',
    phaseId: 'days-21-60',
    titleKn: 'ಡಿಮ್ಯಾಟ್, ಶೇರುಗಳು & ಮ್ಯೂಚುಯಲ್ ಫಂಡ್ ವರ್ಗಾವಣೆ (Transmission)',
    titleEn: 'Transmission of Demat, Shares & Mutual Funds',
    authorityKn: 'Depository Participant (CDSL/NSDL) & Mutual Fund AMC / RTA',
    authorityEn: 'Depository Participant (CDSL/NSDL) & Mutual Fund AMC / RTA',
    guidanceKn: 'ಹೂಡಿಕೆಗಳನ್ನು ಮಾರಾಟ ಮಾಡುವ ಬದಲು Transmission Request Form (TRF) ಮೂಲಕ ನಾಮಿನಿ/ವಾರಸುದಾರರ ಡಿಮ್ಯಾಟ್ ಖಾತೆಗೆ ವರ್ಗಾಯಿಸಿಕೊಳ್ಳಿ.',
    guidanceEn: 'Submit a Transmission Request Form (TRF) to transfer securities to the nominee/legal heir Demat account without triggering forced sale.',
    docsKn: 'TRF ಫಾರ್ಮ್, ನೋಟರಿ ಮಾಡಿಸಿದ ಮರಣ ಪ್ರಮಾಣಪತ್ರ, ನಾಮಿನಿ PAN/Client Master List (CML)',
    docsEn: 'TRF form, notarized Death Certificate, nominee PAN & Client Master List (CML)',
    lawNote: 'SEBI Simplified Transmission Threshold Norms'
  },
  {
    id: 'pd-pauthi-khata',
    phaseId: 'months-2-6',
    titleKn: 'ಪೌತಿ ಖಾತಾ (Inheritance Mutation — RTC / e-Khata / e-Swathu)',
    titleEn: 'Complete Pauthi Khata (Inheritance Mutation — RTC / e-Khata / e-Swathu)',
    authorityKn: 'ನಾಡಕಚೇರಿ (ಕೃಷಿ ಭೂಮಿ) / BBMP-e-Aasthi (ನಗರ) / e-Swathu (ಗ್ರಾಮೀಣ)',
    authorityEn: 'Nadakacheri (Agri Land) / BBMP-e-Aasthi (Urban) / e-Swathu (Rural)',
    guidanceKn: 'ಮೃತ ಮಾಲೀಕರ ಹೆಸರಿನಲ್ಲಿದ್ದ ಕೃಷಿ ಜಮೀನು, ನಿವೇಶನ ಅಥವಾ ಮನೆಯ ಖಾತಾವನ್ನು ಎಲ್ಲಾ ಕಾನೂನುಬದ್ಧ ವಾರಸುದಾರರ ಹೆಸರಿಗೆ ಪೌತಿ ಖಾತಾ ಮಾಡಿಸಿ — ತಡಮಾಡಿದರೆ ಮುಂದಿನ ಪೀಳಿಗೆಯಲ್ಲಿ ಕಷ್ಟವಾಗುತ್ತದೆ.',
    guidanceEn: 'Transfer land/site/house khata from the deceased owner to legal heirs via Pauthi Khata promptly to avoid future title and sale hurdles.',
    docsKn: 'ಮರಣ ಪ್ರಮಾಣಪತ್ರ, ನಾಡಕಚೇರಿ ವಂಶವೃಕ್ಷ, ಮೂಲ ಕ್ರಯಪತ್ರ, ಇತ್ತೀಚಿನ RTC / ಖಾತಾ & ತೆರಿಗೆ ರಸೀದಿ',
    docsEn: 'Death Certificate, Nadakacheri Family Tree, Title Deed, latest RTC/Khata & tax receipt',
    lawNote: 'Karnataka Land Revenue Act, 1964 • Sec. 128–129',
    portalLabelKn: 'Bhoomi (RTC) ಪರಿಶೀಲಿಸಿ',
    portalLabelEn: 'Verify on Bhoomi (RTC)',
    portalUrl: 'https://landrecords.karnataka.gov.in/'
  },
  {
    id: 'pd-will-succession',
    phaseId: 'months-2-6',
    titleKn: 'ಉಯಿಲು (Will) ಜಾರಿ ಅಥವಾ Succession Certificate ಪರಿಶೀಲನೆ',
    titleEn: 'Review Signed Will or Apply for Succession Certificate (If Required)',
    authorityKn: 'ಸಿವಿಲ್ ನ್ಯಾಯಾಲಯ (ನಾಮಿನಿ-ರಹಿತ ದೊಡ್ಡ ಚರಾಸ್ತಿಗೆ ಮಾತ್ರ)',
    authorityEn: 'Jurisdictional Civil Court (Only for high-value non-nominee movable assets)',
    guidanceKn: 'ಸ್ಪಷ್ಟ ಲಿಖಿತ ಉಯಿಲು ಇದ್ದರೆ ಅದರಂತೆ ಹಂಚಿಕೆ; ಇಲ್ಲದಿದ್ದರೆ Hindu/Indian Succession Act ಪ್ರಕಾರ Class-I ವಾರಸುದಾರರಿಗೆ ಸಮಾನ ಹಕ್ಕು. ನಾಮಿನಿ ಇಲ್ಲದ ದೊಡ್ಡ ಮೊತ್ತದ ಠೇವಣಿ/ಶೇರುಗಳಿಗೆ ಬ್ಯಾಂಕ್ ಕೇಳಿದರೆ ಮಾತ್ರ Succession Certificate ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
    guidanceEn: 'Follow a valid Will if present; otherwise apply statutory succession rules. File for a Court Succession Certificate (ISA Sec. 372) only if institutions mandate it for non-nominee movable assets.',
    docsKn: 'ಮೂಲ ಉಯಿಲು (ಇದ್ದರೆ), ಮರಣ ಪ್ರಮಾಣಪತ್ರ, ವಂಶವೃಕ್ಷ, ಆಸ್ತಿ/ಠೇವಣಿ ವಿವರ ಪಟ್ಟಿ',
    docsEn: 'Original Will (if any), Death Certificate, Family Tree & asset valuation schedule',
    lawNote: 'Indian Succession Act, 1925 (Sec. 372) • Hindu Succession Act, 1956',
    portalLabelKn: 'Kaveri 2.0 (EC ಪರಿಶೀಲಿಸಿ)',
    portalLabelEn: 'Check EC on Kaveri 2.0',
    portalUrl: 'https://kaveri.karnataka.gov.in/'
  },
  {
    id: 'pd-vehicle-rc',
    phaseId: 'months-2-6',
    titleKn: 'ಕಾರು / ಸ್ಕೂಟರ್ RC & ವಾಹನ ವಿಮೆ ವರ್ಗಾವಣೆ (RTO Form 31)',
    titleEn: 'Transfer Vehicle RC & Motor Insurance (RTO Form 31)',
    authorityKn: 'ಪ್ರಾದೇಶಿಕ ಸಾರಿಗೆ ಕಚೇರಿ (RTO)',
    authorityEn: 'Regional Transport Office (RTO)',
    guidanceKn: 'ಮಾಲೀಕರ ನಿಧನದ 3 ತಿಂಗಳೊಳಗೆ Form 31 ಸಲ್ಲಿಸಿ ವಾಹನದ RC ಮತ್ತು ವಿಮೆಯನ್ನು ಜೀವಂತ ಕುಟುಂಬ ಸದಸ್ಯರ ಹೆಸರಿಗೆ ವರ್ಗಾಯಿಸಿ — ಮೃತರ ಹೆಸರಿನಲ್ಲಿ ವಿಮೆ ಇದ್ದರೆ ಅಪಘಾತ ಕ್ಲೈಮ್ ತಿರಸ್ಕೃತವಾಗಬಹುದು.',
    guidanceEn: 'Apply via Form 31 within 3 months to transfer vehicle RC and update motor insurance — active policies in a deceased owner’s name can jeopardize accident claims.',
    docsKn: 'Form 31, ಮೂಲ RC, ವಿಮೆ & PUC, ಮರಣ ಪ್ರಮಾಣಪತ್ರ, ವಂಶವೃಕ್ಷ & ಇತರ ವಾರಸುದಾರರ NOC',
    docsEn: 'Form 31, original RC, insurance & PUC, Death Certificate, Family Tree & NOC from other heirs',
    lawNote: 'Central Motor Vehicles Rules, 1989 • Rule 56 (Form 31)'
  },
  {
    id: 'pd-utilities',
    phaseId: 'months-2-6',
    titleKn: 'ವಿದ್ಯುತ್ (BESCOM/ESCOM), ನೀರು, ಗ್ಯಾಸ್ (LPG) & ರೇಷನ್ ಕಾರ್ಡ್',
    titleEn: 'Transfer Electricity (ESCOM), Water, LPG & Update Ration Card',
    authorityKn: 'BESCOM/HESCOM/MESCOM • BWSSB/ULB • LPG ಡೀಲರ್ • ಆಹಾರ ಇಲಾಖೆ',
    authorityEn: 'ESCOM • Water Board / ULB • LPG Distributor • Food & Civil Supplies',
    guidanceKn: 'ಪೌತಿ ಖಾತಾ ಆದ ನಂತರ ವಿದ್ಯುತ್ ಮೀಟರ್ (RR Number), ನೀರಿನ ಸಂಪರ್ಕ, LPG ಗ್ಯಾಸ್ ಸಂಪರ್ಕ ಮತ್ತು ರೇಷನ್ ಕಾರ್ಡ್ ವಿವರಗಳನ್ನು ನವೀಕರಿಸಿ.',
    guidanceEn: 'After khata transfer, update electricity meter (RR Number), water connection, LPG gas subscription, and family ration card entries.',
    docsKn: 'ಮರಣ ಪ್ರಮಾಣಪತ್ರ, ನವೀಕರಿಸಿದ ಖಾತಾ / ತೆರಿಗೆ ರಸೀದಿ, ಇತ್ತೀಚಿನ ಬಿಲ್ & KYC',
    docsEn: 'Death Certificate, updated Khata/tax receipt, latest utility bill & KYC',
    lawNote: 'Karnataka Utility Consumer Transfer Procedure',
    portalLabelKn: 'e-Aasthi (ನಗರ ಖಾತಾ)',
    portalLabelEn: 'e-Aasthi (Urban Khata)',
    portalUrl: 'https://eaasthi.karnataka.gov.in/'
  },
  {
    id: 'pd-itr-pan',
    phaseId: 'tax-security',
    titleKn: 'ಅಂತಿಮ ಆದಾಯ ತೆರಿಗೆ (ITR) ಸಲ್ಲಿಕೆ & ನಂತರವೇ PAN ರದ್ದತಿ',
    titleEn: 'File Final Income Tax Return (ITR) Before Surrendering PAN',
    authorityKn: 'ಆದಾಯ ತೆರಿಗೆ ಇಲಾಖೆ (Legal Heir Registration)',
    authorityEn: 'Income Tax Department (Representative Assessee)',
    guidanceKn: 'ಮೃತರ ಎಲ್ಲಾ ಬ್ಯಾಂಕ್ ಕ್ಲೈಮ್, ರಿಫಂಡ್ ಮತ್ತು ಕೊನೆಯ ಆರ್ಥಿಕ ವರ್ಷದ ITR ಸಲ್ಲಿಕೆ ಪೂರ್ಣಗೊಳ್ಳುವ ಮುನ್ನ PAN ರದ್ದು ಮಾಡಬೇಡಿ; ಎಲ್ಲಾ ತೆರಿಗೆ ಪ್ರಕ್ರಿಯೆ ಮುಗಿದ ನಂತರವೇ PAN Surrender ಮಾಡಿ.',
    guidanceEn: 'Register as Legal Heir to file the deceased person’s final ITR up to the date of demise. Surrender the PAN ONLY after all refunds and bank settlements are fully closed.',
    docsKn: 'ಮರಣ ಪ್ರಮಾಣಪತ್ರ, ಮೃತರ PAN, ಕಾನೂನುಬದ್ಧ ವಾರಸುದಾರರ PAN & ವಂಶವೃಕ್ಷ',
    docsEn: 'Death Certificate, deceased PAN, legal heir PAN & Family Tree',
    lawNote: 'Income Tax Act, 1961 • Sec. 159 (Legal Representative)'
  },
  {
    id: 'pd-pension-senior',
    phaseId: 'tax-security',
    titleKn: 'ಕುಟುಂಬ ಪಿಂಚಣಿ (Family Pension) & ವಿಧವಾ/ಸಾಮಾಜಿಕ ಭದ್ರತಾ ಅರ್ಜಿ',
    titleEn: 'Activate Family Pension & State Social Security Benefits',
    authorityKn: 'ಪಿಂಚಣಿ ವಿತರಣಾ ಬ್ಯಾಂಕ್ / ಖಜಾನೆ / ನಾಡಕಚೇರಿ',
    authorityEn: 'Pension Disbursing Bank / Treasury / Nadakacheri',
    guidanceKn: 'ಮೃತರು ಸರ್ಕಾರಿ ಅಥವಾ EPFO ಪಿಂಚಣಿದಾರರಾಗಿದ್ದರೆ ಸಂಗಾತಿಗೆ ಕುಟುಂಬ ಪಿಂಚಣಿ ಆರಂಭಿಸಲು PPO ಪ್ರತಿ ಸಹಿತ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ (ಅರ್ಹ ಕುಟುಂಬಗಳಿಗೆ ರಾಜ್ಯ ವಿಧವಾ ವೇತನ ಸೌಲಭ್ಯ ಪರಿಶೀಲಿಸಿ).',
    guidanceEn: 'If the deceased received Government or EPFO pension, submit the PPO and Death Certificate to activate spouse Family Pension without interruption.',
    docsKn: 'PPO ಪ್ರತಿ, ಮರಣ ಪ್ರಮಾಣಪತ್ರ, ಸಂಗಾತಿಯ ಬ್ಯಾಂಕ್ ಖಾತೆ & ಆಧಾರ್',
    docsEn: 'Pension Payment Order (PPO), Death Certificate, spouse bank details & Aadhaar',
    lawNote: 'Karnataka Civil Services (Family Pension) / EPS-95 Rules'
  },
  {
    id: 'pd-vault-archive',
    phaseId: 'tax-security',
    titleKn: 'ಎಲ್ಲಾ ದಾಖಲೆಗಳ ಸುರಕ್ಷಿತ ಸಂಗ್ರಹ & ದಲ್ಲಾಳಿ ವಂಚನೆ ಎಚ್ಚರಿಕೆ',
    titleEn: 'Archive All Receipts Safely & Guard Against Tout Fraud',
    authorityKn: 'ಕುಟುಂಬದ ಖಾಸಗಿ ದಾಖಲೆ ಕಡತ / .nyayavault',
    authorityEn: 'Private Family Folder / .nyayavault',
    guidanceKn: 'ಮೂಲ ಆಸ್ತಿ ಪತ್ರ ಅಥವಾ ಖಾಲಿ ಸಹಿ ಮಾಡಿದ ಸ್ಟ್ಯಾಂಪ್ ಪೇಪರ್ ಅನ್ನು ಎಂದಿಗೂ ಮಧ್ಯವರ್ತಿಗಳಿಗೆ ಕೊಡಬೇಡಿ. ಎಲ್ಲಾ ಸ್ವೀಕೃತಿ ಸಂಖ್ಯೆ & ದಿನಾಂಕಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ದಾಖಲಿಸಿ; ಉಚಿತ ಕಾನೂನು ಮಾರ್ಗದರ್ಶನಕ್ಕೆ DLSA (15100) ಸಂಪರ್ಕಿಸಿ.',
    guidanceEn: 'Never hand original deeds or blank signed stamp papers to middlemen. Archive every receipt and acknowledgment safely; use free DLSA (15100) help if disputes arise.',
    docsKn: 'ಮರಣ ಪ್ರಮಾಣಪತ್ರ, ವಂಶವೃಕ್ಷ, ಪೌತಿ ಖಾತಾ ಆದೇಶ & ಬ್ಯಾಂಕ್/ವಿಮೆ ಸೆಟ್ಲ್‌ಮೆಂಟ್ ಪತ್ರಗಳು',
    docsEn: 'Death Certificate, Family Tree, Pauthi Khata order & bank/insurance settlement letters',
    lawNote: 'DPDP Act, 2023 • Free Legal Aid (NALSA / KSLSA)',
    portalLabelKn: 'ಉಚಿತ ಕಾನೂನು ನೆರವು (KSLSA)',
    portalLabelEn: 'Free Legal Aid (KSLSA)',
    portalUrl: 'https://karnataka.nalsa.gov.in/'
  }
];

export function evaluatePostDemiseProgress(
  completedIds: ReadonlySet<string> | readonly string[]
): PostDemiseProgress {
  const doneSet = completedIds instanceof Set ? completedIds : new Set(completedIds);
  const byPhase = {
    'days-1-21': { completed: 0, total: 0 },
    'days-21-60': { completed: 0, total: 0 },
    'months-2-6': { completed: 0, total: 0 },
    'tax-security': { completed: 0, total: 0 }
  } as Record<PostDemisePhaseId, { completed: number; total: number }>;

  let completedCount = 0;
  for (const task of POST_DEMISE_TASKS) {
    byPhase[task.phaseId].total++;
    if (doneSet.has(task.id)) {
      byPhase[task.phaseId].completed++;
      completedCount++;
    }
  }

  const totalCount = POST_DEMISE_TASKS.length;
  const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return { completedCount, totalCount, percent, byPhase };
}

export function buildPostDemiseSummaryText(
  completedIds: readonly string[],
  lang: Lang
): string {
  const isKn = lang === 'kn';
  const doneSet = new Set(completedIds);
  const progress = evaluatePostDemiseProgress(doneSet);

  const lines: string[] = [
    isKn
      ? 'ನ್ಯಾಯ ದೇವತೆ — ಮರಣಾನಂತರದ ಕುಟುಂಬ ದಾಖಲೆ & ಕಾನೂನು ಚೆಕ್‌ಲಿಸ್ಟ್ (ಕರ್ನಾಟಕ)'
      : 'NYAYA DEVATE — Post-Demise Family Records & Legal Checklist (Karnataka)',
    isKn
      ? `ಪ್ರಗತಿ: ${progress.completedCount}/${progress.totalCount} ಪೂರ್ಣಗೊಂಡಿದೆ (${progress.percent}%)`
      : `Progress: ${progress.completedCount}/${progress.totalCount} completed (${progress.percent}%)`,
    ''
  ];

  for (const phase of POST_DEMISE_PHASES) {
    lines.push(
      `=== ${isKn ? `${phase.windowKn}: ${phase.titleKn}` : `${phase.windowEn}: ${phase.titleEn}`} ===`
    );
    const phaseTasks = POST_DEMISE_TASKS.filter((t) => t.phaseId === phase.id);
    for (const t of phaseTasks) {
      const mark = doneSet.has(t.id) ? '[✓]' : '[ ]';
      lines.push(`${mark} ${isKn ? t.titleKn : t.titleEn} — ${isKn ? t.authorityKn : t.authorityEn}`);
    }
    lines.push('');
  }

  lines.push(
    isKn
      ? 'ಸೂಚನೆ: ಇದು ಕುಟುಂಬದ ಸಿದ್ಧತೆಗಾಗಿ 100% ಆಫ್‌ಲೈನ್ ಮಾರ್ಗದರ್ಶಿ — ವೈಯಕ್ತಿಕ ಕಾನೂನು ಸಲಹೆಯಲ್ಲ (BCI Rule 36).'
      : 'Note: 100% offline family readiness guide — not legal advice (BCI Rule 36).'
  );

  return lines.join('\n');
}