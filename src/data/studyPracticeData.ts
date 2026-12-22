import type { GlossaryCategory, GlossaryTerm } from './glossary';
import type { GuideActionTarget } from './weeklyLegalGuides';

export const PHASE4E_VERIFIED_DATE = '2026-12-18';

// ============================================================================
// 1. AIBE-STYLE BILINGUAL MCQ BANK (2026 AIBE XXI/XXII SYLLABUS ALIGNED)
//    Zero negative marking; 1 mark each; 45% General pass benchmark.
// ============================================================================
export type AibeSubject =
  | 'CONSTITUTIONAL'
  | 'BNS_BNSS_BSA'
  | 'CPC_LIMITATION'
  | 'CONTRACT_PROPERTY_NI'
  | 'FAMILY_ETHICS_CITIZEN';

export interface AibeMcqQuestion {
  id: string;
  subject: AibeSubject;
  questionKn: string;
  questionEn: string;
  optionsKn: [string, string, string, string];
  optionsEn: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  statuteRef: string;
  explanationKn: string;
  explanationEn: string;
}

export const AIBE_SUBJECT_LABELS: ReadonlyArray<{ id: AibeSubject | 'ALL'; kn: string; en: string }> = [
  { id: 'ALL', kn: 'ಎಲ್ಲಾ ವಿಷಯಗಳು (50)', en: 'All Subjects (50)' },
  { id: 'CONSTITUTIONAL', kn: 'ಸಂವಿಧಾನ (10)', en: 'Constitutional Law (10)' },
  { id: 'BNS_BNSS_BSA', kn: 'BNS / BNSS / BSA (13)', en: 'BNS / BNSS / BSA (13)' },
  { id: 'CPC_LIMITATION', kn: 'CPC & ಕಾಲಮಿತಿ (9)', en: 'CPC & Limitation (9)' },
  { id: 'CONTRACT_PROPERTY_NI', kn: 'ಒಪ್ಪಂದ, ಆಸ್ತಿ & NI 138 (10)', en: 'Contract, Property & NI 138 (10)' },
  { id: 'FAMILY_ETHICS_CITIZEN', kn: 'ಕುಟುಂಬ, ನಾಗರಿಕ & BCI ನೀತಿ (8)', en: 'Family, Citizen & BCI Ethics (8)' }
];

