export type StatutoryEntryId =
  | 'bns-converter'
  | 'limitation'
  | 'cyber-fraud'
  | 'digital-evidence'
  | 'legal-aid'
  | 'police-bnss'
  | 'rti'
  | 'consumer'
  | 'ni138'
  | 'ka-property'
  | 'blr-rental'
  | 'wa-exhibit'
  | 'calculators'
  | 'rental-11m'
  | 'cheque-138'
  | 'rti-second-appeal'
  | 'senior-citizen'
  | 'simple-will'
  | 'special-poa'
  | 'money-recovery'
  | 'pauthi-khata';

export interface StatutorySectionItem {
  sectionRef: string;
  headingEn: string;
  headingKn: string;
  summaryEn: string;
  summaryKn: string;
}

export interface StatutoryScheduleBlock {
  titleEn: string;
  titleKn: string;
  pointsEn: string[];
  pointsKn: string[];
}

export interface StatutoryEntry {
  id: StatutoryEntryId;
  actTitleEn: string;
  actTitleKn: string;
  citationBadge: string;
  effectiveNoteEn: string;
  effectiveNoteKn: string;
  officialPortalLabel: string;
  officialDeepUrl: string;
  lastVerifiedDate: string;
  sections: StatutorySectionItem[];
  schedule?: StatutoryScheduleBlock;
}

