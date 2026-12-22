export interface KjsMcqItem {
  id: string;
  subjectKn: string;
  subjectEn: string;
  questionKn: string;
  questionEn: string;
  optionsKn: [string, string, string, string];
  optionsEn: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanationKn: string;
  explanationEn: string;
  citation: string;
}

export interface KjsTranslationDrill {
  id: string;
  englishTerm: string;
  kannadaOfficial: string;
  contextKn: string;
  contextEn: string;
}

export type MythCategory =
  | 'police'
  | 'property'
  | 'family'
  | 'money-rent'
  | 'consumer-cyber'
  | 'rights-traffic';

export interface LegalMythItem {
  id: string;
  category: MythCategory;
  statementKn: string;
  statementEn: string;
  isFact: boolean;
  truthKn: string;
  truthEn: string;
  citation: string;
}

export const KJS_PRELIMS_MCQS: KjsMcqItem[] = [
  {
    id: 'kjs-1',
    subjectKn: 'ಸಿವಿಲ್ ಪ್ರಕ್ರಿಯಾ ಸಂಹಿತೆ (CPC)',
    subjectEn: 'Civil Procedure Code (CPC)',
    questionKn: 'CPC ಸೆಕ್ಷನ್ 11 ರ ಅಡಿಯಲ್ಲಿ "Res Judicata" ನಿಯಮವು ಯಾವುದನ್ನು ತಡೆಯುತ್ತದೆ?',
    questionEn: 'Under Section 11 of CPC, the doctrine of Res Judicata bars which of the following?',
    optionsKn: [
      'ಅದೇ ವಿಷಯದ ಮೇಲೆ ಹೊಸದಾಗಿ ದಾವೆ ಹೂಡುವುದನ್ನು',
      'ಮೇಲ್ಮನವಿ (Appeal) ಸಲ್ಲಿಸುವುದನ್ನು',
      'ತಡೆಯಾಜ್ಞೆ (Injunction) ಕೋರುವುದನ್ನು',
      'ಸಾಕ್ಷಿಗಳನ್ನು ಕರೆಸುವುದನ್ನು'
    ],
    optionsEn: [
      'Re-litigating a matter already finally decided between the same parties',
      'Filing a first appeal against a decree',
      'Seeking temporary injunction under Order 39',
      'Summoning witnesses under Order 16'
    ],
    correctIndex: 0,
    explanationKn: 'ಸಮರ್ಥ ನ್ಯಾಯಾಲಯದಿಂದ ಅಂತಿಮವಾಗಿ ತೀರ್ಮಾನವಾದ ಅದೇ ವಿಷಯವನ್ನು ಅದೇ ಪಕ್ಷಗಾರರ ನಡುವೆ ಮತ್ತೆ ವಿಚಾರಣೆಗೆ ತೆಗೆದುಕೊಳ್ಳುವುದನ್ನು ಸೆಕ್ಷನ್ 11 ತಡೆಯುತ್ತದೆ.',
    explanationEn: 'Section 11 CPC prevents courts from trying any suit or issue already directly and substantially decided between the same parties.',
    citation: 'CPC, 1908 — Section 11'
  },
  {
    id: 'kjs-2',
    subjectKn: 'BNSS / ಕ್ರಿಮಿನಲ್ ಪ್ರಕ್ರಿಯೆ',
    subjectEn: 'BNSS / Criminal Procedure',
    questionKn: 'BNSS, 2023 ರ ಅಡಿಯಲ್ಲಿ Zero FIR ದಾಖಲಿಸಲು ಯಾವ ಸೆಕ್ಷನ್ ಅವಕಾಶ ನೀಡುತ್ತದೆ?',
    questionEn: 'Which provision of BNSS, 2023 explicitly codifies Zero FIR registration irrespective of jurisdiction?',
    optionsKn: ['ಸೆಕ್ಷನ್ 173(1)', 'ಸೆಕ್ಷನ್ 180', 'ಸೆಕ್ಷನ್ 35', 'ಸೆಕ್ಷನ್ 482'],
    optionsEn: ['Section 173(1)', 'Section 180', 'Section 35', 'Section 482'],
    correctIndex: 0,
    explanationKn: 'BNSS ಸೆಕ್ಷನ್ 173(1) ಅಡಿಯಲ್ಲಿ ಅಪರಾಧ ಎಲ್ಲಿಯೇ ನಡೆದಿರಲಿ, ಯಾವುದೇ ಪೊಲೀಸ್ ಠಾಣೆಯಲ್ಲಿ FIR (Zero FIR) ದಾಖಲಿಸಬಹುದು.',
    explanationEn: 'Section 173(1) BNSS mandates recording information of a cognizable offence irrespective of territorial jurisdiction.',
    citation: 'BNSS, 2023 — Section 173(1)'
  },
  {
    id: 'kjs-3',
    subjectKn: 'ಭಾರತೀಯ ಸಾಕ್ಷ್ಯ ಅಧಿನಿಯಮ (BSA)',
    subjectEn: 'Bharatiya Sakshya Adhiniyam (BSA)',
    questionKn: 'ಎಲೆಕ್ಟ್ರಾನಿಕ್ ದಾಖಲೆಗಳ (WhatsApp, CCTV, Email) ಸ್ವೀಕಾರಾರ್ಹತೆಗೆ BSA, 2023 ರ ಯಾವ ಸೆಕ್ಷನ್ ಅನ್ವಯಿಸುತ್ತದೆ?',
    questionEn: 'Admissibility of electronic records (WhatsApp, CCTV, Emails) is governed by which section of BSA, 2023?',
    optionsKn: ['ಸೆಕ್ಷನ್ 63', 'ಸೆಕ್ಷನ್ 23', 'ಸೆಕ್ಷನ್ 105', 'ಸೆಕ್ಷನ್ 118'],
    optionsEn: ['Section 63', 'Section 23', 'Section 105', 'Section 118'],
    correctIndex: 0,
    explanationKn: 'ಹಳೆಯ Evidence Act ಸೆಕ್ಷನ್ 65B ಗೆ ಸಮಾನವಾಗಿ BSA, 2023 ರಲ್ಲಿ ಸೆಕ್ಷನ್ 63 ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಸಾಕ್ಷ್ಯ ಪ್ರಮಾಣಪತ್ರವನ್ನು ನಿಯಂತ್ರಿಸುತ್ತದೆ.',
    explanationEn: 'Section 63 BSA replaces Section 65B of the Indian Evidence Act for certifying electronic records.',
    citation: 'BSA, 2023 — Section 63'
  },
  {
    id: 'kjs-4',
    subjectKn: 'NI Act (ಚೆಕ್ ಬೌನ್ಸ್)',
    subjectEn: 'Negotiable Instruments Act',
    questionKn: 'ಸೆಕ್ಷನ್ 138 NI Act ಅಡಿಯಲ್ಲಿ ಬ್ಯಾಂಕ್ ಮೆಮೊ ಬಂದ ಎಷ್ಟು ದಿನಗಳ ಒಳಗೆ ಲೀಗಲ್ ನೋಟಿಸ್ ಕಳುಹಿಸಬೇಕು?',
    questionEn: 'Within how many days of receiving the bank return memo must a demand notice be sent under Sec. 138 NI Act?',
    optionsKn: ['15 ದಿನಗಳು', '30 ದಿನಗಳು', '45 ದಿನಗಳು', '60 ದಿನಗಳು'],
    optionsEn: ['15 days', '30 days', '45 days', '60 days'],
    correctIndex: 1,
    explanationKn: 'ಬ್ಯಾಂಕ್ ಮೆಮೊ ತಲುಪಿದ 30 ದಿನಗಳ ಒಳಗೆ ನೋಟಿಸ್ ಕಳುಹಿಸಬೇಕು; ನೋಟಿಸ್ ತಲುಪಿದ ನಂತರ ಪಾವತಿಗೆ 15 ದಿನಗಳ ಕಾಲಾವಕಾಶ ಇರುತ್ತದೆ.',
    explanationEn: 'Demand notice must be issued within 30 days of bank memo receipt; drawer gets 15 days from receipt to pay.',
    citation: 'NI Act, 1881 — Section 138(b)'
  },
  {
    id: 'kjs-5',
    subjectKn: 'ಭಾರತೀಯ ಒಪ್ಪಂದ ಕಾಯ್ದೆ',
    subjectEn: 'Indian Contract Act, 1872',
    questionKn: 'ಅಪ್ರಾಪ್ತ ವಯಸ್ಕರ (Minor) ಜೊತೆ ಮಾಡಿಕೊಂಡ ಒಪ್ಪಂದದ ಕಾನೂನು ಸ್ಥಿತಿ ಏನು?',
    questionEn: 'What is the legal status of an agreement entered into by a minor under the Indian Contract Act?',
    optionsKn: [
      'ಆರಂಭದಿಂದಲೇ ಶೂನ್ಯ (Void ab initio)',
      'ರದ್ದುಪಡಿಸಬಹುದಾದದ್ದು (Voidable)',
      'ಪೋಷಕರ ಸಹಿಯಿಂದ ಮಾನ್ಯ',
      'ಕೋರ್ಟ್ ಅನುಮತಿಯಿಂದ ಮಾನ್ಯ'
    ],
    optionsEn: [
      'Void ab initio',
      'Voidable at the option of the minor',
      'Valid if signed by guardian',
      'Valid with court approval'
    ],
    correctIndex: 0,
    explanationKn: 'Mohori Bibee v. Dharmodas Ghose ತೀರ್ಪಿನಂತೆ ಅಪ್ರಾಪ್ತ ವಯಸ್ಕರ ಒಪ್ಪಂದವು ಸೆಕ್ಷನ್ 11 ರ ಅಡಿ ಆರಂಭದಿಂದಲೇ ಶೂನ್ಯ (Void ab initio).',
    explanationEn: 'As settled in Mohori Bibee v. Dharmodas Ghose, a minor’s agreement is void ab initio under Section 11.',
    citation: 'Indian Contract Act, 1872 — Section 11'
  },
  {
    id: 'kjs-6',
    subjectKn: 'ಆಸ್ತಿ ವರ್ಗಾವಣೆ ಕಾಯ್ದೆ (TPA)',
    subjectEn: 'Transfer of Property Act, 1882',
    questionKn: '₹100 ಕ್ಕಿಂತ ಹೆಚ್ಚು ಮೌಲ್ಯದ ಸ್ಥಿರಾಸ್ತಿಯ ಮಾರಾಟ (Sale) ಯಾವುದರ ಮೂಲಕ ಮಾತ್ರ ಮಾನ್ಯವಾಗುತ್ತದೆ?',
    questionEn: 'Sale of immovable property valued at ₹100 or more can be made only by:',
    optionsKn: [
      'ನೋಂದಾಯಿತ ದಸ್ತಾವೇಜು (Registered Instrument)',
      'ಮೌಖಿಕ ಒಪ್ಪಂದ ಮತ್ತು ಸ್ವಾಧೀನ',
      'ನೋಟರಿ ದೃಢೀಕರಣ',
      '₹100 ಸ್ಟ್ಯಾಂಪ್ ಪೇಪರ್'
    ],
    optionsEn: [
      'Registered instrument',
      'Oral agreement with delivery of possession',
      'Notarized agreement',
      'Unregistered ₹100 stamp paper'
    ],
    correctIndex: 0,
    explanationKn: 'TPA ಸೆಕ್ಷನ್ 54 ರಂತೆ ₹100 ಅಥವಾ ಅದಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಮೌಲ್ಯದ ಸ್ಥಿರಾಸ್ತಿ ಮಾರಾಟಕ್ಕೆ ನೋಂದಾಯಿತ ಕ್ರಯಪತ್ರ ಕಡ್ಡಾಯ.',
    explanationEn: 'Under Section 54 TPA, transfer of tangible immovable property of value ₹100 and upwards requires a registered instrument.',
    citation: 'Transfer of Property Act, 1882 — Section 54'
  },
  {
    id: 'kjs-7',
    subjectKn: 'ಭಾರತದ ಸಂವಿಧಾನ',
    subjectEn: 'Constitution of India',
    questionKn: 'ಅಕ್ರಮ ಬಂಧನದಿಂದ ವ್ಯಕ್ತಿಯನ್ನು ಬಿಡುಗಡೆ ಮಾಡಲು ಯಾವ ರಿಟ್ (Writ) ಅರ್ಜಿ ಸಲ್ಲಿಸಲಾಗುತ್ತದೆ?',
    questionEn: 'Which writ is issued to secure the release of a person unlawfully detained?',
    optionsKn: ['ಹೇಬಿಯಸ್ ಕಾರ್ಪಸ್ (Habeas Corpus)', 'ಮ್ಯಾಂಡಮಸ್ (Mandamus)', 'ಸರ್ಷಿಯೊರರಿ (Certiorari)', 'ಕೋ ವಾರಂಟೊ (Quo Warranto)'],
    optionsEn: ['Habeas Corpus', 'Mandamus', 'Certiorari', 'Quo Warranto'],
    correctIndex: 0,
    explanationKn: 'ಅಕ್ರಮ ಬಂಧನದಲ್ಲಿದ್ದ ವ್ಯಕ್ತಿಯನ್ನು ನ್ಯಾಯಾಲಯದ ಮುಂದೆ ಹಾಜರುಪಡಿಸಲು ಆರ್ಟಿಕಲ್ 32/226 ಅಡಿ ಹೇಬಿಯಸ್ ಕಾರ್ಪಸ್ ರಿಟ್ ಹೊರಡಿಸಲಾಗುತ್ತದೆ.',
    explanationEn: 'Habeas Corpus (“produce the body”) protects personal liberty against unlawful detention under Art. 32 & 226.',
    citation: 'Constitution of India — Articles 32 & 226'
  },
  {
    id: 'kjs-8',
    subjectKn: 'ನಿರ್ದಿಷ್ಟ ಪರಿಹಾರ ಕಾಯ್ದೆ (SRA)',
    subjectEn: 'Specific Relief Act, 1963',
    questionKn: 'ಸೆಕ್ಷನ್ 6 SRA ಅಡಿಯಲ್ಲಿ ಅಕ್ರಮವಾಗಿ ಹೊರಹಾಕಲ್ಪಟ್ಟ ವ್ಯಕ್ತಿ ಸ್ವಾಧೀನ ಮರಳಿ ಪಡೆಯಲು ಎಷ್ಟು ಅವಧಿಯಲ್ಲಿ ದಾವೆ ಹೂಡಬೇಕು?',
    questionEn: 'What is the limitation period to file a suit for recovery of possession under Section 6 of the Specific Relief Act?',
    optionsKn: ['6 ತಿಂಗಳು', '1 ವರ್ಷ', '3 ವರ್ಷ', '12 ವರ್ಷ'],
    optionsEn: ['6 months', '1 year', '3 years', '12 years'],
    correctIndex: 0,
    explanationKn: 'ಸ್ವಾಧೀನ ಕಳೆದುಕೊಂಡ 6 ತಿಂಗಳ ಒಳಗೆ ಸೆಕ್ಷನ್ 6 ಅಡಿಯಲ್ಲಿ ದಾವೆ ಹೂಡಬಹುದು; ಈ ತೀರ್ಪಿನ ವಿರುದ್ಧ ಮೇಲ್ಮನವಿ (Appeal) ಇರುವುದಿಲ್ಲ.',
    explanationEn: 'A Section 6 SRA suit must be filed within 6 months of dispossession, and no appeal lies from such decree.',
    citation: 'Specific Relief Act, 1963 — Section 6(2)(a)'
  }
];