export const AIBE_MCQ_QUESTIONS: readonly AibeMcqQuestion[] = [
  // --- CONSTITUTIONAL LAW (5) ---
  {
    id: 'aibe-01',
    subject: 'CONSTITUTIONAL',
    questionKn: 'ಭಾರತದ ಸಂವಿಧಾನದ ಯಾವ ವಿಧಿಯು ಸುಪ್ರೀಂ ಕೋರ್ಟ್‌ಗೆ ಮೂಲಭೂತ ಹಕ್ಕುಗಳ ಜಾರಿಗಾಗಿ ರಿಟ್ (Writ) ಹೊರಡಿಸುವ ಅಧಿಕಾರ ನೀಡುತ್ತದೆ?',
    questionEn: 'Which Article of the Constitution of India empowers the Supreme Court to issue writs for enforcement of Fundamental Rights?',
    optionsKn: ['ವಿಧಿ 226', 'ವಿಧಿ 32', 'ವಿಧಿ 136', 'ವಿಧಿ 142'],
    optionsEn: ['Article 226', 'Article 32', 'Article 136', 'Article 142'],
    correctIndex: 1,
    statuteRef: 'Constitution of India — Art. 32',
    explanationKn: 'ವಿಧಿ 32 ಸ್ವತಃ ಮೂಲಭೂತ ಹಕ್ಕಾಗಿದ್ದು ಸುಪ್ರೀಂ ಕೋರ್ಟ್‌ಗೆ 5 ರಿಟ್‌ಗಳನ್ನು ಹೊರಡಿಸುವ ಅಧಿಕಾರ ನೀಡುತ್ತದೆ (ಹೈಕೋರ್ಟ್‌ಗೆ ವಿಧಿ 226).',
    explanationEn: 'Article 32 is itself a Fundamental Right empowering the Supreme Court to issue writs; Article 226 governs High Courts.'
  },
  {
    id: 'aibe-02',
    subject: 'CONSTITUTIONAL',
    questionKn: 'ಸಂವಿಧಾನದ "ಮೂಲ ರಚನೆ ಸಿದ್ಧಾಂತ" (Basic Structure Doctrine) ಯಾವ ಐತಿಹಾಸಿಕ ತೀರ್ಪಿನಲ್ಲಿ ಸ್ಥಾಪಿತವಾಯಿತು?',
    questionEn: 'The "Basic Structure Doctrine" limiting Parliament’s amending power under Art. 368 was laid down in:',
    optionsKn: ['Golaknath v. State of Punjab', 'Kesavananda Bharati v. State of Kerala', 'A.K. Gopalan v. State of Madras', 'Minerva Mills v. Union of India'],
    optionsEn: ['Golaknath v. State of Punjab', 'Kesavananda Bharati v. State of Kerala', 'A.K. Gopalan v. State of Madras', 'Minerva Mills v. Union of India'],
    correctIndex: 1,
    statuteRef: 'Constitution Art. 368 • (1973) 4 SCC 225',
    explanationKn: '13 ನ್ಯಾಯಾಧೀಶರ ಪೀಠವು Kesavananda Bharati (1973) ತೀರ್ಪಿನಲ್ಲಿ ಸಂಸತ್ತು ಸಂವಿಧಾನದ ಮೂಲ ರಚನೆಯನ್ನು ನಾಶಪಡಿಸುವಂತಿಲ್ಲ ಎಂದು ತೀರ್ಪು ನೀಡಿತು.',
    explanationEn: 'A 13-judge bench in Kesavananda Bharati (1973) held that Art. 368 cannot alter or destroy the Constitution’s Basic Structure.'
  },
  {
    id: 'aibe-03',
    subject: 'CONSTITUTIONAL',
    questionKn: 'ಖಾಸಗಿತನದ ಹಕ್ಕು (Right to Privacy) ವಿಧಿ 21 ರ ಅವಿಭಾಜ್ಯ ಅಂಗವೆಂದು 9 ನ್ಯಾಯಾಧೀಶರ ಪೀಠ ಯಾವ ತೀರ್ಪಿನಲ್ಲಿ ದೃಢಪಡಿಸಿತು?',
    questionEn: 'Which 9-judge bench judgment affirmed the Right to Privacy as an intrinsic part of Article 21?',
    optionsKn: ['Maneka Gandhi v. Union of India', 'Justice K.S. Puttaswamy (Retd.) v. Union of India', 'Navtej Singh Johar v. Union of India', 'Shreya Singhal v. Union of India'],
    optionsEn: ['Maneka Gandhi v. Union of India', 'Justice K.S. Puttaswamy (Retd.) v. Union of India', 'Navtej Singh Johar v. Union of India', 'Shreya Singhal v. Union of India'],
    correctIndex: 1,
    statuteRef: 'Constitution Art. 21 • (2017) 10 SCC 1',
    explanationKn: 'K.S. Puttaswamy (2017) ತೀರ್ಪು ಖಾಸಗಿತನದ ಹಕ್ಕನ್ನು ಮೂಲಭೂತ ಹಕ್ಕಾಗಿ ಘೋಷಿಸಿ M.P. Sharma ಮತ್ತು Kharak Singh ತೀರ್ಪುಗಳನ್ನು ರದ್ದುಪಡಿಸಿತು.',
    explanationEn: 'Justice K.S. Puttaswamy (2017) unanimously declared privacy a fundamental right under Art. 21, overruling M.P. Sharma and Kharak Singh.'
  },
  {
    id: 'aibe-04',
    subject: 'CONSTITUTIONAL',
    questionKn: 'ಬಡವರಿಗೆ "ಸಮಾನ ನ್ಯಾಯ ಮತ್ತು ಉಚಿತ ಕಾನೂನು ನೆರವು" (Equal Justice & Free Legal Aid) ಯಾವ ಸಂವಿಧಾನ ವಿಧಿಯಲ್ಲಿದೆ?',
    questionEn: 'Which Directive Principle mandates "Equal Justice and Free Legal Aid" to ensure justice is not denied due to economic disability?',
    optionsKn: ['ವಿಧಿ 39A', 'ವಿಧಿ 44', 'ವಿಧಿ 40', 'ವಿಧಿ 50'],
    optionsEn: ['Article 39A', 'Article 44', 'Article 40', 'Article 50'],
    correctIndex: 0,
    statuteRef: 'Constitution Art. 39A (42nd Amendment, 1976)',
    explanationKn: '42ನೇ ತಿದ್ದುಪಡಿಯಿಂದ ಸೇರಿಸಿದ ವಿಧಿ 39A ಅಡಿಯಲ್ಲೇ Legal Services Authorities Act, 1987 (NALSA/KSLSA) ಜಾರಿಯಾಯಿತು.',
    explanationEn: 'Inserted by the 42nd Amendment, Article 39A forms the constitutional foundation for NALSA, KSLSA, and District Legal Services Authorities.'
  },
  {
    id: 'aibe-05',
    subject: 'CONSTITUTIONAL',
    questionKn: 'ಯಾವುದೇ ವ್ಯಕ್ತಿಯನ್ನು ಅಕ್ರಮವಾಗಿ ಬಂಧನದಲ್ಲಿಟ್ಟಾಗ ಬಿಡುಗಡೆಗೆ ಕೋರುವ ರಿಟ್ ಯಾವುದು?',
    questionEn: 'Which writ is issued to secure the release of a person who has been unlawfully detained?',
    optionsKn: ['Mandamus', 'Certiorari', 'Habeas Corpus', 'Quo Warranto'],
    optionsEn: ['Mandamus', 'Certiorari', 'Habeas Corpus', 'Quo Warranto'],
    correctIndex: 2,
    statuteRef: 'Constitution Arts. 32 & 226',
    explanationKn: 'Habeas Corpus ಎಂದರೆ "ವ್ಯಕ್ತಿಯನ್ನು ನ್ಯಾಯಾಲಯದ ಮುಂದೆ ಹಾಜರುಪಡಿಸಿ" — ಅಕ್ರಮ ಬಂಧನದ ವಿರುದ್ಧದ ಅತ್ಯಂತ ಶಕ್ತಿಶಾಲಿ ಪರಿಹಾರ.',
    explanationEn: 'Habeas Corpus ("to have the body") protects personal liberty against illegal detention by public or private actors.'
  },

  // --- BNS / BNSS / BSA 2023 (7) ---
  {
    id: 'aibe-06',
    subject: 'BNS_BNSS_BSA',
    questionKn: 'ಹಳೆಯ IPC ಕಲಂ 420 (ವಂಚನೆ / Cheating) ಈಗ ಭಾರತೀಯ ನ್ಯಾಯ ಸಂಹಿತಾ (BNS), 2023 ರ ಯಾವ ಕಲಂ ಆಗಿದೆ?',
    questionEn: 'Classic IPC Section 420 (Cheating and dishonestly inducing delivery of property) corresponds to which BNS, 2023 section?',
    optionsKn: ['BNS ಕಲಂ 303', 'BNS ಕಲಂ 316', 'BNS ಕಲಂ 318(4)', 'BNS ಕಲಂ 356'],
    optionsEn: ['BNS Sec. 303', 'BNS Sec. 316', 'BNS Sec. 318(4)', 'BNS Sec. 356'],
    correctIndex: 2,
    statuteRef: 'BNS, 2023 — Sec. 318(4) (Old IPC Sec. 420)',
    explanationKn: 'BNS ಕಲಂ 318 ರಲ್ಲಿ ಎಲ್ಲಾ ವಂಚನೆ ಉಪವಿಧಿಗಳನ್ನು ಒಗ್ಗೂಡಿಸಲಾಗಿದ್ದು, ಆಸ್ತಿ ವರ್ಗಾವಣೆ ವಂಚನೆ ಕಲಂ 318(4) ರಲ್ಲಿದೆ (316 ಕ್ರಿಮಿನಲ್ ನಂಬಿಕೆ ದ್ರೋಹ).',
    explanationEn: 'BNS Sec. 318 consolidates cheating; Sec. 318(4) corresponds to IPC 420, while Sec. 316 covers criminal breach of trust.'
  },
  {
    id: 'aibe-07',
    subject: 'BNS_BNSS_BSA',
    questionKn: 'BNSS, 2023 ಕಲಂ 173(1) ರ ಪ್ರಕಾರ ಇ-ದೂರು (Electronic FIR) ನೀಡಿದ ಎಷ್ಟು ದಿನಗಳೊಳಗೆ ದೂರುದಾರರು ಸಹಿ ಹಾಕಬೇಕು?',
    questionEn: 'Under BNSS, 2023 Sec. 173(1), information of a cognizable offence given electronically is taken on record on being signed within:',
    optionsKn: ['24 ಗಂಟೆಗಳು', '3 ದಿನಗಳು', '7 ದಿನಗಳು', '15 ದಿನಗಳು'],
    optionsEn: ['24 hours', '3 days', '7 days', '15 days'],
    correctIndex: 1,
    statuteRef: 'BNSS, 2023 — Sec. 173(1)(ii)',
    explanationKn: 'ವಿದ್ಯುನ್ಮಾನ ಮಾಧ್ಯಮದಲ್ಲಿ ನೀಡಿದ ಮಾಹಿತಿಯನ್ನು 3 ದಿನಗಳೊಳಗೆ ದೂರುದಾರರು ಸಹಿ ಮಾಡಿದಾಗ ಅಧಿಕೃತವಾಗಿ FIR ದಾಖಲಿಸಲಾಗುತ್ತದೆ.',
    explanationEn: 'BNSS Sec. 173(1)(ii) specifies that electronic information shall be taken on record upon being signed by the informant within 3 days.'
  },
  {
    id: 'aibe-08',
    subject: 'BNS_BNSS_BSA',
    questionKn: 'ಜುಲೈ 1, 2024 ಕ್ಕೂ ಮೊದಲು ಬಾಕಿ ಇದ್ದ ತನಿಖೆ, ವಿಚಾರಣೆ ಅಥವಾ ಮೇಲ್ಮನವಿಗಳಿಗೆ ಯಾವ ಕಾಯ್ದೆ ಮುಂದುವರಿಯುತ್ತದೆ (BNSS ಕಲಂ 531)?',
    questionEn: 'Under BNSS Sec. 531(2)(a), an inquiry, trial, appeal, or investigation pending immediately before 1 July 2024 continues under:',
    optionsKn: ['ಹೊಸ BNSS, 2023', 'ಹಳೆಯ CrPC, 1973', 'ಕೇವಲ ಹೈಕೋರ್ಟ್ ನಿಯಮಗಳು', 'ಸಿವಿಲ್ ಪ್ರಕ್ರಿಯಾ ಸಂಹಿತೆ'],
    optionsEn: ['New BNSS, 2023', 'Old CrPC, 1973', 'High Court Rules only', 'Code of Civil Procedure'],
    correctIndex: 1,
    statuteRef: 'BNSS, 2023 — Sec. 531(2)(a)',
    explanationKn: 'BNSS ಕಲಂ 531(2)(a) ಉಳಿತಾಯ ನಿಯಮದಂತೆ ಜುಲೈ 1, 2024 ಕ್ಕೂ ಹಿಂದೆ ಬಾಕಿ ಇದ್ದ ಪ್ರಕ್ರಿಯೆಗಳು ಹಳೆಯ CrPC, 1973 ರ ಅಡಿಯಲ್ಲೇ ಮುಂದುವರಿಯುತ್ತವೆ.',
    explanationEn: 'The savings clause in BNSS Sec. 531(2)(a) preserves old CrPC, 1973 for proceedings already pending before 1 July 2024.'
  },
  {
    id: 'aibe-09',
    subject: 'BNS_BNSS_BSA',
    questionKn: 'ಭಾರತೀಯ ಸಾಕ್ಷ್ಯ ಅಧಿನಿಯಮ (BSA), 2023 ರ ಯಾವ ಕಲಂ ಹಳೆಯ IEA ಕಲಂ 65B (ವಿದ್ಯುನ್ಮಾನ ದಾಖಲೆ ಪ್ರಮಾಣಪತ್ರ) ಬದಲಿಗೆ ಬಂದಿದೆ?',
    questionEn: 'Which section of Bharatiya Sakshya Adhiniyam (BSA), 2023 replaces Sec. 65B of the Indian Evidence Act for electronic record admissibility?',
    optionsKn: ['BSA ಕಲಂ 57', 'BSA ಕಲಂ 61', 'BSA ಕಲಂ 63', 'BSA ಕಲಂ 119'],
    optionsEn: ['BSA Sec. 57', 'BSA Sec. 61', 'BSA Sec. 63', 'BSA Sec. 119'],
    correctIndex: 2,
    statuteRef: 'BSA, 2023 — Sec. 63 & Schedule Part A/B',
    explanationKn: 'BSA ಕಲಂ 63 ವಿದ್ಯುನ್ಮಾನ ದಾಖಲೆಗಳ ಸ್ವೀಕಾರಾರ್ಹತೆಯನ್ನು ನಿಯಂತ್ರಿಸುತ್ತದೆ ಮತ್ತು ಕಡ್ಡಾಯ Schedule (Part A & Part B — ಹ್ಯಾಶ್ ಮೌಲ್ಯ) ನಿಗದಿಪಡಿಸಿದೆ.',
    explanationEn: 'BSA Sec. 63 replaces IEA Sec. 65B and mandates a two-part Schedule certificate (Part A by custodian, Part B by expert with hash value).'
  },
  {
    id: 'aibe-10',
    subject: 'BNS_BNSS_BSA',
    questionKn: 'ಪೊಲೀಸ್ ಅಧಿಕಾರಿಯ ಮುಂದೆ ಮಾಡಿದ ತಪ್ಪೊಪ್ಪಿಗೆ (Confession to Police Officer) ಸಾಬೀತುಪಡಿಸಲು ಬರುವುದಿಲ್ಲ ಎಂಬ ನಿಯಮ BSA, 2023 ರ ಯಾವ ಕಲಂನಲ್ಲಿದೆ?',
    questionEn: 'The bar on proving a confession made to a police officer against an accused (old IEA Sec. 25) is now found in:',
    optionsKn: ['BSA ಕಲಂ 22', 'BSA ಕಲಂ 23(1)', 'BSA ಕಲಂ 26', 'BSA ಕಲಂ 32'],
    optionsEn: ['BSA Sec. 22', 'BSA Sec. 23(1)', 'BSA Sec. 26', 'BSA Sec. 32'],
    correctIndex: 1,
    statuteRef: 'BSA, 2023 — Sec. 23(1) (Old IEA Sec. 25)',
    explanationKn: 'BSA ಕಲಂ 23(1) ಹಳೆಯ IEA ಕಲಂ 25 ಅನ್ನು ಹಾಗೂ 23(2) ಮತ್ತು ಅದರ Proviso ಹಳೆಯ ಕಲಂ 26 ಮತ್ತು 27 ಅನ್ನು ಒಳಗೊಂಡಿದೆ.',
    explanationEn: 'BSA Sec. 23 combines old IEA Secs. 25, 26, and the discovery proviso of Sec. 27 into one unified provision.'
  },
  {
    id: 'aibe-11',
    subject: 'BNS_BNSS_BSA',
    questionKn: 'BNS, 2023 ಕಲಂ 103(2) ಹೊಸದಾಗಿ ಯಾವ ಗಂಭೀರ ಅಪರಾಧವನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ಶಿಕ್ಷಾರ್ಹಗೊಳಿಸಿದೆ?',
    questionEn: 'BNS, 2023 Sec. 103(2) newly creates a distinct statutory sub-section specifically penalising:',
    optionsKn: ['ಸೈಬರ್ ಗುರುತು ಕಳ್ಳತನ', '5 ಅಥವಾ ಹೆಚ್ಚಿನವರ ಗುಂಪು ಹತ್ಯೆ (Mob Lynching)', 'ಚೆಕ್ ಅಮಾನ್ಯತೆ', 'ಮಾನಹಾನಿ'],
    optionsEn: ['Cyber identity theft', 'Mob lynching by 5 or more persons on specified grounds', 'Cheque dishonour', 'Defamation'],
    correctIndex: 1,
    statuteRef: 'BNS, 2023 — Sec. 103(2)',
    explanationKn: 'ಜಾತಿ, ಧರ್ಮ, ಭಾಷೆ, ಜನ್ಮಸ್ಥಳ ಮುಂತಾದ ಆಧಾರದ ಮೇಲೆ 5+ ಜನರ ಗುಂಪು ನಡೆಸುವ ಹತ್ಯೆಗೆ BNS 103(2) ರಲ್ಲಿ ಜೀವಾವಧಿ ಅಥವಾ ಮರಣದಂಡನೆ ವಿಧಿಸಲಾಗಿದೆ.',
    explanationEn: 'BNS Sec. 103(2) specifically penalises murder committed by a group of 5 or more persons acting in concert on grounds such as race, caste, community, or language.'
  },
  {
    id: 'aibe-12',
    subject: 'BNS_BNSS_BSA',
    questionKn: 'SHO ಅವರು FIR ದಾಖಲಿಸಲು ನಿರಾಕರಿಸಿದರೆ SP ಅವರಿಗೆ ಅಂಚೆ ಮೂಲಕ ಲಿಖಿತ ದೂರು ಕಳುಹಿಸುವ ನಾಗರಿಕ ಹಕ್ಕು BNSS, 2023 ರ ಯಾವ ಕಲಂನಲ್ಲಿದೆ?',
    questionEn: 'If the SHO refuses to record an FIR, the citizen’s right to send the complaint in writing by post to the SP is under:',
    optionsKn: ['BNSS ಕಲಂ 35', 'BNSS ಕಲಂ 173(4)', 'BNSS ಕಲಂ 187', 'BNSS ಕಲಂ 482'],
    optionsEn: ['BNSS Sec. 35', 'BNSS Sec. 173(4)', 'BNSS Sec. 187', 'BNSS Sec. 482'],
    correctIndex: 1,
    statuteRef: 'BNSS, 2023 — Sec. 173(4) (Old CrPC Sec. 154(3))',
    explanationKn: 'BNSS ಕಲಂ 173(4) ಅಡಿ SP ಗೆ ಲಿಖಿತ ದೂರು ಕಳುಹಿಸಿ, ಅಲ್ಲಿಯೂ ಕ್ರಮವಾಗದಿದ್ದರೆ ಕಲಂ 175(3) ಅಡಿ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ನ್ಯಾಯಾಲಯವನ್ನು ಸಂಪರ್ಕಿಸಬಹುದು.',
    explanationEn: 'BNSS Sec. 173(4) provides written escalation to the SP, failing which the informant may apply to the Magistrate under Sec. 175(3).'
  },

  // --- CPC & LIMITATION (4) ---
  {
    id: 'aibe-13',
    subject: 'CPC_LIMITATION',
    questionKn: 'CPC, 1908 ರ ಯಾವ ಕಲಂನಲ್ಲಿ "Res Judicata" (ಈಗಾಗಲೇ ಅಂತಿಮವಾಗಿ ತೀರ್ಮಾನವಾದ ದಾವೆಯನ್ನು ಮತ್ತೆ ಹೂಡಬಾರದು) ನಿಯಮವಿದೆ?',
    questionEn: 'The doctrine of Res Judicata (barring re-litigation of a finally decided matter between the same parties) is codified in:',
    optionsKn: ['CPC ಕಲಂ 9', 'CPC ಕಲಂ 10', 'CPC ಕಲಂ 11', 'CPC ಕಲಂ 151'],
    optionsEn: ['CPC Sec. 9', 'CPC Sec. 10', 'CPC Sec. 11', 'CPC Sec. 151'],
    correctIndex: 2,
    statuteRef: 'Code of Civil Procedure, 1908 — Sec. 11',
    explanationKn: 'CPC ಕಲಂ 10 ಬಾಕಿ ಇರುವ ದಾವೆಯ ತಡೆ (Res Sub Judice) ಮತ್ತು ಕಲಂ 11 ತೀರ್ಮಾನವಾದ ದಾವೆಯ ತಡೆ (Res Judicata) ಕುರಿತಾಗಿದೆ.',
    explanationEn: 'Sec. 10 deals with stay of parallel suits (Res Sub Judice), whereas Sec. 11 codifies Res Judicata.'
  },
  {
    id: 'aibe-14',
    subject: 'CPC_LIMITATION',
    questionKn: 'ದಾವೆ ಹಕ್ಕು (Cause of Action) ಇಲ್ಲದ ಅಥವಾ ಕಾನೂನಿನಿಂದ ನಿಷಿದ್ಧವಾದ ವಾದಪತ್ರವನ್ನು ಆರಂಭದಲ್ಲೇ ತಿರಸ್ಕರಿಸುವ CPC ನಿಯಮ ಯಾವುದು?',
    questionEn: 'Under which provision of CPC, 1908 can a Court reject a plaint at the threshold for failing to disclose a cause of action or being barred by law?',
    optionsKn: ['Order VI Rule 17', 'Order VII Rule 11', 'Order IX Rule 13', 'Order XXXIX Rule 1'],
    optionsEn: ['Order VI Rule 17', 'Order VII Rule 11', 'Order IX Rule 13', 'Order XXXIX Rule 1'],
    correctIndex: 1,
    statuteRef: 'CPC, 1908 — Order VII Rule 11',
    explanationKn: 'Order VII Rule 11(a) ದಾವೆ ಹಕ್ಕು ಇಲ್ಲದಾಗ ಮತ್ತು 11(d) ಕಾಲಮಿತಿ ಅಥವಾ ಕಾನೂನಿನಿಂದ ನಿಷಿದ್ಧವಾದಾಗ ವಾದಪತ್ರ ತಿರಸ್ಕರಿಸಲು ಅವಕಾಶ ನೀಡುತ್ತದೆ.',
    explanationEn: 'Order VII Rule 11 enables rejection of a plaint based solely on plaint averments where no cause of action exists or the suit is barred by law.'
  },
  {
    id: 'aibe-15',
    subject: 'CPC_LIMITATION',
    questionKn: 'ಕಾಲಮಿತಿ ಕಾಯ್ದೆ, 1963 ರ ಕಲಂ 5 (ವಿಳಂಬ ಮನ್ನಾ / Condonation of Delay) ಯಾವುದಕ್ಕೆ ಅನ್ವಯಿಸುವುದಿಲ್ಲ?',
    questionEn: 'Section 5 of the Limitation Act, 1963 (Condonation of Delay for sufficient cause) does NOT apply to:',
    optionsKn: ['ಮೇಲ್ಮನವಿಗಳು (Appeals)', 'ಮೂಲ ಸಿವಿಲ್ ದಾವೆಗಳು (Original Suits) & Order XXI Execution', 'ವಿಮರ್ಶಾ ಅರ್ಜಿಗಳು (Review Applications)', 'ಮಧ್ಯಂತರ ಅರ್ಜಿಗಳು'],
    optionsEn: ['Appeals', 'Original Suits & Order XXI Execution Applications', 'Review Applications', 'Interlocutory Applications'],
    correctIndex: 1,
    statuteRef: 'Limitation Act, 1963 — Sec. 5',
    explanationKn: 'ಕಲಂ 5 ಕೇವಲ ಮೇಲ್ಮನವಿ ಮತ್ತು ನಿರ್ದಿಷ್ಟ ಅರ್ಜಿಗಳಿಗೆ ಮಾತ್ರ ಅನ್ವಯ — ಮೂಲ ಸಿವಿಲ್ ದಾವೆಗಳ ಕಾಲಮಿತಿ ಮೀರಿದರೆ ಕಲಂ 3 ಅಡಿ ವಜಾ ಆಗುತ್ತದೆ.',
    explanationEn: 'Sec. 5 expressly excludes original suits and Order XXI execution proceedings; suits filed beyond limitation must be dismissed under Sec. 3.'
  },
  {
    id: 'aibe-16',
    subject: 'CPC_LIMITATION',
    questionKn: 'ವಾಣಿಜ್ಯೇತರ ಸಾಮಾನ್ಯ ಸಿವಿಲ್ ಡಿಕ್ರಿಯಲ್ಲಿ ತೀರ್ಪಿನ ದಿನಾಂಕದಿಂದ ಪಾವತಿವರೆಗೆ ನ್ಯಾಯಾಲಯ ವಿಧಿಸಬಹುದಾದ ಗರಿಷ್ಠ ಭವಿಷ್ಯದ ಬಡ್ಡಿ ದರ (CPC Sec. 34) ಎಷ್ಟು?',
    questionEn: 'Under CPC Sec. 34, future post-decree interest in a non-commercial money decree cannot exceed:',
    optionsKn: ['6% ವಾರ್ಷಿಕ', '12% ವಾರ್ಷಿಕ', '18% ವಾರ್ಷಿಕ', '24% ವಾರ್ಷಿಕ'],
    optionsEn: ['6% per annum', '12% per annum', '18% per annum', '24% per annum'],
    correctIndex: 0,
    statuteRef: 'CPC, 1908 — Sec. 34(1)',
    explanationKn: 'CPC ಕಲಂ 34(1) ರಂತೆ ವಾಣಿಜ್ಯೇತರ ಸಿವಿಲ್ ಡಿಕ್ರಿಗೆ ಭವಿಷ್ಯದ ಬಡ್ಡಿ ವಾರ್ಷಿಕ 6% ಮೀರಬಾರದು (ವಾಣಿಜ್ಯ ವ್ಯವಹಾರಕ್ಕೆ ಒಪ್ಪಂದ/ಬ್ಯಾಂಕ್ ದರ ಅನ್ವಯ).',
    explanationEn: 'Sec. 34(1) CPC caps post-decree future interest at 6% p.a. for non-commercial transactions; commercial disputes may carry contractual/bank lending rates.'
  },

  // --- CONTRACT, PROPERTY & NI ACT 138 (5) ---
  {
    id: 'aibe-17',
    subject: 'CONTRACT_PROPERTY_NI',
    questionKn: 'NI Act, 1881 ಕಲಂ 138(b) ಪ್ರಕಾರ ಬ್ಯಾಂಕ್ ರಿಟರ್ನ್ ಮೆಮೊ ಬಂದ ಎಷ್ಟು ದಿನಗಳೊಳಗೆ ಲಿಖಿತ ಬೇಡಿಕೆ ನೋಟಿಸ್ ಕಳುಹಿಸಬೇಕು?',
    questionEn: 'Under Proviso (b) to Sec. 138 of the NI Act, 1881, the statutory written demand notice must be sent within how many days of receiving the bank return memo?',
    optionsKn: ['15 ದಿನಗಳು', '30 ದಿನಗಳು', '45 ದಿನಗಳು', '90 ದಿನಗಳು'],
    optionsEn: ['15 days', '30 days', '45 days', '90 days'],
    correctIndex: 1,
    statuteRef: 'NI Act, 1881 — Sec. 138 Proviso (b)',
    explanationKn: 'ರಿಟರ್ನ್ ಮೆಮೊ ಬಂದ 30 ದಿನಗಳಲ್ಲಿ ನೋಟಿಸ್ ಕಳುಹಿಸಬೇಕು, ನೋಟಿಸ್ ತಲುಪಿದ 15 ದಿನ ಪಾವತಿ ಅವಕಾಶ ನೀಡಿ, ತಪ್ಪಿದರೆ 1 ತಿಂಗಳೊಳಗೆ ದೂರು ಸಲ್ಲಿಸಬೇಕು.',
    explanationEn: 'Notice must be sent within 30 days of the return memo; the drawer then gets 15 clear days to pay before the 1-month Sec. 142 complaint window opens.'
  },
  {
    id: 'aibe-18',
    subject: 'CONTRACT_PROPERTY_NI',
    questionKn: 'ಭಾರತೀಯ ಒಪ್ಪಂದ ಕಾಯ್ದೆ, 1872 ರ ಯಾವ ಕಲಂ ಅಡಿ ಒಪ್ಪಂದದ ನಂತರದ ಅಸಾಧ್ಯತೆ (Doctrine of Frustration) ಒಪ್ಪಂದವನ್ನು ಶೂನ್ಯಗೊಳಿಸುತ್ತದೆ?',
    questionEn: 'Supervening impossibility rendering a contract void (Doctrine of Frustration) is governed by which section of the Indian Contract Act, 1872?',
    optionsKn: ['ಕಲಂ 10', 'ಕಲಂ 27', 'ಕಲಂ 56', 'ಕಲಂ 73'],
    optionsEn: ['Sec. 10', 'Sec. 27', 'Sec. 56', 'Sec. 73'],
    correctIndex: 2,
    statuteRef: 'Indian Contract Act, 1872 — Sec. 56',
    explanationKn: 'ಕಲಂ 56 ರ ಪ್ರಕಾರ ಒಪ್ಪಂದ ಮಾಡಿಕೊಂಡ ನಂತರ ಅದು ಅಸಾಧ್ಯ ಅಥವಾ ಅಕ್ರಮವಾದರೆ ಆ ಒಪ್ಪಂದ ಶೂನ್ಯವಾಗುತ್ತದೆ (Satyabrata Ghose ತೀರ್ಪು).',
    explanationEn: 'Sec. 56 renders a contract void when performance becomes impossible or unlawful after execution (expounded in Satyabrata Ghose v. Mugneeram).'
  },
  {
    id: 'aibe-19',
    subject: 'CONTRACT_PROPERTY_NI',
    questionKn: 'ನೋಂದಣಿ ಕಾಯ್ದೆ, 1908 ಕಲಂ 17(1)(d) ಪ್ರಕಾರ ಎಷ್ಟು ಅವಧಿಯ ಸ್ಥಿರಾಸ್ತಿ ಬಾಡಿಗೆ ಒಪ್ಪಂದಕ್ಕೆ ಕಡ್ಡಾಯ ನೋಂದಣಿ ಅಗತ್ಯ?',
    questionEn: 'Under Sec. 17(1)(d) of the Registration Act, 1908, registration is compulsory for a lease of immovable property:',
    optionsKn: ['6 ತಿಂಗಳು ಮೀರಿದರೆ', '11 ತಿಂಗಳು ಇದ್ದರೆ', '1 ವರ್ಷ ಮೀರಿದರೆ ಅಥವಾ ವರ್ಷದಿಂದ ವರ್ಷಕ್ಕೆ', 'ಯಾವುದೇ ಅವಧಿಗೂ ಕಡ್ಡಾಯವಲ್ಲ'],
    optionsEn: ['Exceeding 6 months', 'Of 11 months', 'From year to year, or for any term exceeding 1 year', 'Never compulsory'],
    correctIndex: 2,
    statuteRef: 'Registration Act, 1908 — Sec. 17(1)(d)',
    explanationKn: '1 ವರ್ಷ (12 ತಿಂಗಳು) ಮೀರಿದ ಬಾಡಿಗೆ ಒಪ್ಪಂದ ನೋಂದಣಿ ಮಾಡದಿದ್ದರೆ ಕಲಂ 49 ಅಡಿ ಸಾಕ್ಷ್ಯವಾಗಿ ಸ್ವೀಕಾರವಾಗುವುದಿಲ್ಲ; ಆದ್ದರಿಂದಲೇ 11 ತಿಂಗಳ ಒಪ್ಪಂದ ಜನಪ್ರಿಯವಾಗಿದೆ.',
    explanationEn: 'Leases from year to year or exceeding 1 year require compulsory registration under Sec. 17(1)(d), failing which Sec. 49 bars evidentiary proof of lease terms.'
  },
  {
    id: 'aibe-20',
    subject: 'CONTRACT_PROPERTY_NI',
    questionKn: 'ಭಾರತೀಯ ಉತ್ತರಾಧಿಕಾರ ಕಾಯ್ದೆ, 1925 ಕಲಂ 63 ರ ಪ್ರಕಾರ ಸಿಂಧು ಉಯಿಲಿಗೆ (Unprivileged Will) ಕನಿಷ್ಠ ಎಷ್ಟು ಸಾಕ್ಷಿಗಳ ಸಹಿ ಕಡ್ಡಾಯ?',
    questionEn: 'Under Sec. 63(c) of the Indian Succession Act, 1925, a valid unprivileged Will must be attested by at least how many witnesses?',
    optionsKn: ['ಸಾಕ್ಷಿ ಅಗತ್ಯವಿಲ್ಲ', '1 ಸಾಕ್ಷಿ', '2 ಸ್ವತಂತ್ರ ಸಾಕ್ಷಿಗಳು', '3 ಸಾಕ್ಷಿಗಳು'],
    optionsEn: ['No witness required', '1 witness', '2 independent witnesses', '3 witnesses'],
    correctIndex: 2,
    statuteRef: 'Indian Succession Act, 1925 — Sec. 63(c)',
    explanationKn: 'ಉಯಿಲು ಬರೆಯುವವರ ಸಹಿಯನ್ನು ಕಂಡ ಕನಿಷ್ಠ ಇಬ್ಬರು ಸ್ವತಂತ್ರ ಸಾಕ್ಷಿಗಳ (ಫಲಾನುಭವಿಗಳಲ್ಲದವರ) ಸಹಿ ಕಡ್ಡಾಯ; ನೋಂದಣಿ ಮಾತ್ರ ಐಚ್ಛಿಕ (Sec. 18(e)).',
    explanationEn: 'At least two attesting witnesses are mandatory under Sec. 63(c) for validity; Sub-Registrar registration remains optional under Sec. 18(e).'
  },
  {
    id: 'aibe-21',
    subject: 'CONTRACT_PROPERTY_NI',
    questionKn: 'ಬಡ್ಡಿ ದರ ನಮೂದಿಸದ ಪ್ರಾಮಿಸರಿ ನೋಟ್ ಅಥವಾ ಚೆಕ್‌ಗೆ NI Act, 1881 ಕಲಂ 80 ರ ಅಡಿ ಶಾಸನಬದ್ಧ ಬಡ್ಡಿ ದರ ಎಷ್ಟು?',
    questionEn: 'When no rate of interest is specified in a negotiable instrument, what statutory rate applies under Sec. 80 of the NI Act, 1881?',
    optionsKn: ['6% ವಾರ್ಷಿಕ', '9% ವಾರ್ಷಿಕ', '12% ವಾರ್ಷಿಕ', '18% ವಾರ್ಷಿಕ'],
    optionsEn: ['6% per annum', '9% per annum', '12% per annum', '18% per annum'],
    correctIndex: 3,
    statuteRef: 'NI Act, 1881 — Sec. 80',
    explanationKn: 'NI Act ಕಲಂ 80 ರ ಪ್ರಕಾರ ದಾಖಲೆಯಲ್ಲಿ ಬಡ್ಡಿ ದರ ನಮೂದಿಸದಿದ್ದಾಗ ವಾರ್ಷಿಕ 18% ಶಾಸನಬದ್ಧ ಬಡ್ಡಿ ದರ ಅನ್ವಯಿಸುತ್ತದೆ.',
    explanationEn: 'Sec. 80 of the NI Act fixes 18% per annum as the statutory rate where no interest rate is specified in the instrument.'
  },

  // --- FAMILY, CITIZEN LAWS & BCI PROFESSIONAL ETHICS (4) ---
  {
    id: 'aibe-22',
    subject: 'FAMILY_ETHICS_CITIZEN',
    questionKn: 'Vineeta Sharma v. Rakesh Sharma (2020) ತೀರ್ಪಿನಂತೆ ಹಿಂದೂ ಉತ್ತರಾಧಿಕಾರ ಕಾಯ್ದೆ ಕಲಂ 6 ಅಡಿ ಹೆಣ್ಣುಮಗಳ ಪೂರ್ವಜರ ಆಸ್ತಿ ಹಕ್ಕು:',
    questionEn: 'Under Vineeta Sharma v. Rakesh Sharma (2020) interpreting amended Sec. 6 of the Hindu Succession Act, 1956, a daughter becomes a coparcener:',
    optionsKn: ['ತಂದೆ 09-09-2005 ರಂದು ಜೀವಂತವಿದ್ದರೆ ಮಾತ್ರ', 'ಹುಟ್ಟಿನಿಂದಲೇ (ತಂದೆ 09-09-2005 ರಂದು ಜೀವಂತವಿದ್ದರೂ ಇಲ್ಲದಿದ್ದರೂ)', 'ಮದುವೆಯಾಗದಿದ್ದರೆ ಮಾತ್ರ', 'ಸಹೋದರರು ಒಪ್ಪಿದರೆ ಮಾತ್ರ'],
    optionsEn: ['Only if father was alive on 09-09-2005', 'By birth, irrespective of whether father was alive on 09-09-2005', 'Only if unmarried', 'Only with brothers’ consent'],
    correctIndex: 1,
    statuteRef: 'HSA, 1956 — Sec. 6 • (2020) 9 SCC 1',
    explanationKn: '3 ನ್ಯಾಯಾಧೀಶರ ಪೀಠವು ಹೆಣ್ಣುಮಗಳಿಗೆ ಹುಟ್ಟಿನಿಂದಲೇ ಸಮಾನ ಸಹ-ವಾರಸುದಾರಿಕೆಯ (Coparcener) ಹಕ್ಕಿದೆ ಎಂದು ತೀರ್ಪು ನೀಡಿ Prakash v. Phulavati ಯನ್ನು ರದ್ದುಪಡಿಸಿತು.',
    explanationEn: 'The 3-judge bench held that coparcenary right is conferred by birth regardless of whether the father was living on 9 Sept 2005.'
  },
  {
    id: 'aibe-23',
    subject: 'FAMILY_ETHICS_CITIZEN',
    questionKn: 'ಗ್ರಾಹಕ ಸಂರಕ್ಷಣಾ ನಿಯಮಗಳು, 2021 ರ ಪ್ರಕಾರ ಜಿಲ್ಲಾ ಗ್ರಾಹಕ ಆಯೋಗದ (District Commission) ಆರ್ಥಿಕ ವ್ಯಾಪ್ತಿ ಮಿತಿ ಎಷ್ಟು?',
    questionEn: 'Under the Consumer Protection (Jurisdiction of Commissions) Rules, 2021, the pecuniary jurisdiction of a District Consumer Commission covers consideration paid up to:',
    optionsKn: ['₹20 ಲಕ್ಷದವರೆಗೆ', '₹50 ಲಕ್ಷದವರೆಗೆ', '₹1 ಕೋಟಿಯವರೆಗೆ', '₹2 ಕೋಟಿಯವರೆಗೆ'],
    optionsEn: ['Up to ₹20 Lakh', 'Up to ₹50 Lakh', 'Up to ₹1 Crore', 'Up to ₹2 Crore'],
    correctIndex: 1,
    statuteRef: 'CPA, 2019 Sec. 34 & Jurisdiction Rules, 2021',
    explanationKn: '2021 ರ ಪರಿಷ್ಕೃತ ನಿಯಮಗಳಂತೆ ಜಿಲ್ಲಾ ಆಯೋಗ ≤₹50 ಲಕ್ಷ (≤₹5 ಲಕ್ಷ ಶುಲ್ಕ ₹0), ರಾಜ್ಯ ಆಯೋಗ ₹50 ಲಕ್ಷ–₹2 ಕೋಟಿ, ರಾಷ್ಟ್ರೀಯ ಆಯೋಗ >₹2 ಕೋಟಿ.',
    explanationEn: 'The 2021 Rules set pecuniary limits at ≤₹50L (District), >₹50L to ₹2Cr (State), and >₹2Cr (National) based on consideration paid.'
  },
  {
    id: 'aibe-24',
    subject: 'FAMILY_ETHICS_CITIZEN',
    questionKn: 'Bar Council of India (BCI) Rules ನ ಯಾವ ನಿಯಮವು ವಕೀಲರು ನೇರ ಅಥವಾ ಪರೋಕ್ಷವಾಗಿ ಜಾಹೀರಾತು ನೀಡುವುದನ್ನು (Solicitation) ನಿಷೇಧಿಸುತ್ತದೆ?',
    questionEn: 'Which Bar Council of India Rule prohibits advocates from soliciting work or advertising directly or indirectly?',
    optionsKn: ['BCI Rule 11', 'BCI Rule 22', 'BCI Rule 36 (Part VI, Ch. II)', 'BCI Rule 49'],
    optionsEn: ['BCI Rule 11', 'BCI Rule 22', 'BCI Rule 36 (Part VI, Ch. II)', 'BCI Rule 49'],
    correctIndex: 2,
    statuteRef: 'Advocates Act, 1961 • BCI Rules Part VI, Ch. II, Rule 36',
    explanationKn: 'BCI Rule 36 ವಕೀಲರ ವೃತ್ತಿಪರ ಜಾಹೀರಾತು, ದಲ್ಲಾಳಿಗಳು ಮತ್ತು ಕ್ಲೈಂಟ್ ಆಕರ್ಷಣೆಯನ್ನು ನಿಷೇಧಿಸುತ್ತದೆ (ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಕೇವಲ 5 ಮೂಲ ಮಾಹಿತಿಗಳಿಗೆ ಮಾತ್ರ ಅನುಮತಿ).',
    explanationEn: 'Rule 36 bars advertising and solicitation by advocates, permitting only 5 basic informational particulars on an advocate’s website.'
  },
  {
    id: 'aibe-25',
    subject: 'FAMILY_ETHICS_CITIZEN',
    questionKn: 'RTI ಕಾಯ್ದೆ, 2005 ರ ಪ್ರಕಾರ ವ್ಯಕ್ತಿಯ "ಜೀವ ಅಥವಾ ಸ್ವಾತಂತ್ರ್ಯ" (Life or Liberty) ಗೆ ಸಂಬಂಧಿಸಿದ ಮಾಹಿತಿಯನ್ನು PIO ಎಷ್ಟು ಸಮಯದಲ್ಲಿ ನೀಡಬೇಕು?',
    questionEn: 'Under the Proviso to Sec. 7(1) of the RTI Act, 2005, information concerning the "life or liberty of a person" must be supplied within:',
    optionsKn: ['24 ಗಂಟೆಗಳು', '48 ಗಂಟೆಗಳು', '7 ದಿನಗಳು', '30 ದಿನಗಳು'],
    optionsEn: ['24 hours', '48 hours', '7 days', '30 days'],
    correctIndex: 1,
    statuteRef: 'RTI Act, 2005 — Sec. 7(1) Proviso',
    explanationKn: 'ಸಾಮಾನ್ಯ RTI ಅರ್ಜಿಗೆ 30 ದಿನ ಗಡುವು; ಆದರೆ ಜೀವ ಅಥವಾ ಸ್ವಾತಂತ್ರ್ಯಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ಮಾಹಿತಿಯನ್ನು ಕಡ್ಡಾಯವಾಗಿ 48 ಗಂಟೆಗಳೊಳಗೆ ನೀಡಬೇಕು.',
    explanationEn: 'While standard RTI replies carry a 30-day limit, requests affecting life or liberty must be answered strictly within 48 hours.'
  },
  // --- CONSTITUTIONAL LAW (+5 -> 10) ---
  {
    id: 'aibe-26',
    subject: 'CONSTITUTIONAL',
    questionKn: 'ಒಂದೇ ಅಪರಾಧಕ್ಕೆ ಒಬ್ಬ ವ್ಯಕ್ತಿಯನ್ನು ಒಂದಕ್ಕಿಂತ ಹೆಚ್ಚು ಬಾರಿ ವಿಚಾರಣೆ ಮತ್ತು ಶಿಕ್ಷೆಗೆ ಒಳಪಡಿಸುವಂತಿಲ್ಲ (Double Jeopardy) ಎಂಬ ರಕ್ಷಣೆ ಸಂವಿಧಾನದ ಯಾವ ವಿಧಿಯಲ್ಲಿದೆ?',
    questionEn: 'Protection against Double Jeopardy ("no person shall be prosecuted and punished for the same offence more than once") is guaranteed under:',
    optionsKn: ['ವಿಧಿ 20(1)', 'ವಿಧಿ 20(2)', 'ವಿಧಿ 20(3)', 'ವಿಧಿ 21A'],
    optionsEn: ['Article 20(1)', 'Article 20(2)', 'Article 20(3)', 'Article 21A'],
    correctIndex: 1,
    statuteRef: 'Constitution of India — Art. 20(2)',
    explanationKn: 'ವಿಧಿ 20(1) ಪೂರ್ವಾನ್ವಯ ಕ್ರಿಮಿನಲ್ ಕಾನೂನು ನಿಷೇಧ, 20(2) ದ್ವಿ-ಶಿಕ್ಷೆ (Double Jeopardy) ರಕ್ಷಣೆ ಮತ್ತು 20(3) ಸ್ವಯಂ-ಸಾಕ್ಷ್ಯ ನಿಷೇಧ ನೀಡುತ್ತದೆ.',
    explanationEn: 'Art. 20(1) bars ex post facto criminal laws, Art. 20(2) protects against Double Jeopardy, and Art. 20(3) bars testimonial self-incrimination.'
  },
  {
    id: 'aibe-27',
    subject: 'CONSTITUTIONAL',
    questionKn: 'ಸಂವಿಧಾನದ ವಿಧಿ 22(2) ರ ಪ್ರಕಾರ ಬಂಧಿಸಲ್ಪಟ್ಟ ವ್ಯಕ್ತಿಯನ್ನು (ಪ್ರಯಾಣದ ಅವಧಿ ಹೊರತುಪಡಿಸಿ) ಎಷ್ಟು ಗಂಟೆಗಳೊಳಗೆ ಹತ್ತಿರದ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ಮುಂದೆ ಹಾಜರುಪಡಿಸಬೇಕು?',
    questionEn: 'Under Article 22(2) of the Constitution, every arrested and detained person must be produced before the nearest Magistrate (excluding journey time) within:',
    optionsKn: ['12 ಗಂಟೆಗಳು', '24 ಗಂಟೆಗಳು', '48 ಗಂಟೆಗಳು', '72 ಗಂಟೆಗಳು'],
    optionsEn: ['12 hours', '24 hours', '48 hours', '72 hours'],
    correctIndex: 1,
    statuteRef: 'Constitution Art. 22(2) • BNSS Sec. 58',
    explanationKn: 'ಬಂಧನವಾದ 24 ಗಂಟೆಗಳೊಳಗೆ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ಮುಂದೆ ಹಾಜರುಪಡಿಸುವುದು ಮೂಲಭೂತ ಹಕ್ಕು (BNSS ಕಲಂ 58 ರಲ್ಲೂ ಇದೇ ಕಡ್ಡಾಯ ನಿಯಮವಿದೆ).',
    explanationEn: 'Production before a Magistrate within 24 hours of arrest (excluding necessary travel time) is a constitutional mandate mirrored in BNSS Sec. 58.'
  },
  {
    id: 'aibe-28',
    subject: 'CONSTITUTIONAL',
    questionKn: 'ಸುಪ್ರೀಂ ಕೋರ್ಟ್ ಘೋಷಿಸಿದ ಕಾನೂನು ಭಾರತದ ಎಲ್ಲಾ ನ್ಯಾಯಾಲಯಗಳಿಗೆ ಬದ್ಧವಾಗಿರುತ್ತದೆ ಎಂಬ ನಿಯಮ ಯಾವ ಸಂವಿಧಾನ ವಿಧಿಯಲ್ಲಿದೆ?',
    questionEn: 'Which Article declares that the law laid down by the Supreme Court shall be binding on all courts within the territory of India?',
    optionsKn: ['ವಿಧಿ 131', 'ವಿಧಿ 136', 'ವಿಧಿ 141', 'ವಿಧಿ 143'],
    optionsEn: ['Article 131', 'Article 136', 'Article 141', 'Article 143'],
    correctIndex: 2,
    statuteRef: 'Constitution of India — Art. 141',
    explanationKn: 'ವಿಧಿ 141 ಪೂರ್ವನಿದರ್ಶನ ಸಿದ್ಧಾಂತಕ್ಕೆ (Doctrine of Precedent / Stare Decisis) ಸಾಂವಿಧಾನಿಕ ಬಲ ನೀಡುತ್ತದೆ.',
    explanationEn: 'Article 141 constitutionally entrenches the doctrine of binding precedent for all Supreme Court declarations of law across India.'
  },
  {
    id: 'aibe-29',
    subject: 'CONSTITUTIONAL',
    questionKn: 'ಅಧೀನ ನ್ಯಾಯಾಧಿಕರಣವು ತನ್ನ ಅಧಿಕಾರ ವ್ಯಾಪ್ತಿ ಮೀರಿ ಅಥವಾ ಕಾನೂನಿನ ಸ್ಪಷ್ಟ ದೋಷದೊಂದಿಗೆ ನೀಡಿದ ಆದೇಶವನ್ನು ರದ್ದುಪಡಿಸಲು ಯಾವ ರಿಟ್ ಹೊರಡಿಸಲಾಗುತ್ತದೆ?',
    questionEn: 'Which writ is issued by a superior court to quash an order of an inferior tribunal passed without jurisdiction or suffering from an error apparent on the face of record?',
    optionsKn: ['Mandamus', 'Certiorari', 'Quo Warranto', 'Habeas Corpus'],
    optionsEn: ['Mandamus', 'Certiorari', 'Quo Warranto', 'Habeas Corpus'],
    correctIndex: 1,
    statuteRef: 'Constitution Arts. 32 & 226',
    explanationKn: 'Prohibition ನಡೆಯುತ್ತಿರುವ ಪ್ರಕ್ರಿಯೆಯನ್ನು ತಡೆಯುತ್ತದೆ; Certiorari ಈಗಾಗಲೇ ನೀಡಿದ ಅಕ್ರಮ ಆದೇಶವನ್ನು ರದ್ದುಪಡಿಸುತ್ತದೆ.',
    explanationEn: 'While Prohibition prevents a tribunal from continuing beyond jurisdiction, Certiorari quashes an order already passed.'
  },
  {
    id: 'aibe-30',
    subject: 'CONSTITUTIONAL',
    questionKn: '44ನೇ ಸಂವಿಧಾನ ತಿದ್ದುಪಡಿ (1978) ನಂತರ "ಆಸ್ತಿಯ ಹಕ್ಕು" (Right to Property) ಪ್ರಸ್ತುತ ಯಾವ ಹಕ್ಕಾಗಿದೆ?',
    questionEn: 'Following the 44th Constitutional Amendment Act, 1978, the Right to Property is presently recognised as:',
    optionsKn: ['ವಿಧಿ 19(1)(f) ಅಡಿ ಮೂಲಭೂತ ಹಕ್ಕು', 'ವಿಧಿ 300A ಅಡಿ ಸಾಂವಿಧಾನಿಕ / ಕಾನೂನು ಹಕ್ಕು', 'ಕೇವಲ ನಿರ್ದೇಶಕ ತತ್ವ', 'ಯಾವುದೇ ಹಕ್ಕಲ್ಲ'],
    optionsEn: ['Fundamental Right under Art. 19(1)(f)', 'Constitutional / Legal Right under Art. 300A', 'Only a Directive Principle', 'Not a recognised right'],
    correctIndex: 1,
    statuteRef: 'Constitution Art. 300A (44th Amendment, 1978)',
    explanationKn: 'ವಿಧಿ 300A ಪ್ರಕಾರ ಕಾನೂನಿನ ಅಧಿಕಾರವಿಲ್ಲದೆ ಯಾವುದೇ ವ್ಯಕ್ತಿಯ ಆಸ್ತಿಯನ್ನು ಕಸಿದುಕೊಳ್ಳುವಂತಿಲ್ಲ — ಇದು ಪ್ರಮುಖ ಸಾಂವಿಧಾನಿಕ ಹಕ್ಕು.',
    explanationEn: 'Article 300A guarantees that no person shall be deprived of property save by authority of law, making it a valuable constitutional right.'
  },

  // --- BNS / BNSS / BSA 2023 (+6 -> 13) ---
  {
    id: 'aibe-31',
    subject: 'BNS_BNSS_BSA',
    questionKn: 'ಬಂಧನದ ಭೀತಿ ಇರುವ ವ್ಯಕ್ತಿಗೆ "ನಿರೀಕ್ಷಣಾ ಜಾಮೀನು" (Anticipatory Bail — ಹಳೆಯ CrPC ಕಲಂ 438) ಈಗ BNSS, 2023 ರ ಯಾವ ಕಲಂನಲ್ಲಿದೆ?',
    questionEn: 'Anticipatory Bail (direction for grant of bail to a person apprehending arrest, old CrPC Sec. 438) is now governed by which BNSS, 2023 section?',
    optionsKn: ['BNSS ಕಲಂ 438', 'BNSS ಕಲಂ 482', 'BNSS ಕಲಂ 483', 'BNSS ಕಲಂ 528'],
    optionsEn: ['BNSS Sec. 438', 'BNSS Sec. 482', 'BNSS Sec. 483', 'BNSS Sec. 528'],
    correctIndex: 1,
    statuteRef: 'BNSS, 2023 — Sec. 482 (Old CrPC Sec. 438)',
    explanationKn: 'ಎಚ್ಚರಿಕೆ: ಹಳೆಯ CrPC 482 ಹೈಕೋರ್ಟ್ ಅಧಿಕಾರವಾಗಿತ್ತು; ಆದರೆ ಹೊಸ BNSS ಕಲಂ 482 "ನಿರೀಕ್ಷಣಾ ಜಾಮೀನು" (Anticipatory Bail) ಕುರಿತಾಗಿದೆ!',
    explanationEn: 'Key AIBE distinction: BNSS Sec. 482 now deals with Anticipatory Bail (replacing CrPC Sec. 438), whereas High Court inherent powers moved to Sec. 528.'
  },
  {
    id: 'aibe-32',
    subject: 'BNS_BNSS_BSA',
    questionKn: 'FIR ಅಥವಾ ಕ್ರಿಮಿನಲ್ ಪ್ರಕ್ರಿಯೆ ರದ್ದುಪಡಿಸುವ (Quashing) ಹೈಕೋರ್ಟ್‌ನ ಅಂತರ್ಗತ ಅಧಿಕಾರ (ಹಳೆಯ CrPC ಕಲಂ 482) BNSS, 2023 ರ ಯಾವ ಕಲಂಗೆ ಸ್ಥಳಾಂತರಗೊಂಡಿದೆ?',
    questionEn: 'Inherent powers of the High Court to quash FIRs or prevent abuse of process (old CrPC Sec. 482) are now codified under:',
    optionsKn: ['BNSS ಕಲಂ 482', 'BNSS ಕಲಂ 500', 'BNSS ಕಲಂ 528', 'BNSS ಕಲಂ 531'],
    optionsEn: ['BNSS Sec. 482', 'BNSS Sec. 500', 'BNSS Sec. 528', 'BNSS Sec. 531'],
    correctIndex: 2,
    statuteRef: 'BNSS, 2023 — Sec. 528 (Old CrPC Sec. 482)',
    explanationKn: 'BNSS ಕಲಂ 528 ಹೈಕೋರ್ಟ್‌ನ ಅಂತರ್ಗತ ಅಧಿಕಾರವನ್ನು ಉಳಿಸಿಕೊಂಡಿದ್ದು, State of Haryana v. Bhajan Lal ತತ್ವಗಳು ಇಲ್ಲಿಯೂ ಅನ್ವಯಿಸುತ್ತವೆ.',
    explanationEn: 'BNSS Sec. 528 preserves High Court inherent powers (verbatim successor to CrPC Sec. 482) for securing the ends of justice.'
  },
  {
    id: 'aibe-33',
    subject: 'BNS_BNSS_BSA',
    questionKn: 'ಮರಣಪೂರ್ವ ಹೇಳಿಕೆ (Dying Declaration — ಹಳೆಯ ಸಾಕ್ಷ್ಯ ಕಾಯ್ದೆ ಕಲಂ 32(1)) ಈಗ BSA, 2023 ರ ಯಾವ ಕಲಂನಲ್ಲಿದೆ?',
    questionEn: 'Admissibility of a Dying Declaration (statement as to cause of death, old IEA Sec. 32(1)) is now placed in which section of BSA, 2023?',
    optionsKn: ['BSA ಕಲಂ 23', 'BSA ಕಲಂ 26(a)', 'BSA ಕಲಂ 32', 'BSA ಕಲಂ 63'],
    optionsEn: ['BSA Sec. 23', 'BSA Sec. 26(a)', 'BSA Sec. 32', 'BSA Sec. 63'],
    correctIndex: 1,
    statuteRef: 'BSA, 2023 — Sec. 26(a) (Old IEA Sec. 32(1))',
    explanationKn: 'BSA ಕಲಂ 26 ಹಳೆಯ IEA ಕಲಂ 32 ರ ಸಮಾನವಾಗಿದ್ದು, ಅದರ ಉಪವಿಧಿ (a) ಮರಣದ ಕಾರಣದ ಹೇಳಿಕೆಯನ್ನು (Dying Declaration) ಒಳಗೊಂಡಿದೆ.',
    explanationEn: 'BSA Sec. 26 corresponds to old IEA Sec. 32, with clause (a) specifically governing dying declarations relating to cause of death.'
  },
  {
    id: 'aibe-34',
    subject: 'BNS_BNSS_BSA',
    questionKn: 'ಮಾನಹಾನಿ (Defamation — ಹಳೆಯ IPC 499/500) BNS, 2023 ರ ಯಾವ ಕಲಂನಲ್ಲಿದ್ದು, ಹೊಸದಾಗಿ "ಸಮುದಾಯ ಸೇವೆ" (Community Service) ಶಿಕ್ಷೆಯ ಆಯ್ಕೆ ಹೊಂದಿದೆ?',
    questionEn: 'Which section of BNS, 2023 consolidates Defamation (old IPC Secs. 499/500) and newly introduces Community Service as a punishment option?',
    optionsKn: ['BNS ಕಲಂ 303', 'BNS ಕಲಂ 318', 'BNS ಕಲಂ 351', 'BNS ಕಲಂ 356'],
    optionsEn: ['BNS Sec. 303', 'BNS Sec. 318', 'BNS Sec. 351', 'BNS Sec. 356'],
    correctIndex: 3,
    statuteRef: 'BNS, 2023 — Sec. 356(1) & (2)',
    explanationKn: 'BNS ಕಲಂ 356(2) ರಲ್ಲಿ ಮಾನಹಾನಿಗೆ 2 ವರ್ಷದವರೆಗೆ ಸಾದಾ ಜೈಲು, ದಂಡ ಅಥವಾ "ಸಮುದಾಯ ಸೇವೆ" ವಿಧಿಸಲು ನ್ಯಾಯಾಲಯಕ್ಕೆ ಅಧಿಕಾರ ನೀಡಲಾಗಿದೆ.',
    explanationEn: 'BNS Sec. 356(2) adds Community Service alongside simple imprisonment up to 2 years or fine as an alternative sentence for defamation.'
  },
  {
    id: 'aibe-35',
    subject: 'BNS_BNSS_BSA',
    questionKn: 'ಕಳ್ಳತನ (Theft — ಹಳೆಯ IPC 378/379) BNS, 2023 ರ ಯಾವ ಕಲಂನಲ್ಲಿದೆ?',
    questionEn: 'Theft (formerly IPC Secs. 378 & 379) is defined and penalised under which section of BNS, 2023?',
    optionsKn: ['BNS ಕಲಂ 303', 'BNS ಕಲಂ 304', 'BNS ಕಲಂ 309', 'BNS ಕಲಂ 316'],
    optionsEn: ['BNS Sec. 303', 'BNS Sec. 304', 'BNS Sec. 309', 'BNS Sec. 316'],
    correctIndex: 0,
    statuteRef: 'BNS, 2023 — Sec. 303 (Snatching is Sec. 304)',
    explanationKn: 'BNS ಕಲಂ 303 ಕಳ್ಳತನದ ವ್ಯಾಖ್ಯಾನ ಮತ್ತು ಶಿಕ್ಷೆ ನೀಡುತ್ತದೆ (₹5,000 ಕ್ಕಿಂತ ಕಡಿಮೆ ಮೌಲ್ಯದ ಮೊದಲ ಕಳ್ಳತನಕ್ಕೆ ಆಸ್ತಿ ಮರಳಿಸಿದರೆ ಸಮುದಾಯ ಸೇವೆ ಅವಕಾಶವಿದೆ); ಕಲಂ 304 "Snatching" ಕುರಿತಾಗಿದೆ.',
    explanationEn: 'BNS Sec. 303 covers Theft (introducing community service for first-time theft under ₹5,000 upon return), while Sec. 304 introduces Snatching.'
  },
  {
    id: 'aibe-36',
    subject: 'BNS_BNSS_BSA',
    questionKn: 'ಪತ್ನಿ, ಮಕ್ಕಳು ಮತ್ತು ಪೋಷಕರ ಜೀವನಾಂಶ (Maintenance — ಹಳೆಯ CrPC ಕಲಂ 125) ಈಗ BNSS, 2023 ರ ಯಾವ ಕಲಂನಲ್ಲಿದೆ?',
    questionEn: 'Order for maintenance of wives, children, and parents (classic CrPC Sec. 125) is now codified under which section of BNSS, 2023?',
    optionsKn: ['BNSS ಕಲಂ 125', 'BNSS ಕಲಂ 144', 'BNSS ಕಲಂ 163', 'BNSS ಕಲಂ 173'],
    optionsEn: ['BNSS Sec. 125', 'BNSS Sec. 144', 'BNSS Sec. 163', 'BNSS Sec. 173'],
    correctIndex: 1,
    statuteRef: 'BNSS, 2023 — Sec. 144 (Old CrPC Sec. 125)',
    explanationKn: 'ಗಮನಿಸಿ: ಹಳೆಯ CrPC 144 ನಿಷೇಧಾಜ್ಞೆಯಾಗಿತ್ತು (ಈಗ BNSS 163); ಆದರೆ ಹೊಸ BNSS ಕಲಂ 144 ಜೀವನಾಂಶ (Maintenance) ಕುರಿತಾಗಿದೆ!',
    explanationEn: 'Another vital AIBE switch: BNSS Sec. 144 now covers Maintenance (old CrPC 125), while prohibitory orders moved to BNSS Sec. 163.'
  },

  // --- CPC & LIMITATION (+5 -> 9) ---
  {
    id: 'aibe-37',
    subject: 'CPC_LIMITATION',
    questionKn: 'ಒಂದೇ ವಿವಾದದ ಕುರಿತು ಹಿಂದೆಯೇ ಸಿವಿಲ್ ದಾವೆ ಬಾಕಿ ಇರುವಾಗ, ನಂತರ ಹೂಡಿದ ಎರಡನೇ ದಾವೆಯ ವಿಚಾರಣೆಗೆ ತಡೆ ನೀಡುವ (Res Sub Judice) CPC ಕಲಂ ಯಾವುದು?',
    questionEn: 'Stay of a subsequently instituted civil suit where the same matter is already pending between the same parties (Res Sub Judice) is under:',
    optionsKn: ['CPC ಕಲಂ 9', 'CPC ಕಲಂ 10', 'CPC ಕಲಂ 11', 'CPC ಕಲಂ 20'],
    optionsEn: ['CPC Sec. 9', 'CPC Sec. 10', 'CPC Sec. 11', 'CPC Sec. 20'],
    correctIndex: 1,
    statuteRef: 'Code of Civil Procedure, 1908 — Sec. 10',
    explanationKn: 'CPC ಕಲಂ 10 ಒಂದೇ ವಿಷಯದಲ್ಲಿ ಪರಸ್ಪರ ವಿರುದ್ಧ ತೀರ್ಪು ಬರುವುದನ್ನು ತಡೆಯಲು ಎರಡನೇ ದಾವೆಯ ವಿಚಾರಣೆಯನ್ನು ತಡೆಹಿಡಿಯುತ್ತದೆ.',
    explanationEn: 'Sec. 10 CPC stays the trial of the later parallel suit to prevent conflicting decrees by two courts of concurrent jurisdiction.'
  },
  {
    id: 'aibe-38',
    subject: 'CPC_LIMITATION',
    questionKn: 'ಸಿವಿಲ್ ದಾವೆ ನಡೆಯುತ್ತಿರುವಾಗ ಆಸ್ತಿ ಪರಭಾರೆ ಅಥವಾ ನಾಶ ತಡೆಯಲು "ತಾತ್ಕಾಲಿಕ ತಡೆಯಾಜ್ಞೆ" (Temporary Injunction) ಕೋರುವ CPC ಆದೇಶ ಯಾವುದು?',
    questionEn: 'An application for a Temporary Injunction during the pendency of a civil suit is governed by which Order of CPC, 1908?',
    optionsKn: ['Order VII', 'Order XXI', 'Order XXXIX (Rules 1 & 2)', 'Order XLI'],
    optionsEn: ['Order VII', 'Order XXI', 'Order XXXIX (Rules 1 & 2)', 'Order XLI'],
    correctIndex: 2,
    statuteRef: 'CPC, 1908 — Order XXXIX Rules 1 & 2',
    explanationKn: 'Order XXXIX ಅಡಿ ತಾತ್ಕಾಲಿಕ ತಡೆಯಾಜ್ಞೆಗೆ 3 ಅಂಶಗಳು ಬೇಕು: Prima Facie Case, Balance of Convenience ಮತ್ತು Irreparable Injury.',
    explanationEn: 'Grant of a Temporary Injunction under Order XXXIX rests on the trinity test: prima facie case, balance of convenience, and irreparable injury.'
  },
  {
    id: 'aibe-39',
    subject: 'CPC_LIMITATION',
    questionKn: 'ನ್ಯಾಯದ ಹಿತದೃಷ್ಟಿಯಿಂದ ಮತ್ತು ಪ್ರಕ್ರಿಯೆಯ ದುರುಪಯೋಗ ತಡೆಯಲು ಸಿವಿಲ್ ನ್ಯಾಯಾಲಯಗಳ ಅಂತರ್ಗತ ಅಧಿಕಾರವನ್ನು (Inherent Powers) ಉಳಿಸುವ CPC ಕಲಂ ಯಾವುದು?',
    questionEn: 'Which section of CPC, 1908 saves the inherent powers of civil courts to make orders necessary for the ends of justice?',
    optionsKn: ['CPC ಕಲಂ 115', 'CPC ಕಲಂ 148', 'CPC ಕಲಂ 151', 'CPC ಕಲಂ 152'],
    optionsEn: ['CPC Sec. 115', 'CPC Sec. 148', 'CPC Sec. 151', 'CPC Sec. 152'],
    correctIndex: 2,
    statuteRef: 'CPC, 1908 — Sec. 151',
    explanationKn: 'ಕೋಡ್‌ನಲ್ಲಿ ನಿರ್ದಿಷ್ಟ ನಿಯಮ ಇಲ್ಲದ ಸಂದರ್ಭದಲ್ಲಿ ನ್ಯಾಯ ಕಾಪಾಡಲು ಸಿವಿಲ್ ನ್ಯಾಯಾಲಯಗಳು ಕಲಂ 151 ರ ಅಂತರ್ಗತ ಅಧಿಕಾರ ಬಳಸುತ್ತವೆ.',
    explanationEn: 'Sec. 151 recognises every civil court’s inherent power to act ex debito justitiae where the Code does not make an express contrary provision.'
  },
  {
    id: 'aibe-40',
    subject: 'CPC_LIMITATION',
    questionKn: 'CPC ಕಲಂ 80 ರ ಪ್ರಕಾರ ಸರ್ಕಾರ ಅಥವಾ ಸರ್ಕಾರಿ ಅಧಿಕಾರಿಯ ವಿರುದ್ಧ ಸಿವಿಲ್ ದಾವೆ ಹೂಡುವ ಮುನ್ನ ಎಷ್ಟು ಅವಧಿಯ ಲಿಖಿತ ನೋಟಿಸ್ ನೀಡುವುದು ಕಡ್ಡಾಯ?',
    questionEn: 'Under Sec. 80 of CPC, 1908, before instituting a civil suit against the Government or a public officer for an official act, mandatory prior written notice is:',
    optionsKn: ['15 ದಿನಗಳು', '30 ದಿನಗಳು', '2 ತಿಂಗಳು', '6 ತಿಂಗಳು'],
    optionsEn: ['15 days', '30 days', '2 months', '6 months'],
    correctIndex: 2,
    statuteRef: 'CPC, 1908 — Sec. 80(1) & (2)',
    explanationKn: 'CPC ಕಲಂ 80(1) ಅಡಿ 2 ತಿಂಗಳ ಪೂರ್ವ ನೋಟಿಸ್ ಕಡ್ಡಾಯ; ಅತ್ಯಂತ ತುರ್ತು ಪರಿಹಾರವಿದ್ದಾಗ ಮಾತ್ರ ಕಲಂ 80(2) ಅಡಿ ನ್ಯಾಯಾಲಯದ ಅನುಮತಿ ಪಡೆದು ದಾವೆ ಹೂಡಬಹುದು.',
    explanationEn: 'Sec. 80(1) mandates a 2-month prior notice to the Government/public officer, dispensable only for urgent relief with court leave under Sec. 80(2).'
  },
  {
    id: 'aibe-41',
    subject: 'CPC_LIMITATION',
    questionKn: 'ಕಾಲಮಿತಿ ಕಾಯ್ದೆ, 1963 ರ ಕಲಂ 18 ರ ಪ್ರಕಾರ ಸಾಲದ ಲಿಖಿತ ಒಪ್ಪಿಗೆ (Acknowledgment in Writing) ಹೊಸ ಕಾಲಮಿತಿ ಅವಧಿ ಆರಂಭಿಸಲು ಯಾವಾಗ ಮಾಡಿರಬೇಕು?',
    questionEn: 'Under Sec. 18 of the Limitation Act, 1963, a signed written acknowledgment of liability computes a fresh period of limitation ONLY if made:',
    optionsKn: ['ಕಾಲಮಿತಿ ಮುಗಿದ ನಂತರ ಯಾವಾಗ ಬೇಕಾದರೂ', 'ನಿಗದಿತ ಕಾಲಮಿತಿ ಅವಧಿ ಮುಗಿಯುವ ಮುನ್ನವೇ', 'ದಾವೆ ಹೂಡಿದ ನಂತರ', 'ಮೌಖಿಕವಾಗಿ ಹೇಳಿದರೂ ಸಾಕು'],
    optionsEn: ['Any time after expiry of limitation', 'Before the expiration of the prescribed limitation period', 'After filing of the suit', 'Even orally without writing'],
    correctIndex: 1,
    statuteRef: 'Limitation Act, 1963 — Sec. 18',
    explanationKn: 'ಕಾಲಮಿತಿ ಮುಗಿಯುವ ಮೊದಲೇ ಸಹಿ ಮಾಡಿದ ಲಿಖಿತ ಒಪ್ಪಿಗೆ (Sec. 18) ಹೊಸ ಅವಧಿ ನೀಡುತ್ತದೆ; ಕಾಲಮಿತಿ ಮುಗಿದ ಮೇಲಿನ ಸಾಲಕ್ಕೆ Contract Act Sec. 25(3) ಅಡಿ ಪ್ರತ್ಯೇಕ ಲಿಖಿತ ಭರವಸೆ ಬೇಕು.',
    explanationEn: 'Sec. 18 requires a signed written acknowledgment before limitation expires (a time-barred debt requires a fresh written promise to pay under Contract Act Sec. 25(3)).'
  },

  // --- CONTRACT, PROPERTY & NI ACT (+5 -> 10) ---
  {
    id: 'aibe-42',
    subject: 'CONTRACT_PROPERTY_NI',
    questionKn: 'ಭಾರತೀಯ ಒಪ್ಪಂದ ಕಾಯ್ದೆ, 1872 ರ ಕಲಂ 27 ರ ಪ್ರಕಾರ ಯಾವುದೇ ವ್ಯಕ್ತಿಯ ಕಾನೂನುಬದ್ಧ ವೃತ್ತಿ ಅಥವಾ ವ್ಯಾಪಾರಕ್ಕೆ ನಿರ್ಬಂಧ ಹೇರುವ ಒಪ್ಪಂದ (Restraint of Trade):',
    questionEn: 'Under Sec. 27 of the Indian Contract Act, 1872, an agreement by which anyone is restrained from exercising a lawful profession, trade, or business is:',
    optionsKn: ['ಸಂಪೂರ್ಣ ಸಿಂಧು', 'ಆ ಮಟ್ಟಿಗೆ ಶೂನ್ಯ (Void to that extent)', 'ನ್ಯಾಯಾಲಯದ ಇಚ್ಛೆಗೆ ಒಳಪಟ್ಟಿದ್ದು', 'ಕೇವಲ ವಾಣಿಜ್ಯ ಒಪ್ಪಂದಗಳಲ್ಲಿ ಮಾತ್ರ ಸಿಂಧು'],
    optionsEn: ['Completely valid', 'Void to that extent (except sale of goodwill)', 'Voidable at court discretion', 'Valid in all employment contracts'],
    correctIndex: 1,
    statuteRef: 'Indian Contract Act, 1872 — Sec. 27',
    explanationKn: 'ಕಲಂ 27 ರ ಅಡಿ ವ್ಯಾಪಾರ ನಿರ್ಬಂಧ ಒಪ್ಪಂದಗಳು ಶೂನ್ಯ — ವ್ಯಾಪಾರದ "Goodwill" ಮಾರಾಟ ಮಾಡುವಾಗ ನಿಗದಿತ ಸ್ಥಳೀಯ ಮಿತಿಗೆ ಮಾತ್ರ ಏಕೈಕ ಶಾಸನಬದ್ಧ ವಿನಾಯಿತಿ ಇದೆ.',
    explanationEn: 'Post-employment non-compete clauses and restraints of trade are void under Sec. 27, with the sole statutory exception of sale of goodwill.'
  },
  {
    id: 'aibe-43',
    subject: 'CONTRACT_PROPERTY_NI',
    questionKn: 'ಸ್ಥಿರಾಸ್ತಿಯ ಹಕ್ಕಿನ ಕುರಿತು ನ್ಯಾಯಾಲಯದಲ್ಲಿ ದಾವೆ ಬಾಕಿ ಇರುವಾಗ ಆ ಆಸ್ತಿಯನ್ನು ಪರಭಾರೆ ಮಾಡುವುದನ್ನು ನಿಯಂತ್ರಿಸುವ "Doctrine of Lis Pendens" ಯಾವ ಕಲಂನಲ್ಲಿದೆ?',
    questionEn: 'The Doctrine of Lis Pendens (transfer of immovable property during pendency of litigation affecting rights therein) is codified under:',
    optionsKn: ['TPA ಕಲಂ 41', 'TPA ಕಲಂ 52', 'TPA ಕಲಂ 53A', 'TPA ಕಲಂ 54'],
    optionsEn: ['TPA Sec. 41', 'TPA Sec. 52', 'TPA Sec. 53A', 'TPA Sec. 54'],
    correctIndex: 1,
    statuteRef: 'Transfer of Property Act, 1882 — Sec. 52',
    explanationKn: 'TPA ಕಲಂ 52 ರಂತೆ ದಾವೆ ಬಾಕಿ ಇರುವಾಗ ಆಸ್ತಿ ಖರೀದಿಸಿದ ವ್ಯಕ್ತಿಯೂ ನ್ಯಾಯಾಲಯದ ಅಂತಿಮ ತೀರ್ಪಿಗೆ ಬದ್ಧನಾಗಿರುತ್ತಾನೆ.',
    explanationEn: 'Under TPA Sec. 52, any pendente lite transferee takes the property subject to the final decree of the pending non-collusive suit.'
  },
  {
    id: 'aibe-44',
    subject: 'CONTRACT_PROPERTY_NI',
    questionKn: 'ಲಿಖಿತ ಒಪ್ಪಂದದ ಅಡಿ ಆಸ್ತಿಯ ಸ್ವಾಧೀನ ಪಡೆದು ತನ್ನ ಭಾಗದ ಷರತ್ತು ಪೂರೈಸಿದ ಖರೀದಿದಾರನನ್ನು ರಕ್ಷಿಸುವ "ಭಾಗಶಃ ನಿರ್ವಹಣೆ" (Part Performance) ಯಾವ ಕಲಂನಲ್ಲಿದೆ?',
    questionEn: 'The equitable Doctrine of Part Performance protecting a transferee in possession under a written contract is embodied in:',
    optionsKn: ['TPA ಕಲಂ 43', 'TPA ಕಲಂ 52', 'TPA ಕಲಂ 53A', 'TPA ಕಲಂ 106'],
    optionsEn: ['TPA Sec. 43', 'TPA Sec. 52', 'TPA Sec. 53A', 'TPA Sec. 106'],
    correctIndex: 2,
    statuteRef: 'Transfer of Property Act, 1882 — Sec. 53A',
    explanationKn: 'TPA ಕಲಂ 53A ರಕ್ಷಣಾ ಕವಚವಾಗಿ (Shield, not sword) ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ; 2001 ರ ತಿದ್ದುಪಡಿ ನಂತರ ನೋಂದಾಯಿತ ಒಪ್ಪಂದ ಅಗತ್ಯವಿದೆ.',
    explanationEn: 'TPA Sec. 53A acts as a statutory shield protecting possession, subject to registration requirements introduced in 2001.'
  },
  {
    id: 'aibe-45',
    subject: 'CONTRACT_PROPERTY_NI',
    questionKn: 'ಚೆಕ್ ಬೌನ್ಸ್ ಪ್ರಕರಣದಲ್ಲಿ ಆರೋಪಿ ತಪ್ಪೊಪ್ಪಿಕೊಳ್ಳದಿದ್ದಾಗ NI Act ಕಲಂ 143A ಅಡಿ ನ್ಯಾಯಾಲಯ ವಿಧಿಸಬಹುದಾದ ಗರಿಷ್ಠ ಮಧ್ಯಂತರ ಪರಿಹಾರ (Interim Compensation) ಎಷ್ಟು?',
    questionEn: 'Under Sec. 143A of the NI Act, 1881, the maximum interim compensation a Trial Court may direct the drawer to pay to the complainant is:',
    optionsKn: ['ಚೆಕ್ ಮೊತ್ತದ 10%', 'ಚೆಕ್ ಮೊತ್ತದ 20%', 'ಚೆಕ್ ಮೊತ್ತದ 25%', 'ಚೆಕ್ ಮೊತ್ತದ 50%'],
    optionsEn: ['10% of cheque amount', '20% of cheque amount', '25% of cheque amount', '50% of cheque amount'],
    correctIndex: 1,
    statuteRef: 'NI Act, 1881 — Sec. 143A (Inserted 2018)',
    explanationKn: 'NI Act ಕಲಂ 143A ಅಡಿ ವಿಚಾರಣಾ ನ್ಯಾಯಾಲಯವು ವಿವೇಚನೆಯಿಂದ ಚೆಕ್ ಮೊತ್ತದ ಗರಿಷ್ಠ 20% ಮಧ್ಯಂತರ ಪರಿಹಾರವನ್ನು 60 ದಿನಗಳಲ್ಲಿ ಪಾವತಿಸಲು ಆದೇಶಿಸಬಹುದು (Rakesh Ranjan Shrivastava, 2024).',
    explanationEn: 'Sec. 143A empowers the Trial Court to grant discretionary interim compensation up to 20% of the cheque amount (clarified as directory in Rakesh Ranjan Shrivastava, 2024).'
  },
  {
    id: 'aibe-46',
    subject: 'CONTRACT_PROPERTY_NI',
    questionKn: 'ಮಧ್ಯಸ್ಥಿಕೆ ಮತ್ತು ರಾಜಿ ಕಾಯ್ದೆ, 1996 ರ ಯಾವ ಕಲಂ ಅಡಿ ಆರ್ಬಿಟ್ರೇಷನ್ ತೀರ್ಪನ್ನು (Arbitral Award) ರದ್ದುಪಡಿಸಲು ನ್ಯಾಯಾಲಯಕ್ಕೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು?',
    questionEn: 'Under the Arbitration and Conciliation Act, 1996, an application to set aside an arbitral award before a Court is filed under:',
    optionsKn: ['ಕಲಂ 9', 'ಕಲಂ 11', 'ಕಲಂ 34', 'ಕಲಂ 36'],
    optionsEn: ['Sec. 9', 'Sec. 11', 'Sec. 34', 'Sec. 36'],
    correctIndex: 2,
    statuteRef: 'Arbitration & Conciliation Act, 1996 — Sec. 34(3)',
    explanationKn: 'ಕಲಂ 34 ರ ಅಡಿ ತೀರ್ಪು ತಲುಪಿದ 3 ತಿಂಗಳೊಳಗೆ (ಹೆಚ್ಚುವರಿ ಗರಿಷ್ಠ 30 ದಿನ ಮನ್ನಾ ಮಾತ್ರ — ನಂತರ Limitation Sec. 5 ಅನ್ವಯಿಸುವುದಿಲ್ಲ) ಅರ್ಜಿ ಸಲ್ಲಿಸಬೇಕು.',
    explanationEn: 'Sec. 34(3) fixes a strict 3-month window (extendable by at most 30 days) to challenge an arbitral award; Sec. 5 of the Limitation Act does not apply beyond that.'
  },

  // --- FAMILY, CITIZEN LAWS & BCI ETHICS (+4 -> 8) ---
  {
    id: 'aibe-47',
    subject: 'FAMILY_ETHICS_CITIZEN',
    questionKn: 'ಹಿಂದೂ ವಿವಾಹ ಕಾಯ್ದೆ, 1955 ಕಲಂ 13B ಅಡಿ ಪರಸ್ಪರ ಸಮ್ಮತಿಯ ವಿಚ್ಛೇದನಕ್ಕೆ (Mutual Consent Divorce) ಅರ್ಜಿ ಸಲ್ಲಿಸಲು ದಂಪತಿಗಳು ಕನಿಷ್ಠ ಎಷ್ಟು ಅವಧಿ ಪ್ರತ್ಯೇಕವಾಗಿ ವಾಸಿಸಿರಬೇಕು?',
    questionEn: 'Under Sec. 13B(1) of the Hindu Marriage Act, 1955, spouses seeking Divorce by Mutual Consent must have been living separately for at least:',
    optionsKn: ['6 ತಿಂಗಳು', '1 ವರ್ಷ ಅಥವಾ ಹೆಚ್ಚು', '2 ವರ್ಷಗಳು', '3 ವರ್ಷಗಳು'],
    optionsEn: ['6 months', '1 year or more', '2 years', '3 years'],
    correctIndex: 1,
    statuteRef: 'Hindu Marriage Act, 1955 — Sec. 13B • Amardeep Singh (2017)',
    explanationKn: 'ಕನಿಷ್ಠ 1 ವರ್ಷ ಪ್ರತ್ಯೇಕ ವಾಸ ಕಡ್ಡಾಯ; ನಂತರದ 6 ತಿಂಗಳ ಕಾಯುವ ಅವಧಿಯನ್ನು (Sec. 13B(2)) ಸೂಕ್ತ ಪ್ರಕರಣಗಳಲ್ಲಿ ನ್ಯಾಯಾಲಯ ಮನ್ನಾ ಮಾಡಬಹುದು (Amardeep Singh, 2017).',
    explanationEn: 'Living separately for at least 1 year is required under Sec. 13B(1); the subsequent 6-month cooling-off period was held waivable in Amardeep Singh v. Harveen Kaur (2017).'
  },
  {
    id: 'aibe-48',
    subject: 'FAMILY_ETHICS_CITIZEN',
    questionKn: 'ಗ್ರಾಹಕ ಸಂರಕ್ಷಣಾ ಕಾಯ್ದೆ, 2019 ಕಲಂ 69 ರ ಪ್ರಕಾರ ದಾವೆ ಕಾರಣ (Cause of Action) ಉಂಟಾದ ಎಷ್ಟು ವರ್ಷಗಳೊಳಗೆ ಗ್ರಾಹಕ ದೂರು ಸಲ್ಲಿಸಬೇಕು?',
    questionEn: 'Under Sec. 69 of the Consumer Protection Act, 2019, the limitation period for filing a consumer complaint from the date of cause of action is:',
    optionsKn: ['1 ವರ್ಷ', '2 ವರ್ಷಗಳು', '3 ವರ್ಷಗಳು', '5 ವರ್ಷಗಳು'],
    optionsEn: ['1 year', '2 years', '3 years', '5 years'],
    correctIndex: 1,
    statuteRef: 'Consumer Protection Act, 2019 — Sec. 69',
    explanationKn: 'ಸಾಮಾನ್ಯ ಗಡುವು 2 ವರ್ಷಗಳು; ಸಕಾರಣ (Sufficient Cause) ತೋರಿಸಿದರೆ ಆಯೋಗವು ಕಲಂ 69(2) ಅಡಿ ವಿಳಂಬ ಮನ್ನಾ ಮಾಡಬಹುದು.',
    explanationEn: 'Consumer complaints must be filed within 2 years under Sec. 69(1), with condonation possible for sufficient cause under Sec. 69(2).'
  },
  {
    id: 'aibe-49',
    subject: 'FAMILY_ETHICS_CITIZEN',
    questionKn: 'BCI Rules (Part VI, Ch. II, Rule 20) ರ ಪ್ರಕಾರ ವಕೀಲರು ಯಾವ ರೀತಿಯ ಶುಲ್ಕ (Fee) ಒಪ್ಪಂದ ಮಾಡಿಕೊಳ್ಳುವುದನ್ನು ಕಟ್ಟುನಿಟ್ಟಾಗಿ ನಿಷೇಧಿಸಲಾಗಿದೆ?',
    questionEn: 'Under Rule 20 (Part VI, Ch. II) of the Bar Council of India Rules, an advocate is strictly prohibited from stipulating a fee contingent on:',
    optionsKn: ['ಪ್ರತಿ ಹಾಜರಾತಿ ಶುಲ್ಕ', 'ದಾವೆಯ ಫಲಿತಾಂಶದ ಮೇಲೆ ಅವಲಂಬಿತ ಶುಲ್ಕ / ಪರಿಹಾರದಲ್ಲಿ ಪಾಲು', 'ಕರಡು ತಯಾರಿಕೆ ಶುಲ್ಕ', 'ಮುಂಗಡ ಸಲಹಾ ಶುಲ್ಕ'],
    optionsEn: ['Per-appearance fee', 'The results of litigation or sharing the proceeds thereof', 'Drafting fee', 'Retainer fee'],
    correctIndex: 1,
    statuteRef: 'BCI Rules — Part VI, Ch. II, Rule 20',
    explanationKn: 'ಭಾರತದಲ್ಲಿ "ಗೆದ್ದರೆ ಪರಿಹಾರದ ಶೇಕಡಾವಾರು ಪಾಲು" (Contingency Fee / Champerty) ವಕೀಲರ ವೃತ್ತಿಪರ ನೀತಿಗೆ ವಿರುದ್ಧವಾಗಿದ್ದು Rule 20 ಅಡಿ ನಿಷಿದ್ಧವಾಗಿದೆ.',
    explanationEn: 'Contingency fees tied to litigation outcomes or percentage shares of decretal amounts are strictly prohibited as professional misconduct under BCI Rule 20.'
  },
  {
    id: 'aibe-50',
    subject: 'FAMILY_ETHICS_CITIZEN',
    questionKn: 'ಕಾನೂನು ಸೇವಾ ಪ್ರಾಧಿಕಾರಗಳ ಕಾಯ್ದೆ, 1987 ಕಲಂ 21(2) ರ ಪ್ರಕಾರ ಲೋಕ ಅದಾಲತ್ ನೀಡಿದ ತೀರ್ಪಿನ (Award) ವಿರುದ್ಧ:',
    questionEn: 'Under Sec. 21(2) of the Legal Services Authorities Act, 1987, against an award passed by a Lok Adalat:',
    optionsKn: ['ಜಿಲ್ಲಾ ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಮೇಲ್ಮನವಿ ಸಲ್ಲಿಸಬಹುದು', 'ಯಾವುದೇ ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಮೇಲ್ಮನವಿ ಇರುವುದಿಲ್ಲ (ಅಂತಿಮ & ಬದ್ಧ)', '30 ದಿನಗಳಲ್ಲಿ ಹೈಕೋರ್ಟ್ ಮೇಲ್ಮನವಿ ಇದೆ', 'ಪುನಃ ಹೊಸ ದಾವೆ ಹೂಡಬಹುದು'],
    optionsEn: ['Regular appeal lies to District Court', 'No appeal lies to any court (final & binding)', 'Appeal lies to High Court within 30 days', 'A fresh civil suit can be filed'],
    correctIndex: 1,
    statuteRef: 'Legal Services Authorities Act, 1987 — Sec. 21(2)',
    explanationKn: 'ಲೋಕ ಅದಾಲತ್ ತೀರ್ಪು ಸಿವಿಲ್ ಡಿಕ್ರಿಗೆ ಸಮನಾಗಿದ್ದು ಅದರ ವಿರುದ್ಧ ಮೇಲ್ಮನವಿ ಇಲ್ಲ (ವಂಚನೆ ಅಥವಾ ಒತ್ತಾಯದಂತಹ ಅಸಾಧಾರಣ ಸಂದರ್ಭದಲ್ಲಿ ಮಾತ್ರ Art. 226/227 ರಿಟ್ ಸಲ್ಲಿಸಬಹುದು).',
    explanationEn: 'A Lok Adalat award is deemed a final civil decree with no appeal under Sec. 21(2); extraordinary Writ review under Art. 226/227 lies only on narrow grounds like fraud.'
  }
];

