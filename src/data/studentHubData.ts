export type BareActCategory = 'criminal-substantive' | 'criminal-procedure' | 'evidence';
export type CaseBriefCategory = 'constitutional' | 'criminal' | 'evidence' | 'commercial';
export type RatioOrObiter = 'ratio' | 'obiter';

export interface BareActComparisonItem {
  id: string;
  category: BareActCategory;
  topicKn: string;
  topicEn: string;
  oldAct: string;
  oldSection: string;
  oldTextSummaryKn: string;
  oldTextSummaryEn: string;
  newAct: string;
  newSection: string;
  newTextSummaryKn: string;
  newTextSummaryEn: string;
  keyShiftKn: string;
  keyShiftEn: string;
  examTakeawayKn: string;
  examTakeawayEn: string;
  effectiveDate: string;
  officialUrl: string;
  lastVerifiedDate: string;
}

export interface GuidedCaseBrief {
  id: string;
  category: CaseBriefCategory;
  caseName: string;
  citation: string;
  bench: string;
  year: number;
  titleKn: string;
  statutoryLinkLabel: string;
  officialUrl: string;
  factsKn: string;
  factsEn: string;
  issuesKn: string[];
  issuesEn: string[];
  ratioKn: string;
  ratioEn: string;
  obiterNoteKn: string;
  obiterNoteEn: string;
  holdingKn: string;
  holdingEn: string;
  currentRelevanceKn: string;
  currentRelevanceEn: string;
  lastVerifiedDate: string;
}

export interface RatioObiterDrill {
  id: string;
  caseName: string;
  citation: string;
  scenarioKn: string;
  scenarioEn: string;
  excerptKn: string;
  excerptEn: string;
  correctType: RatioOrObiter;
  explanationKn: string;
  explanationEn: string;
  officialUrl: string;
  lastVerifiedDate: string;
}

export interface DrillEvaluationSummary {
  total: number;
  answered: number;
  correct: number;
  accuracyPercent: number;
}

export const STUDENT_HUB_VERIFIED_DATE = '2026-12-18';

const URL_BNS = 'https://indiacode.gov.in/handle/123456789/568022';
const URL_BNSS = 'https://indiacode.gov.in/handle/123456789/568091';
const URL_BSA = 'https://indiacode.gov.in/handle/123456789/496549';
const URL_NI = 'https://indiacode.gov.in/handle/123456789/548923';
const URL_CONSTITUTION = 'https://www.india.gov.in/my-government/constitution-india';
const URL_PASSPORTS = 'https://indiacode.gov.in/handle/123456789/588120';
const URL_DPDP = 'https://indiacode.gov.in/handle/123456789/620754';

