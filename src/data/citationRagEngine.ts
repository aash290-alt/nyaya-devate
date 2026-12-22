export type StatuteDomain =
  | 'criminal-bns'
  | 'procedure-bnss'
  | 'evidence-bsa'
  | 'property-rent'
  | 'family-succession'
  | 'consumer-cyber-rti';

export interface VerifiedStatuteEntry {
  id: string;
  domain: StatuteDomain;
  citation: string;
  oldLawRef?: string;
  titleKn: string;
  titleEn: string;
  summaryKn: string;
  summaryEn: string;
  keyRuleKn: string;
  keyRuleEn: string;
  stepsKn: string[];
  stepsEn: string[];
  keywords: string[];
}

export interface CitationRagResult {
  status: 'empty' | 'answered' | 'out-of-corpus';
  confidence: number;
  citationLocked: boolean;
  primary: VerifiedStatuteEntry | null;
  related: VerifiedStatuteEntry[];
  citations: string[];
  disclaimerKn: string;
  disclaimerEn: string;
}

export const BCI_DISCLAIMER_KN =
  'BCI Rule 36 ಸೂಚನೆ: ಈ ವಿವರಣೆ ಪರಿಶೀಲಿಸಿದ ಭಾರತೀಯ ಶಾಸನಗಳ (BNS/BNSS/BSA & ಕರ್ನಾಟಕ ಕಾಯ್ದೆ) ಸಾರ್ವಜನಿಕ ಅರಿವು ಮಾತ್ರ — ವಕೀಲರ ಸಲಹೆಗೆ ಪರ್ಯಾಯವಲ್ಲ.';
export const BCI_DISCLAIMER_EN =
  'BCI Rule 36 Notice: Citation-locked public legal awareness from verified Indian statutes only — not a substitute for an advocate.';

