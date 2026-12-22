import type { GlossaryPackTerm } from './types';

export const CIVIL_COURT_GLOSSARY_PACK: readonly GlossaryPackTerm[] = [
  {
    id: 'civ-cause-of-action',
    category: 'CIVIL_COURT',
    termEn: 'Cause of Action',
    termKn: 'ದಾವೆಯ ಕಾರಣ (Cause of Action)',
    meaningKn: 'ವಾದಿಯು ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಪರಿಹಾರ ಪಡೆಯಲು ಸಾಬೀತುಪಡಿಸಬೇಕಾದ ಹಕ್ಕು ಮತ್ತು ಅದರ ಉಲ್ಲಂಘನೆಯ ಸಮಗ್ರ ಸಂಗತಿಗಳ ಸಮೂಹ. ಇದಿಲ್ಲದಿದ್ದರೆ ದಾವೆ ತಿರಸ್ಕೃತವಾಗುತ್ತದೆ.',
    meaningEn: 'The bundle of essential facts that entitles a plaintiff to claim judicial relief against the defendant; absence of cause of action leads to rejection of plaint.',
    lawRef: 'CPC, 1908 — Order VII Rules 1 & 11'
  },
  {
    id: 'civ-jurisdiction-types',
    category: 'CIVIL_COURT',
    termEn: 'Pecuniary & Territorial Jurisdiction',
    termKn: 'ಮೌಲ್ಯಾಧಾರಿತ ಮತ್ತು ಪ್ರಾದೇಶಿಕ ಅಧಿಕಾರ ವ್ಯಾಪ್ತಿ',
    meaningKn: 'ದಾವೆಯ ಹಣಕಾಸಿನ ಮೌಲ್ಯದ ಆಧಾರದ ಮೇಲೆ ಯಾವ ನ್ಯಾಯಾಲಯ ವಿಚಾರಿಸಬೇಕು ಎಂಬುದು Pecuniary, ಮತ್ತು ಆಸ್ತಿ ಅಥವಾ ಪ್ರತಿವಾದಿ ಇರುವ ಸ್ಥಳದ ಆಧಾರದ ಮೇಲಿನ ವ್ಯಾಪ್ತಿ Territorial Jurisdiction.',
    meaningEn: 'Pecuniary jurisdiction determines the court based on monetary suit valuation, while territorial jurisdiction fixes geographical authority based on property location or defendant’s residence/cause of action.',
    lawRef: 'CPC, 1908 — Secs. 6 & 15–20'
  },
  {
    id: 'civ-rejection-plaint',
    category: 'CIVIL_COURT',
    termEn: 'Rejection of Plaint (Order VII Rule 11)',
    termKn: 'ದಾವೆ ಅರ್ಜಿಯ ತಿರಸ್ಕಾರ (Order VII Rule 11)',
    meaningKn: 'ದಾವೆಯಲ್ಲಿ ಸ್ಪಷ್ಟ ಕಾರಣವಿಲ್ಲದಿದ್ದರೆ, ಕಾಲಮಿತಿ ಮೀರಿದ್ದರೆ, ಕಾನೂನಿನಿಂದ ನಿರ್ಬಂಧಿತವಾಗಿದ್ದರೆ ಅಥವಾ ನ್ಯಾಯಾಲಯ ಶುಲ್ಕ ಪಾವತಿಸದಿದ್ದರೆ ವಿಚಾರಣೆಗೂ ಮುನ್ನವೇ ಅರ್ಜಿಯನ್ನು ತಿರಸ್ಕರಿಸುವ ಪ್ರಕ್ರಿಯೆ.',
    meaningEn: 'Threshold dismissal of a plaint before trial if it discloses no cause of action, is barred by law/limitation on its face, or remains undervalued/insufficiently stamped.',
    lawRef: 'CPC, 1908 — Order VII Rule 11'
  },
  {
    id: 'civ-return-plaint',
    category: 'CIVIL_COURT',
    termEn: 'Return of Plaint (Order VII Rule 10)',
    termKn: 'ದಾವೆ ಅರ್ಜಿಯ ಹಿಂತಿರುಗಿಸುವಿಕೆ',
    meaningKn: 'ತಪ್ಪು ಅಧಿಕಾರ ವ್ಯಾಪ್ತಿಯ ನ್ಯಾಯಾಲಯದಲ್ಲಿ ದಾವೆ ಸಲ್ಲಿಸಿದ್ದರೆ, ಅದನ್ನು ವಜಾ ಮಾಡದೆ ಸರಿಯಾದ ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಸಲ್ಲಿಸಲು ವಾದಿಗೆ ಹಿಂತಿರುಗಿಸುವ ಆದೇಶ.',
    meaningEn: 'Order returning a plaint to the plaintiff at any stage of the suit for presentation before the court having proper territorial or pecuniary jurisdiction.',
    lawRef: 'CPC, 1908 — Order VII Rule 10'
  },
  {
    id: 'civ-written-statement',
    category: 'CIVIL_COURT',
    termEn: 'Written Statement (30/90-Day Rule)',
    termKn: 'ಪ್ರತಿವಾದಿಯ ಲಿಖಿತ ಉತ್ತರ (Written Statement)',
    meaningKn: 'ಸಮನ್ಸ್ ತಲುಪಿದ 30 ದಿನಗಳಲ್ಲಿ (ಕಾರಣ ನೀಡಿದರೆ ಗರಿಷ್ಠ 90 ದಿನ; ವಾಣಿಜ್ಯ ದಾವೆಗಳಲ್ಲಿ ಕಡ್ಡಾಯ 120 ದಿನ) ಪ್ರತಿವಾದಿಯು ವಾದಿಯ ಆರೋಪಗಳಿಗೆ ನೀಡುವ ಲಿಖಿತ ಪ್ರತ್ಯುತ್ತರ.',
    meaningEn: 'Defendant’s formal written defence filed within 30 days of summons service (extendable up to 90 days for recorded reasons; strict 120-day cap in Commercial Suits).',
    lawRef: 'CPC, 1908 — Order VIII Rule 1'
  },
  {
    id: 'civ-set-off',
    category: 'CIVIL_COURT',
    termEn: 'Set-Off (Legal & Equitable)',
    termKn: 'ಹಣಕಾಸಿನ ಹೊಂದಾಣಿಕೆ (Set-Off)',
    meaningKn: 'ಹಣ ವಸೂಲಾತಿ ದಾವೆಯಲ್ಲಿ, ವಾದಿಯೇ ತನಗೆ ನೀಡಬೇಕಿರುವ ನಿರ್ದಿಷ್ಟ ಬಾಕಿ ಮೊತ್ತವನ್ನು ಕಳೆದುಕೊಳ್ಳುವಂತೆ ಪ್ರತಿವಾದಿ ತನ್ನ ಲಿಖಿತ ಉತ್ತರದಲ್ಲಿ ಕೇಳುವ ಕಾನೂನು ರಕ್ಷಣೆ.',
    meaningEn: 'A cross-claim pleaded by a defendant in a money recovery suit to deduct an ascertained sum legally recoverable from the plaintiff.',
    lawRef: 'CPC, 1908 — Order VIII Rule 6'
  },
  {
    id: 'civ-counter-claim',
    category: 'CIVIL_COURT',
    termEn: 'Counter-Claim',
    termKn: 'ಪ್ರತಿ-ದಾವೆ (Counter-Claim)',
    meaningKn: 'ಪ್ರತಿವಾದಿಯು ಅದೇ ಪ್ರಕರಣದಲ್ಲಿ ವಾದಿಯ ವಿರುದ್ಧ ತನಗಿರುವ ಸ್ವತಂತ್ರ ಹಕ್ಕು ಅಥವಾ ಪರಿಹಾರವನ್ನು ಕೋರಿ ಸಲ್ಲಿಸುವ ಪ್ರತಿ-ದಾವೆ; ಮೂಲ ದಾವೆ ವಜಾ ಆದರೂ ಇದು ಪ್ರತ್ಯೇಕವಾಗಿ ಮುಂದುವರಿಯುತ್ತದೆ.',
    meaningEn: 'An independent cross-suit filed by the defendant against the plaintiff within the same proceeding, having the same effect as a separate plaint.',
    lawRef: 'CPC, 1908 — Order VIII Rules 6A–6G'
  },
  {
    id: 'civ-interlocutory-app',
    category: 'CIVIL_COURT',
    termEn: 'Interlocutory Application (IA)',
    termKn: 'ಮಧ್ಯಂತರ ಅರ್ಜಿ (IA)',
    meaningKn: 'ಮುಖ್ಯ ದಾವೆ ವಿಚಾರಣೆ ನಡೆಯುತ್ತಿರುವ ನಡುವೆ ತಾತ್ಕಾಲಿಕ ತಡೆಯಾಜ್ಞೆ, ದಾಖಲೆ ಹಾಜರುಪಡಿಸುವಿಕೆ, ತಿದ್ದುಪಡಿ ಅಥವಾ ವಿಳಂಬ ಮನ್ನಾದಂತಹ ಮಧ್ಯಂತರ ಆದೇಶ ಕೋರಿ ಸಲ್ಲಿಸುವ ಅರ್ಜಿ.',
    meaningEn: 'An interim application filed during pendency of a main suit seeking temporary relief, procedural directions, amendment, or urgent protection.',
    lawRef: 'CPC, 1908 — Sec. 94 & Order XXXIX'
  },
  {
    id: 'civ-temporary-injunction',
    category: 'CIVIL_COURT',
    termEn: 'Temporary Injunction',
    termKn: 'ತಾತ್ಕಾಲಿಕ ತಡೆಯಾಜ್ಞೆ',
    meaningKn: 'ದಾವೆ ಇತ್ಯರ್ಥವಾಗುವವರೆಗೆ ಆಸ್ತಿ ಮಾರಾಟ, ಕಟ್ಟಡ ನೆಲಸಮ ಅಥವಾ ಅತಿಕ್ರಮಣ ತಡೆಯಲು ನೀಡುವ ಮಧ್ಯಂತರ ಆದೇಶ. ಇದಕ್ಕೆ ಮೇಲ್ನೋಟದ ಹಕ್ಕು, ಅನುಕೂಲತೆಯ ಸಮತೋಲನ ಮತ್ತು ಸರಿಪಡಿಸಲಾಗದ ನಷ್ಟ ಸಾಬೀತಾಗಬೇಕು.',
    meaningEn: 'Interim restraining order granted during suit pendency upon satisfying the three-fold test: prima facie case, balance of convenience, and irreparable injury.',
    lawRef: 'CPC, 1908 — Order XXXIX Rules 1 & 2'
  },
  {
    id: 'civ-perpetual-injunction',
    category: 'CIVIL_COURT',
    termEn: 'Perpetual & Mandatory Injunction',
    termKn: 'ಶಾಶ್ವತ ಮತ್ತು ಕಡ್ಡಾಯ ನಿರ್ದೇಶನ ತಡೆಯಾಜ್ಞೆ',
    meaningKn: 'ಪೂರ್ಣ ವಿಚಾರಣೆಯ ನಂತರ ಪ್ರತಿವಾದಿಯ ಅಕ್ರಮ ಹಸ್ತಕ್ಷೇಪವನ್ನು ಶಾಶ್ವತವಾಗಿ ತಡೆಯುವುದು Perpetual Injunction; ಅಕ್ರಮ ನಿರ್ಮಾಣ ತೆರವಿನಂತಹ ನಿರ್ದಿಷ್ಟ ಕೆಲಸ ಮಾಡಲು ಆದೇಶಿಸುವುದು Mandatory Injunction.',
    meaningEn: 'Perpetual injunction permanently restrains rights violation after final hearing; mandatory injunction compels performance of a specific positive act to undo a breach.',
    lawRef: 'Specific Relief Act, 1963 — Secs. 38–39'
  },
  {
    id: 'civ-status-quo',
    category: 'CIVIL_COURT',
    termEn: 'Status Quo Order',
    termKn: 'ಯಥಾಸ್ಥಿತಿ ಕಾಯ್ದುಕೊಳ್ಳುವ ಆದೇಶ (Status Quo)',
    meaningKn: 'ವಿವಾದಿತ ಆಸ್ತಿ ಅಥವಾ ವಿಷಯದಲ್ಲಿ ಈಗಿರುವ ವಾಸ್ತವಿಕ ಸ್ಥಿತಿಯನ್ನು ಯಾವುದೇ ಪಕ್ಷವೂ ಬದಲಾಯಿಸದೆ ಹಾಗೆಯೇ ಉಳಿಸಿಕೊಳ್ಳುವಂತೆ ನ್ಯಾಯಾಲಯ ನೀಡುವ ಮಧ್ಯಂತರ ಆದೇಶ.',
    meaningEn: 'An interim judicial direction requiring all parties to preserve the existing state of affairs regarding disputed property or possession until further orders.',
    lawRef: 'CPC, 1908 — Order XXXIX & Sec. 151'
  },
  {
    id: 'civ-mesne-profits',
    category: 'CIVIL_COURT',
    termEn: 'Mesne Profits',
    termKn: 'ಅಕ್ರಮ ಸ್ವಾಧೀನದ ಲಾಭ ಪರಿಹಾರ (Mesne Profits)',
    meaningKn: 'ಇನ್ನೊಬ್ಬರ ಆಸ್ತಿಯನ್ನು ಅಕ್ರಮವಾಗಿ ವಶದಲ್ಲಿಟ್ಟುಕೊಂಡ ವ್ಯಕ್ತಿಯು ಆ ಅವಧಿಯಲ್ಲಿ ವಾಸ್ತವವಾಗಿ ಪಡೆದ ಅಥವಾ ಸಾಮಾನ್ಯ ಶ್ರಮದಿಂದ ಪಡೆಯಬಹುದಾಗಿದ್ದ ಲಾಭವನ್ನು ಬಡ್ಡಿ ಸಹಿತ ನಿಜವಾದ ಮಾಲೀಕರಿಗೆ ನೀಡಬೇಕು.',
    meaningEn: 'Profits (with interest) that a person in wrongful possession of property actually received or might with ordinary diligence have received, payable to the rightful owner.',
    lawRef: 'CPC, 1908 — Sec. 2(12) & Order XX Rule 12'
  },
  {
    id: 'civ-preliminary-final-decree',
    category: 'CIVIL_COURT',
    termEn: 'Preliminary Decree vs. Final Decree',
    termKn: 'ಪ್ರಾಥಮಿಕ ಡಿಕ್ರಿ ಮತ್ತು ಅಂತಿಮ ಡಿಕ್ರಿ',
    meaningKn: 'ಆಸ್ತಿ ಪಾಲು (Partition) ಅಥವಾ ಅಡಮಾನ ದಾವೆಗಳಲ್ಲಿ ಮೊದಲು ಪಾಲುದಾರರ ಪಾಲಿನ ಪ್ರಮಾಣ ನಿರ್ಧರಿಸುವುದು "ಪ್ರಾಥಮಿಕ ಡಿಕ್ರಿ"; ನಂತರ ಭೂಮಿ ಅಳತೆ ಮಾಡಿ ನಿರ್ದಿಷ್ಟ ಭಾಗ ಹಂಚುವುದು "ಅಂತಿಮ ಡಿಕ್ರಿ".',
    meaningEn: 'A preliminary decree declares substantive rights/shares while further inquiry remains (e.g., partition); a final decree completely disposes of the suit after demarcating shares or accounts.',
    lawRef: 'CPC, 1908 — Sec. 2(2) & Order XX Rule 18'
  },
  {
    id: 'civ-execution-petition',
    category: 'CIVIL_COURT',
    termEn: 'Execution Petition (EP / Darkhast)',
    termKn: 'ಡಿಕ್ರಿ ಜಾರಿ ಅರ್ಜಿ (Execution Petition)',
    meaningKn: 'ಸಿವಿಲ್ ದಾವೆ ಗೆದ್ದ ನಂತರವೂ ಸೋತ ಪಕ್ಷ ತೀರ್ಪು ಪಾಲಿಸದಿದ್ದರೆ, ಆಸ್ತಿ ಜಪ್ತಿ, ಹರಾಜು ಅಥವಾ ಸ್ವಾಧೀನ ಹಸ್ತಾಂತರದ ಮೂಲಕ ಡಿಕ್ರಿಯನ್ನು ಜಾರಿಗೊಳಿಸಲು ಸಲ್ಲಿಸುವ ಪ್ರಕ್ರಿಯೆ (ಕಾಲಮಿತಿ: 12 ವರ್ಷ).',
    meaningEn: 'Post-decree proceeding to enforce a civil judgment through delivery of possession, attachment, or sale of property (limitation: 12 years under Art. 136 Limitation Act).',
    lawRef: 'CPC, 1908 — Secs. 36–74 & Order XXI'
  },
  {
    id: 'civ-garnishee-order',
    category: 'CIVIL_COURT',
    termEn: 'Garnishee Order',
    termKn: 'ಗಾರ್ನಿಷಿ ಆದೇಶ (ಮೂರನೇ ವ್ಯಕ್ತಿಯಿಂದ ಹಣ ವಸೂಲಿ)',
    meaningKn: 'ಡಿಕ್ರಿ ಸೋತ ವ್ಯಕ್ತಿಗೆ (Judgment Debtor) ಹಣ ನೀಡಬೇಕಿರುವ ಬ್ಯಾಂಕ್ ಅಥವಾ ಮೂರನೇ ವ್ಯಕ್ತಿಯು ಆ ಹಣವನ್ನು ನೇರವಾಗಿ ನ್ಯಾಯಾಲಯಕ್ಕೆ ಜಮಾ ಮಾಡುವಂತೆ ನೀಡುವ ಜಾರಿ ಆದೇಶ.',
    meaningEn: 'Execution order directing a third party (such as a bank or debtor of the judgment debtor) to pay money owed to the judgment debtor directly into court to satisfy the decree.',
    lawRef: 'CPC, 1908 — Order XXI Rules 46A–46I'
  },
  {
    id: 'civ-attachment-before-judgment',
    category: 'CIVIL_COURT',
    termEn: 'Attachment Before Judgment (ABJ)',
    termKn: 'ತೀರ್ಪಿಗೆ ಮುನ್ನವೇ ಆಸ್ತಿ ಜಪ್ತಿ ಆದೇಶ',
    meaningKn: 'ತೀರ್ಪಿನ ಜಾರಿಯನ್ನು ತಪ್ಪಿಸಲು ಪ್ರತಿವಾದಿಯು ತನ್ನ ಆಸ್ತಿಯನ್ನು ಮಾರಾಟ ಮಾಡಲು ಅಥವಾ ನ್ಯಾಯಾಲಯದ ವ್ಯಾಪ್ತಿಯಿಂದ ಸಾಗಿಸಲು ಯತ್ನಿಸುತ್ತಿದ್ದರೆ, ವಿಚಾರಣೆ ಮುಗಿಯುವ ಮೊದಲೇ ಆಸ್ತಿ ಜಪ್ತಿ ಮಾಡುವ ಕ್ರಮ.',
    meaningEn: 'Preventive order attaching the defendant’s property before final judgment when satisfied they intend to dispose of or remove property to obstruct execution.',
    lawRef: 'CPC, 1908 — Order XXXVIII Rule 5'
  },
  {
    id: 'civ-court-receiver',
    category: 'CIVIL_COURT',
    termEn: 'Appointment of Court Receiver',
    termKn: 'ನ್ಯಾಯಾಲಯದ ರಿಸೀವರ್ ನೇಮಕಾತಿ',
    meaningKn: 'ವಿವಾದಿತ ಆಸ್ತಿ ಅಥವಾ ವ್ಯಾಪಾರವು ದಾವೆಯ ಅವಧಿಯಲ್ಲಿ ಹಾಳಾಗದಂತೆ ಅಥವಾ ದುರುಪಯೋಗವಾಗದಂತೆ ಅದನ್ನು ನಿರ್ವಹಿಸಿ ಆದಾಯ ಸಂಗ್ರಹಿಸಲು ನ್ಯಾಯಾಲಯ ನೇಮಿಸುವ ತಟಸ್ಥ ಅಧಿಕಾರಿ.',
    meaningEn: 'Impartial officer appointed by the court to protect, manage, and collect rents or profits of disputed property pending litigation where just and convenient.',
    lawRef: 'CPC, 1908 — Order XL Rule 1'
  },
  {
    id: 'civ-court-commissioner',
    category: 'CIVIL_COURT',
    termEn: 'Court Commissioner (Local Investigation)',
    termKn: 'ಕೋರ್ಟ್ ಕಮಿಷನರ್ (ಸ್ಥಳ ಪರಿಶೀಲನಾ ಆಯುಕ್ತ)',
    meaningKn: 'ಗಡಿ ವಿವಾದ, ಭೂಮಿ ಅಳತೆ, ಕಟ್ಟಡ ಸ್ಥಿತಿ ಪರಿಶೀಲನೆ ಅಥವಾ ಅನಾರೋಗ್ಯ ಪೀಡಿತ ಸಾಕ್ಷಿಯ ವಿಚಾರಣೆಗಾಗಿ ನ್ಯಾಯಾಲಯ ನೇಮಿಸುವ ವಕೀಲರು ಅಥವಾ ಸರ್ವೇಯರ್.',
    meaningEn: 'Advocate or technical surveyor appointed by a civil court to conduct local inspection, demarcate boundaries, examine accounts, or record testimony of incapacitated witnesses.',
    lawRef: 'CPC, 1908 — Sec. 75 & Order XXVI'
  },
  {
    id: 'civ-interpleader-suit',
    category: 'CIVIL_COURT',
    termEn: 'Interpleader Suit',
    termKn: 'ಇಂಟರ್‌ಪ್ಲೀಡರ್ ದಾವೆ (ಮೂರನೇ ವ್ಯಕ್ತಿಯ ದಾವೆ)',
    meaningKn: 'ತನ್ನ ವಶದಲ್ಲಿರುವ ಹಣ ಅಥವಾ ಆಸ್ತಿಯ ಮೇಲೆ ತನಗೆ ಯಾವುದೇ ಹಕ್ಕಿಲ್ಲದಿದ್ದರೂ, ಇಬ್ಬರು ಅಥವಾ ಹೆಚ್ಚು ಜನರು ಅದಕ್ಕೆ ಹಕ್ಕು ಕೇಳುತ್ತಿರುವಾಗ ನಿಜವಾದ ಹಕ್ಕುದಾರರನ್ನು ನ್ಯಾಯಾಲಯವೇ ನಿರ್ಧರಿಸಲೆಂದು ಹೂಡುವ ದಾವೆ.',
    meaningEn: 'Suit filed by a neutral stakeholder holding money or property claimed adversely by two or more rival claimants, asking the court to decide who is rightfully entitled.',
    lawRef: 'CPC, 1908 — Sec. 88 & Order XXXV'
  },
  {
    id: 'civ-representative-suit',
    category: 'CIVIL_COURT',
    termEn: 'Representative Suit',
    termKn: 'ಪ್ರಾತಿನಿಧಿಕ ಸಿವಿಲ್ ದಾವೆ',
    meaningKn: 'ಒಂದೇ ಸಮಾನ ಹಿತಾಸಕ್ತಿ ಹೊಂದಿರುವ ಅನೇಕ ವ್ಯಕ್ತಿಗಳ (ಉದಾ: ಅಪಾರ್ಟ್‌ಮೆಂಟ್ ನಿವಾಸಿಗಳು ಅಥವಾ ಗ್ರಾಮಸ್ಥರು) ಪರವಾಗಿ ನ್ಯಾಯಾಲಯದ ಅನುಮತಿಯೊಂದಿಗೆ ಒಬ್ಬರು ಅಥವಾ ಕೆಲವರು ಸಲ್ಲಿಸುವ ದಾವೆ.',
    meaningEn: 'Suit filed or defended with court permission by one or a few persons on behalf of numerous individuals sharing the exact same legal interest.',
    lawRef: 'CPC, 1908 — Order I Rule 8'
  },
  {
    id: 'civ-necessary-proper-party',
    category: 'CIVIL_COURT',
    termEn: 'Necessary Party vs. Proper Party',
    termKn: 'ಅತ್ಯಗತ್ಯ ಪಕ್ಷಗಾರ ಮತ್ತು ಸೂಕ್ತ ಪಕ್ಷಗಾರ',
    meaningKn: 'ಯಾರ ಉಪಸ್ಥಿತಿಯಿಲ್ಲದೆ ಪರಿಣಾಮಕಾರಿ ತೀರ್ಪು ನೀಡಲು ಸಾಧ್ಯವೇ ಇಲ್ಲವೋ ಅವರು "Necessary Party"; ತೀರ್ಪು ನೀಡಲು ಅನಿರ್ವಾಯವಲ್ಲದಿದ್ದರೂ ಸಂಪೂರ್ಣ ವಿವಾದ ಬಗೆಹರಿಸಲು ಉಪಯುಕ್ತರಾದವರು "Proper Party".',
    meaningEn: 'A necessary party is indispensable for passing an effective decree; a proper party’s presence enables complete and final adjudication of all questions involved.',
    lawRef: 'CPC, 1908 — Order I Rule 10'
  },
  {
    id: 'civ-misjoinder-nonjoinder',
    category: 'CIVIL_COURT',
    termEn: 'Misjoinder & Non-Joinder of Parties',
    termKn: 'ಪಕ್ಷಗಾರರ ತಪ್ಪು ಸೇರ್ಪಡೆ ಮತ್ತು ಬಿಟ್ಟುಹೋಗುವಿಕೆ',
    meaningKn: 'ಅನಗತ್ಯ ವ್ಯಕ್ತಿಯನ್ನು ಸೇರಿಸುವುದು Misjoinder, ಅಗತ್ಯ ವ್ಯಕ್ತಿಯನ್ನು ಬಿಡುವುದು Non-Joinder. ಕೇವಲ Misjoinder ನಿಂದ ದಾವೆ ವಜಾ ಆಗದು, ಆದರೆ Necessary Party ಬಿಟ್ಟುಹೋದರೆ ದಾವೆ ವಿಫಲವಾಗಬಹುದು.',
    meaningEn: 'Misjoinder is wrongly adding an unnecessary party; non-joinder is omitting a required party. Non-joinder of a necessary party is fatal to a civil suit.',
    lawRef: 'CPC, 1908 — Order I Rule 9'
  },
  {
    id: 'civ-amendment-pleadings',
    category: 'CIVIL_COURT',
    termEn: 'Amendment of Pleadings',
    termKn: 'ದಾವೆ ಅಥವಾ ಉತ್ತರದ ತಿದ್ದುಪಡಿ',
    meaningKn: 'ನಿಜವಾದ ವಿವಾದವನ್ನು ತೀರ್ಮಾನಿಸಲು ಅಗತ್ಯವಿದ್ದರೆ ನ್ಯಾಯಾಲಯದ ಅನುಮತಿಯೊಂದಿಗೆ ವಾದಪತ್ರ ಅಥವಾ ಲಿಖಿತ ಉತ್ತರವನ್ನು ತಿದ್ದುಪಡಿ ಮಾಡಬಹುದು (ವಿಚಾರಣೆ ಆರಂಭವಾದ ನಂತರ ತಿದ್ದುಪಡಿಗೆ ಸೂಕ್ತ ಕಾರಣ ಕಡ್ಡಾಯ).',
    meaningEn: 'Court-permitted modification of plaint or written statement to resolve the real controversy; restricted after trial commences unless due diligence is shown.',
    lawRef: 'CPC, 1908 — Order VI Rule 17'
  },
  {
    id: 'civ-framing-issues',
    category: 'CIVIL_COURT',
    termEn: 'Framing of Issues',
    termKn: 'ವಿವಾದಾಂಶಗಳ ನಿಗದಿ (Framing of Issues)',
    meaningKn: 'ವಾದಿ ಹೇಳಿದ ಸಂಗತಿ ಅಥವಾ ಕಾನೂನು ಅಂಶವನ್ನು ಪ್ರತಿವಾದಿ ನಿರಾಕರಿಸಿದಾಗ, ವಿಚಾರಣೆಯಲ್ಲಿ ಯಾವ ನಿರ್ದಿಷ್ಟ ಪ್ರಶ್ನೆಗಳನ್ನು ಸಾಬೀತುಪಡಿಸಬೇಕು ಎಂದು ನ್ಯಾಯಾಲಯ ಪಟ್ಟಿ ಮಾಡುವ ಹಂತ.',
    meaningEn: 'Crucial stage where the court formulates specific issues of fact and law disputed between the parties to focus evidence and trial.',
    lawRef: 'CPC, 1908 — Order XIV Rule 1'
  },
  {
    id: 'civ-discovery-interrogatories',
    category: 'CIVIL_COURT',
    termEn: 'Discovery & Interrogatories',
    termKn: 'ದಾಖಲೆ ಬಹಿರಂಗ ಮತ್ತು ಲಿಖಿತ ಪ್ರಶ್ನಾವಳಿ',
    meaningKn: 'ವಿಚಾರಣೆಗೆ ಮುನ್ನವೇ ಎದುರಾಳಿಯ ವಶದಲ್ಲಿರುವ ಪ್ರಮುಖ ದಾಖಲೆಗಳನ್ನು ಬಹಿರಂಗಪಡಿಸಲು (Discovery) ಮತ್ತು ಪ್ರಕರಣಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ಲಿಖಿತ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಲು (Interrogatories) ನ್ಯಾಯಾಲಯದ ಮೂಲಕ ಕೋರುವುದು.',
    meaningEn: 'Pre-trial procedures enabling a party, with court leave, to obtain disclosure of relevant documents and written answers on oath from the opposite party.',
    lawRef: 'CPC, 1908 — Sec. 30 & Order XI'
  },
  {
    id: 'civ-summary-suit',
    category: 'CIVIL_COURT',
    termEn: 'Summary Suit (Order XXXVII)',
    termKn: 'ಸಂಕ್ಷಿಪ್ತ ವಸೂಲಾತಿ ದಾವೆ (Summary Suit)',
    meaningKn: 'ಚೆಕ್, ಪ್ರಾಮಿಸರಿ ನೋಟ್, ಹುಂಡಿ ಅಥವಾ ಲಿಖಿತ ಒಪ್ಪಂದದ ನಿರ್ದಿಷ್ಟ ಹಣ ವಸೂಲಾತಿಗಾಗಿ ಹೂಡುವ ತ್ವರಿತ ದಾವೆ; ಇಲ್ಲಿ ಪ್ರತಿವಾದಿಯು 10 ದಿನಗಳಲ್ಲಿ ಹಾಜರಾಗಿ ನ್ಯಾಯಾಲಯದ ಅನುಮತಿ (Leave to Defend) ಪಡೆಯಬೇಕು.',
    meaningEn: 'Fast-track civil suit for liquidated debt based on bills of exchange, promissory notes, or written contracts where the defendant must seek court’s Leave to Defend.',
    lawRef: 'CPC, 1908 — Order XXXVII'
  },
  {
    id: 'civ-indigent-suit',
    category: 'CIVIL_COURT',
    termEn: 'Suit by Indigent Person',
    termKn: 'ಬಡವರಿಂದ ನ್ಯಾಯಾಲಯ ಶುಲ್ಕ ರಹಿತ ದಾವೆ',
    meaningKn: 'ನಿಗದಿತ ಕೋರ್ಟ್ ಶುಲ್ಕ (Court Fee) ಪಾವತಿಸಲು ಸಾಕಷ್ಟು ಆರ್ಥಿಕ ಸಾಮರ್ಥ್ಯವಿಲ್ಲದ ನಾಗರಿಕರು ಆರಂಭಿಕ ಶುಲ್ಕ ಪಾವತಿಸದೆಯೇ ಸಿವಿಲ್ ದಾವೆ ಹೂಡಲು ಇರುವ ಕಾನೂನು ಸೌಲಭ್ಯ.',
    meaningEn: 'Procedure enabling a person lacking sufficient means to pay prescribed court fees to institute a civil suit without upfront court-fee payment.',
    lawRef: 'CPC, 1908 — Order XXXIII'
  },
  {
    id: 'civ-sec80-notice',
    category: 'CIVIL_COURT',
    termEn: 'Statutory Notice to Government (Sec. 80)',
    termKn: 'ಸರ್ಕಾರದ ವಿರುದ್ಧ ದಾವೆಗೆ 2 ತಿಂಗಳ ಪೂರ್ವ ನೋಟಿಸ್',
    meaningKn: 'ಸರ್ಕಾರ ಅಥವಾ ಸರ್ಕಾರಿ ಅಧಿಕಾರಿಯ ಅಧಿಕೃತ ಕೃತ್ಯದ ವಿರುದ್ಧ ಸಿವಿಲ್ ದಾವೆ ಹೂಡುವ ಮುನ್ನ ಕಡ್ಡಾಯವಾಗಿ 2 ತಿಂಗಳ ಲಿಖಿತ ನೋಟಿಸ್ ನೀಡಬೇಕು (ತೀವ್ರ ತುರ್ತು ಪರಿಹಾರಕ್ಕೆ ನ್ಯಾಯಾಲಯದ ವಿಶೇಷ ಅನುಮತಿ ಅಪವಾದ).',
    meaningEn: 'Mandatory two-month prior written notice before instituting a civil suit against the Government or a public officer for official acts, relaxable only with court leave for urgent relief.',
    lawRef: 'CPC, 1908 — Sec. 80'
  },
  {
    id: 'civ-substituted-service',
    category: 'CIVIL_COURT',
    termEn: 'Substituted Service of Summons',
    termKn: 'ಪರ್ಯಾಯ ಸಮನ್ಸ್ ಜಾರಿ (ಪತ್ರಿಕಾ ಪ್ರಕಟಣೆ)',
    meaningKn: 'ಪ್ರತಿವಾದಿಯು ಉದ್ದೇಶಪೂರ್ವಕವಾಗಿ ಸಮನ್ಸ್ ತಪ್ಪಿಸಿಕೊಳ್ಳುತ್ತಿದ್ದರೆ, ಮನೆಯ ಬಾಗಿಲಿಗೆ ಅಂಟಿಸುವ ಮೂಲಕ ಅಥವಾ ಸ್ಥಳೀಯ ದಿನಪತ್ರಿಕೆಯಲ್ಲಿ ಪ್ರಕಟಿಸುವ ಮೂಲಕ ನ್ಯಾಯಾಲಯದ ಅನುಮತಿಯೊಂದಿಗೆ ಸಮನ್ಸ್ ಜಾರಿಗೊಳಿಸುವುದು.',
    meaningEn: 'Alternative mode of serving summons—such as affixation at last known residence or newspaper publication—ordered when the defendant intentionally evades ordinary service.',
    lawRef: 'CPC, 1908 — Order V Rule 20'
  },
  {
    id: 'civ-abatement-suit',
    category: 'CIVIL_COURT',
    termEn: 'Abatement of Suit & Legal Representatives',
    termKn: 'ದಾವೆ ರದ್ದತಿ (Abatement) ಮತ್ತು ಕಾನೂನು ವಾರಸುದಾರರು',
    meaningKn: 'ದಾವೆ ನಡೆಯುತ್ತಿರುವಾಗ ಪಕ್ಷಗಾರರು ಮರಣ ಹೊಂದಿದರೆ, 90 ದಿನಗಳೊಳಗೆ ಅವರ ಕಾನೂನು ವಾರಸುದಾರರನ್ನು (LRs) ದಾಖಲೆಗೆ ಸೇರಿಸದಿದ್ದರೆ ದಾವೆ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ನಿಂತುಹೋಗುತ್ತದೆ (Abate).',
    meaningEn: 'Automatic termination of a civil suit if the legal representatives of a deceased party (where right to sue survives) are not brought on record within 90 days.',
    lawRef: 'CPC, 1908 — Order XXII; Limitation Act — Art. 120'
  },
  {
    id: 'civ-compromise-decree',
    category: 'CIVIL_COURT',
    termEn: 'Compromise Decree',
    termKn: 'ರಾಜಿ ಡಿಕ್ರಿ (Compromise Decree)',
    meaningKn: 'ದಾವೆಯ ಎರಡೂ ಪಕ್ಷಗಳು ಕಾನೂನುಬದ್ಧ ಲಿಖಿತ ರಾಜಿ ಒಪ್ಪಂದಕ್ಕೆ ಸಹಿ ಹಾಕಿ ನ್ಯಾಯಾಲಯಕ್ಕೆ ಸಲ್ಲಿಸಿದಾಗ, ಆ ಒಪ್ಪಂದದ ಪ್ರಕಾರ ನೀಡುವ ಡಿಕ್ರಿ; ಇದರ ವಿರುದ್ಧ ಸಾಮಾನ್ಯ ಮೇಲ್ಮನವಿ ಇರುವುದಿಲ್ಲ.',
    meaningEn: 'Decree passed upon a lawful written and signed compromise between parties; no regular appeal lies against a valid consent decree under Sec. 96(3).',
    lawRef: 'CPC, 1908 — Order XXIII Rule 3 & Sec. 96(3)'
  },
  {
    id: 'civ-restitution-144',
    category: 'CIVIL_COURT',
    termEn: 'Doctrine of Restitution (Sec. 144)',
    termKn: 'ಪೂರ್ವಸ್ಥಿತಿ ಮರುಸ್ಥಾಪನೆ (Restitution)',
    meaningKn: 'ಕೆಳ ನ್ಯಾಯಾಲಯದ ಡಿಕ್ರಿ ಮೇಲ್ಮನವಿಯಲ್ಲಿ ರದ್ದಾದರೆ, ಆ ತಪ್ಪು ಡಿಕ್ರಿಯಿಂದ ಒಂದು ಪಕ್ಷವು ಕಳೆದುಕೊಂಡ ಹಣ, ಆಸ್ತಿ ಅಥವಾ ಲಾಭವನ್ನು ಬಡ್ಡಿ/ಪರಿಹಾರ ಸಹಿತ ಮರಳಿ ಕೊಡಿಸುವ ನ್ಯಾಯಾಲಯದ ಕರ್ತವ್ಯ.',
    meaningEn: 'Obligation of the court to restore a party to their original position (returning money, possession, or profits) when a decree executed against them is later reversed or modified.',
    lawRef: 'CPC, 1908 — Sec. 144'
  },
  {
    id: 'civ-inherent-151',
    category: 'CIVIL_COURT',
    termEn: 'Inherent Powers of Civil Court (Sec. 151)',
    termKn: 'ಸಿವಿಲ್ ನ್ಯಾಯಾಲಯದ ಅಂತರ್ಗತ ಅಧಿಕಾರ',
    meaningKn: 'CPC ಯಲ್ಲಿ ನಿರ್ದಿಷ್ಟ ಕಲಂ ಇಲ್ಲದ ಸಂದರ್ಭದಲ್ಲಿ ನ್ಯಾಯ ಸಾಧಿಸಲು ಅಥವಾ ನ್ಯಾಯಾಲಯದ ಪ್ರಕ್ರಿಯೆಯ ದುರುಪಯೋಗ ತಡೆಯಲು ಸಿವಿಲ್ ನ್ಯಾಯಾಲಯ ಬಳಸುವ ಅಂತರ್ಗತ ಅಧಿಕಾರ.',
    meaningEn: 'Preserves the inherent authority of civil courts to pass necessary orders to meet the ends of justice or prevent abuse of court process where no express statutory provision exists.',
    lawRef: 'CPC, 1908 — Sec. 151'
  },
  {
    id: 'civ-first-second-appeal',
    category: 'CIVIL_COURT',
    termEn: 'First Appeal & Second Appeal',
    termKn: 'ಪ್ರಥಮ ಮೇಲ್ಮನವಿ ಮತ್ತು ದ್ವಿತೀಯ ಮೇಲ್ಮನವಿ',
    meaningKn: 'ವಿಚಾರಣಾ ನ್ಯಾಯಾಲಯದ ಡಿಕ್ರಿ ವಿರುದ್ಧ ವಾಸ್ತವಾಂಶ ಮತ್ತು ಕಾನೂನು ಎರಡರ ಮೇಲೂ "ಪ್ರಥಮ ಮೇಲ್ಮನವಿ" (Sec. 96) ಸಲ್ಲಿಸಬಹುದು; ಆದರೆ ಹೈಕೋರ್ಟ್‌ನಲ್ಲಿ "ದ್ವಿತೀಯ ಮೇಲ್ಮನವಿ" (Sec. 100) ಕೇವಲ ಗಣನೀಯ ಕಾನೂನು ಪ್ರಶ್ನೆ ಇದ್ದರೆ ಮಾತ್ರ.',
    meaningEn: 'First appeal lies on both fact and law against an original decree; Second appeal to the High Court lies strictly if the case involves a Substantial Question of Law.',
    lawRef: 'CPC, 1908 — Secs. 96 & 100'
  },
  {
    id: 'civ-revision-115',
    category: 'CIVIL_COURT',
    termEn: 'Civil Revision Petition (CRP)',
    termKn: 'ಸಿವಿಲ್ ಪುನರ್‌ಪರಿಶೀಲನಾ ಅರ್ಜಿ (Revision)',
    meaningKn: 'ಮೇಲ್ಮನವಿ ಅವಕಾಶವಿಲ್ಲದ ಆದೇಶದಲ್ಲಿ ಅಧೀನ ನ್ಯಾಯಾಲಯವು ಅಧಿಕಾರ ವ್ಯಾಪ್ತಿಯ ಗಂಭೀರ ದೋಷ ಎಸಗಿದ್ದರೆ ಅದನ್ನು ಸರಿಪಡಿಸಲು ಹೈಕೋರ್ಟ್ ಬಳಸುವ ಮೇಲ್ವಿಚಾರಣಾ ಅಧಿಕಾರ.',
    meaningEn: 'Supervisory jurisdiction of the High Court to correct jurisdictional errors committed by subordinate civil courts in cases where no appeal lies.',
    lawRef: 'CPC, 1908 — Sec. 115'
  },
  {
    id: 'civ-review-cpc',
    category: 'CIVIL_COURT',
    termEn: 'Civil Review Petition',
    termKn: 'ತೀರ್ಪು ಮರುಪರಿಶೀಲನಾ ಅರ್ಜಿ (Review)',
    meaningKn: 'ಹೊಸ ಹಾಗೂ ಪ್ರಮುಖ ಸಾಕ್ಷ್ಯ ಪತ್ತೆಯಾದಾಗ ಅಥವಾ ದಾಖಲೆಯ ಮೇಲ್ನೋಟದಲ್ಲೇ ಸ್ಪಷ್ಟ ದೋಷ (Error Apparent) ಕಂಡುಬಂದಾಗ ಅದೇ ನ್ಯಾಯಾಲಯ ತನ್ನ ತೀರ್ಪನ್ನು ಮರುಪರಿಶೀಲಿಸಲು ಕೋರುವ ಅರ್ಜಿ.',
    meaningEn: 'Application before the same court to reconsider its order upon discovery of new important evidence or an error apparent on the face of the record (not a disguised appeal).',
    lawRef: 'CPC, 1908 — Sec. 114 & Order XLVII'
  },
  {
    id: 'civ-reference-cpc',
    category: 'CIVIL_COURT',
    termEn: 'Reference to High Court',
    termKn: 'ಹೈಕೋರ್ಟ್ ಅಭಿಪ್ರಾಯ ಕೋರುವಿಕೆ (Reference)',
    meaningKn: 'ಅಧೀನ ಸಿವಿಲ್ ನ್ಯಾಯಾಲಯದ ಮುಂದೆ ಯಾವುದಾದರೂ ಕಾಯ್ದೆ ಅಥವಾ ಅಧಿಸೂಚನೆಯ ಸಾಂವಿಧಾನಿಕ ಸಿಂಧುತ್ವದ ಬಗ್ಗೆ ಅನುಮಾನ ಬಂದಾಗ, ಹೈಕೋರ್ಟ್‌ನ ಅಧಿಕೃತ ಅಭಿಪ್ರಾಯ ಕೋರುವ ಪ್ರಕ್ರಿಯೆ.',
    meaningEn: 'Mechanism allowing a subordinate court to refer a question regarding the validity of an Act, Ordinance, or Regulation to the High Court for binding opinion.',
    lawRef: 'CPC, 1908 — Sec. 113 & Order XLVI'
  },
  {
    id: 'civ-foreign-judgment',
    category: 'CIVIL_COURT',
    termEn: 'Conclusiveness of Foreign Judgment',
    termKn: 'ವಿದೇಶಿ ನ್ಯಾಯಾಲಯದ ತೀರ್ಪಿನ ಮಾನ್ಯತೆ',
    meaningKn: 'ವಿದೇಶಿ ನ್ಯಾಯಾಲಯದ ತೀರ್ಪು ಸಕ್ಷಮ ಅಧಿಕಾರ, ಮೆರಿಟ್ ಆಧಾರ, ನೈಸರ್ಗಿಕ ನ್ಯಾಯ ಮತ್ತು ಭಾರತೀಯ ಕಾನೂನಿನ ಗೌರವ ಪಾಲಿಸಿದ್ದರೆ ಮಾತ್ರ ಭಾರತದಲ್ಲಿ ನಿರ್ಣಾಯಕವಾಗಿ ಮಾನ್ಯವಾಗುತ್ತದೆ.',
    meaningEn: 'A foreign judgment is conclusive in India unless it falls within six statutory exceptions under Sec. 13 (lack of jurisdiction, not on merits, fraud, or breach of natural justice/Indian law).',
    lawRef: 'CPC, 1908 — Sec. 13'
  },
  {
    id: 'civ-specific-performance',
    category: 'CIVIL_COURT',
    termEn: 'Specific Performance of Contract',
    termKn: 'ಒಪ್ಪಂದದ ನಿರ್ದಿಷ್ಟ ನೆರವೇರಿಸುವಿಕೆ',
    meaningKn: 'ಮಾರಾಟ ಒಪ್ಪಂದದಂತಹ (Sale Agreement) ಕರಾರು ಉಲ್ಲಂಘನೆಯಾದಾಗ, ಕೇವಲ ಹಣ ಪರಿಹಾರದ ಬದಲು ಒಪ್ಪಂದದಂತೆ ಕ್ರಯಪತ್ರ ನೋಂದಣಿ ಮಾಡಿಕೊಡುವಂತೆ ನ್ಯಾಯಾಲಯ ನೀಡುವ ಆದೇಶ.',
    meaningEn: 'Judicial remedy compelling a breaching party to actually perform their contractual obligation (such as executing a Sale Deed); made the statutory norm after the 2018 Amendment.',
    lawRef: 'Specific Relief Act, 1963 — Secs. 10 & 14'
  },
  {
    id: 'civ-declaratory-suit',
    category: 'CIVIL_COURT',
    termEn: 'Declaratory Decree',
    termKn: 'ಹಕ್ಕು ಘೋಷಣಾ ಡಿಕ್ರಿ (Declaratory Suit)',
    meaningKn: 'ಯಾರಾದರೂ ವ್ಯಕ್ತಿಯ ಆಸ್ತಿ ಮಾಲೀಕತ್ವ ಅಥವಾ ಕಾನೂನು ಸ್ಥಾನಮಾನವನ್ನು ನಿರಾಕರಿಸಿದಾಗ, ಆ ಹಕ್ಕು ತನ್ನದೇ ಎಂದು ನ್ಯಾಯಾಲಯದಿಂದ ಅಧಿಕೃತವಾಗಿ ಘೋಷಿಸಿಕೊಳ್ಳಲು ಹೂಡುವ ದಾವೆ.',
    meaningEn: 'Decree declaring a person’s legal status or title to property against anyone denying it; plaintiff must also seek consequential relief (like possession) if able to do so.',
    lawRef: 'Specific Relief Act, 1963 — Sec. 34'
  },
  {
    id: 'civ-cancellation-instrument',
    category: 'CIVIL_COURT',
    termEn: 'Cancellation of Written Instrument',
    termKn: 'ವಂಚಿತ ದಾಖಲೆ ರದ್ದತಿ ದಾವೆ',
    meaningKn: 'ವಂಚನೆ, ಬಲವಂತ ಅಥವಾ ನಕಲಿ ಸಹಿಯಿಂದ ಸೃಷ್ಟಿಸಿದ ಅಸಿಂಧು ಕ್ರಯಪತ್ರ ಅಥವಾ ಒಪ್ಪಂದವು ತನ್ನ ಹಕ್ಕಿಗೆ ಗಂಭೀರ ಹಾನಿ ತರುವ ಭೀತಿ ಇದ್ದಾಗ, ಆ ದಾಖಲೆಯನ್ನು ರದ್ದುಪಡಿಸಲು ಹೂಡುವ ಸಿವಿಲ್ ದಾವೆ.',
    meaningEn: 'Civil remedy to have a void or voidable written instrument (such as a fraudulent sale deed) adjudged void and cancelled, with intimation sent to the Sub-Registrar.',
    lawRef: 'Specific Relief Act, 1963 — Sec. 31'
  },
  {
    id: 'civ-sec6-possession',
    category: 'CIVIL_COURT',
    termEn: 'Summary Recovery of Possession (Sec. 6 SRA)',
    termKn: 'ಬಲವಂತದ ಹೊರಹಾಕುವಿಕೆಯ ವಿರುದ್ಧ 6 ತಿಂಗಳ ತ್ವರಿತ ದಾವೆ',
    meaningKn: 'ಕಾನೂನು ಪ್ರಕ್ರಿಯೆಯಿಲ್ಲದೆ ಸ್ಥಿರಾಸ್ತಿಯಿಂದ ಬಲವಂತವಾಗಿ ಹೊರಹಾಕಲ್ಪಟ್ಟ ವ್ಯಕ್ತಿಯು ಮಾಲೀಕತ್ವ ಸಾಬೀತುಪಡಿಸದೆಯೇ, ಹೊರಹಾಕಲ್ಪಟ್ಟ 6 ತಿಂಗಳೊಳಗೆ ಸ್ವಾಧೀನ ಮರಳಿ ಪಡೆಯಲು ಹೂಡುವ ತ್ವರಿತ ದಾವೆ.',
    meaningEn: 'Summary civil suit filed within 6 months of unlawful dispossession from immovable property to recover possession without litigating ownership title (not maintainable against Government).',
    lawRef: 'Specific Relief Act, 1963 — Sec. 6'
  },
  {
    id: 'civ-bar-limitation',
    category: 'CIVIL_COURT',
    termEn: 'Bar of Limitation (Sec. 3)',
    termKn: 'ಕಾಲಮಿತಿಯ ಕಡ್ಡಾಯ ನಿರ್ಬಂಧ',
    meaningKn: 'ನಿಗದಿತ ಕಾಲಾವಧಿ ಮೀರಿದ ಬಳಿಕ ಸಲ್ಲಿಸಿದ ದಾವೆ, ಮೇಲ್ಮನವಿ ಅಥವಾ ಅರ್ಜಿಯನ್ನು ಪ್ರತಿವಾದಿಯು ಆಕ್ಷೇಪಿಸದಿದ್ದರೂ ಸಹ ನ್ಯಾಯಾಲಯವು ಸ್ವತಃ ವಜಾಗೊಳಿಸಲೇಬೇಕು.',
    meaningEn: 'Mandatory rule requiring courts to dismiss any suit, appeal, or application instituted after the prescribed limitation period, even if limitation is not pleaded as a defence.',
    lawRef: 'Limitation Act, 1963 — Sec. 3'
  },
  {
    id: 'civ-condonation-delay',
    category: 'CIVIL_COURT',
    termEn: 'Condonation of Delay (Sec. 5)',
    termKn: 'ವಿಳಂಬ ಮನ್ನಾ ಅರ್ಜಿ (Condonation of Delay)',
    meaningKn: 'ಮೇಲ್ಮನವಿ ಅಥವಾ ಅರ್ಜಿ ಸಲ್ಲಿಸಲು ತಡವಾಗಿದ್ದರೆ “ಸಮಂಜಸ ಕಾರಣ” (Sufficient Cause) ತೋರಿಸಿ ವಿಳಂಬ ಮನ್ನಾ ಕೋರಬಹುದು; ಆದರೆ ಇದು ಮೂಲ ಸಿವಿಲ್ ದಾವೆಗಳಿಗೆ ಅನ್ವಯಿಸುವುದಿಲ್ಲ.',
    meaningEn: 'Permits courts to admit delayed appeals or applications upon showing sufficient cause; crucially, Sec. 5 does not apply to original suits or Order XXI execution petitions.',
    lawRef: 'Limitation Act, 1963 — Sec. 5'
  },
  {
    id: 'civ-legal-disability',
    category: 'CIVIL_COURT',
    termEn: 'Legal Disability Extension (Sec. 6)',
    termKn: 'ಕಾನೂನು ಅಸಾಮರ್ಥ್ಯದ ಕಾಲಮಿತಿ ವಿಸ್ತರಣೆ',
    meaningKn: 'ದಾವೆ ಹೂಡುವ ಹಕ್ಕು ಹುಟ್ಟಿದಾಗ ವ್ಯಕ್ತಿಯು ಅಪ್ರಾಪ್ತ ವಯಸ್ಕ ಅಥವಾ ಮಾನಸಿಕ ಅಸ್ವಸ್ಥನಾಗಿದ್ದರೆ, ಆ ಅಸಾಮರ್ಥ್ಯ ಕೊನೆಗೊಂಡ ನಂತರ ಕಾಲಮಿತಿ ಆರಂಭವಾಗುತ್ತದೆ (ಗರಿಷ್ಠ 3 ವರ್ಷದ ಮಿತಿ ಅನ್ವಯ).',
    meaningEn: 'Suspends running of limitation for a minor or person of unsound mind at the time the right accrues, allowing action after disability ceases (subject to Sec. 8’s 3-year ceiling).',
    lawRef: 'Limitation Act, 1963 — Secs. 6–8'
  },
  {
    id: 'civ-sec14-wrong-court',
    category: 'CIVIL_COURT',
    termEn: 'Exclusion of Time in Wrong Court (Sec. 14)',
    termKn: 'ತಪ್ಪು ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಕಳೆದ ಸಮಯದ ವಿನಾಯಿತಿ',
    meaningKn: 'ಸದ್ಭಾವನೆಯಿಂದ ಮತ್ತು ಶ್ರದ್ಧೆಯಿಂದ ಅಧಿಕಾರ ವ್ಯಾಪ್ತಿಯಿಲ್ಲದ ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಪ್ರಕರಣ ನಡೆಸಿ ಸಮಯ ಕಳೆದಿದ್ದರೆ, ಆ ಅವಧಿಯನ್ನು ಸರಿಯಾದ ನ್ಯಾಯಾಲಯದ ಕಾಲಮಿತಿ ಲೆಕ್ಕಾಚಾರದಿಂದ ಕಳೆಯಬಹುದು.',
    meaningEn: 'Excludes time spent prosecuting another civil proceeding diligently and in good faith in a court that lacked jurisdiction or had a similar defect.',
    lawRef: 'Limitation Act, 1963 — Sec. 14'
  },
  {
    id: 'civ-fraud-mistake-17',
    category: 'CIVIL_COURT',
    termEn: 'Effect of Fraud or Mistake on Limitation',
    termKn: 'ವಂಚನೆ ಅಥವಾ ತಪ್ಪಿನ ಸಂದರ್ಭದಲ್ಲಿ ಕಾಲಮಿತಿ',
    meaningKn: 'ಪ್ರತಿವಾದಿಯ ವಂಚನೆಯಿಂದಾಗಿ ಹಕ್ಕು ಅಥವಾ ದಾಖಲೆ ಮುಚ್ಚಿಡಲ್ಪಟ್ಟಿದ್ದರೆ, ಆ ವಂಚನೆ ಅಥವಾ ತಪ್ಪು ವಾದಿಯ ಗಮನಕ್ಕೆ ಬಂದ ದಿನದಿಂದಲೇ ಕಾಲಮಿತಿ ಆರಂಭವಾಗುತ್ತದೆ.',
    meaningEn: 'Where a claim is based on fraud or mistake, or the right is fraudulently concealed, limitation begins to run only when the plaintiff discovers (or could with reasonable diligence discover) it.',
    lawRef: 'Limitation Act, 1963 — Sec. 17'
  },
  {
    id: 'civ-acknowledgment-18',
    category: 'CIVIL_COURT',
    termEn: 'Acknowledgment of Liability in Writing',
    termKn: 'ಸಾಲ/ಹೊಣೆಗಾರಿಕೆಯ ಲಿಖಿತ ಒಪ್ಪಿಗೆ (ಹೊಸ ಕಾಲಮಿತಿ)',
    meaningKn: 'ಮೂಲ ಕಾಲಮಿತಿ ಮುಗಿಯುವ ಮುನ್ನವೇ ಸಾಲಗಾರರು ಸಾಲ ಬಾಕಿ ಇರುವುದನ್ನು ಲಿಖಿತವಾಗಿ ಸಹಿ ಮಾಡಿ ಒಪ್ಪಿಕೊಂಡರೆ (ಇಮೇಲ್/ಬ್ಯಾಲೆನ್ಸ್ ಶೀಟ್ ಸೇರಿ), ಆ ದಿನದಿಂದ ಹೊಸ ಕಾಲಮಿತಿ ಆರಂಭವಾಗುತ್ತದೆ.',
    meaningEn: 'A signed written acknowledgment of subsisting liability made before expiry of the limitation period triggers a fresh limitation period from the date of signing.',
    lawRef: 'Limitation Act, 1963 — Sec. 18'
  },
  {
    id: 'civ-part-payment-19',
    category: 'CIVIL_COURT',
    termEn: 'Part Payment Extending Limitation',
    termKn: 'ಭಾಗಶಃ ಪಾವತಿಯಿಂದ ಕಾಲಮಿತಿ ವಿಸ್ತರಣೆ',
    meaningKn: 'ಕಾಲಮಿತಿ ಮುಗಿಯುವ ಮೊದಲೇ ಸಾಲಗಾರರು ಅಸಲು ಅಥವಾ ಬಡ್ಡಿಯ ಭಾಗಶಃ ಹಣವನ್ನು ಪಾವತಿಸಿ ಅದರ ಲಿಖಿತ/ಬ್ಯಾಂಕ್ ದಾಖಲೆ ಇದ್ದರೆ, ಪಾವತಿಯ ದಿನದಿಂದ ಹೊಸ ಕಾಲಮಿತಿ ಶುರುವಾಗುತ್ತದೆ.',
    meaningEn: 'Payment on account of a debt or interest made before limitation expires, evidenced in the payer’s handwriting or signed writing/bank record, starts a fresh limitation period.',
    lawRef: 'Limitation Act, 1963 — Sec. 19'
  },
  {
    id: 'civ-adverse-possession',
    category: 'CIVIL_COURT',
    termEn: 'Adverse Possession & Extinguishment of Title',
    termKn: 'ಪ್ರತಿಕೂಲ ಸ್ವಾಧೀನ (Adverse Possession)',
    meaningKn: 'ಖಾಸಗಿ ಸ್ಥಿರಾಸ್ತಿಯನ್ನು ನಿಜವಾದ ಮಾಲೀಕರ ಅರಿವಿಗೆ ಬರುವಂತೆ ಸತತ 12 ವರ್ಷ (ಸರ್ಕಾರಿ ಭೂಮಿಗೆ 30 ವರ್ಷ) ಶಾಂತಿಯುತ, ಬಹಿರಂಗ ಮತ್ತು ಮಾಲೀಕತ್ವಕ್ಕೆ ವಿರುದ್ಧ ಸ್ವಾಧೀನದಲ್ಲಿದ್ದರೆ ಮೂಲ ಮಾಲೀಕರ ಹಕ್ಕು ನಶಿಸಬಹುದು.',
    meaningEn: 'Continuous, open, peaceful, and hostile possession of immovable property for 12 years (30 years for Government land) extinguishes the true owner’s right to recover possession.',
    lawRef: 'Limitation Act, 1963 — Sec. 27 & Arts. 65, 112'
  }
];