export const KJS_TRANSLATION_DRILLS: KjsTranslationDrill[] = [
  {
    id: 'tr-1',
    englishTerm: 'Plaintiff / Defendant',
    kannadaOfficial: 'ವಾದಿ / ಪ್ರತಿವಾದಿ',
    contextKn: 'ಸಿವಿಲ್ ದಾವೆ ಹೂಡುವವರು ವಾದಿ; ಎದುರು ಪಕ್ಷಗಾರರು ಪ್ರತಿವಾದಿ.',
    contextEn: 'Party who institutes a civil suit vs. the party defending it.'
  },
  {
    id: 'tr-2',
    englishTerm: 'Temporary Injunction (Order 39 Rule 1 & 2)',
    kannadaOfficial: 'ತಾತ್ಕಾಲಿಕ ಪ್ರತಿಬಂಧಕಾಜ್ಞೆ (ತಡೆಯಾಜ್ಞೆ)',
    contextKn: 'ದಾವೆ ಇತ್ಯರ್ಥವಾಗುವವರೆಗೆ ಯಥಾಸ್ಥಿತಿ ಕಾಯ್ದುಕೊಳ್ಳುವ ಆದೇಶ.',
    contextEn: 'Interim court order restraining a party pending disposal of the suit.'
  },
  {
    id: 'tr-3',
    englishTerm: 'Burden of Proof',
    kannadaOfficial: 'ರುಜುವಾತು ಪಡಿಸುವ ಹೊಣೆಗಾರಿಕೆ',
    contextKn: 'BSA ಸೆಕ್ಷನ್ 104 ರ ಅಡಿಯಲ್ಲಿ ಸತ್ಯಾಂಶ ಸಾಬೀತುಪಡಿಸುವ ಜವಾಬ್ದಾರಿ.',
    contextEn: 'Obligation to prove an asserted fact under Section 104 BSA.'
  },
  {
    id: 'tr-4',
    englishTerm: 'Anticipatory Bail',
    kannadaOfficial: 'ನಿರೀಕ್ಷಣಾ ಜಾಮೀನು',
    contextKn: 'BNSS ಸೆಕ್ಷನ್ 482 ಅಡಿಯಲ್ಲಿ ಬಂಧನದ ಭೀತಿ ಇದ್ದಾಗ ಪಡೆಯುವ ಜಾಮೀನು.',
    contextEn: 'Pre-arrest bail granted under Section 482 BNSS.'
  },
  {
    id: 'tr-5',
    englishTerm: 'Mesne Profits',
    kannadaOfficial: 'ಅಕ್ರಮ ಸ್ವಾಧೀನದ ಲಾಭ (ಮಧ್ಯಂತರ ಲಾಭ)',
    contextKn: 'CPC ಸೆಕ್ಷನ್ 2(12) ಅಡಿಯಲ್ಲಿ ಅಕ್ರಮ ಸ್ವಾಧೀನದಲ್ಲಿದ್ದವರು ಪಡೆದ ಲಾಭ.',
    contextEn: 'Profits wrongfully received by a person in unlawful possession (Sec. 2(12) CPC).'
  },
  {
    id: 'tr-6',
    englishTerm: 'Acquittal / Conviction',
    kannadaOfficial: 'ಖುಲಾಸೆ / ದೋಷಾರೋಪಣೆ (ಶಿಕ್ಷೆ)',
    contextKn: 'ಕ್ರಿಮಿನಲ್ ತೀರ್ಪಿನಲ್ಲಿ ಆರೋಪಿಯ ಬಿಡುಗಡೆ ಅಥವಾ ಶಿಕ್ಷೆಯ ಆದೇಶ.',
    contextEn: 'Formal judgment of not guilty vs. guilty in a criminal trial.'
  }
];