export const VERIFIED_STATUTE_CORPUS: VerifiedStatuteEntry[] = [
  {
    id: 'bnss-173-fir',
    domain: 'procedure-bnss',
    citation: 'BNSS, 2023 — Section 173(1), (2) & (4)',
    oldLawRef: 'CrPC, 1973 — Section 154',
    titleKn: 'Zero FIR, e-FIR & ಪೊಲೀಸ್ ದೂರು ನಿರಾಕರಣೆಗೆ ಪರಿಹಾರ',
    titleEn: 'Zero FIR, e-FIR & Remedy for Police FIR Refusal',
    summaryKn:
      'ಸಂಜ್ಞೇಯ (Cognizable) ಅಪರಾಧ ಎಲ್ಲಿಯೇ ನಡೆದಿರಲಿ, ದೇಶದ ಯಾವುದೇ ಪೊಲೀಸ್ ಠಾಣೆಯಲ್ಲಿ Zero FIR ಅಥವಾ ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಮೂಲಕ e-FIR ದಾಖಲಿಸಬಹುದು. ದೂರುದಾರರಿಗೆ FIR ಪ್ರತಿಯನ್ನು ಉಚಿತವಾಗಿ ನೀಡುವುದು ಕಡ್ಡಾಯ.',
    summaryEn:
      'Information of a cognizable offence can be recorded at any police station regardless of territorial jurisdiction (Zero FIR) or electronically (e-FIR, signed within 3 days). A free FIR copy is mandatory.',
    keyRuleKn: 'ಠಾಣೆ FIR ನಿರಾಕರಿಸಿದರೆ SP/DCP ಗೆ ಲಿಖಿತ ದೂರು (Sec. 173(4)) → ನಂತರ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ಮುಂದೆ Sec. 175(3) ಅರ್ಜಿ.',
    keyRuleEn: 'If SHO refuses FIR: send written complaint to SP/DCP u/s 173(4) -> then apply to Magistrate u/s 175(3) BNSS.',
    stepsKn: [
      'ಲಿಖಿತ ದೂರಿನ ಎರಡು ಪ್ರತಿ ತೆಗೆದುಕೊಂಡು ಠಾಣೆಯಲ್ಲಿ ಸ್ವೀಕೃತಿ ಸೀಲ್ (Acknowledgement) ಪಡೆಯಿರಿ.',
      'FIR ದಾಖಲಾದ ತಕ್ಷಣ BNSS ಸೆಕ್ಷನ್ 173(2) ಅಡಿ ಉಚಿತ ಪ್ರತಿ ಕೇಳಿ ಪಡೆಯಿರಿ.',
      'ನಿರಾಕರಿಸಿದರೆ SP/DCP ಕಚೇರಿಗೆ RPAD ಮೂಲಕ ಕಳುಹಿಸಿ, ನಂತರ ವಕೀಲರ ಮೂಲಕ Sec. 175(3) ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.'
    ],
    stepsEn: [
      'Carry two signed copies of your written complaint and obtain a dated station acknowledgement.',
      'Demand a free copy of the registered FIR immediately under Sec. 173(2) BNSS.',
      'On refusal, escalate by RPAD to SP/DCP u/s 173(4), then move the Magistrate u/s 175(3) BNSS.'
    ],
    keywords: [
      'fir', 'zero fir', 'efir', 'e-fir', '173', '154', '175', 'police', 'refuse', 'complaint', 'cognizable',
      'ಎಫ್ಐಆರ್', 'ಪೊಲೀಸ್', 'ಠಾಣೆ', 'ದೂರು', 'ನಿರಾಕರಿಸಿದರೆ', 'ಝೀರೋ'
    ]
  },
  {
    id: 'bnss-35-arrest',
    domain: 'procedure-bnss',
    citation: 'BNSS, 2023 — Section 35(3), 43(5), 47 & 58',
    oldLawRef: 'CrPC, 1973 — Section 41A & 57',
    titleKn: 'ಬಂಧನ ನಿಯಮಗಳು, 41A/35(3) ನೋಟಿಸ್ & ಮಹಿಳೆಯರ ರಕ್ಷಣೆ',
    titleEn: 'Arrest Safeguards, Notice of Appearance & Women’s Protection',
    summaryKn:
      '7 ವರ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ ಶಿಕ್ಷೆಯಿರುವ ಅಪರಾಧಗಳಲ್ಲಿ ಪೊಲೀಸರು ನೇರವಾಗಿ ಬಂಧಿಸದೆ ಮೊದಲು BNSS ಸೆಕ್ಷನ್ 35(3) ವಿಚಾರಣಾ ನೋಟಿಸ್ ನೀಡಬೇಕು (Arnesh Kumar ನಿಯಮ). ಬಂಧಿತರನ್ನು 24 ಗಂಟೆ ಒಳಗೆ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ಮುಂದೆ ಹಾಜರುಪಡಿಸುವುದು ಕಡ್ಡಾಯ.',
    summaryEn:
      'For offences punishable up to 7 years, police must issue a Sec. 35(3) BNSS notice of appearance rather than automatic arrest. Arrested persons must be produced before a Magistrate within 24 hours; women cannot be arrested at night without prior Magistrate permission.',
    keyRuleKn: 'ಬಂಧನದ ಕಾರಣ (Sec. 47) + ಕುಟುಂಬ/ವಕೀಲರಿಗೆ ಮಾಹಿತಿ (Sec. 48) + 24 ಗಂಟೆಯಲ್ಲಿ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ಹಾಜರಿ (Sec. 58).',
    keyRuleEn: 'Grounds of arrest (Sec. 47) + inform relative/advocate (Sec. 48) + Magistrate production within 24h (Sec. 58).',
    stepsKn: [
      'Sec. 35(3) ನೋಟಿಸ್ ಬಂದರೆ ಗಾಬರಿಯಾಗದೆ ವಕೀಲರ ಸಲಹೆಯೊಂದಿಗೆ ವಿಚಾರಣೆಗೆ ಸಹಕರಿಸಿ.',
      'ಬಂಧನದ ಸಂದರ್ಭದಲ್ಲಿ Arrest Memo ಮೇಲೆ ಸಮಯ, ಸ್ಥಳ ಮತ್ತು ಕುಟುಂಬದ ಸಾಕ್ಷಿ ಸಹಿ ದಾಖಲಿಸಿ.',
      'ಮಹಿಳೆಯರನ್ನು ಸೂರ್ಯಾಸ್ತದ ನಂತರ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ಲಿಖಿತ ಆದೇಶವಿಲ್ಲದೆ ಬಂಧಿಸುವಂತಿಲ್ಲ.'
    ],
    stepsEn: [
      'If served a Sec. 35(3) BNSS notice, comply with investigation after consulting an advocate.',
      'Ensure an Arrest Memo with date, time, and family/witness counter-signature is prepared.',
      'Assert Sec. 43(5) protection against night arrest of women without Magistrate permission.'
    ],
    keywords: [
      'arrest', '41a', '35', 'arnesh', 'handcuff', '24 hours', 'woman', 'night', 'custody', 'magistrate',
      'ಬಂಧನ', 'ಅರೆಸ್ಟ್', 'ಮಹಿಳೆ', 'ರಾತ್ರಿ', '24 ಗಂಟೆ', 'ನೋಟಿಸ್'
    ]
  },
  {
    id: 'bnss-482-bail',
    domain: 'procedure-bnss',
    citation: 'BNSS, 2023 — Section 482',
    oldLawRef: 'CrPC, 1973 — Section 438',
    titleKn: 'ನಿರೀಕ್ಷಣಾ ಜಾಮೀನು (Anticipatory Bail)',
    titleEn: 'Anticipatory Bail (Pre-Arrest Protection)',
    summaryKn:
      'ಜಾಮೀನು ರಹಿತ (Non-Bailable) ಅಪರಾಧದಲ್ಲಿ ಬಂಧನವಾಗುವ ನ್ಯಾಯಸಮ್ಮತ ಭೀತಿ ಇದ್ದರೆ, ವ್ಯಕ್ತಿಯು ಬಂಧನಕ್ಕೂ ಮುನ್ನವೇ ಸೆಷನ್ಸ್ ನ್ಯಾಯಾಲಯ ಅಥವಾ ಹೈಕೋರ್ಟ್‌ನಲ್ಲಿ BNSS ಸೆಕ್ಷನ್ 482 ಅಡಿಯಲ್ಲಿ ನಿರೀಕ್ಷಣಾ ಜಾಮೀನು ಕೋರಬಹುದು.',
    summaryEn:
      'Any person having reason to believe they may be arrested for a non-bailable offence may apply to the Sessions Court or High Court under Sec. 482 BNSS for pre-arrest (anticipatory) bail.',
    keyRuleKn: 'ಗಮನಿಸಿ: ಹಳೆಯ CrPC 482 (ಹೈಕೋರ್ಟ್ Quashing) ಈಗ BNSS 528 ಆಗಿದೆ; ಈಗಿನ BNSS 482 ನಿರೀಕ್ಷಣಾ ಜಾಮೀನು!',
    keyRuleEn: 'Watch the number shift: old CrPC 438 is now BNSS 482 (Anticipatory Bail), while old CrPC 482 is now BNSS 528.',
    stepsKn: [
      'FIR ಪ್ರತಿ ಅಥವಾ ಪೊಲೀಸ್ ನೋಟಿಸ್ (ಇದ್ದರೆ) ಮತ್ತು ಗುರುತಿನ ದಾಖಲೆಗಳನ್ನು ಸಂಗ್ರಹಿಸಿ.',
      'ಸ್ಥಳೀಯ ಸೆಷನ್ಸ್ ಕೋರ್ಟ್ ಅಥವಾ ಕರ್ನಾಟಕ ಹೈಕೋರ್ಟ್ ವಕೀಲರ ಮೂಲಕ BNSS Sec. 482 ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
      'ನ್ಯಾಯಾಲಯ ವಿಧಿಸುವ ಷರತ್ತುಗಳನ್ನು (ತನಿಖೆಗೆ ಹಾಜರಿ, ಶ್ಯೂರಿಟಿ) ತಪ್ಪದೇ ಪಾಲಿಸಿ.'
    ],
    stepsEn: [
      'Gather copy of FIR (if registered), notice, and supporting alibi/documentary proofs.',
      'File a Sec. 482 BNSS petition before the Sessions Court or High Court through an advocate.',
      'Strictly follow interim/final bail conditions and cooperate with the investigating officer.'
    ],
    keywords: [
      'anticipatory', 'bail', '438', '482', 'pre-arrest', 'non-bailable', 'sessions',
      'ನಿರೀಕ್ಷಣಾ', 'ಜಾಮೀನು', 'ಬೇಲ್', 'ಮುಂಗಡ'
    ]
  },
  {
    id: 'bnss-528-quash',
    domain: 'procedure-bnss',
    citation: 'BNSS, 2023 — Section 528',
    oldLawRef: 'CrPC, 1973 — Section 482',
    titleKn: 'ಸುಳ್ಳು FIR ರದ್ದತಿ — ಹೈಕೋರ್ಟ್ ಅಂತರ್ಗತ ಅಧಿಕಾರ (Quashing)',
    titleEn: 'FIR Quashing — Inherent Powers of High Court',
    summaryKn:
      'ಕಾನೂನಿನ ದುರ್ಬಳಕೆ ತಡೆಯಲು ಅಥವಾ ಸುಳ್ಳು/ಸಿವಿಲ್ ಸ್ವರೂಪದ ಕ್ರಿಮಿನಲ್ FIR ರದ್ದುಪಡಿಸಲು ಕರ್ನಾಟಕ ಹೈಕೋರ್ಟ್‌ಗೆ BNSS ಸೆಕ್ಷನ್ 528 ಅಡಿಯಲ್ಲಿ ಅಂತರ್ಗತ ಅಧಿಕಾರವಿದೆ (ಹಳೆಯ CrPC ಸೆಕ್ಷನ್ 482).',
    summaryEn:
      'Section 528 BNSS preserves the inherent powers of the High Court to prevent abuse of court process or secure the ends of justice, including quashing baseless FIRs or civil disputes dressed as crimes.',
    keyRuleKn: 'ಹೈಕೋರ್ಟ್‌ನಲ್ಲಿ ಮಾತ್ರ ಸಲ್ಲಿಸಬಹುದು; Bhajan Lal (1992) ಮಾರ್ಗಸೂಚಿಗಳ ಆಧಾರದಲ್ಲಿ ವಿಚಾರಣೆ.',
    keyRuleEn: 'Lies exclusively before the High Court; guided by State of Haryana v. Bhajan Lal principles.',
    stepsKn: [
      'FIR, ದೂರು ಪ್ರತಿ ಮತ್ತು ಸಿವಿಲ್ ವಿವಾದ/ರಾಜಿ ದಾಖಲೆಗಳನ್ನು ಕ್ರಮವಾಗಿ ಜೋಡಿಸಿ.',
      'ಹೈಕೋರ್ಟ್ ವಕೀಲರ ಮೂಲಕ BNSS ಸೆಕ್ಷನ್ 528 (Quashing) ಮತ್ತು ಮಧ್ಯಂತರ ತಡೆಯಾಜ್ಞೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.'
    ],
    stepsEn: [
      'Compile certified FIR, complaint, and unimpeachable documentary proof showing abuse of process.',
      'Approach the High Court u/s 528 BNSS seeking quashing and interim stay of proceedings.'
    ],
    keywords: [
      'quash', 'quashing', '528', 'false fir', 'inherent power', 'high court', 'bhajan lal',
      'ರದ್ದು', 'ಸುಳ್ಳು ಎಫ್ಐಆರ್', 'ಹೈಕೋರ್ಟ್', 'ಕ್ವಾಶ್'
    ]
  },
  {
    id: 'bsa-63-electronic',
    domain: 'evidence-bsa',
    citation: 'BSA, 2023 — Section 63(4) & Schedule',
    oldLawRef: 'Indian Evidence Act, 1872 — Section 65B',
    titleKn: 'WhatsApp, CCTV, ಕಾಲ್ ರೆಕಾರ್ಡ್ & ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಸಾಕ್ಷ್ಯ ಪ್ರಮಾಣಪತ್ರ',
    titleEn: 'Electronic Evidence Certificate (WhatsApp, CCTV, Email)',
    summaryKn:
      'ಮೊಬೈಲ್ ಚಾಟ್ ಸ್ಕ್ರೀನ್‌ಶಾಟ್, ಇಮೇಲ್, CCTV ಫುಟೇಜ್ ಅಥವಾ ಆಡಿಯೊ ರೆಕಾರ್ಡಿಂಗ್ ಅನ್ನು ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಸಾಕ್ಷ್ಯವಾಗಿ ಸಲ್ಲಿಸಲು BSA, 2023 ರ ಸೆಕ್ಷನ್ 63(4) ಪ್ರಮಾಣಪತ್ರ (ಪಕ್ಷಗಾರರ ಭಾಗ + ತಜ್ಞರ ಭಾಗ + ಹ್ಯಾಶ್ ಮೌಲ್ಯ) ಕಡ್ಡಾಯ.',
    summaryEn:
      'Electronic printouts, WhatsApp exports, emails, CCTV clips, and call recordings require a mandatory Sec. 63(4) BSA certificate (replacing Sec. 65B IEA) with device details and hash value.',
    keyRuleKn: 'ಮೂಲ ಫೋನ್/ಸಾಧನವನ್ನು ಫಾರ್ಮ್ಯಾಟ್ ಮಾಡಬೇಡಿ; ಹ್ಯಾಶ್ (SHA-256) ಮತ್ತು ಸಾಧನ ವಿವರ ದಾಖಲಿಸಿ.',
    keyRuleEn: 'Preserve the original device unedited; compute SHA-256 hash and attach Sec. 63(4) Schedule certificate.',
    stepsKn: [
      'WhatsApp ಚಾಟ್ ಅನ್ನು Export Chat (With Media) ಮಾಡಿ ಮೂಲ ಫೋನ್ ಸುರಕ್ಷಿತವಾಗಿ ಇರಿಸಿ.',
      'ನ್ಯಾಯ ದೇವತೆಯ WhatsApp Exhibit Formatter (BSA 63) ಕಿಟ್ ಬಳಸಿ ಪ್ರಮಾಣಪತ್ರ ಕರಡು ತಯಾರಿಸಿ.'
    ],
    stepsEn: [
      'Export the full chat with media and keep the original device/SIM intact.',
      'Use Nyaya Devate’s WhatsApp Exhibit Formatter (BSA 63) kit to prepare the certificate draft.'
    ],
    keywords: [
      '63', '65b', 'bsa', 'electronic', 'whatsapp', 'screenshot', 'cctv', 'audio', 'evidence', 'hash', 'certificate',
      'ಸಾಕ್ಷ್ಯ', 'ವಾಟ್ಸಾಪ್', 'ಸ್ಕ್ರೀನ್‌ಶಾಟ್', 'ಎಲೆಕ್ಟ್ರಾನಿಕ್', 'ಸಿಸಿಟಿವಿ', 'ಪ್ರಮಾಣಪತ್ರ'
    ]
  },
  {
    id: 'bsa-23-confession',
    domain: 'evidence-bsa',
    citation: 'BSA, 2023 — Section 23(1) & (2)',
    oldLawRef: 'Indian Evidence Act, 1872 — Sections 25, 26 & 27',
    titleKn: 'ಪೊಲೀಸ್ ಮುಂದೆ ನೀಡಿದ ತಪ್ಪೊಪ್ಪಿಗೆ ಹೇಳಿಕೆ (Confession)',
    titleEn: 'Confession to Police Officer — Inadmissibility Rule',
    summaryKn:
      'ಪೊಲೀಸ್ ಅಧಿಕಾರಿಯ ಮುಂದೆ ಅಥವಾ ಪೊಲೀಸ್ ಕಸ್ಟಡಿಯಲ್ಲಿ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ಅನುಪಸ್ಥಿತಿಯಲ್ಲಿ ನೀಡಿದ ಯಾವುದೇ ತಪ್ಪೊಪ್ಪಿಗೆ ಹೇಳಿಕೆಯನ್ನು ಆರೋಪಿಯ ವಿರುದ್ಧ ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಸಾಕ್ಷ್ಯವಾಗಿ ಬಳಸುವಂತಿಲ್ಲ.',
    summaryEn:
      'No confession made to a police officer, or in police custody without immediate presence of a Magistrate, can be proved against an accused under Sec. 23 BSA (limited exception only for physical fact discovery).',
    keyRuleKn: 'ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ಮುಂದೆ ಸ್ವಇಚ್ಛೆಯಿಂದ ನೀಡಿದ ಹೇಳಿಕೆ (BNSS Sec. 183) ಮಾತ್ರ ಮಾನ್ಯ.',
    keyRuleEn: 'Only voluntary confessions recorded before a Judicial Magistrate (Sec. 183 BNSS) are admissible.',
    stepsKn: [
      'ಪೊಲೀಸ್ ಠಾಣೆಯಲ್ಲಿ ಒತ್ತಡದಿಂದ ಸಹಿ ಹಾಕಿಸಿಕೊಂಡಿದ್ದರೆ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ಮುಂದೆ ಹಾಜರುಪಡಿಸಿದಾಗ ತಕ್ಷಣ ತಿಳಿಸಿ.',
      'ಯಾವುದೇ ಹೇಳಿಕೆಗೆ ಸಹಿ ಹಾಕುವ ಮುನ್ನ ಅದನ್ನು ಸಂಪೂರ್ಣವಾಗಿ ಓದಿ.'
    ],
    stepsEn: [
      'If coerced into signing a statement at a police station, inform the Magistrate immediately upon production.',
      'Read any statement carefully before signing and request your advocate’s advice.'
    ],
    keywords: [
      'confession', '23', '25', '26', '27', 'police statement', 'admissible',
      'ತಪ್ಪೊಪ್ಪಿಗೆ', 'ಹೇಳಿಕೆ', 'ಪೊಲೀಸ್ ಕಸ್ಟಡಿ'
    ]
  },
  {
    id: 'bns-318-cheating',
    domain: 'criminal-bns',
    citation: 'BNS, 2023 — Section 318(1) to (4)',
    oldLawRef: 'IPC, 1860 — Sections 415 & 420',
    titleKn: 'ವಂಚನೆ & ಮೋಸ (Cheating — ಹಳೆಯ IPC 420 → BNS 318)',
    titleEn: 'Cheating & Dishonest Inducement (Old IPC 420 -> BNS 318)',
    summaryKn:
      'ಮೋಸದಿಂದ ಯಾರನ್ನಾದರೂ ಪ್ರೇರೇಪಿಸಿ ಹಣ ಅಥವಾ ಆಸ್ತಿ ಪಡೆದುಕೊಳ್ಳುವುದು BNS ಸೆಕ್ಷನ್ 318(4) ಅಡಿಯಲ್ಲಿ ಅಪರಾಧ (ಹಳೆಯ IPC 420). ಇದಕ್ಕೆ 7 ವರ್ಷಗಳವರೆಗೆ ಜೈಲು ಮತ್ತು ದಂಡ ವಿಧಿಸಬಹುದು.',
    summaryEn:
      'Dishonestly inducing delivery of property or money by deception is punishable under Sec. 318(4) BNS (replacing IPC Sec. 420) with imprisonment up to 7 years and fine.',
    keyRuleKn: 'ಆರಂಭದಿಂದಲೇ ಮೋಸ ಮಾಡುವ ಉದ್ದೇಶ (Dishonest Intention at Inception) ಇತ್ತು ಎಂಬುದಕ್ಕೆ ಸಾಕ್ಷ್ಯ ಅಗತ್ಯ; ಕೇವಲ ಸಿವಿಲ್ ಒಪ್ಪಂದ ಉಲ್ಲಂಘನೆ 318 ಆಗುವುದಿಲ್ಲ.',
    keyRuleEn: 'Requires fraudulent/dishonest intent from the very beginning; mere civil breach of contract is not Sec. 318 BNS.',
    stepsKn: [
      'ಬ್ಯಾಂಕ್ UTR / UPI ರಸೀದಿ, ಒಪ್ಪಂದ ಮತ್ತು WhatsApp ಭರವಸೆಗಳ ದಾಖಲೆ ಸಂಗ್ರಹಿಸಿ.',
      'ಆನ್‌ಲೈನ್ ವಂಚನೆಯಾಗಿದ್ದರೆ ಮೊದಲು 1930 ಗೆ ಕರೆ ಮಾಡಿ, ನಂತರ ಠಾಣೆಯಲ್ಲಿ BNS Sec. 318 ದೂರು ನೀಡಿ.'
    ],
    stepsEn: [
      'Preserve bank transfer UTRs, promises, invoices, and WhatsApp communications.',
      'Report online fraud on 1930 first, then file a detailed written complaint citing BNS Sec. 318.'
    ],
    keywords: [
      '420', '318', 'cheating', 'fraud', 'scam', 'dishonest', 'ipc 420', 'bns 318',
      'ಮೋಸ', 'ವಂಚನೆ', 'ಚೀಟಿಂಗ್'
    ]
  },
  {
    id: 'bns-316-cbt',
    domain: 'criminal-bns',
    citation: 'BNS, 2023 — Section 316(2)',
    oldLawRef: 'IPC, 1860 — Section 406',
    titleKn: 'ನಂಬಿಕೆ ದ್ರೋಹ (Criminal Breach of Trust — IPC 406 → BNS 316)',
    titleEn: 'Criminal Breach of Trust (Old IPC 406 -> BNS 316)',
    summaryKn:
      'ನಂಬಿಕೆಯಿಂದ ಒಪ್ಪಿಸಿದ ಹಣ, ಚಿನ್ನ, ಸ್ತ್ರೀಧನ ಅಥವಾ ಆಸ್ತಿಯನ್ನು ಅಕ್ರಮವಾಗಿ ಸ್ವಂತಕ್ಕೆ ಬಳಸಿಕೊಳ್ಳುವುದು BNS ಸೆಕ್ಷನ್ 316(2) ಅಡಿ ಅಪರಾಧ; ಇದಕ್ಕೆ 5 ವರ್ಷಗಳವರೆಗೆ ಜೈಲು ಶಿಕ್ಷೆ (ಹಳೆಯ 3 ವರ್ಷದಿಂದ ಹೆಚ್ಚಳ) ಮತ್ತು ದಂಡ.',
    summaryEn:
      'Dishonestly misappropriating property entrusted to someone (funds, valuables, Streedhan) attracts up to 5 years imprisonment and fine under Sec. 316(2) BNS (enhanced from 3 years under IPC 406).',
    keyRuleKn: 'ಆಸ್ತಿ ಒಪ್ಪಿಸಿದ ಪುರಾವೆ (Entrustment) + ದುರ್ಬಳಕೆ (Misappropriation) ಎರಡನ್ನೂ ತೋರಿಸಬೇಕು.',
    keyRuleEn: 'Requires proof of lawful entrustment followed by dishonest conversion or refusal to return.',
    stepsKn: [
      'ಹಣ/ವಸ್ತು ಒಪ್ಪಿಸಿದ ರಸೀದಿ ಅಥವಾ ಸಾಕ್ಷ್ಯದೊಂದಿಗೆ ಮೊದಲು ಲಿಖಿತ ಮರುಪಾವತಿ ನೋಟಿಸ್ ಕಳುಹಿಸಿ.',
      'ವಾಪಸ್ ನೀಡದಿದ್ದರೆ ಪೊಲೀಸ್ ಠಾಣೆಯಲ್ಲಿ BNS Sec. 316 ಅಡಿ ದೂರು ದಾಖಲಿಸಿ.'
    ],
    stepsEn: [
      'Issue a written demand notice recording proof of entrustment and asking for return.',
      'If refused, lodge a police complaint under Sec. 316 BNS with documentary exhibits.'
    ],
    keywords: [
      '406', '316', 'breach of trust', 'misappropriation', 'entrustment', 'streedhan',
      'ನಂಬಿಕೆ ದ್ರೋಹ', 'ಸ್ತ್ರೀಧನ', 'ದುರ್ಬಳಕೆ'
    ]
  },
  {
    id: 'bns-351-intimidation',
    domain: 'criminal-bns',
    citation: 'BNS, 2023 — Section 351(2) & (3)',
    oldLawRef: 'IPC, 1860 — Section 506',
    titleKn: 'ಕ್ರಿಮಿನಲ್ ಬೆದರಿಕೆ (Criminal Intimidation — IPC 506 → BNS 351)',
    titleEn: 'Criminal Intimidation & Threats (Old IPC 506 -> BNS 351)',
    summaryKn:
      'ವ್ಯಕ್ತಿಯ ದೇಹ, ಗೌರವ ಅಥವಾ ಆಸ್ತಿಗೆ ಹಾನಿ ಮಾಡುವುದಾಗಿ ಬೆದರಿಕೆ ಹಾಕುವುದು BNS ಸೆಕ್ಷನ್ 351(2) ಅಡಿ 2 ವರ್ಷ ಶಿಕ್ಷೆ; ಕೊಲೆ ಅಥವಾ ಗಂಭೀರ ಗಾಯದ ಬೆದರಿಕೆಗೆ Sec. 351(3) ಅಡಿ 7 ವರ್ಷಗಳವರೆಗೆ ಶಿಕ್ಷೆ.',
    summaryEn:
      'Threatening injury to person, reputation, or property carries up to 2 years u/s 351(2) BNS, and threats of death or grievous hurt carry up to 7 years u/s 351(3) BNS (replacing IPC 506).',
    keyRuleKn: 'ಬೆದರಿಕೆ ಕರೆ/ಮೆಸೇಜ್‌ಗಳನ್ನು ಅಳಿಸದೆ BSA Sec. 63 ಪ್ರಕಾರ ಸುರಕ್ಷಿತವಾಗಿ ಸಂಗ್ರಹಿಸಿ.',
    keyRuleEn: 'Preserve threatening messages, voicemails, and call logs intact for BSA Sec. 63 admissibility.',
    stepsKn: [
      'ಬೆದರಿಕೆ ಸಂದೇಶ/ಆಡಿಯೊ ಸಾಕ್ಷ್ಯ ಉಳಿಸಿಕೊಂಡು ಹತ್ತಿರದ ಪೊಲೀಸ್ ಠಾಣೆಗೆ ಲಿಖಿತ ದೂರು ನೀಡಿ.',
      'ತುರ್ತು ಪ್ರಾಣಭೀತಿ ಇದ್ದರೆ ತಕ್ಷಣ 112 ಗೆ ಕರೆ ಮಾಡಿ.'
    ],
    stepsEn: [
      'Save threatening calls/messages untouched and file a written complaint at the police station.',
      'Call 112 immediately if there is imminent physical danger.'
    ],
    keywords: [
      '506', '351', 'threat', 'intimidation', 'death threat', 'harassment',
      'ಬೆದರಿಕೆ', 'ಕೊಲೆ ಬೆದರಿಕೆ', 'ಕಿರುಕುಳ'
    ]
  },
  {
    id: 'bns-356-defamation',
    domain: 'criminal-bns',
    citation: 'BNS, 2023 — Section 356(1) & (2)',
    oldLawRef: 'IPC, 1860 — Sections 499 & 500',
    titleKn: 'ಮಾನನಷ್ಟ (Defamation — IPC 499/500 → BNS 356)',
    titleEn: 'Defamation & Online Reputation Harm (Old IPC 499/500 -> BNS 356)',
    summaryKn:
      'ಒಬ್ಬ ವ್ಯಕ್ತಿಯ ಗೌರವಕ್ಕೆ ಧಕ್ಕೆ ತರುವ ಸುಳ್ಳು ಆರೋಪವನ್ನು ಬರಹ, ಮಾತು ಅಥವಾ ಸೋಶಿಯಲ್ ಮೀಡಿಯಾದಲ್ಲಿ ಪ್ರಕಟಿಸುವುದು BNS ಸೆಕ್ಷನ್ 356 ಅಡಿ 2 ವರ್ಷ ಜೈಲು, ದಂಡ ಅಥವಾ ಸಮುದಾಯ ಸೇವೆ (Community Service) ಶಿಕ್ಷೆಗೆ ಒಳಪಡುತ್ತದೆ.',
    summaryEn:
      'Publishing false imputations intending to harm reputation attracts up to 2 years simple imprisonment, fine, or community service u/s 356(2) BNS (plus civil damages suit).',
    keyRuleKn: 'ಮಾನನಷ್ಟ Non-Cognizable ಅಪರಾಧ — ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ಮುಂದೆ ಖಾಸಗಿ ದೂರು (Private Complaint) ಅಥವಾ ಸಿವಿಲ್ ಪರಿಹಾರ ದಾವೆ ಸಲ್ಲಿಸಬೇಕು.',
    keyRuleEn: 'Criminal defamation is non-cognizable: file a private complaint before the Magistrate or a civil damages suit.',
    stepsKn: [
      'ಮಾನನಷ್ಟಕರ ಪೋಸ್ಟ್/ಸಂದೇಶದ URL, ದಿನಾಂಕ ಮತ್ತು ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳನ್ನು BSA 63 ಸಾಕ್ಷ್ಯವಾಗಿ ಉಳಿಸಿ.',
      'ಮೊದಲು ವಕೀಲರ ಮೂಲಕ ಕ್ಷಮೆಯಾಚನೆ & ಪೋಸ್ಟ್ ತೆಗೆಯುವ ಲೀಗಲ್ ನೋಟಿಸ್ ಕಳುಹಿಸಿ.'
    ],
    stepsEn: [
      'Archive the defamatory URL, timestamped screenshots, and witnesses for BSA Sec. 63 proof.',
      'Issue a formal Cease-and-Desist & Apology legal notice before initiating court action.'
    ],
    keywords: [
      '499', '500', '356', 'defamation', 'reputation', 'social media', 'slander', 'libel',
      'ಮಾನನಷ್ಟ', 'ಅಪಪ್ರಚಾರ', 'ಗೌರವ'
    ]
  },
  {
    id: 'bnss-144-maintenance',
    domain: 'family-succession',
    citation: 'BNSS, 2023 — Section 144 & Rajnesh v. Neha (2021)',
    oldLawRef: 'CrPC, 1973 — Section 125',
    titleKn: 'ಜೀವನಾಂಶ ಹಕ್ಕು (Maintenance — CrPC 125 → BNSS 144)',
    titleEn: 'Maintenance for Wife, Children & Parents (Old CrPC 125 -> BNSS 144)',
    summaryKn:
      'ತಮ್ಮನ್ನು ತಾವೇ ಪೋಷಿಸಿಕೊಳ್ಳಲು ಅಸಮರ್ಥರಾದ ಪತ್ನಿ, ಮಕ್ಕಳು ಹಾಗೂ ವೃದ್ಧ ತಂದೆ-ತಾಯಿಗಳು ಕುಟುಂಬ ನ್ಯಾಯಾಲಯ/ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ಮುಂದೆ BNSS ಸೆಕ್ಷನ್ 144 ಅಡಿಯಲ್ಲಿ ಮಾಸಿಕ ಜೀವನಾಂಶ ಪಡೆಯುವ ಹಕ್ಕು ಹೊಂದಿದ್ದಾರೆ.',
    summaryEn:
      'Wife, minor/disabled children, and parents unable to maintain themselves can claim monthly maintenance under Sec. 144 BNSS. Both parties must file income/asset affidavits per Rajnesh v. Neha.',
    keyRuleKn: 'ಮಧ್ಯಂತರ ಜೀವನಾಂಶ (Interim Maintenance) ಅರ್ಜಿಯನ್ನು 60 ದಿನಗಳಲ್ಲಿ ಇತ್ಯರ್ಥಪಡಿಸುವ ಗುರಿ ಇದೆ.',
    keyRuleEn: 'Interim maintenance applications are targeted for disposal within 60 days of notice service.',
    stepsKn: [
      'ವಿವಾಹ/ಸಂಬಂಧದ ದಾಖಲೆ, ಆದಾಯ ಹಾಗೂ ಖರ್ಚಿನ ವಿವರಗಳ (Affidavit of Assets & Liabilities) ಪಟ್ಟಿ ಸಿದ್ಧಪಡಿಸಿ.',
      'ಕುಟುಂಬ ನ್ಯಾಯಾಲಯದಲ್ಲಿ BNSS Sec. 144 ಮುಖ್ಯ ಅರ್ಜಿ ಜೊತೆಗೆ ಮಧ್ಯಂತರ ಜೀವನಾಂಶ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.'
    ],
    stepsEn: [
      'Prepare marriage/relationship proof and the Rajnesh v. Neha Affidavit of Assets & Liabilities.',
      'File Sec. 144 BNSS petition along with an Interim Maintenance application before the Family Court.'
    ],
    keywords: [
      '125', '144', 'maintenance', 'alimony', 'wife', 'parents', 'child', 'rajnesh',
      'ಜೀವನಾಂಶ', 'ಪತ್ನಿ', 'ಪೋಷಣೆ', 'ಕುಟುಂಬ'
    ]
  },
  {
    id: 'ni-138-cheque',
    domain: 'consumer-cyber-rti',
    citation: 'Negotiable Instruments Act, 1881 — Sections 138, 141 & 143A',
    titleKn: 'ಸೆಕ್ಷನ್ 138 ಚೆಕ್ ಬೌನ್ಸ್ ಕಾನೂನು & 30-15-30 ಗಡುವು',
    titleEn: 'Sec. 138 Cheque Bounce Law & Strict 30-15-30 Timeline',
    summaryKn:
      'ಕಾನೂನುಬದ್ಧ ಸಾಲ ತೀರಿಸಲು ನೀಡಿದ ಚೆಕ್ ಬೌನ್ಸ್ ಆದರೆ, ಬ್ಯಾಂಕ್ ಮೆಮೊ ಬಂದ 30 ದಿನಗಳಲ್ಲಿ ಲೀಗಲ್ ನೋಟಿಸ್ ಕಳುಹಿಸಬೇಕು. ನೋಟಿಸ್ ತಲುಪಿದ 15 ದಿನಗಳಲ್ಲಿ ಹಣ ಬರದಿದ್ದರೆ, ಮುಂದಿನ 30 ದಿನಗಳೊಳಗೆ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ಕೋರ್ಟ್‌ನಲ್ಲಿ ದೂರು ಸಲ್ಲಿಸಬೇಕು.',
    summaryEn:
      'On cheque dishonour for legally enforceable debt: send written demand notice within 30 days of bank memo -> wait 15 days from receipt -> file criminal complaint within the next 30 days. Up to 20% interim compensation u/s 143A.',
    keyRuleKn: 'ಚೆಕ್ ಮಾನ್ಯತೆ: 3 ತಿಂಗಳು | ನೋಟಿಸ್: 30 ದಿನ | ಪಾವತಿ ಅವಕಾಶ: 15 ದಿನ | ಕೋರ್ಟ್ ದೂರು: 30 ದಿನ.',
    keyRuleEn: 'Cheque validity: 3 months | Notice: 30 days | Grace: 15 days | Court complaint: 30 days.',
    stepsKn: [
      'ಮೂಲ ಚೆಕ್ ಮತ್ತು ಬ್ಯಾಂಕ್ ರಿಟರ್ನ್ ಮೆಮೊ (ಸೀಲ್ ಸಹಿತ) ಜೋಪಾನವಾಗಿ ಇಟ್ಟುಕೊಳ್ಳಿ.',
      'ನ್ಯಾಯ ದೇವತೆಯ Sec. 138 Tracker ಕಿಟ್‌ನಲ್ಲಿ ನಿಖರ ದಿನಾಂಕ ಲೆಕ್ಕಹಾಕಿ RPAD ನೋಟಿಸ್ ಕಳುಹಿಸಿ.'
    ],
    stepsEn: [
      'Safeguard the original dishonoured cheque and bank-stamped Return Memo.',
      'Compute exact statutory dates in Nyaya Devate’s Sec. 138 Tracker and dispatch RPAD demand notice.'
    ],
    keywords: [
      '138', 'cheque', 'bounce', 'dishonour', 'ni act', 'memo', '143a', 'stop payment',
      'ಚೆಕ್', 'ಬೌನ್ಸ್', 'ಡಿಮ್ಯಾಂಡ್ ನೋಟಿಸ್'
    ]
  },
  {
    id: 'hsa-6-daughter',
    domain: 'family-succession',
    citation: 'Hindu Succession Act, 1956 — Section 6 (2005 Amendment) & Vineeta Sharma (2020)',
    titleKn: 'ಪಿತ್ರಾರ್ಜಿತ ಆಸ್ತಿಯಲ್ಲಿ ಹೆಣ್ಣು ಮಗಳ ಸಮಾನ ಹಕ್ಕು',
    titleEn: 'Daughter’s Equal Coparcenary Right in Ancestral Property',
    summaryKn:
      '2005 ರ ತಿದ್ದುಪಡಿ ಮತ್ತು ಸುಪ್ರೀಂ ಕೋರ್ಟ್‌ನ Vineeta Sharma v. Rakesh Sharma (2020) ತೀರ್ಪಿನಂತೆ, ಹಿಂದೂ ಅವಿಭಕ್ತ ಕುಟುಂಬದ ಪಿತ್ರಾರ್ಜಿತ ಆಸ್ತಿಯಲ್ಲಿ ಮದುವೆಯಾದರೂ ಹೆಣ್ಣು ಮಗಳಿಗೆ ಹುಟ್ಟಿನಿಂದಲೇ ಗಂಡು ಮಗನಷ್ಟೇ ಸಮಾನ ಪಾಲು ಇರುತ್ತದೆ.',
    summaryEn:
      'Under Sec. 6 HSA (as amended in 2005) and Vineeta Sharma (2020), a daughter is a coparcener by birth with the exact same rights and share in ancestral property as a son, regardless of marital status or when the father passed away.',
    keyRuleKn: 'ಗಮನಿಸಿ: ಸ್ವಯಾರ್ಜಿತ ಆಸ್ತಿಯನ್ನು ಮಾಲೀಕರು ಉಯಿಲು (Will) ಮೂಲಕ ಯಾರಿಗಾದರೂ ನೀಡಬಹುದು; ಪಿತ್ರಾರ್ಜಿತ ಆಸ್ತಿಯಲ್ಲಿ ಸಮಾನ ಪಾಲು ಕಡ್ಡಾಯ.',
    keyRuleEn: 'Distinction: Self-acquired property can be willed freely (Sec. 30); ancestral coparcenary property grants birthright equal share.',
    stepsKn: [
      'ಆಸ್ತಿ ಪಿತ್ರಾರ್ಜಿತವೇ ಅಥವಾ ಸ್ವಯಾರ್ಜಿತವೇ ಎಂಬುದನ್ನು RTC, ತಾಯಿ ಪತ್ರ (Mother Deed) ಮತ್ತು ವಂಶವೃಕ್ಷದಿಂದ ಖಚಿತಪಡಿಸಿ.',
      'ನ್ಯಾಯ ದೇವತೆಯ Hindu Succession Simulator ನಲ್ಲಿ ಕುಟುಂಬದ ಪಾಲು ಲೆಕ್ಕಹಾಕಿ ನೋಟಿಸ್/ವಿಭಾಗ ದಾವೆ ಯೋಜಿಸಿ.'
    ],
    stepsEn: [
      'Verify whether the property is ancestral or self-acquired via Mother Deed, RTC, and Family Tree.',
      'Simulate exact shares using Nyaya Devate’s Hindu Succession Simulator before issuing a partition notice.'
    ],
    keywords: [
      'daughter', 'ancestral', 'property', 'share', 'coparcener', 'vineeta sharma', 'hsa', 'partition', 'succession', 'will',
      'ಹೆಣ್ಣು ಮಗಳು', 'ಮಗಳ', 'ಪಿತ್ರಾರ್ಜಿತ', 'ಆಸ್ತಿ', 'ಪಾಲು', 'ವಿಭಾಗ', 'ಉತ್ತರಾಧಿಕಾರ'
    ]
  },
  {
    id: 'tpa-54-sale-gpa',
    domain: 'property-rent',
    citation: 'Transfer of Property Act, 1882 — Sec. 54 & Suraj Lamp (2011) SC',
    titleKn: 'ಸ್ಥಿರಾಸ್ತಿ ಖರೀದಿ: ನೋಂದಾಯಿತ ಕ್ರಯಪತ್ರ vs GPA / ಖಾತಾ',
    titleEn: 'Immovable Property Title: Registered Sale Deed vs GPA / Khata',
    summaryKn:
      '₹100 ಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಮೌಲ್ಯದ ಸ್ಥಿರಾಸ್ತಿಯ ಮಾಲೀಕತ್ವವು ಕೇವಲ ಸಬ್-ರಿಜಿಸ್ಟ್ರಾರ್ ಕಚೇರಿಯಲ್ಲಿ ನೋಂದಾಯಿಸಿದ ಕ್ರಯಪತ್ರದಿಂದ (Registered Sale Deed) ಮಾತ್ರ ವರ್ಗಾವಣೆಯಾಗುತ್ತದೆ. ಕೇವಲ GPA, ನೋಟರಿ ಒಪ್ಪಂದ ಅಥವಾ ಖಾತಾ/RTC ಯಿಂದ ಮಾಲೀಕತ್ವ ಬರುವುದಿಲ್ಲ.',
    summaryEn:
      'Ownership of immovable property worth ₹100+ transfers ONLY via a duly stamped Registered Sale Deed (Sec. 54 TPA). Per Suraj Lamp (2011), GPA/Notarized Agreement/Will transfers do not confer legal title, and Khata/RTC are only revenue records.',
    keyRuleKn: 'ಖರೀದಿಗೆ ಮುನ್ನ 30 ವರ್ಷಗಳ EC, ತಾಯಿ ಪತ್ರ, A-Khata/e-Khata ಮತ್ತು DC Conversion ಪರಿಶೀಲಿಸಿ.',
    keyRuleEn: 'Always verify 30-year EC, Mother Deed chain, A-Khata/e-Khata, and DC Conversion before paying advance.',
    stepsKn: [
      'ಕಾವೇರಿ 2.0 ಪೋರ್ಟಲ್‌ನಲ್ಲಿ Encumbrance Certificate (EC) ಮತ್ತು ಭೂಮಿ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ RTC ಪರಿಶೀಲಿಸಿ.',
      '₹2 ಲಕ್ಷಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಪಾವತಿಯನ್ನು ನಗದು ಬದಲಾಗಿ ಬ್ಯಾಂಕ್ RTGS/DD ಮೂಲಕವೇ ಮಾಡಿ (IT Act Sec. 269ST).'
    ],
    stepsEn: [
      'Verify Encumbrance Certificate (EC) on Kaveri 2.0 and RTC/Mutation on Bhoomi portal.',
      'Make all payments above ₹2 lakh strictly through banking channels to avoid Sec. 269ST penalty.'
    ],
    keywords: [
      'sale deed', 'gpa', 'khata', 'rtc', 'ec', 'suraj lamp', 'tpa 54', 'registration', 'notary',
      'ಕ್ರಯಪತ್ರ', 'ಖಾತಾ', 'ಆರ್‌ಟಿಸಿ', 'ಜಿಪಿಎ', 'ನೋಂದಣಿ', 'ಭೂಮಿ'
    ]
  },
  {
    id: 'ka-rent-49',
    domain: 'property-rent',
    citation: 'Karnataka Rent Act, 1999 — Sec. 49 & Transfer of Property Act — Sec. 106',
    titleKn: 'ಬಾಡಿಗೆ ಮನೆ ಹಕ್ಕುಗಳು: ನೀರು/ವಿದ್ಯುತ್ ಕಡಿತ & ಠೇವಣಿ ಮರುಪಾವತಿ',
    titleEn: 'Tenant Rights in Karnataka: Utility Cutoff, Notice & Security Deposit',
    summaryKn:
      'ಬಾಡಿಗೆ ವಿವಾದವಿದ್ದರೂ ಮನೆ ಮಾಲೀಕರು ನೀರು, ವಿದ್ಯುತ್ ಅಥವಾ ಲಿಫ್ಟ್ ಸೇವೆಯನ್ನು ಕಡಿತಗೊಳಿಸುವಂತಿಲ್ಲ ಮತ್ತು ಬಲವಂತವಾಗಿ ಮನೆ ಖಾಲಿ ಮಾಡಿಸುವಂತಿಲ್ಲ. 12 ತಿಂಗಳಿಗಿಂತ ಹೆಚ್ಚಿನ ಬಾಡಿಗೆ ಕರಾರಿಗೆ ನೋಂದಣಿ ಕಡ್ಡಾಯ.',
    summaryEn:
      'Landlords cannot disconnect essential services (water/electricity) or forcibly evict tenants without due process of law (Sec. 49 KA Rent Act). Security deposit deductions must be backed by actual bills.',
    keyRuleKn: 'ಮನೆ ಸೇರುವಾಗ ಮತ್ತು ಖಾಲಿ ಮಾಡುವಾಗ ಫೋಟೋ/ವೀಡಿಯೊ ತೆಗೆದು, ಠೇವಣಿ ಲೆಕ್ಕವನ್ನು ಲಿಖಿತವಾಗಿ ಪಡೆಯಿರಿ.',
    keyRuleEn: 'Document handover condition with dated photos/videos and demand itemized bills for any deposit deduction.',
    stepsKn: [
      'ನೀರು/ವಿದ್ಯುತ್ ಕಡಿತಗೊಳಿಸಿದರೆ ಲಿಖಿತ ದೂರು ಮತ್ತು ವೀಡಿಯೊ ಸಾಕ್ಷ್ಯದೊಂದಿಗೆ ಪೊಲೀಸ್/ರೆಂಟ್ ಕಂಟ್ರೋಲರ್ ಸಂಪರ್ಕಿಸಿ.',
      'ಠೇವಣಿ ಮರಳಿಸದಿದ್ದರೆ ಲೀಗಲ್ ನೋಟಿಸ್ ಕಳುಹಿಸಿ ಸಿವಿಲ್ ಹಣ ವಸೂಲಾತಿ ದಾವೆ ಹೂಡಬಹುದು.'
    ],
    stepsEn: [
      'If utilities are cut off, record video proof and approach the police / Rent Controller immediately.',
      'For withheld deposit, send a written legal notice before filing a summary recovery claim.'
    ],
    keywords: [
      'rent', 'tenant', 'landlord', 'deposit', 'eviction', 'water', 'electricity', 'lease', 'bengaluru',
      'ಬಾಡಿಗೆ', 'ಠೇವಣಿ', 'ಮಾಲೀಕ', 'ನೀರು', 'ವಿದ್ಯುತ್', 'ಖಾಲಿ'
    ]
  },
  {
    id: 'rera-18-delay',
    domain: 'property-rent',
    citation: 'RERA Act, 2016 — Sections 18 & 31',
    titleKn: 'ಬಿಲ್ಡರ್ ಫ್ಲ್ಯಾಟ್ ವಿಳಂಬ: RERA ಬಡ್ಡಿ & ಪೂರ್ಣ ಮರುಪಾವತಿ ಹಕ್ಕು',
    titleEn: 'RERA Builder Delay: Monthly Interest or Full Refund Right',
    summaryKn:
      'ಒಪ್ಪಂದದ ದಿನಾಂಕದೊಳಗೆ ಬಿಲ್ಡರ್ ಫ್ಲ್ಯಾಟ್/ಸೈಟ್ ಹಸ್ತಾಂತರಿಸದಿದ್ದರೆ, ಖರೀದಿದಾರರು RERA ಸೆಕ್ಷನ್ 18 ರ ಅಡಿಯಲ್ಲಿ ಪೂರ್ಣ ಹಣ + ಬಡ್ಡಿ ಮರುಪಾವತಿ ಪಡೆಯಬಹುದು ಅಥವಾ ಮನೆ ಸಿಗುವವರೆಗೆ ಪ್ರತಿ ತಿಂಗಳು ವಿಳಂಬ ಬಡ್ಡಿ (SBI MCLR + 2%) ಪಡೆಯಬಹುದು.',
    summaryEn:
      'If a promoter fails to hand over possession by the agreed date, Sec. 18 RERA entitles homebuyers to either withdraw with full refund + interest, or stay in the project and receive monthly delay interest (SBI MCLR + 2%).',
    keyRuleKn: 'RERA ನೋಂದಣಿ ಮಾಡಿಸದೆ ತಪ್ಪಿಸಿಕೊಂಡ ಬಿಲ್ಡರ್ ವಿರುದ್ಧವೂ RERA ದೂರು ಸಲ್ಲಿಸಬಹುದು (Newtech Promoters SC).',
    keyRuleEn: 'Complaints are maintainable even against ongoing projects that failed to register under RERA.',
    stepsKn: [
      'Sale Agreement, ಪಾವತಿ ರಸೀದಿಗಳು ಮತ್ತು ವಿಳಂಬ ಅವಧಿಯ ಲೆಕ್ಕವನ್ನು RERA Calculator ನಲ್ಲಿ ಸಿದ್ಧಪಡಿಸಿ.',
      'ಕರ್ನಾಟಕ RERA ಪೋರ್ಟಲ್‌ನಲ್ಲಿ (rera.karnataka.gov.in) ಫಾರ್ಮ್-N ದೂರು ಸಲ್ಲಿಸಿ.'
    ],
    stepsEn: [
      'Calculate delay interest using Nyaya Devate’s RERA Calculator with your payment ledger.',
      'File Form-N complaint online on Karnataka RERA portal (rera.karnataka.gov.in).'
    ],
    keywords: [
      'rera', 'builder', 'delay', 'flat', 'possession', 'interest', 'mclr', 'refund', 'apartment',
      'ರೇರಾ', 'ಬಿಲ್ಡರ್', 'ವಿಳಂಬ', 'ಫ್ಲ್ಯಾಟ್', 'ಬಡ್ಡಿ'
    ]
  },
  {
    id: 'cpa-2019-consumer',
    domain: 'consumer-cyber-rti',
    citation: 'Consumer Protection Act, 2019 — Sec. 34 & Rules 2020 (Rule 7)',
    titleKn: 'ಗ್ರಾಹಕ ನ್ಯಾಯಾಲಯ: ₹5 ಲಕ್ಷದವರೆಗೆ ₹0 ಶುಲ್ಕ & E-Daakhil',
    titleEn: 'Consumer Court: ₹0 Fee up to ₹5 Lakh & Home-City Filing',
    summaryKn:
      'ದೋಷಪೂರಿತ ವಸ್ತು, ಸೇವಾ ಲೋಪ, ವಿಮಾ ತಿರಸ್ಕಾರ ಅಥವಾ MRP ಗಿಂತ ಹೆಚ್ಚಿನ ಬಿಲ್ ವಿರುದ್ಧ ಗ್ರಾಹಕರು ತಾವು ವಾಸಿಸುವ ಜಿಲ್ಲೆಯ ಗ್ರಾಹಕ ಆಯೋಗದಲ್ಲೇ ದೂರು ಸಲ್ಲಿಸಬಹುದು. ₹5 ಲಕ್ಷದವರೆಗಿನ ದಾವೆಗೆ ಶುಲ್ಕ ₹0.',
    summaryEn:
      'For defective goods, deficient services, or unfair trade practices, consumers can file complaints from their own city of residence (Sec. 34(2)(d) CPA 2019). Claims up to ₹5 lakh have zero filing fee.',
    keyRuleKn: 'ಕಾಲಮಿತಿ: ಸಮಸ್ಯೆ ಉಂಟಾದ ದಿನದಿಂದ 2 ವರ್ಷಗಳು | “Goods once sold not taken back” ಷರತ್ತು ಅಮಾನ್ಯ.',
    keyRuleEn: 'Limitation: 2 years from cause of action | Blanket “no return for defective goods” bill clauses are illegal.',
    stepsKn: [
      'ಬಿಲ್/ಇನ್‌ವಾಯ್ಸ್, ಗ್ಯಾರಂಟಿ ಕಾರ್ಡ್ ಮತ್ತು ಕಂಪನಿಗೆ ಕಳುಹಿಸಿದ ಇಮೇಲ್/ದೂರಿನ ಪ್ರತಿ ಸಂಗ್ರಹಿಸಿ.',
      'ಮೊದಲು 1915 (National Consumer Helpline) ನಲ್ಲಿ ದೂರು ದಾಖಲಿಸಿ, ಪರಿಹಾರವಾಗದಿದ್ದರೆ E-Daakhil ನಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.'
    ],
    stepsEn: [
      'Compile invoice, warranty card, defect photos, and written escalation emails to the seller.',
      'Log grievance on 1915 (NCH) first; if unresolved, file online via E-Daakhil / e-Jagriti.'
    ],
    keywords: [
      'consumer', 'cpa', 'edaakhil', 'defect', 'mrp', 'service charge', 'refund', 'warranty', '1915',
      'ಗ್ರಾಹಕ', 'ದೋಷಪೂರಿತ', 'ಬಿಲ್', 'ಎಂಆರ್‌ಪಿ', 'ಮರುಪಾವತಿ'
    ]
  },
  {
    id: 'cyber-1930-rbi',
    domain: 'consumer-cyber-rti',
    citation: 'IT Act, 2000 & RBI Zero-Liability Circular (DBR.No.Leg.BC.78, 2017)',
    titleKn: 'ಸೈಬರ್/UPI ವಂಚನೆ: 1930 ಗೋಲ್ಡನ್ ಅವರ್ & RBI ಶೂನ್ಯ ಹೊಣೆಗಾರಿಕೆ',
    titleEn: 'Cyber / UPI Fraud: 1930 Golden Hour & RBI Zero Liability',
    summaryKn:
      'ಅನಧಿಕೃತ UPI/ಬ್ಯಾಂಕ್ ವಂಚನೆ ನಡೆದ 1–2 ಗಂಟೆಯೊಳಗೆ 1930 ಅಥವಾ cybercrime.gov.in ನಲ್ಲಿ ವರದಿ ಮಾಡಿದರೆ ವಂಚಕರ ಖಾತೆಯಲ್ಲಿರುವ ಹಣ ಫ್ರೀಜ್ ಆಗುತ್ತದೆ. ಗ್ರಾಹಕರ ತಪ್ಪಿಲ್ಲದ ವಂಚನೆಯನ್ನು 3 ಕೆಲಸದ ದಿನದೊಳಗೆ ಬ್ಯಾಂಕ್‌ಗೆ ತಿಳಿಸಿದರೆ ಶೂನ್ಯ ಹೊಣೆಗಾರಿಕೆ.',
    summaryEn:
      'Report cyber/UPI fraud immediately on 1930 or cybercrime.gov.in to trigger inter-bank lien freeze. Under RBI’s 2017 circular, reporting unauthorized third-party fraud within 3 working days grants Zero Customer Liability.',
    keyRuleKn: 'ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ ಎಂಬುದು 100% ವಂಚನೆ — ಯಾವ ಪೊಲೀಸ್/ಕೋರ್ಟ್ ವೀಡಿಯೊ ಕರೆಯಲ್ಲಿ ಹಣ ಕೇಳುವುದಿಲ್ಲ.',
    keyRuleEn: '“Digital Arrest” does not exist in Indian law — disconnect immediately and never transfer money to any “safe account”.',
    stepsKn: [
      'ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ 12-ಅಂಕಿಯ UPI UTR ಸಂಖ್ಯೆ ನೀಡಿ Acknowledgement Number ಪಡೆಯಿರಿ.',
      'ಅದೇ ದಿನ ಬ್ಯಾಂಕ್‌ಗೆ ಲಿಖಿತ/ಇಮೇಲ್ ದೂರು ನೀಡಿ ಕಾರ್ಡ್/ಖಾತೆ ಬ್ಲಾಕ್ ಮಾಡಿಸಿ.'
    ],
    stepsEn: [
      'Call 1930 immediately with the 12-digit UTR/RRN transaction ID and note the acknowledgement number.',
      'Notify your bank in writing/email the same day to lock RBI Zero Liability protection.'
    ],
    keywords: [
      'cyber', '1930', 'upi', 'otp', 'bank fraud', 'rbi', 'digital arrest', 'freeze', 'utr',
      'ಸೈಬರ್', 'ಯುಪಿಐ', 'ಬ್ಯಾಂಕ್ ವಂಚನೆ', 'ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್'
    ]
  },
  {
    id: 'rti-2005-appeal',
    domain: 'consumer-cyber-rti',
    citation: 'Right to Information Act, 2005 — Sections 6(2), 7(1) & 19(1)',
    titleKn: 'ಮಾಹಿತಿ ಹಕ್ಕು (RTI): ಕಾರಣ ಬೇಕಿಲ್ಲ, 30 ದಿನದ ಗಡುವು & ಮೇಲ್ಮನವಿ',
    titleEn: 'RTI Act, 2005: No Reason Needed, 30-Day Reply & First Appeal',
    summaryKn:
      'ಸರ್ಕಾರಿ ಇಲಾಖೆಯಿಂದ ಮಾಹಿತಿ ಪಡೆಯಲು RTI ಸೆಕ್ಷನ್ 6(2) ಅಡಿ ಯಾವುದೇ ಕಾರಣ ತಿಳಿಸಬೇಕಾಗಿಲ್ಲ (ಶುಲ್ಕ ₹10; BPL ಗೆ ಉಚಿತ). PIO 30 ದಿನಗಳಲ್ಲಿ (ಜೀವ/ಸ್ವಾತಂತ್ರ್ಯ ವಿಷಯಕ್ಕೆ 48 ಗಂಟೆ) ಉತ್ತರಿಸದಿದ್ದರೆ ಸೆಕ್ಷನ್ 19(1) ಅಡಿ First Appeal ಸಲ್ಲಿಸಬಹುದು.',
    summaryEn:
      'Under Sec. 6(2) RTI Act, no reason is required to request public records (fee ₹10; free for BPL). PIO must reply within 30 days (48 hours for life/liberty); non-response allows a First Appeal u/s 19(1).',
    keyRuleKn: '30 ದಿನಗಳಲ್ಲಿ ಉತ್ತರ ಬರದಿದ್ದರೆ ಹೊಸ ಅರ್ಜಿ ಹಾಕಬೇಡಿ — ನೇರವಾಗಿ First Appellate Authority ಗೆ ಮೇಲ್ಮನವಿ ಸಲ್ಲಿಸಿ.',
    keyRuleEn: 'Never file a duplicate RTI on silence; file a First Appeal u/s 19(1) within 30 days of deadline expiry.',
    stepsKn: [
      'ನಿರ್ದಿಷ್ಟ ದಾಖಲೆ/ಕಡತ ಸಂಖ್ಯೆ ಕೇಳಿ ₹10 IPO/ಆನ್‌ಲೈನ್ ಪಾವತಿಯೊಂದಿಗೆ PIO ಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
      '30 ದಿನಗಳಲ್ಲಿ ಉತ್ತರ ಬರದಿದ್ದರೆ ಅಥವಾ ಅಪೂರ್ಣ ಉತ್ತರ ಬಂದರೆ Sec. 19(1) First Appeal ಸಲ್ಲಿಸಿ.'
    ],
    stepsEn: [
      'Draft specific factual queries (avoid “why” questions) and submit to the PIO with ₹10 fee.',
      'If unanswered or evasive after 30 days, file a First Appeal u/s 19(1) with original receipt attached.'
    ],
    keywords: [
      'rti', 'pio', 'first appeal', 'information', 'government', '30 days', 'bpl',
      'ಆರ್‌ಟಿಐ', 'ಮಾಹಿತಿ ಹಕ್ಕು', 'ಮೇಲ್ಮನವಿ', 'ಸರ್ಕಾರಿ'
    ]
  },
  {
    id: 'mwpsc-2007-senior',
    domain: 'family-succession',
    citation: 'Maintenance & Welfare of Parents and Senior Citizens Act, 2007 — Sec. 4, 5 & 23',
    titleKn: 'ಹಿರಿಯ ನಾಗರಿಕರ ಪಾಲನೆ & ಉಡುಗೊರೆ ಪತ್ರ ರದ್ದತಿ ಹಕ್ಕು',
    titleEn: 'Senior Citizens Maintenance & Revocation of Conditional Gift Deed',
    summaryKn:
      '60+ ವಯಸ್ಸಿನ ತಂದೆ-ತಾಯಿಗಳನ್ನು ಮಕ್ಕಳು ನೋಡಿಕೊಳ್ಳದಿದ್ದರೆ ಉಪವಿಭಾಗಾಧಿಕಾರಿ (AC) ಟ್ರಿಬ್ಯುನಲ್‌ನಲ್ಲಿ ಜೀವನಾಂಶ ಪಡೆಯಬಹುದು. ಪೋಷಣೆಯ ಷರತ್ತಿನ ಮೇಲೆ ಬರೆದುಕೊಟ್ಟ ಗಿಫ್ಟ್ ಡೀಡ್ ಉಲ್ಲಂಘನೆಯಾದರೆ ಸೆಕ್ಷನ್ 23 ರ ಅಡಿ ಅದನ್ನು ರದ್ದುಪಡಿಸುವ ಅಧಿಕಾರ ಟ್ರಿಬ್ಯುನಲ್‌ಗಿದೆ.',
    summaryEn:
      'Senior citizens neglected by children/heirs can seek speedy maintenance before the Assistant Commissioner (AC) Tribunal u/s 5. Under Sec. 23, conditional property transfers/gifts made in expectation of care can be declared void if care is denied.',
    keyRuleKn: 'ವಿಚಾರಣಾ ಅವಧಿ: 90 ದಿನಗಳ ಒಳಗೆ ಇತ್ಯರ್ಥ | ವಕೀಲರಿಲ್ಲದೆಯೂ ಹಿರಿಯ ನಾಗರಿಕರು ನೇರ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು.',
    keyRuleEn: 'Statutory disposal target: 90 days | Low-cost tribunal procedure accessible directly to senior citizens.',
    stepsKn: [
      'ವಯಸ್ಸಿನ ದಾಖಲೆ, ಮಕ್ಕಳ ವಿಳಾಸ ಮತ್ತು (ಇದ್ದರೆ) ಗಿಫ್ಟ್ ಡೀಡ್ ಪ್ರತಿಯೊಂದಿಗೆ ಸ್ಥಳೀಯ AC ಕಚೇರಿ ಟ್ರಿಬ್ಯುನಲ್‌ಗೆ ಅರ್ಜಿ ನೀಡಿ.',
      'ತುರ್ತು ನೆರವಿಗೆ ಹಿರಿಯ ನಾಗರಿಕರ ಸಹಾಯವಾಣಿ 14567 (Elder Line) ಸಂಪರ್ಕಿಸಿ.'
    ],
    stepsEn: [
      'File an application before the local Sub-Divisional Magistrate / AC Tribunal with age proof and gift deed copy.',
      'Call Elder Line 14567 for free assistance and tribunal filing guidance.'
    ],
    keywords: [
      'senior citizen', 'parents', 'elder', 'gift deed', '23', 'tribunal', '14567', 'mwpsc',
      'ಹಿರಿಯ ನಾಗರಿಕ', 'ತಂದೆ', 'ತಾಯಿ', 'ವೃದ್ಧ', 'ದಾನಪತ್ರ', 'ಗಿಫ್ಟ್'
    ]
  }
];