export const BARE_ACT_COMPARISONS: BareActComparisonItem[] = [
  {
    id: 'cmp-murder',
    category: 'criminal-substantive',
    topicKn: 'ಕೊಲೆ (Murder) ಮತ್ತು ಶಿಕ್ಷೆ',
    topicEn: 'Murder — Definition & Punishment',
    oldAct: 'IPC, 1860',
    oldSection: 'Sec. 300 & Sec. 302',
    oldTextSummaryKn: 'IPC ಕಲಂ 300 ರಲ್ಲಿ ಕೊಲೆಯ ವ್ಯಾಖ್ಯಾನ ಹಾಗೂ 5 ಅಪವಾದಗಳು; ಕಲಂ 302 ರಲ್ಲಿ ಮರಣದಂಡನೆ ಅಥವಾ ಜೀವಾವಧಿ ಶಿಕ್ಷೆ ಮತ್ತು ದಂಡ.',
    oldTextSummaryEn: 'IPC Sec. 300 defined murder with 5 exceptions; Sec. 302 prescribed death or imprisonment for life and fine.',
    newAct: 'BNS, 2023',
    newSection: 'Sec. 101 & Sec. 103',
    newTextSummaryKn: 'BNS ಕಲಂ 101 ರಲ್ಲಿ ಕೊಲೆಯ ವ್ಯಾಖ್ಯಾನ; ಕಲಂ 103(1) ರಲ್ಲಿ ಸಾಮಾನ್ಯ ಕೊಲೆ ಶಿಕ್ಷೆ ಮತ್ತು ಹೊಸದಾಗಿ ಕಲಂ 103(2) ರಲ್ಲಿ 5 ಅಥವಾ ಹೆಚ್ಚಿನವರ ಗುಂಪು ಹತ್ಯೆ (Mob Lynching) ಶಿಕ್ಷೆ ಸೇರ್ಪಡೆ.',
    newTextSummaryEn: 'BNS Sec. 101 defines murder; Sec. 103(1) covers standard punishment, and new Sec. 103(2) explicitly penalises mob lynching by 5 or more persons on specified grounds.',
    keyShiftKn: 'ಗುಂಪು ಹತ್ಯೆಗೆ (Mob Lynching) ಪ್ರತ್ಯೇಕ ಉಪ-ಕಲಂ 103(2) ಸೇರ್ಪಡೆಯಾಗಿದೆ; ಕಲಂ ಸಂಖ್ಯೆ 300/302 ರಿಂದ 101/103 ಕ್ಕೆ ಬದಲಾಗಿದೆ.',
    keyShiftEn: 'Adds explicit sub-section 103(2) for mob lynching by 5+ persons; renumbered from 300/302 to 101/103.',
    examTakeawayKn: 'ಜುಲೈ 1, 2024 ರ ನಂತರದ ಅಪರಾಧಗಳಿಗೆ BNS 101/103 ಅನ್ವಯ; ಅದಕ್ಕೂ ಹಿಂದಿನ ಅಪರಾಧಗಳಿಗೆ IPC 300/302 (BNS Sec. 358 & ಸಂವಿಧಾನ ವಿಧಿ 20(1) ಅನ್ವಯ; ಬಾಕಿ ಪ್ರಕ್ರಿಯೆಗೆ BNSS Sec. 531).',
    examTakeawayEn: 'Applies to offences on/after 1 July 2024; prior offences remain governed by IPC 300/302 under BNS Sec. 358 & Art. 20(1) (pending procedures saved under BNSS Sec. 531).',
    effectiveDate: '2024-07-01',
    officialUrl: URL_BNS,
    lastVerifiedDate: STUDENT_HUB_VERIFIED_DATE
  },
  {
    id: 'cmp-cheating',
    category: 'criminal-substantive',
    topicKn: 'ವಂಚನೆ (Cheating) ಮತ್ತು ಆಸ್ತಿ ವರ್ಗಾವಣೆ ಪ್ರಚೋದನೆ',
    topicEn: 'Cheating & Dishonestly Inducing Delivery of Property',
    oldAct: 'IPC, 1860',
    oldSection: 'Sec. 415 & Sec. 420',
    oldTextSummaryKn: 'ಕಲಂ 415 ರಲ್ಲಿ ವಂಚನೆಯ ವ್ಯಾಖ್ಯಾನ, ಕಲಂ 417 ರಲ್ಲಿ ಸಾಮಾನ್ಯ ಶಿಕ್ಷೆ (1 ವರ್ಷ) ಮತ್ತು ಕಲಂ 420 ರಲ್ಲಿ ಆಸ್ತಿ ವರ್ಗಾವಣೆ ವಂಚನೆಗೆ 7 ವರ್ಷಗಳವರೆಗೆ ಶಿಕ್ಷೆ.',
    oldTextSummaryEn: 'Sec. 415 defined cheating, Sec. 417 set basic punishment (up to 1 year), and Sec. 420 set up to 7 years for inducing delivery of property.',
    newAct: 'BNS, 2023',
    newSection: 'Sec. 318(1) to 318(4)',
    newTextSummaryKn: 'ಎಲ್ಲಾ ವಂಚನೆ ಉಪವಿಧಿಗಳನ್ನು ಒಂದೇ ಕಲಂ 318 ರಲ್ಲಿ ಕ್ರೋಡೀಕರಿಸಲಾಗಿದೆ; ಸಾಮಾನ್ಯ ವಂಚನೆ ಶಿಕ್ಷೆ 318(2) ರಲ್ಲಿ 3 ವರ್ಷಕ್ಕೆ ಹೆಚ್ಚಳ, ಆಸ್ತಿ ವಂಚನೆ 318(4) ರಲ್ಲಿ 7 ವರ್ಷ.',
    newTextSummaryEn: 'Consolidates all cheating clauses into Sec. 318; basic cheating punishment in Sec. 318(2) raised from 1 year to 3 years; Sec. 318(4) retains 7 years.',
    keyShiftKn: 'ಪ್ರಸಿದ್ಧ "IPC 420" ಈಗ BNS ಕಲಂ 318(4) ಆಗಿದೆ; ಸಾಮಾನ್ಯ ವಂಚನೆಯ ಗರಿಷ್ಠ ಶಿಕ್ಷೆ 1 ವರ್ಷದಿಂದ 3 ವರ್ಷಕ್ಕೆ ಏರಿದೆ.',
    keyShiftEn: 'Classic IPC 420 is now BNS Sec. 318(4); basic cheating punishment increased from 1 year to 3 years.',
    examTakeawayKn: 'ವಂಚನೆಯ ಆರಂಭಿಕ ದುರುದ್ದೇಶ (fraudulent/dishonest intention at inception) ಸಾಬೀತುಪಡಿಸುವ ಮೂಲ ತತ್ವ ಬದಲಾಗಿಲ್ಲ.',
    examTakeawayEn: 'Core ingredient of dishonest intention at the very inception of the transaction remains unchanged.',
    effectiveDate: '2024-07-01',
    officialUrl: URL_BNS,
    lastVerifiedDate: STUDENT_HUB_VERIFIED_DATE
  },
  {
    id: 'cmp-cbt',
    category: 'criminal-substantive',
    topicKn: 'ಕ್ರಿಮಿನಲ್ ನಂಬಿಕೆ ದ್ರೋಹ (Criminal Breach of Trust)',
    topicEn: 'Criminal Breach of Trust',
    oldAct: 'IPC, 1860',
    oldSection: 'Sec. 405 & Sec. 406',
    oldTextSummaryKn: 'ನಂಬಿ ಒಪ್ಪಿಸಿದ ಆಸ್ತಿಯನ್ನು ದುರುಪಯೋಗಪಡಿಸಿಕೊಂಡರೆ ಕಲಂ 406 ರ ಅಡಿ 3 ವರ್ಷಗಳವರೆಗೆ ಜೈಲು ಶಿಕ್ಷೆ ಅಥವಾ ದಂಡ ಅಥವಾ ಎರಡೂ.',
    oldTextSummaryEn: 'Dishonest misappropriation of entrusted property carried up to 3 years imprisonment, fine, or both under Sec. 406.',
    newAct: 'BNS, 2023',
    newSection: 'Sec. 316(1) & 316(2)',
    newTextSummaryKn: 'ಕಲಂ 316(1) ವ್ಯಾಖ್ಯಾನ ಮತ್ತು 316(2) ರಲ್ಲಿ ಗರಿಷ್ಠ ಶಿಕ್ಷೆಯನ್ನು 3 ವರ್ಷದಿಂದ 5 ವರ್ಷಗಳವರೆಗೆ ಹೆಚ್ಚಿಸಲಾಗಿದೆ.',
    newTextSummaryEn: 'Consolidated in Sec. 316; maximum punishment under Sec. 316(2) increased from 3 years to 5 years.',
    keyShiftKn: 'ಶಿಕ್ಷೆಯ ಅವಧಿ 3 ವರ್ಷದಿಂದ 5 ವರ್ಷಕ್ಕೆ ಹೆಚ್ಚಳ; ಕಲಂ 405–409 ಎಲ್ಲವೂ ಒಂದೇ ಕಲಂ 316 ರೊಳಗೆ ಸೇರಿವೆ.',
    keyShiftEn: 'Punishment enhanced from 3 to 5 years; IPC Secs. 405–409 unified into Sec. 316.',
    examTakeawayKn: 'ವಂಚನೆ (Sec. 318) ಮತ್ತು ನಂಬಿಕೆ ದ್ರೋಹ (Sec. 316) ನಡುವಿನ ಪ್ರಮುಖ ವ್ಯತ್ಯಾಸ: ಆಸ್ತಿ ಪಡೆದಾಗ ನಂಬಿಕೆಯ ಒಪ್ಪಿಸುವಿಕೆ (entrustment) ಇತ್ತೇ ಅಥವಾ ಆರಂಭದಿಂದಲೇ ಮೋಸವಿತ್ತೇ ಎಂಬುದು.',
    examTakeawayEn: 'Distinguish Sec. 316 (lawful entrustment followed by misappropriation) from Sec. 318 (deception from inception).',
    effectiveDate: '2024-07-01',
    officialUrl: URL_BNS,
    lastVerifiedDate: STUDENT_HUB_VERIFIED_DATE
  },
  {
    id: 'cmp-fir',
    category: 'criminal-procedure',
    topicKn: 'ಸಂಜ್ಞೇಯ ಅಪರಾಧದಲ್ಲಿ FIR, Zero FIR ಮತ್ತು e-FIR',
    topicEn: 'Information in Cognizable Cases (FIR / Zero FIR / e-FIR)',
    oldAct: 'CrPC, 1973',
    oldSection: 'Sec. 154',
    oldTextSummaryKn: 'ಪೊಲೀಸ್ ಠಾಣಾಧಿಕಾರಿಗೆ ಮೌಖಿಕ ಅಥವಾ ಲಿಖಿತ ಮಾಹಿತಿ ನೀಡಿದಾಗ FIR ದಾಖಲು; Zero FIR ಮತ್ತು e-FIR ನೇರ ಕಲಂ ಪಠ್ಯದಲ್ಲಿ ಇರಲಿಲ್ಲ.',
    oldTextSummaryEn: 'Mandated recording of oral/written cognizable offence information; Zero FIR and e-FIR were not expressly codified in Sec. 154.',
    newAct: 'BNSS, 2023',
    newSection: 'Sec. 173',
    newTextSummaryKn: 'ಯಾವುದೇ ಪ್ರದೇಶದಲ್ಲಿ ಘಟನೆ ನಡೆದರೂ FIR (Zero FIR) ದಾಖಲು ಕಡ್ಡಾಯ; ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಮಾಧ್ಯಮದ ದೂರಿಗೆ (e-FIR) 3 ದಿನಗಳಲ್ಲಿ ಸಹಿ; 3–7 ವರ್ಷ ಶಿಕ್ಷೆಯ ಅಪರಾಧಗಳಿಗೆ DSP ಅನುಮತಿಯೊಂದಿಗೆ 14 ದಿನಗಳ ಪ್ರಾಥಮಿಕ ವಿಚಾರಣೆ ಅವಕಾಶ.',
    newTextSummaryEn: 'Expressly codifies Zero FIR irrespective of jurisdiction, e-FIR (signed within 3 days), and a 14-day preliminary inquiry with DSP permission for offences punishable with 3 to under 7 years.',
    keyShiftKn: 'Zero FIR ಮತ್ತು e-FIR ಗೆ ಶಾಸನಬದ್ಧ ಮಾನ್ಯತೆ; ಠಾಣೆ ನಿರಾಕರಿಸಿದರೆ SP ಗೆ ದೂರು (173(4)) ಮತ್ತು ನಂತರ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ಅರ್ಜಿ (Sec. 175(3)).',
    keyShiftEn: 'Statutorily codifies Zero FIR and e-FIR; SP escalation is Sec. 173(4) and Magistrate direction is Sec. 175(3).',
    examTakeawayKn: 'Lalita Kumari (2014) ತೀರ್ಪಿನೊಂದಿಗೆ BNSS Sec. 173(3) ರ ಹೊಸ ಪ್ರಾಥಮಿಕ ವಿಚಾರಣಾ ವ್ಯಾಪ್ತಿಯನ್ನು ತುಲನೆ ಮಾಡಿ ಓದುವುದು ಪರೀಕ್ಷೆಗಳಿಗೆ ಅತ್ಯಗತ್ಯ.',
    examTakeawayEn: 'Compare Lalita Kumari (2014) exceptions with the new statutory preliminary inquiry window under BNSS Sec. 173(3).',
    effectiveDate: '2024-07-01',
    officialUrl: URL_BNSS,
    lastVerifiedDate: STUDENT_HUB_VERIFIED_DATE
  },
  {
    id: 'cmp-arrest',
    category: 'criminal-procedure',
    topicKn: 'ವಾರಂಟ್ ಇಲ್ಲದೆ ಬಂಧನ ಮತ್ತು ಹಾಜರಾತಿ ನೋಟಿಸ್',
    topicEn: 'Arrest Without Warrant & Notice of Appearance',
    oldAct: 'CrPC, 1973',
    oldSection: 'Sec. 41 & Sec. 41A',
    oldTextSummaryKn: '7 ವರ್ಷದೊಳಗಿನ ಶಿಕ್ಷೆಯ ಅಪರಾಧಗಳಲ್ಲಿ ಲಿಖಿತ ಕಾರಣವಿಲ್ಲದೆ ಬಂಧನವಿಲ್ಲ; ಕಲಂ 41A ಅಡಿ ಹಾಜರಾತಿ ನೋಟಿಸ್.',
    oldTextSummaryEn: 'Barred automatic arrest for offences up to 7 years without recorded reasons; Sec. 41A governed notice of appearance.',
    newAct: 'BNSS, 2023',
    newSection: 'Sec. 35(1) to 35(7)',
    newTextSummaryKn: 'CrPC 41 ಮತ್ತು 41A ಎರಡನ್ನೂ ಒಂದೇ ಕಲಂ 35 ರಲ್ಲಿ ವಿಲೀನಗೊಳಿಸಲಾಗಿದೆ; ಹೊಸ ಉಪ-ಕಲಂ 35(7) ಅಡಿ 3 ವರ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ ಶಿಕ್ಷೆಯ ಅಪರಾಧದಲ್ಲಿ ಅಶಕ್ತರು ಅಥವಾ 60+ ವಯಸ್ಸಿನವರ ಬಂಧನಕ್ಕೆ DSP ಪೂರ್ವಾನುಮತಿ ಕಡ್ಡಾಯ.',
    newTextSummaryEn: 'Merges Secs. 41 and 41A into Sec. 35; new Sec. 35(7) requires prior DSP permission before arresting an infirm person or anyone above 60 for offences punishable with less than 3 years.',
    keyShiftKn: '60 ವರ್ಷ ಮೇಲ್ಪಟ್ಟವರು/ಅಶಕ್ತರಿಗೆ ಕಲಂ 35(7) ರಡಿ ಹೊಸ ರಕ್ಷಣಾ ಕವಚ ಸೇರ್ಪಡೆ.',
    keyShiftEn: 'Adds Sec. 35(7) safeguard for infirm or 60+ individuals in minor offences (<3 years).',
    examTakeawayKn: 'Arnesh Kumar v. State of Bihar (2014) ಮಾರ್ಗಸೂಚಿಗಳು ಈಗ BNSS Sec. 35(1)(b) ಮತ್ತು 35(3) ರಲ್ಲಿ ಮುಂದುವರಿದಿವೆ.',
    examTakeawayEn: 'Arnesh Kumar (2014) anti-arbitrary arrest safeguards map directly to BNSS Sec. 35(1)(b) and Sec. 35(3).',
    effectiveDate: '2024-07-01',
    officialUrl: URL_BNSS,
    lastVerifiedDate: STUDENT_HUB_VERIFIED_DATE
  },
  {
    id: 'cmp-electronic',
    category: 'evidence',
    topicKn: 'ಎಲೆಕ್ಟ್ರಾನಿಕ್ ದಾಖಲೆಗಳ ಸಾಕ್ಷ್ಯ ಸ್ವೀಕಾರಾರ್ಹತೆ ಮತ್ತು ಶೆಡ್ಯೂಲ್',
    topicEn: 'Admissibility of Electronic Records & Certificate',
    oldAct: 'IEA, 1872',
    oldSection: 'Sec. 65B',
    oldTextSummaryKn: 'ಕಂಪ್ಯೂಟರ್ ಔಟ್‌ಪುಟ್ ದ್ವಿತೀಯ ಸಾಕ್ಷ್ಯಕ್ಕೆ ಕಲಂ 65B(4) ಪ್ರಮಾಣಪತ್ರ ಕಡ್ಡಾಯ; ನಿಗದಿತ ಶೆಡ್ಯೂಲ್ ನಮೂನೆ ಅಥವಾ ಹ್ಯಾಶ್ ಮೌಲ್ಯ ಕಾಯ್ದೆಯಲ್ಲಿ ಇರಲಿಲ್ಲ.',
    oldTextSummaryEn: 'Required Sec. 65B(4) certificate for computer output; did not include a statutory Schedule format or hash-value field.',
    newAct: 'BSA, 2023',
    newSection: 'Sec. 63 & Schedule (Part A & Part B)',
    newTextSummaryKn: 'ಸೆಮಿಕಂಡಕ್ಟರ್ ಮೆಮೊರಿ, ಸರ್ವರ್, ಕ್ಲೌಡ್ ಮತ್ತು ಸಂವಹನ ಸಾಧನಗಳನ್ನೂ ಒಳಗೊಂಡಿದೆ; ಶೆಡ್ಯೂಲ್‌ನಲ್ಲಿ Part A (ಪಕ್ಷಗಾರ/ನಿರ್ವಾಹಕ) ಮತ್ತು Part B (ತಜ್ಞರ ದೃಢೀಕರಣ) ಹಾಗೂ ಹ್ಯಾಶ್ ಮೌಲ್ಯದ ನಮೂನೆ ಕಡ್ಡಾಯ.',
    newTextSummaryEn: 'Expands to semiconductor memory and communication devices; mandates statutory Schedule Part A (party/in-charge) + Part B (expert) including cryptographic hash value.',
    keyShiftKn: 'ಮೊದಲ ಬಾರಿಗೆ ಶಾಸನಬದ್ಧ ದ್ವಿ-ಭಾಗ ಪ್ರಮಾಣಪತ್ರ (Part A + Part B) ಮತ್ತು ಹ್ಯಾಶ್ ಮೌಲ್ಯ ನಮೂನೆ ಕಡ್ಡಾಯವಾಗಿದೆ.',
    keyShiftEn: 'Introduces mandatory statutory two-part Schedule certificate (Part A + Part B) with hash value details.',
    examTakeawayKn: 'ಕೇವಲ SHA-256 ಹ್ಯಾಶ್ ತೆಗೆಯುವುದರಿಂದ ಸಾಕ್ಷ್ಯ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಸ್ವೀಕಾರಾರ್ಹವಾಗುವುದಿಲ್ಲ — BSA Sec. 63(4) ಮತ್ತು Schedule Part A/B ಪಾಲನೆ ಅತ್ಯಗತ್ಯ.',
    examTakeawayEn: 'Hash generation alone does not make an exhibit admissible; compliance with BSA Sec. 63(4) and Schedule Part A/B is mandatory.',
    effectiveDate: '2024-07-01',
    officialUrl: URL_BSA,
    lastVerifiedDate: STUDENT_HUB_VERIFIED_DATE
  },
  {
    id: 'cmp-confession',
    category: 'evidence',
    topicKn: 'ಪೊಲೀಸರ ಮುಂದೆ ತಪ್ಪೊಪ್ಪಿಗೆ ಮತ್ತು ವಸ್ತು ಪತ್ತೆ (Discovery)',
    topicEn: 'Confession to Police & Discovery Fact',
    oldAct: 'IEA, 1872',
    oldSection: 'Sec. 25, 26 & 27',
    oldTextSummaryKn: 'ಪೊಲೀಸರ ಮುಂದೆ ಮಾಡಿದ ತಪ್ಪೊಪ್ಪಿಗೆ (Sec. 25) ಮತ್ತು ಪೊಲೀಸ್ ಕಸ್ಟಡಿ ತಪ್ಪೊಪ್ಪಿಗೆ (Sec. 26) ಸಾಕ್ಷ್ಯವಲ್ಲ; ಆದರೆ ಮಾಹಿತಿಯಿಂದ ಹೊಸ ವಸ್ತು/ಸಂಗತಿ ಪತ್ತೆಯಾದ ಭಾಗ ಮಾತ್ರ Sec. 27 ಅಡಿ ಸ್ವೀಕಾರಾರ್ಹ.',
    oldTextSummaryEn: 'Barred confessions to police (Sec. 25) and in police custody (Sec. 26), with discovery exception in Sec. 27.',
    newAct: 'BSA, 2023',
    newSection: 'Sec. 23(1), 23(2) & Proviso',
    newTextSummaryKn: 'ಹಳೆಯ Sec. 25, 26 ಮತ್ತು 27 ಮೂರನ್ನೂ ಒಂದೇ ಕಲಂ 23 ರಲ್ಲಿ ವಿಲೀನಗೊಳಿಸಲಾಗಿದೆ; ಮೂಲ ಸಾಕ್ಷ್ಯ ತತ್ವ ಯಥಾಸ್ಥಿತಿಯಲ್ಲಿದೆ.',
    newTextSummaryEn: 'Merges former Secs. 25, 26, and 27 into a single Sec. 23 with the discovery rule as the Proviso to Sec. 23(2).',
    keyShiftKn: 'ಮೂರು ಪ್ರತ್ಯೇಕ ಕಲಂಗಳು ಒಂದೇ ಕಲಂ 23 ರೊಳಗೆ ಸಂಯೋಜನೆಗೊಂಡಿವೆ; ಕಾನೂನಿನ ರಕ್ಷಣೆ ಬದಲಾಗಿಲ್ಲ.',
    keyShiftEn: 'Structural consolidation of three sections into Sec. 23 while retaining substantive safeguards.',
    examTakeawayKn: 'ಪರೀಕ್ಷೆಗಳಲ್ಲಿ "Pulukuri Kottaya v. Emperor (1947)" ತತ್ವವನ್ನು ಈಗ BSA Sec. 23(2) Proviso ಗೆ ಜೋಡಿಸಿ ಉಲ್ಲೇಖಿಸಬೇಕು.',
    examTakeawayEn: 'Link Pulukuri Kottaya (1947) discovery doctrine directly to the Proviso to BSA Sec. 23(2).',
    effectiveDate: '2024-07-01',
    officialUrl: URL_BSA,
    lastVerifiedDate: STUDENT_HUB_VERIFIED_DATE
  },
  {
    id: 'cmp-dying',
    category: 'evidence',
    topicKn: 'ಮರಣಪೂರ್ವ ಹೇಳಿಕೆ (Dying Declaration)',
    topicEn: 'Dying Declaration',
    oldAct: 'IEA, 1872',
    oldSection: 'Sec. 32(1)',
    oldTextSummaryKn: 'ಮರಣ ಹೊಂದಿದ ವ್ಯಕ್ತಿ ತನ್ನ ಸಾವಿನ ಕಾರಣ ಅಥವಾ ಸಂದರ್ಭಗಳ ಬಗ್ಗೆ ನೀಡಿದ ಹೇಳಿಕೆ ಪ್ರಸ್ತುತ (relevant) ಸಾಕ್ಷ್ಯವಾಗಿತ್ತು.',
    oldTextSummaryEn: 'Statement of a deceased person as to the cause of death or circumstances of the transaction resulting in death was relevant under Sec. 32(1).',
    newAct: 'BSA, 2023',
    newSection: 'Sec. 26(a)',
    newTextSummaryKn: 'ಕಲಂ 26(a) ರಲ್ಲಿ ಮರಣಪೂರ್ವ ಹೇಳಿಕೆಯ ನಿಯಮವನ್ನು ಮುಂದುವರಿಸಲಾಗಿದೆ; ಹೇಳಿಕೆ ನೀಡುವಾಗ ಸಾವಿನ ನಿರೀಕ್ಷೆ ಇರಲೇಬೇಕೆಂದಿಲ್ಲ ಎಂಬ ಭಾರತೀಯ ಕಾನೂನಿನ ವಿಶೇಷತೆ ಉಳಿದಿದೆ.',
    newTextSummaryEn: 'Retained in Sec. 26(a); unlike English law, Indian law does not require the declarant to be under immediate expectation of death.',
    keyShiftKn: 'ಕಲಂ ಸಂಖ್ಯೆ IEA 32(1) ರಿಂದ BSA 26(a) ಕ್ಕೆ ಬದಲಾಗಿದೆ; ಮೂಲ ತತ್ವ ಯಥಾಸ್ಥಿತಿ.',
    keyShiftEn: 'Renumbered from IEA Sec. 32(1) to BSA Sec. 26(a) without altering substantive law.',
    examTakeawayKn: 'Pakala Narayana Swami (1939) ಮತ್ತು Khushal Rao (1958) ತೀರ್ಪುಗಳು BSA Sec. 26(a) ಗೂ ಅನ್ವಯಿಸುತ್ತವೆ.',
    examTakeawayEn: 'Pakala Narayana Swami (1939) and Khushal Rao (1958) principles continue to govern BSA Sec. 26(a).',
    effectiveDate: '2024-07-01',
    officialUrl: URL_BSA,
    lastVerifiedDate: STUDENT_HUB_VERIFIED_DATE
  }
];

