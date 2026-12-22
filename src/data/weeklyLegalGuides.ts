export type GuideCategory =
  | 'CRIMINAL_POLICE'
  | 'CYBER_DIGITAL'
  | 'CONSUMER_RTI'
  | 'PROPERTY_MONEY'
  | 'LEGAL_AID'
  | 'FAMILY_SENIOR_LABOUR';

export type GuideActionTarget =
  | { kind: 'wizard'; id: 'police-bnss' | 'rti' | 'consumer' | 'rental-11m' | 'cheque-138' | 'rti-second-appeal' | 'senior-citizen' | 'simple-will' | 'special-poa' }
  | {
      kind: 'tool';
      id: 'bns-converter' | 'limitation' | 'cyber-fraud' | 'digital-evidence' | 'legal-aid' | 'calculators';
    }
  | { kind: 'kit'; id: 'ni138' | 'ka-property' | 'blr-rental' | 'wa-exhibit' };

export interface WeeklyLegalGuide {
  id: string;
  weekLabelKn: string;
  weekLabelEn: string;
  category: GuideCategory;
  titleKn: string;
  titleEn: string;
  summaryKn: string;
  summaryEn: string;
  lawBasis: string;
  applicabilityKn: string;
  applicabilityEn: string;
  officialSourceName: string;
  officialUrl: string;
  lastVerifiedDate: string;
  stepsKn: string[];
  stepsEn: string[];
  alternativesKn: string;
  alternativesEn: string;
  cautionKn: string;
  cautionEn: string;
  action: GuideActionTarget;
  actionLabelKn: string;
  actionLabelEn: string;
}

