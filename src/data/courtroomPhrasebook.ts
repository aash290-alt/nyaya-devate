export type PhraseCategory =
  | 'PLEADINGS'
  | 'NOTICES'
  | 'AFFIDAVITS'
  | 'CRIMINAL_BAIL'
  | 'PROPERTY_REVENUE'
  | 'HEARING_ORDERS';

export interface CourtroomPhrase {
  id: string;
  category: PhraseCategory;
  en: string;
  kn: string;
  usageNoteKn: string;
  usageNoteEn: string;
}

export const PHRASE_CATEGORIES: ReadonlyArray<{ id: PhraseCategory | 'ALL'; kn: string; en: string }> = [
  { id: 'ALL', kn: 'ಎಲ್ಲಾ (60)', en: 'All (60)' },
  { id: 'PLEADINGS', kn: 'ದಾವೆ & ಪ್ರಾರ್ಥನೆ (10)', en: 'Pleadings & Prayer (10)' },
  { id: 'NOTICES', kn: 'ಲೀಗಲ್ ನೋಟಿಸ್ (10)', en: 'Legal Notices (10)' },
  { id: 'AFFIDAVITS', kn: 'ಪ್ರಮಾಣಪತ್ರ (10)', en: 'Affidavits & Verification (10)' },
  { id: 'CRIMINAL_BAIL', kn: 'ಕ್ರಿಮಿನಲ್ / BNSS (10)', en: 'Criminal / BNSS & Bail (10)' },
  { id: 'PROPERTY_REVENUE', kn: 'ಆಸ್ತಿ & ಕಂದಾಯ (10)', en: 'Property & Revenue (10)' },
  { id: 'HEARING_ORDERS', kn: 'ವಿಚಾರಣೆ & ಆದೇಶ (10)', en: 'Hearings & Court Orders (10)' }
];