export const GUIDED_CASE_BRIEFS: GuidedCaseBrief[] = [
  {
    id: 'case-kesavananda',
    category: 'constitutional',
    caseName: 'Kesavananda Bharati v. State of Kerala',
    citation: '(1973) 4 SCC 225',
    bench: '13-Judge Constitution Bench (7:6 Majority)',
    year: 1973,
    titleKn: 'ಸಂವಿಧಾನದ ಮೂಲ ರಚನಾ ಸಿದ್ಧಾಂತ (Basic Structure Doctrine)',
    statutoryLinkLabel: 'India.gov.in — Constitution of India',
    officialUrl: URL_CONSTITUTION,
    factsKn: 'ಕೇರಳ ಭೂಸುಧಾರಣಾ ಕಾಯ್ದೆಗಳನ್ನು ಪ್ರಶ್ನಿಸಿ ಎಡನೀರು ಮಠದ ಶ್ರೀ ಕೇಶವಾನಂದ ಭಾರತಿ ಅವರು ರಿಟ್ ಅರ್ಜಿ ಸಲ್ಲಿಸಿದರು. ಇದೇ ಸಂದರ್ಭದಲ್ಲಿ 24, 25 ಮತ್ತು 29ನೇ ಸಂವಿಧಾನ ತಿದ್ದುಪಡಿಗಳ ಸಿಂಧುತ್ವ ಮತ್ತು ಸಂಸತ್ತಿನ ತಿದ್ದುಪಡಿ ಅಧಿಕಾರದ (Art. 368) ಮಿತಿ ಪ್ರಶ್ನೆಯಾಯಿತು.',
    factsEn: 'Swami Kesavananda Bharati challenged Kerala land reform laws and the 24th, 25th, and 29th Constitutional Amendments, raising the scope of Parliament’s amending power under Article 368.',
    issuesKn: [
      'ಸಂವಿಧಾನದ ವಿಧಿ 368 ರ ಅಡಿ ಸಂಸತ್ತಿಗೆ ಮೂಲಭೂತ ಹಕ್ಕುಗಳನ್ನೂ ಸೇರಿದಂತೆ ಇಡೀ ಸಂವಿಧಾನವನ್ನು ತಿದ್ದುಪಡಿ ಮಾಡುವ ಅಪರಿಮಿತ ಅಧಿಕಾರವಿದೆಯೇ?',
      'Golaknath (1967) ತೀರ್ಪು ಸರಿಯಾಗಿದೆಯೇ?'
    ],
    issuesEn: [
      'Does Parliament hold unlimited power under Article 368 to amend any part of the Constitution, including Fundamental Rights?',
      'Was the earlier ruling in Golaknath (1967) correctly decided?'
    ],
    ratioKn: 'ಸಂಸತ್ತು ವಿಧಿ 368 ರ ಅಡಿ ಮೂಲಭೂತ ಹಕ್ಕುಗಳನ್ನೂ ಒಳಗೊಂಡಂತೆ ಸಂವಿಧಾನದ ಯಾವುದೇ ಭಾಗವನ್ನು ತಿದ್ದುಪಡಿ ಮಾಡಬಹುದು, ಆದರೆ ಸಂವಿಧಾನದ "ಮೂಲ ರಚನೆಯನ್ನು" (Basic Structure) ನಾಶಪಡಿಸುವಂತಿಲ್ಲ ಅಥವಾ ಬದಲಾಯಿಸುವಂತಿಲ್ಲ.',
    ratioEn: 'Parliament may amend any part of the Constitution including Fundamental Rights under Article 368, but it cannot alter or destroy the "Basic Structure" of the Constitution.',
    obiterNoteKn: 'ನ್ಯಾಯಮೂರ್ತಿಗಳು ಪಟ್ಟಿ ಮಾಡಿದ ಮೂಲ ರಚನೆಯ ಉದಾಹರಣೆಗಳು (ಸಂವಿಧಾನದ ಸರ್ವೋಚ್ಚತೆ, ನ್ಯಾಯಾಂಗ ವಿಮರ್ಶೆ, ಒಕ್ಕೂಟ ವ್ಯವಸ್ಥೆ, ಜಾತ್ಯತೀತತೆ) ಅಂತಿಮ ಪಟ್ಟಿಯಲ್ಲ — ಅವು ಭವಿಷ್ಯದ ಪ್ರಕರಣಗಳಿಗೆ ಮಾರ್ಗದರ್ಶಿ.',
    obiterNoteEn: 'Illustrative lists of basic features given by individual judges (judicial review, federalism, supremacy of Constitution) are non-exhaustive guides, not a closed catalogue.',
    holdingKn: 'Golaknath ತೀರ್ಪನ್ನು ರದ್ದುಪಡಿಸಲಾಯಿತು; 24ನೇ ತಿದ್ದುಪಡಿ ಸಿಂಧು ಎಂದು ಘೋಷಿಸಿ, 25ನೇ ತಿದ್ದುಪಡಿಯಲ್ಲಿ ನ್ಯಾಯಾಂಗ ವಿಮರ್ಶೆಯನ್ನು ತೆಗೆದುಹಾಕಿದ್ದ ಭಾಗವನ್ನು ಅಸಂವಿಧಾನಿಕ ಎಂದು ರದ್ದುಗೊಳಿಸಲಾಯಿತು.',
    holdingEn: 'Overruled Golaknath; upheld the 24th Amendment; struck down the portion of the 25th Amendment that excluded judicial review.',
    currentRelevanceKn: 'ಭಾರತೀಯ ಸಾಂವಿಧಾನಿಕ ಕಾನೂನಿನ ಅಡಿಪಾಯ — ಯಾವುದೇ ಸಂವಿಧಾನ ತಿದ್ದುಪಡಿಯನ್ನು ನ್ಯಾಯಾಂಗ ವಿಮರ್ಶೆಗೆ ಒಳಪಡಿಸಲು ಈ ತೀರ್ಪೇ ಪ್ರಧಾನ ಆಧಾರ.',
    currentRelevanceEn: 'Cornerstone of Indian constitutional law governing judicial review of all constitutional amendments.',
    lastVerifiedDate: STUDENT_HUB_VERIFIED_DATE
  },
  {
    id: 'case-maneka',
    category: 'constitutional',
    caseName: 'Maneka Gandhi v. Union of India',
    citation: '(1978) 1 SCC 248',
    bench: '7-Judge Constitution Bench',
    year: 1978,
    titleKn: 'ವಿಧಿ 21 ರ ವಿಸ್ತರಣೆ ಮತ್ತು "ಸುವರ್ಣ ತ್ರಿಕೋನ" (Golden Triangle)',
    statutoryLinkLabel: 'India Code — The Passports Act, 1967 (Sec. 10)',
    officialUrl: URL_PASSPORTS,
    factsKn: 'ಪಾಸ್‌ಪೋರ್ಟ್ ಕಾಯ್ದೆ 1967 ರ ಕಲಂ 10(3)(c) ಅಡಿ ಯಾವುದೇ ಕಾರಣ ನೀಡದೆ ಮತ್ತು ವಿಚಾರಣೆಗೆ ಅವಕಾಶ ಕೊಡದೆ ಅರ್ಜಿದಾರರ ಪಾಸ್‌ಪೋರ್ಟ್ ಮುಟ್ಟುಗೋಲು ಹಾಕಿಕೊಳ್ಳಲಾಯಿತು.',
    factsEn: 'The petitioner’s passport was impounded under Sec. 10(3)(c) of the Passports Act, 1967 without furnishing reasons or providing a hearing.',
    issuesKn: [
      'ವಿಧಿ 21 ರಲ್ಲಿರುವ "ಕಾನೂನಿನಿಂದ ಸ್ಥಾಪಿತವಾದ ಕಾರ್ಯವಿಧಾನ" (Procedure established by law) ಕೇವಲ ಯಾವುದೋ ಕಾಯ್ದೆಯಿದ್ದರೆ ಸಾಕೇ, ಅಥವಾ ಅದು ನ್ಯಾಯೋಚಿತವಾಗಿರಬೇಕೇ?',
      'ವಿಧಿ 14, 19 ಮತ್ತು 21 ಪರಸ್ಪರ ಸ್ವತಂತ್ರವೇ ಅಥವಾ ಸಂಬಂಧಿತವೇ?'
    ],
    issuesEn: [
      'Must "procedure established by law" under Article 21 be fair, just, and reasonable rather than arbitrary?',
      'Are Articles 14, 19, and 21 mutually exclusive or interconnected?'
    ],
    ratioKn: 'ವೈಯಕ್ತಿಕ ಸ್ವಾತಂತ್ರ್ಯವನ್ನು ಕಸಿಯುವ ಯಾವುದೇ ಕಾನೂನು ಕಾರ್ಯವಿಧಾನವು ನ್ಯಾಯೋಚಿತ, ನಿಷ್ಪಕ್ಷಪಾತ ಮತ್ತು ತರ್ಕಬದ್ಧವಾಗಿರಬೇಕು (just, fair, and reasonable); ವಿಧಿ 14, 19 ಮತ್ತು 21 ಒಂದಕ್ಕೊಂದು ಬೆಸೆದುಕೊಂಡಿವೆ.',
    ratioEn: 'Any procedure depriving life or personal liberty under Article 21 must be just, fair, and reasonable—not fanciful or arbitrary—and must satisfy the interconnected tests of Articles 14, 19, and 21.',
    obiterNoteKn: 'ಪಾಸ್‌ಪೋರ್ಟ್ ಪಡೆಯುವ ಹಕ್ಕು ಹಾಗೂ ವಿದೇಶ ಪ್ರಯಾಣದ ಸಾಮಾಜಿಕ ಮಹತ್ವದ ಕುರಿತ ವಿಸ್ತೃತ ತಾತ್ವಿಕ ಚರ್ಚೆಗಳು ಪೂರಕ ಅಭಿಪ್ರಾಯಗಳಾಗಿವೆ.',
    obiterNoteEn: 'Broader philosophical reflections on the value of international travel and human personality serve as persuasive context.',
    holdingKn: 'A.K. Gopalan (1950) ನ ಸಂಕುಚಿತ ವ್ಯಾಖ್ಯಾನವನ್ನು ತಿರಸ್ಕರಿಸಲಾಯಿತು; ಪಾಸ್‌ಪೋರ್ಟ್ ಕಾಯ್ದೆ ಕಲಂ 10(3)(c) ಅನ್ನು ರದ್ದುಪಡಿಸದೆ, ಅದರಲ್ಲಿ ನೈಸರ್ಗಿಕ ನ್ಯಾಯದ (ತುರ್ತು ಸಂದರ್ಭದಲ್ಲಿ ಆದೇಶೋತ್ತರ ವಿಚಾರಣೆ) ಪಾಲನೆ ಕಡ್ಡಾಯವೆಂದು ಓದಿಕೊಳ್ಳಲಾಯಿತು.',
    holdingEn: 'Rejected the narrow A.K. Gopalan (1950) view; upheld Sec. 10(3)(c) of the Passports Act, 1967 by reading principles of natural justice (including post-decisional hearing in urgent cases) into it.',
    currentRelevanceKn: 'ಗೌಪ್ಯತೆ, ತ್ವರಿತ ವಿಚಾರಣೆ, ಉಚಿತ ಕಾನೂನು ನೆರವು ಮತ್ತು ಮಾನವ ಘನತೆಯ ಎಲ್ಲಾ ಹಕ್ಕುಗಳು ಇದೇ ತೀರ್ಪಿನಿಂದ ವಿಧಿ 21 ರೊಳಗೆ ವಿಕಸನಗೊಂಡಿವೆ.',
    currentRelevanceEn: 'Foundation for modern Article 21 jurisprudence including privacy, speedy trial, and substantive due process.',
    lastVerifiedDate: STUDENT_HUB_VERIFIED_DATE
  },
  {
    id: 'case-puttaswamy',
    category: 'constitutional',
    caseName: 'Justice K.S. Puttaswamy (Retd.) v. Union of India',
    citation: '(2017) 10 SCC 1',
    bench: '9-Judge Constitution Bench (Unanimous)',
    year: 2017,
    titleKn: 'ಗೌಪ್ಯತೆಯ ಹಕ್ಕು ಮೂಲಭೂತ ಹಕ್ಕು (Right to Privacy)',
    statutoryLinkLabel: 'India Code — DPDP Act, 2023 (Data Privacy)',
    officialUrl: URL_DPDP,
    factsKn: 'ಆಧಾರ್ ಯೋಜನೆಯ ಬಯೋಮೆಟ್ರಿಕ್ ದತ್ತಾಂಶ ಸಂಗ್ರಹಣೆಯನ್ನು ಪ್ರಶ್ನಿಸಿದ ಅರ್ಜಿಗಳಲ್ಲಿ, ಭಾರತೀಯ ಸಂವಿಧಾನದಲ್ಲಿ ಗೌಪ್ಯತೆಯು ಮೂಲಭೂತ ಹಕ್ಕೇ ಎಂಬ ಪ್ರಶ್ನೆಯನ್ನು 9 ನ್ಯಾಯಮೂರ್ತಿಗಳ ಪೀಠಕ್ಕೆ ವಹಿಸಲಾಯಿತು.',
    factsEn: 'In challenges to biometric data collection under Aadhaar, a 9-judge bench was constituted to settle whether the Constitution guarantees a fundamental Right to Privacy.',
    issuesKn: [
      'ಗೌಪ್ಯತೆಯ ಹಕ್ಕು (Right to Privacy) ಸಂವಿಧಾನದ ವಿಧಿ 21 ರ ಅಂತರ್ಗತ ಮೂಲಭೂತ ಹಕ್ಕೇ?',
      'M.P. Sharma (1954) ಮತ್ತು Kharak Singh (AIR 1963 SC 1295) ತೀರ್ಪುಗಳು ಸರಿಯೇ?'
    ],
    issuesEn: [
      'Is the Right to Privacy an intrinsic fundamental right under Article 21 and Part III?',
      'Were M.P. Sharma (1954) and Kharak Singh (AIR 1963 SC 1295) rightly decided?'
    ],
    ratioKn: 'ಗೌಪ್ಯತೆಯ ಹಕ್ಕು ವಿಧಿ 21 ರ ಜೀವನ ಮತ್ತು ವೈಯಕ್ತಿಕ ಸ್ವಾತಂತ್ರ್ಯದ ಅವಿಭಾಜ್ಯ ಅಂಗ. ಇದರ ಮೇಲಿನ ಯಾವುದೇ ಸರ್ಕಾರಿ ನಿರ್ಬಂಧವು ಕಾನೂನುಬದ್ಧತೆ, ನ್ಯಾಯಸಮ್ಮತ ಗುರಿ ಮತ್ತು ಅನುಪಾತೀಯತೆ (Proportionality) ಎಂಬ ಮೂರು ಪರೀಕ್ಷೆಗಳಲ್ಲಿ ಉತ್ತೀರ್ಣವಾಗಬೇಕು.',
    ratioEn: 'Right to Privacy is an intrinsic part of Article 21 and Part III; any state intrusion must satisfy a three-fold test of legality, legitimate state aim, and proportionality.',
    obiterNoteKn: 'ಮಾಹಿತಿ ಗೌಪ್ಯತೆಗೆ (Informational Privacy) ಬಲವಾದ ದತ್ತಾಂಶ ಸಂರಕ್ಷಣಾ ಕಾಯ್ದೆ ತರಬೇಕೆಂಬ ನ್ಯಾಯಾಲಯದ ಸಲಹೆ ಶಾಸಕಾಂಗಕ್ಕೆ ಮಾರ್ಗದರ್ಶಿಯಾಗಿತ್ತು (ಇದರ ಪರಿಣಾಮವೇ DPDP Act, 2023).',
    obiterNoteEn: 'Judicial recommendations urging Parliament to enact a comprehensive data protection regime guided the eventual DPDP Act, 2023.',
    holdingKn: 'M.P. Sharma ಮತ್ತು Kharak Singh ತೀರ್ಪುಗಳನ್ನು ರದ್ದುಗೊಳಿಸಿ, ಗೌಪ್ಯತೆಯನ್ನು ಸರ್ವಾನುಮತದಿಂದ ಮೂಲಭೂತ ಹಕ್ಕು ಎಂದು ಘೋಷಿಸಲಾಯಿತು.',
    holdingEn: 'Unanimously overruled M.P. Sharma and Kharak Singh to the extent they held privacy is not a fundamental right.',
    currentRelevanceKn: 'ಡಿಜಿಟಲ್ ದತ್ತಾಂಶ ಗೌಪ್ಯತೆ, DPDP Act 2023 & Rules 2025 ಮತ್ತು ಸ್ಥಳೀಯ ಎನ್‌ಕ್ರಿಪ್ಟೆಡ್ ವಾಲ್ಟ್ ತತ್ವಗಳ ಮೂಲ ಸಾಂವಿಧಾನಿಕ ಆಧಾರ.',
    currentRelevanceEn: 'Direct constitutional anchor for DPDP Act 2023 & Rules 2025 and privacy-by-design systems.',
    lastVerifiedDate: STUDENT_HUB_VERIFIED_DATE
  },
  {
    id: 'case-lalita',
    category: 'criminal',
    caseName: 'Lalita Kumari v. Govt. of Uttar Pradesh',
    citation: '(2014) 2 SCC 1',
    bench: '5-Judge Constitution Bench',
    year: 2014,
    titleKn: 'ಸಂಜ್ಞೇಯ ಅಪರಾಧದಲ್ಲಿ ಕಡ್ಡಾಯ FIR ದಾಖಲು',
    statutoryLinkLabel: 'India Code — BNSS, 2023 (Sec. 173)',
    officialUrl: URL_BNSS,
    factsKn: 'ಅಪ್ರಾಪ್ತ ಬಾಲಕಿಯ ಅಪಹರಣದ ದೂರು ನೀಡಿದರೂ ಪೊಲೀಸರು FIR ದಾಖಲಿಸಲು ವಿಳಂಬ ಮಾಡಿದ್ದನ್ನು ಪ್ರಶ್ನಿಸಿ ಸುಪ್ರೀಂ ಕೋರ್ಟ್‌ನಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಲಾಗಿತ್ತು.',
    factsEn: 'Police delayed registering an FIR despite a written report disclosing the kidnapping of a minor, raising whether FIR registration is mandatory or discretionary.',
    issuesKn: [
      'ದೂರಿನಲ್ಲಿ ಸಂಜ್ಞೇಯ ಅಪರಾಧ (Cognizable Offence) ಕಂಡುಬಂದರೆ ಪೊಲೀಸರು FIR ದಾಖಲಿಸುವುದು ಕಡ್ಡಾಯವೇ, ಅಥವಾ ಮೊದಲು ಪ್ರಾಥಮಿಕ ವಿಚಾರಣೆ ನಡೆಸಬಹುದೇ?'
    ],
    issuesEn: [
      'Is a police officer bound to register an FIR upon receiving information disclosing a cognizable offence, or can they conduct a preliminary inquiry first?'
    ],
    ratioKn: 'ಮಾಹಿತಿಯು ಸಂಜ್ಞೇಯ ಅಪರಾಧವನ್ನು ತೋರಿಸಿದರೆ FIR ದಾಖಲು ಕಡ್ಡಾಯ; ಪ್ರಾಥಮಿಕ ವಿಚಾರಣೆಯು ಕೇವಲ ದೂರಿನಲ್ಲಿ ಸಂಜ್ಞೇಯ ಅಪರಾಧ ಇದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಲು ಮಾತ್ರ (ವೈವಾಹಿಕ, ವಾಣಿಜ್ಯ, ವೈದ್ಯಕೀಯ ನಿರ್ಲಕ್ಷ್ಯ, ಭ್ರಷ್ಟಾಚಾರ ಹಾಗೂ ಅಸಹಜ ವಿಳಂಬ ಪ್ರಕರಣಗಳಲ್ಲಿ) ಸೀಮಿತ.',
    ratioEn: 'Registration of FIR is mandatory if information discloses a cognizable offence; preliminary inquiry is permissible only to ascertain whether a cognizable offence is disclosed in limited categories (matrimonial, commercial, medical negligence, corruption, abnormal delay).',
    obiterNoteKn: 'ಜನರಲ್ ಡೈರಿ (GD) ನಮೂದುಗಳ ಪಾರದರ್ಶಕತೆ ಮತ್ತು ಪೊಲೀಸ್ ಠಾಣೆಗಳ ಆಡಳಿತಾತ್ಮಕ ಶಿಸ್ತಿನ ಬಗೆಗಿನ ಹೆಚ್ಚುವರಿ ಸಲಹೆಗಳು.',
    obiterNoteEn: 'Administrative observations on maintaining transparent General Diary records.',
    holdingKn: 'FIR ದಾಖಲಿಸಲು ನಿರಾಕರಿಸುವ ತಪ್ಪಿತಸ್ಥ ಅಧಿಕಾರಿಗಳ ವಿರುದ್ಧ ಶಿಸ್ತು ಕ್ರಮ ಕೈಗೊಳ್ಳಬೇಕೆಂದು ನಿರ್ದೇಶಿಸಿತು.',
    holdingEn: 'Directed strict adherence to mandatory FIR registration and disciplinary action against erring officers.',
    currentRelevanceKn: 'BNSS, 2023 ರ ಕಲಂ 173(1) ಮತ್ತು 173(3) (3–7 ವರ್ಷ ಶಿಕ್ಷೆಯ ಪ್ರಕರಣಗಳಲ್ಲಿ 14 ದಿನದ DSP-ಅನುಮೋದಿತ ಪ್ರಾಥಮಿಕ ವಿಚಾರಣೆ) ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಈ ತೀರ್ಪು ಕಡ್ಡಾಯ ಓದು.',
    currentRelevanceEn: 'Essential companion to BNSS Sec. 173(1) & 173(3) on mandatory FIR and statutory preliminary inquiry.',
    lastVerifiedDate: STUDENT_HUB_VERIFIED_DATE
  },
  {
    id: 'case-arjun',
    category: 'evidence',
    caseName: 'Arjun Panditrao Khotkar v. Kailash Kushanrao Gorantyal',
    citation: '(2020) 7 SCC 1',
    bench: '3-Judge Bench',
    year: 2020,
    titleKn: 'ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಸಾಕ್ಷ್ಯಕ್ಕೆ ಕಡ್ಡಾಯ ಪ್ರಮಾಣಪತ್ರ (Sec. 65B → BSA Sec. 63)',
    statutoryLinkLabel: 'India Code — BSA, 2023 (Sec. 63)',
    officialUrl: URL_BSA,
    factsKn: 'ಚುನಾವಣಾ ಅರ್ಜಿಯಲ್ಲಿ ನಾಮಪತ್ರ ಸಲ್ಲಿಕೆಯ CCTV ವೀಡಿಯೊ ಸಿಡಿಗಳನ್ನು ಪ್ರಮಾಣಪತ್ರವಿಲ್ಲದೆ ಸಾಕ್ಷ್ಯವಾಗಿ ಪರಿಗಣಿಸಬಹುದೇ ಎಂಬ ವಿವಾದ ಸುಪ್ರೀಂ ಕೋರ್ಟ್ ಮುಂದೆ ಬಂತು.',
    factsEn: 'In an election petition, admissibility of CCTV video CDs produced without a statutory electronic evidence certificate came before the Supreme Court.',
    issuesKn: [
      'ದ್ವಿತೀಯ ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಸಾಕ್ಷ್ಯಕ್ಕೆ (CD/Printout/Screenshot) ಕಲಂ 65B(4) ಪ್ರಮಾಣಪತ್ರ ಕಡ್ಡಾಯವೇ (Mandatory) ಅಥವಾ ಐಚ್ಛಿಕವೇ?'
    ],
    issuesEn: [
      'Is a certificate under former Sec. 65B(4) IEA a mandatory condition precedent for admitting secondary electronic evidence?'
    ],
    ratioKn: 'ಮೂಲ ಸಾಧನವನ್ನೇ ನ್ಯಾಯಾಲಯಕ್ಕೆ ಹಾಜರುಪಡಿಸದಿದ್ದರೆ (ದ್ವಿತೀಯ ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಪ್ರತಿಗಳಿಗೆ) ಶಾಸನಬದ್ಧ ಪ್ರಮಾಣಪತ್ರ ಕಡ್ಡಾಯ; ಆದರೆ ಸಾಧನ ನಿಯಂತ್ರಣದಲ್ಲಿಲ್ಲದ ಪಕ್ಷಗಾರರು ಪ್ರಯತ್ನಿಸಿಯೂ ಪ್ರಮಾಣಪತ್ರ ಸಿಗದಿದ್ದರೆ ನ್ಯಾಯಾಲಯ ಸಮನ್ಸ್ ಮೂಲಕ ತರಿಸಬಹುದು.',
    ratioEn: 'A statutory certificate is a mandatory condition precedent for secondary electronic evidence (not required if the original device itself is produced); courts may summon the custodian if a party cannot obtain the certificate despite best efforts.',
    obiterNoteKn: 'ಟೆಲಿಕಾಂ ಕಂಪನಿಗಳು ಕರೆ ದಾಖಲೆಗಳನ್ನು (CDR) ಸಂರಕ್ಷಿಸುವ ಕುರಿತು ಸರ್ಕಾರಕ್ಕೆ ಸೂಕ್ತ ನಿಯಮ ರೂಪಿಸುವಂತೆ ನೀಡಿದ ಸಲಹೆಗಳು.',
    obiterNoteEn: 'Suggestions to frame rules for retention of Call Detail Records (CDRs) by telecom operators.',
    holdingKn: 'Shafhi Mohammad (2018) ತೀರ್ಪನ್ನು ರದ್ದುಗೊಳಿಸಿ Anvar P.V. (2014) ತತ್ವವನ್ನು ಮರುಸ್ಥಾಪಿಸಿತು.',
    holdingEn: 'Overruled Shafhi Mohammad (2018) and reaffirmed Anvar P.V. v. P.K. Basheer (2014) with clarifications.',
    currentRelevanceKn: 'ಜುಲೈ 1, 2024 ರಿಂದ ಜಾರಿಯಾಗಿರುವ BSA, 2023 ರ ಕಲಂ 63 ಮತ್ತು Schedule Part A / B (ಹ್ಯಾಶ್ ಮೌಲ್ಯ ಸಹಿತ) ಇದೇ ತೀರ್ಪಿನ ತತ್ವವನ್ನು ಶಾಸನಬದ್ಧಗೊಳಿಸಿದೆ.',
    currentRelevanceEn: 'Directly underpins BSA, 2023 Sec. 63 and the statutory Schedule Part A / B certificate.',
    lastVerifiedDate: STUDENT_HUB_VERIFIED_DATE
  },
  {
    id: 'case-modicements',
    category: 'commercial',
    caseName: 'Modi Cements Ltd. v. Kuchil Kumar Nandi',
    citation: '(1998) 3 SCC 249',
    bench: '3-Judge Bench',
    year: 1998,
    titleKn: 'ಚೆಕ್ "Stop Payment" ಸೂಚನೆಯೂ Sec. 138 NI Act ವ್ಯಾಪ್ತಿಗೆ ಬರುತ್ತದೆ',
    statutoryLinkLabel: 'India Code — NI Act, 1881 (Sec. 138)',
    officialUrl: URL_NI,
    factsKn: 'ಚೆಕ್ ನೀಡಿದ ನಂತರ ಡ್ರಾಯರ್ ಬ್ಯಾಂಕಿಗೆ "Stop Payment" ಸೂಚನೆ ನೀಡಿ ಚೆಕ್ ಬೌನ್ಸ್ ಆಗುವಂತೆ ಮಾಡಿದರು ಮತ್ತು ಇದು ಕಲಂ 138 ರ "ಖಾತೆಯಲ್ಲಿ ಹಣವಿಲ್ಲ" ಎಂಬ ವ್ಯಾಪ್ತಿಗೆ ಬರುವುದಿಲ್ಲ ಎಂದು ವಾದಿಸಿದರು.',
    factsEn: 'After issuing cheques, the drawer instructed the bank to stop payment and argued that dishonour on stop-payment grounds falls outside Sec. 138 of the NI Act, 1881.',
    issuesKn: [
      'ಬ್ಯಾಂಕಿಗೆ "Stop Payment" ಸೂಚನೆ ನೀಡಿ ಚೆಕ್ ತಿರಸ್ಕೃತವಾದರೆ ಕಲಂ 138 NI Act ಅಡಿ ಅಪರಾಧವಾಗುತ್ತದೆಯೇ?'
    ],
    issuesEn: [
      'Does dishonour of a cheque due to a "stop payment" instruction by the drawer attract Sec. 138 of the Negotiable Instruments Act, 1881?'
    ],
    ratioKn: 'ಚೆಕ್ ನೀಡಿದ ನಂತರ "Stop Payment" ಸೂಚನೆ ನೀಡಿದರೂ ಕಲಂ 138 ಮತ್ತು ಕಲಂ 139 ರ ಕಾನೂನುಬದ್ಧ ಸಾಲದ ಊಹೆ (Presumption) ಅನ್ವಯಿಸುತ್ತದೆ; ಕಾನೂನುಬದ್ಧ ಹೊಣೆಗಾರಿಕೆ ಇರಲಿಲ್ಲವೆಂದು ಸಾಬೀತುಪಡಿಸುವ ಹೊಣೆ ಆರೋಪಿಯ ಮೇಲಿರುತ್ತದೆ.',
    ratioEn: 'Dishonour due to a "stop payment" instruction attracts Sec. 138 and the statutory presumption under Sec. 139; the burden lies on the drawer to rebut liability at trial.',
    obiterNoteKn: 'ವಾಣಿಜ್ಯ ವ್ಯವಹಾರಗಳಲ್ಲಿ ಚೆಕ್‌ಗಳ ವಿಶ್ವಾಸಾರ್ಹತೆ ಕಾಪಾಡುವ ಶಾಸಕಾಂಗದ ಉದ್ದೇಶದ ಬಗೆಗಿನ ಸಾಮಾನ್ಯ ಅವಲೋಕನಗಳು.',
    obiterNoteEn: 'General observations on legislative intent to enhance credibility of commercial cheque transactions.',
    holdingKn: 'Electronics Trade & Technology Development Corp. (1996) ನ ವಿರುದ್ಧ ಅಭಿಪ್ರಾಯವನ್ನು ರದ್ದುಗೊಳಿಸಿ ದೂರು ವಿಚಾರಣೆಗೆ ಯೋಗ್ಯವೆಂದು ತೀರ್ಪು ನೀಡಿತು.',
    holdingEn: 'Overruled the narrower view in Electronics Trade & Technology Development Corp. (1996) and allowed prosecution to proceed.',
    currentRelevanceKn: 'ಇಂದಿಗೂ Sec. 138 ಚೆಕ್ ಬೌನ್ಸ್ ಪ್ರಕರಣಗಳಲ್ಲಿ "Stop Payment" ನೆಪವನ್ನು ತಡೆಯುವ ಪ್ರಮುಖ ಪೂರ್ವನಿದರ್ಶನ.',
    currentRelevanceEn: 'Remains leading authority preventing drawers from evading Sec. 138 liability via stop-payment memos.',
    lastVerifiedDate: STUDENT_HUB_VERIFIED_DATE
  }
];