export const WEEKLY_LEGAL_GUIDES: WeeklyLegalGuide[] = [
  {
    id: 'fir-refusal-bnss',
    weekLabelKn: 'ವಾರ 01 • ಪೊಲೀಸ್ & FIR ಹಕ್ಕು',
    weekLabelEn: 'Week 01 • Police & FIR Rights',
    category: 'CRIMINAL_POLICE',
    titleKn: 'ಪೊಲೀಸ್ FIR ದಾಖಲಿಸಲು ನಿರಾಕರಿಸಿದರೆ ನಾಗರಿಕರ ಕಾನೂನು ಹಕ್ಕುಗಳು',
    titleEn: 'Citizen Remedies When Police Refuse to Register an FIR (BNSS)',
    summaryKn:
      'ಗಂಭೀರ (Cognizable) ಅಪರಾಧ ನಡೆದಾಗ ಠಾಣೆಯಲ್ಲಿ FIR ಆಗದಿದ್ದರೆ BNSS ಸೆಕ್ಷನ್ 173 ಮತ್ತು 173(4) ಅಡಿ ಲಿಖಿತ ದೂರು, ರಸೀದಿ ಮತ್ತು SP/DCP ಮೇಲ್ಮನವಿ ಕ್ರಮಗಳ ಸರಳ ಮಾರ್ಗದರ್ಶಿ.',
    summaryEn:
      'Step-by-step guidance on written complaints, receipts, and SP/DCP escalation under BNSS Sec. 173 & 173(4) when a cognizable offence is not registered.',
    lawBasis: 'Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023 — Sections 173, 173(4) & 175(3)',
    applicabilityKn:
      'ಭಾರತದಾದ್ಯಂತ ಜುಲೈ 1, 2024 ರಿಂದ ಜಾರಿಯಲ್ಲಿದೆ (ಅದಕ್ಕೂ ಹಿಂದಿನ ಬಾಕಿ ಪ್ರಕರಣಗಳಿಗೆ CrPC ನಿಯಮಗಳು ಅನ್ವಯಿಸಬಹುದು).',
    applicabilityEn:
      'In force across India from 1 July 2024 (prior pending proceedings may continue under CrPC transition rules).',
    officialSourceName: 'India Code — BNSS, 2023 (Act Page)',
    officialUrl: 'https://indiacode.gov.in/handle/123456789/568091',
    lastVerifiedDate: '2026-12-17',
    stepsKn: [
      'ಘಟನೆಯ ದಿನಾಂಕ, ಸಮಯ, ಸ್ಥಳ, ಸಾಕ್ಷ್ಯಗಳು ಮತ್ತು ಆರ್ಥಿಕ/ದೈಹಿಕ ವಿವರಗಳನ್ನು ಸ್ಪಷ್ಟವಾದ ಲಿಖಿತ ದೂರಿನಲ್ಲಿ ಸಿದ್ಧಪಡಿಸಿ.',
      'ಠಾಣಾಧಿಕಾರಿ (SHO) ಅವರಿಗೆ ದೂರು ನೀಡಿ ಸ್ವೀಕೃತಿ ರಸೀದಿ (Acknowledgement / Diary entry) ಪಡೆದುಕೊಳ್ಳಿ; ಮೌಖಿಕವಾಗಿ ನಿರಾಕರಿಸಿದರೆ ಸಹಿ ಹಾಕಿದ ಪ್ರತಿಯನ್ನು ಸಲ್ಲಿಸಿ.',
      'ದೂರು ಸ್ವೀಕರಿಸದಿದ್ದರೆ ಅಥವಾ FIR ದಾಖಲಾಗದಿದ್ದರೆ ಅದೇ ದೂರಿನ ಪ್ರತಿಯನ್ನು Registered Post / Speed Post ಮೂಲಕ SP / DCP ಅವರಿಗೆ ಕಳುಹಿಸಿ (BNSS Sec. 173(4)).',
      'ಅಲ್ಲಿಯೂ ಕ್ರಮವಾಗದಿದ್ದರೆ ಅಗತ್ಯ ದಾಖಲೆಗಳೊಂದಿಗೆ ಸಂಬಂಧಿತ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ನ್ಯಾಯಾಲಯದಲ್ಲಿ (BNSS Sec. 175(3)) ವಕೀಲರ ಮೂಲಕ ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಆಯ್ಕೆಯನ್ನು ಪರಿಶೀಲಿಸಿ.'
    ],
    stepsEn: [
      'Prepare a clear, factual written complaint with dates, times, location, witnesses, and supporting records.',
      'Submit it to the Station House Officer (SHO) and request a written acknowledgement/receipt.',
      'If refused, send the complaint via Registered Post / Speed Post to the SP or DCP under Sec. 173(4) BNSS.',
      'If inaction continues, consult an advocate regarding remedies before the jurisdictional Magistrate under BNSS Sec. 175(3).'
    ],
    alternativesKn:
      'ಆಸ್ತಿ, ಹಣಕಾಸು ಅಥವಾ ಕುಟುಂಬ ಸಂಬಂಧಿ ಸಿವಿಲ್ ವಿವಾದಗಳಿಗೆ ಲೋಕ ಅದಾಲತ್, ಮಧ್ಯಸ್ಥಿಕೆ (Mediation) ಅಥವಾ ಉಚಿತ ಕಾನೂನು ನೆರವು (15100) ಪರಿಗಣಿಸಬಹುದು.',
    alternativesEn:
      'For civil, monetary, or family disputes, consider Lok Adalat, mediation, or free legal aid guidance (15100).',
    cautionKn:
      'ಸುಳ್ಳು ಅಥವಾ ದ್ವೇಷಪೂರಿತ ದೂರು ನೀಡುವುದು ಗಂಭೀರ ಕಾನೂನು ಅಪರಾಧವಾಗಬಹುದು. ಎಲ್ಲಾ ದಿನಾಂಕ ಮತ್ತು ವಿವರಗಳನ್ನು ನಿಖರವಾಗಿ ಬರೆಯಿರಿ.',
    cautionEn:
      'Filing false or malicious complaints carries serious legal consequences. Keep all dates and facts accurate.',
    action: { kind: 'wizard', id: 'police-bnss' },
    actionLabelKn: 'ಪೊಲೀಸ್ / SP-DCP ದೂರು ಕರಡು ರಚಿಸಿ',
    actionLabelEn: 'Draft Police / SP-DCP Complaint'
  },
  {
    id: 'cyber-fraud-digital-arrest',
    weekLabelKn: 'ವಾರ 02 • ಸೈಬರ್ ಸುರಕ್ಷತೆ & 1930',
    weekLabelEn: 'Week 02 • Cyber Safety & 1930',
    category: 'CYBER_DIGITAL',
    titleKn: 'ಸೈಬರ್ ಹಣಕಾಸು ವಂಚನೆ & ನಕಲಿ "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ಬೆದರಿಕೆ ತಡೆ',
    titleEn: 'Cyber Fraud Golden Hour (1930) & Fake "Digital Arrest" Awareness',
    summaryKn:
      'ಹಣ ಕಳೆದುಕೊಂಡ ತಕ್ಷಣದ ಗೋಲ್ಡನ್ ಅವರ್ ಕ್ರಮಗಳು ಮತ್ತು ಪೊಲೀಸ್/CBI/ED/ಕೋರ್ಟ್ ಹೆಸರಿನಲ್ಲಿ ಬರುವ ನಕಲಿ ವಿಡಿಯೋ ಕರೆಗಳನ್ನು ಗುರುತಿಸುವ ವಿಧಾನ.',
    summaryEn:
      'Immediate Golden Hour steps for financial cyber fraud and how to spot fake police, CBI, ED, or court video call scams.',
    lawBasis: 'Bharatiya Nyaya Sanhita (BNS), 2023 • Information Technology Act, 2000',
    applicabilityKn:
      'ಭಾರತದಾದ್ಯಂತ ಜಾರಿಯಲ್ಲಿದೆ — 1930 ಸಹಾಯವಾಣಿ ಮತ್ತು cybercrime.gov.in ಮೂಲಕ 24×7 ವರದಿ ಸಲ್ಲಿಸಬಹುದು.',
    applicabilityEn:
      'Applicable nationwide — incident reporting via 1930 and cybercrime.gov.in operates 24×7.',
    officialSourceName: 'National Cyber Crime Reporting Portal',
    officialUrl: 'https://cybercrime.gov.in',
    lastVerifiedDate: '2026-12-17',
    stepsKn: [
      'ತಕ್ಷಣ 1930 ಸಹಾಯವಾಣಿಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು cybercrime.gov.in ನಲ್ಲಿ ವಂಚನೆಯ ವಿವರ ದಾಖಲಿಸಿ (ಹಣ ಹೋದ ತಕ್ಷಣ ವರದಿ ಮಾಡುವುದರಿಂದ ಬ್ಯಾಂಕ್ ತಡೆ ಹಿಡಿಯುವ ಸಾಧ್ಯತೆ ಹೆಚ್ಚಿರುತ್ತದೆ).',
      'ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಅಥವಾ UPI ಆ್ಯಪ್ ಮೂಲಕ ಸಂಬಂಧಿತ ಖಾತೆ/ಕಾರ್ಡ್/UPI ವಿವರಗಳನ್ನು ತಕ್ಷಣ ಬ್ಲಾಕ್ ಮಾಡಿ ಮತ್ತು UTR / ವಹಿವಾಟು ಸಂಖ್ಯೆಗಳನ್ನು ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ತೆಗೆದಿಡಿ.',
      'ಪೊಲೀಸ್, CBI, ED ಅಥವಾ ನ್ಯಾಯಾಲಯ WhatsApp/Skype/ವಿಡಿಯೋ ಕರೆ ಮೂಲಕ "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ಮಾಡುವುದಿಲ್ಲ ಅಥವಾ ಹಣ ವರ್ಗಾಯಿಸಲು ಹೇಳುವುದಿಲ್ಲ — ತಕ್ಷಣ ಕರೆ ಕಡಿತಗೊಳಿಸಿ.',
      'ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್, SMS/ಇಮೇಲ್ ಎಚ್ಚರಿಕೆಗಳು ಮತ್ತು UTR ವಿವರಗಳೊಂದಿಗೆ ಹತ್ತಿರದ ಸೈಬರ್ ಕ್ರೈಂ ಠಾಣೆಯಲ್ಲಿ ದೂರು ದಾಖಲಿಸಿ.'
    ],
    stepsEn: [
      'Call 1930 immediately and log the incident on cybercrime.gov.in — prompt reporting improves freeze chances.',
      'Alert your bank/card/UPI provider immediately and preserve UTR numbers, timestamps, and transaction IDs.',
      'Hang up on any caller claiming "digital arrest" or demanding transfers over a video call.',
      'Lodge a formal complaint at your cyber crime police station with statements and UTR records.'
    ],
    alternativesKn:
      'ಬ್ಯಾಂಕ್ ನಿರ್ಲಕ್ಷ್ಯ ಅಥವಾ ಅನಧಿಕೃತ ವಹಿವಾಟಿನ ಪ್ರಕರಣಗಳಲ್ಲಿ ಬ್ಯಾಂಕ್ ಗ್ರಾಹಕ ಕುಂದುಕೊರತೆ ವಿಭಾಗ ಮತ್ತು RBI ಒಂಬುಡ್ಸ್‌ಮನ್ ಮಾರ್ಗವನ್ನೂ ಪರಿಶೀಲಿಸಬಹುದು.',
    alternativesEn:
      'For unresolved unauthorized bank debits, you can also escalate through bank grievance redressal and the RBI Ombudsman mechanism.',
    cautionKn:
      'ಅಪರಿಚಿತ ಲಿಂಕ್, APK ಫೈಲ್ ಅಥವಾ ಕರೆ-ಫಾರ್ವರ್ಡಿಂಗ್ (*21* / *401*) ಕೋಡ್‌ಗಳನ್ನು ಡಯಲ್ ಮಾಡಬೇಡಿ. OTP ಯಾರಿಗೂ ಹೇಳಬೇಡಿ.',
    cautionEn:
      'Avoid unknown links, APK files, or caller-prompted call-forwarding codes. Never share OTPs or banking PINs.',
    action: { kind: 'tool', id: 'cyber-fraud' },
    actionLabelKn: 'ಸೈಬರ್ 1930 & ನಕಲಿ ಕರೆ ಪರಿಶೀಲಕ ತೆರೆಯಿರಿ',
    actionLabelEn: 'Open 1930 & Scam Call Verifier'
  },
  {
    id: 'consumer-ejagriti-guide',
    weekLabelKn: 'ವಾರ 03 • ಗ್ರಾಹಕ ಹಕ್ಕುಗಳು',
    weekLabelEn: 'Week 03 • Consumer Rights',
    category: 'CONSUMER_RTI',
    titleKn: 'ದೋಷಪೂರಿತ ವಸ್ತು ಅಥವಾ ಸೇವಾ ಲೋಪಕ್ಕೆ ಗ್ರಾಹಕ ದೂರು ಸಿದ್ಧತೆ',
    titleEn: 'Preparing a Consumer Complaint for Defective Goods or Services',
    summaryKn:
      'ಆನ್‌ಲೈನ್ ಖರೀದಿ, ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ ಅಥವಾ ಸೇವಾ ಲೋಪಕ್ಕೆ ಬಿಲ್, ವಾರಂಟಿ ಮತ್ತು ನೋಟಿಸ್ ದಾಖಲೆಗಳನ್ನು ಜೋಡಿಸಿ e-Jagriti ಮೂಲಕ ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಮಾರ್ಗದರ್ಶಿ.',
    summaryEn:
      'How consumers organize invoices, warranties, and written notices before filing before the appropriate Consumer Commission.',
    lawBasis: 'Consumer Protection Act, 2019 — Sections 34, 35, 47 & 58',
    applicabilityKn:
      'ಭಾರತದಾದ್ಯಂತ ಜಾರಿಯಲ್ಲಿದೆ — ಸಾಮಾನ್ಯವಾಗಿ ದಾವೆ ಹಕ್ಕು ಹುಟ್ಟಿದ 2 ವರ್ಷಗಳ ಕಾಲಮಿತಿ ಅನ್ವಯಿಸುತ್ತದೆ.',
    applicabilityEn:
      'Applies across India — typically subject to a 2-year limitation period from the date the cause of action arises.',
    officialSourceName: 'e-Jagriti Consumer Commission Portal',
    officialUrl: 'https://e-jagriti.gov.in',
    lastVerifiedDate: '2026-12-17',
    stepsKn: [
      'ಇನ್‌ವಾಯ್ಸ್/ಬಿಲ್, ವಾರಂಟಿ ಕಾರ್ಡ್, ಪಾವತಿ ರಸೀದಿ ಮತ್ತು ಕಂಪನಿಗೆ ಕಳುಹಿಸಿದ ಇಮೇಲ್/ಸಂದೇಶಗಳನ್ನು ಒಂದೆಡೆ ಜೋಡಿಸಿ.',
      'ಮಾರಾಟಗಾರ ಅಥವಾ ಸೇವಾ ಸಂಸ್ಥೆಗೆ ಲಿಖಿತ ದೂರು/ನೋಟಿಸ್ ನೀಡಿ ಸರಿಪಡಿಸಲು, ಬದಲಾಯಿಸಲು ಅಥವಾ ಹಣ ಮರುಪಾವತಿಗೆ ಅವಕಾಶ ನೀಡಿ.',
      'ಪಾವತಿಸಿದ ಮೊತ್ತದ ಆಧಾರದ ಮೇಲೆ ಜಿಲ್ಲಾ (District), ರಾಜ್ಯ (State) ಅಥವಾ ರಾಷ್ಟ್ರೀಯ (National) ಆಯೋಗದ ವ್ಯಾಪ್ತಿ ಪರಿಶೀಲಿಸಿ.',
      'ಘಟನೆಯ ಕಾಲಾನುಕ್ರಮ ಮತ್ತು ದಾಖಲೆಗಳ ಪಟ್ಟಿಯೊಂದಿಗೆ e-Jagriti ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ದೂರು ಸಲ್ಲಿಸುವ ಕ್ರಮವನ್ನು ಅನುಸರಿಸಿ.'
    ],
    stepsEn: [
      'Collect invoices, warranty cards, payment proofs, and written chats/emails with the seller or service provider.',
      'Send a written complaint/notice seeking repair, replacement, or refund before escalating.',
      'Confirm District, State, or National Commission jurisdiction based on the amount paid as consideration.',
      'Organize a chronology and annexure index for filing through e-Jagriti.'
    ],
    alternativesKn:
      'ಆಯೋಗದ ವಿಚಾರಣೆಗೂ ಮುನ್ನ ಕಂಪನಿಯ ಗ್ರಾಹಕ ಕುಂದುಕೊರತೆ ಕೋಶ ಅಥವಾ ಗ್ರಾಹಕ ಮಧ್ಯಸ್ಥಿಕೆ (Consumer Mediation) ಮೂಲಕ ಶೀಘ್ರ ಪರಿಹಾರಕ್ಕೆ ಪ್ರಯತ್ನಿಸಬಹುದು.',
    alternativesEn:
      'Pre-complaint grievance escalation or Consumer Mediation can resolve many refund/replacement disputes faster.',
    cautionKn:
      '2 ವರ್ಷಗಳ ಕಾಲಮಿತಿ ಮೀರಿದರೆ ವಿಳಂಬ ಮನ್ನಾ (Condonation) ನ್ಯಾಯಾಲಯದ ವಿವೇಚನೆಗೆ ಒಳಪಟ್ಟಿರುತ್ತದೆ; ಸಮಯಕ್ಕೆ ಸರಿಯಾಗಿ ದಾಖಲೆ ಸಿದ್ಧಪಡಿಸಿ.',
    cautionEn:
      'Delay beyond the 2-year period depends on discretionary condonation for sufficient cause; keep track of timelines.',
    action: { kind: 'wizard', id: 'consumer' },
    actionLabelKn: 'ಗ್ರಾಹಕ ದೂರು ಕರಡು ರಚಿಸಿ',
    actionLabelEn: 'Draft Consumer Complaint'
  },
  {
    id: 'rti-application-guide',
    weekLabelKn: 'ವಾರ 04 • ಮಾಹಿತಿ ಹಕ್ಕು (RTI)',
    weekLabelEn: 'Week 04 • Right to Information',
    category: 'CONSUMER_RTI',
    titleKn: 'ಸರ್ಕಾರಿ ಕಚೇರಿಯಿಂದ ನಿಖರ ಮಾಹಿತಿ ಪಡೆಯಲು RTI ಅರ್ಜಿ ನಿಯಮಗಳು',
    titleEn: 'Writing Clear RTI Applications & First Appeals (Karnataka & Central)',
    summaryKn:
      'ಅರ್ಜಿ ತಿರಸ್ಕಾರವಾಗದಂತೆ ನಿರ್ದಿಷ್ಟ ಕಡತ/ದಾಖಲೆ ಕೋರುವ ವಿಧಾನ, ಶುಲ್ಕ/BPL ವಿನಾಯಿತಿ ಮತ್ತು 30 ದಿನಗಳಲ್ಲಿ ಉತ್ತರ ಬಾರದಿದ್ದರೆ ಪ್ರಥಮ ಮೇಲ್ಮನವಿ ಕ್ರಮ.',
    summaryEn:
      'How to request specific existing records, note fee/BPL rules, and file a First Appeal if delayed or denied.',
    lawBasis: 'Right to Information Act, 2005 — Sections 6, 7 & 19(1)',
    applicabilityKn:
      'ಕರ್ನಾಟಕ ರಾಜ್ಯ ಹಾಗೂ ಕೇಂದ್ರ ಸರ್ಕಾರದ ಸಾರ್ವಜನಿಕ ಪ್ರಾಧಿಕಾರಗಳಿಗೆ ಅನ್ವಯಿಸುತ್ತದೆ (ಸಾಮಾನ್ಯವಾಗಿ 30 ದಿನಗಳ ಉತ್ತರ ಅವಧಿ; ಜೀವ/ಸ್ವಾತಂತ್ರ್ಯದ ವಿಷಯಕ್ಕೆ 48 ಗಂಟೆಗಳು).',
    applicabilityEn:
      'Applies to Karnataka and Central public authorities (typical 30-day PIO reply window; 48 hours for life or liberty matters).',
    officialSourceName: 'Karnataka RTI Online Portal',
    officialUrl: 'https://rtionline.karnataka.gov.in',
    lastVerifiedDate: '2026-12-17',
    stepsKn: [
      '"ಏಕೆ / ಹೇಗೆ" ಎಂಬ ಅಭಿಪ್ರಾಯ ಪ್ರಶ್ನೆಗಳ ಬದಲು ಕಚೇರಿಯಲ್ಲಿ ಲಭ್ಯವಿರುವ ನಿರ್ದಿಷ್ಟ ಕಡತ, ಆದೇಶ, ಸುತ್ತೋಲೆ ಅಥವಾ ದಾಖಲೆಯ ಪ್ರತಿಯನ್ನು ಕೋರಿ.',
      'ಪೂರ್ಣ ಹೆಸರು, ಪತ್ರ ವ್ಯವಹಾರದ ವಿಳಾಸ, ಸಂಪರ್ಕ ವಿವರ ಮತ್ತು ನಿಗದಿತ ಅರ್ಜಿ ಶುಲ್ಕ (ಅಥವಾ BPL ದೃಢೀಕರಣ) ಲಗತ್ತಿಸಿ.',
      'ಅರ್ಜಿ ಸಲ್ಲಿಸಿದ ದಿನಾಂಕ ಮತ್ತು ರಸೀದಿ/ಅಂಚೆ ಟ್ರ್ಯಾಕಿಂಗ್ ಸಂಖ್ಯೆಯನ್ನು ಸುರಕ್ಷಿತವಾಗಿಡಿ (ಸಾಮಾನ್ಯವಾಗಿ 30 ದಿನಗಳ ಅವಧಿ).',
      'ಉತ್ತರ ಬಾರದಿದ್ದರೆ, ಅಪೂರ್ಣ ಅಥವಾ ತಪ್ಪು ಮಾಹಿತಿ ನೀಡಿದ್ದರೆ First Appellate Authority (FAA) ಅವರಿಗೆ ಪ್ರಥಮ ಮೇಲ್ಮನವಿ ಸಲ್ಲಿಸಿ.'
    ],
    stepsEn: [
      'Request specific existing files, orders, circulars, or certified copies rather than open-ended "why" questions.',
      'Attach full applicant details and the prescribed application fee (or BPL exemption record).',
      'Preserve the submission receipt or postal tracking slip to monitor the 30-day statutory clock.',
      'File a First Appeal before the First Appellate Authority if the reply is delayed, incomplete, or refused.'
    ],
    alternativesKn:
      'ಪ್ರಮಾಣೀಕೃತ ನಕಲು ಪ್ರತಿಗಳು ಸಾರ್ವಜನಿಕ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ (Bhoomi, Kaveri, Sakala) ಲಭ್ಯವಿದ್ದರೆ ನೇರವಾಗಿ ಅಲ್ಲಿಂದಲೇ ವೇಗವಾಗಿ ಪಡೆಯಬಹುದು.',
    alternativesEn:
      'Where records already exist on public portals (Bhoomi, Kaveri, Sakala), downloading directly is usually faster than filing an RTI.',
    cautionKn:
      'ಮೂರನೇ ವ್ಯಕ್ತಿಯ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ ಅಥವಾ ಕಾಯ್ದೆಯ ಸೆಕ್ಷನ್ 8 ರ ವಿನಾಯಿತಿ ವ್ಯಾಪ್ತಿಯ ಮಾಹಿತಿಯನ್ನು ಕೋರುವಾಗ ಕಾನೂನು ಮಿತಿಗಳನ್ನು ಗಮನಿಸಿ.',
    cautionEn:
      'Keep statutory exemptions (such as Sec. 8) and third-party privacy restrictions in mind when drafting queries.',
    action: { kind: 'wizard', id: 'rti' },
    actionLabelKn: 'RTI ಅರ್ಜಿ ಕರಡು ರಚಿಸಿ',
    actionLabelEn: 'Draft RTI Application'
  },
  {
    id: 'karnataka-rtc-ec-ekhata',
    weekLabelKn: 'ವಾರ 05 • ಕರ್ನಾಟಕ ಆಸ್ತಿ ದಾಖಲೆಗಳು',
    weekLabelEn: 'Week 05 • Karnataka Property Records',
    category: 'PROPERTY_MONEY',
    titleKn: 'ಕರ್ನಾಟಕದಲ್ಲಿ ಆಸ್ತಿ ಖರೀದಿ/ಪರಿಶೀಲನೆ: RTC, EC, e-Khata & e-Swathu',
    titleEn: 'Property Due Diligence in Karnataka: RTC, EC, e-Khata & e-Swathu',
    summaryKn:
      'ಬೆಂಗಳೂರು (BBMP/GBA), ನಗರಸಭೆ, ಗ್ರಾಮ ಪಂಚಾಯತಿ ಮತ್ತು ಕೃಷಿ ಭೂಮಿಗೆ ಯಾವ ದಾಖಲೆಗಳನ್ನು ಎಲ್ಲಿ ಪರಿಶೀಲಿಸಬೇಕು ಮತ್ತು ಯಾವ Red-Flag ಗಳನ್ನು ಗಮನಿಸಬೇಕು.',
    summaryEn:
      'Which Karnataka records to inspect across BBMP/GBA, ULBs, Gram Panchayats, and agricultural land, plus key red flags.',
    lawBasis: 'Registration Act, 1908 • Karnataka Land Revenue Act, 1964 • PTCL Act, 1978',
    applicabilityKn:
      'ಕರ್ನಾಟಕ ರಾಜ್ಯ ವ್ಯಾಪ್ತಿಗೆ ಅನ್ವಯಿಸುತ್ತದೆ — ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಯ ನಿಯಮಗಳು ಹಾಗೂ ಕಾವೇರಿ 2.0 ನೋಂದಣಿ ಸೂಚನೆಗಳು ಕಾಲಕಾಲಕ್ಕೆ ನವೀಕರಣಗೊಳ್ಳಬಹುದು.',
    applicabilityEn:
      'Applies to Karnataka — municipal portal workflows and Kaveri 2.0 registration requirements can update periodically.',
    officialSourceName: 'Bhoomi Karnataka Portal',
    officialUrl: 'https://landrecords.karnataka.gov.in',
    lastVerifiedDate: '2026-12-17',
    stepsKn: [
      'ಆಸ್ತಿ ಯಾವ ವ್ಯಾಪ್ತಿಯಲ್ಲಿದೆ (ಬೆಂಗಳೂರು e-Aasthi, ನಗರಸಭೆ ULB, ಗ್ರಾಮ ಪಂಚಾಯತಿ e-Swathu ಅಥವಾ ಕೃಷಿ ಭೂಮಿ RTC) ಎಂದು ಗುರುತಿಸಿ.',
      'ಕಾವೇರಿ 2.0 ಮೂಲಕ ಋಣಭಾರ ಪ್ರಮಾಣಪತ್ರ (EC — Form 15/16) ಮತ್ತು ಕೃಷಿ ಭೂಮಿಯಾಗಿದ್ದರೆ Bhoomi RTC ಯ ಕಾಲಂ 3, 9, 10, 11 ಮತ್ತು 12 ಪರಿಶೀಲಿಸಿ.',
      'ಹಿಂದಿನ ಮಾಲೀಕರ ದಾಖಲೆಗಳ ಸರಣಿ (Chain of Title), ಮ್ಯುಟೇಶನ್ (MR) ಮತ್ತು ವಂಶವೃಕ್ಷ/ವಾರಸುದಾರರ ಸಮ್ಮತಿಯನ್ನು ತಾಳೆ ಹಾಕಿ.',
      'ಮುಂಗಡ ಹಣ ನೀಡುವ ಮುನ್ನ 13–30 ವರ್ಷಗಳ ದಾಖಲೆಗಳನ್ನು ಕರ್ನಾಟಕದ ಅನುಭವಿ ಆಸ್ತಿ ವಕೀಲರಿಂದ ಲಿಖಿತ Title Opinion ಮಾಡಿಸಿಕೊಳ್ಳಿ.'
    ],
    stepsEn: [
      'Identify the property authority: Bengaluru e-Aasthi, ULB, Gram Panchayat e-Swathu, or agricultural Bhoomi RTC.',
      'Check Kaveri 2.0 EC (Form 15/16) and, for farmland, inspect RTC Columns 3, 9, 10, 11, and 12 on Bhoomi.',
      'Cross-verify the prior chain of title, mutation entries (MR), and genealogical tree/legal heir consents.',
      'Obtain a written Title Opinion covering 13–30 years of records from a qualified Karnataka advocate before paying advance.'
    ],
    alternativesKn:
      'ತಪ್ಪು ಕಂದಾಯ ನಮೂದುಗಳಿಗೆ Assistant Commissioner (Sec. 136(2) KLR Act) ಮೇಲ್ಮನವಿ, ಸಕಾಲ ಅಥವಾ ಕುಟುಂಬ ವಿವಾದಗಳಿಗೆ ಲೋಕ ಅದಾಲತ್ / ಮಧ್ಯಸ್ಥಿಕೆ ಪರಿಗಣಿಸಬಹುದು.',
    alternativesEn:
      'Wrong revenue entries may be challenged via AC appeal (Sec. 136(2) KLR Act), while family/boundary disputes can use Lok Adalat or mediation.',
    cautionKn:
      'ಖಾತಾ ಅಥವಾ ಪಹಣಿ ಮಾತ್ರ ಮಾಲೀಕತ್ವದ ಅಂತಿಮ ಪತ್ರವಲ್ಲ; ನೋಂದಣಿಯಾಗದ GPA ಅಥವಾ ಮೌಖಿಕ ಭರವಸೆಗಳ ಮೇಲೆ ಹಣ ಪಾವತಿಸಬೇಡಿ.',
    cautionEn:
      'Khata or RTC alone does not prove title; avoid relying on unregistered GPAs or verbal assurances.',
    action: { kind: 'kit', id: 'ka-property' },
    actionLabelKn: 'ಕರ್ನಾಟಕ ಆಸ್ತಿ ಡಿಕೋಡರ್ ತೆರೆಯಿರಿ',
    actionLabelEn: 'Open Karnataka Property Decoder'
  },
  {
    id: 'bengaluru-rental-deposit',
    weekLabelKn: 'ವಾರ 06 • ಮನೆ ಬಾಡಿಗೆ & ಠೇವಣಿ',
    weekLabelEn: 'Week 06 • Rental & Security Deposit',
    category: 'PROPERTY_MONEY',
    titleKn: 'ಬೆಂಗಳೂರು ಬಾಡಿಗೆ ಒಪ್ಪಂದ, ಪೇಂಟಿಂಗ್ ಷರತ್ತು & ಠೇವಣಿ ಮರುಪಾವತಿ',
    titleEn: 'Bengaluru Rental Agreements, Painting Clauses & Deposit Recovery',
    summaryKn:
      'ಠೇವಣಿ ಮರುಪಾವತಿ ದಿನಾಂಕ, 12 ತಿಂಗಳ ನೋಂದಣಿ ನಿಯಮ, ಪೇಂಟಿಂಗ್ ಕಡಿತ ಮತ್ತು ಮನೆ ಸೇರುವ/ಬಿಡುವ ದಿನದ ದಾಖಲೆಗಳ ಸರಳ ಮಾರ್ಗದರ್ಶಿ.',
    summaryEn:
      'Practical guide covering deposit refund clauses, 12-month registration rules, painting deductions, and move-in records in Bengaluru.',
    lawBasis: 'Transfer of Property Act, 1882 • Registration Act, 1908 Sec. 17 • Karnataka Rent Act, 1999',
    applicabilityKn:
      'ಬೆಂಗಳೂರು ಮತ್ತು ಕರ್ನಾಟಕಕ್ಕೆ ಅನ್ವಯಿಸುತ್ತದೆ — Model Tenancy Act, 2021 ಕರ್ನಾಟಕದಲ್ಲಿ ಇನ್ನೂ ಜಾರಿಯಾಗಿಲ್ಲದ ಕಾರಣ ಲಿಖಿತ ಒಪ್ಪಂದದ ಷರತ್ತುಗಳೇ ಪ್ರಮುಖವಾಗುತ್ತವೆ.',
    applicabilityEn:
      'Applies to Bengaluru & Karnataka — since the Model Tenancy Act, 2021 is not yet enacted in Karnataka, mutually signed lease clauses govern.',
    officialSourceName: 'Kaveri 2.0 Karnataka',
    officialUrl: 'https://kaveri.karnataka.gov.in',
    lastVerifiedDate: '2026-12-17',
    stepsKn: [
      'ಭದ್ರತಾ ಠೇವಣಿ (Security Deposit) ಮರುಪಾವತಿ ದಿನಾಂಕ ಮತ್ತು ಕಡಿತದ ನಿಯಮಗಳನ್ನು ಒಪ್ಪಂದದಲ್ಲಿ ಸ್ಪಷ್ಟವಾಗಿ ಬರೆಸಿ.',
      '12 ತಿಂಗಳು ಅಥವಾ ಹೆಚ್ಚಿನ ಅವಧಿಯ ಒಪ್ಪಂದವಾದರೆ ಕಾವೇರಿ 2.0 ಮೂಲಕ ನೋಂದಣಿ ಮತ್ತು ಮುದ್ರಾಂಕ ಶುಲ್ಕದ ನಿಯಮ ಪಾಲಿಸಿ.',
      'ಮನೆ ಸೇರುವ ದಿನವೇ ಪ್ರತಿ ಕೋಣೆ, ಗೋಡೆ, ಫ್ಯಾನ್, ಗೀಸರ್ ಹಾಗೂ BESCOM/BWSSB ಮೀಟರ್ ರೀಡಿಂಗ್ ಫೋಟೋಗಳನ್ನು ಮಾಲೀಕರೊಂದಿಗೆ ಹಂಚಿಕೊಳ್ಳಿ.',
      'ಠೇವಣಿ ಹಾಗೂ ಬಾಡಿಗೆಯನ್ನು ಬ್ಯಾಂಕ್ ವರ್ಗಾವಣೆ/UPI ಮೂಲಕವೇ ಪಾವತಿಸಿ; ವಾರ್ಷಿಕ ಬಾಡಿಗೆ ₹1,00,000 ಮೀರಿದರೆ HRA ಗಾಗಿ ಮಾಲೀಕರ PAN ಸೇರಿಸಿ.'
    ],
    stepsEn: [
      'Specify exact security deposit refund timelines and deduction terms inside the signed agreement.',
      'Follow Sub-Registrar registration and stamp duty rules on Kaveri 2.0 for leases of 12 months or more.',
      'Share date-stamped photos of all rooms, fixtures, and BESCOM/BWSSB meter readings on move-in day.',
      'Pay rent and deposit via bank transfer/UPI; record landlord PAN where annual rent exceeds ₹1,00,000 for HRA.'
    ],
    alternativesKn:
      'ಠೇವಣಿ ವಾಪಸ್ ಕೊಡದಿದ್ದರೆ ಲಿಖಿತ ಲೀಗಲ್ ನೋಟಿಸ್ (RPAD), DLSA/ಲೋಕ ಅದಾಲತ್ ಮಧ್ಯಸ್ಥಿಕೆ ಅಥವಾ 3 ವರ್ಷಗಳ ಕಾಲಮಿತಿಯೊಳಗೆ ಸಿವಿಲ್ ಹಣ ವಸೂಲಿ ದಾವೆ ಪರಿಶೀಲಿಸಬಹುದು.',
    alternativesEn:
      'If a deposit is unfairly withheld, pursue a written RPAD notice, DLSA/Lok Adalat mediation, or a civil recovery suit (within 3 years).',
    cautionKn:
      'ಕಾನೂನು ಪ್ರಕ್ರಿಯೆಯಿಲ್ಲದೆ ಬಲವಂತವಾಗಿ ಬೀಗ ಹಾಕುವುದು ಅಥವಾ ನೀರು/ವಿದ್ಯುತ್ ಕಡಿತಗೊಳಿಸುವುದು ಕಾನೂನುಬಾಹಿರ.',
    cautionEn:
      'Forcible lockout or disconnecting essential utilities without due legal process is unlawful.',
    action: { kind: 'kit', id: 'blr-rental' },
    actionLabelKn: 'ಬೆಂಗಳೂರು ಬಾಡಿಗೆ Red-Flag ಪರಿಶೀಲಕ ತೆರೆಯಿರಿ',
    actionLabelEn: 'Open Bengaluru Rental Checker'
  },
  {
    id: 'cheque-bounce-ni138',
    weekLabelKn: 'ವಾರ 07 • ಚೆಕ್ ಬೌನ್ಸ್ (Sec. 138)',
    weekLabelEn: 'Week 07 • Cheque Bounce (Sec. 138)',
    category: 'PROPERTY_MONEY',
    titleKn: 'ಚೆಕ್ ಬೌನ್ಸ್ ಆದರೆ ತಪ್ಪಿಸಬಾರದ 4 ಕಾನೂನು ಗಡುವುಗಳು (NI Act Sec. 138)',
    titleEn: '4 Statutory Deadlines After a Cheque Bounce (NI Act Sec. 138)',
    summaryKn:
      '3 ತಿಂಗಳ ಚೆಕ್ ಅವಧಿ, ಬ್ಯಾಂಕ್ Return Memo ನಿಂದ 30 ದಿನದ ನೋಟಿಸ್, 15 ದಿನದ ಪಾವತಿ ಅವಕಾಶ ಮತ್ತು Sec. 142(1)(b) ಅಡಿ 1 ತಿಂಗಳ ನ್ಯಾಯಾಲಯ ದೂರಿನ ಲೆಕ್ಕಾಚಾರ.',
    summaryEn:
      'Clear walkthrough of the 3-month validity, 30-day demand notice, 15-day payment wait, and 1-month Magistrate filing deadlines.',
    lawBasis: 'Negotiable Instruments Act, 1881 — Sections 138, 142, 143A, 147 & 148',
    applicabilityKn:
      'ಭಾರತದಾದ್ಯಂತ ಜಾರಿಯಲ್ಲಿದೆ — ಜುಲೈ 1, 2024 ನಂತರವೂ NI Act ವಿಶೇಷ ಕಾಯ್ದೆಯಾಗಿ ಮುಂದುವರೆದಿದೆ (ಪ್ರಕ್ರಿಯೆಗೆ BNSS, 2023 ಅನ್ವಯಿಸುತ್ತದೆ).',
    applicabilityEn:
      'Central Act in force nationwide — continues post-1 July 2024 alongside BNSS, 2023 for procedure.',
    officialSourceName: 'India Code — NI Act, 1881',
    officialUrl: 'https://indiacode.gov.in/handle/123456789/548923',
    lastVerifiedDate: '2026-12-17',
    stepsKn: [
      'ಚೆಕ್ ಮೇಲಿನ ದಿನಾಂಕದಿಂದ 3 ತಿಂಗಳೊಳಗೆ ಬ್ಯಾಂಕ್‌ಗೆ ಹಾಜರುಪಡಿಸಿರುವುದನ್ನು ಮತ್ತು ಬ್ಯಾಂಕ್ ಸೀಲ್ ಸಹಿತ Return Memo ದಿನಾಂಕವನ್ನು ಗಮನಿಸಿ.',
      'Return Memo ಸಿಕ್ಕ 30 ದಿನಗಳೊಳಗೆ ವಕೀಲರ ಮೂಲಕ RPAD / Speed Post ನಲ್ಲಿ ಲಿಖಿತ Statutory Demand Notice ಕಳುಹಿಸಿ.',
      'ಎದುರುದಾರರಿಗೆ ನೋಟಿಸ್ ತಲುಪಿದ ದಿನದಿಂದ 15 ದಿನಗಳ ಪಾವತಿ ಅವಕಾಶ ಮುಗಿಯುವವರೆಗೆ ಕಾಯಿರಿ (16ನೇ ದಿನ ದಾವೆ ಹಕ್ಕು ಆರಂಭ).',
      'ಪಾವತಿ ಆಗದಿದ್ದರೆ 1 ತಿಂಗಳೊಳಗೆ ನಿಮ್ಮ (Payee) ಬ್ಯಾಂಕ್ ಶಾಖೆಯ ವ್ಯಾಪ್ತಿಯ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ನ್ಯಾಯಾಲಯದಲ್ಲಿ ದೂರು ಸಲ್ಲಿಸಲು ವಕೀಲರನ್ನು ಸಂಪರ್ಕಿಸಿ.'
    ],
    stepsEn: [
      'Confirm the cheque was presented within 3 months and preserve the stamped Bank Return Memo.',
      'Send a written Statutory Demand Notice via RPAD / Speed Post within 30 days of receiving the Return Memo.',
      'Wait 15 days from drawer receipt of the notice; cause of action arises on the 16th day.',
      'If unpaid, prepare to file before the Magistrate court having jurisdiction over the payee bank branch within 1 month.'
    ],
    alternativesKn:
      'Sec. 147 ಅಡಿ ಲೋಕ ಅದಾಲತ್ ಅಥವಾ ಮಧ್ಯಸ್ಥಿಕೆಯ ಮೂಲಕ ರಾಜಿ (Compounding) ಸಾಧ್ಯ; ಅವಧಿ ಮೀರಿದ ಚೆಕ್‌ಗಳಿಗೆ ಸಿವಿಲ್ ಹಣ ವಸೂಲಿ ದಾವೆ ಪರಿಶೀಲಿಸಬಹುದು.',
    alternativesEn:
      'Compounding/settlement under Sec. 147 via Lok Adalat or mediation is lawful; stale cheques may still be pursued via civil recovery.',
    cautionKn:
      'ಉಡುಗೊರೆ/ದಾನ ಅಥವಾ ಕಾಲಮಿತಿ ಮೀರಿದ ಸಾಲಕ್ಕೆ ಕೊಟ್ಟ ಚೆಕ್‌ಗಳಿಗೆ ಸಾಮಾನ್ಯವಾಗಿ Sec. 138 ಅನ್ವಯಿಸುವುದಿಲ್ಲ. ಮೂಲ ಚೆಕ್ ಮತ್ತು ಅಂಚೆ ರಸೀದಿಗೆ ಹಾನಿ ಮಾಡಬೇಡಿ.',
    cautionEn:
      'Gifts, charity, or time-barred debts generally do not attract Sec. 138. Keep original cheque and postal slips safe.',
    action: { kind: 'kit', id: 'ni138' },
    actionLabelKn: 'Sec. 138 ಚೆಕ್ ಬೌನ್ಸ್ ಟ್ರ್ಯಾಕರ್ ತೆರೆಯಿರಿ',
    actionLabelEn: 'Open Sec. 138 Cheque Bounce Tracker'
  },
  {
    id: 'whatsapp-bsa63-evidence',
    weekLabelKn: 'ವಾರ 08 • ಡಿಜಿಟಲ್ ಸಾಕ್ಷ್ಯ (BSA 63)',
    weekLabelEn: 'Week 08 • Digital Evidence (BSA 63)',
    category: 'CYBER_DIGITAL',
    titleKn: 'WhatsApp ಚಾಟ್ & ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳನ್ನು ಕೋರ್ಟ್ ಸಾಕ್ಷ್ಯವಾಗಿ ಉಳಿಸುವ ವಿಧಾನ',
    titleEn: 'Preserving WhatsApp Chats & Digital Records Under BSA Sec. 63',
    summaryKn:
      'ಜುಲೈ 1, 2024 ರಿಂದ ಹಳೆಯ Sec. 65B ಬದಲಿಗೆ BSA ಸೆಕ್ಷನ್ 63 ಜಾರಿಯಲ್ಲಿದೆ — ಮೂಲ ಚಾಟ್ ರಕ್ಷಣೆ, SHA-256 ಹ್ಯಾಶ್ ಮತ್ತು Part A / Part B ಪ್ರಮಾಣಪತ್ರದ ವಿವರ.',
    summaryEn:
      'How to preserve exported WhatsApp chats, mobile numbers, local SHA-256 hashes, and mandatory BSA Sec. 63(4) certificates.',
    lawBasis: 'Bharatiya Sakshya Adhiniyam (BSA), 2023 — Section 63 & Schedule Part A / B',
    applicabilityKn:
      'ಭಾರತದಾದ್ಯಂತ ಜುಲೈ 1, 2024 ರಿಂದ ಜಾರಿಯಲ್ಲಿದೆ (Indian Evidence Act Sec. 65B ಸ್ಥಾನದಲ್ಲಿ).',
    applicabilityEn:
      'In force nationwide from 1 July 2024, replacing Sec. 65B of the Indian Evidence Act, 1872.',
    officialSourceName: 'India Code — BSA, 2023',
    officialUrl: 'https://indiacode.gov.in/handle/123456789/496549',
    lastVerifiedDate: '2026-12-17',
    stepsKn: [
      'ಮೂಲ ಫೋನ್‌ನಲ್ಲಿರುವ WhatsApp ಚಾಟ್ ಅನ್ನು ಅಳಿಸಬೇಡಿ; ಫೋನ್ ಸಂಖ್ಯೆ (+91...) ಕಾಣುವಂತೆ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ತೆಗೆದು ಇಟ್ಟುಕೊಳ್ಳಿ.',
      'WhatsApp "Export Chat" ಮೂಲಕ ಮೂಲ .txt ಫೈಲ್ ತೆಗೆದು ಅದನ್ನು ಎಡಿಟ್ ಮಾಡದೆ ಪ್ರತ್ಯೇಕವಾಗಿ ಸುರಕ್ಷಿತಗೊಳಿಸಿ.',
      'SHA-256 ಹ್ಯಾಶ್ ಮೌಲ್ಯ ಮತ್ತು ಕ್ರಮಬದ್ಧ ಅನೆಕ್ಸರ್ PDF ತಯಾರಿಸಿ (ಇದು ಫೈಲ್ ಬದಲಾಗಿಲ್ಲ ಎಂಬುದನ್ನು ದಾಖಲಿಸುತ್ತದೆ).',
      'ನ್ಯಾಯಾಲಯಕ್ಕೆ ಸಲ್ಲಿಸುವ ಮುನ್ನ ವಕೀಲರ ಮೂಲಕ BSA Sec. 63(4) ಪ್ರಮಾಣಪತ್ರ (Schedule Part A & Part B) ಸಿದ್ಧಪಡಿಸಿ.'
    ],
    stepsEn: [
      'Keep the source WhatsApp chat intact on the original phone and capture screenshots showing actual phone numbers.',
      'Export the unmodified .txt chat log and preserve the original copy separately.',
      'Generate a local SHA-256 integrity hash and a numbered Annexure PDF without editing messages.',
      'Complete the statutory BSA Sec. 63(4) certificate (Schedule Part A & Part B) with your advocate before filing.'
    ],
    alternativesKn:
      'ಮೂಲ ಫೋನ್ ಕಳೆದುಹೋಗುವ ಮುನ್ನ ಬ್ಯಾಕಪ್ ಮತ್ತು ವಕೀಲರ ದೃಢೀಕರಣದೊಂದಿಗೆ ಇಮೇಲ್/ಬ್ಯಾಂಕ್ UTR ನಂತಹ ಪೂರಕ ಸಾಕ್ಷ್ಯಗಳನ್ನೂ ಒಟ್ಟಾಗಿ ಜೋಡಿಸಿ.',
    alternativesEn:
      'Pair electronic chat records with corroborating documents such as bank UTR statements, invoices, and emails.',
    cautionKn:
      'SHA-256 ಹ್ಯಾಶ್ ಅಥವಾ ಮುದ್ರಿತ PDF ಒಂದೇ ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಸ್ವಯಂಚಾಲಿತ ಸಾಕ್ಷ್ಯ ಸ್ವೀಕಾರಾರ್ಹತೆ ನೀಡುವುದಿಲ್ಲ — Sec. 63(4) ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ನ್ಯಾಯಾಲಯದ ಪರಿಶೀಲನೆ ಅಗತ್ಯ.',
    cautionEn:
      'A SHA-256 hash or printout alone does not grant automatic admissibility; a valid Sec. 63(4) certificate and court scrutiny remain required.',
    action: { kind: 'kit', id: 'wa-exhibit' },
    actionLabelKn: 'WhatsApp ಸಾಕ್ಷ್ಯ ಫಾರ್ಮ್ಯಾಟರ್ ತೆರೆಯಿರಿ',
    actionLabelEn: 'Open WhatsApp Exhibit Formatter'
  },
  {
    id: 'free-legal-aid-kslsa',
    weekLabelKn: 'ವಾರ 09 • ಉಚಿತ ಕಾನೂನು ನೆರವು',
    weekLabelEn: 'Week 09 • Free Legal Aid',
    category: 'LEGAL_AID',
    titleKn: 'ಕರ್ನಾಟಕದಲ್ಲಿ ಉಚಿತ ವಕೀಲರು & ಕಾನೂನು ನೆರವು ಪಡೆಯುವುದು ಹೇಗೆ? (KSLSA / 15100)',
    titleEn: 'Who Qualifies for Free Legal Aid in Karnataka? (LSA Act Sec. 12)',
    summaryKn:
      'ಮಹಿಳೆಯರು, ಮಕ್ಕಳು, SC/ST, ಹಿರಿಯ ನಾಗರಿಕರು/ವಿಕಲಚೇತನರು ಹಾಗೂ ಕರ್ನಾಟಕದ ₹3,00,000 ವಾರ್ಷಿಕ ಆದಾಯ ಮಿತಿಯೊಳಗಿನ ನಾಗರಿಕರಿಗೆ ಉಚಿತ ಕಾನೂನು ನೆರವು ಪಡೆಯುವ ವಿವರ.',
    summaryEn:
      'Eligibility under Sec. 12 of the Legal Services Authorities Act, Karnataka’s ₹3,00,000 income ceiling, and KSLSA / Tele-Law access.',
    lawBasis: 'Legal Services Authorities Act, 1987 — Section 12 & Article 39A',
    applicabilityKn:
      'ಕರ್ನಾಟಕದಲ್ಲಿ KSLSA / DLSA / TLSC ಮತ್ತು ರಾಷ್ಟ್ರೀಯ NALSA (15100) ಮೂಲಕ ಲಭ್ಯ; ಆದಾಯ ಮಿತಿ ರಾಜ್ಯದಿಂದ ರಾಜ್ಯಕ್ಕೆ ಬದಲಾಗಬಹುದು.',
    applicabilityEn:
      'Available across Karnataka via KSLSA / DLSA / TLSC and NALSA (15100); income ceilings vary by state.',
    officialSourceName: 'KSLSA Karnataka (karnataka.nalsa.gov.in)',
    officialUrl: 'https://karnataka.nalsa.gov.in/',
    lastVerifiedDate: '2026-12-17',
    stepsKn: [
      'ಮೊದಲು ನಮ್ಮ ಅರ್ಹತಾ ಪರಿಶೀಲಕದಲ್ಲಿ Sec. 12 LSA Act ವರ್ಗ ಅಥವಾ ಕರ್ನಾಟಕದ ₹3,00,000 ವಾರ್ಷಿಕ ಆದಾಯ ಮಿತಿಯನ್ನು ಪರೀಕ್ಷಿಸಿ.',
      'ಗುರುತಿನ ಚೀಟಿ, ಆದಾಯ/ಜಾತಿ/ಅರ್ಹತಾ ಪ್ರಮಾಣಪತ್ರ (ಅನ್ವಯವಾಗಿದ್ದರೆ) ಮತ್ತು ಪ್ರಕರಣದ ಸಂಕ್ಷಿಪ್ತ ದಾಖಲೆಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಿ.',
      'ತಾಲೂಕು (TLSC), ಜಿಲ್ಲಾ (DLSA) ಅಥವಾ ರಾಜ್ಯ ಕಾನೂನು ಸೇವಾ ಪ್ರಾಧಿಕಾರಕ್ಕೆ (KSLSA) ಅರ್ಜಿ ಸಲ್ಲಿಸಿ ಅಥವಾ 15100 ಗೆ ಕರೆ ಮಾಡಿ.',
      'ಪ್ರಾಥಮಿಕ ಕಾನೂನು ಮಾರ್ಗದರ್ಶನಕ್ಕೆ NALSA Tele-Law ಸೇವೆಯನ್ನೂ ಬಳಸಿಕೊಳ್ಳಬಹುದು.'
    ],
    stepsEn: [
      'Check eligibility under Sec. 12 LSA Act categories or Karnataka’s ₹3,00,000 annual income limit.',
      'Keep ID proof, relevant income/category certificate (if applicable), and core case papers ready.',
      'Apply at your nearest TLSC, DLSA, or KSLSA office, or call the 15100 helpline.',
      'Consider Tele-Law / NALSA portals for initial legal guidance before court filing.'
    ],
    alternativesKn:
      'ಕೋರ್ಟ್ ಮೆಟ್ಟಿಲು ಹತ್ತುವ ಮುನ್ನ DLSA ನಡೆಸುವ ಲೋಕ ಅದಾಲತ್ ಮತ್ತು Pre-Litigation Mediation ಮೂಲಕ ವೆಚ್ಚವಿಲ್ಲದೆ ರಾಜಿ ಪ್ರಯತ್ನಿಸಬಹುದು.',
    alternativesEn:
      'DLSA-led Lok Adalat and Pre-Litigation Mediation offer zero-fee settlement pathways for eligible disputes.',
    cautionKn:
      'ಉಚಿತ ಕಾನೂನು ನೆರವಿನ ಹೆಸರಿನಲ್ಲಿ ಯಾವುದೇ ಅನಧಿಕೃತ ಮಧ್ಯವರ್ತಿಗಳಿಗೆ ಹಣ ನೀಡಬೇಡಿ; ಅಧಿಕೃತ KSLSA/DLSA ಕಚೇರಿಗಳನ್ನೇ ಸಂಪರ್ಕಿಸಿ.',
    cautionEn:
      'Never pay unauthorized middlemen claiming to arrange free legal aid; approach official KSLSA/DLSA offices directly.',
    action: { kind: 'tool', id: 'legal-aid' },
    actionLabelKn: 'ಉಚಿತ ಕಾನೂನು ನೆರವು ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ',
    actionLabelEn: 'Check Free Legal Aid Eligibility'
  },
  {
    id: 'bns-bnss-bsa-2024-transition',
    weekLabelKn: 'ವಾರ 10 • ಹೊಸ ಕ್ರಿಮಿನಲ್ ಕಾಯ್ದೆಗಳು',
    weekLabelEn: 'Week 10 • 2024 Criminal Codes',
    category: 'CRIMINAL_POLICE',
    titleKn: 'IPC / CrPC / IEA ↔ BNS / BNSS / BSA: ಯಾವಾಗ ಯಾವ ಕಾಯ್ದೆ ಅನ್ವಯ?',
    titleEn: 'IPC / CrPC / IEA vs BNS / BNSS / BSA: Pre & Post 1 July 2024 Rules',
    summaryKn:
      'ಜುಲೈ 1, 2024 ಕ್ಕೆ ಮೊದಲು ಮತ್ತು ನಂತರ ನಡೆದ ಘಟನೆಗಳಿಗೆ ಹಳೆಯ ಹಾಗೂ ಹೊಸ ಕ್ರಿಮಿನಲ್ ಕಾಯ್ದೆಗಳ ಅನ್ವಯಿಕತೆ ಮತ್ತು BNSS Sec. 531 ಪರಿವರ್ತನಾ ನಿಯಮದ ಸರಳ ವಿವರ.',
    summaryEn:
      'How to determine whether IPC/CrPC/IEA or BNS/BNSS/BSA applies using the 1 July 2024 cut-off and BNSS Sec. 531 savings rule.',
    lawBasis: 'BNS, 2023 • BNSS, 2023 (Sec. 531) • BSA, 2023',
    applicabilityKn:
      'ಭಾರತದಾದ್ಯಂತ ಜುಲೈ 1, 2024 ರಿಂದ ಜಾರಿ; ಅದಕ್ಕೂ ಹಿಂದಿನ ಘಟನೆ/ಬಾಕಿ ವಿಚಾರಣೆಗಳಿಗೆ ಪರಿವರ್ತನಾ ನಿಯಮಗಳು ಅನ್ವಯಿಸುತ್ತವೆ.',
    applicabilityEn:
      'Effective 1 July 2024 nationwide; pending investigations/trials prior to that date follow statutory savings provisions.',
    officialSourceName: 'India Code — BNS, 2023 (Act Page)',
    officialUrl: 'https://indiacode.gov.in/handle/123456789/568022',
    lastVerifiedDate: '2026-12-17',
    stepsKn: [
      'ಮೊದಲು ಘಟನೆ ನಡೆದ ದಿನಾಂಕ ಮತ್ತು FIR / ಅರ್ಜಿ ದಾಖಲಾದ ದಿನಾಂಕ ಜುಲೈ 1, 2024 ಕ್ಕೆ ಮೊದಲಾ ಅಥವಾ ನಂತರವಾ ಎಂದು ಗುರುತಿಸಿ.',
      'ಹಳೆಯ IPC/CrPC/IEA ಕಲಂ ಸಂಖ್ಯೆಗಳನ್ನು BNS/BNSS/BSA ಗೆ ನೇರವಾಗಿ ಊಹಿಸದೆ, ನಮ್ಮ Comparator ಸಾಧನದಲ್ಲಿ ಪಠ್ಯ ಮತ್ತು ಶಿಕ್ಷೆಯ ವ್ಯತ್ಯಾಸ ಪರಿಶೀಲಿಸಿ.',
      'ವಿದ್ಯುನ್ಮಾನ ದಾಖಲೆಗಳಿಗೆ (WhatsApp/ಇಮೇಲ್) ಜುಲೈ 1, 2024 ರ ನಂತರ BSA ಸೆಕ್ಷನ್ 63 ಪ್ರಮಾಣಪತ್ರದ ಅವಶ್ಯಕತೆ ಪರಿಶೀಲಿಸಿ.',
      'ಗೊಂದಲವಿದ್ದರೆ FIR/ನೋಟಿಸ್ ಪ್ರತಿ ಮತ್ತು India Code ಮೂಲ ಕಾಯ್ದೆಯನ್ನು ಇಟ್ಟುಕೊಂಡು ಅರ್ಹ ವಕೀಲರೊಂದಿಗೆ ದೃಢಪಡಿಸಿಕೊಳ್ಳಿ.'
    ],
    stepsEn: [
      'Check whether the offence date and FIR/proceeding start date fall before or after 1 July 2024.',
      'Do not guess section numbers from memory — compare actual substantive changes and penalties carefully.',
      'Check updated digital evidence requirements (BSA Sec. 63) for post-1 July 2024 filings.',
      'Cross-verify against official India Code text and confirm applicability with counsel for pending cases.'
    ],
    alternativesKn:
      'ಪ್ರಕರಣದ ಹಳೆಯ CNR ಸಂಖ್ಯೆಯ ಮೂಲಕ eCourts ಪೋರ್ಟಲ್‌ನಲ್ಲಿ (services.ecourts.gov.in) ಈಗಾಗಲೇ ದಾಖಲಾಗಿರುವ ಕಲಂಗಳನ್ನು ಪರಿಶೀಲಿಸಬಹುದು.',
    alternativesEn:
      'Verify exact sections recorded in an existing case using its CNR number on services.ecourts.gov.in.',
    cautionKn:
      'ಹಳೆಯ ಕಲಂ ಮತ್ತು ಹೊಸ ಕಲಂ ಸಂಖ್ಯೆಗಳು ಬಹುತೇಕ ಪ್ರಕರಣಗಳಲ್ಲಿ ಬದಲಾಗಿವೆ (ಉದಾ: IPC 420 ↔ BNS 318). ತಪ್ಪು ಕಲಂ ಉಲ್ಲೇಖದಿಂದ ಅರ್ಜಿ/ದೂರಿನಲ್ಲಿ ಗೊಂದಲ ಉಂಟಾಗಬಹುದು.',
    cautionEn:
      'Section numbers shifted substantially (e.g., IPC 420 vs BNS 318); citing outdated sections can create filing confusion.',
    action: { kind: 'tool', id: 'bns-converter' },
    actionLabelKn: 'IPC ↔ BNS ಪರಿವರ್ತಕ ಸಾಧನ ತೆರೆಯಿರಿ',
    actionLabelEn: 'Open IPC ↔ BNS Comparator'
  },
  {
    id: 'digital-arrest-unfreeze-guide',
    weekLabelKn: 'ವಾರ 11 • Digital Arrest & ಖಾತೆ ಮರುಪಾವತಿ',
    weekLabelEn: 'Week 11 • Digital Arrest & Account Refund',
    category: 'CYBER_DIGITAL',
    titleKn: '"Digital Arrest" ತುರ್ತು ರಕ್ಷಣೆ & ಸೈಬರ್ ಫ್ರೀಜ್ ಹಣ ಮರುಪಾವತಿ ಕ್ರಮ',
    titleEn: 'Surviving "Digital Arrest" Scams & Recovering Frozen Cyber Fraud Funds',
    summaryKn:
      'ಭಾರತೀಯ ಕಾನೂನಿನಲ್ಲಿ "Digital Arrest" ಎಂಬ ಪ್ರಕ್ರಿಯೆಯೇ ಇಲ್ಲ. ವೀಡಿಯೋ ಕರೆ ಬೆದರಿಕೆ ತಡೆಯುವ ಕ್ರಮ ಹಾಗೂ 1930 ಮೂಲಕ ಫ್ರೀಜ್ ಆದ ಹಣವನ್ನು ಮರಳಿ ಪಡೆಯುವ (BNSS Sec. 497) ಹಂತಗಳು.',
    summaryEn:
      'Indian law has no concept of "Digital Arrest". Practical steps to break video-call coercion and recover frozen fraud money under BNSS Sec. 497.',
    lawBasis: 'IT Act, 2000 — Secs. 66C & 66D; BNSS, 2023 — Secs. 35, 47, 106 & 497',
    applicabilityKn: 'ಭಾರತದಾದ್ಯಂತ ಜಾರಿ — CBI, ED, TRAI, RBI ಅಥವಾ ಪೊಲೀಸರು ಎಂದಿಗೂ WhatsApp/Skype ಮೂಲಕ ಬಂಧನ ಅಥವಾ ಹಣ ವರ್ಗಾವಣೆ ಕೇಳುವುದಿಲ್ಲ.',
    applicabilityEn: 'Pan-India — CBI, ED, TRAI, RBI, and Police NEVER conduct video-call arrests or ask you to transfer money to "verification accounts".',
    officialSourceName: 'National Cyber Crime Reporting Portal (1930)',
    officialUrl: 'https://cybercrime.gov.in',
    lastVerifiedDate: '2026-12-18',
    stepsKn: [
      'ತಕ್ಷಣ ವೀಡಿಯೋ ಕರೆ ಕಟ್ ಮಾಡಿ — ಯಾವುದೇ ಸರ್ಕಾರಿ ಸಂಸ್ಥೆಯು ವೀಡಿಯೋ ಕರೆಯಲ್ಲಿ ಬಂಧನ (Digital Arrest) ಮಾಡುವ ಕಾನೂನು ಭಾರತದಲ್ಲಿಲ್ಲ.',
      'ಹಣ ವರ್ಗಾವಣೆ ಆಗಿದ್ದರೆ 1 ಗಂಟೆಯೊಳಗೆ (Golden Hour) 1930 ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು cybercrime.gov.in ನಲ್ಲಿ UTR ಸಂಖ್ಯೆ ಸಹಿತ ದೂರು ದಾಖಲಿಸಿ.',
      'ದೂರು ಸಂಖ್ಯೆ (Acknowledgement No.) ಸಮೇತ ಹತ್ತಿರದ CEN ಸೈಬರ್ ಪೊಲೀಸ್ ಠಾಣೆಯಲ್ಲಿ FIR ದಾಖಲಿಸಿ ವಂಚಕರ ಖಾತೆ ಫ್ರೀಜ್ ಆದ ಬಗ್ಗೆ ದೃಢೀಕರಣ ಪಡೆಯಿರಿ.',
      'ವಂಚಕರ ಖಾತೆಯಲ್ಲಿ ಹಣ ಫ್ರೀಜ್ ಆಗಿದ್ದರೆ, ವಕೀಲರ ಮೂಲಕ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ನ್ಯಾಯಾಲಯದಲ್ಲಿ BNSS Sec. 497 (ಹಳೆಯ CrPC 451) ಅರ್ಜಿ ಸಲ್ಲಿಸಿ ಹಣ ಮರುಪಾವತಿ ಆದೇಶ ಪಡೆಯಿರಿ.'
    ],
    stepsEn: [
      'Disconnect the video call immediately—no Indian law permits arrest or interrogation over WhatsApp/Skype video calls.',
      'If money was transferred, call 1930 immediately and log UTR numbers on cybercrime.gov.in within the Golden Hour to trigger lien/freeze.',
      'File a formal FIR at your nearest CEN Cyber Police Station with your 1930 acknowledgement number to keep the bank freeze active.',
      'Once funds are confirmed frozen, move an application before the jurisdictional Magistrate under BNSS Sec. 497 (old CrPC 451) for release/refund.'
    ],
    alternativesKn: 'ಅನುಮಾನಾಸ್ಪದ ಕರೆ/ಸಂಖ್ಯೆಗಳನ್ನು ದೂರಸಂಪರ್ಕ ಇಲಾಖೆಯ Chakshu (Sanchar Saathi) ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ತಕ್ಷಣ ವರದಿ ಮಾಡಿ.',
    alternativesEn: 'Report suspected impersonation calls immediately on DoT’s Sanchar Saathi (Chakshu) portal even if no money was lost.',
    cautionKn: 'ಬೆದರಿಕೆಗೆ ಒಳಗಾಗಿ ಯಾವುದೇ "ಸುರಕ್ಷಿತ/ಪರಿಶೀಲನಾ ಖಾತೆ"ಗೆ ಹಣ ವರ್ಗಾಯಿಸಬೇಡಿ ಅಥವಾ ಸ್ಕ್ರೀನ್-ಶೇರ್ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ.',
    cautionEn: 'Never transfer money to any "RBI/Court verification account" or install screen-sharing apps under threat.',
    action: { kind: 'tool', id: 'cyber-fraud' },
    actionLabelKn: 'ಸೈಬರ್ 1930 & Digital Arrest ಸಾಧನ ತೆರೆಯಿರಿ',
    actionLabelEn: 'Open Cyber 1930 & Digital Arrest Tool'
  },
  {
    id: 'pauti-khata-vamshavruksha',
    weekLabelKn: 'ವಾರ 12 • ಪೌತಿ ಖಾತಾ & ವಂಶವೃಕ್ಷ',
    weekLabelEn: 'Week 12 • Pauti Khata & Family Tree',
    category: 'PROPERTY_MONEY',
    titleKn: 'ಪೌತಿ ಖಾತಾ (Pauti Khata) & ವಂಶವೃಕ್ಷ: ಮೃತ ಪೋಷಕರ ಆಸ್ತಿ ವರ್ಗಾವಣೆ ಮಾರ್ಗದರ್ಶಿ',
    titleEn: 'Pauti Khata & Vamshavruksha (Family Tree): Inheriting Property in Karnataka',
    summaryKn:
      'ಆಸ್ತಿ ಮಾಲೀಕರು ನಿಧನರಾದ ನಂತರ ಕಾನೂನುಬದ್ಧ ವಾರಸುದಾರರ ಹೆಸರಿಗೆ ಪಹಣಿ (RTC) ಅಥವಾ e-Khata ವರ್ಗಾಯಿಸುವ (ಪೌತಿ ಖಾತಾ) ಸಂಪೂರ್ಣ ಕರ್ನಾಟಕ ಪ್ರಕ್ರಿಯೆ.',
    summaryEn:
      'Step-by-step Karnataka procedure for transferring RTC / e-Khata to legal heirs (Pauti Khata) using Death Certificate and Nadakacheri Family Tree.',
    lawBasis: 'Karnataka Land Revenue Act, 1964 — Secs. 128 & 129; Hindu / Indian Succession Acts',
    applicabilityKn: 'ಕರ್ನಾಟಕದ ಕೃಷಿ ಭೂಮಿ (ಭೂಮಿ/ನಾಡಕಚೇರಿ), ನಗರ ಆಸ್ತಿ (BBMP/ULB e-Aasthi) ಮತ್ತು ಗ್ರಾಮ ಪಂಚಾಯಿತಿ (e-Swathu) ಆಸ್ತಿಗಳಿಗೆ ಅನ್ವಯ.',
    applicabilityEn: 'Applies across Karnataka for agricultural land (Bhoomi/Nadakacheri), urban properties (e-Aasthi), and Gram Panchayat properties (e-Swathu).',
    officialSourceName: 'Nadakacheri & Bhoomi Karnataka',
    officialUrl: 'https://landrecords.karnataka.gov.in',
    lastVerifiedDate: '2026-12-18',
    stepsKn: [
      'ಮೊದಲು ಮರಣ ಪ್ರಮಾಣಪತ್ರ (Death Certificate) ಪಡೆದು, ಎಲ್ಲಾ ಕಾನೂನುಬದ್ಧ ವಾರಸುದಾರರ ವಿವರದೊಂದಿಗೆ ನಾಡಕಚೇರಿಯಲ್ಲಿ (Atalji Janasnehi Kendra) ವಂಶವೃಕ್ಷ (Family Tree) ಪ್ರಮಾಣಪತ್ರ ಪಡೆಯಿರಿ.',
      'ಕೃಷಿ ಜಮೀನಿಗೆ ನಾಡಕಚೇರಿ/ತಹಶೀಲ್ದಾರ್ ಕಚೇರಿಯಲ್ಲಿ ಪೌತಿ ಖಾತಾ ಮ್ಯುಟೇಷನ್ (MR) ಅರ್ಜಿ ಸಲ್ಲಿಸಿ (ನಗರ ಆಸ್ತಿಗೆ e-Aasthi / BBMP ವಾರ್ಡ್ ಕಚೇರಿಯಲ್ಲಿ ಅರ್ಜಿ).',
      'ಪೌತಿ ಖಾತಾ ಅರ್ಜಿಗೆ 15 ದಿನಗಳ ಸಾರ್ವಜನಿಕ ಆಕ್ಷೇಪಣಾ ನೋಟಿಸ್ ಅವಧಿ ಇರುತ್ತದೆ; ಯಾವುದೇ ತಕರಾರು ಬಾರದಿದ್ದರೆ ಕಂದಾಯ ನಿರೀಕ್ಷಕರು (RI) ಮ್ಯುಟೇಷನ್ ಅನುಮೋದಿಸುತ್ತಾರೆ.',
      'ಅನುಮೋದನೆಯ ನಂತರ landrecords.karnataka.gov.in ನಲ್ಲಿ ಹೊಸ ಪಹಣಿ (Column 9) ಮತ್ತು MR ಪ್ರತಿಯನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ ಪರಿಶೀಲಿಸಿ.'
    ],
    stepsEn: [
      'Obtain the official Death Certificate and apply at Nadakacheri (Atalji Janasnehi Kendra) for a verified Family Tree (Vamshavruksha) listing all legal heirs.',
      'File the Pauti Khata mutation application at Nadakacheri/Tahsildar office for agricultural land (or e-Aasthi / Municipal office for urban sites).',
      'Karnataka Land Revenue Rules prescribe a 15-day public notice period for inheritance mutations; if uncontested, the Revenue Inspector certifies the MR entry.',
      'Verify that all legal heirs appear accurately in RTC Column 9 and retain a certified MR extract.'
    ],
    alternativesKn: 'ವಾರಸುದಾರರ ನಡುವೆ ಒಮ್ಮತವಿದ್ದರೆ ಪೌತಿ ಖಾತಾ ನಂತರ ನೋಂದಾಯಿತ ವಿಭಾಗ ಪತ್ರ (Partition Deed) ಅಥವಾ ಹಕ್ಕು ಬಿಡುಗಡೆ ಪತ್ರ (Release Deed) ಮಾಡಿಸಬಹುದು.',
    alternativesEn: 'Once Pauti Khata is entered jointly, heirs can execute a registered Partition Deed or Release Deed if they wish to divide shares.',
    cautionKn: 'ವಂಶವೃಕ್ಷದಲ್ಲಿ ಹೆಣ್ಣು ಮಕ್ಕಳು ಅಥವಾ ಯಾವುದೇ ಕಾನೂನುಬದ್ಧ ವಾರಸುದಾರರ ಹೆಸರನ್ನು ಮರೆಮಾಚುವುದು ಅಕ್ರಮವಾಗಿದ್ದು ಮುಂದೆ ಖಾತಾ ರದ್ದಾಗಬಹುದು.',
    cautionEn: 'Omitting daughters or any lawful Class-I legal heir from the Family Tree is unlawful and exposes the mutation to cancellation.',
    action: { kind: 'kit', id: 'ka-property' },
    actionLabelKn: 'ಕರ್ನಾಟಕ ಆಸ್ತಿ ಡಿಕೋಡರ್ ತೆರೆಯಿರಿ',
    actionLabelEn: 'Open Karnataka Property Decoder'
  },
  {
    id: 'senior-citizen-mwpsc-protection',
    weekLabelKn: 'ವಾರ 13 • ಹಿರಿಯ ನಾಗರಿಕರ ರಕ್ಷಣೆ',
    weekLabelEn: 'Week 13 • Senior Citizen Rights',
    category: 'FAMILY_SENIOR_LABOUR',
    titleKn: 'ಹಿರಿಯ ನಾಗರಿಕರ ಪೋಷಣೆ & ಷರತ್ತುಬದ್ಧ ದಾನಪತ್ರ ರದ್ದತಿ (MWPSC Act, 2007)',
    titleEn: 'Senior Citizen Maintenance, 90-Day AC Tribunal & Sec. 23 Gift Cancellation',
    summaryKn:
      'ಮಕ್ಕಳು ಅಥವಾ ವಾರಸುದಾರರು ಪೋಷಣೆ ನಿರಾಕರಿಸಿದಾಗ ಉಪ-ವಿಭಾಗಾಧಿಕಾರಿ (AC) ನ್ಯಾಯಾಧಿಕರಣದಲ್ಲಿ ವಕೀಲರಿಲ್ಲದೆ 90 ದಿನಗಳಲ್ಲಿ ಪರಿಹಾರ ಪಡೆಯುವ ಕಾನೂನು ಮಾರ್ಗದರ್ಶಿ.',
    summaryEn:
      'How parents and senior citizens can seek maintenance within 90 days before the Assistant Commissioner Tribunal and invoke Sec. 23 protection.',
    lawBasis: 'MWPSC Act, 2007 — Secs. 4, 5, 9(2), 16, 17 & 23; Urmila Dixit v. Sunil Sharan Dixit (2025 INSC 20)',
    applicabilityKn: '60+ ವರ್ಷದ ಹಿರಿಯ ನಾಗರಿಕರು ಮತ್ತು ಯಾವುದೇ ವಯಸ್ಸಿನ ಪೋಷಕರಿಗೆ ಭಾರತದಾದ್ಯಂತ ಅನ್ವಯ (ಸಹಾಯವಾಣಿ: 14567).',
    applicabilityEn: 'Applies pan-India to all parents (any age) and senior citizens aged 60+ (National Elderline: 14567).',
    officialSourceName: 'Ministry of Social Justice — Senior Citizens',
    officialUrl: 'https://socialjustice.gov.in',
    lastVerifiedDate: '2026-12-18',
    stepsKn: [
      'ನಿಮ್ಮ ಉಪ-ವಿಭಾಗಾಧಿಕಾರಿ (Assistant Commissioner) ಕಚೇರಿಯ ಹಿರಿಯ ನಾಗರಿಕರ ಪೋಷಣಾ ನ್ಯಾಯಾಧಿಕರಣಕ್ಕೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ (ಕಲಂ 17 ರಂತೆ ಇಲ್ಲಿ ವಕೀಲರ ಹಾಜರಾತಿ ಇಲ್ಲ).',
      'ವಯಸ್ಸಿನ ಪುರಾವೆ, ವೈದ್ಯಕೀಯ ಬಿಲ್‌ಗಳು ಮತ್ತು ಮಾಸಿಕ ವೆಚ್ಚದ ವಿವರ ಲಗತ್ತಿಸಿ — ಕಲಂ 9(2) ಅಡಿ ಟ್ರಿಬ್ಯುನಲ್ ಗರಿಷ್ಠ ₹10,000/ತಿಂಗಳು ಆದೇಶಿಸಬಹುದು.',
      '2007ರ ನಂತರ ಆರೈಕೆ ಷರತ್ತಿನೊಂದಿಗೆ ಮಾಡಿದ ದಾನ/ವರ್ಗಾವಣೆ ಪತ್ರದ ನಂತರ ಮಕ್ಕಳು ನಿರ್ಲಕ್ಷಿಸಿದರೆ ಕಲಂ 23 ಅಡಿ ರದ್ದತಿ ಮತ್ತು ಸ್ವಾಧೀನ ಮರುಸ್ಥಾಪನೆ ಕೋರಬಹುದು.',
      'ಟ್ರಿಬ್ಯುನಲ್ ಆದೇಶದಿಂದ ಅಸಮಾಧಾನವಿದ್ದರೆ ಹಿರಿಯ ನಾಗರಿಕರು 60 ದಿನಗಳಲ್ಲಿ ಜಿಲ್ಲಾಧಿಕಾರಿಗೆ (DC) ಮೇಲ್ಮನವಿ ಸಲ್ಲಿಸಬಹುದು (Sec. 16).'
    ],
    stepsEn: [
      'File a simple written application before the Maintenance Tribunal presided over by the Assistant Commissioner (no lawyer representation under Sec. 17).',
      'Attach age proof and medical/living bills; Sec. 9(2) allows up to ₹10,000/month from the Tribunal (90-day statutory disposal target).',
      'If property was transferred post-2007 subject to basic care and transferee neglects you, seek cancellation and possession restoration under Sec. 23 (affirmed in Urmila Dixit 2025).',
      'Senior citizens/parents may appeal an adverse order within 60 days before the Deputy Commissioner (Appellate Tribunal) under Sec. 16.'
    ],
    alternativesKn: 'ಮಾಸಿಕ ವೆಚ್ಚ ₹10,000 ಕ್ಕಿಂತ ಹೆಚ್ಚಿದ್ದರೆ ಪೋಷಕರು BNSS ಕಲಂ 144 ಅಡಿ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಮಿತಿಯಿಲ್ಲದ ಜೀವನಾಂಶ ಕೋರಬಹುದು.',
    alternativesEn: 'Where genuine medical/living needs exceed ₹10,000/month, parents can file under BNSS Sec. 144 before a Magistrate without a statutory cap.',
    cautionKn: 'ದಾನಪತ್ರ ಬರೆಯುವ ಮುನ್ನವೇ "ಜೀವಿತಾವಧಿಯ ವಾಸ ಮತ್ತು ಆರೈಕೆ ಷರತ್ತು" ಸ್ಪಷ್ಟವಾಗಿ ಬರೆಸುವುದು ಕಲಂ 23 ರಕ್ಷಣೆಗೆ ಅತ್ಯಂತ ಸುರಕ್ಷಿತ.',
    cautionEn: 'Including an explicit lifetime maintenance/residence condition in any gift deed strongly protects Sec. 23 rights.',
    action: { kind: 'wizard', id: 'senior-citizen' },
    actionLabelKn: 'ಹಿರಿಯ ನಾಗರಿಕರ ಅರ್ಜಿ ಕರಡು ರಚಿಸಿ',
    actionLabelEn: 'Draft Senior Citizen Petition'
  },
  {
    id: 'labour-codes-pf-esi-gratuity',
    weekLabelKn: 'ವಾರ 14 • ಕಾರ್ಮಿಕ ಹಕ್ಕು, PF & ಗ್ರ್ಯಾಚುಟಿ',
    weekLabelEn: 'Week 14 • Labour Codes, PF & Gratuity',
    category: 'FAMILY_SENIOR_LABOUR',
    titleKn: 'ಕಾರ್ಮಿಕ ಹಕ್ಕುಗಳು: 4 ಹೊಸ ಕಾರ್ಮಿಕ ಸಂಹಿತೆಗಳು (2025–26), ವೇತನ, PF & ಗ್ರ್ಯಾಚುಟಿ',
    titleEn: 'Employee Rights Under India’s 4 Labour Codes (2025–26), PF, ESI & Gratuity',
    summaryKn:
      'ನವೆಂಬರ್ 21, 2025 ರಿಂದ ಜಾರಿಯಾದ 4 ಕಾರ್ಮಿಕ ಸಂಹಿತೆಗಳು ಮತ್ತು ಮೇ 2026ರ ಕೇಂದ್ರ ನಿಯಮಗಳ ಅಡಿ ವೇತನ, Fixed-Term 1-ವರ್ಷ ಗ್ರ್ಯಾಚುಟಿ, EPF ಮತ್ತು ESI ಹಕ್ಕುಗಳ ಸ್ಪಷ್ಟ ವಿವರ.',
    summaryEn:
      'Key employee protections under the 4 Labour Codes (effective 21 Nov 2025; Central Rules notified 8 May 2026) covering wages, 1-year fixed-term gratuity, EPF & ESI.',
    lawBasis: 'Code on Wages 2019 • Code on Social Security 2020 • IR Code 2020 • OSH Code 2020',
    applicabilityKn: '29 ಹಳೆಯ ಕೇಂದ್ರೀಯ ಕಾರ್ಮಿಕ ಕಾಯ್ದೆಗಳನ್ನು ಒಗ್ಗೂಡಿಸಿ 21-11-2025 ರಿಂದ ಜಾರಿ; ಮೇ 8, 2026 ರಂದು ಕೇಂದ್ರ ನಿಯಮ ಅಧಿಸೂಚನೆ (ರಾಜ್ಯ ನಿಯಮಗಳ ಪರಿಶೀಲನೆ ಅಗತ್ಯ).',
    applicabilityEn: 'Consolidates 29 central labour laws effective 21 Nov 2025 with Central Rules notified 8 May 2026 (state-level rules apply for state establishments).',
    officialSourceName: 'Ministry of Labour & Employment (India)',
    officialUrl: 'https://labour.gov.in',
    lastVerifiedDate: '2026-12-18',
    stepsKn: [
      'ನಿಮ್ಮ ನೇಮಕಾತಿ ಪತ್ರ (Appointment Letter), ವೇತನ ಚೀಟಿ (50% Wages ನಿಯಮ) ಮತ್ತು UAN / EPF ಪಾಸ್‌ಬುಕ್ ಅನ್ನು ಪ್ರತಿ ತಿಂಗಳು ಪರಿಶೀಲಿಸಿ.',
      'ಕಾಯಂ ಉದ್ಯೋಗಿಗಳಿಗೆ 5 ವರ್ಷದ ನಂತರ (15/26 ಸೂತ್ರ, ಖಾಸಗಿ ಮಿತಿ ₹20 ಲಕ್ಷ) ಹಾಗೂ Fixed-Term ಒಪ್ಪಂದದ ಉದ್ಯೋಗಿಗಳಿಗೆ 1 ವರ್ಷದ ಸೇವೆಗೇ ಗ್ರ್ಯಾಚುಟಿ ಹಕ್ಕಿದೆ.',
      'PF ಜಮೆಯಾಗದಿದ್ದರೆ EPFiGMS ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಮತ್ತು ಬಾಕಿ ವೇತನ/ಗ್ರ್ಯಾಚುಟಿ ವಿವಾದಕ್ಕೆ Samadhan ಪೋರ್ಟಲ್ ಅಥವಾ ಸಹಾಯಕ ಕಾರ್ಮಿಕ ಆಯುಕ್ತರಿಗೆ (ALC) ದೂರು ನೀಡಿ.',
      'ಕೈಗಾರಿಕಾ ಕಾರ್ಮಿಕರು LSA Act ಕಲಂ 12(f) ಅಡಿ ಜಿಲ್ಲಾ DLSA ಮೂಲಕ ಉಚಿತ ಕಾನೂನು ನೆರವು ಪಡೆಯಬಹುದು.'
    ],
    stepsEn: [
      'Retain your Appointment Letter, monthly payslips, and check EPF UAN passbook monthly to confirm employer deposits.',
      'Permanent staff earn gratuity after 5 years (15/26 formula, ₹20L statutory cap); Fixed-Term employees now qualify for pro-rata gratuity after 1 year of contract service.',
      'Escalate unpaid PF on EPFiGMS and unpaid wages, overtime, or gratuity via the Samadhan portal or Assistant Labour Commissioner (ALC).',
      'Industrial workmen qualify for free legal representation via DLSA under Sec. 12(f) of the LSA Act.'
    ],
    alternativesKn: 'ವೇತನ/ಗ್ರ್ಯಾಚುಟಿ ವಿವಾದಗಳನ್ನು ಕಾರ್ಮಿಕ ಇಲಾಖೆಯ ರಾಜಿ ಸಂಧಾನ (Conciliation) ಅಥವಾ ಲೋಕ ಅದಾಲತ್ ಮೂಲಕ ವೇಗವಾಗಿ ಇತ್ಯರ್ಥಪಡಿಸಿಕೊಳ್ಳಬಹುದು.',
    alternativesEn: 'Wage and gratuity claims can often be settled faster via Labour Department conciliation or Lok Adalat.',
    cautionKn: 'ಬಲವಂತದ ರಾಜೀನಾಮೆ ಅಥವಾ Full & Final Settlement ಪತ್ರಕ್ಕೆ ಸಹಿ ಹಾಕುವ ಮುನ್ನ ಬಾಕಿ ವೇತನ, ರಜೆ ನಗದೀಕರಣ ಮತ್ತು ಗ್ರ್ಯಾಚುಟಿ ಮೊತ್ತವನ್ನು ಲಿಖಿತವಾಗಿ ಪರಿಶೀಲಿಸಿ.',
    cautionEn: 'Before signing any Full & Final settlement release, verify pending salary, leave encashment, and statutory gratuity in writing.',
    action: { kind: 'tool', id: 'calculators' },
    actionLabelKn: 'ಗ್ರ್ಯಾಚುಟಿ ಕ್ಯಾಲ್ಕುಲೇಟರ್ ತೆರೆಯಿರಿ',
    actionLabelEn: 'Open Gratuity Calculator'
  },
  {
    id: 'women-safety-pwdva-2005',
    weekLabelKn: 'ವಾರ 15 • ಮಹಿಳಾ ಸುರಕ್ಷತೆ & PWDVA',
    weekLabelEn: 'Week 15 • Women Safety & PWDVA',
    category: 'FAMILY_SENIOR_LABOUR',
    titleKn: 'ಮಹಿಳಾ ಸುರಕ್ಷತೆ & ಕೌಟುಂಬಿಕ ಹಿಂಸೆ ರಕ್ಷಣೆ (PWDVA 2005, 181 & ಸಖಿ ಕೇಂದ್ರ)',
    titleEn: 'Women’s Protection Against Domestic Violence (PWDVA 2005, 181 & Sakhi OSC)',
    summaryKn:
      'ದೈಹಿಕ, ಮಾನಸಿಕ, ಮೌಖಿಕ ಅಥವಾ ಆರ್ಥಿಕ ಕೌಟುಂಬಿಕ ಹಿಂಸೆಯ ವಿರುದ್ಧ ರಕ್ಷಣಾ ಆದೇಶ (Sec. 18), ವಾಸದ ಹಕ್ಕು (Sec. 19), ಆರ್ಥಿಕ ಪರಿಹಾರ ಮತ್ತು ಉಚಿತ DLSA ನೆರವಿನ ಮಾರ್ಗದರ್ಶಿ.',
    summaryEn:
      'Civil protections under PWDVA 2005—Protection Orders, Shared Household Residence Rights, Monetary Relief, 181 Sakhi One Stop Centres & free DLSA counsel.',
    lawBasis: 'Protection of Women from Domestic Violence Act, 2005 — Secs. 12, 18–23; BNS Sec. 85; LSA Act Sec. 12(c)',
    applicabilityKn: 'ಭಾರತದಾದ್ಯಂತ ಎಲ್ಲಾ ಮಹಿಳೆಯರಿಗೆ ಅನ್ವಯ (ಪತ್ನಿ, ತಾಯಿ, ಸಹೋದರಿ, ಲಿವ್-ಇನ್ ಸಂಬಂಧ ಸೇರಿ) — ಸಹಾಯವಾಣಿ: 181 & 112.',
    applicabilityEn: 'Applies pan-India to all women in domestic relationships (wife, mother, sister, live-in partner) — Helplines: 181 & 112.',
    officialSourceName: 'KSLSA Karnataka & Women Helpline 181',
    officialUrl: 'https://karnataka.nalsa.gov.in/',
    lastVerifiedDate: '2026-12-18',
    stepsKn: [
      'ತುರ್ತು ಅಪಾಯದಲ್ಲಿದ್ದರೆ ತಕ್ಷಣ 112 ಅಥವಾ ಮಹಿಳಾ ಸಹಾಯವಾಣಿ 181 ಗೆ ಕರೆ ಮಾಡಿ — ಜಿಲ್ಲಾ ಸಖಿ ಒನ್-ಸ್ಟಾಪ್ ಕೇಂದ್ರ (OSC) ಉಚಿತ ಆಶ್ರಯ, ವೈದ್ಯಕೀಯ ಮತ್ತು ಕಾನೂನು ನೆರವು ನೀಡುತ್ತದೆ.',
      'ತಾಲೂಕು/ಜಿಲ್ಲಾ ರಕ್ಷಣಾಧಿಕಾರಿ (Protection Officer) ಅಥವಾ ಸೇವಾ ಪೂರೈಕೆದಾರರ ಮೂಲಕ ಕೌಟುಂಬಿಕ ಘಟನೆ ವರದಿ (DIR) ದಾಖಲಿಸಿ.',
      'ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ನ್ಯಾಯಾಲಯದಲ್ಲಿ Sec. 12 ಅಡಿ ರಕ್ಷಣಾ ಆದೇಶ (Sec. 18), ಮನೆಯ ವಾಸದ ಹಕ್ಕು (Sec. 19), ಮಾಸಿಕ ಆರ್ಥಿಕ ಪರಿಹಾರ (Sec. 20) ಮತ್ತು ಮಕ್ಕಳ ತಾತ್ಕಾಲಿಕ ವಶ (Sec. 21) ಕೋರಬಹುದು.',
      'ಆದಾಯ ಎಷ್ಟೇ ಇದ್ದರೂ ಎಲ್ಲಾ ಮಹಿಳೆಯರು LSA Act ಕಲಂ 12(c) ಅಡಿ ಜಿಲ್ಲಾ DLSA (15100) ಮೂಲಕ 100% ಉಚಿತ ವಕೀಲರನ್ನು ಪಡೆಯಲು ಅರ್ಹರು.'
    ],
    stepsEn: [
      'In immediate danger, dial 112 or Women Helpline 181—District Sakhi One Stop Centres provide free shelter, medical care, and legal assistance.',
      'Request the Protection Officer to record a Domestic Incident Report (DIR) documenting physical, verbal, emotional, or economic abuse.',
      'File under Sec. 12 before the Magistrate for Protection Orders (Sec. 18), Shared Household Residence Right (Sec. 19), Monetary Relief (Sec. 20), and Custody (Sec. 21).',
      'Every woman is entitled to a 100% free Panel Advocate via DLSA (15100) under Sec. 12(c) LSA Act regardless of personal income.'
    ],
    alternativesKn: 'ಕೆಲಸದ ಸ್ಥಳದಲ್ಲಿ ಲೈಂಗಿಕ ಕಿರುಕುಳಕ್ಕೆ POSH Act, 2013 ಅಡಿ ಸಂಸ್ಥೆಯ ಆಂತರಿಕ ಸಮಿತಿ (IC) ಅಥವಾ SHe-Box ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ದೂರು ಸಲ್ಲಿಸಬಹುದು.',
    alternativesEn: 'For workplace sexual harassment, file before the Internal Committee (IC) under the POSH Act, 2013 or on the SHe-Box portal.',
    cautionKn: 'ಗಾಯಗಳ ವೈದ್ಯಕೀಯ ವರದಿ, ಬೆದರಿಕೆ ಸಂದೇಶಗಳು ಮತ್ತು ನಿಮ್ಮ ಸ್ವಂತ ದಾಖಲೆ/ಸ್ತ್ರೀಧನದ ಪ್ರತಿಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಇಟ್ಟುಕೊಳ್ಳಿ.',
    cautionEn: 'Safeguard medical reports, threatening messages, ID proofs, and records of your Streedhan/bank accounts.',
    action: { kind: 'tool', id: 'legal-aid' },
    actionLabelKn: 'ಉಚಿತ DLSA & 181 ಸಹಾಯ ಕೇಂದ್ರ ತೆರೆಯಿರಿ',
    actionLabelEn: 'Open Free DLSA & 181 Support Hub'
  },
  {
    id: 'land-mutation-mr-rtc-karnataka',
    weekLabelKn: 'ವಾರ 16 • ಭೂಮಿ ಮ್ಯುಟೇಷನ್ & ಪಹಣಿ/RTC',
    weekLabelEn: 'Week 16 • Karnataka Mutation & RTC',
    category: 'PROPERTY_MONEY',
    titleKn: 'ಕರ್ನಾಟಕ ಭೂಮಿ ಮ್ಯುಟೇಷನ್ (MR), ಪಹಣಿ/RTC ತಿದ್ದುಪಡಿ & 60-ದಿನ AC ಮೇಲ್ಮನವಿ',
    titleEn: 'Tracking Pending Land Mutation (MR), RTC Errors & 60-Day AC Appeals in Karnataka',
    summaryKn:
      'ಭೂಮಿ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಮ್ಯುಟೇಷನ್ (MR) ಬಾಕಿ ಉಳಿದಿದ್ದರೆ, ಆಕ್ಷೇಪಣೆ ಬಂದಿದ್ದರೆ ಅಥವಾ ಪಹಣಿಯಲ್ಲಿ ತಪ್ಪು ನಮೂದಾಗಿದ್ದರೆ KLR Act Sec. 129 & 136(2) ಅಡಿ ಪರಿಹಾರ ಪಡೆಯುವ ವಿಧಾನ.',
    summaryEn:
      'How to track stuck Mutation (MR) files on Bhoomi, resolve objections, and file a 60-day Assistant Commissioner appeal under KLR Act Sec. 136(2).',
    lawBasis: 'Karnataka Land Revenue Act, 1964 — Secs. 128, 129, 133, 136(2) & 136(3)',
    applicabilityKn: 'ಕರ್ನಾಟಕದ ಎಲ್ಲಾ 31 ಜಿಲ್ಲೆಗಳ ಭೂಮಿ (Bhoomi) ಪಹಣಿ ಮತ್ತು ಮ್ಯುಟೇಷನ್ ದಾಖಲೆಗಳಿಗೆ ಅನ್ವಯ (7 ದಿನ ನೋಂದಾಯಿತ / 15 ದಿನ ಉತ್ತರಾಧಿಕಾರ ನೋಟಿಸ್).',
    applicabilityEn: 'Applies across all 31 Karnataka districts under Bhoomi (7-day notice for registered deeds; 15-day notice for inheritance/non-registered entries).',
    officialSourceName: 'Bhoomi — Karnataka Land Records Portal',
    officialUrl: 'https://landrecords.karnataka.gov.in',
    lastVerifiedDate: '2026-12-18',
    stepsKn: [
      'landrecords.karnataka.gov.in ತೆರೆದು "View RTC and MR" → "Mutation Status" ಮತ್ತು "Dispute Cases" ನಲ್ಲಿ ನಿಮ್ಮ ಸರ್ವೆ ಸಂಖ್ಯೆಯ ಕಡತ ಎಲ್ಲಿದೆ ಎಂದು ಪರಿಶೀಲಿಸಿ.',
      'ನೋಂದಾಯಿತ ಕ್ರಯಪತ್ರಕ್ಕೆ 7 ದಿನ ಮತ್ತು ಪೌತಿ ಖಾತಾ/ವಿಭಾಗಕ್ಕೆ 15 ದಿನಗಳ ಸಾರ್ವಜನಿಕ ನೋಟಿಸ್ ಅವಧಿ ಮುಗಿಯುವವರೆಗೆ ಕಾಯಿರಿ.',
      'ಕಡತ ವಿಳಂಬವಾಗಿದ್ದರೆ MR ಸಂಖ್ಯೆ ಮತ್ತು ದಾಖಲೆಗಳೊಂದಿಗೆ ತಹಶೀಲ್ದಾರ್ / ನಾಡಕಚೇರಿಯಲ್ಲಿ ಲಿಖಿತ ಕಾರಣ (Written Remark) ಕೇಳಿ (ಅಥವಾ ಸಕಾಲ / ಜನಸ್ಪಂದನ 1902 ದೂರು ನೀಡಿ).',
      'ಮ್ಯುಟೇಷನ್ ತಿರಸ್ಕಾರವಾಗಿದ್ದರೆ ಅಥವಾ ತಪ್ಪಾಗಿ ದೃಢೀಕರಣವಾಗಿದ್ದರೆ ಆದೇಶ ತಿಳಿದ 60 ದಿನಗಳೊಳಗೆ ಉಪ-ವಿಭಾಗಾಧಿಕಾರಿಗೆ (AC) Sec. 136(2) ಮೇಲ್ಮನವಿ ಸಲ್ಲಿಸಿ.'
    ],
    stepsEn: [
      'Open landrecords.karnataka.gov.in → View RTC & MR → check Mutation Status and Dispute Cases for your Survey/Hissa number.',
      'Allow completion of the statutory notice period (7 days for registered deeds; 15 days for inheritance/other entries).',
      'If stuck beyond the notice period, submit a written inquiry with your MR number to the Tahsildar/Nadakacheri or escalate via Janaspandana (1902).',
      'If wrongly rejected or certified, file an appeal before the Assistant Commissioner under Sec. 136(2) within 60 days (further revision lies to DC under Sec. 136(3)).'
    ],
    alternativesKn: 'ಮಾಲೀಕತ್ವದ ಗಂಭೀರ ಹಕ್ಕು ವಿವಾದವಿದ್ದರೆ ಕಂದಾಯ ಅಧಿಕಾರಿಗಳು ತೀರ್ಮಾನಿಸಲಾರರು — ಅದಕ್ಕೆ ಸಿವಿಲ್ ನ್ಯಾಯಾಲಯದ ಘೋಷಣಾ ದಾವೆ (Declaration Suit) ಅಗತ್ಯ.',
    alternativesEn: 'Revenue officers cannot adjudicate complex title disputes—serious ownership claims must be resolved before a Civil Court.',
    cautionKn: 'ಮ್ಯುಟೇಷನ್ ಅಥವಾ ಪಹಣಿ ನಮೂದು ಮಾತ್ರ ಆಸ್ತಿ ಮಾಲೀಕತ್ವ ನೀಡುವುದಿಲ್ಲ; ಮೂಲ ನೋಂದಾಯಿತ ಕ್ರಯಪತ್ರ ಮತ್ತು 30 ವರ್ಷದ EC ಯಾವಾಗಲೂ ಪ್ರಮುಖ ಸಾಕ್ಷ್ಯ.',
    cautionEn: 'Mutation/RTC entries are revenue records for tax purposes and do not confer title on their own without a valid registered conveyance deed.',
    action: { kind: 'kit', id: 'ka-property' },
    actionLabelKn: 'ಕರ್ನಾಟಕ RTC / EC ಡಿಕೋಡರ್ ತೆರೆಯಿರಿ',
    actionLabelEn: 'Open Karnataka RTC / EC Decoder'
  }
];