export interface AibeQuizSummary {
  total: number;
  attempted: number;
  correct: number;
  scorePercent: number;
  passedAibe45: boolean;
}

export function filterAibeMcqs(subject: AibeSubject | 'ALL', limit?: number): AibeMcqQuestion[] {
  const pool =
    subject === 'ALL'
      ? [...AIBE_MCQ_QUESTIONS]
      : AIBE_MCQ_QUESTIONS.filter((q) => q.subject === subject);
  if (limit && limit > 0) {
    return pool.slice(0, Math.min(limit, pool.length));
  }
  return pool;
}

export function evaluateAibeQuiz(
  questions: readonly AibeMcqQuestion[],
  answers: Record<string, number>
): AibeQuizSummary {
  const total = questions.length;
  let attempted = 0;
  let correct = 0;
  for (const q of questions) {
    if (answers[q.id] !== undefined) {
      attempted++;
      if (answers[q.id] === q.correctIndex) {
        correct++;
      }
    }
  }
  const scorePercent = total > 0 ? Math.round((correct / total) * 100) : 0;
  return {
    total,
    attempted,
    correct,
    scorePercent,
    passedAibe45: scorePercent >= 45
  };
}

// ============================================================================
// 2. GLOSSARY 500+ FLASHCARD FILTER HELPER
// ============================================================================
export function filterGlossaryFlashcards(
  terms: readonly GlossaryTerm[],
  category: GlossaryCategory | 'ALL',
  onlyUnmastered: boolean,
  masteredIds: ReadonlySet<string>
): GlossaryTerm[] {
  return terms.filter((t) => {
    if (category !== 'ALL' && t.category !== category) return false;
    if (onlyUnmastered && masteredIds.has(t.id)) return false;
    return true;
  });
}