export const RATIO_OBITER_DRILLS: RatioObiterDrill[] = [
  {
    id: 'drill-01',
    caseName: 'Kesavananda Bharati v. State of Kerala (1973)',
    citation: '(1973) 4 SCC 225',
    scenarioKn: 'ವಿಧಿ 368 ರ ಅಡಿ ಸಂಸತ್ತಿನ ಸಂವಿಧಾನ ತಿದ್ದುಪಡಿ ಅಧಿಕಾರದ ಮಿತಿಯನ್ನು ನಿರ್ಧರಿಸುವಾಗ ನ್ಯಾಯಾಲಯ ನೀಡಿದ ಪ್ರಧಾನ ತತ್ವ.',
    scenarioEn: 'Core principle laid down while deciding the scope of Parliament’s amending power under Article 368.',
    excerptKn: '“ವಿಧಿ 368 ರ ಅಡಿ ಸಂಸತ್ತು ಸಂವಿಧಾನದ ಯಾವುದೇ ಭಾಗವನ್ನು ತಿದ್ದುಪಡಿ ಮಾಡಬಹುದು, ಆದರೆ ಸಂವಿಧಾನದ ಮೂಲ ರಚನೆಯನ್ನು (Basic Structure) ನಾಶಪಡಿಸುವಂತಿಲ್ಲ.”',
    excerptEn: '“Article 368 empowers Parliament to amend any part of the Constitution, provided it does not alter or destroy its Basic Structure.”',
    correctType: 'ratio',
    explanationKn: 'ಇದು ಪ್ರಕರಣದ ಮುಖ್ಯ ಕಾನೂನು ಪ್ರಶ್ನೆಗೆ ನೇರ ಉತ್ತರವಾಗಿದ್ದು, ಮುಂದಿನ ಎಲ್ಲಾ ನ್ಯಾಯಾಲಯಗಳಿಗೆ ಬದ್ಧವಾಗಿರುವ Ratio Decidendi ಆಗಿದೆ.',
    explanationEn: 'This directly answers the central legal issue before the 13-judge bench and is binding Ratio Decidendi under Article 141.',
    officialUrl: URL_CONSTITUTION,
    lastVerifiedDate: STUDENT_HUB_VERIFIED_DATE
  },
  {
    id: 'drill-02',
    caseName: 'Justice K.S. Puttaswamy v. Union of India (2017)',
    citation: '(2017) 10 SCC 1',
    scenarioKn: 'ಗೌಪ್ಯತೆಯನ್ನು ಮೂಲಭೂತ ಹಕ್ಕು ಎಂದು ಘೋಷಿಸುವ ವೇಳೆ ನ್ಯಾಯಾಲಯವು ಸರ್ಕಾರಕ್ಕೆ ನೀಡಿದ ಶಾಸಕಾಂಗ ಸಲಹೆ.',
    scenarioEn: 'Legislative suggestion offered by the bench while upholding privacy as a fundamental right.',
    excerptKn: '“ಡಿಜಿಟಲ್ ಯುಗದಲ್ಲಿ ವೈಯಕ್ತಿಕ ದತ್ತಾಂಶ ರಕ್ಷಣೆಗಾಗಿ ಕೇಂದ್ರ ಸರ್ಕಾರವು ಸಮಗ್ರ ದತ್ತಾಂಶ ಸಂರಕ್ಷಣಾ ಕಾಯ್ದೆಯನ್ನು ಜಾರಿಗೆ ತರುವುದು ಸೂಕ್ತ.”',
    excerptEn: '“The Union Government would do well to enact a comprehensive statutory regime for data protection in the digital era.”',
    correctType: 'obiter',
    explanationKn: 'ಇದು ಪ್ರಕರಣದ ತೀರ್ಮಾನಕ್ಕೆ ಅತ್ಯಗತ್ಯವಾದ ಬದ್ಧ ನಿಯಮವಲ್ಲ, ಬದಲಾಗಿ ಶಾಸಕಾಂಗಕ್ಕೆ ನೀಡಿದ ಪೂರಕ ಸಲಹೆ (Obiter Dictum).',
    explanationEn: 'This is a persuasive recommendation to Parliament rather than the binding legal rule deciding the constitutional reference—making it Obiter Dictum.',
    officialUrl: URL_DPDP,
    lastVerifiedDate: STUDENT_HUB_VERIFIED_DATE
  },
  {
    id: 'drill-03',
    caseName: 'Arjun Panditrao Khotkar v. Kailash Kushanrao Gorantyal (2020)',
    citation: '(2020) 7 SCC 1',
    scenarioKn: 'ದ್ವಿತೀಯ ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಸಾಕ್ಷ್ಯಗಳ (CD/Printout) ಸ್ವೀಕಾರಾರ್ಹತೆ ಕುರಿತ ವಿವಾದದ ತೀರ್ಪು.',
    scenarioEn: 'Ruling resolving conflicting precedents on secondary electronic evidence certificates.',
    excerptKn: '“ಮೂಲ ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಸಾಧನವನ್ನು ಹಾಜರುಪಡಿಸದ ಸಂದರ್ಭದಲ್ಲಿ, ದ್ವಿತೀಯ ಎಲೆಕ್ಟ್ರಾನಿಕ್ ದಾಖಲೆಯ ಸ್ವೀಕಾರಾರ್ಹತೆಗೆ ಶಾಸನಬದ್ಧ ಪ್ರಮಾಣಪತ್ರವು ಕಡ್ಡಾಯ ಪೂರ್ವಷರತ್ತಾಗಿದೆ.”',
    excerptEn: '“Where the original device is not produced, the statutory certificate is a mandatory condition precedent to admissibility of secondary electronic evidence.”',
    correctType: 'ratio',
    explanationKn: 'ಚುನಾವಣಾ ಅರ್ಜಿಯ CCTV ಸಾಕ್ಷ್ಯ ಸ್ವೀಕರಿಸಬೇಕೇ ಬೇಡವೇ ಎಂಬ ಮೂಲ ಪ್ರಶ್ನೆಯನ್ನು ಇದೇ ನಿಯಮ ನಿರ್ಧರಿಸಿದ್ದರಿಂದ ಇದು Ratio Decidendi.',
    explanationEn: 'This exact legal rule determined the admissibility of the disputed CCTV CDs and overruled Shafhi Mohammad—hence Ratio Decidendi.',
    officialUrl: URL_BSA,
    lastVerifiedDate: STUDENT_HUB_VERIFIED_DATE
  },
  {
    id: 'drill-04',
    caseName: 'Arjun Panditrao Khotkar v. Kailash Kushanrao Gorantyal (2020)',
    citation: '(2020) 7 SCC 1',
    scenarioKn: 'ತೀರ್ಪಿನ ಕೊನೆಯಲ್ಲಿ ಟೆಲಿಕಾಂ ಕಂಪನಿಗಳ ದತ್ತಾಂಶ ಸಂಗ್ರಹಣೆ ಬಗ್ಗೆ ನ್ಯಾಯಪೀಠ ಮಾಡಿದ ಸಾಮಾನ್ಯ ಅವಲೋಕನ.',
    scenarioEn: 'General closing remark regarding retention of telecom records.',
    excerptKn: '“ತನಿಖೆಗಳಿಗೆ ಸಹಾಯಕವಾಗುವಂತೆ ಟೆಲಿಕಾಂ ಸೇವಾದಾರರು ಕರೆ ದಾಖಲೆಗಳನ್ನು (CDR) ನಿರ್ದಿಷ್ಟ ಅವಧಿಗೆ ಕಾಯ್ದಿರಿಸುವ ಕುರಿತು ಇಲಾಖೆ ಸೂಕ್ತ ನಿಯಮ ರೂಪಿಸಬೇಕು.”',
    excerptEn: '“Appropriate rules should be framed directing cellular companies and ISPs to maintain CDRs and relevant logs for a reasonable period.”',
    correctType: 'obiter',
    explanationKn: 'ಚುನಾವಣಾ CCTV ವಿವಾದವನ್ನು ತೀರ್ಮಾನಿಸಲು ಈ ನಿರ್ದೇಶನ ಅಗತ್ಯವಿರಲಿಲ್ಲ; ಇದು ಭವಿಷ್ಯದ ಸುಧಾರಣೆಗಾಗಿ ನೀಡಿದ Obiter Dictum.',
    explanationEn: 'Not necessary to decide the election CCTV dispute; it is an incidental policy observation (Obiter Dictum).',
    officialUrl: URL_BSA,
    lastVerifiedDate: STUDENT_HUB_VERIFIED_DATE
  },
  {
    id: 'drill-05',
    caseName: 'Lalita Kumari v. Govt. of Uttar Pradesh (2014)',
    citation: '(2014) 2 SCC 1',
    scenarioKn: 'ಪೊಲೀಸ್ ಠಾಣೆಯಲ್ಲಿ ಸಂಜ್ಞೇಯ ಅಪರಾಧದ ದೂರು ಬಂದಾಗ ಅಧಿಕಾರಿಯ ಕರ್ತವ್ಯ ಕುರಿತ ತೀರ್ಮಾನ.',
    scenarioEn: 'Decision on police duty upon receipt of information disclosing a cognizable offence.',
    excerptKn: '“ಮಾಹಿತಿಯು ಮೇಲ್ನೋಟಕ್ಕೆ ಸಂಜ್ಞೇಯ ಅಪರಾಧವನ್ನು ತೋರಿಸಿದರೆ FIR ದಾಖಲಿಸುವುದು ಕಡ್ಡಾಯ; ಆ ಹಂತದಲ್ಲಿ ಪ್ರಾಥಮಿಕ ವಿಚಾರಣೆಗೆ ಅವಕಾಶವಿಲ್ಲ.”',
    excerptEn: '“Registration of FIR is mandatory if the information discloses commission of a cognizable offence and no preliminary inquiry is permissible in such a situation.”',
    correctType: 'ratio',
    explanationKn: '5 ನ್ಯಾಯಮೂರ್ತಿಗಳ ಪೀಠಕ್ಕೆ ವಹಿಸಲಾಗಿದ್ದ ಮುಖ್ಯ ಪ್ರಶ್ನೆಗೆ ಇದೇ ನೇರ ಹಾಗೂ ಬದ್ಧ ತೀರ್ಪು (Ratio Decidendi).',
    explanationEn: 'Directly answers the referred constitutional bench question and binds police and courts (now read alongside BNSS Sec. 173).',
    officialUrl: URL_BNSS,
    lastVerifiedDate: STUDENT_HUB_VERIFIED_DATE
  },
  {
    id: 'drill-06',
    caseName: 'Maneka Gandhi v. Union of India (1978)',
    citation: '(1978) 1 SCC 248',
    scenarioKn: 'ಪಾಸ್‌ಪೋರ್ಟ್ ಮುಟ್ಟುಗೋಲು ಪ್ರಕರಣದಲ್ಲಿ ವಿದೇಶ ಪ್ರಯಾಣದ ಮೌಲ್ಯದ ಬಗ್ಗೆ ನ್ಯಾಯಮೂರ್ತಿಗಳು ವ್ಯಕ್ತಪಡಿಸಿದ ತಾತ್ವಿಕ ಮಾತು.',
    scenarioEn: 'Philosophical remark about travel while deciding passport impounding.',
    excerptKn: '“ವಿದೇಶ ಪ್ರವಾಸವು ಮನುಷ್ಯನ ದೃಷ್ಟಿಕೋನವನ್ನು ವಿಶಾಲಗೊಳಿಸುತ್ತದೆ ಮತ್ತು ವಿವಿಧ ಸಂಸ್ಕೃತಿಗಳ ಪರಿಚಯದಿಂದ ವ್ಯಕ್ತಿತ್ವ ವಿಕಸನವಾಗುತ್ತದೆ.”',
    excerptEn: '“Travel abroad broadens the human horizon and enriches individual personality through exposure to diverse cultures.”',
    correctType: 'obiter',
    explanationKn: 'ಇದು ಪಾಸ್‌ಪೋರ್ಟ್ ಕಾಯ್ದೆಯ ಸಿಂಧುತ್ವವನ್ನು ನಿರ್ಧರಿಸುವ ಕಾನೂನು ಸೂತ್ರವಲ್ಲ, ಕೇವಲ ತಾತ್ವಿಕ ಪೂರಕ ಅಭಿಪ್ರಾಯ (Obiter Dictum).',
    explanationEn: 'A general philosophical remark explaining context rather than an operative legal rule—classic Obiter Dictum.',
    officialUrl: URL_PASSPORTS,
    lastVerifiedDate: STUDENT_HUB_VERIFIED_DATE
  },
  {
    id: 'drill-07',
    caseName: 'Modi Cements Ltd. v. Kuchil Kumar Nandi (1998)',
    citation: '(1998) 3 SCC 249',
    scenarioKn: 'ಚೆಕ್ ನೀಡಿದ ಬಳಿಕ ಬ್ಯಾಂಕಿಗೆ Stop Payment ಸೂಚನೆ ನೀಡಿದ ಪ್ರಕರಣದ ಮುಖ್ಯ ತೀರ್ಪು.',
    scenarioEn: 'Operative holding on cheque dishonour triggered by a stop-payment instruction.',
    excerptKn: '“ಚೆಕ್ ನೀಡಿದ ನಂತರ ಡ್ರಾಯರ್ ಬ್ಯಾಂಕಿಗೆ Stop Payment ಸೂಚನೆ ನೀಡಿ ಚೆಕ್ ಬೌನ್ಸ್ ಆದರೂ, ಅದು NI Act ಕಲಂ 138 ರ ಅಡಿ ಅಪರಾಧದ ವ್ಯಾಪ್ತಿಗೆ ಬರುತ್ತದೆ.”',
    excerptEn: '“Once a cheque is issued by the drawer, a subsequent notice to the bank to stop payment does not preclude an action under Sec. 138 of the NI Act.”',
    correctType: 'ratio',
    explanationKn: 'ಹಳೆಯ ವಿರುದ್ಧ ತೀರ್ಪನ್ನು ರದ್ದುಪಡಿಸಿ ಪ್ರಕರಣವನ್ನು ನಿರ್ಧರಿಸಿದ ಬದ್ಧ ಕಾನೂನು ತತ್ವವಾದ್ದರಿಂದ ಇದು Ratio Decidendi.',
    explanationEn: 'This operative principle overruled conflicting authority and directly decided maintainability of the Sec. 138 complaint.',
    officialUrl: URL_NI,
    lastVerifiedDate: STUDENT_HUB_VERIFIED_DATE
  },
  {
    id: 'drill-08',
    caseName: 'Maneka Gandhi v. Union of India (1978)',
    citation: '(1978) 1 SCC 248',
    scenarioKn: 'ವಿಧಿ 21 ರಲ್ಲಿರುವ "ಕಾನೂನಿನಿಂದ ಸ್ಥಾಪಿತವಾದ ಕಾರ್ಯವಿಧಾನ" ದ ಗುಣಮಟ್ಟ ನಿರ್ಧರಿಸುವಾಗ ನೀಡಿದ ತತ್ವ.',
    scenarioEn: 'Rule defining the constitutional standard for "procedure established by law" under Article 21.',
    excerptKn: '“ವಿಧಿ 21 ರ ಅಡಿ ವೈಯಕ್ತಿಕ ಸ್ವಾತಂತ್ರ್ಯವನ್ನು ಮಿತಿಗೊಳಿಸುವ ಕಾರ್ಯವಿಧಾನವು ನಿರಂಕುಶವಾಗಿರದೆ, ನ್ಯಾಯೋಚಿತ, ನಿಷ್ಪಕ್ಷಪಾತ ಮತ್ತು ತರ್ಕಬದ್ಧವಾಗಿರಬೇಕು (just, fair, and reasonable).”',
    excerptEn: '“The procedure contemplated by Article 21 cannot be arbitrary, unfair, or oppressive; it must be right, just, and fair.”',
    correctType: 'ratio',
    explanationKn: 'A.K. Gopalan ತೀರ್ಪಿನ ಸಂಕುಚಿತ ವ್ಯಾಖ್ಯಾನವನ್ನು ಬದಲಿಸಿ ಪ್ರಕರಣದ ಫಲಿತಾಂಶ ನಿರ್ಧರಿಸಿದ ಬದ್ಧ ಕಾನೂನು ತತ್ವ (Ratio Decidendi).',
    explanationEn: 'This binding legal test formed the core basis of the judgment and reshaped Article 21 jurisprudence.',
    officialUrl: URL_CONSTITUTION,
    lastVerifiedDate: STUDENT_HUB_VERIFIED_DATE
  }
,
  {
    id: 'drill-09',
    caseName: 'Arnesh Kumar v. State of Bihar',
    citation: '(2014) 8 SCC 273',
    scenarioKn: '7 ವರ್ಷದವರೆಗೆ ಶಿಕ್ಷೆಯಿರುವ ಅಪರಾಧಗಳಲ್ಲಿ ಪೊಲೀಸರು ಯಾಂತ್ರಿಕವಾಗಿ ಬಂಧನ ಮಾಡುವುದನ್ನು ತಡೆಯಲು ನೀಡಿದ ನಿರ್ದೇಶನ:',
    scenarioEn: 'On preventing mechanical arrests in offences punishable up to 7 years imprisonment:',
    excerptKn: '“7 ವರ್ಷದವರೆಗೆ ಶಿಕ್ಷೆಯಿರುವ ಅಪರಾಧಗಳಲ್ಲಿ ಪೊಲೀಸರು ಬಂಧನದ ಅಗತ್ಯವನ್ನು ಕಲಂ 41 (ಈಗ BNSS 35) ಅಡಿ ಚೆಕ್‌ಲಿಸ್ಟ್‌ನಲ್ಲಿ ಲಿಖಿತವಾಗಿ ದಾಖಲಿಸದೆ ಯಾಂತ್ರಿಕವಾಗಿ ಬಂಧಿಸುವಂತಿಲ್ಲ; ಮೊದಲು ಹಾಜರಾತಿ ನೋಟಿಸ್ ನೀಡಬೇಕು.”',
    excerptEn: '“Police officers shall not automatically arrest in offences punishable up to 7 years without recording written satisfaction on the Sec. 41 (now BNSS Sec. 35) checklist; notice of appearance must ordinarily precede arrest.”',
    correctType: 'ratio',
    explanationKn: 'ಇದು ಬಂಧನದ ಅಗತ್ಯತೆ ಮತ್ತು BNSS ಕಲಂ 35(3) ಪಾಲನೆ ಕುರಿತು ಎಲ್ಲಾ ಪೊಲೀಸ್ ಠಾಣೆಗಳು ಮತ್ತು ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್‌ಗಳಿಗೆ ಬದ್ಧವಾದ ನೇರ ಕಾನೂನು ತತ್ವ (Ratio Decidendi).',
    explanationEn: 'This is binding Ratio Decidendi mandating written checklist justification and notice of appearance before arrest in ≤7-year offences (reaffirmed in Satender Kumar Antil).' ,
    officialUrl: URL_BNSS,
    lastVerifiedDate: STUDENT_HUB_VERIFIED_DATE
  },
  {
    id: 'drill-10',
    caseName: 'Satender Kumar Antil v. CBI',
    citation: '(2022) 10 SCC 51',
    scenarioKn: 'ಜಾಮೀನು ಸುಧಾರಣೆ ಕುರಿತು ಚರ್ಚಿಸುವಾಗ ನ್ಯಾಯಾಲಯವು ಸಂಸತ್ತಿಗೆ ನೀಡಿದ ಶಾಸನಾತ್ಮಕ ಸಲಹೆ:',
    scenarioEn: 'While laying down bail guidelines, the Court remarked on a future standalone Bail Act:',
    excerptKn: '“ಯುನೈಟೆಡ್ ಕಿಂಗ್‌ಡಂನ Bail Act ಮಾದರಿಯಲ್ಲಿ ಭಾರತ ಸರ್ಕಾರವೂ ಜಾಮೀನು ಪ್ರಕ್ರಿಯೆಯನ್ನು ಸರಳಗೊಳಿಸಲು ಪ್ರತ್ಯೇಕ ಶಾಸನವನ್ನು (Bail Act) ತರುವ ಬಗ್ಗೆ ಪರಿಶೀಲಿಸಬಹುದು.”',
    excerptEn: '“The Government of India may consider introducing a separate enactment on the lines of the UK Bail Act to streamline the grant of bail.”',
    correctType: 'obiter',
    explanationKn: 'ಸಂಸತ್ತಿಗೆ ಹೊಸ ಕಾನೂನು ತರಲು ನೀಡುವ ಸಲಹೆಯು ತೀರ್ಪಿನ ನಿರ್ಣಯಕ್ಕೆ ಅನಿವಾರ್ಯವಲ್ಲದ ಪೂರಕ ಅಭಿಪ್ರಾಯ (Obiter Dictum) — ಆದರೆ Arnesh Kumar ಪಾಲನೆ ಬದ್ಧ Ratio ಆಗಿದೆ.',
    explanationEn: 'A legislative suggestion to Parliament to consider enacting a Bail Act is classic Obiter Dictum—persuasive, not a binding rule of decision.',
    officialUrl: URL_BNSS,
    lastVerifiedDate: STUDENT_HUB_VERIFIED_DATE
  },
  {
    id: 'drill-11',
    caseName: 'Vineeta Sharma v. Rakesh Sharma',
    citation: '(2020) 9 SCC 1',
    scenarioKn: 'ತಿದ್ದುಪಡಿಯಾದ ಹಿಂದೂ ಉತ್ತರಾಧಿಕಾರ ಕಾಯ್ದೆ ಕಲಂ 6 ರ ಅಡಿ ಹೆಣ್ಣುಮಗಳ ಪೂರ್ವಜರ ಆಸ್ತಿ ಹಕ್ಕು:',
    scenarioEn: 'Deciding whether a father must have been alive on 9 Sept 2005 for a daughter to claim coparcenary share:',
    excerptKn: '“ಕಲಂ 6 ರ ಅಡಿ ಸಹ-ವಾರಸುದಾರಿಕೆಯ (Coparcenary) ಹಕ್ಕು ಹುಟ್ಟಿನಿಂದಲೇ ಬರುವುದರಿಂದ, 09-09-2005 ರಂದು ತಂದೆ ಜೀವಂತವಿದ್ದರೂ ಇಲ್ಲದಿದ್ದರೂ ಹೆಣ್ಣುಮಗಳು ಮಗನಷ್ಟೇ ಸಮಾನ ಪಾಲಿಗೆ ಅರ್ಹಳು.”',
    excerptEn: '“Since coparcenary status under substituted Sec. 6 is conferred by birth, it is not necessary that the father coparcener be living as on 9 September 2005.”',
    correctType: 'ratio',
    explanationKn: 'ಇದೇ ಈ 3 ನ್ಯಾಯಾಧೀಶರ ಪೀಠದ ಪ್ರಧಾನ ವಿವಾದವನ್ನು ಇತ್ಯರ್ಥಪಡಿಸಿ Prakash v. Phulavati ಯನ್ನು ರದ್ದುಪಡಿಸಿದ ಬದ್ಧ Ratio Decidendi.',
    explanationEn: 'This directly resolved the conflicting benches and overruled Prakash v. Phulavati—making it binding Ratio Decidendi across India.',
    officialUrl: URL_CONSTITUTION,
    lastVerifiedDate: STUDENT_HUB_VERIFIED_DATE
  },
  {
    id: 'drill-12',
    caseName: 'Urmila Dixit v. Sunil Sharan Dixit',
    citation: '2025 INSC 20 • (2025) 2 SCC 787',
    scenarioKn: 'MWPSC ಕಾಯ್ದೆ ಕಲಂ 23 ರ ಅಡಿ ಹಿರಿಯ ನಾಗರಿಕರ ದಾನಪತ್ರ ರದ್ದತಿ ಮತ್ತು ಸ್ವಾಧೀನ ಮರುಸ್ಥಾಪನೆ ಕುರಿತು:',
    scenarioEn: 'On the Tribunal’s jurisdiction under Sec. 23 of the Maintenance and Welfare of Parents and Senior Citizens Act, 2007:',
    excerptKn: '“ಕಲ್ಯಾಣ ಕಾಯ್ದೆಯ ಉದ್ದೇಶವನ್ನು ಈಡೇರಿಸಲು, ಆರೈಕೆ ಷರತ್ತು ಉಲ್ಲಂಘಿಸಿದಾಗ ಟ್ರಿಬ್ಯುನಲ್ ಕಲಂ 23 ಅಡಿ ದಾನಪತ್ರವನ್ನು ಶೂನ್ಯವೆಂದು ಘೋಷಿಸಿ, ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ಆಸ್ತಿಯ ಸ್ವಾಧೀನ ಮರಳಿಸಲು ತೆರವು ಆದೇಶ ನೀಡುವ ಅಧಿಕಾರ ಹೊಂದಿದೆ.”',
    excerptEn: '“To advance the beneficial object of the Act, Tribunals under Sec. 23 are empowered not only to declare a conditional gift deed void upon neglect, but also to order eviction and restore possession to the senior citizen.”',
    correctType: 'ratio',
    explanationKn: 'ಇದು ಹೈಕೋರ್ಟ್ ವಿಭಾಗೀಯ ಪೀಠದ ತೀರ್ಪನ್ನು ರದ್ದುಪಡಿಸಿ ತಾಯಿಗೆ ಆಸ್ತಿ ಮರಳಿಸಲು ನೇರ ಕಾರಣವಾದ ಬದ್ಧ Ratio Decidendi.',
    explanationEn: 'This was the operative legal rule reversing the High Court Division Bench and restoring possession to the elderly appellant—binding Ratio Decidendi.',
    officialUrl: URL_CONSTITUTION,
    lastVerifiedDate: STUDENT_HUB_VERIFIED_DATE
  },
  {
    id: 'drill-13',
    caseName: 'Urmila Dixit v. Sunil Sharan Dixit',
    citation: '2025 INSC 20 • (2025) 2 SCC 787',
    scenarioKn: 'ತೀರ್ಪಿನ ಆರಂಭದಲ್ಲಿ ಅವಿಭಕ್ತ ಕುಟುಂಬಗಳ ಬದಲಾವಣೆ ಕುರಿತು ನ್ಯಾಯಾಲಯ ವ್ಯಕ್ತಪಡಿಸಿದ ಸಾಮಾಜಿಕ ಅವಲೋಕನ:',
    scenarioEn: 'A broader sociological reflection in the judgment on modern family structures:',
    excerptKn: '“ಆಧುನಿಕ ಕಾಲದಲ್ಲಿ ಅವಿಭಕ್ತ ಕುಟುಂಬ ವ್ಯವಸ್ಥೆ ಶಿಥಿಲವಾಗುತ್ತಿರುವುದರಿಂದ ವೃದ್ಧಾಪ್ಯದಲ್ಲಿ ಪೋಷಕರ ಏಕಾಂಗಿತನ ಮತ್ತು ಅಸಹಾಯಕತೆ ಹೆಚ್ಚಾಗುತ್ತಿದೆ.”',
    excerptEn: '“With the gradual erosion of traditional joint family systems in modern society, elderly citizens increasingly face vulnerability and isolation.”',
    correctType: 'obiter',
    explanationKn: 'ಇದು ಸಾಮಾಜಿಕ ಹಿನ್ನೆಲೆಯನ್ನು ವಿವರಿಸುವ ಸಾಮಾನ್ಯ ಅವಲೋಕನವೇ ಹೊರತು ಕಾನೂನು ನಿಯಮವಲ್ಲ — ಆದ್ದರಿಂದ ಇದು Obiter Dictum.',
    explanationEn: 'General sociological commentary setting context—rather than a legal holding deciding the dispute—constitutes Obiter Dictum.',
    officialUrl: URL_CONSTITUTION,
    lastVerifiedDate: STUDENT_HUB_VERIFIED_DATE
  },
  {
    id: 'drill-14',
    caseName: 'Meters and Instruments Pvt. Ltd. v. Kanchan Mehta',
    citation: '(2018) 1 SCC 560',
    scenarioKn: 'Sec. 138 ಚೆಕ್ ಬೌನ್ಸ್ ಪ್ರಕರಣಗಳಲ್ಲಿ ಆನ್‌ಲೈನ್ ಪಾವತಿ ಮತ್ತು ತಂತ್ರಜ್ಞಾನ ಬಳಕೆ ಕುರಿತ ಸಾಮಾನ್ಯ ಸಲಹೆ:',
    scenarioEn: 'General administrative observation on digitising cheque bounce trials:',
    excerptKn: '“ಭವಿಷ್ಯದಲ್ಲಿ ಕಾಗದರಹಿತ ನ್ಯಾಯಾಲಯಗಳು ಮತ್ತು ವೀಡಿಯೋ ಕಾನ್ಫರೆನ್ಸ್ ವ್ಯವಸ್ಥೆ ವಿಸ್ತರಿಸಿದಂತೆ ಚೆಕ್ ಬೌನ್ಸ್ ಪ್ರಕರಣಗಳ ಹೊರೆ ಕಡಿಮೆಯಾಗಬಹುದು.”',
    excerptEn: '“In the future, wider adoption of paperless courts and video-conferencing infrastructure may help reduce dockets in cheque bounce litigation.”',
    correctType: 'obiter',
    explanationKn: 'ತಂತ್ರಜ್ಞಾನ ವಿಸ್ತರಣೆಯ ಬಗೆಗಿನ ಈ ಭವಿಷ್ಯವಾಣಿ/ಸಲಹೆ ಪ್ರಕರಣದ ಕಾನೂನು ತೀರ್ಮಾನದ ಭಾಗವಲ್ಲ (Obiter Dictum).',
    explanationEn: 'An aspirational observation about future court digitisation is non-binding Obiter Dictum.',
    officialUrl: URL_NI,
    lastVerifiedDate: STUDENT_HUB_VERIFIED_DATE
  }
];

