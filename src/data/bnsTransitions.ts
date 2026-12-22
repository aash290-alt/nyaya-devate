import type { VerifiedLegalMeta } from './types';

export type CodeFamily = 'IPC_BNS' | 'CRPC_BNSS' | 'IEA_BSA';

export interface TransitionRecord extends VerifiedLegalMeta {
  id: string;
  family: CodeFamily;
  oldCode: string;
  oldSection: string;
  newCode: string;
  newSection: string;
  titleKn: string;
  titleEn: string;
  summaryKn: string;
  summaryEn: string;
  keyChangesKn: string;
  keyChangesEn: string;
  keywords: string[];
}

export const CRIMINAL_LAW_COMMENCEMENT = '2024-07-01';

export const BNS_TRANSITIONS: readonly TransitionRecord[] = [
  {
    id: 'ipc-420-bns-318',
    family: 'IPC_BNS',
    oldCode: 'IPC, 1860',
    oldSection: '420',
    newCode: 'BNS, 2023',
    newSection: '318(4)',
    titleKn: 'ವಂಚನೆ ಮತ್ತು ಆಸ್ತಿ ಹಸ್ತಾಂತರಕ್ಕೆ ಪ್ರೇರಣೆ (Cheating)',
    titleEn: 'Cheating and dishonestly inducing delivery of property',
    summaryKn: 'ಮೋಸದಿಂದ ಹಣ, ಆಸ್ತಿ ಅಥವಾ ಬೆಲೆಬಾಳುವ ದಾಖಲೆಯನ್ನು ಪಡೆದುಕೊಳ್ಳುವ ಅಪರಾಧ.',
    summaryEn: 'Dishonestly inducing a person to deliver property or valuable security through deception.',
    keyChangesKn: 'ಹಿಂದಿನ IPC 415–420 ವಿಭಾಗಗಳನ್ನು ಒಟ್ಟುಗೂಡಿಸಿ BNS ಸೆಕ್ಷನ್ 318 ರಡಿ ತರಲಾಗಿದೆ. ಮೂಲ ಶಿಕ್ಷೆ (7 ವರ್ಷದವರೆಗೆ ಜೈಲು ಮತ್ತು ದಂಡ) ಮುಂದುವರಿದಿದೆ.',
    keyChangesEn: 'Consolidates former IPC Secs. 415–420 into BNS Sec. 318. Core punishment for Sec. 318(4) remains up to 7 years imprisonment and fine.',
    keywords: ['420', '318', 'cheating', 'fraud', 'ವಂಚನೆ', 'ಮೋಸ'],
    officialSourceName: 'India Code — Bharatiya Nyaya Sanhita, 2023',
    officialUrl: 'https://indiacode.gov.in/handle/123456789/568022',
    effectiveFrom: '2024-07-01',
    lastVerifiedDate: '2026-12-17'
  },
  {
    id: 'ipc-406-bns-316',
    family: 'IPC_BNS',
    oldCode: 'IPC, 1860',
    oldSection: '406',
    newCode: 'BNS, 2023',
    newSection: '316(2)',
    titleKn: 'ನಂಬಿಕೆ ದ್ರೋಹ (Criminal Breach of Trust)',
    titleEn: 'Punishment for criminal breach of trust',
    summaryKn: 'ನಂಬಿ ವಹಿಸಿದ ಹಣ ಅಥವಾ ಆಸ್ತಿಯನ್ನು ಅಕ್ರಮವಾಗಿ ದುರುಪಯೋಗಪಡಿಸಿಕೊಳ್ಳುವುದು.',
    summaryEn: 'Dishonest misappropriation or conversion of property entrusted to a person.',
    keyChangesKn: 'ಶಿಕ್ಷೆಯ ಗರಿಷ್ಠ ಅವಧಿಯನ್ನು 3 ವರ್ಷದಿಂದ 5 ವರ್ಷಗಳವರೆಗೆ ಹೆಚ್ಚಿಸಲಾಗಿದೆ (ಅಥವಾ ದಂಡ, ಅಥವಾ ಎರಡೂ).',
    keyChangesEn: 'Maximum imprisonment increased from 3 years (IPC 406) to 5 years under BNS Sec. 316(2), with or without fine.',
    keywords: ['406', '316', 'breach of trust', 'ನಂಬಿಕೆ ದ್ರೋಹ', 'deposit'],
    officialSourceName: 'India Code — Bharatiya Nyaya Sanhita, 2023',
    officialUrl: 'https://indiacode.gov.in/handle/123456789/568022',
    effectiveFrom: '2024-07-01',
    lastVerifiedDate: '2026-12-17'
  },
  {
    id: 'ipc-379-bns-303',
    family: 'IPC_BNS',
    oldCode: 'IPC, 1860',
    oldSection: '379',
    newCode: 'BNS, 2023',
    newSection: '303(2)',
    titleKn: 'ಕಳ್ಳತನ (Theft)',
    titleEn: 'Punishment for theft',
    summaryKn: 'ಮಾಲೀಕರ ಒಪ್ಪಿಗೆಯಿಲ್ಲದೆ ಚರಾಸ್ತಿಯನ್ನು ಅಕ್ರಮವಾಗಿ ತೆಗೆದುಕೊಂಡು ಹೋಗುವುದು.',
    summaryEn: 'Dishonestly taking movable property out of possession without consent.',
    keyChangesKn: 'ಮೊದಲ ಬಾರಿ ₹5,000 ಕ್ಕಿಂತ ಕಡಿಮೆ ಮೌಲ್ಯದ ಕಳ್ಳತನ ಮಾಡಿ ಆಸ್ತಿ ವಾಪಸ್ ನೀಡಿದರೆ "ಸಮುದಾಯ ಸೇವೆ" (Community Service) ಶಿಕ್ಷೆಯ ಹೊಸ ಅವಕಾಶ ಸೇರಿಸಲಾಗಿದೆ. ಪುನರಾವರ್ತಿತ ಅಪರಾಧಕ್ಕೆ ಕನಿಷ್ಠ 1–5 ವರ್ಷ ಜೈಲು.',
    keyChangesEn: 'Introduces Community Service for first-time petty theft below ₹5,000 if property is restored; repeat offenders face mandatory 1–5 years rigorous imprisonment.',
    keywords: ['379', '303', 'theft', 'ಕಳ್ಳತನ', 'community service'],
    officialSourceName: 'India Code — Bharatiya Nyaya Sanhita, 2023',
    officialUrl: 'https://indiacode.gov.in/handle/123456789/568022',
    effectiveFrom: '2024-07-01',
    lastVerifiedDate: '2026-12-17'
  },
  {
    id: 'ipc-302-bns-103',
    family: 'IPC_BNS',
    oldCode: 'IPC, 1860',
    oldSection: '302',
    newCode: 'BNS, 2023',
    newSection: '103(1) & 103(2)',
    titleKn: 'ಕೊಲೆ (Murder & Mob Lynching)',
    titleEn: 'Punishment for murder (including group/mob lynching)',
    summaryKn: 'ಉದ್ದೇಶಪೂರ್ವಕ ಕೊಲೆ ಅಪರಾಧಕ್ಕೆ ಜೀವಾವಧಿ ಅಥವಾ ಮರಣದಂಡನೆ ಮತ್ತು ದಂಡ.',
    summaryEn: 'Punishment for murder with death or life imprisonment and fine.',
    keyChangesKn: 'BNS ಸೆಕ್ಷನ್ 103(2) ಅಡಿ ಜಾತಿ, ಧರ್ಮ, ಭಾಷೆ ಅಥವಾ ಪ್ರದೇಶದ ಆಧಾರದಲ್ಲಿ 5 ಅಥವಾ ಹೆಚ್ಚು ಜನರ ಗುಂಪಿನಿಂದ ನಡೆಯುವ ಕೊಲೆಗೆ (Mob Lynching) ಪ್ರತ್ಯೇಕ ಕಠಿಣ ಉಪವಿಭಾಗ ಸೇರಿಸಲಾಗಿದೆ.',
    keyChangesEn: 'BNS Sec. 103(2) adds an explicit provision for murder committed by a group of 5 or more persons on grounds of race, caste, community, sex, language, or place of birth.',
    keywords: ['302', '103', 'murder', 'ಕೊಲೆ', 'lynching'],
    officialSourceName: 'India Code — Bharatiya Nyaya Sanhita, 2023',
    officialUrl: 'https://indiacode.gov.in/handle/123456789/568022',
    effectiveFrom: '2024-07-01',
    lastVerifiedDate: '2026-12-17'
  },
  {
    id: 'ipc-304a-bns-106',
    family: 'IPC_BNS',
    oldCode: 'IPC, 1860',
    oldSection: '304A',
    newCode: 'BNS, 2023',
    newSection: '106(1) [106(2) ತಡೆಹಿಡಿಯಲಾಗಿದೆ]',
    titleKn: 'ನಿರ್ಲಕ್ಷ್ಯದಿಂದ ಸಾವು (Death by Negligence)',
    titleEn: 'Causing death by rash or negligent act',
    summaryKn: 'ಅಜಾಗರೂಕತೆ ಅಥವಾ ನಿರ್ಲಕ್ಷ್ಯದ ಕೃತ್ಯದಿಂದ (ಉದಾ: ರಸ್ತೆ ಅಪಘಾತ) ಸಾವು ಸಂಭವಿಸುವುದು.',
    summaryEn: 'Causing death by a rash or negligent act not amounting to culpable homicide.',
    keyChangesKn: 'BNS 106(1) ರಲ್ಲಿ ಶಿಕ್ಷೆ 2 ವರ್ಷದಿಂದ 5 ವರ್ಷಕ್ಕೆ ಹೆಚ್ಚಳ (ವೈದ್ಯಕೀಯ ನಿರ್ಲಕ್ಷ್ಯಕ್ಕೆ 2 ವರ್ಷ). ಗಮನಿಸಿ: 10 ವರ್ಷ ಶಿಕ್ಷೆಯ ಹಿಟ್-ಆ್ಯಂಡ್-ರನ್ ಉಪವಿಭಾಗ 106(2) ಜಾರಿಯನ್ನು ಕೇಂದ್ರ ಸರ್ಕಾರದ ಅಧಿಸೂಚನೆ (23 ಫೆಬ್ರವರಿ 2024) ಮೂಲಕ ತಡೆಹಿಡಿಯಲಾಗಿದೆ.',
    keyChangesEn: 'BNS Sec. 106(1) raises maximum jail term from 2 to 5 years (up to 2 years for registered medical practitioners). Note: Commencement of Sec. 106(2) (hit-and-run) was kept in abeyance by MHA notification dated 23 Feb 2024.',
    keywords: ['304a', '106', 'negligence', 'accident', 'ಅಪಘಾತ', 'ನಿರ್ಲಕ್ಷ್ಯ'],
    officialSourceName: 'India Code — Bharatiya Nyaya Sanhita, 2023',
    officialUrl: 'https://indiacode.gov.in/handle/123456789/568022',
    effectiveFrom: '2024-07-01',
    lastVerifiedDate: '2026-12-17'
  },
  {
    id: 'ipc-323-bns-115',
    family: 'IPC_BNS',
    oldCode: 'IPC, 1860',
    oldSection: '323',
    newCode: 'BNS, 2023',
    newSection: '115(2)',
    titleKn: 'ಸ್ವಯಂಪ್ರೇರಿತವಾಗಿ ಗಾಯಗೊಳಿಸುವುದು (Voluntarily Causing Hurt)',
    titleEn: 'Punishment for voluntarily causing hurt',
    summaryKn: 'ಉದ್ದೇಶಪೂರ್ವಕವಾಗಿ ಇನ್ನೊಬ್ಬರಿಗೆ ದೈಹಿಕ ನೋವು ಅಥವಾ ಗಾಯ ಉಂಟುಮಾಡುವುದು.',
    summaryEn: 'Voluntarily causing bodily pain, disease, or infirmity to another person.',
    keyChangesKn: '1 ವರ್ಷದವರೆಗೆ ಜೈಲು ಶಿಕ್ಷೆ ಮುಂದುವರಿದಿದೆ; ದಂಡದ ಮಿತಿಯನ್ನು ₹1,000 ದಿಂದ ₹10,000 ಕ್ಕೆ ಹೆಚ್ಚಿಸಲಾಗಿದೆ.',
    keyChangesEn: 'Imprisonment remains up to 1 year, while the maximum fine increased tenfold from ₹1,000 to ₹10,000.',
    keywords: ['323', '115', 'hurt', 'assault', 'ಹಲ್ಲೆ', 'ಗಾಯ'],
    officialSourceName: 'India Code — Bharatiya Nyaya Sanhita, 2023',
    officialUrl: 'https://indiacode.gov.in/handle/123456789/568022',
    effectiveFrom: '2024-07-01',
    lastVerifiedDate: '2026-12-17'
  },
  {
    id: 'ipc-498a-bns-85',
    family: 'IPC_BNS',
    oldCode: 'IPC, 1860',
    oldSection: '498A',
    newCode: 'BNS, 2023',
    newSection: '85 & 86',
    titleKn: 'ಪತಿ ಅಥವಾ ಸಂಬಂಧಿಕರಿಂದ ಮಹಿಳೆಗೆ ಕ್ರೌರ್ಯ (Cruelty)',
    titleEn: 'Husband or relative of husband subjecting a woman to cruelty',
    summaryKn: 'ವಿವಾಹಿತ ಮಹಿಳೆಗೆ ಮಾನಸಿಕ/ದೈಹಿಕ ಹಿಂಸೆ ಅಥವಾ ವರದಕ್ಷಿಣೆ ಕಿರುಕುಳ ನೀಡುವುದು.',
    summaryEn: 'Subjecting a married woman to wilful physical/mental cruelty or unlawful dowry demands.',
    keyChangesKn: 'ಶಿಕ್ಷೆಯ ಭಾಗವನ್ನು ಸೆಕ್ಷನ್ 85 ರಲ್ಲಿ ಮತ್ತು "ಕ್ರೌರ್ಯ"ದ ವ್ಯಾಖ್ಯಾನವನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ಸೆಕ್ಷನ್ 86 ರಲ್ಲಿ ಇರಿಸಲಾಗಿದೆ. 3 ವರ್ಷದವರೆಗೆ ಜೈಲು ಮತ್ತು ದಂಡ ಮುಂದುವರಿದಿದೆ.',
    keyChangesEn: 'Splits the offence (Sec. 85) and the statutory definition of "cruelty" (Sec. 86) into separate sections. Punishment (up to 3 years and fine) remains unchanged.',
    keywords: ['498a', '85', '86', 'cruelty', 'dowry', 'ವರದಕ್ಷಿಣೆ', 'ಕಿರುಕುಳ'],
    officialSourceName: 'India Code — Bharatiya Nyaya Sanhita, 2023',
    officialUrl: 'https://indiacode.gov.in/handle/123456789/568022',
    effectiveFrom: '2024-07-01',
    lastVerifiedDate: '2026-12-17'
  },
  {
    id: 'ipc-506-bns-351',
    family: 'IPC_BNS',
    oldCode: 'IPC, 1860',
    oldSection: '506',
    newCode: 'BNS, 2023',
    newSection: '351(2) & 351(3)',
    titleKn: 'ಕ್ರಿಮಿನಲ್ ಬೆದರಿಕೆ (Criminal Intimidation)',
    titleEn: 'Punishment for criminal intimidation',
    summaryKn: 'ದೇಹ, ಗೌರವ ಅಥವಾ ಆಸ್ತಿಗೆ ಹಾನಿ ಮಾಡುವುದಾಗಿ ಬೆದರಿಕೆ ಹಾಕುವುದು.',
    summaryEn: 'Threatening another with injury to person, reputation, or property to cause alarm.',
    keyChangesKn: 'IPC 503 ಮತ್ತು 506 ಅನ್ನು ಒಂದೇ ಸೆಕ್ಷನ್ 351 ರಡಿ ತರಲಾಗಿದೆ. ಸಾಮಾನ್ಯ ಬೆದರಿಕೆಗೆ 2 ವರ್ಷ, ಜೀವ ಬೆದರಿಕೆಗೆ 7 ವರ್ಷದವರೆಗೆ ಶಿಕ್ಷೆ ಮುಂದುವರಿದಿದೆ.',
    keyChangesEn: 'Merges IPC 503 (definition) and 506 (punishment) into BNS Sec. 351. Penalties remain up to 2 years (general) and up to 7 years (threat of death/grievous hurt).',
    keywords: ['506', '351', 'threat', 'intimidation', 'ಬೆದರಿಕೆ'],
    officialSourceName: 'India Code — Bharatiya Nyaya Sanhita, 2023',
    officialUrl: 'https://indiacode.gov.in/handle/123456789/568022',
    effectiveFrom: '2024-07-01',
    lastVerifiedDate: '2026-12-17'
  },
  {
    id: 'ipc-500-bns-356',
    family: 'IPC_BNS',
    oldCode: 'IPC, 1860',
    oldSection: '499 & 500',
    newCode: 'BNS, 2023',
    newSection: '356(1) & 356(2)',
    titleKn: 'ಮಾನನಷ್ಟ (Defamation)',
    titleEn: 'Defamation and its punishment',
    summaryKn: 'ವ್ಯಕ್ತಿಯ ಗೌರವಕ್ಕೆ ಧಕ್ಕೆ ತರುವ ಸುಳ್ಳು ಆರೋಪ ಪ್ರಕಟಿಸುವುದು ಅಥವಾ ಹೇಳುವುದು.',
    summaryEn: 'Making or publishing imputations intended to harm a person’s reputation.',
    keyChangesKn: '2 ವರ್ಷದವರೆಗೆ ಸಾದಾ ಜೈಲು ಅಥವಾ ದಂಡದ ಜೊತೆಗೆ, ಹೊಸದಾಗಿ "ಸಮುದಾಯ ಸೇವೆ" (Community Service) ಶಿಕ್ಷೆಯ ಪರ್ಯಾಯವನ್ನು ಸೇರಿಸಲಾಗಿದೆ.',
    keyChangesEn: 'Consolidates IPC 499–502 into BNS Sec. 356 and introduces Community Service as an alternative punishment alongside up to 2 years simple imprisonment or fine.',
    keywords: ['499', '500', '356', 'defamation', 'ಮಾನನಷ್ಟ'],
    officialSourceName: 'India Code — Bharatiya Nyaya Sanhita, 2023',
    officialUrl: 'https://indiacode.gov.in/handle/123456789/568022',
    effectiveFrom: '2024-07-01',
    lastVerifiedDate: '2026-12-17'
  },
  {
    id: 'crpc-154-bnss-173',
    family: 'CRPC_BNSS',
    oldCode: 'CrPC, 1973',
    oldSection: '154',
    newCode: 'BNSS, 2023',
    newSection: '173',
    titleKn: 'FIR, Zero FIR, e-FIR ಮತ್ತು SP ಮೇಲ್ಮನವಿ',
    titleEn: 'Information in cognizable cases (FIR, Zero FIR, e-FIR & SP Escalation)',
    summaryKn: 'ಸಂಜ್ಞೇಯ (Cognizable) ಅಪರಾಧದ ಬಗ್ಗೆ ಪೊಲೀಸ್ ಠಾಣೆಯಲ್ಲಿ FIR ದಾಖಲಿಸುವ ಪ್ರಕ್ರಿಯೆ.',
    summaryEn: 'Recording First Information Reports for cognizable offences and escalation to SP upon refusal.',
    keyChangesKn: '1) ಯಾವುದೇ ಠಾಣೆಯಲ್ಲಿ Zero FIR ದಾಖಲಿಸುವ ಶಾಸನಬದ್ಧ ಹಕ್ಕು. 2) ಎಲೆಕ್ಟ್ರಾನಿಕ್ (e-FIR) ದೂರು ನೀಡಿ 3 ದಿನಗಳಲ್ಲಿ ಸಹಿ ಹಾಕುವ ಸೌಲಭ್ಯ. 3) 3–7 ವರ್ಷ ಶಿಕ್ಷೆಯ ಪ್ರಕರಣಗಳಲ್ಲಿ DSP ಅನುಮತಿಯೊಂದಿಗೆ 14 ದಿನಗಳ ಪ್ರಾಥಮಿಕ ವಿಚಾರಣೆ. 4) FIR ದಾಖಲಿಸದಿದ್ದರೆ 173(4) ಅಡಿ SP ಗೆ ದೂರು.',
    keyChangesEn: 'Statutorily codifies Zero FIR (irrespective of jurisdiction), e-FIR (must be signed within 3 days), optional 14-day preliminary enquiry for 3–7 year offences (with DSP permission), and SP escalation under Sec. 173(4).',
    keywords: ['154', '173', 'fir', 'zero fir', 'e-fir', 'police', 'ಪೊಲೀಸ್', 'ದೂರು'],
    officialSourceName: 'India Code — Bharatiya Nagarik Suraksha Sanhita, 2023',
    officialUrl: 'https://indiacode.gov.in/handle/123456789/568091',
    effectiveFrom: '2024-07-01',
    lastVerifiedDate: '2026-12-17'
  },
  {
    id: 'crpc-156-3-bnss-175-3',
    family: 'CRPC_BNSS',
    oldCode: 'CrPC, 1973',
    oldSection: '156(3)',
    newCode: 'BNSS, 2023',
    newSection: '175(3)',
    titleKn: 'ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ಮೂಲಕ ಪೊಲೀಸ್ ತನಿಖೆಗೆ ಆದೇಶ',
    titleEn: 'Magistrate order directing police investigation',
    summaryKn: 'ಪೊಲೀಸರು FIR ದಾಖಲಿಸದಿದ್ದಾಗ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ನ್ಯಾಯಾಲಯದ ಮೊರೆ ಹೋಗುವ ವಿಧಾನ.',
    summaryEn: 'Approaching a Magistrate to direct investigation when police fail to register an FIR.',
    keyChangesKn: 'BNSS 175(3) ಅಡಿ ಮೊದಲು Sec. 173(4) ರ ಪ್ರಕಾರ SP ಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿರಬೇಕು ಮತ್ತು ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ಮುಂದೆ ಪ್ರಮಾಣಪತ್ರ (Affidavit) ಸಲ್ಲಿಸುವುದು ಶಾಸನಬದ್ಧವಾಗಿ ಕಡ್ಡಾಯವಾಗಿದೆ.',
    keyChangesEn: 'Codifies mandatory prior escalation to SP under Sec. 173(4) and requires the application to the Magistrate to be supported by an affidavit, plus consideration of police submissions.',
    keywords: ['156', '175', 'magistrate', 'affidavit', 'ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್'],
    officialSourceName: 'India Code — Bharatiya Nagarik Suraksha Sanhita, 2023',
    officialUrl: 'https://indiacode.gov.in/handle/123456789/568091',
    effectiveFrom: '2024-07-01',
    lastVerifiedDate: '2026-12-17'
  },
  {
    id: 'crpc-41a-bnss-35-3',
    family: 'CRPC_BNSS',
    oldCode: 'CrPC, 1973',
    oldSection: '41A',
    newCode: 'BNSS, 2023',
    newSection: '35(3)',
    titleKn: 'ಪೊಲೀಸ್ ಮುಂದೆ ಹಾಜರಾಗಲು ನೋಟಿಸ್ (Notice of Appearance)',
    titleEn: 'Notice of appearance before police officer (non-arrest safeguard)',
    summaryKn: '7 ವರ್ಷದೊಳಗಿನ ಶಿಕ್ಷೆಯ ಪ್ರಕರಣಗಳಲ್ಲಿ ನೇರ ಬಂಧನದ ಬದಲು ವಿಚಾರಣೆಗೆ ಹಾಜರಾಗಲು ನೀಡುವ ನೋಟಿಸ್.',
    summaryEn: 'Notice issued where arrest is not immediately required in offences punishable up to 7 years.',
    keyChangesKn: 'CrPC 41 ಮತ್ತು 41A ಅನ್ನು BNSS ಸೆಕ್ಷನ್ 35 ರಡಿ ವಿಲೀನಗೊಳಿಸಲಾಗಿದೆ. 3 ವರ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ ಶಿಕ್ಷೆಯ ಪ್ರಕರಣಗಳಲ್ಲಿ 60+ ವಯಸ್ಸಿನವರು ಅಥವಾ ಅನಾರೋಗ್ಯಪೀಡಿತರ ಬಂಧನಕ್ಕೆ DSP ಪೂರ್ವಾನುಮತಿ (Sec. 35(7)) ಹೊಸ ಸುರಕ್ಷತೆ.',
    keyChangesEn: 'Merges CrPC 41 & 41A into BNSS Sec. 35. Adds Sec. 35(7) requiring prior DSP approval before arresting an infirm person or someone aged 60+ for offences punishable under 3 years.',
    keywords: ['41a', '35', 'notice', 'arrest', 'ನೋಟಿಸ್', 'ಬಂಧನ'],
    officialSourceName: 'India Code — Bharatiya Nagarik Suraksha Sanhita, 2023',
    officialUrl: 'https://indiacode.gov.in/handle/123456789/568091',
    effectiveFrom: '2024-07-01',
    lastVerifiedDate: '2026-12-17'
  },
  {
    id: 'crpc-438-bnss-482',
    family: 'CRPC_BNSS',
    oldCode: 'CrPC, 1973',
    oldSection: '438',
    newCode: 'BNSS, 2023',
    newSection: '482',
    titleKn: 'ನಿರೀಕ್ಷಣಾ ಜಾಮೀನು (Anticipatory Bail)',
    titleEn: 'Direction for grant of bail to person apprehending arrest',
    summaryKn: 'ಜಾಮೀನುರಹಿತ ಪ್ರಕರಣದಲ್ಲಿ ಬಂಧನದ ಭೀತಿ ಇದ್ದಾಗ ಮುಂಚಿತವಾಗಿ ಜಾಮೀನು ಕೋರುವ ಅರ್ಜಿ.',
    summaryEn: 'Seeking pre-arrest bail from Sessions Court or High Court when apprehending arrest in a non-bailable offence.',
    keyChangesKn: 'ಮೂಲ ಹಕ್ಕು ಮುಂದುವರಿದಿದೆ; ಕೆಲವು ಹಳೆಯ ಶಾಸನಬದ್ಧ ಅಂಶಗಳ ಪಟ್ಟಿಯನ್ನು ಸರಳಗೊಳಿಸಲಾಗಿದ್ದು, ಅಪ್ರಾಪ್ತ ಮೇಲಿನ ಸಾಮೂಹಿಕ ಅತ್ಯಾಚಾರದಂತಹ ಗಂಭೀರ ಅಪರಾಧಗಳಿಗೆ ನಿರ್ಬಂಧ ಮುಂದುವರಿದಿದೆ.',
    keyChangesEn: 'Retains pre-arrest bail before Sessions/High Court while streamlining statutory factors and maintaining exclusions for specified aggravated offences.',
    keywords: ['438', '482', 'bail', 'anticipatory', 'ಜಾಮೀನು'],
    officialSourceName: 'India Code — Bharatiya Nagarik Suraksha Sanhita, 2023',
    officialUrl: 'https://indiacode.gov.in/handle/123456789/568091',
    effectiveFrom: '2024-07-01',
    lastVerifiedDate: '2026-12-17'
  },
  {
    id: 'crpc-125-bnss-144',
    family: 'CRPC_BNSS',
    oldCode: 'CrPC, 1973',
    oldSection: '125',
    newCode: 'BNSS, 2023',
    newSection: '144',
    titleKn: 'ಪತ್ನಿ, ಮಕ್ಕಳು ಮತ್ತು ಪೋಷಕರ ಜೀವನಾಂಶ (Maintenance)',
    titleEn: 'Order for maintenance of wives, children and parents',
    summaryKn: 'ಸ್ವತಃ ಜೀವನ ನಡೆಸಲು ಅಸಮರ್ಥರಾದ ಪತ್ನಿ, ಮಕ್ಕಳು ಅಥವಾ ವೃದ್ಧ ಪೋಷಕರಿಗೆ ಜೀವನಾಂಶ ಆದೇಶ.',
    summaryEn: 'Monthly maintenance allowance for wife, children, or parents unable to maintain themselves.',
    keyChangesKn: 'ಮೂಲಭೂತ ನಿಯಮಗಳು ಹಾಗೆಯೇ ಮುಂದುವರಿದಿವೆ; ಮಧ್ಯಂತರ ಜೀವನಾಂಶ ಅರ್ಜಿಯನ್ನು ಸಾಧ್ಯವಾದಷ್ಟು 60 ದಿನಗಳಲ್ಲಿ ಇತ್ಯರ್ಥಪಡಿಸುವ ನಿಯಮ ಮುಂದುವರಿದಿದೆ.',
    keyChangesEn: 'Retains core maintenance rights and the 60-day timeline goal for disposing of interim maintenance applications.',
    keywords: ['125', '144', 'maintenance', 'ಜೀವನಾಂಶ', 'parents', 'wife'],
    officialSourceName: 'India Code — Bharatiya Nagarik Suraksha Sanhita, 2023',
    officialUrl: 'https://indiacode.gov.in/handle/123456789/568091',
    effectiveFrom: '2024-07-01',
    lastVerifiedDate: '2026-12-17'
  },
  {
    id: 'iea-65b-bsa-63',
    family: 'IEA_BSA',
    oldCode: 'Indian Evidence Act, 1872',
    oldSection: '65B',
    newCode: 'BSA, 2023',
    newSection: '63',
    titleKn: 'ಎಲೆಕ್ಟ್ರಾನಿಕ್ / ಡಿಜಿಟಲ್ ಸಾಕ್ಷ್ಯದ ಸ್ವೀಕಾರಾರ್ಹತೆ',
    titleEn: 'Admissibility of electronic records (Digital Evidence Certificate)',
    summaryKn: 'WhatsApp, ಇಮೇಲ್, CCTV, ಕರೆ ರೆಕಾರ್ಡಿಂಗ್, PDF ಗಳಂತಹ ಡಿಜಿಟಲ್ ದಾಖಲೆಗಳನ್ನು ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಸಲ್ಲಿಸುವ ನಿಯಮ.',
    summaryEn: 'Conditions and mandatory certificate for proving electronic records in court.',
    keyChangesKn: 'ಸೆಮಿಕಂಡಕ್ಟರ್ ಮೆಮೊರಿ (ಫೋನ್/ಪೆನ್‌ಡ್ರೈವ್/ಕ್ಲೌಡ್) ಸ್ಪಷ್ಟವಾಗಿ ಸೇರಿಸಲಾಗಿದೆ; ಶೆಡ್ಯೂಲ್‌ನಲ್ಲಿ ನಿಗದಿತ ಪ್ರಮಾಣಪತ್ರ ಮಾದರಿ (Part A: ಸಾಧನದ ಮಾಲೀಕ + Part B: ತಜ್ಞರ ಸಹಿ ಹಾಗೂ ಹ್ಯಾಶ್ ಮೌಲ್ಯ) ಕಡ್ಡಾಯಗೊಳಿಸಲಾಗಿದೆ.',
    keyChangesEn: 'Expands electronic records to explicitly include semiconductor memory & cloud storage, and prescribes a standardized Schedule certificate (Part A by person in charge + Part B by an expert, including hash value).',
    keywords: ['65b', '63', 'electronic', 'digital', 'whatsapp', 'evidence', 'ಸಾಕ್ಷ್ಯ'],
    officialSourceName: 'India Code — Bharatiya Sakshya Adhiniyam, 2023',
    officialUrl: 'https://indiacode.gov.in/handle/123456789/496549',
    effectiveFrom: '2024-07-01',
    lastVerifiedDate: '2026-12-17'
  }
] as const;