// ============================================================================
// 3. DAILY LEGAL FACT ("ಇಂದಿನ ಕಾನೂನು") — 31 VERIFIED CITIZEN FACTS
// ============================================================================
export type DailyFactTarget = GuideActionTarget | { kind: 'study' } | { kind: 'guides' };

export interface DailyLegalFact {
  day: number;
  titleKn: string;
  titleEn: string;
  factKn: string;
  factEn: string;
  lawRef: string;
  action: DailyFactTarget;
  actionLabelKn: string;
  actionLabelEn: string;
}

export const DAILY_LEGAL_FACTS: readonly DailyLegalFact[] = [
  {
    day: 1,
    titleKn: 'Zero FIR: ಯಾವುದೇ ಪೊಲೀಸ್ ಠಾಣೆಯಲ್ಲಿ ದೂರು ಹಕ್ಕು',
    titleEn: 'Zero FIR: Report at Any Police Station',
    factKn: 'ಗಂಭೀರ (Cognizable) ಅಪರಾಧ ಎಲ್ಲಿಯೇ ನಡೆದಿರಲಿ, ಹತ್ತಿರದ ಯಾವುದೇ ಠಾಣೆಯಲ್ಲಿ Zero FIR ದಾಖಲಿಸಬಹುದು ಮತ್ತು FIR ನ ಉಚಿತ ಪ್ರತಿ ಪಡೆಯುವುದು ನಿಮ್ಮ ಹಕ್ಕು.',
    factEn: 'A cognizable offence can be reported at any police station regardless of jurisdiction (Zero FIR), with a right to a free FIR copy.',
    lawRef: 'BNSS, 2023 — Secs. 173(1) & 173(2)',
    action: { kind: 'wizard', id: 'police-bnss' },
    actionLabelKn: 'ಪೊಲೀಸ್ ದೂರು ಕರಡು',
    actionLabelEn: 'Draft Police Complaint'
  },
  {
    day: 2,
    titleKn: '"Digital Arrest" ಎಂಬ ಕಾನೂನೇ ಭಾರತದಲ್ಲಿಲ್ಲ!',
    titleEn: 'No "Digital Arrest" Exists in Indian Law',
    factKn: 'CBI, ED, RBI ಅಥವಾ ಪೊಲೀಸರು ಎಂದಿಗೂ WhatsApp/Skype ವೀಡಿಯೋ ಕರೆಯಲ್ಲಿ ಬಂಧನ ಮಾಡುವುದಿಲ್ಲ ಅಥವಾ ಹಣ ವರ್ಗಾವಣೆ ಕೇಳುವುದಿಲ್ಲ — ತಕ್ಷಣ 1930 ಗೆ ವರದಿ ಮಾಡಿ.',
    factEn: 'Police, CBI, ED, or Courts never conduct video-call arrests or ask you to move funds to "verification accounts"—dial 1930 immediately.',
    lawRef: 'IT Act Sec. 66D • BNSS Secs. 35 & 47',
    action: { kind: 'tool', id: 'cyber-fraud' },
    actionLabelKn: '1930 ಸೈಬರ್ ಸಾಧನ',
    actionLabelEn: 'Cyber 1930 Tool'
  },
  {
    day: 3,
    titleKn: '₹5 ಲಕ್ಷದವರೆಗಿನ ಗ್ರಾಹಕ ದೂರಿಗೆ ಶುಲ್ಕ ₹0',
    titleEn: '₹0 Filing Fee for Consumer Claims up to ₹5 Lakh',
    factKn: 'ಪಾವತಿಸಿದ ವಸ್ತು ಅಥವಾ ಸೇವೆಯ ಮೌಲ್ಯ ₹5,00,000 ವರೆಗೆ ಇದ್ದರೆ ಜಿಲ್ಲಾ ಗ್ರಾಹಕ ಆಯೋಗದಲ್ಲಿ (e-Jagriti) ಯಾವುದೇ ಅರ್ಜಿ ಶುಲ್ಕ ಪಾವತಿಸದೆ ನೀವೇ ದೂರು ಸಲ್ಲಿಸಬಹುದು.',
    factEn: 'Consumer complaints where consideration paid is up to ₹5,00,000 attract zero filing fee before the District Commission on e-Jagriti.',
    lawRef: 'Consumer Protection Rules, 2020/2021',
    action: { kind: 'wizard', id: 'consumer' },
    actionLabelKn: 'ಗ್ರಾಹಕ ದೂರು ರಚಿಸಿ',
    actionLabelEn: 'Draft Consumer Filing'
  },
  {
    day: 4,
    titleKn: 'ಚೆಕ್ ಬೌನ್ಸ್: 30 ದಿನಗಳ ಕಡ್ಡಾಯ ನೋಟಿಸ್ ಗಡುವು',
    titleEn: 'Cheque Bounce: Strict 30-Day Notice Clock',
    factKn: 'ಬ್ಯಾಂಕ್ ರಿಟರ್ನ್ ಮೆಮೊ ಬಂದ 30 ದಿನಗಳೊಳಗೆ RPAD ಮೂಲಕ ಲಿಖಿತ ಬೇಡಿಕೆ ನೋಟಿಸ್ ಕಳುಹಿಸದಿದ್ದರೆ Sec. 138 ಕ್ರಿಮಿನಲ್ ದಾವೆಯ ಹಕ್ಕು ತಪ್ಪಿಹೋಗುತ್ತದೆ.',
    factEn: 'Missing the 30-day statutory window to send a written demand notice from the Bank Return Memo bars criminal prosecution under Sec. 138.',
    lawRef: 'NI Act, 1881 — Sec. 138 Proviso (b)',
    action: { kind: 'wizard', id: 'cheque-138' },
    actionLabelKn: 'Sec. 138 ನೋಟಿಸ್',
    actionLabelEn: 'Draft Sec. 138 Notice'
  },
  {
    day: 5,
    titleKn: 'ಮಹಿಳೆಯರಿಗೆ ಆದಾಯ ಮಿತಿಯಿಲ್ಲದೆ ಉಚಿತ ವಕೀಲರು',
    titleEn: 'Free Legal Aid for All Women Regardless of Income',
    factKn: 'ಆದಾಯ ಎಷ್ಟೇ ಇದ್ದರೂ ಪ್ರತಿಯೊಬ್ಬ ಮಹಿಳೆ, ಮಕ್ಕಳು, SC/ST ಹಾಗೂ ವಿಕಲಚೇತನರು ಜಿಲ್ಲಾ DLSA (15100) ಮೂಲಕ 100% ಉಚಿತ ವಕೀಲರನ್ನು ಪಡೆಯಲು ಅರ್ಹರು.',
    factEn: 'Every woman, child, SC/ST member, and person with disability qualifies for free DLSA legal counsel (Helpline 15100) irrespective of income.',
    lawRef: 'LSA Act, 1987 — Sec. 12(a)–(g)',
    action: { kind: 'tool', id: 'legal-aid' },
    actionLabelKn: '31 ಜಿಲ್ಲೆಗಳ DLSA',
    actionLabelEn: '31-District DLSA'
  },
  {
    day: 6,
    titleKn: 'ಕರ್ನಾಟಕ 11-ತಿಂಗಳ ವಸತಿ ಬಾಡಿಗೆ ಸ್ಟ್ಯಾಂಪ್ ಶುಲ್ಕ ಮಿತಿ ₹500',
    titleEn: 'Karnataka 11-Month Residential Rent Stamp Cap: ₹500',
    factKn: 'ಕರ್ನಾಟಕದಲ್ಲಿ 1 ವರ್ಷದೊಳಗಿನ ವಸತಿ ಬಾಡಿಗೆ ಒಪ್ಪಂದಕ್ಕೆ ಮುದ್ರಾಂಕ ಶುಲ್ಕ 0.5%, ಗರಿಷ್ಠ ₹500 ಮಿತಿ ಇದೆ ಮತ್ತು ಕಡ್ಡಾಯ ನೋಂದಣಿ ಅಗತ್ಯವಿಲ್ಲ.',
    factEn: 'Under Karnataka Stamp Act Art. 30(1)(i), stamp duty on residential leases under 1 year is 0.5% capped at ₹500 with no mandatory registration.',
    lawRef: 'KA Stamp Act Art. 30(1)(i) • Reg. Act 17(1)(d)',
    action: { kind: 'wizard', id: 'rental-11m' },
    actionLabelKn: 'ಬಾಡಿಗೆ ಒಪ್ಪಂದ ರಚಿಸಿ',
    actionLabelEn: 'Draft Rental Agreement'
  },
  {
    day: 7,
    titleKn: 'RTI ಯಲ್ಲಿ 30 ದಿನ ಮೀರಿದರೆ ಮಾಹಿತಿ 100% ಉಚಿತ',
    titleEn: 'Free RTI Records If PIO Misses 30-Day Limit',
    factKn: 'PIO ನಿಗದಿತ 30 ದಿನಗಳೊಳಗೆ ಮಾಹಿತಿ ನೀಡದಿದ್ದರೆ, ನಂತರ ನಕಲು ಶುಲ್ಕ ಪಡೆಯದೆ ಉಚಿತವಾಗಿ ದಾಖಲೆ ಒದಗಿಸುವುದು ಕಡ್ಡಾಯ (BPL ಕಾರ್ಡ್‌ದಾರರಿಗೆ ಮೊದಲೇ ಉಚಿತ).',
    factEn: 'If a Public Information Officer fails to respond within 30 days, the requested information must be provided completely free of copying fees.',
    lawRef: 'RTI Act, 2005 — Sec. 7(6) & Sec. 7(5)',
    action: { kind: 'wizard', id: 'rti' },
    actionLabelKn: 'RTI ಅರ್ಜಿ ರಚಿಸಿ',
    actionLabelEn: 'Draft RTI Application'
  },
  {
    day: 8,
    titleKn: 'ಹಿರಿಯ ನಾಗರಿಕರ AC ಟ್ರಿಬ್ಯುನಲ್: 90 ದಿನಗಳಲ್ಲಿ ಪರಿಹಾರ',
    titleEn: 'Senior Citizen Maintenance Tribunal: 90-Day Disposal',
    factKn: 'ಹಿರಿಯ ನಾಗರಿಕರು ಮತ್ತು ಪೋಷಕರು ವಕೀಲರಿಲ್ಲದೆ ಉಪ-ವಿಭಾಗಾಧಿಕಾರಿ (AC) ನ್ಯಾಯಾಧಿಕರಣದಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ 90 ದಿನಗಳಲ್ಲಿ ಪೋಷಣಾ ಭತ್ಯೆ (ಗರಿಷ್ಠ ₹10,000/ತಿಂಗಳು) ಪಡೆಯಬಹುದು.',
    factEn: 'Parents and seniors can apply directly before the AC Tribunal without lawyers (Sec. 17) for 90-day disposal and up to ₹10,000/month maintenance.',
    lawRef: 'MWPSC Act, 2007 — Secs. 5(4), 9(2) & 17',
    action: { kind: 'wizard', id: 'senior-citizen' },
    actionLabelKn: 'ಹಿರಿಯ ನಾಗರಿಕರ ಅರ್ಜಿ',
    actionLabelEn: 'Draft Senior Petition'
  },
  {
    day: 9,
    titleKn: 'WhatsApp ಚಾಟ್ ಸಾಕ್ಷ್ಯಕ್ಕೆ BSA Sec. 63 ಪ್ರಮಾಣಪತ್ರ ಕಡ್ಡಾಯ',
    titleEn: 'WhatsApp Evidence Needs BSA Sec. 63 Certificate',
    factKn: 'ಕೇವಲ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಸಾಲದು — ವಿದ್ಯುನ್ಮಾನ ಸಾಕ್ಷ್ಯದ ಜೊತೆ BSA 2023 ಅನುಸೂಚಿಯ Part A (ನಿಮ್ಮ ಘೋಷಣೆ) ಮತ್ತು Part B (ತಜ್ಞರ ಹ್ಯಾಶ್ ದೃಢೀಕರಣ) ಸಲ್ಲಿಸಬೇಕು.',
    factEn: 'Screenshots alone are insufficient—BSA Sec. 63(4) mandates a Schedule certificate (Part A custodian declaration + Part B expert hash verification).',
    lawRef: 'BSA, 2023 — Sec. 63(4) & Schedule',
    action: { kind: 'kit', id: 'wa-exhibit' },
    actionLabelKn: 'WhatsApp ಫಾರ್ಮ್ಯಾಟರ್',
    actionLabelEn: 'WhatsApp Formatter'
  },
  {
    day: 10,
    titleKn: 'ಹೆಣ್ಣುಮಗಳಿಗೆ ಹುಟ್ಟಿನಿಂದಲೇ ಪೂರ್ವಜರ ಆಸ್ತಿಯಲ್ಲಿ ಸಮಾನ ಪಾಲು',
    titleEn: 'Daughters Hold Equal Coparcenary Rights by Birth',
    factKn: 'ಹಿಂದೂ ಅವಿಭಕ್ತ ಕುಟುಂಬದ ಆಸ್ತಿಯಲ್ಲಿ ತಂದೆ 09-09-2005 ರಂದು ಜೀವಂತವಿದ್ದರೂ ಇಲ್ಲದಿದ್ದರೂ ಹೆಣ್ಣುಮಗಳಿಗೆ ಮಗನಷ್ಟೇ ಸಮಾನ ಹಕ್ಕಿದೆ.',
    factEn: 'In Vineeta Sharma (2020), the Supreme Court affirmed daughters have equal coparcenary rights by birth regardless of father’s survival on 9 Sept 2005.',
    lawRef: 'HSA, 1956 Sec. 6 • (2020) 9 SCC 1',
    action: { kind: 'study' },
    actionLabelKn: 'ಅಧ್ಯಯನ ಕೇಂದ್ರ',
    actionLabelEn: 'Open Study Hub'
  },
  {
    day: 11,
    titleKn: 'ಕರ್ನಾಟಕ ಆಸ್ತಿ ನೋಂದಣಿ ಶುಲ್ಕ ಈಗ 2% (31 Aug 2025 ರಿಂದ)',
    titleEn: 'Karnataka Property Registration Fee Revised to 2%',
    factKn: 'ಕರ್ನಾಟಕದಲ್ಲಿ ಆಗಸ್ಟ್ 31, 2025 ರಿಂದ ಆಸ್ತಿ ನೋಂದಣಿ ಶುಲ್ಕ 1% ರಿಂದ 2% ಕ್ಕೆ ಏರಿದೆ; ಮುದ್ರಾಂಕ ಶುಲ್ಕ ಮಾರಾಟ ಬೆಲೆ ಅಥವಾ ಮಾರ್ಗಸೂಚಿ ದರದಲ್ಲಿ ಹೆಚ್ಚಿನದರ ಮೇಲೆ ಲೆಕ್ಕವಾಗುತ್ತದೆ.',
    factEn: 'From 31 Aug 2025, Karnataka registration fee is 2%, and stamp duty is calculated on the higher of sale price or guidance value.',
    lawRef: 'KA Stamp Act Sec. 45A • Reg. Fee Revision 2025',
    action: { kind: 'tool', id: 'calculators' },
    actionLabelKn: 'ಸ್ಟ್ಯಾಂಪ್ ಡ್ಯೂಟಿ ಲೆಕ್ಕ',
    actionLabelEn: 'Stamp Duty Calculator'
  },
  {
    day: 12,
    titleKn: 'ಸ್ಥಿರಾಸ್ತಿ ಮಾರಾಟ POA ಗೆ ಕರ್ನಾಟಕದಲ್ಲಿ ಕಡ್ಡಾಯ ನೋಂದಣಿ (2025)',
    titleEn: 'Karnataka 2025 Law: Sale POAs Must Be Registered',
    factKn: 'ಆಗಸ್ಟ್ 13, 2025 ರಿಂದ ಜಾರಿಯಾದ ಕರ್ನಾಟಕ ನೋಂದಣಿ ತಿದ್ದುಪಡಿ ಪ್ರಕಾರ ಸ್ಥಿರಾಸ್ತಿ ಮಾರಾಟ/ದಾನ POA ಕಡ್ಡಾಯವಾಗಿ ನೋಂದಣಿಯಾಗಬೇಕು ಹಾಗೂ ಮಾಲೀಕರು ಜೀವಂತವಿರುವ ಪುರಾವೆ ಬೇಕು.',
    factEn: 'Effective 13 Aug 2025 under Karnataka Act 42/2025, any POA authorising sale/transfer of immovable property requires compulsory registration and alive proof.',
    lawRef: 'Registration (KA Amendment) Act, 2025 — Sec. 17(1)(f)',
    action: { kind: 'wizard', id: 'special-poa' },
    actionLabelKn: 'SPA ವಿಝಾರ್ಡ್ ನೋಡಿ',
    actionLabelEn: 'Open SPA Wizard'
  },
  {
    day: 13,
    titleKn: 'ಖಾತಾ (Khata) ಆಸ್ತಿ ಮಾಲೀಕತ್ವದ ದಾಖಲೆಯಲ್ಲ!',
    titleEn: 'Khata Is a Tax Record, Not Proof of Ownership',
    factKn: 'ಕೇವಲ BBMP e-Khata ಅಥವಾ ಪಹಣಿ (RTC) ಮಾಲೀಕತ್ವ ಸಾಬೀತುಪಡಿಸುವುದಿಲ್ಲ — ಆಸ್ತಿ ಖರೀದಿಸುವ ಮುನ್ನ ಮೂಲ ನೋಂದಾಯಿತ ಕ್ರಯಪತ್ರ ಮತ್ತು 30 ವರ್ಷದ Kaveri EC ಪರಿಶೀಲಿಸಿ.',
    factEn: 'Khata and RTC are tax/revenue records—title flows only from a valid registered conveyance deed verified alongside a 30-year Kaveri EC.',
    lawRef: 'Registration Act Sec. 17 • KLR Act Sec. 133',
    action: { kind: 'kit', id: 'ka-property' },
    actionLabelKn: 'ಕರ್ನಾಟಕ ಆಸ್ತಿ ಡಿಕೋಡರ್',
    actionLabelEn: 'KA Property Decoder'
  },
  {
    day: 14,
    titleKn: 'Fixed-Term ಉದ್ಯೋಗಿಗಳಿಗೆ 1 ವರ್ಷದ ಸೇವೆಗೇ ಗ್ರ್ಯಾಚುಟಿ',
    titleEn: 'Fixed-Term Employees Earn Gratuity After 1 Year',
    factKn: 'ನವೆಂಬರ್ 21, 2025 ರಿಂದ ಜಾರಿಯಾದ ಸಾಮಾಜಿಕ ಭದ್ರತಾ ಸಂಹಿತೆ (Code on Social Security) ಅಡಿ Fixed-Term ಒಪ್ಪಂದದ ಉದ್ಯೋಗಿಗಳು 1 ವರ್ಷದ ಸೇವೆಗೆ ಗ್ರ್ಯಾಚುಟಿ ಪಡೆಯಲು ಅರ್ಹರು.',
    factEn: 'Under India’s Code on Social Security (effective 21 Nov 2025), Fixed-Term employees qualify for pro-rata gratuity after 1 year of service.',
    lawRef: 'Code on Social Security, 2020 (Rules May 2026)',
    action: { kind: 'tool', id: 'calculators' },
    actionLabelKn: 'ಗ್ರ್ಯಾಚುಟಿ ಕ್ಯಾಲ್ಕುಲೇಟರ್',
    actionLabelEn: 'Gratuity Calculator'
  },
  {
    day: 15,
    titleKn: 'ಉಯಿಲಿಗೆ ಸ್ಟ್ಯಾಂಪ್ ಪೇಪರ್ ಅಗತ್ಯವಿಲ್ಲ, ಆದರೆ 2 ಸಾಕ್ಷಿಗಳು ಕಡ್ಡಾಯ',
    titleEn: 'Wills Need Plain Paper & 2 Independent Witnesses',
    factKn: 'ಸ್ವಯಾರ್ಜಿತ ಆಸ್ತಿಯ ಉಯಿಲನ್ನು ಸಾದಾ ಬಿಳಿ ಹಾಳೆಯಲ್ಲಿ ಬರೆಯಬಹುದು ಮತ್ತು ನೋಂದಣಿ ಐಚ್ಛಿಕ; ಆದರೆ ಫಲಾನುಭವಿಗಳಲ್ಲದ ಇಬ್ಬರು ಸಾಕ್ಷಿಗಳ ಸಹಿ ಇಲ್ಲದಿದ್ದರೆ ಉಯಿಲು ಅಸಿಂಧು.',
    factEn: 'A Will needs no stamp paper or compulsory registration, but attestation by at least two independent (non-beneficiary) witnesses is mandatory.',
    lawRef: 'Indian Succession Act, 1925 — Sec. 63(c)',
    action: { kind: 'wizard', id: 'simple-will' },
    actionLabelKn: 'ಸರಳ ಉಯಿಲು ರಚಿಸಿ',
    actionLabelEn: 'Draft Simple Will'
  },
  {
    day: 16,
    titleKn: 'ಪೊಲೀಸ್ FIR ನಿರಾಕರಿಸಿದರೆ SP ಗೆ ಅಂಚೆ ದೂರು (BNSS 173(4))',
    titleEn: 'If SHO Refuses FIR, Send Written Post to SP',
    factKn: 'ಠಾಣೆಯಲ್ಲಿ ದೂರು ಸ್ವೀಕರಿಸದಿದ್ದರೆ ವಾದ ಮಾಡದೆ, ಅದೇ ದೂರನ್ನು RPAD ಮೂಲಕ SP/DCP ಅವರಿಗೆ ಕಳುಹಿಸಿ ರಶೀದಿ ಉಳಿಸಿ — ನಂತರ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ಅರ್ಜಿ (Sec. 175(3)) ಸಲ್ಲಿಸಬಹುದು.',
    factEn: 'When a station refuses an FIR, send your written complaint via RPAD to the SP/DCP under BNSS Sec. 173(4) to build the legal record for Sec. 175(3).',
    lawRef: 'BNSS, 2023 — Secs. 173(4) & 175(3)',
    action: { kind: 'wizard', id: 'police-bnss' },
    actionLabelKn: 'SP ಮೇಲ್ಮನವಿ ರಚಿಸಿ',
    actionLabelEn: 'Draft SP Escalation'
  },
  {
    day: 17,
    titleKn: 'ಪೌತಿ ಖಾತಾ ಮ್ಯುಟೇಷನ್: 15 ದಿನಗಳ ಸಾರ್ವಜನಿಕ ನೋಟಿಸ್ ಅವಧಿ',
    titleEn: 'Pauti Khata Mutation: 15-Day Notice Period',
    factKn: 'ಕರ್ನಾಟಕದಲ್ಲಿ ಮೃತ ಪೋಷಕರ ಜಮೀನಿನ ಪೌತಿ ಖಾತಾ ವರ್ಗಾವಣೆಗೆ ಮರಣ ಪ್ರಮಾಣಪತ್ರ + ನಾಡಕಚೇರಿ ವಂಶವೃಕ್ಷ ಬೇಕು; ನೋಂದಾಯಿತ ಕ್ರಯಕ್ಕೆ 7 ದಿನ ಮತ್ತು ಪೌತಿ ಖಾತಾಗೆ 15 ದಿನ ನೋಟಿಸ್ ಅವಧಿ ಇದೆ.',
    factEn: 'Pauti Khata requires Death Certificate and Nadakacheri Family Tree, carrying a 15-day public notice period (7 days for registered deeds).',
    lawRef: 'KLR Act, 1964 — Secs. 128 & 129',
    action: { kind: 'guides' },
    actionLabelKn: 'ಪೌತಿ ಖಾತಾ ಮಾರ್ಗದರ್ಶಿ',
    actionLabelEn: 'Pauti Khata Guide'
  },
  {
    day: 18,
    titleKn: 'ಮ್ಯುಟೇಷನ್ ತಿರಸ್ಕಾರವಾದರೆ 60 ದಿನಗಳಲ್ಲಿ AC ಮೇಲ್ಮನವಿ',
    titleEn: '60-Day AC Appeal Against Wrong Land Mutation',
    factKn: 'ತಹಶೀಲ್ದಾರ್ / ಕಂದಾಯ ನಿರೀಕ್ಷಕರು ಮ್ಯುಟೇಷನ್ (MR) ತಿರಸ್ಕರಿಸಿದರೆ ಅಥವಾ ತಪ್ಪಾಗಿ ನಮೂದಿಸಿದರೆ ಆದೇಶ ತಿಳಿದ 60 ದಿನಗಳಲ್ಲಿ ಉಪ-ವಿಭಾಗಾಧಿಕಾರಿಗೆ (AC) ಮೇಲ್ಮನವಿ ಸಲ್ಲಿಸಬಹುದು.',
    factEn: 'Any wrongful mutation certification or rejection in Karnataka can be appealed to the Assistant Commissioner within 60 days under Sec. 136(2).',
    lawRef: 'Karnataka Land Revenue Act — Sec. 136(2)',
    action: { kind: 'guides' },
    actionLabelKn: 'ಮ್ಯುಟೇಷನ್ ಮಾರ್ಗದರ್ಶಿ',
    actionLabelEn: 'Mutation Guide'
  },
  {
    day: 19,
    titleKn: 'ಸಾಮಾನ್ಯ ಹಣ ವಸೂಲಾತಿ ಸಿವಿಲ್ ದಾವೆಗೆ 3 ವರ್ಷಗಳ ಕಾಲಮಿತಿ',
    titleEn: '3-Year Limitation for Civil Money Recovery Suits',
    factKn: 'ಬಾಕಿ ಸಾಲ ಅಥವಾ ಒಪ್ಪಂದದ ಹಣ ವಸೂಲಾತಿಗೆ ಸಾಮಾನ್ಯವಾಗಿ 3 ವರ್ಷಗಳ ಕಾಲಮಿತಿ ಇದೆ; ಮೂಲ ಸಿವಿಲ್ ದಾವೆಗೆ ವಿಳಂಬ ಮನ್ನಾ (Sec. 5) ಅನ್ವಯಿಸುವುದಿಲ್ಲ.',
    factEn: 'Standard civil money recovery suits carry a strict 3-year limitation period—Sec. 5 condonation of delay does not apply to original suits.',
    lawRef: 'Limitation Act, 1963 — Secs. 3, 5 & Arts. 19–21',
    action: { kind: 'tool', id: 'limitation' },
    actionLabelKn: 'ಕಾಲಮಿತಿ ಕ್ಯಾಲ್ಕುಲೇಟರ್',
    actionLabelEn: 'Limitation Calculator'
  },
  {
    day: 20,
    titleKn: 'ಆನ್‌ಲೈನ್ ಖರೀದಿ ದೂರು ನಿಮ್ಮ ಜಿಲ್ಲೆಯಲ್ಲೇ ಸಲ್ಲಿಸಬಹುದು',
    titleEn: 'Sue E-Commerce Sellers From Your Own District',
    factKn: 'ಮಾರಾಟಗಾರ ಕಂಪನಿ ಬೇರೆ ರಾಜ್ಯದಲ್ಲಿದ್ದರೂ, ಗ್ರಾಹಕರು ತಾವು ವಾಸಿಸುವ ಅಥವಾ ಕೆಲಸ ಮಾಡುವ ಜಿಲ್ಲಾ ಗ್ರಾಹಕ ಆಯೋಗದಲ್ಲೇ ದೂರು ದಾಖಲಿಸುವ ಹಕ್ಕಿದೆ.',
    factEn: 'Under Sec. 34(2) of CPA 2019, consumers may file complaints before the District Commission where they reside or work, even against out-of-state sellers.',
    lawRef: 'Consumer Protection Act, 2019 — Sec. 34(2)',
    action: { kind: 'wizard', id: 'consumer' },
    actionLabelKn: 'ಗ್ರಾಹಕ ದೂರು ವಿಝಾರ್ಡ್',
    actionLabelEn: 'Consumer Wizard'
  },
  {
    day: 21,
    titleKn: 'ಕೌಟುಂಬಿಕ ಹಿಂಸೆ: 181 ಸಖಿ ಕೇಂದ್ರ & ವಾಸದ ಹಕ್ಕು (Sec. 19)',
    titleEn: 'Domestic Violence: 181 Sakhi & Shared Residence Right',
    factKn: 'ಮನೆ ಪತಿಯ ಅಥವಾ ಅತ್ತೆ-ಮಾವನ ಹೆಸರಿನಲ್ಲಿದ್ದರೂ, PWDVA ಕಲಂ 19 ಅಡಿ ಮಹಿಳೆಗೆ ಆ ಜಂಟಿ ಮನೆಯಲ್ಲಿ ವಾಸಿಸುವ ರಕ್ಷಣಾ ಹಕ್ಕಿದೆ; ತುರ್ತು ನೆರವಿಗೆ 181 ಕರೆ ಮಾಡಿ.',
    factEn: 'Under PWDVA Sec. 19, a woman has a statutory right to reside in the shared household regardless of title; dial 181 for free Sakhi OSC support.',
    lawRef: 'PWDVA, 2005 — Secs. 18, 19 & 20',
    action: { kind: 'guides' },
    actionLabelKn: 'ಮಹಿಳಾ ಸುರಕ್ಷತೆ ಮಾರ್ಗದರ್ಶಿ',
    actionLabelEn: 'Women Safety Guide'
  },
  {
    day: 22,
    titleKn: '7 ವರ್ಷದೊಳಗಿನ ಶಿಕ್ಷೆಯ ಅಪರಾಧದಲ್ಲಿ ಪೊಲೀಸ್ ನೋಟಿಸ್ (BNSS 35)',
    titleEn: 'Mandatory Notice Before Arrest for ≤7-Year Offences',
    factKn: '7 ವರ್ಷದವರೆಗೆ ಶಿಕ್ಷೆಯಿರುವ ಅಪರಾಧಗಳಲ್ಲಿ ಕಾರಣವಿಲ್ಲದೆ ಯಾಂತ್ರಿಕವಾಗಿ ಬಂಧಿಸುವಂತಿಲ್ಲ — ಪೊಲೀಸರು ಮೊದಲು BNSS ಕಲಂ 35(3) (ಹಳೆಯ 41A) ಹಾಜರಾತಿ ನೋಟಿಸ್ ನೀಡಬೇಕು.',
    factEn: 'Following Arnesh Kumar and Satender Kumar Antil, police must issue a BNSS Sec. 35(3) appearance notice instead of mechanical arrest in ≤7-year offences.',
    lawRef: 'BNSS, 2023 — Sec. 35(3) • (2014) 8 SCC 273',
    action: { kind: 'tool', id: 'bns-converter' },
    actionLabelKn: 'BNS / BNSS ಪರಿವರ್ತಕ',
    actionLabelEn: 'BNS / BNSS Converter'
  },
  {
    day: 23,
    titleKn: 'ಲೋಕ ಅದಾಲತ್: ಶೂನ್ಯ ಕೋರ್ಟ್ ಶುಲ್ಕ & ಅಂತಿಮ ಡಿಕ್ರಿ',
    titleEn: 'Lok Adalat: Zero Court Fee & Final Civil Decree',
    factKn: 'ಚೆಕ್ ಬೌನ್ಸ್, ಬ್ಯಾಂಕ್ ಸಾಲ, ಮೋಟಾರ್ ಅಪಘಾತ ಮತ್ತು ಕೌಟುಂಬಿಕ ರಾಜಿ ಪ್ರಕರಣಗಳನ್ನು ಲೋಕ ಅದಾಲತ್ ಮೂಲಕ ಉಚಿತವಾಗಿ ಇತ್ಯರ್ಥಪಡಿಸಬಹುದು; ಕೋರ್ಟ್ ಶುಲ್ಕವೂ ಮರುಪಾವತಿಯಾಗುತ್ತದೆ.',
    factEn: 'Lok Adalat settles compoundable disputes with zero court fee (and refunds paid court fees), issuing an award equal to a final civil court decree.',
    lawRef: 'LSA Act, 1987 — Secs. 19–22',
    action: { kind: 'tool', id: 'legal-aid' },
    actionLabelKn: 'DLSA & ಲೋಕ ಅದಾಲತ್',
    actionLabelEn: 'DLSA & Lok Adalat'
  },
  {
    day: 24,
    titleKn: 'ಜೀವನಾಂಶಕ್ಕೆ ಯಾವುದೇ ಸ್ಥಿರ ಶೇಕಡಾವಾರು ಕಾನೂನು ಸೂತ್ರವಿಲ್ಲ',
    titleEn: 'No Fixed Statutory Percentage for Alimony/Maintenance',
    factKn: 'ಭಾರತೀಯ ಕಾನೂನಿನಲ್ಲಿ ಸಂಬಳದ 25% ಅಥವಾ 1/3 ಎಂಬ ಸ್ಥಿರ ನಿಯಮವಿಲ್ಲ; Rajnesh v. Neha ಪ್ರಕಾರ ಇಬ್ಬರ ಆದಾಯ-ಆಸ್ತಿ ಅಫಿಡವಿಟ್ ನೋಡಿ ನ್ಯಾಯಾಲಯ ತೀರ್ಮಾನಿಸುತ್ತದೆ.',
    factEn: 'Indian law sets no rigid percentage for maintenance; courts decide case-by-case after mandatory Rajnesh v. Neha income and asset disclosure affidavits.',
    lawRef: 'Rajnesh v. Neha (2021) 2 SCC 324 • BNSS Sec. 144',
    action: { kind: 'tool', id: 'calculators' },
    actionLabelKn: 'ಜೀವನಾಂಶ ವರ್ಕ್‌ಶೀಟ್',
    actionLabelEn: 'Maintenance Worksheet'
  },
  {
    day: 25,
    titleKn: 'RTI ದ್ವಿತೀಯ ಮೇಲ್ಮನವಿ (KSIC / CIC) ಗೆ ಶುಲ್ಕ ₹0',
    titleEn: 'Zero Filing Fee for RTI Second Appeal (KSIC/CIC)',
    factKn: 'ಪ್ರಥಮ ಮೇಲ್ಮನವಿ ಅಧಿಕಾರಿ 45 ದಿನಗಳಲ್ಲಿ ಉತ್ತರ ನೀಡದಿದ್ದರೆ, ಮುಂದಿನ 90 ದಿನಗಳಲ್ಲಿ KSIC ಅಥವಾ CIC ಗೆ ಶುಲ್ಕವಿಲ್ಲದೆ ದ್ವಿತೀಯ ಮೇಲ್ಮನವಿ ಸಲ್ಲಿಸಿ Sec. 20 ದಂಡ ಕೋರಬಹುದು.',
    factEn: 'If the First Appellate Authority fails to pass an order within 45 days, you can file a zero-fee Second Appeal within 90 days and seek Sec. 20 penalty.',
    lawRef: 'RTI Act, 2005 — Secs. 19(3) & 20',
    action: { kind: 'wizard', id: 'rti-second-appeal' },
    actionLabelKn: 'RTI 2ನೇ ಮೇಲ್ಮನವಿ',
    actionLabelEn: 'RTI Second Appeal'
  },
  {
    day: 26,
    titleKn: 'ಷರತ್ತುಬದ್ಧ ದಾನಪತ್ರ ರದ್ದತಿ & ಸ್ವಾಧೀನ ಮರುಸ್ಥಾಪನೆ (2025 ತೀರ್ಪು)',
    titleEn: 'Senior Citizens Can Reclaim Conditional Gift Property',
    factKn: 'Urmila Dixit (2025 INSC 20) ತೀರ್ಪಿನಲ್ಲಿ ಸುಪ್ರೀಂ ಕೋರ್ಟ್, ಆರೈಕೆ ನಿರಾಕರಿಸಿದಾಗ MWPSC Sec. 23 ಅಡಿ ಟ್ರಿಬ್ಯುನಲ್ ದಾನಪತ್ರ ರದ್ದುಪಡಿಸಿ ಮನೆಯ ಸ್ವಾಧೀನ ಮರಳಿಸಬಹುದು ಎಂದು ದೃಢಪಡಿಸಿದೆ.',
    factEn: 'In Urmila Dixit (2025 INSC 20), the Supreme Court affirmed that Tribunals under MWPSC Sec. 23 can cancel conditional gifts and restore possession to seniors.',
    lawRef: 'MWPSC Act Sec. 23 • 2025 INSC 20',
    action: { kind: 'wizard', id: 'senior-citizen' },
    actionLabelKn: 'Sec. 23 ಅರ್ಜಿ ಕರಡು',
    actionLabelEn: 'Draft Sec. 23 Petition'
  },
  {
    day: 27,
    titleKn: 'ಬಾಡಿಗೆ ಠೇವಣಿಯಿಂದ "ಸಹಜ ಸವೆತ" ಕಡಿತ ಮಾಡುವಂತಿಲ್ಲ',
    titleEn: 'No Arbitrary Deductions for Normal Wear & Tear',
    factKn: 'ಬಾಡಿಗೆ ಮನೆ ಖಾಲಿ ಮಾಡುವಾಗ ಸಹಜ ಬಳಕೆಯ ಸವೆತಕ್ಕೆ (Normal Wear & Tear) ರಶೀದಿ ಇಲ್ಲದೆ ಏಕಪಕ್ಷೀಯ ಠೇವಣಿ ಕಡಿತ ಮಾಡುವಂತಿಲ್ಲ; ಪ್ರವೇಶ-ನಿರ್ಗಮನ ಫೋಟೋ ಉಳಿಸಿ.',
    factEn: 'Under TPA Sec. 108, tenants must return premises subject to reasonable wear and tear—arbitrary deductions without bills are legally challengeable.',
    lawRef: 'Transfer of Property Act, 1882 — Sec. 108(m)',
    action: { kind: 'kit', id: 'blr-rental' },
    actionLabelKn: 'ಬಾಡಿಗೆ Red-Flag ಗೈಡ್',
    actionLabelEn: 'Rental Red-Flag Guide'
  },
  {
    day: 28,
    titleKn: 'ಕಂಪನಿ ಚೆಕ್ ಬೌನ್ಸ್ ಆದರೆ ಕಂಪನಿಗೂ ಪ್ರತ್ಯೇಕ ನೋಟಿಸ್ ಕಡ್ಡಾಯ',
    titleEn: 'Company Cheque Bounce Requires Notice to Company',
    factKn: 'ಕಂಪನಿಯ ಖಾತೆಯಿಂದ ನೀಡಿದ ಚೆಕ್ ಬೌನ್ಸ್ ಆದರೆ, ಕೇವಲ ನಿರ್ದೇಶಕರಿಗೆ ಅಲ್ಲದೆ ಕಂಪನಿಗೂ ಪ್ರತ್ಯೇಕವಾಗಿ Sec. 138 ನೋಟಿಸ್ ಕಳುಹಿಸಿ ಆರೋಪಿಯನ್ನಾಗಿ ಮಾಡುವುದು ಕಡ್ಡಾಯ.',
    factEn: 'Per Aneeta Hada and NI Act Sec. 141, prosecuting directors for a company cheque bounce is not maintainable unless the company itself is served and arraigned.',
    lawRef: 'NI Act, 1881 — Sec. 141 • (2012) 5 SCC 661',
    action: { kind: 'kit', id: 'ni138' },
    actionLabelKn: 'Sec. 138 ಟ್ರ್ಯಾಕರ್',
    actionLabelEn: 'Sec. 138 Tracker'
  },
  {
    day: 29,
    titleKn: 'ಪೊಲೀಸ್ ಠಾಣೆಯಲ್ಲಿ ನೀಡಿದ ತಪ್ಪೊಪ್ಪಿಗೆ ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಸಾಕ್ಷ್ಯವಲ್ಲ',
    titleEn: 'Confession to Police Is Inadmissible in Court',
    factKn: 'ಪೊಲೀಸ್ ಅಧಿಕಾರಿಯ ಮುಂದೆ ಅಥವಾ ಪೊಲೀಸ್ ವಶದಲ್ಲಿರುವಾಗ ಮಾಡಿದ ತಪ್ಪೊಪ್ಪಿಗೆಯನ್ನು ಆರೋಪಿಯ ವಿರುದ್ಧ ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಸಾಕ್ಷ್ಯವಾಗಿ ಬಳಸುವಂತಿಲ್ಲ.',
    factEn: 'A confession made to a police officer or while in police custody (without a Magistrate’s immediate presence) cannot be proved against the accused.',
    lawRef: 'BSA, 2023 — Sec. 23(1) & (2)',
    action: { kind: 'study' },
    actionLabelKn: 'ಬೇರ್ ಆಕ್ಟ್ ತುಲನೆ',
    actionLabelEn: 'Bare Act Comparator'
  },
  {
    day: 30,
    titleKn: 'ಕರ್ನಾಟಕದಲ್ಲಿ ವಾರ್ಷಿಕ ₹3 ಲಕ್ಷದೊಳಗಿನ ಆದಾಯಕ್ಕೆ ಉಚಿತ ಕಾನೂನು ನೆರವು',
    titleEn: 'Karnataka Free Legal Aid Income Cap: ₹3,00,000',
    factKn: 'ಕರ್ನಾಟಕದ ಜಿಲ್ಲಾ ನ್ಯಾಯಾಲಯಗಳು ಮತ್ತು ಹೈಕೋರ್ಟ್ ಪ್ರಕರಣಗಳಿಗೆ ವಾರ್ಷಿಕ ಆದಾಯ ₹3 ಲಕ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ ಇರುವ ಎಲ್ಲಾ ನಾಗರಿಕರು KSLSA ಉಚಿತ ವಕೀಲರಿಗೆ ಅರ್ಹರು (ಸುಪ್ರೀಂ ಕೋರ್ಟ್ ₹5 ಲಕ್ಷ).',
    factEn: 'Citizens in Karnataka with annual income below ₹3,00,000 qualify for free legal services in trial courts and High Court (₹5,00,000 for Supreme Court).',
    lawRef: 'LSA Act Sec. 12(h) • KSLSA Notification',
    action: { kind: 'tool', id: 'legal-aid' },
    actionLabelKn: 'ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ',
    actionLabelEn: 'Check Eligibility'
  },
  {
    day: 31,
    titleKn: 'ಚೆಕ್ ಮಾನ್ಯತೆ ಅವಧಿ ಕೇವಲ 3 ತಿಂಗಳು (RBI ನಿಯಮ)',
    titleEn: 'Cheque Validity Is Strictly 3 Months (RBI Rule)',
    factKn: 'ಚೆಕ್ ಮೇಲೆ ಬರೆದ ದಿನಾಂಕದಿಂದ 3 ತಿಂಗಳೊಳಗೆ ಬ್ಯಾಂಕ್‌ಗೆ ಹಾಜರುಪಡಿಸಬೇಕು; 3 ತಿಂಗಳು ಮೀರಿದ "Stale Cheque" ಮೇಲೆ Sec. 138 ಕ್ರಿಮಿನಲ್ ದಾವೆ ಹೂಡಲಾಗುವುದಿಲ್ಲ.',
    factEn: 'Cheques must be presented within 3 months of the date written on them; a stale cheque presented beyond 3 months cannot sustain a Sec. 138 complaint.',
    lawRef: 'NI Act Sec. 138(a) • RBI Circular 2011',
    action: { kind: 'kit', id: 'ni138' },
    actionLabelKn: 'ಚೆಕ್ ಗಡುವು ಲೆಕ್ಕ',
    actionLabelEn: 'Check Deadlines'
  }
];

export function getDailyLegalFact(date: Date = new Date()): { fact: DailyLegalFact; index: number } {
  const startOfYear = new Date(date.getFullYear(), 0, 0);
  const diffMs = date.getTime() - startOfYear.getTime();
  const dayOfYear = Math.max(1, Math.floor(diffMs / 86400000));
  const index = (dayOfYear - 1) % DAILY_LEGAL_FACTS.length;
  return { fact: DAILY_LEGAL_FACTS[index], index };
}