export function filterBareActComparisons(
  category: BareActCategory | 'all',
  query: string
): BareActComparisonItem[] {
  const q = query.trim().toLowerCase();
  return BARE_ACT_COMPARISONS.filter((item) => {
    if (category !== 'all' && item.category !== category) return false;
    if (!q) return true;
    const haystack = [
      item.topicKn,
      item.topicEn,
      item.oldAct,
      item.oldSection,
      item.newAct,
      item.newSection,
      item.keyShiftKn,
      item.keyShiftEn
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

export function filterCaseBriefs(
  category: CaseBriefCategory | 'all',
  query: string
): GuidedCaseBrief[] {
  const q = query.trim().toLowerCase();
  return GUIDED_CASE_BRIEFS.filter((brief) => {
    if (category !== 'all' && brief.category !== category) return false;
    if (!q) return true;
    const haystack = [
      brief.caseName,
      brief.citation,
      brief.titleKn,
      brief.factsKn,
      brief.factsEn,
      brief.ratioKn,
      brief.ratioEn
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

export function evaluateRatioObiterDrill(
  answers: Record<string, RatioOrObiter>
): DrillEvaluationSummary {
  const total = RATIO_OBITER_DRILLS.length;
  let answered = 0;
  let correct = 0;

  for (const drill of RATIO_OBITER_DRILLS) {
    const choice = answers[drill.id];
    if (choice) {
      answered += 1;
      if (choice === drill.correctType) {
        correct += 1;
      }
    }
  }

  const accuracyPercent = answered === 0 ? 0 : Math.round((correct / answered) * 100);
  return { total, answered, correct, accuracyPercent };
}