export interface TransitionDateEvaluation {
  substantiveCode: 'IPC, 1860' | 'BNS, 2023';
  proceduralCode: 'CrPC, 1973' | 'BNSS, 2023';
  evidenceCode: 'IEA, 1872' | 'BSA, 2023';
  explanationKn: string;
  explanationEn: string;
  legalBasis: string;
}

export function evaluateTransitionDate(
  incidentDate: string,
  proceedingDate?: string
): TransitionDateEvaluation {
  const effectiveProcDate = proceedingDate && proceedingDate.trim() ? proceedingDate : incidentDate;
  const isPreIncident = incidentDate < CRIMINAL_LAW_COMMENCEMENT;
  const isPreProceeding = effectiveProcDate < CRIMINAL_LAW_COMMENCEMENT;

  if (isPreIncident && isPreProceeding) {
    return {
      substantiveCode: 'IPC, 1860',
      proceduralCode: 'CrPC, 1973',
      evidenceCode: 'IEA, 1872',
      explanationKn:
        'ಘಟನೆ ಮತ್ತು FIR/ವಿಚಾರಣೆ ಎರಡೂ ಜುಲೈ 1, 2024 ಕ್ಕೂ ಮುನ್ನ ಆರಂಭವಾಗಿರುವುದರಿಂದ ಹಳೆಯ IPC, CrPC ಮತ್ತು IEA ಅನ್ವಯಿಸುತ್ತವೆ (BNSS ಸೆಕ್ಷನ್ 531(2)(a) ಉಳಿತಾಯ ನಿಯಮ).',
      explanationEn:
        'Both the offence and the FIR/proceeding began before 1 July 2024. Existing IPC, CrPC, and IEA continue to govern pending proceedings under the savings clause in Sec. 531(2)(a) BNSS.',
      legalBasis: 'Constitution Art. 20(1), BNS Sec. 358, BNSS Sec. 531(2)(a)'
    };
  }

  if (isPreIncident && !isPreProceeding) {
    return {
      substantiveCode: 'IPC, 1860',
      proceduralCode: 'BNSS, 2023',
      evidenceCode: 'BSA, 2023',
      explanationKn:
        'ಮಿಶ್ರ ಸ್ಥಿತಿ (Hybrid Rule): ಘಟನೆ ಜುಲೈ 1, 2024 ಕ್ಕೂ ಮುನ್ನ ನಡೆದಿದ್ದರಿಂದ ಅಪರಾಧ/ಶಿಕ್ಷೆಗೆ IPC ಅನ್ವಯಿಸುತ್ತದೆ (ಸಂವಿಧಾನದ ವಿಧಿ 20(1) ಮತ್ತು BNS Sec. 358); ಆದರೆ FIR/ದೂರು ಜುಲೈ 1, 2024 ರ ನಂತರ ದಾಖಲಾದರೆ ತನಿಖೆ ಮತ್ತು ವಿಚಾರಣಾ ಪ್ರಕ್ರಿಯೆಗೆ BNSS/BSA ಅನ್ವಯಿಸುತ್ತವೆ (ವಿವಿಧ ಹೈಕೋರ್ಟ್‌ಗಳ ವ್ಯಾಖ್ಯಾನ ಗಮನಿಸಿ).',
      explanationEn:
        'Hybrid Transition: Because the alleged offence occurred before 1 July 2024, substantive offence & penalty follow IPC (Constitution Art. 20(1) & BNS Sec. 358); however, an FIR or complaint instituted on/after 1 July 2024 generally follows BNSS/BSA procedure (verify latest Karnataka HC rulings with counsel).',
      legalBasis: 'Constitution Art. 20(1), BNS Sec. 358, BNSS Sec. 531'
    };
  }

  return {
    substantiveCode: 'BNS, 2023',
    proceduralCode: 'BNSS, 2023',
    evidenceCode: 'BSA, 2023',
    explanationKn:
      'ಘಟನೆ ಮತ್ತು ದೂರು ಜುಲೈ 1, 2024 ಅಥವಾ ಅದರ ನಂತರ ನಡೆದಿರುವುದರಿಂದ ಹೊಸ BNS, BNSS ಮತ್ತು BSA ಕಾಯ್ದೆಗಳು ಸಂಪೂರ್ಣವಾಗಿ ಅನ್ವಯಿಸುತ್ತವೆ.',
    explanationEn:
      'Both the incident and proceeding occurred on or after 1 July 2024. The new BNS, BNSS, and BSA apply fully.',
    legalBasis: 'BNS, BNSS & BSA Commencement Notification (Effective 1 July 2024)'
  };
}

export function searchTransitions(query: string, family: CodeFamily | 'ALL' = 'ALL'): TransitionRecord[] {
  const q = query.trim().toLowerCase();
  return BNS_TRANSITIONS.filter((rec) => {
    if (family !== 'ALL' && rec.family !== family) return false;
    if (!q) return true;
    const haystack = [
      rec.oldSection,
      rec.newSection,
      rec.titleKn,
      rec.titleEn,
      rec.summaryKn,
      rec.summaryEn,
      ...rec.keywords
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}