export const LEGAL_MYTH_BUSTERS: LegalMythItem[] = [
  // 1. Police & FIR (10)
  {
    id: 'm01', category: 'police', isFact: false,
    statementKn: 'ಅಪರಾಧ ನಡೆದ ವ್ಯಾಪ್ತಿಯ ಪೊಲೀಸ್ ಠಾಣೆಯಲ್ಲಿ ಮಾತ್ರ FIR ದಾಖಲಿಸಬಹುದು.',
    statementEn: 'An FIR can only be filed at the police station where the crime occurred.',
    truthKn: 'ಮಿಥ್ಯೆ! BNSS ಸೆಕ್ಷನ್ 173(1) ಅಡಿಯಲ್ಲಿ ನೀವು ದೇಶದ ಯಾವುದೇ ಪೊಲೀಸ್ ಠಾಣೆಯಲ್ಲಿ Zero FIR ದಾಖಲಿಸಬಹುದು.',
    truthEn: 'Myth! Under Sec. 173(1) BNSS, any police station must register a Zero FIR regardless of jurisdiction.',
    citation: 'BNSS, 2023 — Sec. 173(1)'
  },
  {
    id: 'm02', category: 'police', isFact: false,
    statementKn: 'ಪೊಲೀಸರು ರಾತ್ರಿ ಸಮಯದಲ್ಲೂ ಮಹಿಳೆಯನ್ನು ಯಾವುದೇ ಅನುಮತಿ ಇಲ್ಲದೆ ಬಂಧಿಸಬಹುದು.',
    statementEn: 'Police can arrest a woman at night without any prior permission.',
    truthKn: 'ಮಿಥ್ಯೆ! ಸೂರ್ಯಾಸ್ತದ ನಂತರ ಮತ್ತು ಸೂರ್ಯೋದಯದ ಮೊದಲು ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ಅನುಮತಿ ಇಲ್ಲದೆ ಮಹಿಳೆಯನ್ನು ಬಂಧಿಸುವಂತಿಲ್ಲ.',
    truthEn: 'Myth! Except in exceptional cases with prior Judicial Magistrate permission, women cannot be arrested between sunset and sunrise.',
    citation: 'BNSS, 2023 — Sec. 43(5)'
  },
  {
    id: 'm03', category: 'police', isFact: true,
    statementKn: 'FIR ಪ್ರತಿಯನ್ನು ದೂರುದಾರರಿಗೆ ಉಚಿತವಾಗಿ ನೀಡುವುದು ಪೊಲೀಸರ ಕಡ್ಡಾಯ ಕರ್ತವ್ಯ.',
    statementEn: 'Police must provide a free copy of the FIR to the complainant.',
    truthKn: 'ಸತ್ಯ! BNSS ಸೆಕ್ಷನ್ 173(2) ರಂತೆ FIR ದಾಖಲಾದ ತಕ್ಷಣ ಉಚಿತ ಪ್ರತಿ ಪಡೆಯುವುದು ನಿಮ್ಮ ಹಕ್ಕು.',
    truthEn: 'Fact! Under Sec. 173(2) BNSS, a free copy of the FIR must be given forthwith to the informant.',
    citation: 'BNSS, 2023 — Sec. 173(2)'
  },
  {
    id: 'm04', category: 'police', isFact: false,
    statementKn: 'ಪೊಲೀಸ್ ಠಾಣೆಯಲ್ಲಿ ನೀಡಿದ ತಪ್ಪೊಪ್ಪಿಗೆ ಹೇಳಿಕೆ (Confession) ಕೋರ್ಟ್‌ನಲ್ಲಿ ಸಾಕ್ಷ್ಯವಾಗಿ ಮಾನ್ಯವಾಗುತ್ತದೆ.',
    statementEn: 'A confession made to a police officer is admissible as evidence in court.',
    truthKn: 'ಮಿಥ್ಯೆ! BSA ಸೆಕ್ಷನ್ 23(1) ಅಡಿಯಲ್ಲಿ ಪೊಲೀಸ್ ಅಧಿಕಾರಿಯ ಮುಂದೆ ನೀಡಿದ ತಪ್ಪೊಪ್ಪಿಗೆ ಕೋರ್ಟ್‌ನಲ್ಲಿ ಮಾನ್ಯವಲ್ಲ.',
    truthEn: 'Myth! Under Sec. 23(1) BSA, a confession made to a police officer cannot be proved against the accused.',
    citation: 'BSA, 2023 — Sec. 23(1)'
  },
  {
    id: 'm05', category: 'police', isFact: true,
    statementKn: 'ಬಂಧಿತ ವ್ಯಕ್ತಿಯನ್ನು 24 ಗಂಟೆಗಳ ಒಳಗೆ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ಮುಂದೆ ಹಾಜರುಪಡಿಸಬೇಕು.',
    statementEn: 'An arrested person must be produced before a Magistrate within 24 hours.',
    truthKn: 'ಸತ್ಯ! ಆರ್ಟಿಕಲ್ 22(2) ಮತ್ತು BNSS ಸೆಕ್ಷನ್ 58 ರಂತೆ ಪ್ರಯಾಣದ ಸಮಯ ಹೊರತುಪಡಿಸಿ 24 ಗಂಟೆಯೊಳಗೆ ಹಾಜರುಪಡಿಸುವುದು ಕಡ್ಡಾಯ.',
    truthEn: 'Fact! Mandatory under Article 22(2) of the Constitution and Sec. 58 BNSS (excluding journey time).',
    citation: 'Constitution Art. 22(2) & BNSS Sec. 58'
  },
  {
    id: 'm06', category: 'police', isFact: false,
    statementKn: 'ಪೊಲೀಸರು ಕಾರಣ ತಿಳಿಸದೆ ಯಾರನ್ನಾದರೂ ಬಂಧಿಸಬಹುದು.',
    statementEn: 'Police can arrest anyone without stating the grounds of arrest.',
    truthKn: 'ಮಿಥ್ಯೆ! ಬಂಧನದ ಕಾರಣ ಮತ್ತು ಜಾಮೀನು ಹಕ್ಕನ್ನು ತಕ್ಷಣ ತಿಳಿಸುವುದು ಕಡ್ಡಾಯ.',
    truthEn: 'Myth! Under Sec. 47 BNSS and Art. 22(1), police must immediately inform the grounds of arrest.',
    citation: 'BNSS, 2023 — Sec. 47'
  },
  {
    id: 'm07', category: 'police', isFact: true,
    statementKn: 'ಬಂಧಿತ ವ್ಯಕ್ತಿಗೆ ತನ್ನ ವಕೀಲರನ್ನು ಮತ್ತು ಕುಟುಂಬದವರಿಗೆ ಮಾಹಿತಿ ನೀಡುವ ಹಕ್ಕಿದೆ.',
    statementEn: 'An arrested person has the right to inform a family member and consult an advocate.',
    truthKn: 'ಸತ್ಯ! BNSS ಸೆಕ್ಷನ್ 38 & 48 ಅಡಿಯಲ್ಲಿ ಬಂಧನದ ಮಾಹಿತಿಯನ್ನು ಕುಟುಂಬ/ಸ್ನೇಹಿತರಿಗೆ ನೀಡಬೇಕು.',
    truthEn: 'Fact! Police must inform a nominated friend/relative and allow legal consultation (D.K. Basu / BNSS Sec. 48).',
    citation: 'BNSS, 2023 — Sec. 38 & 48'
  },
  {
    id: 'm08', category: 'police', isFact: false,
    statementKn: 'ಪೊಲೀಸ್ ಠಾಣೆ FIR ನಿರಾಕರಿಸಿದರೆ ನಾಗರಿಕರಿಗೆ ಬೇರೆ ದಾರಿಯೇ ಇಲ್ಲ.',
    statementEn: 'If a police station refuses to file an FIR, a citizen has no remedy.',
    truthKn: 'ಮಿಥ್ಯೆ! SP/DCP ಗೆ ಲಿಖಿತ ದೂರು ಕಳುಹಿಸಬಹುದು ಅಥವಾ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ಮುಂದೆ BNSS ಸೆಕ್ಷನ್ 175(3) ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು.',
    truthEn: 'Myth! You can escalate in writing to the SP/DCP under Sec. 173(4) or move the Magistrate under Sec. 175(3) BNSS.',
    citation: 'BNSS, 2023 — Sec. 173(4) & 175(3)'
  },
  {
    id: 'm09', category: 'police', isFact: false,
    statementKn: '7 ವರ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ ಶಿಕ್ಷೆಯಿರುವ ಅಪರಾಧದಲ್ಲೂ ಪೊಲೀಸರು ನೋಟಿಸ್ ಇಲ್ಲದೆ ನೇರ ಬಂಧಿಸಬಹುದು.',
    statementEn: 'Police can arrest directly without notice even in offences punishable with less than 7 years.',
    truthKn: 'ಮಿಥ್ಯೆ! Arnesh Kumar ತೀರ್ಪು ಮತ್ತು BNSS ಸೆಕ್ಷನ್ 35(3) ಅಡಿಯಲ್ಲಿ ಮೊದಲು ವಿಚಾರಣಾ ನೋಟಿಸ್ ನೀಡಬೇಕು.',
    truthEn: 'Myth! Under Sec. 35(3) BNSS & Arnesh Kumar guidelines, a notice of appearance is mandatory unless statutory exceptions apply.',
    citation: 'BNSS Sec. 35(3) & Arnesh Kumar (2014)'
  },
  {
    id: 'm10', category: 'police', isFact: true,
    statementKn: 'ಪೊಲೀಸರು ಲಿಖಿತ ವಾರಂಟ್ ಇಲ್ಲದೆ ಸಂಜ್ಞೇಯವಲ್ಲದ (Non-Cognizable) ಅಪರಾಧದಲ್ಲಿ ಬಂಧಿಸುವಂತಿಲ್ಲ.',
    statementEn: 'Police cannot arrest without a warrant in a non-cognizable offence.',
    truthKn: 'ಸತ್ಯ! Non-Cognizable ಪ್ರಕರಣಗಳಲ್ಲಿ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ಆದೇಶ/ವಾರಂಟ್ ಇಲ್ಲದೆ ತನಿಖೆ ಅಥವಾ ಬಂಧನ ಮಾಡುವಂತಿಲ್ಲ.',
    truthEn: 'Fact! Under Sec. 174(2) BNSS, police need a Magistrate’s order to investigate or arrest in non-cognizable cases.',
    citation: 'BNSS, 2023 — Sec. 174(2)'
  },

  // 2. Property & Succession (10)
  {
    id: 'm11', category: 'property', isFact: false,
    statementKn: 'ಮದುವೆಯಾದ ಹೆಣ್ಣು ಮಗಳಿಗೆ ತಂದೆಯ ಪಿತ್ರಾರ್ಜಿತ ಆಸ್ತಿಯಲ್ಲಿ ಪಾಲು ಇರುವುದಿಲ್ಲ.',
    statementEn: 'A married daughter has no right in her father’s ancestral property.',
    truthKn: 'ಮಿಥ್ಯೆ! 2005 ರ ತಿದ್ದುಪಡಿ ಮತ್ತು Vineeta Sharma (2020) ತೀರ್ಪಿನಂತೆ ಮದುವೆಯಾದರೂ ಹೆಣ್ಣು ಮಗಳಿಗೆ ಸಮಾನ ಪಾಲು ಇರುತ್ತದೆ.',
    truthEn: 'Myth! Under HSA Sec. 6 (2005) & Vineeta Sharma (2020), daughters are equal coparceners by birth regardless of marriage.',
    citation: 'Hindu Succession Act — Sec. 6'
  },
  {
    id: 'm12', category: 'property', isFact: false,
    statementKn: 'ಕೇವಲ ಖಾತಾ (Khata) ಅಥವಾ RTC ಯಲ್ಲಿ ಹೆಸರಿದ್ದರೆ ಆಸ್ತಿಯ ಮಾಲೀಕತ್ವ (Title) ಸಾಬೀತಾಗುತ್ತದೆ.',
    statementEn: 'Having your name on Khata or RTC alone proves legal ownership (Title).',
    truthKn: 'ಮಿಥ್ಯೆ! ಖಾತಾ ಮತ್ತು RTC ಕೇವಲ ತೆರಿಗೆ/ಕಂದಾಯ ದಾಖಲೆಗಳು; ನೋಂದಾಯಿತ ಕ್ರಯಪತ್ರ (Sale Deed) ಮಾಲೀಕತ್ವದ ಆಧಾರ.',
    truthEn: 'Myth! Khata and RTC are revenue/tax records; legal title flows from registered title deeds.',
    citation: 'Supreme Court Settled Law & TPA Sec. 54'
  },
  {
    id: 'm13', category: 'property', isFact: false,
    statementKn: 'ನೋಟರಿ ಮಾಡಿಸಿದ ಮಾರಾಟ ಒಪ್ಪಂದ ಅಥವಾ GPA ಮೂಲಕ ಸ್ಥಿರಾಸ್ತಿ ಮಾಲೀಕತ್ವ ವರ್ಗಾವಣೆಯಾಗುತ್ತದೆ.',
    statementEn: 'Notarized Sale Agreement or GPA transfers legal ownership of immovable property.',
    truthKn: 'ಮಿಥ್ಯೆ! Suraj Lamp (2011) ತೀರ್ಪಿನಂತೆ ನೋಂದಾಯಿತ Sale Deed ಇಲ್ಲದೆ GPA/Agreement ನಿಂದ ಮಾಲೀಕತ್ವ ಬರುವುದಿಲ್ಲ.',
    truthEn: 'Myth! In Suraj Lamp & Industries (2011), SC held that GPA/SA/Will transfers do not convey valid title.',
    citation: 'Suraj Lamp (2011) 183 DLT 1 (SC)'
  },
  {
    id: 'm14', category: 'property', isFact: true,
    statementKn: 'ತಂದೆಯ ಸ್ವಯಾರ್ಜಿತ ಆಸ್ತಿಯನ್ನು ಅವರು ಉಯಿಲು (Will) ಮೂಲಕ ಯಾರಿಗೆ ಬೇಕಾದರೂ ನೀಡಬಹುದು.',
    statementEn: 'A father can bequeath his self-acquired property to anyone through a valid Will.',
    truthKn: 'ಸತ್ಯ! ಸ್ವಯಾರ್ಜಿತ ಆಸ್ತಿಯ ಮೇಲೆ ಮಕ್ಕಳಿಗೆ ಹುಟ್ಟಿನ ಹಕ್ಕು ಇರುವುದಿಲ್ಲ; ಮಾಲೀಕರು ಉಯಿಲು ಬರೆಯಬಹುದು.',
    truthEn: 'Fact! Children have no birthright over a parent’s self-acquired property; it can be willed freely.',
    citation: 'Indian Succession Act & HSA Sec. 30'
  },
  {
    id: 'm15', category: 'property', isFact: false,
    statementKn: 'ಉಯಿಲು (Will) ನೋಂದಣಿ (Registration) ಮಾಡಿಸದಿದ್ದರೆ ಅದು ಕಾನೂನುಬದ್ಧವಲ್ಲ.',
    statementEn: 'An unregistered Will is legally invalid in India.',
    truthKn: 'ಮಿಥ್ಯೆ! Registration Act ಸೆಕ್ಷನ್ 18 ರಂತೆ ಉಯಿಲು ನೋಂದಣಿ ಕಡ್ಡಾಯವಲ್ಲ; ಇಬ್ಬರು ಸಾಕ್ಷಿಗಳ ಸಹಿ ಕಡ್ಡಾಯ.',
    truthEn: 'Myth! Registration of a Will is optional under Sec. 18 Registration Act, though two attesting witnesses are mandatory.',
    citation: 'Registration Act Sec. 18 & ISA Sec. 63'
  },
  {
    id: 'm16', category: 'property', isFact: false,
    statementKn: 'ಬ್ಯಾಂಕ್ ಅಥವಾ ಮ್ಯೂಚುಯಲ್ ಫಂಡ್ ನಾಮಿನಿ (Nominee) ಆ ಹಣದ ಶಾಶ್ವತ ಮಾಲೀಕರಾಗುತ್ತಾರೆ.',
    statementEn: 'A bank or mutual fund nominee becomes the permanent legal owner of the funds.',
    truthKn: 'ಮಿಥ್ಯೆ! ನಾಮಿನಿ ಕೇವಲ ಹಣ ಪಡೆಯುವ ಟ್ರಸ್ಟಿ (Custodian); ಅಂತಿಮ ಹಕ್ಕು ಕಾನೂನುಬದ್ಧ ವಾರಸುದಾರರಿಗೆ (Legal Heirs) ಸೇರುತ್ತದೆ.',
    truthEn: 'Myth! A nominee is only a temporary custodian; ultimate ownership belongs to legal heirs under succession law.',
    citation: 'Sarbati Devi (1984) & Shakti Yezdani (2023)'
  },
  {
    id: 'm17', category: 'property', isFact: false,
    statementKn: 'ಒಮ್ಮೆ ಬರೆದ ಉಯಿಲನ್ನು (Will) ಜೀವಿತಾವಧಿಯಲ್ಲಿ ಬದಲಾಯಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.',
    statementEn: 'Once a Will is written, it cannot be changed during the testator’s lifetime.',
    truthKn: 'ಮಿಥ್ಯೆ! ಉಯಿಲು ಬರೆದವರು ತಮ್ಮ ಜೀವಿತಾವಧಿಯಲ್ಲಿ ಎಷ್ಟು ಬಾರಿಯಾದರೂ ಅದನ್ನು ರದ್ದುಪಡಿಸಬಹುದು ಅಥವಾ ಬದಲಿಸಬಹುದು.',
    truthEn: 'Myth! A Will is ambulatory and can be revoked or altered any number of times during the testator’s lifetime.',
    citation: 'Indian Succession Act, 1925 — Sec. 62'
  },
  {
    id: 'm18', category: 'property', isFact: true,
    statementKn: 'ಸ್ಥಿರಾಸ್ತಿ ಗಿಫ್ಟ್ ಡೀಡ್ (Gift Deed) ನೋಂದಣಿ ಮಾಡಿಸುವುದು ಕಡ್ಡಾಯ.',
    statementEn: 'Registration of a Gift Deed for immovable property is mandatory.',
    truthKn: 'ಸತ್ಯ! TPA ಸೆಕ್ಷನ್ 123 ರಂತೆ ಯಾವುದೇ ಮೌಲ್ಯದ ಸ್ಥಿರಾಸ್ತಿ ದಾನಪತ್ರಕ್ಕೆ ನೋಂದಣಿ ಮತ್ತು ಇಬ್ಬರು ಸಾಕ್ಷಿಗಳು ಕಡ್ಡಾಯ.',
    truthEn: 'Fact! Under Sec. 123 TPA, a gift of immovable property must be effected by a registered instrument attested by two witnesses.',
    citation: 'Transfer of Property Act — Sec. 123'
  },
  {
    id: 'm19', category: 'property', isFact: false,
    statementKn: 'RERA ನೋಂದಣಿ ಇಲ್ಲದ ಬಿಲ್ಡರ್ ವಿರುದ್ಧ RERA ಪ್ರಾಧಿಕಾರದಲ್ಲಿ ದೂರು ನೀಡಲು ಸಾಧ್ಯವಿಲ್ಲ.',
    statementEn: 'You cannot file a RERA complaint against an unregistered real estate project.',
    truthKn: 'ಮಿಥ್ಯೆ! Newtech Promoters ತೀರ್ಪಿನಂತೆ ನೋಂದಣಿ ಮಾಡಿಸಬೇಕಿದ್ದ ಯೋಜನೆ ನೋಂದಣಿಯಾಗದಿದ್ದರೂ RERA ದೂರು ಸಲ್ಲಿಸಬಹುದು.',
    truthEn: 'Myth! Complaints are maintainable even against ongoing projects that failed to register under RERA.',
    citation: 'RERA Act, 2016 — Sec. 3 & 31'
  },
  {
    id: 'm20', category: 'property', isFact: true,
    statementKn: 'ಕರ್ನಾಟಕದಲ್ಲಿ ಜಂಟಿ ಸ್ವಾಧೀನದ ಕುಟುಂಬ ಆಸ್ತಿ ವಿಭಾಗ ದಾವೆಗೆ ಕೋರ್ಟ್ ಶುಲ್ಕ ನಿಗದಿತ ₹200 ಮಾತ್ರ.',
    statementEn: 'In Karnataka, a joint-possession family partition suit attracts a fixed court fee of ₹200 (above ₹5L).',
    truthKn: 'ಸತ್ಯ! ಕರ್ನಾಟಕ ಕೋರ್ಟ್ ಶುಲ್ಕ ಕಾಯ್ದೆ ಸೆಕ್ಷನ್ 35(2) ಅಡಿಯಲ್ಲಿ ಜಂಟಿ ಸ್ವಾಧೀನವಿದ್ದರೆ ನಿಗದಿತ ಶುಲ್ಕ ಮಾತ್ರ.',
    truthEn: 'Fact! Under Sec. 35(2) Karnataka Court-Fees Act, joint possession partition suits carry a fixed nominal fee.',
    citation: 'KA Court-Fees Act, 1958 — Sec. 35(2)'
  },

  // 3. Family & Marriage (8)
  {
    id: 'm21', category: 'family', isFact: false,
    statementKn: 'ಸ್ಟ್ಯಾಂಪ್ ಪೇಪರ್ ಮೇಲೆ ನೋಟರಿ ಸಹಿ ಹಾಕಿಸಿ ವಿಚ್ಛೇದನ (Divorce) ಪಡೆಯಬಹುದು.',
    statementEn: 'A valid divorce can be obtained on stamp paper through a notary.',
    truthKn: 'ಮಿಥ್ಯೆ! ಕೇವಲ ಸಕ್ಷಮ ಕುಟುಂಬ ನ್ಯಾಯಾಲಯದ (Family Court) ಡಿಕ್ರಿ ಮೂಲಕ ಮಾತ್ರ ವಿಚ್ಛೇದನ ಕಾನೂನುಬದ್ಧವಾಗುತ್ತದೆ.',
    truthEn: 'Myth! Notarized stamp-paper divorce has zero legal validity; only a court decree dissolves a marriage.',
    citation: 'Hindu Marriage Act, 1955 — Sec. 13'
  },
  {
    id: 'm22', category: 'family', isFact: true,
    statementKn: 'ಮದುವೆ ನೋಂದಣಿ (Registration) ಮಾಡಿಸದಿದ್ದರೂ, ಶಾಸ್ತ್ರೋಕ್ತವಾಗಿ ನಡೆದ ಹಿಂದೂ ವಿವಾಹ ಕಾನೂನುಬದ್ಧ.',
    statementEn: 'A Hindu marriage performed with proper ceremonies is valid even if unregistered.',
    truthKn: 'ಸತ್ಯ! HMA ಸೆಕ್ಷನ್ 8(5) ರಂತೆ ನೋಂದಣಿ ಇಲ್ಲದಿರುವುದು ಮದುವೆಯನ್ನು ಅಮಾನ್ಯಗೊಳಿಸುವುದಿಲ್ಲ (ಆದರೆ ನೋಂದಣಿ ಪುರಾವೆಗೆ ಉತ್ತಮ).',
    truthEn: 'Fact! Under Sec. 8(5) HMA, non-registration does not affect the validity of a validly solemnized marriage.',
    citation: 'Hindu Marriage Act — Sec. 8(5)'
  },
  {
    id: 'm23', category: 'family', isFact: false,
    statementKn: 'ದುಡಿಯುವ ಪತ್ನಿಗೆ ಯಾವುದೇ ಕಾರಣಕ್ಕೂ ಜೀವನಾಂಶ (Maintenance) ಸಿಗುವುದಿಲ್ಲ.',
    statementEn: 'An earning wife is never entitled to claim maintenance.',
    truthKn: 'ಮಿಥ್ಯೆ! Rajnesh v. Neha ತೀರ್ಪಿನಂತೆ ಪತ್ನಿಯ ಆದಾಯವು ಗೌರವಯುತ ಜೀವನಕ್ಕೆ ಸಾಕಾಗದಿದ್ದರೆ ನ್ಯಾಯಾಲಯ ಜೀವನಾಂಶ ನೀಡಬಹುದು.',
    truthEn: 'Myth! In Rajnesh v. Neha (2021), SC clarified that earning capacity alone does not bar maintenance if income is insufficient.',
    citation: 'Rajnesh v. Neha (2021) 2 SCC 324'
  },
  {
    id: 'm24', category: 'family', isFact: true,
    statementKn: 'ಹಿರಿಯ ನಾಗರಿಕರು ತಮ್ಮನ್ನು ನೋಡಿಕೊಳ್ಳದ ಮಕ್ಕಳಿಂದ ಜೀವನಾಂಶ ಪಡೆಯುವ ಕಾನೂನು ಹಕ್ಕು ಹೊಂದಿದ್ದಾರೆ.',
    statementEn: 'Senior citizens have a legal right to claim maintenance from children who neglect them.',
    truthKn: 'ಸತ್ಯ! ಹಿರಿಯ ನಾಗರಿಕರ ಪಾಲನೆ ಕಾಯ್ದೆ, 2007 ಅಡಿಯಲ್ಲಿ ಉಪವಿಭಾಗಾಧಿಕಾರಿ (AC) ಟ್ರಿಬ್ಯುನಲ್‌ನಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು.',
    truthEn: 'Fact! Under the Maintenance & Welfare of Parents and Senior Citizens Act, 2007, parents can claim maintenance before the AC Tribunal.',
    citation: 'MWPSC Act, 2007 — Sec. 4 & 5'
  },
  {
    id: 'm25', category: 'family', isFact: false,
    statementKn: 'ಪರಸ್ಪರ ಒಪ್ಪಿಗೆಯ ವಿಚ್ಛೇದನದಲ್ಲಿ 6 ತಿಂಗಳ ಕಾಯುವ ಅವಧಿ (Cooling-off) ಎಂದಿಗೂ ಮನ್ನಾ ಆಗುವುದಿಲ್ಲ.',
    statementEn: 'The 6-month cooling-off period in mutual consent divorce can never be waived.',
    truthKn: 'ಮಿಥ್ಯೆ! Amardeep Singh (2017) ತೀರ್ಪಿನಂತೆ ದಂಪತಿ ಈಗಾಗಲೇ 18+ ತಿಂಗಳು ಬೇರೆ ಇದ್ದರೆ ಕೋರ್ಟ್ ಇದನ್ನು ಮನ್ನಾ ಮಾಡಬಹುದು.',
    truthEn: 'Myth! In Amardeep Singh v. Harveen Kaur (2017), SC held the 6-month period is directory and can be waived.',
    citation: 'Amardeep Singh (2017) 8 SCC 746'
  },
  {
    id: 'm26', category: 'family', isFact: false,
    statementKn: 'ಮಹಿಳೆಯ ಸ್ತ್ರೀಧನದ (Streedhan) ಮೇಲೆ ಗಂಡನ ಮನೆಯವರಿಗೆ ಸಮಾನ ಹಕ್ಕಿರುತ್ತದೆ.',
    statementEn: 'Husband and in-laws have equal ownership over a woman’s Streedhan.',
    truthKn: 'ಮಿಥ್ಯೆ! ಸ್ತ್ರೀಧನದ ಮೇಲೆ ಮಹಿಳೆಗೆ ಮಾತ್ರ ಸಂಪೂರ್ಣ (Absolute) ಹಕ್ಕಿರುತ್ತದೆ.',
    truthEn: 'Myth! A woman is the absolute owner of her Streedhan; retaining it unlawfully is criminal breach of trust.',
    citation: 'Pratibha Rani (1985) & HSA Sec. 14'
  },
  {
    id: 'm27', category: 'family', isFact: true,
    statementKn: 'ಗಂಡು ಮಕ್ಕಳಷ್ಟೇ ಹೆಣ್ಣು ಮಕ್ಕಳಿಗೂ ವೃದ್ಧ ತಂದೆ-ತಾಯಿಯನ್ನು ಪೋಷಿಸುವ ಕಾನೂನು ಜವಾಬ್ದಾರಿ ಇದೆ.',
    statementEn: 'Daughters have the same legal duty as sons to maintain aged parents.',
    truthKn: 'ಸತ್ಯ! BNSS ಸೆಕ್ಷನ್ 144 ಮತ್ತು MWPSC ಕಾಯ್ದೆಯಡಿ ಮದುವೆಯಾದ ಮಗಳಿಗೂ ಪೋಷಣೆಯ ಹೊಣೆಗಾರಿಕೆ ಇದೆ.',
    truthEn: 'Fact! SC (Vijaya Manohar Arbat) and BNSS Sec. 144 place maintenance responsibility on both sons and daughters.',
    citation: 'BNSS, 2023 — Sec. 144'
  },
  {
    id: 'm28', category: 'family', isFact: false,
    statementKn: 'ಮಗು 5 ವರ್ಷಕ್ಕಿಂತ ಚಿಕ್ಕದಿದ್ದರೆ ತಂದೆಗೆ ಭೇಟಿಯ ಹಕ್ಕು (Visitation) ಕೂಡ ಇರುವುದಿಲ್ಲ.',
    statementEn: 'A father has no visitation rights if the child is under 5 years old.',
    truthKn: 'ಮಿಥ್ಯೆ! ಕಸ್ಟಡಿ ಸಾಮಾನ್ಯವಾಗಿ ತಾಯಿಗೆ ಸಿಕ್ಕರೂ, ಮಗುವಿನ ಹಿತದೃಷ್ಟಿಯಿಂದ ತಂದೆಗೆ ಭೇಟಿಯ ಹಕ್ಕು ಇರುತ್ತದೆ.',
    truthEn: 'Myth! Even when custody is with the mother for a child under 5, courts routinely grant visitation to the father.',
    citation: 'Hindu Minority & Guardianship Act — Sec. 6'
  },

  // 4. Money, Cheque & Rental (8)
  {
    id: 'm29', category: 'money-rent', isFact: false,
    statementKn: 'ಮನೆ ಮಾಲೀಕರು ಬಾಡಿಗೆ ಬಾಕಿ ಇದ್ದರೆ ಬಾಡಿಗೆದಾರರ ನೀರು/ವಿದ್ಯುತ್ ಕಡಿತಗೊಳಿಸಬಹುದು.',
    statementEn: 'A landlord can cut water or electricity supply if rent is overdue.',
    truthKn: 'ಮಿಥ್ಯೆ! ಅಗತ್ಯ ಸೇವೆಗಳನ್ನು (ನೀರು/ವಿದ್ಯುತ್) ಕಡಿತಗೊಳಿಸುವುದು ಕಾನೂನುಬಾಹಿರ; ಮಾಲೀಕರು ಕಾನೂನು ಕ್ರಮದ ಮೂಲಕವೇ ಖಾಲಿ ಮಾಡಿಸಬೇಕು.',
    truthEn: 'Myth! Cutting essential supplies like water/electricity is illegal; eviction must follow due process of law.',
    citation: 'Karnataka Rent Act — Sec. 49'
  },
  {
    id: 'm30', category: 'money-rent', isFact: false,
    statementKn: 'ಬ್ಯಾಂಕ್ ಲೋನ್ EMI ಬಾಕಿ ಇದ್ದರೆ ರಿಕವರಿ ಏಜೆಂಟ್‌ಗಳು ರಾತ್ರಿ ಮನೆಗೆ ಬಂದು ಬೆದರಿಸಬಹುದು.',
    statementEn: 'Loan recovery agents can visit or call borrowers at night.',
    truthKn: 'ಮಿಥ್ಯೆ! RBI ಮಾರ್ಗಸೂಚಿಯಂತೆ ರಿಕವರಿ ಏಜೆಂಟ್‌ಗಳು ಬೆಳಿಗ್ಗೆ 8 ರಿಂದ ಸಂಜೆ 7 ರೊಳಗೆ ಮಾತ್ರ ಸಭ್ಯವಾಗಿ ಸಂಪರ್ಕಿಸಬೇಕು.',
    truthEn: 'Myth! RBI Fair Practices Code strictly restricts recovery contact to 8 AM–7 PM and prohibits harassment.',
    citation: 'RBI Recovery Agent Guidelines'
  },
  {
    id: 'm31', category: 'money-rent', isFact: true,
    statementKn: 'ಚೆಕ್ ಬೌನ್ಸ್ ಪ್ರಕರಣದಲ್ಲಿ (Sec. 138) "Stop Payment" ನೀಡಿದರೂ ಅಪರಾಧವಾಗುತ್ತದೆ.',
    statementEn: 'Issuing a “Stop Payment” instruction can still attract Sec. 138 NI Act liability.',
    truthKn: 'ಸತ್ಯ! Modi Cements ತೀರ್ಪಿನಂತೆ ಕಾನೂನುಬದ್ಧ ಸಾಲ ತಪ್ಪಿಸಲು Stop Payment ನೀಡಿದರೂ ಸೆಕ್ಷನ್ 138 ಅನ್ವಯಿಸುತ್ತದೆ.',
    truthEn: 'Fact! Under Modi Cements (1998), Stop Payment triggers Sec. 138 unless the drawer proves no enforceable debt existed.',
    citation: 'NI Act Sec. 138 & Modi Cements (1998)'
  },
  {
    id: 'm32', category: 'money-rent', isFact: false,
    statementKn: '11 ತಿಂಗಳ ಬಾಡಿಗೆ ಒಪ್ಪಂದದ ನಂತರ ಮಾಲೀಕರು ನೋಟಿಸ್ ಇಲ್ಲದೆ ತಕ್ಷಣ ಮನೆ ಖಾಲಿ ಮಾಡಿಸಬಹುದು.',
    statementEn: 'After an 11-month lease ends, a landlord can forcibly evict without notice.',
    truthKn: 'ಮಿಥ್ಯೆ! ಬಲವಂತದ ಉಚ್ಚಾಟನೆ ಕಾನೂನುಬಾಹಿರ; ಒಪ್ಪಂದದಂತೆ ನೋಟಿಸ್ ಮತ್ತು ಕಾನೂನು ಪ್ರಕ್ರಿಯೆ ಕಡ್ಡಾಯ.',
    truthEn: 'Myth! Even a tenant holding over cannot be forcibly dispossessed except by due process of law.',
    citation: 'Transfer of Property Act — Sec. 106'
  },
  {
    id: 'm33', category: 'money-rent', isFact: true,
    statementKn: '5 ವರ್ಷ ನಿರಂತರ ಸೇವೆ ಸಲ್ಲಿಸಿದ ಉದ್ಯೋಗಿಗೆ ಗ್ರ್ಯಾಚುಟಿ (Gratuity) ಕಾನೂನುಬದ್ಧ ಹಕ್ಕು.',
    statementEn: 'Employees completing 5 years of continuous service have a statutory right to Gratuity.',
    truthKn: 'ಸತ್ಯ! 4 ವರ್ಷ 240 ದಿನ (5 ದಿನದ ವಾರಕ್ಕೆ 190 ದಿನ) ಪೂರೈಸಿದರೂ ಗ್ರ್ಯಾಚುಟಿಗೆ ಅರ್ಹರಾಗುತ್ತಾರೆ.',
    truthEn: 'Fact! Under Payment of Gratuity Act, 1972 (10+ employees), 4 years 240 days qualifies as 5 years.',
    citation: 'Payment of Gratuity Act, 1972 — Sec. 4'
  },
  {
    id: 'm34', category: 'money-rent', isFact: false,
    statementKn: 'ಖಾಸಗಿ ಕಂಪನಿಗಳು ಉದ್ಯೋಗಿಯ ಮೂಲ ಶೈಕ್ಷಣಿಕ ಪ್ರಮಾಣಪತ್ರಗಳನ್ನು (Original Certificates) ಇಟ್ಟುಕೊಳ್ಳಬಹುದು.',
    statementEn: 'Private employers can legally retain an employee’s original educational certificates.',
    truthKn: 'ಮಿಥ್ಯೆ! ಮೂಲ ಅಂಕಪಟ್ಟಿ/ಪ್ರಮಾಣಪತ್ರಗಳನ್ನು ಬಲವಂತವಾಗಿ ಇಟ್ಟುಕೊಳ್ಳುವುದು ಕಾನೂನುಬಾಹಿರ.',
    truthEn: 'Myth! Courts have repeatedly held that withholding original educational certificates is illegal.',
    citation: 'Indian Contract Act Sec. 27 & High Court Precedents'
  },
  {
    id: 'm35', category: 'money-rent', isFact: false,
    statementKn: 'ಚೆಕ್ ದಿನಾಂಕದಿಂದ 6 ತಿಂಗಳವರೆಗೆ ಬ್ಯಾಂಕ್‌ನಲ್ಲಿ ಚೆಕ್ ಹಾಕಬಹುದು.',
    statementEn: 'A cheque remains valid for 6 months from the date written on it.',
    truthKn: 'ಮಿಥ್ಯೆ! RBI ನಿಯಮದಂತೆ ಚೆಕ್ ಕೇವಲ 3 ತಿಂಗಳವರೆಗೆ ಮಾತ್ರ ಮಾನ್ಯವಾಗಿರುತ್ತದೆ.',
    truthEn: 'Myth! Since 2012, RBI reduced cheque validity from 6 months to 3 months.',
    citation: 'RBI Circular & NI Act Sec. 138(a)'
  },
  {
    id: 'm36', category: 'money-rent', isFact: true,
    statementKn: 'ಲೋಕ ಅದಾಲತ್‌ನಲ್ಲಿ ಸಿವಿಲ್ ದಾವೆ ಇತ್ಯರ್ಥವಾದರೆ ಕಟ್ಟಿದ ಕೋರ್ಟ್ ಶುಲ್ಕ 100% ಮರಳಿ ಸಿಗುತ್ತದೆ.',
    statementEn: 'Settling a civil suit in Lok Adalat entitles the plaintiff to a 100% court fee refund.',
    truthKn: 'ಸತ್ಯ! ಕಾನೂನು ಸೇವೆಗಳ ಪ್ರಾಧಿಕಾರ ಕಾಯ್ದೆ ಮತ್ತು ಕರ್ನಾಟಕ ಕೋರ್ಟ್ ಶುಲ್ಕ ಕಾಯ್ದೆ ಸೆಕ್ಷನ್ 66 ಅಡಿ ಪೂರ್ಣ ಮರುಪಾವತಿ ಸಿಗುತ್ತದೆ.',
    truthEn: 'Fact! Under Sec. 21 Legal Services Authorities Act & Sec. 66 KA Court-Fees Act, full court fee is refunded.',
    citation: 'KA Court-Fees Act — Sec. 66'
  },

  // 5. Consumer & Cyber (8)
  {
    id: 'm37', category: 'consumer-cyber', isFact: false,
    statementKn: 'ಅಂಗಡಿಯ ಬಿಲ್ ಮೇಲೆ "Goods once sold will not be taken back" ಎಂದು ಬರೆದಿದ್ದರೆ ದೋಷಪೂರಿತ ವಸ್ತು ಬದಲಿಸಲಾಗದು.',
    statementEn: '“Goods once sold will not be taken back” printed on a bill bars returning defective items.',
    truthKn: 'ಮಿಥ್ಯೆ! ದೋಷಪೂರಿತ ವಸ್ತು ವಾಪಸ್ ಪಡೆಯುವುದಿಲ್ಲ ಎನ್ನುವುದು ಅನ್ಯಾಯದ ವ್ಯಾಪಾರ ಪದ್ಧತಿ (Unfair Trade Practice).',
    truthEn: 'Myth! Blanket no-return clauses for defective goods are void as Unfair Trade Practice under CPA 2019.',
    citation: 'Consumer Protection Act, 2019 — Sec. 2(47)'
  },
  {
    id: 'm38', category: 'consumer-cyber', isFact: true,
    statementKn: 'ಗ್ರಾಹಕ ನ್ಯಾಯಾಲಯದಲ್ಲಿ ₹5 ಲಕ್ಷದವರೆಗಿನ ದೂರುಗಳಿಗೆ ಯಾವುದೇ ಕೋರ್ಟ್ ಶುಲ್ಕ (₹0) ಇರುವುದಿಲ್ಲ.',
    statementEn: 'Consumer complaints up to ₹5 lakh have zero (₹0) filing fee.',
    truthKn: 'ಸತ್ಯ! ಗ್ರಾಹಕ ಸಂರಕ್ಷಣಾ ನಿಯಮಗಳು, 2020 ರಂತೆ ₹5 ಲಕ್ಷದವರೆಗಿನ ದಾವೆಗೆ ಶುಲ್ಕ ಉಚಿತ.',
    truthEn: 'Fact! Under Consumer Protection Rules, 2020, filing fee is ₹0 for claims up to ₹5 lakh.',
    citation: 'Consumer Protection Rules, 2020 — Rule 7'
  },
  {
    id: 'm39', category: 'consumer-cyber', isFact: false,
    statementKn: 'ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಖರೀದಿಸಿದ ವಸ್ತುವಿನ ಸಮಸ್ಯೆಗೆ ಮಾರಾಟಗಾರರ ಊರಿನ ಕೋರ್ಟ್‌ನಲ್ಲೇ ದೂರು ನೀಡಬೇಕು.',
    statementEn: 'For online shopping disputes, you must file a case in the seller’s city.',
    truthKn: 'ಮಿಥ್ಯೆ! CPA 2019 ಸೆಕ್ಷನ್ 34(2)(d) ಅಡಿಯಲ್ಲಿ ಗ್ರಾಹಕರು ತಾವು ವಾಸಿಸುವ ಊರಿನ ಗ್ರಾಹಕ ಆಯೋಗದಲ್ಲೇ ದೂರು ಸಲ್ಲಿಸಬಹುದು.',
    truthEn: 'Myth! Under Sec. 34(2)(d) CPA 2019, consumers can file complaints where they reside or work.',
    citation: 'Consumer Protection Act, 2019 — Sec. 34(2)(d)'
  },
  {
    id: 'm40', category: 'consumer-cyber', isFact: false,
    statementKn: 'ರೆಸ್ಟೋರೆಂಟ್‌ಗಳು ಬಿಲ್‌ನಲ್ಲಿ ಸರ್ವಿಸ್ ಚಾರ್ಜ್ (Service Charge) ಕಡ್ಡಾಯವಾಗಿ ವಸೂಲಿ ಮಾಡಬಹುದು.',
    statementEn: 'Restaurants can mandatorily add Service Charge to your food bill.',
    truthKn: 'ಮಿಥ್ಯೆ! CCPA ಮಾರ್ಗಸೂಚಿಯಂತೆ ಸರ್ವಿಸ್ ಚಾರ್ಜ್ ಐಚ್ಛಿಕ; ಗ್ರಾಹಕರು ಅದನ್ನು ತೆಗೆದುಹಾಕಲು ಕೇಳಬಹುದು.',
    truthEn: 'Myth! Under CCPA guidelines, service charge is voluntary and cannot be added by default without consent.',
    citation: 'CCPA Guidelines, 2022'
  },
  {
    id: 'm41', category: 'consumer-cyber', isFact: true,
    statementKn: 'ಸೈಬರ್ ವಂಚನೆ ನಡೆದ ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿದರೆ ವಂಚಕರ ಖಾತೆಯಲ್ಲಿರುವ ಹಣ ಫ್ರೀಜ್ ಮಾಡಬಹುದು.',
    statementEn: 'Calling 1930 immediately after cyber fraud helps freeze the defrauded money.',
    truthKn: 'ಸತ್ಯ! ಗೋಲ್ಡನ್ ಅವರ್ (1–2 ಗಂಟೆ) ಒಳಗೆ 1930 ಅಥವಾ cybercrime.gov.in ನಲ್ಲಿ ವರದಿ ಮಾಡಿದರೆ ಹಣ ಉಳಿಸುವ ಸಾಧ್ಯತೆ ಹೆಚ್ಚು.',
    truthEn: 'Fact! Reporting within the golden hour on 1930 triggers inter-bank lien/freeze on fraudulent transfers.',
    citation: 'MHA I4C National Cyber Helpline 1930'
  },
  {
    id: 'm42', category: 'consumer-cyber', isFact: false,
    statementKn: 'ವೈಯಕ್ತಿಕ WhatsApp ಚಾಟ್‌ಗಳನ್ನು ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ತೆಗೆದು ನೇರವಾಗಿ ಕೋರ್ಟ್‌ನಲ್ಲಿ ಸಾಕ್ಷ್ಯವಾಗಿ ನೀಡಬಹುದು.',
    statementEn: 'Plain WhatsApp screenshots alone are automatically admissible in court.',
    truthKn: 'ಮಿಥ್ಯೆ! ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಸಾಕ್ಷ್ಯಕ್ಕೆ BSA ಸೆಕ್ಷನ್ 63 (ಹಳೆಯ 65B) ಪ್ರಮಾಣಪತ್ರ ಕಡ್ಡಾಯ.',
    truthEn: 'Myth! Electronic printouts/screenshots require a Section 63 BSA certificate (Arjun Panditrao Khotkar).',
    citation: 'BSA, 2023 — Sec. 63'
  },
  {
    id: 'm43', category: 'consumer-cyber', isFact: false,
    statementKn: 'ಯಾವುದೇ ಅಂಗಡಿ MRP ಗಿಂತ ಹೆಚ್ಚು ಬೆಲೆಗೆ ಕೂಲಿಂಗ್ ಚಾರ್ಜ್ ಹೆಸರಿನಲ್ಲಿ ನೀರು/ಪಾನೀಯ ಮಾರಬಹುದು.',
    statementEn: 'Shops can charge above MRP as “cooling charges” on packaged bottles.',
    truthKn: 'ಮಿಥ್ಯೆ! Legal Metrology ಕಾಯ್ದೆಯಡಿ ಪ್ಯಾಕ್ ಮಾಡಿದ ವಸ್ತುಗಳನ್ನು MRP ಗಿಂತ ಹೆಚ್ಚು ಬೆಲೆಗೆ ಮಾರುವುದು ಅಪರಾಧ.',
    truthEn: 'Myth! Charging above MRP on packaged commodities violates Legal Metrology (Packaged Commodities) Rules.',
    citation: 'Legal Metrology Act, 2009'
  },
  {
    id: 'm44', category: 'consumer-cyber', isFact: true,
    statementKn: 'ಅನಧಿಕೃತ ಬ್ಯಾಂಕ್/UPI ವಹಿವಾಟನ್ನು 3 ದಿನದೊಳಗೆ ಬ್ಯಾಂಕ್‌ಗೆ ವರದಿ ಮಾಡಿದರೆ ಗ್ರಾಹಕರ ಜವಾಬ್ದಾರಿ ಶೂನ್ಯ (Zero Liability).',
    statementEn: 'Reporting unauthorized bank/UPI fraud within 3 working days gives Zero Customer Liability.',
    truthKn: 'ಸತ್ಯ! ಗ್ರಾಹಕರ ತಪ್ಪಿಲ್ಲದ ಅನಧಿಕೃತ ವಹಿವಾಟನ್ನು 3 ಕೆಲಸದ ದಿನಗಳೊಳಗೆ ತಿಳಿಸಿದರೆ RBI ನಿಯಮದಂತೆ ಶೂನ್ಯ ಹೊಣೆಗಾರಿಕೆ.',
    truthEn: 'Fact! Under RBI’s 2017 Zero Liability circular, reporting third-party fraud within 3 working days protects the customer.',
    citation: 'RBI Circular DBR.No.Leg.BC.78 (2017)'
  },

  // 6. Citizen Rights, RTI & Traffic (8)
  {
    id: 'm45', category: 'rights-traffic', isFact: false,
    statementKn: 'RTI ಅರ್ಜಿ ಸಲ್ಲಿಸಲು ಕಾರಣ (Reason) ತಿಳಿಸುವುದು ಕಡ್ಡಾಯ.',
    statementEn: 'You must state a reason for seeking information under the RTI Act.',
    truthKn: 'ಮಿಥ್ಯೆ! RTI ಕಾಯ್ದೆ ಸೆಕ್ಷನ್ 6(2) ರಂತೆ ಮಾಹಿತಿ ಕೇಳಲು ಯಾವುದೇ ಕಾರಣ ನೀಡುವ ಅಗತ್ಯವಿಲ್ಲ.',
    truthEn: 'Myth! Under Sec. 6(2) RTI Act, an applicant is never required to give any reason for requesting information.',
    citation: 'RTI Act, 2005 — Sec. 6(2)'
  },
  {
    id: 'm46', category: 'rights-traffic', isFact: true,
    statementKn: 'DigiLocker ಅಥವಾ mParivahan ನಲ್ಲಿರುವ ಡಿಜಿಟಲ್ DL ಮತ್ತು RC ಮೂಲ ದಾಖಲೆಗಳಿಗೆ ಸಮಾನ.',
    statementEn: 'Digital DL and RC in DigiLocker or mParivahan are legally equivalent to physical originals.',
    truthKn: 'ಸತ್ಯ! ಮೋಟಾರು ವಾಹನ ನಿಯಮ 139 ರಂತೆ DigiLocker/mParivahan ದಾಖಲೆಗಳನ್ನು ಟ್ರಾಫಿಕ್ ಪೊಲೀಸರು ಒಪ್ಪಲೇಬೇಕು.',
    truthEn: 'Fact! Under Rule 139 Central Motor Vehicles Rules, DigiLocker/mParivahan records are legally valid.',
    citation: 'CMVR — Rule 139'
  },
  {
    id: 'm47', category: 'rights-traffic', isFact: false,
    statementKn: 'ಟ್ರಾಫಿಕ್ ಪೊಲೀಸರು ಯಾವುದೇ ತಪಾಸಣೆಯಲ್ಲಿ ವಾಹನದ ಕೀ (Key) ಬಲವಂತವಾಗಿ ಕಿತ್ತುಕೊಳ್ಳಬಹುದು.',
    statementEn: 'Traffic police can forcibly snatch your vehicle keys during a routine check.',
    truthKn: 'ಮಿಥ್ಯೆ! ಟ್ರಾಫಿಕ್ ಪೊಲೀಸರಿಗೆ ವಾಹನದ ಕೀ ಕಿತ್ತುಕೊಳ್ಳುವ ಅಧಿಕಾರವಿಲ್ಲ; ನಿಯಮ ಉಲ್ಲಂಘನೆಗೆ ಚಲನ್ ನೀಡಬಹುದು.',
    truthEn: 'Myth! Police have no authority to snatch vehicle keys during routine checks; they may issue a lawful challan.',
    citation: 'Motor Vehicles Act & Police Conduct Rules'
  },
  {
    id: 'm48', category: 'rights-traffic', isFact: true,
    statementKn: 'ರಸ್ತೆ ಅಪಘಾತದ ಗಾಯಾಳುಗಳನ್ನು ಆಸ್ಪತ್ರೆಗೆ ಸೇರಿಸುವ ಸದ್ಭಾವನಾ ಸಹಾಯಕರಿಗೆ (Good Samaritan) ಪೊಲೀಸ್ ಕಿರುಕುಳದಿಂದ ರಕ್ಷಣೆ ಇದೆ.',
    statementEn: 'Good Samaritans helping road accident victims are legally protected from police harassment.',
    truthKn: 'ಸತ್ಯ! ಮೋಟಾರು ವಾಹನ ಕಾಯ್ದೆ ಸೆಕ್ಷನ್ 134A ಅಡಿ ಸಹಾಯ ಮಾಡಿದವರು ತಮ್ಮ ಹೆಸರು/ವಿಳಾಸ ನೀಡದಿರಲು ಮತ್ತು ಸಾಕ್ಷಿಯಾಗದಿರಲು ಹಕ್ಕಿದೆ.',
    truthEn: 'Fact! Sec. 134A Motor Vehicles Act protects Good Samaritans from civil/criminal liability and forced disclosure.',
    citation: 'Motor Vehicles Act — Sec. 134A'
  },
  {
    id: 'm49', category: 'rights-traffic', isFact: true,
    statementKn: 'ಮಹಿಳೆಯರು, ಮಕ್ಕಳು, SC/ST ಮತ್ತು ವಾರ್ಷಿಕ ₹3 ಲಕ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ ಆದಾಯದವರಿಗೆ ಕರ್ನಾಟಕದಲ್ಲಿ ಉಚಿತ ವಕೀಲರ ಸೇವೆ ಸಿಗುತ್ತದೆ.',
    statementEn: 'Women, children, SC/ST, and eligible low-income citizens get free legal aid in Karnataka.',
    truthKn: 'ಸತ್ಯ! KSLSA / DLSA (ಸೆಕ್ಷನ್ 12 LSA Act) ಅಡಿಯಲ್ಲಿ ಉಚಿತ ವಕೀಲರು ಮತ್ತು ಕೋರ್ಟ್ ಶುಲ್ಕ ನೆರವು ಸಿಗುತ್ತದೆ.',
    truthEn: 'Fact! Under Sec. 12 Legal Services Authorities Act, KSLSA/DLSA provides free advocates and legal representation.',
    citation: 'Legal Services Authorities Act — Sec. 12'
  },
  {
    id: 'm50', category: 'rights-traffic', isFact: false,
    statementKn: 'ಖಾಸಗಿ ಆಸ್ಪತ್ರೆಗಳು ಬಿಲ್ ಬಾಕಿ ಇದೆ ಎಂದು ಮೃತದೇಹವನ್ನು ಕುಟುಂಬಕ್ಕೆ ನೀಡದೆ ತಡೆಹಿಡಿಯಬಹುದು.',
    statementEn: 'Private hospitals can withhold a deceased patient’s body over unpaid bills.',
    truthKn: 'ಮಿಥ್ಯೆ! ಬಿಲ್ ಬಾಕಿ ಕಾರಣಕ್ಕೆ ಮೃತದೇಹ ತಡೆಹಿಡಿಯುವುದು ಮಾನವ ಹಕ್ಕು ಮತ್ತು KPME ಕಾಯ್ದೆಯ ಸ್ಪಷ್ಟ ಉಲ್ಲಂಘನೆ.',
    truthEn: 'Myth! Withholding a dead body for unpaid bills is illegal; hospitals must recover dues through civil remedies.',
    citation: 'Karnataka KPME Act & Patient Rights Charter'
  },
  {
    id: 'm51', category: 'rights-traffic', isFact: true,
    statementKn: 'ಯಾವುದೇ ಹೋಟೆಲ್ ಅಥವಾ ರೆಸ್ಟೋರೆಂಟ್‌ನಲ್ಲಿ ಉಚಿತ ಕುಡಿಯುವ ನೀರು ಮತ್ತು ಶೌಚಾಲಯ ಬಳಸಲು ಸಾರ್ವಜನಿಕರಿಗೆ ಅವಕಾಶವಿದೆ.',
    statementEn: 'Citizens can request free drinking water at hotels and restaurants.',
    truthKn: 'ಸತ್ಯ! ಭಾರತೀಯ ಸರಾಯಿ ಕಾಯ್ದೆ ಮತ್ತು ಗ್ರಾಹಕ ಮಾರ್ಗಸೂಚಿಗಳಂತೆ ಶುದ್ಧ ಕುಡಿಯುವ ನೀರು ನಿರಾಕರಿಸುವಂತಿಲ್ಲ.',
    truthEn: 'Fact! Establishments cannot deny free potable drinking water to visitors.',
    citation: 'Consumer Rights & Municipal Bylaws'
  },
  {
    id: 'm52', category: 'rights-traffic', isFact: false,
    statementKn: 'RTI ಅರ್ಜಿಗೆ 30 ದಿನಗಳಲ್ಲಿ ಉತ್ತರ ಬರದಿದ್ದರೆ ಮತ್ತೆ ಹೊಸ ಅರ್ಜಿ ಹಾಕಬೇಕು.',
    statementEn: 'If no reply arrives within 30 days of an RTI, you must file a fresh application.',
    truthKn: 'ಮಿಥ್ಯೆ! 30 ದಿನಗಳಲ್ಲಿ ಉತ್ತರ ಬರದಿದ್ದರೆ ಅದು "Deemed Refusal" — ನೀವು ನೇರವಾಗಿ First Appeal (ಸೆಕ್ಷನ್ 19(1)) ಸಲ್ಲಿಸಬಹುದು.',
    truthEn: 'Myth! Non-response within 30 days is a deemed refusal; file a First Appeal under Sec. 19(1) RTI Act.',
    citation: 'RTI Act, 2005 — Sec. 7(2) & 19(1)'
  }
];

export function filterLegalMyths(category: MythCategory | 'all', query: string): LegalMythItem[] {
  const q = query.trim().toLowerCase();
  return LEGAL_MYTH_BUSTERS.filter((item) => {
    if (category !== 'all' && item.category !== category) return false;
    if (!q) return true;
    return (
      item.statementKn.toLowerCase().includes(q) ||
      item.statementEn.toLowerCase().includes(q) ||
      item.truthKn.toLowerCase().includes(q) ||
      item.truthEn.toLowerCase().includes(q) ||
      item.citation.toLowerCase().includes(q)
    );
  });
}