function tokenize(input: string): string[] {
  return input
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s./-]/gu, ' ')
    .split(/\s+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2);
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function matchesTerm(haystack: string, term: string): boolean {
  const termLow = term.toLowerCase();
  if (/^[a-z0-9\s./-]+$/i.test(termLow)) {
    return new RegExp(`\\b${escapeRegex(termLow)}\\b`, 'i').test(haystack);
  }
  return haystack.includes(termLow);
}

export function queryCitationLockedExplainer(rawQuery: string): CitationRagResult {
  const clean = (rawQuery || '').trim();
  if (!clean) {
    return {
      status: 'empty',
      confidence: 0,
      citationLocked: true,
      primary: null,
      related: [],
      citations: [],
      disclaimerKn: BCI_DISCLAIMER_KN,
      disclaimerEn: BCI_DISCLAIMER_EN
    };
  }

  const lower = clean.toLowerCase();
  const tokens = tokenize(clean);

  const scored = VERIFIED_STATUTE_CORPUS.map((entry) => {
    let score = 0;

    for (const kw of entry.keywords) {
      if (matchesTerm(lower, kw)) {
        score += /^\d+[a-z]?$/i.test(kw) ? 28 : kw.length >= 4 ? 18 : 12;
      }
    }

    const citeHaystack = `${entry.citation} ${entry.oldLawRef ?? ''} ${entry.titleEn} ${entry.titleKn}`.toLowerCase();
    for (const tok of tokens) {
      if (tok.length >= 3 && matchesTerm(citeHaystack, tok)) {
        score += /^\d+[a-z]?$/i.test(tok) ? 16 : 6;
      }
    }

    return { entry, score };
  })
    .filter((item) => item.score >= 12)
    .sort((a, b) => b.score - a.score);

  if (scored.length === 0) {
    return {
      status: 'out-of-corpus',
      confidence: 0,
      citationLocked: true,
      primary: null,
      related: VERIFIED_STATUTE_CORPUS.slice(0, 3),
      citations: [],
      disclaimerKn: BCI_DISCLAIMER_KN,
      disclaimerEn: BCI_DISCLAIMER_EN
    };
  }

  const primary = scored[0].entry;
  const related = scored.slice(1, 4).map((s) => s.entry);
  const confidence = Math.min(99, Math.max(60, Math.round(52 + scored[0].score * 0.9)));
  const citations = [primary.citation, ...related.map((r) => r.citation)];

  return {
    status: 'answered',
    confidence,
    citationLocked: true,
    primary,
    related,
    citations,
    disclaimerKn: BCI_DISCLAIMER_KN,
    disclaimerEn: BCI_DISCLAIMER_EN
  };
}