export const COURTROOM_PHRASES: readonly CourtroomPhrase[] = [
  // 1. PLEADINGS & PRAYER (10)
  { id: 'pl-01', category: 'PLEADINGS', en: 'In the interest of justice and equity', kn: 'ನ್ಯಾಯ ಮತ್ತು ಸಮಾನತೆಯ ಹಿತದೃಷ್ಟಿಯಿಂದ', usageNoteKn: 'ಅರ್ಜಿ/ದಾವೆಯ ಪ್ರಾರ್ಥನಾ ಭಾಗದ ಕೊನೆಗೆ ಬಳಸುವ ಸಾಲು.', usageNoteEn: 'Standard closing formula in court prayers.' },
  { id: 'pl-02', category: 'PLEADINGS', en: 'The cause of action arose on...', kn: 'ದಾವೆಯ ಕಾರಣವು (Cause of Action) ದಿನಾಂಕ ... ರಂದು ಉದ್ಭವಿಸಿತು', usageNoteKn: 'ಸಿವಿಲ್ ದಾವೆಯ ಕಾಲಮಿತಿ & ವ್ಯಾಪ್ತಿ ತೋರಿಸಲು ಕಡ್ಡಾಯ.', usageNoteEn: 'Mandatory jurisdictional/limitation averment in plaints.' },
  { id: 'pl-03', category: 'PLEADINGS', en: 'Within the territorial and pecuniary jurisdiction of this Hon’ble Court', kn: 'ಈ ಘನ ನ್ಯಾಯಾಲಯದ ಭೌಗೋಳಿಕ ಮತ್ತು ಆರ್ಥಿಕ ಅಧಿಕಾರ ವ್ಯಾಪ್ತಿಯೊಳಗೆ', usageNoteKn: 'ದಾವೆ ಹೂಡಲು ಕೋರ್ಟ್ ವ್ಯಾಪ್ತಿ ಸ್ಪಷ್ಟಪಡಿಸುವ ವಾಕ್ಯ.', usageNoteEn: 'Establishes court competence under CPC Secs. 15–20.' },
  { id: 'pl-04', category: 'PLEADINGS', en: 'The Plaintiff/Petitioner most respectfully submits as follows', kn: 'ವಾದಿಯು / ಅರ್ಜಿದಾರರು ಅತ್ಯಂತ ಗೌರವಪೂರ್ವಕವಾಗಿ ಈ ಕೆಳಗಿನಂತೆ ನಿವೇದಿಸಿಕೊಳ್ಳುತ್ತಾರೆ', usageNoteKn: 'ದಾವೆ/ಅರ್ಜಿಯ ಆರಂಭಿಕ ವಾಕ್ಯ.', usageNoteEn: 'Formal opening line of plaints and petitions.' },
  { id: 'pl-05', category: 'PLEADINGS', en: 'Wherefore, it is most humbly prayed that this Hon’ble Court may be pleased to...', kn: 'ಆದುದರಿಂದ, ಈ ಘನ ನ್ಯಾಯಾಲಯವು ದಯವಿಟ್ಟು ಈ ಕೆಳಗಿನಂತೆ ಆದೇಶಿಸಬೇಕೆಂದು ವಿನಮ್ರವಾಗಿ ಪ್ರಾರ್ಥಿಸಲಾಗಿದೆ...', usageNoteKn: 'ಪ್ರಾರ್ಥನೆ (Prayer) ವಿಭಾಗದ ಆರಂಭ.', usageNoteEn: 'Standard opening of the Prayer clause.' },
  { id: 'pl-06', category: 'PLEADINGS', en: 'Pass such other and further orders as this Hon’ble Court deems fit and proper', kn: 'ಈ ಪ್ರಕರಣದ ಸಂದರ್ಭಕ್ಕೆ ಅನುಗುಣವಾಗಿ ಸೂಕ್ತವೆನಿಸುವ ಇತರ ಯಾವುದೇ ಆದೇಶಗಳನ್ನು ನೀಡಬೇಕೆಂದು ಪ್ರಾರ್ಥನೆ', usageNoteKn: 'ಪ್ರಾರ್ಥನೆಯ ಕೊನೆಯ ರಕ್ಷಣಾತ್ಮಕ ಕಲಂ.', usageNoteEn: 'Residuary relief clause in court petitions.' },
  { id: 'pl-07', category: 'PLEADINGS', en: 'Denied as false, baseless, and concocted', kn: 'ಸಂಪೂರ್ಣ ಸುಳ್ಳು, ಆಧಾರರಹಿತ ಮತ್ತು ಕಪೋಲಕಲ್ಪಿತವೆಂದು ನಿರಾಕರಿಸಲಾಗಿದೆ', usageNoteKn: 'ಪ್ರತಿವಾದ ಪತ್ರದಲ್ಲಿ (Written Statement) ಆರೋಪ ನಿರಾಕರಿಸಲು.', usageNoteEn: 'Standard specific denial in Written Statements.' },
  { id: 'pl-08', category: 'PLEADINGS', en: 'Put to strict proof thereof', kn: 'ಇದನ್ನು ಕಟ್ಟುನಿಟ್ಟಾದ ಸಾಕ್ಷ್ಯಾಧಾರಗಳೊಂದಿಗೆ ಸಾಬೀತುಪಡಿಸತಕ್ಕದ್ದು', usageNoteKn: 'ಎದುರು ಪಕ್ಷದ ವಾದಕ್ಕೆ ಸಾಕ್ಷ್ಯ ಕೇಳುವ ವಾಕ್ಯ.', usageNoteEn: 'Requires opposing party to prove alleged facts.' },
  { id: 'pl-09', category: 'PLEADINGS', en: 'Barred by the law of limitation', kn: 'ಕಾಲಮಿತಿ ಕಾಯ್ದೆಯಡಿ (Limitation) ಕಾಲಬಾಹಿರವಾಗಿದೆ', usageNoteKn: 'ಅವಧಿ ಮೀರಿದ ದಾವೆಗೆ ಪ್ರಾಥಮಿಕ ಆಕ್ಷೇಪಣೆ.', usageNoteEn: 'Preliminary objection under Limitation Act, 1963.' },
  { id: 'pl-10', category: 'PLEADINGS', en: 'Maintainable neither in law nor on facts', kn: 'ಕಾನೂನಿನ ದೃಷ್ಟಿಯಿಂದಲೂ ಮತ್ತು ವಾಸ್ತವಾಂಶಗಳ ಆಧಾರದಲ್ಲೂ ಊರ್ಜಿತವಾಗುವುದಿಲ್ಲ', usageNoteKn: 'ದಾವೆ ವಜಾಗೊಳಿಸಲು ಕೋರುವ ಪ್ರಾಥಮಿಕ ಆಕ್ಷೇಪಣೆ.', usageNoteEn: 'Standard objection challenging maintainability.' },

  // 2. LEGAL NOTICES (10)
  { id: 'nt-01', category: 'NOTICES', en: 'Without prejudice to our legal rights and remedies', kn: 'ನಮ್ಮ ಕಾನೂನುಬದ್ಧ ಹಕ್ಕುಗಳು ಮತ್ತು ಪರಿಹಾರಗಳಿಗೆ ಯಾವುದೇ ಧಕ್ಕೆಯಾಗದಂತೆ', usageNoteKn: 'ನೋಟಿಸ್ ಅಥವಾ ರಾಜಿ ಪ್ರಸ್ತಾಪದ ಮೇಲ್ಭಾಗದಲ್ಲಿ ಬಳಸುವುದು ಸುರಕ್ಷಿತ.', usageNoteEn: 'Protects rights during notice or settlement talks.' },
  { id: 'nt-02', category: 'NOTICES', en: 'Under instructions from and on behalf of my client', kn: 'ನನ್ನ ಕಕ್ಷಿದಾರರ ಸೂಚನೆಯ ಮೇರೆಗೆ ಮತ್ತು ಅವರ ಪರವಾಗಿ', usageNoteKn: 'ವಕೀಲರು ಕಳುಹಿಸುವ ಲೀಗಲ್ ನೋಟಿಸ್ ಆರಂಭ.', usageNoteEn: 'Standard opening of an advocate’s legal notice.' },
  { id: 'nt-03', category: 'NOTICES', en: 'Sent by Registered Post with Acknowledgement Due (RPAD)', kn: 'ಸ್ವೀಕೃತಿ ರಸೀದಿ ಸಹಿತ ನೋಂದಾಯಿತ ಅಂಚೆ (RPAD) ಮೂಲಕ ರವಾನಿಸಲಾಗಿದೆ', usageNoteKn: 'ನೋಟಿಸ್ ತಲುಪಿದ ಪುರಾವೆಗೆ ಅತ್ಯಗತ್ಯ.', usageNoteEn: 'Establishes statutory presumption of service (Sec. 27 GCA).' },
  { id: 'nt-04', category: 'NOTICES', en: 'Within 15 (fifteen) clear days from the date of receipt of this notice', kn: 'ಈ ನೋಟಿಸ್ ತಲುಪಿದ ದಿನಾಂಕದಿಂದ 15 (ಹದಿನೈದು) ಸ್ಪಷ್ಟ ದಿನಗಳೊಳಗಾಗಿ', usageNoteKn: 'NI Sec. 138 ಹಾಗೂ ಹಣ ವಸೂಲಾತಿ ನೋಟಿಸ್ ಗಡುವು.', usageNoteEn: 'Mandatory statutory cure window for NI Sec. 138.' },
  { id: 'nt-05', category: 'NOTICES', en: 'Failing which, my client shall be constrained to initiate civil and criminal proceedings', kn: 'ತಪ್ಪಿದಲ್ಲಿ, ಸೂಕ್ತ ಸಿವಿಲ್ ಮತ್ತು ಕ್ರಿಮಿನಲ್ ಕಾನೂನು ಕ್ರಮ ಕೈಗೊಳ್ಳುವುದು ಅನಿವಾರ್ಯವಾಗುತ್ತದೆ', usageNoteKn: 'ನೋಟಿಸ್‌ನ ಅಂತಿಮ ಎಚ್ಚರಿಕೆ ವಾಕ್ಯ.', usageNoteEn: 'Standard default warning in demand notices.' },
  { id: 'nt-06', category: 'NOTICES', en: 'Entirely at your risk, cost, and consequences', kn: 'ಇದರ ಸಂಪೂರ್ಣ ಹೊಣೆಗಾರಿಕೆ, ವೆಚ್ಚ ಮತ್ತು ಪರಿಣಾಮಗಳಿಗೆ ನೀವೇ ಜವಾಬ್ದಾರರಾಗಿರುತ್ತೀರಿ', usageNoteKn: 'ಪಾಲನೆ ತಪ್ಪಿದರೆ ವೆಚ್ಚದ ಹೊಣೆ ಸೂಚಿಸಲು.', usageNoteEn: 'Places litigation cost liability on defaulting noticee.' },
  { id: 'nt-07', category: 'NOTICES', en: 'Legally enforceable debt or liability', kn: 'ಕಾನೂನುಬದ್ಧವಾಗಿ ವಸೂಲಿ ಮಾಡಬಹುದಾದ ಸಾಲ ಅಥವಾ ಹೊಣೆಗಾರಿಕೆ', usageNoteKn: 'ಚೆಕ್ ಬೌನ್ಸ್ Sec. 138 ರ ಅತಿ ಮುಖ್ಯ ಕಾನೂನು ಪದ.', usageNoteEn: 'Essential statutory ingredient under NI Act Sec. 138.' },
  { id: 'nt-08', category: 'NOTICES', en: 'Dishonoured with the bank endorsement "Funds Insufficient"', kn: '"ಖಾತೆಯಲ್ಲಿ ಸಾಕಷ್ಟು ಹಣವಿಲ್ಲ (Funds Insufficient)" ಎಂಬ ಬ್ಯಾಂಕ್ ಷರಾದೊಂದಿಗೆ ಚೆಕ್ ಅಮಾನ್ಯಗೊಂಡಿದೆ', usageNoteKn: 'ಚೆಕ್ ಬೌನ್ಸ್ ವಿವರಣೆ.', usageNoteEn: 'Describes cheque return memo reason accurately.' },
  { id: 'nt-09', category: 'NOTICES', en: 'A copy of this notice is retained in my office for future reference and record', kn: 'ಮುಂದಿನ ಕಾನೂನು ಕ್ರಮ ಹಾಗೂ ದಾಖಲೆಗಾಗಿ ಈ ನೋಟಿಸ್‌ನ ಪ್ರತಿಯನ್ನು ಕಚೇರಿಯಲ್ಲಿ ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ', usageNoteKn: 'ನೋಟಿಸ್ ಕೊನೆಯ ದಾಖಲಾತಿ ಸಾಲು.', usageNoteEn: 'Office copy preservation clause.' },
  { id: 'nt-10', category: 'NOTICES', en: 'Call upon you to vacate and hand over vacant peaceful possession', kn: 'ಆಸ್ತಿಯನ್ನು ಖಾಲಿ ಮಾಡಿ ಶಾಂತಿಯುತ ಸ್ವಾಧೀನವನ್ನು ಹಸ್ತಾಂತರಿಸಲು ಈ ಮೂಲಕ ಕೋರಲಾಗಿದೆ', usageNoteKn: 'ಬಾಡಿಗೆ ಅಂತ್ಯ/ತೆರವು ನೋಟಿಸ್ (TPA Sec. 106).', usageNoteEn: 'Used in tenancy termination notices under TPA Sec. 106.' },

  // 3. AFFIDAVITS & VERIFICATION (10)
  { id: 'af-01', category: 'AFFIDAVITS', en: 'Do hereby solemnly affirm and state on oath as follows', kn: 'ಈ ಮೂಲಕ ಸತ್ಯಪ್ರಮಾಣ ಮಾಡಿ ಈ ಕೆಳಗಿನಂತೆ ಹೇಳಿಕೆ ನೀಡುತ್ತೇನೆ', usageNoteKn: 'ಪ್ರಮಾಣಪತ್ರದ (Affidavit) ಆರಂಭಿಕ ವಾಕ್ಯ.', usageNoteEn: 'Opening affirmation of an Indian affidavit.' },
  { id: 'af-02', category: 'AFFIDAVITS', en: 'True and correct to the best of my knowledge, information, and belief', kn: 'ನನ್ನ ಅರಿವು, ಮಾಹಿತಿ ಮತ್ತು ನಂಬಿಕೆಯ ಮೇರೆಗೆ ಸತ್ಯ ಮತ್ತು ಸರಿಯಾಗಿವೆ', usageNoteKn: 'ಪರಿಶೀಲನಾ (Verification) ಭಾಗದ ಕಡ್ಡಾಯ ಸಾಲು.', usageNoteEn: 'Standard CPC Order VI Rule 15 verification text.' },
  { id: 'af-03', category: 'AFFIDAVITS', en: 'Nothing material has been concealed therefrom', kn: 'ಯಾವುದೇ ಪ್ರಮುಖ ಸತ್ಯಾಂಶವನ್ನು ಇದರಲ್ಲಿ ಮರೆಮಾಚಲಾಗಿಲ್ಲ', usageNoteKn: 'ಪ್ರಮಾಣಪತ್ರದ ಸತ್ಯಾಸತ್ಯತೆ ದೃಢೀಕರಣ.', usageNoteEn: 'Confirms full disclosure without suppression.' },
  { id: 'af-04', category: 'AFFIDAVITS', en: 'Identified by me', kn: 'ನನ್ನಿಂದ ಗುರುತಿಸಲ್ಪಟ್ಟಿದೆ (Identified by me)', usageNoteKn: 'ಪ್ರಮಾಣಪತ್ರಕ್ಕೆ ವಕೀಲರ ಗುರುತಿನ ಸಹಿ.', usageNoteEn: 'Advocate identification endorsement on affidavits.' },
  { id: 'af-05', category: 'AFFIDAVITS', en: 'Sworn and signed before me', kn: 'ನನ್ನ ಸಮ್ಮುಖದಲ್ಲಿ ಪ್ರಮಾಣ ಮಾಡಿ ಸಹಿ ಹಾಕಲಾಗಿದೆ', usageNoteKn: 'ನೋಟರಿ / ಓತ್ ಕಮಿಷನರ್ ದೃಢೀಕರಣ.', usageNoteEn: 'Notary / Oath Commissioner attestation wording.' },
  { id: 'af-06', category: 'AFFIDAVITS', en: 'Read over and explained to the deponent in Kannada', kn: 'ಪ್ರಮಾಣಪತ್ರದ ಅಂಶಗಳನ್ನು ಪ್ರಮಾಣಕರ್ತರಿಗೆ ಕನ್ನಡದಲ್ಲಿ ಓದಿ ವಿವರಿಸಲಾಗಿದೆ', usageNoteKn: 'ಇಂಗ್ಲಿಷ್ ಬಾರದ ಪಕ್ಷಕಾರರ ಪ್ರಮಾಣಪತ್ರಕ್ಕೆ ಕಡ್ಡಾಯ.', usageNoteEn: 'Essential when deponent signs in Kannada on an English affidavit.' },
  { id: 'af-07', category: 'AFFIDAVITS', en: 'Annexed herewith and marked as Annexure-A', kn: 'ಇದರೊಂದಿಗೆ ಲಗತ್ತಿಸಿ ಅನುಬಂಧ-ಎ (Annexure-A) ಎಂದು ಗುರುತಿಸಲಾಗಿದೆ', usageNoteKn: 'ಅರ್ಜಿಗೆ ದಾಖಲೆಗಳನ್ನು ಕ್ರಮಬದ್ಧವಾಗಿ ಲಗತ್ತಿಸಲು.', usageNoteEn: 'Standard way to reference exhibits/annexures.' },
  { id: 'af-08', category: 'AFFIDAVITS', en: 'Certified true copy of the original', kn: 'ಮೂಲ ದಾಖಲೆಯ ದೃಢೀಕೃತ ಸತ್ಯ ಪ್ರತಿ', usageNoteKn: 'ನಕಲು ಪ್ರತಿಗಳ ದೃಢೀಕರಣ.', usageNoteEn: 'Endorsement on certified copies.' },
  { id: 'af-09', category: 'AFFIDAVITS', en: 'Competent and authorized to swear this affidavit', kn: 'ಈ ಪ್ರಮಾಣಪತ್ರವನ್ನು ಸಲ್ಲಿಸಲು ನಾನು ಸಮರ್ಥನೂ ಮತ್ತು ಅಧಿಕೃತ ವ್ಯಕ್ತಿಯೂ ಆಗಿದ್ದೇನೆ', usageNoteKn: 'ಕಂಪನಿ/ಸಂಸ್ಥೆ ಪರ ಪ್ರಮಾಣಪತ್ರದಲ್ಲಿ ಬಳಕೆ.', usageNoteEn: 'Authority averment for authorized signatories.' },
  { id: 'af-10', category: 'AFFIDAVITS', en: 'Verified at Bengaluru on this day', kn: 'ಈ ದಿನ ಬೆಂಗಳೂರಿನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ ದೃಢೀಕರಿಸಲಾಗಿದೆ', usageNoteKn: 'ಪರಿಶೀಲನಾ ಬ್ಲಾಕ್‌ನ ಅಂತಿಮ ಸಾಲು.', usageNoteEn: 'Closing place/date line of verification.' },

  // 4. CRIMINAL / BNSS & BAIL (10)
  { id: 'cr-01', category: 'CRIMINAL_BAIL', en: 'Cognizable offence warranting immediate registration of FIR (BNSS Sec. 173)', kn: 'ತಕ್ಷಣ FIR ದಾಖಲಿಸಬೇಕಾದ ದಸ್ತಗಿರಿ ಅರ್ಹ (Cognizable) ಅಪರಾಧ — BNSS ಕಲಂ 173', usageNoteKn: 'ಪೊಲೀಸ್ ದೂರು / SP ಎಸ್ಕಲೇಷನ್ ಅರ್ಜಿಯಲ್ಲಿ ಬಳಕೆ.', usageNoteEn: 'Cites mandatory FIR registration under BNSS Sec. 173.' },
  { id: 'cr-02', category: 'CRIMINAL_BAIL', en: 'Anticipatory Bail application under Section 482 of BNSS, 2023', kn: 'BNSS ಕಲಂ 482 ರ ಅಡಿ ನಿರೀಕ್ಷಣಾ ಜಾಮೀನು (Anticipatory Bail) ಅರ್ಜಿ', usageNoteKn: 'ಹಳೆಯ CrPC 438 ಬದಲಿಗೆ ಹೊಸ BNSS 482.', usageNoteEn: 'Post-2024 statutory citation replacing CrPC Sec. 438.' },
  { id: 'cr-03', category: 'CRIMINAL_BAIL', en: 'Ready and willing to abide by any conditions imposed by this Hon’ble Court', kn: 'ಈ ಘನ ನ್ಯಾಯಾಲಯವು ವಿಧಿಸುವ ಯಾವುದೇ ಷರತ್ತುಗಳಿಗೆ ಬದ್ಧರಾಗಿರಲು ಸಿದ್ಧರಿದ್ದೇವೆ', usageNoteKn: 'ಜಾಮೀನು ಅರ್ಜಿಯ ಕಡ್ಡಾಯ ಭರವಸೆ.', usageNoteEn: 'Mandatory undertaking in bail applications.' },
  { id: 'cr-04', category: 'CRIMINAL_BAIL', en: 'Deep roots in society and no likelihood of absconding or tampering with witnesses', kn: 'ಸಮಾಜದಲ್ಲಿ ಸ್ಥಿರ ನೆಲೆ ಹೊಂದಿದ್ದು, ತಲೆಮರೆಸಿಕೊಳ್ಳುವ ಅಥವಾ ಸಾಕ್ಷ್ಯ ನಾಶಪಡಿಸುವ ಸಾಧ್ಯತೆ ಇಲ್ಲ', usageNoteKn: 'ಜಾಮೀನು ನೀಡಲು ಕೋರ್ಟ್ ಪರಿಗಣಿಸುವ ಪ್ರಮುಖ ಅಂಶ.', usageNoteEn: 'Triple-test assurance for bail.' },
  { id: 'cr-05', category: 'CRIMINAL_BAIL', en: 'Custodial interrogation is not warranted', kn: 'ಪೊಲೀಸ್ ವಶದ ವಿಚಾರಣೆಯ (Custodial Interrogation) ಅಗತ್ಯವಿರುವುದಿಲ್ಲ', usageNoteKn: 'ನಿರೀಕ್ಷಣಾ/ನಿಯಮಿತ ಜಾಮೀನು ವಾದದಲ್ಲಿ ಬಳಕೆ.', usageNoteEn: 'Key ground in bail arguments.' },
  { id: 'cr-06', category: 'CRIMINAL_BAIL', en: 'Purely civil dispute given a criminal colour', kn: 'ಶುದ್ಧ ಸಿವಿಲ್ ವಿವಾದಕ್ಕೆ ಕ್ರಿಮಿನಲ್ ಬಣ್ಣ ನೀಡಲಾಗಿದೆ', usageNoteKn: 'ಸುಳ್ಳು ವಂಚನೆ FIR ರದ್ದತಿ (BNSS Sec. 528) ಅರ್ಜಿಯಲ್ಲಿ ಬಳಕೆ.', usageNoteEn: 'Core ground for quashing under BNSS Sec. 528.' },
  { id: 'cr-07', category: 'CRIMINAL_BAIL', en: 'Electronic record accompanied by BSA Section 63(4)(c) Schedule Certificate', kn: 'BSA ಕಲಂ 63(4)(c) ಶೆಡ್ಯೂಲ್ ಪ್ರಮಾಣಪತ್ರದೊಂದಿಗೆ ಸಲ್ಲಿಸಲಾದ ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಸಾಕ್ಷ್ಯ', usageNoteKn: 'ಹಳೆಯ IEA 65B ಬದಲಿಗೆ ಹೊಸ BSA Sec. 63.', usageNoteEn: 'Post-2024 electronic evidence citation replacing IEA 65B.' },
  { id: 'cr-08', category: 'CRIMINAL_BAIL', en: 'Zero FIR irrespective of territorial jurisdiction (BNSS Sec. 173(1))', kn: 'ಠಾಣಾ ವ್ಯಾಪ್ತಿಯ ಭೇದವಿಲ್ಲದೆ ದಾಖಲಿಸಬೇಕಾದ ಶೂನ್ಯ ಎಫ್‌ಐಆರ್ (Zero FIR)', usageNoteKn: 'ಬೇರೆ ಪ್ರದೇಶದ ಅಪರಾಧಕ್ಕೆ ಹತ್ತಿರದ ಠಾಣೆಯಲ್ಲಿ ದೂರು.', usageNoteEn: 'Statutory Zero FIR right codified in BNSS.' },
  { id: 'cr-09', category: 'CRIMINAL_BAIL', en: 'Compoundable offence settled amicably out of court', kn: 'ರಾಜಿ ಯೋಗ್ಯ ಅಪರಾಧವನ್ನು ನ್ಯಾಯಾಲಯದ ಹೊರಗೆ ಸೌಹಾರ್ದಯುತವಾಗಿ ಇತ್ಯರ್ಥಪಡಿಸಿಕೊಳ್ಳಲಾಗಿದೆ', usageNoteKn: 'ಲೋಕ ಅದಾಲತ್ / ರಾಜಿ ಅರ್ಜಿ (BNSS Sec. 359 / NI 147).', usageNoteEn: 'Used for compounding memos.' },
  { id: 'cr-10', category: 'CRIMINAL_BAIL', en: 'Release of seized property / frozen bank account on interim custody (BNSS Sec. 497)', kn: 'ವಶಪಡಿಸಿಕೊಂಡ ವಸ್ತು / ಫ್ರೀಜ್ ಆದ ಬ್ಯಾಂಕ್ ಖಾತೆಯ ಮಧ್ಯಂತರ ಬಿಡುಗಡೆ ಅರ್ಜಿ (BNSS ಕಲಂ 497)', usageNoteKn: 'ಸೈಬರ್ ವಂಚನೆ ನಂತರ ಫ್ರೀಜ್ ಆದ ಹಣ ಬಿಡುಗಡೆಗೆ.', usageNoteEn: 'Replaces CrPC Sec. 451 for interim property/fund release.' },

  // 5. PROPERTY & REVENUE (KARNATAKA) (10)
  { id: 'pr-01', category: 'PROPERTY_REVENUE', en: 'Schedule Property more fully described hereunder', kn: 'ಕೆಳಗೆ ಅನುಸೂಚಿಯಲ್ಲಿ (Schedule) ವಿವರವಾಗಿ ನಮೂದಿಸಲಾದ ಸ್ಥಿರಾಸ್ತಿ', usageNoteKn: 'ಕ್ರಯಪತ್ರ, ದಾವೆ, ಉಯಿಲು & ಪೌತಿ ಅರ್ಜಿಗಳಲ್ಲಿ ಬಳಕೆ.', usageNoteEn: 'Standard pointer to the property schedule.' },
  { id: 'pr-02', category: 'PROPERTY_REVENUE', en: 'Bounded on the East by, West by, North by, South by (Chakkubandi)', kn: 'ಚಕ್ಕುಬಂದಿ: ಪೂರ್ವಕ್ಕೆ ..., ಪಶ್ಚಿಮಕ್ಕೆ ..., ಉತ್ತರಕ್ಕೆ ..., ದಕ್ಷಿಣಕ್ಕೆ ...', usageNoteKn: 'ಕರ್ನಾಟಕ ಆಸ್ತಿ ದಾಖಲೆಗಳಲ್ಲಿ ಕಡ್ಡಾಯ ಗಡಿ ವಿವರ.', usageNoteEn: 'Mandatory four-boundary description in Karnataka deeds.' },
  { id: 'pr-03', category: 'PROPERTY_REVENUE', en: 'Absolute, peaceful, and uninterrupted possession and enjoyment', kn: 'ಸಂಪೂರ್ಣ, ಶಾಂತಿಯುತ ಮತ್ತು ಅಡೆತಡೆಯಿಲ್ಲದ ಸ್ವಾಧೀನ ಮತ್ತು ಅನುಭವ', usageNoteKn: 'ಮಾಲೀಕತ್ವ & ಸ್ವಾಧೀನ ಹಕ್ಕು ವರ್ಣನೆ.', usageNoteEn: 'Describes clear possession in deeds and suits.' },
  { id: 'pr-04', category: 'PROPERTY_REVENUE', en: 'Free from all encumbrances, liens, mortgages, and court attachments', kn: 'ಎಲ್ಲಾ ವಿಧದ ಋಣಭಾರ, ಅಡಮಾನ, ಸಾಲದ ಹೊರೆ ಮತ್ತು ನ್ಯಾಯಾಲಯದ ಜಪ್ತಿಗಳಿಂದ ಮುಕ್ತವಾಗಿದೆ', usageNoteKn: 'ಕ್ರಯಪತ್ರ ಮತ್ತು ಆಸ್ತಿ ಘೋಷಣೆಯ ಪ್ರಮುಖ ಷರತ್ತು.', usageNoteEn: 'Indemnity/title warranty in property transfers.' },
  { id: 'pr-05', category: 'PROPERTY_REVENUE', en: 'Self-acquired property vs Ancestral / Joint family property', kn: 'ಸ್ವಯಾರ್ಜಿತ ಆಸ್ತಿ vs ಪಿತ್ರಾರ್ಜಿತ / ಅವಿಭಕ್ತ ಕುಟುಂಬದ ಆಸ್ತಿ', usageNoteKn: 'ಉಯಿಲು ಹಾಗೂ ಪಾಲು ದಾವೆಗಳಲ್ಲಿ ನಿರ್ಣಾಯಕ ವ್ಯತ್ಯಾಸ.', usageNoteEn: 'Critical legal distinction in succession and partition.' },
  { id: 'pr-06', category: 'PROPERTY_REVENUE', en: 'Inheritance Mutation / Pauthi Khata under Sections 128 & 129 of KLR Act', kn: 'ಕರ್ನಾಟಕ ಭೂ ಕಂದಾಯ ಕಾಯ್ದೆ ಕಲಂ 128 & 129 ರ ಅಡಿ ಪೌತಿ ಖಾತಾ / ಉತ್ತರಾಧಿಕಾರ ಮ್ಯುಟೇಷನ್', usageNoteKn: 'ಭೂಮಿ / ತಹಶೀಲ್ದಾರ್ ಪೌತಿ ಖಾತಾ ಅರ್ಜಿ.', usageNoteEn: 'Statutory wording for Karnataka agricultural inheritance.' },
  { id: 'pr-07', category: 'PROPERTY_REVENUE', en: 'Revenue entry / Khata is purely fiscal and does not confer title', kn: 'ಪಹಣಿ / ಖಾತಾ ಕೇವಲ ಕಂದಾಯ ವಸೂಲಾತಿ ದಾಖಲೆ ಮಾತ್ರ — ಅದರಿಂದ ಮಾಲೀಕತ್ವ ಸೃಷ್ಟಿಯಾಗುವುದಿಲ್ಲ', usageNoteKn: 'ಸುಪ್ರೀಂ ಕೋರ್ಟ್ ಸ್ಥಿರ ತೀರ್ಪು (ಆಸ್ತಿ ವಿವಾದಗಳಲ್ಲಿ ಉಪಯುಕ್ತ).', usageNoteEn: 'Settled Supreme Court principle on fiscal revenue entries.' },
  { id: 'pr-08', category: 'PROPERTY_REVENUE', en: 'Duly converted for non-agricultural residential purpose (DC Conversion)', kn: 'ಕೃಷಿಯೇತರ ವಸತಿ ಉದ್ದೇಶಕ್ಕಾಗಿ ಜಿಲ್ಲಾಧಿಕಾರಿಗಳಿಂದ (DC) ಕಾನೂನುಬದ್ಧವಾಗಿ ಭೂ ಪರಿವರ್ತನೆಯಾಗಿದೆ', usageNoteKn: 'KLR Act Sec. 95 ಭೂ ಪರಿವರ್ತನೆ ವಿವರ.', usageNoteEn: 'Refers to NA Conversion under Karnataka Land Revenue Act.' },
  { id: 'pr-09', category: 'PROPERTY_REVENUE', en: 'Genealogical Tree (Vamshavruksha) certified by the Revenue Authority', kn: 'ಕಂದಾಯ ಇಲಾಖೆಯಿಂದ ದೃಢೀಕರಿಸಲ್ಪಟ್ಟ ಅಧಿಕೃತ ವಂಶವೃಕ್ಷ (Family Tree)', usageNoteKn: 'ಪೌತಿ ಖಾತಾ ಮತ್ತು ಪಾಲು ಪ್ರಕರಣಗಳಿಗೆ ಅಗತ್ಯ.', usageNoteEn: 'Nadakacheri-issued family tree for legal heir proof.' },
  { id: 'pr-10', category: 'PROPERTY_REVENUE', en: 'Permanent Injunction restraining interference with peaceful possession', kn: 'ಶಾಂತಿಯುತ ಸ್ವಾಧೀನಕ್ಕೆ ಅಡ್ಡಿಪಡಿಸದಂತೆ ಶಾಶ್ವತ ನಿರ್ಬಂಧಕಾಜ್ಞೆ (Permanent Injunction)', usageNoteKn: 'ಆಸ್ತಿ ಅತಿಕ್ರಮಣ ತಡೆಯುವ ಸಿವಿಲ್ ದಾವೆ ಪ್ರಾರ್ಥನೆ.', usageNoteEn: 'Primary relief under Specific Relief Act Sec. 38.' },

  // 6. HEARINGS & COURT ORDERS (10)
  { id: 'hr-01', category: 'HEARING_ORDERS', en: 'Ex-parte Ad-interim Temporary Injunction (Order XXXIX Rules 1 & 2 CPC)', kn: 'ಏಕಪಕ್ಷೀಯ ಮಧ್ಯಂತರ ತಾತ್ಕಾಲಿಕ ನಿರ್ಬಂಧಕಾಜ್ಞೆ (CPC ಆದೇಶ 39 ನಿಯಮ 1 & 2)', usageNoteKn: 'ತುರ್ತು ತಡೆಯಾಜ್ಞೆ ಅರ್ಜಿ.', usageNoteEn: 'Urgent stay/injunction relief before notice.' },
  { id: 'hr-02', category: 'HEARING_ORDERS', en: 'Direct both parties to maintain Status Quo until the next date of hearing', kn: 'ಮುಂದಿನ ವಿಚಾರಣಾ ದಿನಾಂಕದವರೆಗೆ ಎರಡೂ ಪಕ್ಷಗಳು ಯಥಾಸ್ಥಿತಿ (Status Quo) ಕಾಯ್ದುಕೊಳ್ಳುವಂತೆ ಆದೇಶ', usageNoteKn: 'ಆಸ್ತಿ ಮಾರಾಟ/ನಿರ್ಮಾಣ ತಕ್ಷಣ ತಡೆಯಲು.', usageNoteEn: 'Freezes existing state of property/matter.' },
  { id: 'hr-03', category: 'HEARING_ORDERS', en: 'Prima facie case, balance of convenience, and irreparable loss', kn: 'ಮೇಲ್ನೋಟದ ಪ್ರಕರಣ (Prima Facie), ಅನುಕೂಲತೆಯ ಸಮತೋಲನ ಮತ್ತು ತುಂಬಲಾರದ ನಷ್ಟ', usageNoteKn: 'ತಾತ್ಕಾಲಿಕ ತಡೆಯಾಜ್ಞೆಗೆ 3 ಕಡ್ಡಾಯ ಮಾನದಂಡಗಳು.', usageNoteEn: 'Three mandatory legal tests for temporary injunction.' },
  { id: 'hr-04', category: 'HEARING_ORDERS', en: 'Heard learned counsel for both sides and perused the records', kn: 'ಎರಡೂ ಪಕ್ಷಗಳ ಘನ ವಕೀಲರ ವಾದವನ್ನು ಆಲಿಸಿ ಮತ್ತು ಕಡತಗಳನ್ನು ಪರಿಶೀಲಿಸಲಾಗಿದೆ', usageNoteKn: 'ನ್ಯಾಯಾಲಯದ ಆದೇಶಗಳ ಪ್ರಮಾಣಿತ ವಾಕ್ಯ.', usageNoteEn: 'Standard judicial order recital.' },
  { id: 'hr-05', category: 'HEARING_ORDERS', en: 'Condonation of delay for sufficient cause (Limitation Act Sec. 5)', kn: 'ಸಮಂಜಸ ಕಾರಣದ ಆಧಾರದ ಮೇಲೆ ವಿಳಂಬ ಮನ್ನಾ (Condonation of Delay — ಕಲಂ 5)', usageNoteKn: 'ಮೇಲ್ಮನವಿ ವಿಳಂಬವಾದಾಗ ಸಲ್ಲಿಸುವ ಮಧ್ಯಂತರ ಅರ್ಜಿ.', usageNoteEn: 'Used in appeals/applications (not original civil suits).' },
  { id: 'hr-06', category: 'HEARING_ORDERS', en: 'Advancement application for urgent hearing', kn: 'ತುರ್ತು ವಿಚಾರಣೆಗಾಗಿ ದಿನಾಂಕ ಮುಂಗೂಡುವ ಅರ್ಜಿ (Advancement Application)', usageNoteKn: 'ದೂರದ ವಿಚಾರಣಾ ದಿನಾಂಕವನ್ನು ಹತ್ತಿರಕ್ಕೆ ತರಲು.', usageNoteEn: 'Requests an earlier hearing date in urgent matters.' },
  { id: 'hr-07', category: 'HEARING_ORDERS', en: 'Referred to Lok Adalat / Mediation Centre for amicable settlement', kn: 'ಸೌಹಾರ್ದಯುತ ರಾಜಿ ಇತ್ಯರ್ಥಕ್ಕಾಗಿ ಲೋಕ ಅದಾಲತ್ / ಮಧ್ಯಸ್ಥಿಕೆ ಕೇಂದ್ರಕ್ಕೆ ವರ್ಗಾಯಿಸಲಾಗಿದೆ', usageNoteKn: 'CPC Sec. 89 ರಾಜಿ ಸಂಧಾನ & ಕೋರ್ಟ್ ಶುಲ್ಕ ಮರುಪಾವತಿ.', usageNoteEn: 'ADR referral carrying full court-fee refund on settlement.' },
  { id: 'hr-08', category: 'HEARING_ORDERS', en: 'Liberty granted to file fresh proceedings in accordance with law', kn: 'ಕಾನೂನಿನ ಪ್ರಕಾರ ಹೊಸದಾಗಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಲು ಸ್ವಾತಂತ್ರ್ಯ (Liberty) ನೀಡಲಾಗಿದೆ', usageNoteKn: 'ತಾಂತ್ರಿಕ ಕಾರಣಕ್ಕೆ ಅರ್ಜಿ ಹಿಂಪಡೆಯುವಾಗ ಅತಿ ಮುಖ್ಯ.', usageNoteEn: 'Preserves right to refile after technical withdrawal.' },
  { id: 'hr-09', category: 'HEARING_ORDERS', en: 'Memo for withdrawal / Memo of calculation', kn: 'ಅರ್ಜಿ ಹಿಂಪಡೆಯುವ ಮೆಮೊ / ಬಾಕಿ ಮೊತ್ತದ ಲೆಕ್ಕಾಚಾರದ ಮೆಮೊ (Memo)', usageNoteKn: 'ನ್ಯಾಯಾಲಯಕ್ಕೆ ಸಣ್ಣ ವಾಸ್ತವಾಂಶ ತಿಳಿಸುವ ಟಿಪ್ಪಣಿ.', usageNoteEn: 'Concise court memo without formal affidavit.' },
  { id: 'hr-10', category: 'HEARING_ORDERS', en: 'Decree drawn up and Execution Petition (EP) filed', kn: 'ತೀರ್ಪು ನಾಮೆ (Decree) ಸಿದ್ಧಪಡಿಸಿ ಅಮಲ್ಜಾರಿ ಅರ್ಜಿ (Execution Petition) ದಾಖಲಿಸಲಾಗಿದೆ', usageNoteKn: 'ಗೆದ್ದ ಸಿವಿಲ್ ತೀರ್ಪನ್ನು ಜಾರಿಗೆ ತರುವ ಹಂತ.', usageNoteEn: 'Enforcement stage after obtaining a civil decree.' }
];

export function searchCourtroomPhrases(
  query: string,
  category: PhraseCategory | 'ALL' = 'ALL'
): CourtroomPhrase[] {
  const q = query.trim().toLowerCase();
  return COURTROOM_PHRASES.filter((item) => {
    if (category !== 'ALL' && item.category !== category) return false;
    if (!q) return true;
    const hay = `${item.en} ${item.kn} ${item.usageNoteKn} ${item.usageNoteEn}`.toLowerCase();
    return hay.includes(q);
  });
}