export const STATUTORY_ENTRIES: Record<StatutoryEntryId, StatutoryEntry> = {
  'bns-converter': {
    id: 'bns-converter',
    actTitleEn: 'Bharatiya Nyaya Sanhita (BNS), 2023 & BNSS, 2023 (Transition Savings)',
    actTitleKn: 'ಭಾರತೀಯ ನ್ಯಾಯ ಸಂಹಿತಾ (BNS), 2023 ಮತ್ತು BNSS, 2023 ಪರಿವರ್ತನಾ ನಿಯಮಗಳು',
    citationBadge: 'BNS 2023 • BNSS Sec. 531 • BSA 2023',
    effectiveNoteEn: 'Effective 01 July 2024 across India; pre-01 July 2024 pending proceedings governed by BNSS Sec. 531 savings.',
    effectiveNoteKn: 'ಜುಲೈ 1, 2024 ರಿಂದ ಭಾರತದಾದ್ಯಂತ ಜಾರಿ; ಅದಕ್ಕೂ ಹಿಂದಿನ ಬಾಕಿ ತನಿಖೆ/ವಿಚಾರಣೆಗಳಿಗೆ BNSS ಸೆಕ್ಷನ್ 531 ಉಳಿತಾಯ ನಿಯಮ ಅನ್ವಯ.',
    officialPortalLabel: 'India Code — BNS, 2023 (Act Page)',
    officialDeepUrl: 'https://indiacode.gov.in/handle/123456789/568022',
    lastVerifiedDate: '2026-12-17',
    sections: [
      {
        sectionRef: 'BNSS Sec. 531(2)(a)',
        headingEn: 'Repeal & Savings for Pending Cases',
        headingKn: 'ಬಾಕಿ ಪ್ರಕರಣಗಳಿಗೆ ಹಳೆಯ CrPC ಮುಂದುವರಿಕೆ',
        summaryEn: 'Any appeal, application, trial, inquiry, or investigation pending immediately before 1 July 2024 continues under the Code of Criminal Procedure, 1973.',
        summaryKn: 'ಜುಲೈ 1, 2024 ಕ್ಕೆ ಮೊದಲು ಬಾಕಿ ಇದ್ದ ತನಿಖೆ, ವಿಚಾರಣೆ ಅಥವಾ ಮೇಲ್ಮನವಿಗಳು ಹಳೆಯ CrPC, 1973 ರ ಅಡಿಯಲ್ಲೇ ಮುಂದುವರಿಯುತ್ತವೆ.'
      },
      {
        sectionRef: 'BNS Sec. 358',
        headingEn: 'Repeal of Indian Penal Code, 1860',
        headingKn: 'IPC, 1860 ರದ್ದತಿ ಮತ್ತು ಹಿಂದಿನ ಅಪರಾಧಗಳ ಹೊಣೆಗಾರಿಕೆ',
        summaryEn: 'Repeals the IPC from 1 July 2024 while preserving liability, penalties, and proceedings for offences committed prior to that date.',
        summaryKn: 'ಜುಲೈ 1, 2024 ರಿಂದ IPC ರದ್ದಾದರೂ, ಅದಕ್ಕೂ ಮೊದಲು ನಡೆದ ಅಪರಾಧಗಳಿಗೆ ಅಂದಿನ ಕಾನೂನಿನಡಿ ಕ್ರಮ ಮುಂದುವರಿಯುತ್ತದೆ.'
      },
      {
        sectionRef: 'BNS Sec. 318 (Old IPC 420)',
        headingEn: 'Cheating & Dishonest Delivery of Property',
        headingKn: 'ವಂಚನೆ (ಹಳೆಯ IPC 420 → ಹೊಸ BNS 318)',
        summaryEn: 'Restructures cheating offences into sub-sections (1)–(4); punishment up to 7 years and fine for dishonest inducement to deliver property.',
        summaryKn: 'ವಂಚನೆ ಅಪರಾಧವನ್ನು BNS ಸೆಕ್ಷನ್ 318(1)–(4) ರಲ್ಲಿ ಮರುಜೋಡಿಸಲಾಗಿದೆ; ಆಸ್ತಿ/ಹಣ ವಂಚನೆಗೆ 7 ವರ್ಷದವರೆಗೆ ಶಿಕ್ಷೆ ಮತ್ತು ದಂಡ.'
      }
    ]
  },

  limitation: {
    id: 'limitation',
    actTitleEn: 'Limitation Act, 1963 (Sections 3, 5 & Schedule Periods)',
    actTitleKn: 'ಕಾಲಮಿತಿ ಕಾಯ್ದೆ (Limitation Act, 1963 — ಸೆಕ್ಷನ್ 3, 5 & ಅನುಸೂಚಿ)',
    citationBadge: 'Limitation Act, 1963 • Sec. 3, 5 & Schedule',
    effectiveNoteEn: 'Central statute governing filing deadlines across civil suits, appeals, and applications; special statutes override where specified.',
    effectiveNoteKn: 'ಸಿವಿಲ್ ದಾವೆ, ಮೇಲ್ಮನವಿ ಮತ್ತು ಅರ್ಜಿಗಳ ಕಾಲಮಿತಿಯನ್ನು ನಿಗದಿಪಡಿಸುವ ಕೇಂದ್ರೀಯ ಕಾಯ್ದೆ (ವಿಶೇಷ ಕಾಯ್ದೆಗಳಲ್ಲಿ ಪ್ರತ್ಯೇಕ ಗಡುವಿದ್ದರೆ ಅದು ಅನ್ವಯ).',
    officialPortalLabel: 'India Code — Limitation Act, 1963',
    officialDeepUrl: 'https://indiacode.gov.in/handle/123456789/549125',
    lastVerifiedDate: '2026-12-17',
    sections: [
      {
        sectionRef: 'Sec. 3',
        headingEn: 'Bar of Limitation (Mandatory Dismissal)',
        headingKn: 'ಕಾಲಮಿತಿ ಮೀರಿದ ದಾವೆಯ ವಜಾ',
        summaryEn: 'Every suit, appeal, or application made after the prescribed period shall be dismissed, even if limitation has not been set up as a defence.',
        summaryKn: 'ನಿಗದಿತ ಕಾಲಮಿತಿ ಮೀರಿದ ನಂತರ ಸಲ್ಲಿಸಿದ ದಾವೆ ಅಥವಾ ಮೇಲ್ಮನವಿಯನ್ನು ಎದುರುದಾರರು ಆಕ್ಷೇಪಿಸದಿದ್ದರೂ ನ್ಯಾಯಾಲಯ ವಜಾಗೊಳಿಸುತ್ತದೆ.'
      },
      {
        sectionRef: 'Sec. 5',
        headingEn: 'Extension of Prescribed Period (Appeals & Applications)',
        headingKn: 'ಸಮರ್ಥ ಕಾರಣಕ್ಕೆ ವಿಳಂಬ ಮನ್ನಾ (Condonation of Delay)',
        summaryEn: 'Applies to appeals and certain applications (NOT original civil suits) if the appellant satisfies the court of "sufficient cause" for the delay.',
        summaryKn: 'ಮೇಲ್ಮನವಿ ಮತ್ತು ನಿರ್ದಿಷ್ಟ ಅರ್ಜಿಗಳಿಗೆ (ಮೂಲ ಸಿವಿಲ್ ದಾವೆಗೆ ಅಲ್ಲ) ಸಮರ್ಥ ಕಾರಣ ತೋರಿಸಿದರೆ ನ್ಯಾಯಾಲಯದ ವಿವೇಚನೆಯಂತೆ ವಿಳಂಬ ಮನ್ನಾ ಸಾಧ್ಯ.'
      },
      {
        sectionRef: 'Sec. 12',
        headingEn: 'Exclusion of Time in Legal Proceedings',
        headingKn: 'ಪ್ರಮಾಣೀಕೃತ ಪ್ರತಿ ಪಡೆಯಲು ತಗುಲಿದ ಸಮಯ ವಿನಾಯಿತಿ',
        summaryEn: 'Excludes the starting day and the time strictly requisite for obtaining a certified copy of the decree, sentence, or order appealed from.',
        summaryKn: 'ಆದೇಶದ ಪ್ರಮಾಣೀಕೃತ ಪ್ರತಿ (Certified Copy) ಪಡೆಯಲು ತಗುಲಿದ ಅಧಿಕೃತ ದಿನಗಳನ್ನು ಮೇಲ್ಮನವಿ ಕಾಲಮಿತಿಯಿಂದ ಕಳೆಯಲಾಗುತ್ತದೆ.'
      }
    ]
  },

  'cyber-fraud': {
    id: 'cyber-fraud',
    actTitleEn: 'Information Technology Act, 2000 & BNS, 2023 (Cyber Financial Fraud)',
    actTitleKn: 'ಮಾಹಿತಿ ತಂತ್ರಜ್ಞಾನ ಕಾಯ್ದೆ, 2000 ಮತ್ತು BNS, 2023 (ಸೈಬರ್ ವಂಚನೆ)',
    citationBadge: 'IT Act Sec. 66C, 66D • BNS Sec. 318 • 1930',
    effectiveNoteEn: 'National Cyber Crime Reporting Portal & 1930 Citizen Financial Cyber Fraud Reporting System operate 24×7 across India.',
    effectiveNoteKn: 'ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಕ್ರೈಂ ಪೋರ್ಟಲ್ ಮತ್ತು 1930 ಸಹಾಯವಾಣಿ ಭಾರತದಾದ್ಯಂತ 24×7 ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ.',
    officialPortalLabel: 'cybercrime.gov.in — Official Reporting Portal',
    officialDeepUrl: 'https://cybercrime.gov.in',
    lastVerifiedDate: '2026-12-17',
    sections: [
      {
        sectionRef: 'IT Act Sec. 66C',
        headingEn: 'Punishment for Identity Theft',
        headingKn: 'ಗುರುತು/ಪಾಸ್‌ವರ್ಡ್ ಕಳ್ಳತನಕ್ಕೆ ಶಿಕ್ಷೆ',
        summaryEn: 'Fraudulent or dishonest use of another person’s electronic signature, password, OTP, or unique identification feature (up to 3 years & fine up to ₹1 lakh).',
        summaryKn: 'ಇನ್ನೊಬ್ಬರ OTP, ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ ಡಿಜಿಟಲ್ ಗುರುತನ್ನು ವಂಚನೆಯಿಂದ ಬಳಸಿದರೆ 3 ವರ್ಷದವರೆಗೆ ಜೈಲು ಮತ್ತು ₹1 ಲಕ್ಷದವರೆಗೆ ದಂಡ.'
      },
      {
        sectionRef: 'IT Act Sec. 66D',
        headingEn: 'Cheating by Personation Using Computer Resource',
        headingKn: 'ಕಂಪ್ಯೂಟರ್/ಫೋನ್ ಮೂಲಕ ವೇಷಧಾರಿ ವಂಚನೆ',
        summaryEn: 'Covers fake police/CBI/ED/customs callers ("Digital Arrest" impersonation) cheating via phone or video calls (up to 3 years & fine up to ₹1 lakh).',
        summaryKn: 'ಪೊಲೀಸ್/CBI/ED/ಕೋರ್ಟ್ ಹೆಸರಿನಲ್ಲಿ ನಕಲಿ ಕರೆ ಅಥವಾ ವಿಡಿಯೋ ಕರೆ ("ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್") ಮಾಡಿ ವಂಚಿಸುವುದಕ್ಕೆ 3 ವರ್ಷದವರೆಗೆ ಶಿಕ್ಷೆ.'
      },
      {
        sectionRef: 'BNSS Sec. 106 & 107',
        headingEn: 'Freezing / Attachment of Proceeds of Crime',
        headingKn: 'ವಂಚನೆಯ ಹಣದ ಬ್ಯಾಂಕ್ ಖಾತೆ ತಡೆಹಿಡಿಯುವ ಅಧಿಕಾರ',
        summaryEn: 'Empowers police during investigation to freeze suspected accounts and seek Magistrate attachment of proceeds of crime when reported promptly.',
        summaryKn: 'ತಕ್ಷಣ 1930/ಠಾಣೆಗೆ ವರದಿ ಮಾಡಿದಾಗ ವಂಚನೆ ಹಣ ಜಮೆಯಾದ ಖಾತೆಯನ್ನು ತಡೆಹಿಡಿಯಲು (Freeze) ಪೊಲೀಸರಿಗೆ ಕಾನೂನು ಅಧಿಕಾರವಿದೆ.'
      }
    ]
  },

  'digital-evidence': {
    id: 'digital-evidence',
    actTitleEn: 'Bharatiya Sakshya Adhiniyam (BSA), 2023 — Section 63 & Schedule',
    actTitleKn: 'ಭಾರತೀಯ ಸಾಕ್ಷ್ಯ ಅಧಿನಿಯಮ (BSA), 2023 — ಸೆಕ್ಷನ್ 63 ಮತ್ತು ಅನುಸೂಚಿ',
    citationBadge: 'BSA 2023 Sec. 63(1)–(4) • Schedule Part A & B',
    effectiveNoteEn: 'Effective 01 July 2024; replaces Sec. 65B of the Indian Evidence Act, 1872 and introduces statutory Schedule Part A & Part B.',
    effectiveNoteKn: 'ಜುಲೈ 1, 2024 ರಿಂದ ಜಾರಿ; ಹಳೆಯ IEA ಸೆಕ್ಷನ್ 65B ಬದಲಿಗೆ BSA ಸೆಕ್ಷನ್ 63 ಮತ್ತು ಕಡ್ಡಾಯ Schedule Part A & Part B ಬಂದಿವೆ.',
    officialPortalLabel: 'India Code — BSA, 2023 (Act Page)',
    officialDeepUrl: 'https://indiacode.gov.in/handle/123456789/496549',
    lastVerifiedDate: '2026-12-17',
    sections: [
      {
        sectionRef: 'BSA Sec. 63(1) & (2)',
        headingEn: 'Admissibility of Electronic Records & Conditions',
        headingKn: 'ವಿದ್ಯುನ್ಮಾನ ದಾಖಲೆಗಳ ಸ್ವೀಕಾರಾರ್ಹತೆ ಮತ್ತು ಷರತ್ತುಗಳು',
        summaryEn: 'Information in an electronic record printed on paper or copied to optical/magnetic/semiconductor media is admissible if produced from a regularly used, properly operating device.',
        summaryKn: 'ಸಾಮಾನ್ಯ ಬಳಕೆಯಲ್ಲಿದ್ದ ಮತ್ತು ಸರಿಯಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತಿದ್ದ ಸಾಧನದಿಂದ ಪಡೆದ ಪ್ರಿಂಟ್/ನಕಲು ವಿದ್ಯುನ್ಮಾನ ದಾಖಲೆಯು ಷರತ್ತುಬದ್ಧವಾಗಿ ಸಾಕ್ಷ್ಯವಾಗುತ್ತದೆ.'
      },
      {
        sectionRef: 'BSA Sec. 63(4)',
        headingEn: 'Mandatory Statutory Certificate (Schedule Format)',
        headingKn: 'ಕಡ್ಡಾಯ ಶಾಸನಬದ್ಧ ಪ್ರಮಾಣಪತ್ರ (Schedule ಮಾದರಿ)',
        summaryEn: 'Requires a certificate submitted along with the electronic record in the Schedule format identifying the record, describing the device, and signed by both the person in charge (Part A) and an expert (Part B).',
        summaryKn: 'ವಿದ್ಯುನ್ಮಾನ ದಾಖಲೆಯ ಜೊತೆಗೆ ಅನುಸೂಚಿ ಮಾದರಿಯಲ್ಲಿ ಸಾಧನದ ನಿಯಂತ್ರಕರು (Part A) ಮತ್ತು ತಜ್ಞರು (Part B) ಸಹಿ ಮಾಡಿದ ಪ್ರಮಾಣಪತ್ರ ಸಲ್ಲಿಸಬೇಕು.'
      }
    ],
    schedule: {
      titleEn: 'BSA, 2023 Schedule — Statutory Certificate Structure (Sec. 63(4)(c))',
      titleKn: 'BSA, 2023 ಅನುಸೂಚಿ (Schedule) — ಪ್ರಮಾಣಪತ್ರದ ಎರಡು ಕಡ್ಡಾಯ ಭಾಗಗಳು',
      pointsEn: [
        'PART A (Filled by the Party / Person in Lawful Control of Device): Full name & details of declarant, device description (Make, Model, OS, Serial/IMEI), confirmation that the device operated properly during the relevant period, and declaration that the printout/copy is an exact reproduction.',
        'PART B (Filled by an Expert): Expert’s name & credentials, confirmation that the electronic record was produced from the specified device/system, exact Hash Value (e.g., SHA-256 / MD5) and hash algorithm used, plus signature, date & place.',
        'Important Caveat: Generating a SHA-256 hash locally proves file integrity only — it NEVER substitutes for a properly executed Part A & Part B certificate or court scrutiny.'
      ],
      pointsKn: [
        'ಭಾಗ A (Part A — ಸಾಧನದ ನಿಯಂತ್ರಕರ ಘೋಷಣೆ): ಅರ್ಜಿದಾರರ ಹೆಸರು, ಮೂಲ ಫೋನ್/ಕಂಪ್ಯೂಟರ್ ವಿವರ (ಮಾಡೆಲ್, ಸೀರಿಯಲ್/IMEI), ಸಂಬಂಧಿತ ಅವಧಿಯಲ್ಲಿ ಸಾಧನ ಸರಿಯಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತಿತ್ತು ಎಂಬ ದೃಢೀಕರಣ, ಹಾಗೂ ನಕಲು ಮೂಲಕ್ಕೆ ನಿಖರವಾಗಿ ಹೊಂದುತ್ತದೆ ಎಂಬ ಸಹಿ.',
        'ಭಾಗ B (Part B — ತಜ್ಞರ ದೃಢೀಕರಣ): ತಜ್ಞರ ಹೆಸರು ಮತ್ತು ಅರ್ಹತೆ, ನಿರ್ದಿಷ್ಟ ಸಾಧನದಿಂದ ದಾಖಲೆ ಪಡೆದಿರುವ ದೃಢೀಕರಣ, ಬಳಸಿದ ಹ್ಯಾಶ್ ಅಲ್ಗಾರಿದಮ್ (ಉದಾ: SHA-256) ಮತ್ತು ನಿಖರ ಹ್ಯಾಶ್ ಮೌಲ್ಯ, ದಿನಾಂಕ ಹಾಗೂ ಸಹಿ.',
        'ಮುಖ್ಯ ಎಚ್ಚರಿಕೆ: ಬ್ರೌಸರ್‌ನಲ್ಲಿ ತೆಗೆದ SHA-256 ಹ್ಯಾಶ್ ಕೇವಲ ಫೈಲ್ ಬದಲಾಗಿಲ್ಲ ಎಂಬುದನ್ನು ತೋರಿಸುತ್ತದೆ — ಅದು ಒಂದೇ ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಸ್ವಯಂಚಾಲಿತ ಸ್ವೀಕಾರಾರ್ಹತೆ ನೀಡುವುದಿಲ್ಲ.'
      ]
    }
  },

  'legal-aid': {
    id: 'legal-aid',
    actTitleEn: 'Legal Services Authorities Act, 1987 (Sec. 12) & Constitution Art. 39A',
    actTitleKn: 'ಕಾನೂನು ಸೇವಾ ಪ್ರಾಧಿಕಾರಗಳ ಕಾಯ್ದೆ, 1987 (ಸೆಕ್ಷನ್ 12) & ಸಂವಿಧಾನ ವಿಧಿ 39A',
    citationBadge: 'LSA Act Sec. 12 • Art. 39A • KSLSA ₹3 Lakh',
    effectiveNoteEn: 'Karnataka State Legal Services Authority (KSLSA) provides free legal services via TLSC / DLSA / HCLSC; Helpline 15100.',
    effectiveNoteKn: 'ಕರ್ನಾಟಕ ರಾಜ್ಯ ಕಾನೂನು ಸೇವಾ ಪ್ರಾಧಿಕಾರ (KSLSA) ಮೂಲಕ ತಾಲೂಕು, ಜಿಲ್ಲಾ ಮತ್ತು ಹೈಕೋರ್ಟ್ ಮಟ್ಟದಲ್ಲಿ ಉಚಿತ ಕಾನೂನು ಸೇವೆ ಲಭ್ಯ (ಸಹಾಯವಾಣಿ: 15100).',
    officialPortalLabel: 'KSLSA Karnataka Official Portal',
    officialDeepUrl: 'https://karnataka.nalsa.gov.in/',
    lastVerifiedDate: '2026-12-17',
    sections: [
      {
        sectionRef: 'Sec. 12(a)–(g)',
        headingEn: 'Automatic Eligibility Categories (Regardless of Income)',
        headingKn: 'ಆದಾಯ ಮಿತಿ ಇಲ್ಲದೆ ನೇರ ಅರ್ಹತೆ ಪಡೆಯುವ ವರ್ಗಗಳು',
        summaryEn: 'Members of SC/ST, women and children, persons with disability, victims of trafficking/mass disaster/ethnic violence, industrial workmen, and persons in custody.',
        summaryKn: 'SC/ST ಸಮುದಾಯದವರು, ಮಹಿಳೆಯರು, ಮಕ್ಕಳು, ವಿಕಲಚೇತನರು, ವಿಪತ್ತು/ಹಿಂಸಾಚಾರ ಸಂತ್ರಸ್ತರು, ಕೈಗಾರಿಕಾ ಕಾರ್ಮಿಕರು ಮತ್ತು ನ್ಯಾಯಾಂಗ ಬಂಧನದಲ್ಲಿರುವವರು.'
      },
      {
        sectionRef: 'Sec. 12(h)',
        headingEn: 'Income-Based Eligibility (Karnataka ₹3,00,000 Limit)',
        headingKn: 'ಆದಾಯ ಆಧಾರಿತ ಅರ್ಹತೆ (ಕರ್ನಾಟಕದಲ್ಲಿ ವಾರ್ಷಿಕ ₹3 ಲಕ್ಷ ಮಿತಿ)',
        summaryEn: 'Any citizen whose annual income is below the State-notified threshold (₹3,00,000 in Karnataka for subordinate courts/High Court; ₹5,00,000 for Supreme Court).',
        summaryKn: 'ಕರ್ನಾಟಕದಲ್ಲಿ ವಾರ್ಷಿಕ ಆದಾಯ ₹3,00,000 ಕ್ಕಿಂತ ಕಡಿಮೆ ಇರುವ ಎಲ್ಲಾ ನಾಗರಿಕರು (ಸುಪ್ರೀಂ ಕೋರ್ಟ್ ಪ್ರಕರಣಗಳಿಗೆ ₹5,00,000) ಉಚಿತ ಕಾನೂನು ನೆರವಿಗೆ ಅರ್ಹರು.'
      },
      {
        sectionRef: 'Sec. 19–22E',
        headingEn: 'Lok Adalat & Permanent Lok Adalat',
        headingKn: 'ಲೋಕ ಅದಾಲತ್ ಮತ್ತು ಶಾಶ್ವತ ಲೋಕ ಅದಾಲತ್',
        summaryEn: 'Provides zero-court-fee settlement with an award having the force of a civil court decree, including pre-litigation conciliation.',
        summaryKn: 'ನ್ಯಾಯಾಲಯ ಶುಲ್ಕವಿಲ್ಲದೆ ರಾಜಿ ತೀರ್ಮಾನ; ಲೋಕ ಅದಾಲತ್ ಆದೇಶಕ್ಕೆ ಸಿವಿಲ್ ನ್ಯಾಯಾಲಯದ ಡಿಕ್ರಿ ಸಮಾನ ಕಾನೂನು ಮಾನ್ಯತೆ ಇರುತ್ತದೆ.'
      }
    ]
  },

  'police-bnss': {
    id: 'police-bnss',
    actTitleEn: 'Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023 — Sections 173 & 175',
    actTitleKn: 'ಭಾರತೀಯ ನಾಗರಿಕ ಸುರಕ್ಷಾ ಸಂಹಿತಾ (BNSS), 2023 — ಸೆಕ್ಷನ್ 173 & 175',
    citationBadge: 'BNSS Sec. 173(1), 173(4) & 175(3)',
    effectiveNoteEn: 'Effective 01 July 2024; replaces CrPC Sec. 154 & Sec. 156(3) and explicitly codifies Zero FIR and e-FIR.',
    effectiveNoteKn: 'ಜುಲೈ 1, 2024 ರಿಂದ ಜಾರಿ; ಹಳೆಯ CrPC 154 / 156(3) ಬದಲಿಗೆ Zero FIR, e-FIR ಮತ್ತು SP ಮೇಲ್ಮನವಿ ಕ್ರಮಗಳನ್ನು ಸ್ಪಷ್ಟಪಡಿಸಿದೆ.',
    officialPortalLabel: 'India Code — BNSS, 2023 (Act Page)',
    officialDeepUrl: 'https://indiacode.gov.in/handle/123456789/568091',
    lastVerifiedDate: '2026-12-17',
    sections: [
      {
        sectionRef: 'BNSS Sec. 173(1)',
        headingEn: 'FIR, Zero FIR & Electronic Communication (e-FIR)',
        headingKn: 'FIR, Zero FIR ಮತ್ತು ವಿದ್ಯುನ್ಮಾನ ದೂರು (e-FIR)',
        summaryEn: 'Information of a cognizable offence can be given orally or electronically irrespective of territorial jurisdiction (Zero FIR); electronic complaints must be signed within 3 days to be taken on record.',
        summaryKn: 'ಗಂಭೀರ ಅಪರಾಧದ ಮಾಹಿತಿಯನ್ನು ಯಾವುದೇ ಠಾಣೆಯಲ್ಲಿ (Zero FIR) ಅಥವಾ ಆನ್‌ಲೈನ್ ಮೂಲಕ ನೀಡಬಹುದು; ಇ-ದೂರಿಗೆ 3 ದಿನದೊಳಗೆ ಸಹಿ ಹಾಕಬೇಕು.'
      },
      {
        sectionRef: 'BNSS Sec. 173(2)',
        headingEn: 'Mandatory Free Copy of FIR',
        headingKn: 'FIR ನ ಉಚಿತ ಪ್ರತಿ ಪಡೆಯುವ ಹಕ್ಕು',
        summaryEn: 'A copy of the recorded FIR shall be given forthwith, free of cost, to the informant or the victim.',
        summaryKn: 'ದಾಖಲಾದ FIR ನ ಪ್ರತಿಯನ್ನು ದೂರುದಾರರಿಗೆ ಅಥವಾ ಸಂತ್ರಸ್ತರಿಗೆ ತಕ್ಷಣವೇ ಉಚಿತವಾಗಿ ನೀಡುವುದು ಕಡ್ಡಾಯ.'
      },
      {
        sectionRef: 'BNSS Sec. 173(4) & 175(3)',
        headingEn: 'SP/DCP Escalation & Magistrate Remedy',
        headingKn: 'SP/DCP ಲಿಖಿತ ಮೇಲ್ಮನವಿ ಮತ್ತು ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ಅರ್ಜಿ',
        summaryEn: 'If SHO refuses FIR, send the substance of information in writing by post to the Superintendent of Police (Sec. 173(4)); if still not registered, approach the Magistrate supported by affidavit (Sec. 175(3)).',
        summaryKn: 'SHO ನಿರಾಕರಿಸಿದರೆ SP/DCP ಗೆ ಅಂಚೆ ಮೂಲಕ ಲಿಖಿತ ದೂರು ಕಳುಹಿಸಿ (Sec. 173(4)); ಕ್ರಮವಾಗದಿದ್ದರೆ ಅಫಿಡವಿಟ್ ಸಹಿತ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ನ್ಯಾಯಾಲಯವನ್ನು ಸಂಪರ್ಕಿಸಬಹುದು (Sec. 175(3)).'
      }
    ]
  },

  rti: {
    id: 'rti',
    actTitleEn: 'Right to Information Act, 2005 — Sections 6, 7, 8 & 19',
    actTitleKn: 'ಮಾಹಿತಿ ಹಕ್ಕು ಕಾಯ್ದೆ, 2005 — ಸೆಕ್ಷನ್ 6, 7, 8 ಮತ್ತು 19',
    citationBadge: 'RTI Act, 2005 • Sec. 6, 7, 8 & 19(1)',
    effectiveNoteEn: 'Applies to Central & Karnataka Public Authorities; Karnataka online portal: rtionline.karnataka.gov.in.',
    effectiveNoteKn: 'ಕೇಂದ್ರ ಮತ್ತು ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಎಲ್ಲಾ ಸಾರ್ವಜನಿಕ ಪ್ರಾಧಿಕಾರಗಳಿಗೆ ಅನ್ವಯ (ಕರ್ನಾಟಕ ಆನ್‌ಲೈನ್ ಪೋರ್ಟಲ್ ಲಭ್ಯ).',
    officialPortalLabel: 'Karnataka RTI Online Portal',
    officialDeepUrl: 'https://rtionline.karnataka.gov.in',
    lastVerifiedDate: '2026-12-17',
    sections: [
      {
        sectionRef: 'RTI Sec. 6(1)–(3)',
        headingEn: 'Request for Information & Transfer Within 5 Days',
        headingKn: 'ಮಾಹಿತಿ ಅರ್ಜಿ ಮತ್ತು 5 ದಿನದೊಳಗೆ ವರ್ಗಾವಣೆ',
        summaryEn: 'Citizen need not give any reason for requesting information; if sent to the wrong authority, the PIO must transfer it to the concerned authority within 5 days.',
        summaryKn: 'ಮಾಹಿತಿ ಏಕೆ ಬೇಕು ಎಂದು ಕಾರಣ ಹೇಳುವ ಅಗತ್ಯವಿಲ್ಲ; ಬೇರೆ ಇಲಾಖೆಗೆ ಸೇರಿದ ವಿಷಯವಾದರೆ PIO ಅದನ್ನು 5 ದಿನದೊಳಗೆ ಸಂಬಂಧಿತ ಇಲಾಖೆಗೆ ವರ್ಗಾಯಿಸಬೇಕು.'
      },
      {
        sectionRef: 'RTI Sec. 7(1) & 7(5)',
        headingEn: '30-Day Reply Window (48 Hours Life/Liberty) & BPL Waiver',
        headingKn: '30 ದಿನಗಳ ಗಡುವು (48 ಗಂಟೆ ಜೀವ/ಸ್ವಾತಂತ್ರ್ಯ) & BPL ಉಚಿತ',
        summaryEn: 'PIO must reply within 30 days (48 hours if life or liberty is affected). No fee is payable by persons below the poverty line (BPL).',
        summaryKn: 'PIO 30 ದಿನದೊಳಗೆ (ಜೀವ/ಸ್ವಾತಂತ್ರ್ಯದ ವಿಷಯವಾದರೆ 48 ಗಂಟೆ) ಉತ್ತರ ನೀಡಬೇಕು; BPL ಕಾರ್ಡ್‌ದಾರರಿಗೆ ಶುಲ್ಕ ವಿನಾಯಿತಿ ಇದೆ.'
      },
      {
        sectionRef: 'RTI Sec. 8 & Sec. 19(1)',
        headingEn: 'Statutory Exemptions & 30-Day First Appeal',
        headingKn: 'ಕಾನೂನು ವಿನಾಯಿತಿಗಳು (Sec. 8) & ಪ್ರಥಮ ಮೇಲ್ಮನವಿ (Sec. 19)',
        summaryEn: 'Certain categories (national security, cabinet papers, unwarranted invasion of personal privacy) are exempt under Sec. 8. First Appeal lies within 30 days of refusal or expiry of 30-day period.',
        summaryKn: 'ರಾಷ್ಟ್ರೀಯ ಭದ್ರತೆ ಮತ್ತು ಮೂರನೇ ವ್ಯಕ್ತಿಯ ಖಾಸಗಿ ಮಾಹಿತಿಗೆ Sec. 8 ವಿನಾಯಿತಿ ಇದೆ. ಉತ್ತರ ಬಾರದಿದ್ದರೆ ಅಥವಾ ತಿರಸ್ಕರಿಸಿದರೆ 30 ದಿನದೊಳಗೆ ಪ್ರಥಮ ಮೇಲ್ಮನವಿ ಸಲ್ಲಿಸಬಹುದು.'
      }
    ]
  },

  consumer: {
    id: 'consumer',
    actTitleEn: 'Consumer Protection Act, 2019 — Sections 34, 35, 47, 58 & 69',
    actTitleKn: 'ಗ್ರಾಹಕ ಸಂರಕ್ಷಣಾ ಕಾಯ್ದೆ, 2019 — ಸೆಕ್ಷನ್ 34, 35, 47, 58 & 69',
    citationBadge: 'CPA 2019 • Sec. 34, 35 & 69 • e-Jagriti',
    effectiveNoteEn: 'Pecuniary limits revised via 2021 Rules: District ≤ ₹50 Lakh, State > ₹50 Lakh to ₹2 Crore, National > ₹2 Crore (based on consideration paid).',
    effectiveNoteKn: '2021 ರ ನಿಯಮದಂತೆ ಪಾವತಿಸಿದ ಮೊತ್ತದ ಆಧಾರದ ಮೇಲೆ: ಜಿಲ್ಲಾ ಆಯೋಗ ₹50 ಲಕ್ಷದವರೆಗೆ, ರಾಜ್ಯ ₹50 ಲಕ್ಷ–₹2 ಕೋಟಿ, ರಾಷ್ಟ್ರೀಯ ₹2 ಕೋಟಿಗಿಂತ ಹೆಚ್ಚು.',
    officialPortalLabel: 'e-Jagriti Official Consumer Portal',
    officialDeepUrl: 'https://e-jagriti.gov.in',
    lastVerifiedDate: '2026-12-17',
    sections: [
      {
        sectionRef: 'CPA Sec. 34(2)',
        headingEn: 'File Where Consumer Resides or Works',
        headingKn: 'ಗ್ರಾಹಕರು ವಾಸಿಸುವ ಜಿಲ್ಲೆಯಲ್ಲೇ ದೂರು ಸಲ್ಲಿಸುವ ಹಕ್ಕು',
        summaryEn: 'A complaint can be filed before the District Commission where the complainant resides or personally works for gain — including for e-commerce disputes.',
        summaryKn: 'ಆನ್‌ಲೈನ್ ಕಂಪನಿ ಬೇರೆ ರಾಜ್ಯದಲ್ಲಿದ್ದರೂ, ಗ್ರಾಹಕರು ತಾವು ವಾಸಿಸುವ ಅಥವಾ ಕೆಲಸ ಮಾಡುವ ಜಿಲ್ಲಾ ಆಯೋಗದಲ್ಲೇ ದೂರು ಸಲ್ಲಿಸಬಹುದು.'
      },
      {
        sectionRef: 'CPA Sec. 35 & Fee Rules',
        headingEn: 'Filing Fee Slab (₹0 up to ₹5 Lakh)',
        headingKn: 'ಅರ್ಜಿ ಶುಲ್ಕ ವಿನಾಯಿತಿ (₹5 ಲಕ್ಷದವರೆಗೆ ₹0 ಶುಲ್ಕ)',
        summaryEn: 'Under Consumer Protection Rules, complaints where value of goods/services paid is up to ₹5,00,000 attract zero filing fee.',
        summaryKn: 'ಪಾವತಿಸಿದ ವಸ್ತು/ಸೇವೆಯ ಮೌಲ್ಯ ₹5,00,000 ವರೆಗೆ ಇದ್ದರೆ ಗ್ರಾಹಕ ಆಯೋಗದಲ್ಲಿ ಯಾವುದೇ ಅರ್ಜಿ ಶುಲ್ಕ (₹0) ಇರುವುದಿಲ್ಲ.'
      },
      {
        sectionRef: 'CPA Sec. 69',
        headingEn: '2-Year Limitation Period',
        headingKn: '2 ವರ್ಷಗಳ ಕಾಲಮಿತಿ',
        summaryEn: 'Commission shall not admit a complaint unless filed within 2 years from the date on which the cause of action arose, unless sufficient cause for delay is recorded.',
        summaryKn: 'ದಾವೆ ಹಕ್ಕು ಹುಟ್ಟಿದ 2 ವರ್ಷದೊಳಗೆ ದೂರು ಸಲ್ಲಿಸಬೇಕು; ವಿಳಂಬಕ್ಕೆ ಬಲವಾದ ಕಾರಣವಿದ್ದರೆ ಮಾತ್ರ ಆಯೋಗ ಪರಿಗಣಿಸಬಹುದು.'
      }
    ]
  },

  ni138: {
    id: 'ni138',
    actTitleEn: 'Negotiable Instruments Act, 1881 — Sections 138, 142, 143A & 147',
    actTitleKn: 'ನೆಗೋಷಿಯಬಲ್ ಇನ್‌ಸ್ಟ್ರುಮೆಂಟ್ಸ್ ಕಾಯ್ದೆ, 1881 — ಸೆಕ್ಷನ್ 138, 142, 143A & 147',
    citationBadge: 'NI Act Sec. 138, 142(1)(b), 142(2), 143A & 147',
    effectiveNoteEn: 'Special central statute continuing post-1 July 2024; RBI cheque validity period is 3 months from date of cheque.',
    effectiveNoteKn: 'ವಿಶೇಷ ಕೇಂದ್ರೀಯ ಕಾಯ್ದೆ (ಜುಲೈ 1, 2024 ನಂತರವೂ ಜಾರಿ); RBI ಸುತ್ತೋಲೆ ಪ್ರಕಾರ ಚೆಕ್ ಮಾನ್ಯತೆ 3 ತಿಂಗಳು.',
    officialPortalLabel: 'India Code — NI Act, 1881 (Act Page)',
    officialDeepUrl: 'https://indiacode.gov.in/handle/123456789/548923',
    lastVerifiedDate: '2026-12-17',
    sections: [
      {
        sectionRef: 'NI Act Sec. 138 Provisos (a)–(c)',
        headingEn: 'Three Mandatory Pre-Conditions',
        headingKn: '3 ಕಡ್ಡಾಯ ಪೂರ್ವ-ಷರತ್ತುಗಳು',
        summaryEn: '(a) Presentation within 3 months of cheque date; (b) Written demand notice within 30 days of bank return memo; (c) Drawer fails to pay within 15 days of receipt of notice.',
        summaryKn: '(a) ಚೆಕ್ ದಿನಾಂಕದಿಂದ 3 ತಿಂಗಳೊಳಗೆ ಬ್ಯಾಂಕ್ ಹಾಜರಾತಿ; (b) ರಿಟರ್ನ್ ಮೆಮೊದಿಂದ 30 ದಿನದೊಳಗೆ ಲಿಖಿತ ನೋಟಿಸ್; (c) ನೋಟಿಸ್ ಸಿಕ್ಕ 15 ದಿನದೊಳಗೆ ಪಾವತಿ ವಿಫಲ.'
      },
      {
        sectionRef: 'NI Act Sec. 142(1)(b) & 142(2)',
        headingEn: '1-Month Filing Window & Payee Bank Jurisdiction',
        headingKn: '1 ತಿಂಗಳ ದೂರು ಗಡುವು ಮತ್ತು ನ್ಯಾಯಾಲಯದ ವ್ಯಾಪ್ತಿ',
        summaryEn: 'Complaint must be filed within 1 month from the 16th day (cause of action) before the Magistrate having jurisdiction over the branch where the payee maintains the collection account.',
        summaryKn: '15 ದಿನ ಮುಗಿದ ಮರುದಿನದಿಂದ (16ನೇ ದಿನ) 1 ತಿಂಗಳೊಳಗೆ ನಿಮ್ಮ (Payee) ಬ್ಯಾಂಕ್ ಶಾಖೆಯ ವ್ಯಾಪ್ತಿಯ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ನ್ಯಾಯಾಲಯದಲ್ಲಿ ದೂರು ಸಲ್ಲಿಸಬೇಕು.'
      },
      {
        sectionRef: 'NI Act Sec. 143A & Sec. 147',
        headingEn: 'Interim Compensation (Up to 20%) & Compounding',
        headingKn: 'ಮಧ್ಯಂತರ ಪರಿಹಾರ (20% ವರೆಗೆ) ಮತ್ತು ರಾಜಿ (Sec. 147)',
        summaryEn: 'Court may discretionarily direct up to 20% interim compensation under Sec. 143A; every offence under the Act is compoundable (settleable via Lok Adalat/mediation) under Sec. 147.',
        summaryKn: 'Sec. 143A ಅಡಿ ನ್ಯಾಯಾಲಯ ವಿವೇಚನೆಯಂತೆ 20% ವರೆಗೆ ಮಧ್ಯಂತರ ಪರಿಹಾರ ನೀಡಬಹುದು; Sec. 147 ಅಡಿ ಯಾವುದೇ ಹಂತದಲ್ಲಿ ರಾಜಿ/ಲೋಕ ಅದಾಲತ್ ಸಾಧ್ಯ.'
      }
    ]
  },

  'ka-property': {
    id: 'ka-property',
    actTitleEn: 'Karnataka Land Revenue Act, 1964 • Registration Act, 1908 • PTCL Act, 1978',
    actTitleKn: 'ಕರ್ನಾಟಕ ಭೂ ಕಂದಾಯ ಕಾಯ್ದೆ 1964 • ನೋಂದಣಿ ಕಾಯ್ದೆ 1908 • PTCL ಕಾಯ್ದೆ 1978',
    citationBadge: 'KLR Act Sec. 95, 133, 136 • Reg. Act Sec. 17 • PTCL',
    effectiveNoteEn: 'Applies to Karnataka properties verified across Bhoomi, Kaveri 2.0, BBMP/GBA e-Aasthi, ULB e-Aasthi, and RDPR e-Swathu.',
    effectiveNoteKn: 'ಕರ್ನಾಟಕದ ಭೂಮಿ, ಕಾವೇರಿ 2.0, BBMP/GBA e-Aasthi, ULB e-Aasthi ಮತ್ತು RDPR e-Swathu ದಾಖಲೆಗಳಿಗೆ ಅನ್ವಯಿಸುತ್ತದೆ.',
    officialPortalLabel: 'Bhoomi Karnataka Official Portal',
    officialDeepUrl: 'https://landrecords.karnataka.gov.in',
    lastVerifiedDate: '2026-12-17',
    sections: [
      {
        sectionRef: 'Registration Act Sec. 17',
        headingEn: 'Mandatory Registration of Conveyance Deeds',
        headingKn: 'ಸ್ಥಿರಾಸ್ತಿ ವರ್ಗಾವಣೆ ಪತ್ರಗಳ ಕಡ್ಡಾಯ ನೋಂದಣಿ',
        summaryEn: 'Title to immovable property valued at ₹100 or more passes only through a duly stamped and registered instrument (Sale, Gift, Partition, Release Deed) — not Khata or unregistered GPA.',
        summaryKn: 'ಸ್ಥಿರಾಸ್ತಿ ಮಾಲೀಕತ್ವವು ನೋಂದಾಯಿತ ಕ್ರಯ/ದಾನ/ವಿಭಾಗ ಪತ್ರದಿಂದ ಮಾತ್ರ ವರ್ಗಾವಣೆಯಾಗುತ್ತದೆ — ಕೇವಲ ಖಾತಾ ಅಥವಾ ನೋಂದಣಿಯಾಗದ GPA ಇಂದ ಅಲ್ಲ.'
      },
      {
        sectionRef: 'KLR Act Sec. 95 & Sec. 133',
        headingEn: 'DC Conversion & Presumptive Value of RTC',
        headingKn: 'ಭೂಪರಿವರ್ತನೆ (DC Conversion) ಮತ್ತು ಪಹಣಿಯ ಕಾನೂನು ಮೌಲ್ಯ',
        summaryEn: 'Sec. 95 requires Deputy Commissioner conversion permission to use agricultural land for non-agricultural sites; Sec. 133 attaches a rebuttable presumption of correctness to certified RTC entries.',
        summaryKn: 'ಕೃಷಿ ಜಮೀನನ್ನು ನಿವೇಶನ ಮಾಡಲು Sec. 95 DC Conversion ಕಡ್ಡಾಯ; Sec. 133 ಅಡಿ ಪಹಣಿ ನಮೂದುಗಳಿಗೆ ಪ್ರಾಥಮಿಕ ಕಂದಾಯ ಸಾಕ್ಷ್ಯ ಮೌಲ್ಯವಿದೆ.'
      },
      {
        sectionRef: 'Karnataka PTCL Act, 1978 (Sec. 4)',
        headingEn: 'Prohibition of Transfer of Certain Granted Lands',
        headingKn: 'SC/ST ಮಂಜೂರಾತಿ ಭೂಮಿ ಪರಭಾರೆ ನಿಷೇಧ',
        summaryEn: 'Transfer of SC/ST granted land in violation of grant terms or without prior Government permission is null and void under Sec. 4.',
        summaryKn: 'ಸರ್ಕಾರದ ಪೂರ್ವಾನುಮತಿ ಇಲ್ಲದೆ SC/ST ಮಂಜೂರಾತಿ ಜಮೀನು ಖರೀದಿಸಿದರೆ ಆ ಕ್ರಯಪತ್ರ ಕಾನೂನುಬದ್ಧವಾಗಿ ಶೂನ್ಯವಾಗುತ್ತದೆ.'
      }
    ]
  },

  'blr-rental': {
    id: 'blr-rental',
    actTitleEn: 'Transfer of Property Act, 1882 (Sec. 106–108) • Registration Act Sec. 17 • Karnataka Rent Act, 1999',
    actTitleKn: 'ಆಸ್ತಿ ವರ್ಗಾವಣೆ ಕಾಯ್ದೆ 1882 (ಸೆಕ್ಷನ್ 106–108) • ನೋಂದಣಿ ಕಾಯ್ದೆ 17 • ಕರ್ನಾಟಕ ಬಾಡಿಗೆ ಕಾಯ್ದೆ',
    citationBadge: 'TPA Sec. 106–108 • Reg. Act Sec. 17 • KA Stamp Act Art. 30',
    effectiveNoteEn: 'Karnataka has NOT yet enacted the Model Tenancy Act, 2021; signed written lease clauses and TPA/Stamp/Registration laws govern.',
    effectiveNoteKn: 'ಕರ್ನಾಟಕದಲ್ಲಿ Model Tenancy Act, 2021 ಇನ್ನೂ ಜಾರಿಯಾಗಿಲ್ಲ — ಆದ್ದರಿಂದ ಲಿಖಿತ ಒಪ್ಪಂದದ ಷರತ್ತುಗಳು ಮತ್ತು TPA/ನೋಂದಣಿ ಕಾಯ್ದೆಗಳೇ ಅನ್ವಯ.',
    officialPortalLabel: 'Kaveri 2.0 — Karnataka Stamp & Registration',
    officialDeepUrl: 'https://kaveri.karnataka.gov.in',
    lastVerifiedDate: '2026-12-17',
    sections: [
      {
        sectionRef: 'Registration Act Sec. 17(1)(d)',
        headingEn: 'Mandatory Registration for 12+ Month Leases',
        headingKn: '12 ತಿಂಗಳು ಮತ್ತು ಹೆಚ್ಚಿನ ಒಪ್ಪಂದಕ್ಕೆ ಕಡ್ಡಾಯ ನೋಂದಣಿ',
        summaryEn: 'Leases from year to year or for any term exceeding 1 year (12 months+) must be registered; unregistered 12+ month leases are barred under Sec. 49 as proof of lease terms.',
        summaryKn: '12 ತಿಂಗಳು ಅಥವಾ ಹೆಚ್ಚಿನ ಅವಧಿಯ ಬಾಡಿಗೆ ಒಪ್ಪಂದ ನೋಂದಣಿ ಮಾಡದಿದ್ದರೆ Sec. 49 ಅಡಿ ಅದರ ಷರತ್ತುಗಳನ್ನು ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಸಾಬೀತುಪಡಿಸಲು ಅಡ್ಡಿಯಾಗುತ್ತದೆ.'
      },
      {
        sectionRef: 'TPA Sec. 106',
        headingEn: 'Notice Period in Absence of Written Contract',
        headingKn: 'ಲಿಖಿತ ಒಪ್ಪಂದ ಇಲ್ಲದಿದ್ದಾಗ 15 ದಿನದ ನೋಟಿಸ್ ನಿಯಮ',
        summaryEn: 'Where no written contract specifies notice duration, a residential month-to-month lease is terminable by 15 days’ written notice by either party.',
        summaryKn: 'ಒಪ್ಪಂದದಲ್ಲಿ ನೋಟಿಸ್ ಅವಧಿ ಬರೆದಿರದಿದ್ದರೆ, ವಾಸದ ಮನೆ ಬಾಡಿಗೆಯನ್ನು ಇಬ್ಬರಲ್ಲಿ ಯಾರಾದರೂ 15 ದಿನಗಳ ಲಿಖಿತ ನೋಟಿಸ್ ನೀಡಿ ಕೊನೆಗೊಳಿಸಬಹುದು.'
      },
      {
        sectionRef: 'TPA Sec. 108',
        headingEn: 'Mutual Rights & Liabilities of Lessor and Lessee',
        headingKn: 'ಮನೆ ಮಾಲೀಕರು ಮತ್ತು ಬಾಡಿಗೆದಾರರ ಪರಸ್ಪರ ಹಕ್ಕು-ಕರ್ತವ್ಯಗಳು',
        summaryEn: 'Ensures quiet enjoyment for the rent-paying tenant and requires returning the premises in good condition subject to reasonable wear and tear.',
        summaryKn: 'ಬಾಡಿಗೆ ಪಾವತಿಸುವ ಬಾಡಿಗೆದಾರನಿಗೆ ಶಾಂತ ವಾಸದ ಹಕ್ಕು ಮತ್ತು ಮನೆ ಬಿಡುವಾಗ ಸಾಮಾನ್ಯ ಬಳಕೆಯ ಸವೆತ (Normal Wear & Tear) ಹೊರತುಪಡಿಸಿ ಸುಸ್ಥಿತಿಯಲ್ಲಿ ಹಸ್ತಾಂತರ.'
      }
    ]
  },

  'wa-exhibit': {
    id: 'wa-exhibit',
    actTitleEn: 'Bharatiya Sakshya Adhiniyam (BSA), 2023 — Section 63 & Schedule Part A / B',
    actTitleKn: 'ಭಾರತೀಯ ಸಾಕ್ಷ್ಯ ಅಧಿನಿಯಮ (BSA), 2023 — ಸೆಕ್ಷನ್ 63 ಮತ್ತು ಶೆಡ್ಯೂಲ್ Part A / B',
    citationBadge: 'BSA 2023 Sec. 63(4) • Schedule Part A & Part B',
    effectiveNoteEn: 'Effective 01 July 2024; governs WhatsApp chats, SMS, emails, and digital printouts across all Indian courts.',
    effectiveNoteKn: 'ಜುಲೈ 1, 2024 ರಿಂದ ಜಾರಿ; WhatsApp ಚಾಟ್, SMS, ಇಮೇಲ್ ಮತ್ತು ಪ್ರಿಂಟ್‌ಔಟ್‌ಗಳಿಗೆ ಅನ್ವಯಿಸುತ್ತದೆ.',
    officialPortalLabel: 'India Code — BSA, 2023 (Act Page)',
    officialDeepUrl: 'https://indiacode.gov.in/handle/123456789/496549',
    lastVerifiedDate: '2026-12-17',
    sections: [
      {
        sectionRef: 'BSA Sec. 63(1) & (2)',
        headingEn: 'WhatsApp Printout / Export as Electronic Record',
        headingKn: 'WhatsApp ಪ್ರಿಂಟ್/ಎಕ್ಸ್‌ಪೋರ್ಟ್ ವಿದ್ಯುನ್ಮಾನ ದಾಖಲೆ',
        summaryEn: 'A printout or exported copy of WhatsApp messages is treated as an admissible electronic document ONLY when statutory conditions under Sec. 63(2) and certificate under Sec. 63(4) are satisfied.',
        summaryKn: 'WhatsApp ಸಂದೇಶಗಳ ಪ್ರಿಂಟ್ ಅಥವಾ ಎಕ್ಸ್‌ಪೋರ್ಟ್ ಪ್ರತಿಯು Sec. 63(2) ಷರತ್ತುಗಳು ಮತ್ತು Sec. 63(4) ಪ್ರಮಾಣಪತ್ರ ಇದ್ದಾಗ ಮಾತ್ರ ಸಾಕ್ಷ್ಯವಾಗಿ ಪರಿಗಣಿಸಲ್ಪಡುತ್ತದೆ.'
      },
      {
        sectionRef: 'BSA Sec. 63(4)(c)',
        headingEn: 'Mandatory Dual-Part Certificate (Party + Expert)',
        headingKn: 'ಕಡ್ಡಾಯ ದ್ವಿ-ಭಾಗ ಪ್ರಮಾಣಪತ್ರ (ಅರ್ಜಿದಾರರು + ತಜ್ಞರು)',
        summaryEn: 'Unlike old Sec. 65B, BSA Sec. 63(4)(c) mandates the statutory Schedule format containing both Part A (declarant in control of phone) and Part B (expert verifying hash & extraction).',
        summaryKn: 'ಹಳೆಯ 65B ಗಿಂತ ಭಿನ್ನವಾಗಿ, BSA Sec. 63(4)(c) ಅನುಸೂಚಿಯಲ್ಲಿ ಫೋನ್ ನಿಯಂತ್ರಕರ Part A ಮತ್ತು ಹ್ಯಾಶ್ ದೃಢೀಕರಿಸುವ ತಜ್ಞರ Part B ಎರಡನ್ನೂ ಕಡ್ಡಾಯಗೊಳಿಸಿದೆ.'
      }
    ],
    schedule: {
      titleEn: 'BSA, 2023 Schedule — WhatsApp Exhibit Certificate Checklist (Part A & Part B)',
      titleKn: 'BSA, 2023 ಶೆಡ್ಯೂಲ್ — WhatsApp ಸಾಕ್ಷ್ಯ ಪ್ರಮಾಣಪತ್ರದ ಕಡ್ಡಾಯ ಅಂಶಗಳು',
      pointsEn: [
        'Part A (Your Declaration): Identify the exact Annexure label, specify your phone make/model/OS & SIM number, confirm the device was under your lawful control and functioning normally, and affirm the exported messages are unaltered.',
        'Part B (Expert Verification): Records the forensic/technical expert’s verification of extraction from the source phone, exact Hash Algorithm (SHA-256) and 64-character hash digest, date, place, and signature.',
        'Judicial Caution: Preserve the original phone and untouched chat — never rely on this PDF or local hash alone without counsel signing/filing the BSA Sec. 63(4) certificate.'
      ],
      pointsKn: [
        'ಭಾಗ A (ನಿಮ್ಮ ಘೋಷಣೆ): ಅನೆಕ್ಸರ್ ಹೆಸರು, ಮೂಲ ಫೋನ್ ಮಾಡೆಲ್/OS/ಮೊಬೈಲ್ ಸಂಖ್ಯೆ, ಫೋನ್ ನಿಮ್ಮ ನಿಯಂತ್ರಣದಲ್ಲಿದ್ದು ಸರಿಯಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತಿತ್ತು ಮತ್ತು ಚಾಟ್ ತಿರುಚಲಾಗಿಲ್ಲ ಎಂಬ ಸಹಿ.',
        'ಭಾಗ B (ತಜ್ಞರ ದೃಢೀಕರಣ): ಮೂಲ ಫೋನ್‌ನಿಂದ ದಾಖಲೆ ಪಡೆದಿರುವ ಪರಿಶೀಲನೆ, SHA-256 ಅಲ್ಗಾರಿದಮ್ ಮತ್ತು 64 ಅಕ್ಷರಗಳ ನಿಖರ ಹ್ಯಾಶ್ ಮೌಲ್ಯ, ದಿನಾಂಕ, ಸ್ಥಳ ಮತ್ತು ಸಹಿ.',
        'ನ್ಯಾಯಾಲಯದ ಗಮನಕ್ಕೆ: ಮೂಲ ಫೋನ್ ಚಾಟ್ ಅಳಿಸಬೇಡಿ; ಈ PDF ಅಥವಾ ಹ್ಯಾಶ್ ಒಂದೇ ಸಾಕಾಗುವುದಿಲ್ಲ — ವಕೀಲರ ಮೂಲಕ BSA Sec. 63(4) ಪ್ರಮಾಣಪತ್ರ ಸಲ್ಲಿಸಬೇಕು.'
      ]
    }
  },

  calculators: {
    id: 'calculators',
    actTitleEn: 'Karnataka Stamp Act 1957 • Consumer Rules 2021 • Payment of Gratuity Act 1972 • NI Act Sec. 80 & MWPSC Act',
    actTitleKn: 'ಕರ್ನಾಟಕ ಮುದ್ರಾಂಕ ಕಾಯ್ದೆ 1957 • ಗ್ರಾಹಕ ನಿಯಮ 2021 • ಗ್ರ್ಯಾಚುಟಿ ಕಾಯ್ದೆ 1972 • NI Act 80 & MWPSC ಕಾಯ್ದೆ',
    citationBadge: 'KA Stamp Sec. 45A (2% Reg. 2025) • CPA 2021 • PGA Sec. 4 • MWPSC 9(2)',
    effectiveNoteEn: 'All 5 calculators run 100% locally using verified central & Karnataka statutory formulas (Reg. Fee 2% w.e.f. 31 Aug 2025).',
    effectiveNoteKn: 'ಎಲ್ಲಾ 5 ಕ್ಯಾಲ್ಕುಲೇಟರ್‌ಗಳು ಪರಿಶೀಲಿತ ಕೇಂದ್ರ ಮತ್ತು ಕರ್ನಾಟಕ ಕಾನೂನು ಸೂತ್ರಗಳೊಂದಿಗೆ 100% ಆಫ್‌ಲೈನ್ ಕೆಲಸ ಮಾಡುತ್ತವೆ (ನೋಂದಣಿ ಶುಲ್ಕ 2% — 31-08-2025 ರಿಂದ).',
    officialPortalLabel: 'Kaveri 2.0 — Official Karnataka Portal',
    officialDeepUrl: 'https://kaveri.karnataka.gov.in',
    lastVerifiedDate: '2026-12-18',
    sections: [
      {
        sectionRef: 'KA Stamp Act Sec. 45A & Art. 20',
        headingEn: 'Duty on Higher of Consideration or Guidance Value + 2% Registration',
        headingKn: 'ಮಾರಾಟ ಬೆಲೆ ಅಥವಾ ಮಾರ್ಗಸೂಚಿ ದರ (ಹೆಚ್ಚಿನದರ ಮೇಲೆ) + 2% ನೋಂದಣಿ',
        summaryEn: 'General Karnataka sale deeds attract 5% base duty + 10% cess + 2% urban / 3% rural surcharge (5.60% / 5.65%) plus 2% registration fee w.e.f. 31 Aug 2025.',
        summaryKn: 'ಸಾಮಾನ್ಯ ಕ್ರಯಪತ್ರಕ್ಕೆ 5% ಮೂಲ ಶುಲ್ಕ + 10% ಸೆಸ್ + 2% ನಗರ / 3% ಗ್ರಾಮೀಣ ಸರ್ಚಾರ್ಜ್ (5.60% / 5.65%) ಮತ್ತು ಆಗಸ್ಟ್ 31, 2025 ರಿಂದ 2% ನೋಂದಣಿ ಶುಲ್ಕ.'
      },
      {
        sectionRef: 'Gratuity Act Sec. 4(2)–(3) & CPA Rules',
        headingEn: '15/26 Gratuity Formula (₹20L Cap) & Free Consumer Filing ≤ ₹5L',
        headingKn: '15/26 ಗ್ರ್ಯಾಚುಟಿ ಸೂತ್ರ (₹20 ಲಕ್ಷ ಮಿತಿ) & ₹5 ಲಕ್ಷದವರೆಗೆ ಉಚಿತ ಗ್ರಾಹಕ ದೂರು',
        summaryEn: 'Covered establishments (10+ staff) pay (15/26) × (Basic+DA) × years (>6 months rounded up), capped at ₹20 lakh. Consumer complaints up to ₹5 lakh attract ₹0 fee.',
        summaryKn: '10+ ಸಿಬ್ಬಂದಿ ಸಂಸ್ಥೆಗೆ (15/26) × (Basic+DA) × ವರ್ಷ (6 ತಿಂಗಳಿಗಿಂತ ಹೆಚ್ಚಿದ್ದರೆ ಮುಂದಿನ ವರ್ಷಕ್ಕೆ ಪೂರ್ಣಾಂಕ), ಗರಿಷ್ಠ ₹20 ಲಕ್ಷ. ₹5 ಲಕ್ಷದವರೆಗೆ ಗ್ರಾಹಕ ದೂರು ಶುಲ್ಕ ₹0.'
      },
      {
        sectionRef: 'NI Act Sec. 80, CPC Sec. 34 & Rajnesh v. Neha',
        headingEn: '18% NI Rate, 6% Decree Cap & Zero Fixed Alimony %',
        headingKn: '18% ಚೆಕ್ ಬಡ್ಡಿ, 6% ಸಿವಿಲ್ ಡಿಕ್ರಿ ಮಿತಿ & ಜೀವನಾಂಶ ಮಾನದಂಡ',
        summaryEn: 'NI Act Sec. 80 sets 18% p.a. where no rate is specified; CPC Sec. 34 caps non-commercial future decree interest at 6% p.a. Maintenance has no fixed statutory % (MWPSC Tribunal cap ₹10,000/month).',
        summaryKn: 'ಬಡ್ಡಿ ದರ ನಮೂದಿಸದ ಚೆಕ್‌ಗೆ 18% (Sec. 80); ಸಾಮಾನ್ಯ ಸಿವಿಲ್ ಡಿಕ್ರಿಗೆ 6% ಮಿತಿ (CPC 34). ಜೀವನಾಂಶಕ್ಕೆ ಸ್ಥಿರ ಶೇಕಡಾವಾರು ಸೂತ್ರವಿಲ್ಲ (MWPSC ಮಿತಿ ₹10,000/ತಿಂಗಳು).'
      }
    ]
  },

  'rental-11m': {
    id: 'rental-11m',
    actTitleEn: 'Transfer of Property Act, 1882 • Registration Act, 1908 • Karnataka Stamp Act, 1957 (Art. 30)',
    actTitleKn: 'ಆಸ್ತಿ ವರ್ಗಾವಣೆ ಕಾಯ್ದೆ 1882 • ನೋಂದಣಿ ಕಾಯ್ದೆ 1908 • ಕರ್ನಾಟಕ ಮುದ್ರಾಂಕ ಕಾಯ್ದೆ (Art. 30)',
    citationBadge: 'TPA Sec. 105–108 • Reg. Act Sec. 17(1)(d) • KA Art. 30(1)(i)',
    effectiveNoteEn: '11-month residential leases avoid compulsory registration while remaining enforceable on proper Karnataka e-Stamp paper.',
    effectiveNoteKn: '11 ತಿಂಗಳ ವಸತಿ ಬಾಡಿಗೆ ಒಪ್ಪಂದಕ್ಕೆ ಕಡ್ಡಾಯ ನೋಂದಣಿ ಅಗತ್ಯವಿಲ್ಲ, ಆದರೆ ಕರ್ನಾಟಕ ಇ-ಸ್ಟ್ಯಾಂಪ್ ಪೇಪರ್ ಮೇಲೆ ಮುದ್ರಿಸುವುದು ಅಗತ್ಯ.',
    officialPortalLabel: 'Kaveri 2.0 — Karnataka Stamp & Registration',
    officialDeepUrl: 'https://kaveri.karnataka.gov.in',
    lastVerifiedDate: '2026-12-18',
    sections: [
      {
        sectionRef: 'Registration Act Sec. 17(1)(d)',
        headingEn: 'Why Residential Agreements Are Drafted for 11 Months',
        headingKn: '11 ತಿಂಗಳ ಅವಧಿಯ ಕಾನೂನು ಕಾರಣ',
        summaryEn: 'Leases exceeding 1 year (12 months or more) require compulsory registration at the Sub-Registrar office; an 11-month lease is exempt from mandatory registration.',
        summaryKn: '1 ವರ್ಷ (12 ತಿಂಗಳು) ಅಥವಾ ಹೆಚ್ಚಿನ ಅವಧಿಯ ಬಾಡಿಗೆ ಒಪ್ಪಂದಕ್ಕೆ ಕಡ್ಡಾಯ ನೋಂದಣಿ ಬೇಕು; 11 ತಿಂಗಳ ಒಪ್ಪಂದಕ್ಕೆ ನೋಂದಣಿ ವಿನಾಯಿತಿ ಇದೆ.'
      },
      {
        sectionRef: 'KA Stamp Act Art. 30(1)(i)',
        headingEn: 'Karnataka Stamp Duty Cap (0.5%, Max ₹500)',
        headingKn: 'ಕರ್ನಾಟಕ ವಸತಿ ಬಾಡಿಗೆ ಮುದ್ರಾಂಕ ಶುಲ್ಕ (0.5%, ಗರಿಷ್ಠ ₹500)',
        summaryEn: 'For residential leases up to 1 year, Karnataka stamp duty is 0.5% of total annual rent plus security deposit/advance, capped at ₹500.',
        summaryKn: '1 ವರ್ಷದೊಳಗಿನ ವಸತಿ ಬಾಡಿಗೆ ಒಪ್ಪಂದಕ್ಕೆ (ವಾರ್ಷಿಕ ಬಾಡಿಗೆ + ಭದ್ರತಾ ಠೇವಣಿ) ಯ 0.5%, ಗರಿಷ್ಠ ₹500 ಮುದ್ರಾಂಕ ಶುಲ್ಕ ಅನ್ವಯಿಸುತ್ತದೆ.'
      },
      {
        sectionRef: 'TPA Sec. 108',
        headingEn: 'Normal Wear & Tear & Deposit Refund',
        headingKn: 'ಸಹಜ ಸವೆತ (Normal Wear & Tear) & ಠೇವಣಿ ಮರುಪಾವತಿ',
        summaryEn: 'Tenant must return premises in good condition subject to reasonable wear and tear; arbitrary deductions unsupported by bills violate contract terms.',
        summaryKn: 'ಸಹಜ ಬಳಕೆಯ ಸವೆತ ಹೊರತುಪಡಿಸಿ ಮನೆ ಸುಸ್ಥಿತಿಯಲ್ಲಿ ಹಸ್ತಾಂತರಿಸಿದರೆ, ರಶೀದಿ ರಹಿತ ಅನಧಿಕೃತ ಠೇವಣಿ ಕಡಿತ ಮಾಡುವಂತಿಲ್ಲ.'
      }
    ]
  },

  'cheque-138': {
    id: 'cheque-138',
    actTitleEn: 'Negotiable Instruments Act, 1881 — Sections 138, 139, 141 & 142 (Demand Notice)',
    actTitleKn: 'ನೆಗೋಷಿಯಬಲ್ ಇನ್‌ಸ್ಟ್ರುಮೆಂಟ್ಸ್ ಕಾಯ್ದೆ, 1881 — ಕಲಂ 138, 139, 141 & 142 (ಬೇಡಿಕೆ ನೋಟಿಸ್)',
    citationBadge: 'NI Act Sec. 138(b)–(c) • 30-Day Notice • 15-Day Cure',
    effectiveNoteEn: 'Strict statutory timelines: 3-month presentation → 30-day written notice from return memo → 15-day cure → 30-day court complaint.',
    effectiveNoteKn: 'ಕಟ್ಟುನಿಟ್ಟಿನ ಗಡುವುಗಳು: 3 ತಿಂಗಳಲ್ಲಿ ಬ್ಯಾಂಕ್ ಸಲ್ಲಿಕೆ → ರಿಟರ್ನ್ ಮೆಮೊ ಬಂದ 30 ದಿನದಲ್ಲಿ ನೋಟಿಸ್ → 15 ದಿನ ಪಾವತಿ ಅವಕಾಶ → 30 ದಿನದಲ್ಲಿ ದೂರು.',
    officialPortalLabel: 'India Code — NI Act, 1881 (Act Page)',
    officialDeepUrl: 'https://indiacode.gov.in/handle/123456789/548923',
    lastVerifiedDate: '2026-12-18',
    sections: [
      {
        sectionRef: 'NI Act Sec. 138 Proviso (b)',
        headingEn: 'Mandatory Written Demand Notice Within 30 Days',
        headingKn: '30 ದಿನಗಳೊಳಗೆ ಕಡ್ಡಾಯ ಲಿಖಿತ ಬೇಡಿಕೆ ನೋಟಿಸ್',
        summaryEn: 'Payee must issue a written demand for the exact cheque amount within 30 days of receiving the Bank Return Memo (dispatch via RPAD / Speed Post AD).',
        summaryKn: 'ಬ್ಯಾಂಕ್ ರಿಟರ್ನ್ ಮೆಮೊ ಸಿಕ್ಕ 30 ದಿನಗಳೊಳಗೆ ನಿಖರ ಚೆಕ್ ಮೊತ್ತ ಕೇಳಿ RPAD/Speed Post AD ಮೂಲಕ ಲಿಖಿತ ನೋಟಿಸ್ ಕಳುಹಿಸುವುದು ಕಡ್ಡಾಯ.'
      },
      {
        sectionRef: 'NI Act Sec. 138(c) & 142(1)(b)',
        headingEn: '15 Clear Days Cure Period & 1-Month Complaint Window',
        headingKn: '15 ಸ್ಪಷ್ಟ ದಿನಗಳ ಪಾವತಿ ಅವಕಾಶ & 1 ತಿಂಗಳ ದೂರು ಗಡುವು',
        summaryEn: 'Cause of action arises only if the drawer fails to pay within 15 clear days of receiving the notice; complaint must be filed within 1 month thereafter.',
        summaryKn: 'ನೋಟಿಸ್ ತಲುಪಿದ 15 ಸ್ಪಷ್ಟ ದಿನಗಳಲ್ಲಿ ಪಾವತಿಸದಿದ್ದರೆ ಮಾತ್ರ 16ನೇ ದಿನದಿಂದ ಮುಂದಿನ 1 ತಿಂಗಳೊಳಗೆ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ದೂರು ಸಲ್ಲಿಸಬಹುದು.'
      },
      {
        sectionRef: 'NI Act Sec. 139 & Sec. 141',
        headingEn: 'Presumption of Debt & Company/Director Liability',
        headingKn: 'ಕಾನೂನುಬದ್ಧ ಸಾಲದ ಊಹೆ & ಕಂಪನಿ ನಿರ್ದೇಶಕರ ಹೊಣೆ',
        summaryEn: 'Sec. 139 presumes the cheque was issued for a legally enforceable debt; for company cheques, Sec. 141 requires serving notice on and arraigning the company itself.',
        summaryKn: 'ಚೆಕ್ ಕಾನೂನುಬದ್ಧ ಸಾಲಕ್ಕೆ ನೀಡಲಾಗಿದೆ ಎಂದು Sec. 139 ಊಹಿಸುತ್ತದೆ; ಕಂಪನಿ ಚೆಕ್ ಆಗಿದ್ದರೆ ಕಂಪನಿ ಹಾಗೂ ಜವಾಬ್ದಾರಿಯುತ ನಿರ್ದೇಶಕರಿಗೆ ನೋಟಿಸ್ ಕಡ್ಡಾಯ (Sec. 141).'
      }
    ]
  },

  'rti-second-appeal': {
    id: 'rti-second-appeal',
    actTitleEn: 'Right to Information Act, 2005 — Sections 19(3), 7(6) & 20 (KSIC / CIC)',
    actTitleKn: 'ಮಾಹಿತಿ ಹಕ್ಕು ಕಾಯ್ದೆ, 2005 — ಕಲಂ 19(3), 7(6) & 20 (KSIC / CIC ದ್ವಿತೀಯ ಮೇಲ್ಮನವಿ)',
    citationBadge: 'RTI Act Sec. 19(3) • 90-Day Limit • Sec. 20 ₹25,000 Penalty',
    effectiveNoteEn: 'Second Appeal lies before Karnataka Information Commission (KSIC) for State departments or CIC for Central departments with zero filing fee.',
    effectiveNoteKn: 'ರಾಜ್ಯ ಇಲಾಖೆಗಳಿಗೆ ಕರ್ನಾಟಕ ಮಾಹಿತಿ ಆಯೋಗ (KSIC) ಮತ್ತು ಕೇಂದ್ರ ಇಲಾಖೆಗಳಿಗೆ CIC ಮುಂದೆ ಯಾವುದೇ ಶುಲ್ಕವಿಲ್ಲದೆ ದ್ವಿತೀಯ ಮೇಲ್ಮನವಿ ಸಲ್ಲಿಸಬಹುದು.',
    officialPortalLabel: 'Karnataka Information Commission (KSIC)',
    officialDeepUrl: 'https://kic.karnataka.gov.in',
    lastVerifiedDate: '2026-12-18',
    sections: [
      {
        sectionRef: 'RTI Sec. 19(3)',
        headingEn: '90-Day Limitation for Second Appeal',
        headingKn: 'ದ್ವಿತೀಯ ಮೇಲ್ಮನವಿಗೆ 90 ದಿನಗಳ ಕಾಲಮಿತಿ',
        summaryEn: 'Second Appeal may be filed within 90 days from the date the First Appellate Authority (FAA) order was received or should have been made (45 days from First Appeal).',
        summaryKn: 'ಪ್ರಥಮ ಮೇಲ್ಮನವಿ ಅಧಿಕಾರಿಯ (FAA) ಆದೇಶ ಬಂದ ದಿನದಿಂದ ಅಥವಾ 45 ದಿನ ಕಳೆದ ದಿನದಿಂದ 90 ದಿನಗಳೊಳಗೆ ದ್ವಿತೀಯ ಮೇಲ್ಮನವಿ ಸಲ್ಲಿಸಬಹುದು.'
      },
      {
        sectionRef: 'RTI Sec. 7(6)',
        headingEn: 'Mandatory Free Supply After 30-Day Breach',
        headingKn: '30 ದಿನ ಮೀರಿದರೆ ಸಂಪೂರ್ಣ ಉಚಿತ ಮಾಹಿತಿ ಹಕ್ಕು',
        summaryEn: 'Where the PIO fails to comply within the statutory 30-day period, the requested records must be provided completely free of copying charges.',
        summaryKn: 'ನಿಗದಿತ 30 ದಿನಗಳಲ್ಲಿ PIO ಮಾಹಿತಿ ನೀಡಲು ವಿಫಲರಾದರೆ, ನಂತರ ಯಾವುದೇ ನಕಲು ಶುಲ್ಕ ಪಡೆಯದೆ ಉಚಿತವಾಗಿ ಮಾಹಿತಿ ನೀಡಲೇಬೇಕು.'
      },
      {
        sectionRef: 'RTI Sec. 20(1)–(2) & Rules 8–9',
        headingEn: '₹250/Day Penalty (Up to ₹25,000) & Self-Attested Enclosures',
        headingKn: 'ದಿನಕ್ಕೆ ₹250 (ಗರಿಷ್ಠ ₹25,000) ದಂಡ & ಸ್ವಯಂ-ದೃಢೀಕೃತ ಲಗತ್ತುಗಳು',
        summaryEn: 'Commission may impose ₹250/day personal penalty (max ₹25,000) on erring PIOs; appeals must enclose indexed, self-attested copies of RTI, First Appeal, and replies.',
        summaryKn: 'ಸಮಂಜಸ ಕಾರಣವಿಲ್ಲದೆ ಮಾಹಿತಿ ನಿರಾಕರಿಸಿದ PIO ಗೆ ಗರಿಷ್ಠ ₹25,000 ದಂಡ ವಿಧಿಸಬಹುದು; ಮೇಲ್ಮನವಿ ಜೊತೆ ಸ್ವಯಂ-ದೃಢೀಕೃತ ಮೂಲ RTI & ಅಂಚೆ ರಶೀದಿ ಲಗತ್ತಿಸಬೇಕು.'
      }
    ]
  },

  'senior-citizen': {
    id: 'senior-citizen',
    actTitleEn: 'Maintenance and Welfare of Parents and Senior Citizens Act, 2007 — Secs. 4, 5, 9, 16, 17 & 23',
    actTitleKn: 'ಪೋಷಕರು ಮತ್ತು ಹಿರಿಯ ನಾಗರಿಕರ ಪೋಷಣೆ ಮತ್ತು ಕಲ್ಯಾಣ ಕಾಯ್ದೆ, 2007 — ಕಲಂ 4, 5, 9, 16, 17 & 23',
    citationBadge: 'MWPSC Act, 2007 • Sec. 9(2) ₹10,000 Cap • Sec. 23 & Elderline 14567',
    effectiveNoteEn: 'Summary 90-day proceedings before Assistant Commissioner (AC) Maintenance Tribunal without legal representation under Sec. 17.',
    effectiveNoteKn: 'ಉಪ-ವಿಭಾಗಾಧಿಕಾರಿ (AC) ನ್ಯಾಯಾಧಿಕರಣದಲ್ಲಿ ಕಲಂ 17 ರಂತೆ ವಕೀಲರಿಲ್ಲದೆ 90 ದಿನಗಳಲ್ಲಿ ತ್ವರಿತ ಇತ್ಯರ್ಥ (ಸಹಾಯವಾಣಿ: 14567).',
    officialPortalLabel: 'Ministry of Social Justice — Senior Citizen Portal',
    officialDeepUrl: 'https://socialjustice.gov.in',
    lastVerifiedDate: '2026-12-18',
    sections: [
      {
        sectionRef: 'MWPSC Sec. 4, 5 & 9(2)',
        headingEn: '90-Day Summary Disposal & ₹10,000/Month Tribunal Ceiling',
        headingKn: '90 ದಿನಗಳ ವಿಲೇವಾರಿ & ₹10,000 ಮಾಸಿಕ ಶಾಸನಬದ್ಧ ಮಿತಿ',
        summaryEn: 'Tribunal must endeavour to dispose applications within 90 days; maximum maintenance orderable under Sec. 9(2) is ₹10,000/month (for higher needs, parents may approach Magistrate under BNSS Sec. 144).',
        summaryKn: '90 ದಿನಗಳಲ್ಲಿ ಅರ್ಜಿ ಇತ್ಯರ್ಥ ಗುರಿ; ಕಲಂ 9(2) ಅಡಿ ಟ್ರಿಬ್ಯುನಲ್ ಗರಿಷ್ಠ ₹10,000/ತಿಂಗಳು ಆದೇಶಿಸಬಹುದು (ಹೆಚ್ಚಿನ ಅಗತ್ಯಕ್ಕೆ BNSS Sec. 144 ಅಡಿ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ನ್ಯಾಯಾಲಯದ ಆಯ್ಕೆ ಇದೆ).'
      },
      {
        sectionRef: 'MWPSC Sec. 16 & Sec. 17',
        headingEn: '60-Day Appeal to DC & No Lawyer Representation',
        headingKn: 'ಜಿಲ್ಲಾಧಿಕಾರಿ (DC) ಗೆ 60 ದಿನದ ಮೇಲ್ಮನವಿ & ವಕೀಲರ ಹಾಜರಾತಿ ಇಲ್ಲ',
        summaryEn: 'Under Sec. 17, legal practitioners do not represent parties before the Tribunal; under Sec. 16, senior citizens/parents may appeal within 60 days to the Deputy Commissioner.',
        summaryKn: 'ಕಲಂ 17 ರಂತೆ ಟ್ರಿಬ್ಯುನಲ್‌ನಲ್ಲಿ ವಕೀಲರು ಹಾಜರಾಗುವುದಿಲ್ಲ; ಕಲಂ 16 ರ ಅಡಿ ಹಿರಿಯ ನಾಗರಿಕರು 60 ದಿನಗಳಲ್ಲಿ ಜಿಲ್ಲಾಧಿಕಾರಿಗೆ (DC) ಮೇಲ್ಮನವಿ ಸಲ್ಲಿಸಬಹುದು.'
      },
      {
        sectionRef: 'MWPSC Sec. 23 & Urmila Dixit (2025 INSC 20)',
        headingEn: 'Cancellation of Conditional Gift/Transfer & Restoration of Possession',
        headingKn: 'ಷರತ್ತುಬದ್ಧ ದಾನಪತ್ರ ರದ್ದತಿ & ಸ್ವಾಧೀನ ಮರುಸ್ಥಾಪನೆ',
        summaryEn: 'Post-2007 property transfers conditioned on providing basic care can be declared void if transferee neglects the senior; Supreme Court in Urmila Dixit (2025) affirmed Tribunal power to order eviction and restore possession.',
        summaryKn: '2007ರ ನಂತರ ಆರೈಕೆ ಷರತ್ತಿನೊಂದಿಗೆ ಮಾಡಿದ ಆಸ್ತಿ ವರ್ಗಾವಣೆಯನ್ನು ನಿರ್ಲಕ್ಷ್ಯದ ಕಾರಣಕ್ಕೆ ರದ್ದುಪಡಿಸಬಹುದು; Urmila Dixit (2025) ತೀರ್ಪಿನಲ್ಲಿ ಸುಪ್ರೀಂ ಕೋರ್ಟ್ ಸ್ವಾಧೀನ ಮರುಸ್ಥಾಪನೆ ಅಧಿಕಾರವನ್ನು ದೃಢಪಡಿಸಿದೆ.'
      }
    ]
  },

  'simple-will': {
    id: 'simple-will',
    actTitleEn: 'Indian Succession Act, 1925 (Secs. 59 & 63) • HSA, 1956 (Sec. 30) • Registration Act (Sec. 18)',
    actTitleKn: 'ಭಾರತೀಯ ಉತ್ತರಾಧಿಕಾರ ಕಾಯ್ದೆ, 1925 (ಕಲಂ 59 & 63) • HSA 1956 (ಕಲಂ 30) • ನೋಂದಣಿ ಕಾಯ್ದೆ',
    citationBadge: 'ISA Sec. 59 & 63 • 2 Independent Witnesses • Reg. Optional',
    effectiveNoteEn: 'Valid for self-acquired assets (and Hindu undivided share under HSA Sec. 30); stamp paper and registration are not mandatory.',
    effectiveNoteKn: 'ಸ್ವಯಾರ್ಜಿತ ಆಸ್ತಿಗಳಿಗೆ (ಹಾಗೂ HSA Sec. 30 ಪಾಲಿಗೆ) ಅನ್ವಯ; ಸ್ಟ್ಯಾಂಪ್ ಪೇಪರ್ ಮತ್ತು ನೋಂದಣಿ ಕಡ್ಡಾಯವಲ್ಲ, ಆದರೆ ಇಬ್ಬರು ಸ್ವತಂತ್ರ ಸಾಕ್ಷಿಗಳು ಕಡ್ಡಾಯ.',
    officialPortalLabel: 'Kaveri 2.0 — Optional Will Registration Info',
    officialDeepUrl: 'https://kaveri.karnataka.gov.in',
    lastVerifiedDate: '2026-12-18',
    sections: [
      {
        sectionRef: 'ISA Sec. 59 & HSA Sec. 30',
        headingEn: 'Capacity to Make a Will & Disposable Property',
        headingKn: 'ಉಯಿಲು ಬರೆಯುವ ಅರ್ಹತೆ & ವಿಲೇವಾರಿ ವ್ಯಾಪ್ತಿ',
        summaryEn: 'Any adult (18+) of sound mind may dispose of self-acquired property by Will; under HSA Sec. 30, a Hindu may also bequeath their undivided interest in Mitakshara coparcenary property.',
        summaryKn: '18+ ವಯಸ್ಸಿನ ಸ್ವಸ್ಥ ಮನಸ್ಸಿನ ವ್ಯಕ್ತಿ ತಮ್ಮ ಸ್ವಯಾರ್ಜಿತ ಆಸ್ತಿಯನ್ನು ಉಯಿಲು ಮಾಡಬಹುದು; ಹಿಂದೂ ಕಾನೂನಿನಡಿ HSA Sec. 30 ಪ್ರಕಾರ ತಮ್ಮ ಅವಿಭಕ್ತ ಪಾಲನ್ನೂ ಉಯಿಲು ಮಾಡಬಹುದು.'
      },
      {
        sectionRef: 'ISA Sec. 63(c)',
        headingEn: 'Mandatory Attestation by Two Independent Witnesses',
        headingKn: 'ಇಬ್ಬರು ಸ್ವತಂತ್ರ ಸಾಕ್ಷಿಗಳ ಕಡ್ಡಾಯ ಸಹಿ',
        summaryEn: 'An unprivileged Will is legally invalid unless signed by the testator and attested by at least two witnesses who saw the testator sign (never use beneficiaries as witnesses).',
        summaryKn: 'ಉಯಿಲು ಬರೆಯುವವರ ಸಹಿಯನ್ನು ಕಂಡ ಕನಿಷ್ಠ ಇಬ್ಬರು ಸ್ವತಂತ್ರ ಸಾಕ್ಷಿಗಳ (ಫಲಾನುಭವಿಗಳಲ್ಲದವರ) ಸಹಿ ಇಲ್ಲದೆ ಉಯಿಲು ಕಾನೂನುಬದ್ಧವಾಗಿ ಸಿಂಧುವಾಗುವುದಿಲ್ಲ.'
      },
      {
        sectionRef: 'Registration Act Sec. 18(e)',
        headingEn: 'Registration Optional (Plain Paper Valid)',
        headingKn: 'ನೋಂದಣಿ ಐಚ್ಛಿಕ (ಸಾದಾ ಹಾಳೆಯಲ್ಲಿ ಸಿಂಧು)',
        summaryEn: 'Registration of a Will is strictly optional and no stamp duty is required, though Sub-Registrar registration and a medical fitness certificate deter future challenges.',
        summaryKn: 'ಉಯಿಲು ನೋಂದಣಿ ಮತ್ತು ಸ್ಟ್ಯಾಂಪ್ ಪೇಪರ್ ಕಡ್ಡಾಯವಲ್ಲ; ಆದರೆ ಉಪನೋಂದಣಾಧಿಕಾರಿ ಕಚೇರಿಯಲ್ಲಿ ನೋಂದಣಿ ಮಾಡಿಸಿದರೆ ಭವಿಷ್ಯದ ತಕರಾರು ತಪ್ಪಿಸಬಹುದು.'
      }
    ]
  },

  'special-poa': {
    id: 'special-poa',
    actTitleEn: 'Powers of Attorney Act, 1882 • Karnataka Stamp Act Art. 41 • Registration (Karnataka Amendment) Act, 2025',
    actTitleKn: 'ಪವರ್ ಆಫ್ ಅಟಾರ್ನಿ ಕಾಯ್ದೆ 1882 • ಕರ್ನಾಟಕ ಮುದ್ರಾಂಕ ಕಾಯ್ದೆ Art. 41 • ನೋಂದಣಿ (ಕರ್ನಾಟಕ ತಿದ್ದುಪಡಿ) ಕಾಯ್ದೆ 2025',
    citationBadge: 'KA Stamp Art. 41(b) ₹500 • Reg. Act Sec. 17(1)(f) (Aug 2025)',
    effectiveNoteEn: 'From 13 Aug 2025 (Karnataka Act 42 of 2025), any POA authorising immovable property transfer MUST be registered with proof the Principal is alive.',
    effectiveNoteKn: 'ಆಗಸ್ಟ್ 13, 2025 ರಿಂದ (ಕರ್ನಾಟಕ ಕಾಯ್ದೆ 42/2025), ಸ್ಥಿರಾಸ್ತಿ ವರ್ಗಾವಣೆ ಅಧಿಕಾರವಿರುವ POA ಗೆ ಕಡ್ಡಾಯ ನೋಂದಣಿ ಮತ್ತು ಮಾಲೀಕರು ಜೀವಂತವಿರುವ ಪುರಾವೆ ಅಗತ್ಯ.',
    officialPortalLabel: 'Kaveri 2.0 — Karnataka Stamp & Registration',
    officialDeepUrl: 'https://kaveri.karnataka.gov.in',
    lastVerifiedDate: '2026-12-18',
    sections: [
      {
        sectionRef: 'KA Stamp Act Art. 41(b) (2024 Revision)',
        headingEn: '₹500 Stamp Duty for Non-Transfer Administrative SPA',
        headingKn: 'ಆಸ್ತಿ-ವರ್ಗಾವಣೆ ರಹಿತ SPA ಗೆ ₹500 ಮುದ್ರಾಂಕ ಶುಲ್ಕ',
        summaryEn: 'Following the Karnataka Stamp (Amendment) Act, 2023 (w.e.f. 3 Feb 2024), stamp duty on an ordinary administrative SPA is ₹500 (non-family sale POAs attract conveyance duty under Art. 41(e)/(eb)).',
        summaryKn: 'ಫೆಬ್ರವರಿ 3, 2024 ರ ತಿದ್ದುಪಡಿಯಂತೆ ಸಾಮಾನ್ಯ ಆಡಳಿತಾತ್ಮಕ SPA ಗೆ ₹500 ಶುಲ್ಕ (ಕುಟುಂಬೇತರ ಆಸ್ತಿ ಮಾರಾಟ POA ಗೆ ಕ್ರಯಪತ್ರದ ಶುಲ್ಕ ಅನ್ವಯ).'
      },
      {
        sectionRef: 'Registration (KA Amendment) Act, 2025 — Sec. 17(1)(f) & 33(4)',
        headingEn: 'Compulsory Registration for Property Transfer POAs & Alive Proof',
        headingKn: 'ಸ್ಥಿರಾಸ್ತಿ ವರ್ಗಾವಣೆ POA ಗೆ ಕಡ್ಡಾಯ ನೋಂದಣಿ & ಜೀವಂತ ಪುರಾವೆ',
        summaryEn: 'Effective 13 Aug 2025, any POA authorising sale, gift, or transfer of immovable property must be compulsorily registered before the Sub-Registrar along with prescribed proof that the Principal is alive.',
        summaryKn: 'ಆಗಸ್ಟ್ 13, 2025 ರಿಂದ ಜಾರಿಯಾದ ತಿದ್ದುಪಡಿ ಪ್ರಕಾರ ಸ್ಥಿರಾಸ್ತಿ ಮಾರಾಟ/ದಾನ/ವರ್ಗಾವಣೆ POA ಕಡ್ಡಾಯ ನೋಂದಣಿಯಾಗಬೇಕು ಹಾಗೂ ಬಳಸುವಾಗ ಮಾಲೀಕರು ಜೀವಂತವಿರುವ ಪುರಾವೆ ನೀಡಬೇಕು.'
      },
      {
        sectionRef: 'Contract Act Sec. 201 & Suraj Lamp (2011)',
        headingEn: 'POA Does Not Convey Ownership & Ends Upon Death',
        headingKn: 'POA ಮಾಲೀಕತ್ವ ನೀಡುವುದಿಲ್ಲ & ಮರಣದೊಂದಿಗೆ ತಕ್ಷಣ ರದ್ದು',
        summaryEn: 'A POA only creates an agency—it never transfers property ownership and automatically terminates on written revocation or death of the Principal. NRI POAs must be adjudicated in Karnataka within 3 months of receipt.',
        summaryKn: 'POA ಕೇವಲ ಪ್ರತಿನಿಧಿ ಅಧಿಕಾರ ಮಾತ್ರ (ಮಾಲೀಕತ್ವವಲ್ಲ) ಹಾಗೂ ಮಾಲೀಕರ ಮರಣ ಅಥವಾ ಲಿಖಿತ ರದ್ದತಿಯೊಂದಿಗೆ ತಕ್ಷಣ ಕೊನೆಗೊಳ್ಳುತ್ತದೆ. ವಿದೇಶದಿಂದ ಬಂದ POA ಅನ್ನು 3 ತಿಂಗಳಲ್ಲಿ Adjudication ಮಾಡಿಸಬೇಕು.'
      }
    ]
  },
  'money-recovery': {
    id: 'money-recovery',
    actTitleEn: 'Indian Contract Act, 1872 (Sec. 73), CPC Order XXXVII & Limitation Act, 1963',
    actTitleKn: 'ಭಾರತೀಯ ಒಪ್ಪಂದ ಕಾಯ್ದೆ, 1872 (ಕಲಂ 73), CPC Order XXXVII & ಕಾಲಮಿತಿ ಕಾಯ್ದೆ, 1963',
    citationBadge: 'Contract Act Sec. 73 • CPC Order XXXVII • Limitation Arts. 19–21',
    effectiveNoteEn: 'Standard 3-year civil limitation applies from date of loan or written acknowledgment (Sec. 18); pre-litigation RPAD notice establishes formal demand.',
    effectiveNoteKn: 'ಸಾಲ ನೀಡಿದ ದಿನಾಂಕ ಅಥವಾ 3 ವರ್ಷದೊಳಗಿನ ಲಿಖಿತ ಒಪ್ಪಿಗೆಯಿಂದ (Sec. 18) 3 ವರ್ಷಗಳ ಸಿವಿಲ್ ಕಾಲಮಿತಿ ಅನ್ವಯಿಸುತ್ತದೆ; RPAD ನೋಟಿಸ್ ಕಾನೂನುಬದ್ಧ ಬೇಡಿಕೆಗೆ ಪ್ರಮುಖ ದಾಖಲೆ.',
    officialPortalLabel: 'eCourts India — Civil Case Services',
    officialDeepUrl: 'https://ecourts.gov.in/ecourts_home/',
    lastVerifiedDate: '2026-12-19',
    sections: [
      {
        sectionRef: 'Indian Contract Act, 1872 — Sec. 73 & 74',
        headingEn: 'Right to Recover Principal & Damages for Breach of Payment Promise',
        headingKn: 'ಒಪ್ಪಂದ ಉಲ್ಲಂಘನೆಗೆ ಅಸಲು ಮತ್ತು ನಷ್ಟ ಪರಿಹಾರ ವಸೂಲಾತಿ ಹಕ್ಕು',
        summaryEn: 'A party suffering loss from non-repayment of money owed under an express or implied contract is entitled to recover the principal and reasonable compensation/interest.',
        summaryKn: 'ಲಿಖಿತ ಅಥವಾ ಸ್ಪಷ್ಟ ಒಪ್ಪಂದದಡಿ ನೀಡಿದ ಹಣವನ್ನು ಮರುಪಾವತಿಸದಿದ್ದಾಗ ಸಾಲ ನೀಡಿದವರಿಗೆ ಅಸಲು ಮೊತ್ತ ಹಾಗೂ ನ್ಯಾಯಸಮ್ಮತ ಬಡ್ಡಿ/ಪರಿಹಾರ ವಸೂಲಿ ಮಾಡುವ ಹಕ್ಕಿದೆ.'
      },
      {
        sectionRef: 'Code of Civil Procedure, 1908 — Order XXXVII (Rules 1–3)',
        headingEn: 'Summary Suit Procedure for Written Debts & Liquidated Demands',
        headingKn: 'ಲಿಖಿತ ಸಾಲ, ಪ್ರಾಮಿಸರಿ ನೋಟ್ & ಇನ್‌ವಾಯ್ಸ್‌ಗಳಿಗೆ ಸಾರಾಂಶ ದಾವೆ (Summary Suit)',
        summaryEn: 'Where the debt is backed by a written contract, promissory note, bill of exchange, or signed invoice, the creditor can file a faster Summary Suit where the defendant must seek court leave to defend.',
        summaryKn: 'ಪ್ರಾಮಿಸರಿ ನೋಟ್, ಲಿಖಿತ ಒಪ್ಪಂದ ಅಥವಾ ಸಹಿ ಮಾಡಿದ ಇನ್‌ವಾಯ್ಸ್ ಇದ್ದರೆ CPC Order XXXVII ಅಡಿ ವೇಗವಾದ ಸಾರಾಂಶ ದಾವೆ ಹೂಡಬಹುದು.'
      },
      {
        sectionRef: 'Limitation Act, 1963 — Arts. 19, 21 & Sec. 18',
        headingEn: '3-Year Limitation Period & Extension via Signed Written Acknowledgment',
        headingKn: '3 ವರ್ಷಗಳ ಕಾಲಮಿತಿ & ಲಿಖಿತ ಒಪ್ಪಿಗೆಯಿಂದ ಅವಧಿ ವಿಸ್ತರಣೆ',
        summaryEn: 'A civil recovery suit must be filed within 3 years from the date the loan was advanced (Art. 19/21); a signed written acknowledgment made before expiry starts a fresh 3-year period (Sec. 18).',
        summaryKn: 'ಹಣ ನೀಡಿದ ದಿನಾಂಕದಿಂದ 3 ವರ್ಷಗಳೊಳಗೆ ಸಿವಿಲ್ ದಾವೆ ಹೂಡಬೇಕು; ಕಾಲಮಿತಿ ಮುಗಿಯುವ ಮುನ್ನವೇ ಬಾಕಿದಾರರು ಲಿಖಿತವಾಗಿ ಸಾಲ ಒಪ್ಪಿಕೊಂಡರೆ (Sec. 18) ಹೊಸ 3 ವರ್ಷದ ಅವಧಿ ಸಿಗುತ್ತದೆ.'
      }
    ],
    schedule: {
      titleEn: 'Pre-Litigation Recovery Evidence & Notice Protocol',
      titleKn: 'ದಾವೆ ಪೂರ್ವ ಹಣ ವಸೂಲಾತಿ ದಾಖಲೆ & ನೋಟಿಸ್ ಕ್ರಮ',
      pointsEn: [
        'Dispatch the demand notice via Registered Post (RPAD) or Speed Post and keep both the postal receipt and India Post delivery tracking copy.',
        'Preserve bank statements, UPI UTR numbers, WhatsApp admissions (with BSA Sec. 63 certificate), and promissory notes.',
        'For dishonoured cheques, prefer the statutory 30-day NI Act Sec. 138 demand notice timeline instead of waiting.'
      ],
      pointsKn: [
        'ಬೇಡಿಕೆ ನೋಟಿಸ್ ಅನ್ನು ನೋಂದಾಯಿತ ಅಂಚೆ (RPAD) ಅಥವಾ ಸ್ಪೀಡ್ ಪೋಸ್ಟ್ ಮೂಲಕ ಕಳುಹಿಸಿ, ಅಂಚೆ ರಸೀದಿ ಮತ್ತು ತಲುಪಿದ ಟ್ರ್ಯಾಕಿಂಗ್ ಪ್ರತಿಯನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಇಡಿ.',
        'ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್, UPI UTR ಸಂಖ್ಯೆ, ಪ್ರಾಮಿಸರಿ ನೋಟ್ ಹಾಗೂ WhatsApp ಒಪ್ಪಿಗೆ ಸಂದೇಶಗಳನ್ನು (BSA Sec. 63 ಪ್ರಮಾಣಪತ್ರ ಸಹಿತ) ಉಳಿಸಿ.',
        'ಬಾಕಿ ಹಣಕ್ಕೆ ಚೆಕ್ ಬೌನ್ಸ್ ಆಗಿದ್ದರೆ 30 ದಿನದೊಳಗೆ NI Act ಕಲಂ 138 ನೋಟಿಸ್ ಕಳುಹಿಸುವುದು ಹೆಚ್ಚು ಪರಿಣಾಮಕಾರಿ.'
      ]
    }
  },
  'pauthi-khata': {
    id: 'pauthi-khata',
    actTitleEn: 'Karnataka Land Revenue Act, 1964 (Secs. 128–129), BBMP Act 2020 & e-Swathu Rules',
    actTitleKn: 'ಕರ್ನಾಟಕ ಭೂ ಕಂದಾಯ ಕಾಯ್ದೆ, 1964 (ಕಲಂ 128–129), BBMP ಕಾಯ್ದೆ 2020 & ಇ-ಸ್ವತ್ತು ನಿಯಮಗಳು',
    citationBadge: 'KLR Act Secs. 128–129 • BBMP e-Aasthi • RDPR e-Swathu',
    effectiveNoteEn: 'Pauthi Khata (succession mutation) enters legal heirs into revenue/municipal records using Death Certificate & Nadakacheri Family Tree; it does not replace title partition.',
    effectiveNoteKn: 'ಪೌತಿ ಖಾತಾ ಮರಣ ಪ್ರಮಾಣಪತ್ರ & ನಾಡಕಚೇರಿ ವಂಶವೃಕ್ಷದ ಆಧಾರದ ಮೇಲೆ ವಾರಸುದಾರರ ಹೆಸರನ್ನು ಕಂದಾಯ/ಖಾತಾ ದಾಖಲೆಗೆ ಸೇರಿಸುತ್ತದೆ (ಇದು ಸ್ವತಂತ್ರ ಆಸ್ತಿ ಪಾಲುಪಟ್ಟಿಗೆ ಪರ್ಯಾಯವಲ್ಲ).',
    officialPortalLabel: 'Karnataka Bhoomi — Land Records Portal',
    officialDeepUrl: 'https://landrecords.karnataka.gov.in/Service2/',
    lastVerifiedDate: '2026-12-19',
    sections: [
      {
        sectionRef: 'Karnataka Land Revenue Act, 1964 — Secs. 128 & 129',
        headingEn: 'Agricultural Land Pauthi Khata Mutation (Bhoomi RTC)',
        headingKn: 'ಕೃಷಿ ಭೂಮಿಯ ಪೌತಿ ಖಾತಾ ಮ್ಯುಟೇಷನ್ (ಭೂಮಿ ಪಹಣಿ / RTC)',
        summaryEn: 'Heirs acquiring agricultural land by succession must report to the Tahsildar/Nadakacheri; after verifying Death Certificate, Family Tree, and issuing public notice under Sec. 129, Mutation Register (MR) and RTC are updated.',
        summaryKn: 'ಕೃಷಿ ಜಮೀನಿನ ಖಾತೆದಾರರು ಮೃತಪಟ್ಟಾಗ ತಹಶೀಲ್ದಾರ್ / ನಾಡಕಚೇರಿಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಬೇಕು; ಕಲಂ 129 ರ ನೋಟಿಸ್ ಅವಧಿ ನಂತರ ಮ್ಯುಟೇಷನ್ (MR) ಆಗಿ RTC ಯಲ್ಲಿ ವಾರಸುದಾರರ ಹೆಸರು ಸೇರುತ್ತದೆ.'
      },
      {
        sectionRef: 'BBMP Act, 2020 & Karnataka Municipalities Act, 1964',
        headingEn: 'Urban Khata Transfer by Inheritance (BBMP / ULB e-Aasthi)',
        headingKn: 'ನಗರ ಆಸ್ತಿ ಉತ್ತರಾಧಿಕಾರ ಖಾತಾ ವರ್ಗಾವಣೆ (BBMP / ULB ಇ-ಆಸ್ತಿ)',
        summaryEn: 'For Bengaluru (BBMP/GBA) and municipal ULB properties, legal heirs apply online via e-Aasthi with Death Certificate, Family Tree, up-to-date tax paid receipt, and e-KYC to transfer e-Khata.',
        summaryKn: 'ಬೆಂಗಳೂರು (BBMP/GBA) ಮತ್ತು ನಗರಸಭೆ ವ್ಯಾಪ್ತಿಯ ಆಸ್ತಿಗಳಿಗೆ ಮರಣ ಪ್ರಮಾಣಪತ್ರ, ವಂಶವೃಕ್ಷ, ಇತ್ತೀಚಿನ ತೆರಿಗೆ ರಸೀದಿ ಮತ್ತು ಆಧಾರ್ e-KYC ಯೊಂದಿಗೆ e-Aasthi ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಬೇಕು.'
      },
      {
        sectionRef: 'Karnataka Gram Swaraj & Panchayat Raj Act — e-Swathu Rules',
        headingEn: 'Gram Panchayat Succession Transfer (e-Swathu Form 9 & 11B)',
        headingKn: 'ಗ್ರಾಮ ಪಂಚಾಯತಿ ಪೌತಿ ಖಾತಾ (ಇ-ಸ್ವತ್ತು Form 9 & 11B)',
        summaryEn: 'Non-agricultural residential sites and houses within Gram Panchayat limits are mutated into heirs names by the PDO after Gram Panchayat resolution and e-Swathu verification.',
        summaryKn: 'ಗ್ರಾಮ ಪಂಚಾಯತಿ ವ್ಯಾಪ್ತಿಯ ಮನೆ/ನಿವೇಶನಗಳಿಗೆ PDO ಮೂಲಕ ಪಂಚಾಯತಿ ಠರಾವಿನೊಂದಿಗೆ ಇ-ಸ್ವತ್ತು (Form 9 & 11B) ಖಾತಾ ವರ್ಗಾವಣೆ ನಡೆಯುತ್ತದೆ.'
      }
    ],
    schedule: {
      titleEn: 'Mandatory Karnataka Pauthi Khata Annexures',
      titleKn: 'ಕರ್ನಾಟಕ ಪೌತಿ ಖಾತಾ ಕಡ್ಡಾಯ ಲಗತ್ತು ದಾಖಲೆಗಳು',
      pointsEn: [
        'Official Death Certificate of the deceased khata-holder and Nadakacheri / Atalji Janasnehi Kendra Family Tree (Vamshavruksha).',
        'Latest RTC / previous Khata extract, up-to-date property tax receipt, and copy of registered title deed.',
        'Aadhaar copies of all surviving Class-I legal heirs; if mutating into a single heir name, notarised NOC/Relinquishment Deed may be required.'
      ],
      pointsKn: [
        'ಮೃತ ಖಾತೆದಾರರ ಅಧಿಕೃತ ಮರಣ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ನಾಡಕಚೇರಿ / ಅಟಲ್‌ಜಿ ಜನಸ್ನೇಹಿ ಕೇಂದ್ರದಿಂದ ಪಡೆದ ವಂಶವೃಕ್ಷ (Family Tree).',
        'ಇತ್ತೀಚಿನ ಪಹಣಿ (RTC) / ಹಳೆಯ ಖಾತಾ ನಕಲು, ನವೀಕೃತ ತೆರಿಗೆ ಪಾವತಿ ರಸೀದಿ ಮತ್ತು ಆಸ್ತಿ ಕ್ರಯಪತ್ರದ ಪ್ರತಿ.',
        'ಎಲ್ಲಾ ಕಾನೂನುಬದ್ಧ ವಾರಸುದಾರರ ಆಧಾರ್ ಪ್ರತಿಗಳು (ಒಬ್ಬರೇ ವಾರಸುದಾರರ ಹೆಸರಿಗೆ ಖಾತಾ ಬೇಕಿದ್ದರೆ ನೋಂದಾಯಿತ ಹಕ್ಕು ಬಿಡುಗಡೆ ಪತ್ರ / NOC ಅಗತ್ಯವಾಗಬಹುದು).'
      ]
    }
  }
};

export function getStatutoryEntry(id: string | null | undefined): StatutoryEntry | null {
  if (!id) return null;
  return (STATUTORY_ENTRIES as Record<string, StatutoryEntry>)[id] ?? null;
}