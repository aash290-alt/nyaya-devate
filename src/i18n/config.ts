export type Lang = 'kn' | 'en';

export interface FiveQuestionItem {
  id: number;
  kn: string;
  en: string;
}

export const BRAND = {
  knName: 'ನ್ಯಾಯ ದೇವತೆ',
  enName: 'NYAYA DEVATE',
  tagline: 'Know Your Rights • Seek Justice • Live Better',
  knTagline: 'ಹಕ್ಕುಗಳನ್ನು ತಿಳಿಯಿರಿ • ನ್ಯಾಯ ಪಡೆಯಿರಿ • ನೆಮ್ಮದಿಯಿಂದ ಜೀವಿಸಿರಿ',
  privacyBadgeKn: '100% ನಿಮ್ಮ ಸಾಧನದಲ್ಲೇ — ಸರ್ವರ್‌ಗೆ ಅಪ್‌ಲೋಡ್ ಆಗುವುದಿಲ್ಲ',
  privacyBadgeEn: '100% On Your Device — Zero Server Upload',
  disclaimerKn:
    'ಈ ವೇದಿಕೆಯು ಸಾರ್ವಜನಿಕ ಕಾನೂನು ಮಾಹಿತಿ, ಸ್ವಯಂ-ಸಹಾಯ ದಾಖಲೆ ಮಾದರಿ ಮತ್ತು ಪೂರ್ವಸಿದ್ಧತೆಗಾಗಿ ಮಾತ್ರ. ಇದು ವಕೀಲರ ಸಲಹೆಗೆ ಪರ್ಯಾಯವಲ್ಲ.',
  disclaimerEn:
    'This platform provides general legal information, self-help templates, and case preparation tools only. It is not a substitute for qualified legal counsel.'
} as const;

export const BRAND_ASSETS = {
  primaryLogo: '/assets/logo-primary.png',
  compactIcon: '/assets/icon-compact.png',
  officialSeal: '/assets/seal-official.png',
  altKn: {
    primaryLogo: 'ನ್ಯಾಯ ದೇವತೆ ಮುಖ್ಯ ಬ್ರ್ಯಾಂಡ್ ಲೋಗೋ',
    compactIcon: 'ನ್ಯಾಯ ದೇವತೆ ಐಕಾನ್',
    officialSeal: 'ನ್ಯಾಯ ದೇವತೆ ಅಧಿಕೃತ ಮುದ್ರೆ'
  },
  altEn: {
    primaryLogo: 'NYAYA DEVATE Primary Brand Logo',
    compactIcon: 'NYAYA DEVATE Compact Icon',
    officialSeal: 'NYAYA DEVATE Official Seal'
  }
} as const;

export const EMERGENCY_HELPLINES = [
  { code: '112', kn: 'ತುರ್ತು ಪೊಲೀಸ್', en: 'Emergency Police' },
  { code: '1930', kn: 'ಸೈಬರ್ ವಂಚನೆ', en: 'Cyber Fraud' },
  { code: '181', kn: 'ಮಹಿಳಾ ಸಹಾಯವಾಣಿ', en: 'Women Helpline' },
  { code: '15100', kn: 'ಉಚಿತ ಕಾನೂನು ನೆರವು (NALSA/KSLSA)', en: 'Free Legal Aid (NALSA/KSLSA)' }
] as const;

export const FIVE_QUESTIONS: FiveQuestionItem[] = [
  { id: 1, kn: 'ಕಾನೂನು ಏನು ಹೇಳುತ್ತದೆ?', en: 'What does the law say?' },
  { id: 2, kn: 'ಇದರ ಅಧಿಕೃತ ಮೂಲ ಯಾವುದು?', en: 'Where does this legal information come from?' },
  { id: 3, kn: 'ಇದು ಇಂದಿನ ದಿನಾಂಕ ಮತ್ತು ಪ್ರದೇಶಕ್ಕೆ ಅನ್ವಯಿಸುತ್ತದೆಯೇ?', en: 'Is it current and applicable to my jurisdiction & date?' },
  { id: 4, kn: 'ಹಕ್ಕುಗಳು, ಮಿತಿಗಳು ಮತ್ತು ಪರ್ಯಾಯ ದಾರಿಗಳೇನು?', en: 'What are the rights, risks, limitations & lawful alternatives?' },
  { id: 5, kn: 'ಮುಂದಿನ ಸರಿಯಾದ ಹೆಜ್ಜೆ ಮತ್ತು ಬೇಕಾದ ದಾಖಲೆಗಳೇನು?', en: 'What is the next appropriate step, and what should I prepare?' }
];

export const PHASE1_MODULES = {
  tools: [
    { id: 'bns-converter', kn: 'IPC–BNS ತುಲನಾತ್ಮಕ ಪರಿವರ್ತಕ', en: 'IPC–BNS Substantive Comparator', status: 'planned' },
    { id: 'limitation', kn: 'ಕಾನೂನು ಅವಧಿ ಲೆಕ್ಕಾಚಾರಕ (ವಿನಾಯಿತಿ ಸಹಿತ)', en: 'Limitation Calculator (With Exceptions)', status: 'planned' },
    { id: 'cyber-fraud', kn: 'ಸೈಬರ್ ವಂಚನೆ & ನಕಲಿ ಸಮನ್ಸ್ ಪತ್ತೆ', en: 'Cyber Fraud & Fake Summons Verifier', status: 'planned' },
    { id: 'digital-evidence', kn: 'BSA Sec. 63 ಡಿಜಿಟಲ್ ಸಾಕ್ಷ್ಯ ಚೆಕ್‌ಲಿಸ್ಟ್', en: 'BSA Sec. 63 Digital Evidence Checklist', status: 'planned' },
    { id: 'legal-aid', kn: 'ಉಚಿತ ಕಾನೂನು ನೆರವು ಅರ್ಹತಾ ಪರಿಶೀಲಕ', en: 'Official Free Legal Aid Checker', status: 'planned' }
  ],
  wizards: [
    { id: 'police-bnss', kn: 'ಪೊಲೀಸ್ ದೂರು & SP ಮೇಲ್ಮನವಿ (BNSS)', en: 'Police Complaint & SP Escalation (BNSS)', status: 'planned' },
    { id: 'rti', kn: 'RTI ಅರ್ಜಿ & ಪ್ರಥಮ ಮೇಲ್ಮನವಿ', en: 'RTI Application & First Appeal', status: 'planned' },
    { id: 'consumer', kn: 'ಗ್ರಾಹಕ ದೂರು ಕರಡು (e-Jagriti)', en: 'Consumer Complaint Skeleton (e-Jagriti)', status: 'planned' }
  ]
} as const;