import type { GlossaryPackTerm } from './types';

export const EVIDENCE_ADR_GLOSSARY_PACK: readonly GlossaryPackTerm[] = [
  {
    id: 'evid-fact-in-issue',
    category: 'EVIDENCE_ADR',
    termEn: 'Fact in Issue',
    termKn: 'ವಿವಾದಾಸ್ಪದ ಸಂಗತಿ (Fact in Issue)',
    meaningKn: 'ಯಾವುದೇ ಪ್ರಕರಣದಲ್ಲಿ ಹಕ್ಕು, ಹೊಣೆಗಾರಿಕೆ ಅಥವಾ ಅಪರಾಧದ ಅಸ್ತಿತ್ವವನ್ನು ನಿರ್ಧರಿಸಲು ನ್ಯಾಯಾಲಯವು ತೀರ್ಮಾನಿಸಲೇಬೇಕಾದ ಪ್ರಮುಖ ವಿವಾದಿತ ಸಂಗತಿ.',
    meaningEn: 'Any contested fact from which the existence, non-existence, nature, or extent of any legal right, liability, or offence necessarily follows.',
    lawRef: 'BSA, 2023 — Sec. 2(1)(g)'
  },
  {
    id: 'evid-relevant-fact',
    category: 'EVIDENCE_ADR',
    termEn: 'Relevant Fact',
    termKn: 'ಪ್ರಸ್ತುತ ಸಂಗತಿ (Relevant Fact)',
    meaningKn: 'ವಿವಾದಾಸ್ಪದ ಸಂಗತಿಯನ್ನು ಸಾಬೀತುಪಡಿಸಲು ಅಥವಾ ನಿರಾಕರಿಸಲು ಕಾನೂನುಬದ್ಧವಾಗಿ ಸಂಬಂಧಿಸಿರುವ ಮತ್ತು BSA ಅಡಿ ಸಾಕ್ಷ್ಯವಾಗಿ ನೀಡಬಹುದಾದ ಸಂಗತಿ.',
    meaningEn: 'A fact logically and legally connected to a fact in issue in any of the ways recognised under the relevancy provisions of the Bharatiya Sakshya Adhiniyam.',
    lawRef: 'BSA, 2023 — Secs. 2(1)(k) & 3'
  },
  {
    id: 'evid-proved-disproved',
    category: 'EVIDENCE_ADR',
    termEn: 'Proved, Disproved & Not Proved',
    termKn: 'ಸಾಬೀತಾದ, ಅಸಾಬೀತಾದ ಮತ್ತು ಸಾಬೀತಾಗದ ಸಂಗತಿ',
    meaningKn: 'ಸಾಕ್ಷ್ಯ ಪರಿಶೀಲಿಸಿದ ವಿವೇಕಯುತ ವ್ಯಕ್ತಿ ಸಂಗತಿ ನಿಜವೆಂದು ನಂಬಿದರೆ "Proved", ಸುಳ್ಳೆಂದು ನಂಬಿದರೆ "Disproved", ಮತ್ತು ಎರಡೂ ಸ್ಪಷ್ಟವಾಗದಿದ್ದರೆ "Not Proved" ಎನ್ನಲಾಗುತ್ತದೆ.',
    meaningEn: 'Three statutory evidentiary thresholds: a fact is proved if believed to exist, disproved if believed not to exist, and not proved when it is neither proved nor disproved.',
    lawRef: 'BSA, 2023 — Sec. 2(1)'
  },
  {
    id: 'evid-presumptions-three',
    category: 'EVIDENCE_ADR',
    termEn: 'May Presume, Shall Presume & Conclusive Proof',
    termKn: 'ಊಹಿಸಬಹುದು, ಊಹಿಸಲೇಬೇಕು ಮತ್ತು ನಿರ್ಣಾಯಕ ಸಾಕ್ಷ್ಯ',
    meaningKn: 'ನ್ಯಾಯಾಲಯದ ವಿವೇಚನಾ ಊಹೆ (May Presume), ವಿರುದ್ಧ ಸಾಕ್ಷ್ಯ ಬರುವವರೆಗೆ ಕಡ್ಡಾಯ ಊಹೆ (Shall Presume), ಮತ್ತು ವಿರುದ್ಧ ಸಾಕ್ಷ್ಯಕ್ಕೆ ಅವಕಾಶವೇ ಇಲ್ಲದ ಅಂತಿಮ ಸಾಕ್ಷ್ಯ (Conclusive Proof).',
    meaningEn: 'Three grades of statutory presumptions: discretionary rebuttable presumption, mandatory rebuttable presumption, and irrebuttable conclusive proof.',
    lawRef: 'BSA, 2023 — Sec. 2(1)'
  },
  {
    id: 'evid-motive-conduct',
    category: 'EVIDENCE_ADR',
    termEn: 'Motive, Preparation & Conduct',
    termKn: 'ಉದ್ದೇಶ, ಸಿದ್ಧತೆ ಮತ್ತು ನಡವಳಿಕೆ',
    meaningKn: 'ಅಪರಾಧಕ್ಕೆ ಕಾರಣವಾದ ಉದ್ದೇಶ (Motive), ಮುಂಚಿನ ಸಿದ್ಧತೆ ಹಾಗೂ ಘಟನೆಯ ಮುನ್ನ/ನಂತರ ಆರೋಪಿ ಅಥವಾ ಸಂತ್ರಸ್ತರು ತೋರಿದ ನಡವಳಿಕೆ (ಉದಾ: ಪರಾರಿಯಾಗುವುದು) ಪ್ರಸ್ತುತ ಸಾಕ್ಷ್ಯವಾಗುತ್ತದೆ.',
    meaningEn: 'Any fact showing motive, preparation, or previous/subsequent conduct influencing or influenced by a fact in issue is relevant evidence.',
    lawRef: 'BSA, 2023 — Sec. 6'
  },
  {
    id: 'evid-tip',
    category: 'EVIDENCE_ADR',
    termEn: 'Test Identification Parade (TIP)',
    termKn: 'ಗುರುತು ಪತ್ತೆ ಪರೇಡ್ (TIP)',
    meaningKn: 'ಅಪರಿಚಿತ ಆರೋಪಿಯನ್ನು ಸಾಕ್ಷಿಯು ನಿಜವಾಗಿಯೂ ಗುರುತಿಸಬಲ್ಲನೇ ಎಂದು ಪರೀಕ್ಷಿಸಲು ತನಿಖೆಯ ಹಂತದಲ್ಲಿ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ಮೇಲ್ವಿಚಾರಣೆಯಲ್ಲಿ ನಡೆಸುವ ಗುರುತಿಸುವಿಕೆ ಪ್ರಕ್ರಿಯೆ (ಪೂರಕ ಸಾಕ್ಷ್ಯ).',
    meaningEn: 'Investigative procedure supervised by a Magistrate to test a witness’s ability to identify an unknown accused; serves as corroborative, not substantive, evidence.',
    lawRef: 'BSA, 2023 — Sec. 7; BNSS, 2023 — Sec. 54'
  },
  {
    id: 'evid-conspirator-stmt',
    category: 'EVIDENCE_ADR',
    termEn: 'Statement of Co-Conspirator',
    termKn: 'ಸಹ-ಸಂಚುಕೋರನ ಹೇಳಿಕೆ ಅಥವಾ ಕೃತ್ಯ',
    meaningKn: 'ಇಬ್ಬರು ಅಥವಾ ಹೆಚ್ಚು ಜನರು ಕ್ರಿಮಿನಲ್ ಒಳಸಂಚು ನಡೆಸಿದ್ದಾರೆಂಬ ಪ್ರಾಥಮಿಕ ಆಧಾರವಿದ್ದಾಗ, ಸಮಾನ ಉದ್ದೇಶಕ್ಕಾಗಿ ಒಬ್ಬ ಸಂಚುಕೋರ ಮಾಡಿದ ಕೃತ್ಯ/ಮಾತು ಉಳಿದವರ ವಿರುದ್ಧವೂ ಪ್ರಸ್ತುತವಾಗುತ್ತದೆ.',
    meaningEn: 'Where reasonable ground exists to believe persons conspired together, anything said, done, or written by one in reference to their common intention is relevant against all.',
    lawRef: 'BSA, 2023 — Sec. 8'
  },
  {
    id: 'evid-plea-of-alibi',
    category: 'EVIDENCE_ADR',
    termEn: 'Plea of Alibi',
    termKn: 'ಅನ್ಯಸ್ಥಳದಲ್ಲಿದ್ದ ವಾದ (Alibi)',
    meaningKn: 'ಅಪರಾಧ ನಡೆದ ನಿಖರ ಸಮಯದಲ್ಲಿ ಆರೋಪಿಯು ಘಟನಾ ಸ್ಥಳದಿಂದ ಬಹಳ ದೂರದ ಬೇರೆ ಸ್ಥಳದಲ್ಲಿದ್ದನು ಮತ್ತು ಅಪರಾಧ ಮಾಡಲು ಅಸಾಧ್ಯವಾಗಿತ್ತು ಎಂಬ ರಕ್ಷಣಾ ವಾದ.',
    meaningEn: 'A defence asserting that the accused was elsewhere at the exact time of the offence, rendering their presence at the scene highly improbable or impossible.',
    lawRef: 'BSA, 2023 — Sec. 9'
  },
  {
    id: 'evid-admission',
    category: 'EVIDENCE_ADR',
    termEn: 'Admission (Evidentiary)',
    termKn: 'ಒಪ್ಪಿಗೆ ಹೇಳಿಕೆ (Admission)',
    meaningKn: 'ಪಕ್ಷಗಾರರು ಮೌಖಿಕ, ಲಿಖಿತ ಅಥವಾ ಎಲೆಕ್ಟ್ರಾನಿಕ್ ರೂಪದಲ್ಲಿ ನೀಡಿದ ಹೇಳಿಕೆಯು ವಿವಾದಿತ ಸಂಗತಿಯ ಬಗ್ಗೆ ತರ್ಕಬದ್ಧ ಸೂಚನೆ ನೀಡಿದರೆ ಅದು Admission ಎನಿಸುತ್ತದೆ; ಇದು ಸಿವಿಲ್ ಮತ್ತು ಕ್ರಿಮಿನಲ್ ಎರಡಕ್ಕೂ ಅನ್ವಯ.',
    meaningEn: 'An oral, documentary, or electronic statement suggesting any inference as to a fact in issue or relevant fact made by a party or authorised person.',
    lawRef: 'BSA, 2023 — Secs. 15–25'
  },
  {
    id: 'evid-without-prejudice',
    category: 'EVIDENCE_ADR',
    termEn: 'Without Prejudice Communication',
    termKn: 'ಹಕ್ಕಿಗೆ ಧಕ್ಕೆಯಾಗದಂತೆ ರಾಜಿ ಮಾತುಕತೆ',
    meaningKn: 'ಸಿವಿಲ್ ವಿವಾದದಲ್ಲಿ ರಾಜಿ ಸಂಧಾನಕ್ಕಾಗಿ “Without Prejudice” ಎಂಬ ಷರತ್ತಿನೊಂದಿಗೆ ವಿನಿಮಯ ಮಾಡಿಕೊಂಡ ಪತ್ರ ಅಥವಾ ಒಪ್ಪಿಗೆಯನ್ನು ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಆ ಪಕ್ಷದ ವಿರುದ್ಧ ಸಾಕ್ಷ್ಯವಾಗಿ ಬಳಸುವಂತಿಲ್ಲ.',
    meaningEn: 'In civil disputes, settlement offers made expressly or impliedly on condition that evidence of them will not be given are protected from admission in court.',
    lawRef: 'BSA, 2023 — Sec. 21'
  },
  {
    id: 'evid-coerced-confession',
    category: 'EVIDENCE_ADR',
    termEn: 'Confession by Inducement, Threat or Coercion',
    termKn: 'ಆಮಿಷ, ಬೆದರಿಕೆ ಅಥವಾ ಒತ್ತಡದ ತಪ್ಪೊಪ್ಪಿಗೆ',
    meaningKn: 'ಅಧಿಕಾರದಲ್ಲಿರುವ ವ್ಯಕ್ತಿಯ ಆಮಿಷ, ಬೆದರಿಕೆ, ಬಲವಂತ (Coercion) ಅಥವಾ ಭರವಸೆಯಿಂದ ಪಡೆದ ತಪ್ಪೊಪ್ಪಿಗೆಯು ಕ್ರಿಮಿನಲ್ ಪ್ರಕರಣದಲ್ಲಿ ಸಂಪೂರ್ಣ ಅಸ್ವೀಕಾರಾರ್ಹ.',
    meaningEn: 'A confession appearing to be caused by inducement, threat, coercion, or promise from a person in authority is strictly irrelevant in criminal proceedings.',
    lawRef: 'BSA, 2023 — Sec. 22'
  },
  {
    id: 'evid-coaccused-confession',
    category: 'EVIDENCE_ADR',
    termEn: 'Confession of Co-Accused',
    termKn: 'ಸಹ-ಆರೋಪಿಯ ತಪ್ಪೊಪ್ಪಿಗೆ',
    meaningKn: 'ಜಂಟಿ ವಿಚಾರಣೆಯಲ್ಲಿ ಒಬ್ಬ ಆರೋಪಿ ತನ್ನನ್ನೂ ಹಾಗೂ ಸಹ-ಆರೋಪಿಯನ್ನೂ ಸಿಲುಕಿಸಿ ಮಾಡಿದ ತಪ್ಪೊಪ್ಪಿಗೆಯನ್ನು ನ್ಯಾಯಾಲಯವು ಕೇವಲ ಪೂರಕ ಅಂಶವಾಗಿ ಪರಿಗಣಿಸಬಹುದು; ಅದೊಂದೇ ಶಿಕ್ಷೆಗೆ ಸಾಕಾಗುವುದಿಲ್ಲ.',
    meaningEn: 'A proved confession implicating both the maker and a co-accused tried jointly may be taken into consideration, but cannot be the sole basis of conviction without independent corroboration.',
    lawRef: 'BSA, 2023 — Sec. 24'
  },
  {
    id: 'evid-account-books',
    category: 'EVIDENCE_ADR',
    termEn: 'Entries in Books of Account',
    termKn: 'ವ್ಯಾಪಾರದ ಲೆಕ್ಕಪತ್ರಗಳ ನಮೂದುಗಳು',
    meaningKn: 'ವ್ಯವಹಾರದ ಸಾಮಾನ್ಯ ಕ್ರಮದಲ್ಲಿ ನಿಯಮಿತವಾಗಿ ನಿರ್ವಹಿಸಿದ ಲೆಕ್ಕಪತ್ರಗಳು (ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಖಾತೆಗಳೂ ಸೇರಿ) ಪ್ರಸ್ತುತ ಸಾಕ್ಷ್ಯವಾಗುತ್ತವೆ, ಆದರೆ ಕೇವಲ ಆ ನಮೂದುಗಳಿಂದಲೇ ಯಾರ ಮೇಲೂ ಹೊಣೆಗಾರಿಕೆ ಸಾಬೀತಾಗುವುದಿಲ್ಲ.',
    meaningEn: 'Regularly kept business account books (including electronic ledgers) are relevant, but such entries alone are insufficient to charge any person with liability.',
    lawRef: 'BSA, 2023 — Sec. 28'
  },
  {
    id: 'evid-judgment-in-rem',
    category: 'EVIDENCE_ADR',
    termEn: 'Judgment in Rem',
    termKn: 'ಸಾರ್ವತ್ರಿಕ ಬದ್ಧ ತೀರ್ಪು (Judgment in Rem)',
    meaningKn: 'ಪ್ರೊಬೇಟ್ (ವಿಲ್), ವೈವಾಹಿಕ, ದಿವಾಳಿತನ ಅಥವಾ ನೌಕಾ ನ್ಯಾಯಾಲಯಗಳು ವ್ಯಕ್ತಿಯ ಕಾನೂನು ಸ್ಥಾನಮಾನದ ಬಗ್ಗೆ ನೀಡುವ ಅಂತಿಮ ತೀರ್ಪು ಕೇವಲ ಪಕ್ಷಗಾರರಿಗಷ್ಟೇ ಅಲ್ಲ, ಇಡೀ ಜಗತ್ತಿಗೆ ಬದ್ಧವಾಗಿರುತ್ತದೆ.',
    meaningEn: 'Final judgment of a probate, matrimonial, admiralty, or insolvency court declaring legal status, binding not only on parties but against the whole world.',
    lawRef: 'BSA, 2023 — Sec. 35'
  },
  {
    id: 'evid-expert-opinion',
    category: 'EVIDENCE_ADR',
    termEn: 'Opinion of Experts & Electronic Examiner',
    termKn: 'ತಜ್ಞರ ಅಭಿಪ್ರಾಯ ಮತ್ತು ಡಿಜಿಟಲ್ ಪರೀಕ್ಷಕರು',
    meaningKn: 'ವಿಜ್ಞಾನ, ವೈದ್ಯಕೀಯ, ಕೈಬರಹ, ಬೆರಳಚ್ಚು ಅಥವಾ ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಸಾಕ್ಷ್ಯಗಳ (IT Act Sec. 79A ಪರೀಕ್ಷಕರು) ಕುರಿತು ವಿಶೇಷ ಪರಿಣತಿ ಹೊಂದಿದ ತಜ್ಞರ ಅಭಿಪ್ರಾಯ ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಪ್ರಸ್ತುತ ಸಾಕ್ಷ್ಯವಾಗುತ್ತದೆ.',
    meaningEn: 'Opinions of specially skilled experts in science, medicine, handwriting, fingerprints, or notified Examiners of Electronic Evidence are relevant to assist the court.',
    lawRef: 'BSA, 2023 — Sec. 39'
  },
  {
    id: 'evid-judicial-notice',
    category: 'EVIDENCE_ADR',
    termEn: 'Judicial Notice',
    termKn: 'ನ್ಯಾಯಾಂಗದ ಸ್ವಯಂ ಅರಿವು (Judicial Notice)',
    meaningKn: 'ದೇಶದ ಕಾಯ್ದೆಗಳು, ಸಂವಿಧಾನ, ರಾಷ್ಟ್ರಧ್ವಜ, ಸಾರ್ವಜನಿಕ ರಜಾದಿನಗಳು ಮತ್ತು ಸರ್ವವಿದಿತ ಭೌಗೋಳಿಕ/ಐತಿಹಾಸಿಕ ಸಂಗತಿಗಳನ್ನು ಪ್ರತ್ಯೇಕ ಸಾಕ್ಷ್ಯ ನೀಡಿ ಸಾಬೀತುಪಡಿಸುವ ಅಗತ್ಯವಿಲ್ಲ.',
    meaningEn: 'Facts so universally known or statutorily recognised (Indian laws, official seals, geographical facts) that the court accepts them without formal proof.',
    lawRef: 'BSA, 2023 — Secs. 51–52'
  },
  {
    id: 'evid-hearsay-rule',
    category: 'EVIDENCE_ADR',
    termEn: 'Rule Against Hearsay (Direct Oral Evidence)',
    termKn: 'ಕೇಳಿಬಂದ ಮಾತಿನ ನಿಷೇಧ (ನೇರ ಮೌಖಿಕ ಸಾಕ್ಷ್ಯ)',
    meaningKn: 'ಮೌಖಿಕ ಸಾಕ್ಷ್ಯವು ಯಾವಾಗಲೂ ನೇರವಾಗಿರಬೇಕು — ಘಟನೆಯನ್ನು ಕಣ್ಣಾರೆ ಕಂಡವರು ಅಥವಾ ಕಿವಿಯಾರೆ ಕೇಳಿದವರೇ ಸಾಕ್ಷಿ ಹೇಳಬೇಕು; ಬೇರೆಯವರಿಂದ ಕೇಳಿದ ಮಾತು (Hearsay) ಸಾಮಾನ್ಯವಾಗಿ ಸ್ವೀಕಾರಾರ್ಹವಲ್ಲ.',
    meaningEn: 'Oral evidence must be direct from the witness who personally saw, heard, or perceived the fact; second-hand hearsay is generally inadmissible subject to narrow exceptions.',
    lawRef: 'BSA, 2023 — Sec. 55'
  },
  {
    id: 'evid-primary-evidence',
    category: 'EVIDENCE_ADR',
    termEn: 'Primary Evidence (Including Digital Originals)',
    termKn: 'ಪ್ರಾಥಮಿಕ ಸಾಕ್ಷ್ಯ (ಮೂಲ ದಾಖಲೆ & ಡಿಜಿಟಲ್ ಮೂಲ)',
    meaningKn: 'ನ್ಯಾಯಾಲಯದ ಪರಿಶೀಲನೆಗೆ ಹಾಜರುಪಡಿಸುವ ಮೂಲ ದಾಖಲೆ; BSA ಅಡಿ ಒಂದೇ ಸಮಯದಲ್ಲಿ ಅಥವಾ ಕ್ರಮಬದ್ಧವಾಗಿ ಸಂಗ್ರಹವಾದ ಎಲೆಕ್ಟ್ರಾನಿಕ್/ಡಿಜಿಟಲ್ ಕಡತಗಳು ಹಾಗೂ ವೀಡಿಯೋ ರೆಕಾರ್ಡಿಂಗ್‌ಗಳೂ ಪ್ರಾಥಮಿಕ ಸಾಕ್ಷ್ಯವಾಗುತ್ತವೆ.',
    meaningEn: 'The original document itself produced for court inspection; BSA expressly recognises simultaneously stored electronic files, video recordings, and properly retained automated server logs as primary evidence.',
    lawRef: 'BSA, 2023 — Sec. 57'
  },
  {
    id: 'evid-secondary-evidence',
    category: 'EVIDENCE_ADR',
    termEn: 'Secondary Evidence',
    termKn: 'ದ್ವಿತೀಯ ಸಾಕ್ಷ್ಯ (ಪ್ರತಿಗಳು)',
    meaningKn: 'ಮೂಲ ದಾಖಲೆ ಕಳೆದುಹೋಗಿದ್ದರೆ, ಎದುರಾಳಿಯ ವಶದಲ್ಲಿದ್ದರೆ ಅಥವಾ ಸಾರ್ವಜನಿಕ ದಾಖಲೆಯಾಗಿದ್ದರೆ ಮಾತ್ರ ದೃಢೀಕೃತ ಪ್ರತಿ, ಜೆರಾಕ್ಸ್/ಯಾಂತ್ರಿಕ ಪ್ರತಿ ಅಥವಾ ದಾಖಲೆ ನೋಡಿದವರ ಮೌಖಿಕ ಸಾಕ್ಷ್ಯ ನೀಡಬಹುದು.',
    meaningEn: 'Certified copies, mechanical copies, or oral/written admissions of document contents—admissible only when statutory conditions accounting for absence of the original are fulfilled.',
    lawRef: 'BSA, 2023 — Secs. 58 & 60'
  },
  {
    id: 'evid-attested-document',
    category: 'EVIDENCE_ADR',
    termEn: 'Proof of Attested Document',
    termKn: 'ಸಾಕ್ಷಿ ಸಹಿ ಕಡ್ಡಾಯ ದಾಖಲೆಯ ಸಾಬೀತು',
    meaningKn: 'ವಿಲ್ (ಉಯಿಲು), ದಾನಪತ್ರ ಅಥವಾ ಅಡಮಾನ ಪತ್ರದಂತಹ ಸಾಕ್ಷಿ ಸಹಿ ಕಡ್ಡಾಯವಿರುವ ದಾಖಲೆಯನ್ನು ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಸಾಬೀತುಪಡಿಸಲು ಕನಿಷ್ಠ ಒಬ್ಬ ಜೀವಂತ ಸಾಕ್ಷಿದಾರರನ್ನು (Attesting Witness) ವಿಚಾರಿಸಲೇಬೇಕು.',
    meaningEn: 'A document legally required to be attested (such as a Will or Gift Deed) cannot be used as evidence unless at least one alive and available attesting witness is called to prove execution.',
    lawRef: 'BSA, 2023 — Sec. 67'
  },
  {
    id: 'evid-public-private-doc',
    category: 'EVIDENCE_ADR',
    termEn: 'Public Document vs. Private Document',
    termKn: 'ಸಾರ್ವಜನಿಕ ದಾಖಲೆ ಮತ್ತು ಖಾಸಗಿ ದಾಖಲೆ',
    meaningKn: 'ಸರ್ಕಾರಿ, ನ್ಯಾಯಾಂಗ ಅಥವಾ ಶಾಸಕಾಂಗ ಅಧಿಕಾರಿಗಳ ಅಧಿಕೃತ ಕಾರ್ಯಗಳ ದಾಖಲೆಗಳು ಮತ್ತು ನೋಂದಾಯಿತ ಖಾಸಗಿ ದಾಖಲೆಗಳ ಸಾರ್ವಜನಿಕ ರಿಜಿಸ್ಟರ್‌ಗಳು ಸಾರ್ವಜನಿಕ ದಾಖಲೆಗಳು; ಉಳಿದೆಲ್ಲವೂ ಖಾಸಗಿ ದಾಖಲೆಗಳು.',
    meaningEn: 'Official acts/records of sovereign, legislative, judicial, and executive bodies (plus public records of private documents) are public documents; all other documents are private.',
    lawRef: 'BSA, 2023 — Sec. 74'
  },
  {
    id: 'evid-certified-copy',
    category: 'EVIDENCE_ADR',
    termEn: 'Certified Copy',
    termKn: 'ದೃಢೀಕೃತ ಪ್ರತಿ (Certified Copy)',
    meaningKn: 'ಸಾರ್ವಜನಿಕ ದಾಖಲೆಯನ್ನು ವಶದಲ್ಲಿಟ್ಟಿರುವ ಅಧಿಕಾರಿಯು ನಿಗದಿತ ಶುಲ್ಕ ಪಡೆದು “ನಿಜವಾದ ಪ್ರತಿ” ಎಂದು ದಿನಾಂಕ, ಹೆಸರು, ಹುದ್ದೆ ಮತ್ತು ಅಧಿಕೃತ ಮುದ್ರೆಯೊಂದಿಗೆ ಸಹಿ ಮಾಡಿ ನೀಡುವ ಪ್ರತಿ.',
    meaningEn: 'An authenticated copy of a public document signed, dated, and sealed by the public officer having its custody, admissible to prove contents of the original.',
    lawRef: 'BSA, 2023 — Secs. 75–76'
  },
  {
    id: 'evid-30yr-document',
    category: 'EVIDENCE_ADR',
    termEn: 'Presumption for 30-Year-Old Document',
    termKn: '30 ವರ್ಷ ಹಳೆಯ ದಾಖಲೆಯ ಊಹೆ',
    meaningKn: 'ಸೂಕ್ತ ವಶದಿಂದ (Proper Custody) ನ್ಯಾಯಾಲಯಕ್ಕೆ ಹಾಜರುಪಡಿಸಿದ 30 ವರ್ಷಕ್ಕಿಂತ ಹಳೆಯ ದಾಖಲೆಯ ಸಹಿ ಮತ್ತು ಬರವಣಿಗೆ ನಿಜವಾದದ್ದು ಎಂದು ನ್ಯಾಯಾಲಯ ಊಹಿಸಬಹುದು.',
    meaningEn: 'Where a document proved to be 30 years old is produced from proper custody, the court may presume that signatures, handwriting, and execution are genuine.',
    lawRef: 'BSA, 2023 — Sec. 92'
  },
  {
    id: 'evid-parol-evidence',
    category: 'EVIDENCE_ADR',
    termEn: 'Exclusion of Oral Evidence by Written Contract',
    termKn: 'ಲಿಖಿತ ಒಪ್ಪಂದದ ವಿರುದ್ಧ ಮೌಖಿಕ ಸಾಕ್ಷ್ಯ ನಿಷೇಧ',
    meaningKn: 'ಒಪ್ಪಂದದ ಷರತ್ತುಗಳನ್ನು ಲಿಖಿತವಾಗಿ ದಾಖಲಿಸಿದ ಬಳಿಕ, ಆ ಷರತ್ತುಗಳಿಗೆ ವಿರುದ್ಧವಾದ ಅಥವಾ ಅವುಗಳನ್ನು ಬದಲಾಯಿಸುವ ಮೌಖಿಕ ಮಾತಿನ ಸಾಕ್ಷ್ಯ ನೀಡುವಂತಿಲ್ಲ (ವಂಚನೆ ಅಥವಾ ತಪ್ಪು ಹೊರತುಪಡಿಸಿ).',
    meaningEn: 'Once contract terms are reduced to writing, oral evidence is barred to contradict, vary, add to, or subtract from the written text, except on grounds like fraud or illegality.',
    lawRef: 'BSA, 2023 — Secs. 94–95'
  },
  {
    id: 'evid-patent-latent-ambiguity',
    category: 'EVIDENCE_ADR',
    termEn: 'Patent vs. Latent Ambiguity',
    termKn: 'ಸ್ಪಷ್ಟ ಅಸ್ಪಷ್ಟತೆ ಮತ್ತು ಗುಪ್ತ ಅಸ್ಪಷ್ಟತೆ',
    meaningKn: 'ದಾಖಲೆ ಓದಿದ ತಕ್ಷಣವೇ ಕಾಣುವ ದೋಷಪೂರಿತ ಅಸ್ಪಷ್ಟತೆ (Patent — ಉದಾ: “₹10,000 ಅಥವಾ ₹15,000”) ಸರಿಪಡಿಸಲು ಸಾಕ್ಷ್ಯ ನೀಡುವಂತಿಲ್ಲ; ವಾಸ್ತವಕ್ಕೆ ಅನ್ವಯಿಸಿದಾಗ ಕಾಣುವ ಗುಪ್ತ ಗೊಂದಲ (Latent) ಬಗೆಹರಿಸಲು ಸಾಕ್ಷ್ಯ ನೀಡಬಹುದು.',
    meaningEn: 'Extrinsic evidence cannot cure an obvious defect on the face of a document (patent ambiguity), but is admissible to clarify hidden uncertainty when applied to real facts (latent ambiguity).',
    lawRef: 'BSA, 2023 — Secs. 96–100'
  },
  {
    id: 'evid-burden-of-proof',
    category: 'EVIDENCE_ADR',
    termEn: 'Burden of Proof vs. Onus of Proof',
    termKn: 'ಸಾಬೀತುಪಡಿಸುವ ಹೊಣೆ (Burden & Onus)',
    meaningKn: 'ಯಾವ ಪಕ್ಷವು ನ್ಯಾಯಾಲಯದ ತೀರ್ಪನ್ನು ತನ್ನ ಪರವಾಗಿ ಕೋರುತ್ತದೆಯೋ ಆ ಪಕ್ಷದ ಮೇಲೆಯೇ ಪ್ರಕರಣ ಸಾಬೀತುಪಡಿಸುವ ಮೂಲ ಹೊಣೆ (Burden) ಸ್ಥಿರವಾಗಿರುತ್ತದೆ; ವಿಚಾರಣೆಯ ನಡುವೆ ಸಾಕ್ಷ್ಯ ನೀಡುವ ಸರದಿ (Onus) ಬದಲಾಗುತ್ತಿರುತ್ತದೆ.',
    meaningEn: 'Legal burden of proof rests permanently on the party asserting the claim or prosecution, while evidentiary onus shifts continuously between sides as evidence is led.',
    lawRef: 'BSA, 2023 — Secs. 104–105'
  },
  {
    id: 'evid-special-knowledge',
    category: 'EVIDENCE_ADR',
    termEn: 'Fact Especially Within Knowledge',
    termKn: 'ವಿಶೇಷ ಅರಿವಿನಲ್ಲಿರುವ ಸಂಗತಿಯ ಸಾಬೀತು ಹೊಣೆ',
    meaningKn: 'ಯಾವುದೇ ಸಂಗತಿಯು ನಿರ್ದಿಷ್ಟ ವ್ಯಕ್ತಿಯ ವಿಶೇಷ ಜ್ಞಾನದೊಳಗೆ ಮಾತ್ರ ಇದ್ದರೆ (ಉದಾ: ರೈಲಿನಲ್ಲಿ ಟಿಕೆಟ್ ಹೊಂದಿರುವುದು), ಆ ಸಂಗತಿಯನ್ನು ಸಾಬೀತುಪಡಿಸುವ ಹೊಣೆ ಅದೇ ವ್ಯಕ್ತಿಯ ಮೇಲಿರುತ್ತದೆ.',
    meaningEn: 'When any fact is especially within the knowledge of a particular person, the burden of proving that fact lies upon that person.',
    lawRef: 'BSA, 2023 — Sec. 109'
  },
  {
    id: 'evid-presumption-death',
    category: 'EVIDENCE_ADR',
    termEn: 'Presumption of Civil Death (7 Years)',
    termKn: '7 ವರ್ಷ ಕಾಣೆಯಾದವರ ಮರಣದ ಊಹೆ',
    meaningKn: 'ಒಬ್ಬ ವ್ಯಕ್ತಿಯ ಬಗ್ಗೆ ಆತನ ನಿಕಟ ಸಂಬಂಧಿಗಳಿಗೆ ಸತತ 7 ವರ್ಷಗಳಿಂದ ಯಾವುದೇ ಸುಳಿವು ಸಿಗದಿದ್ದರೆ ಆ ವ್ಯಕ್ತಿ ಮರಣ ಹೊಂದಿದ್ದಾರೆಂದು ಕಾನೂನು ಊಹಿಸುತ್ತದೆ (ಬದುಕಿದ್ದಾರೆಂದು ಹೇಳುವವರೇ ಅದನ್ನು ಸಾಬೀತುಪಡಿಸಬೇಕು).',
    meaningEn: 'If a person has not been heard of for seven continuous years by those who would naturally have heard of them if alive, the burden of proving they are alive shifts to the person affirming it.',
    lawRef: 'BSA, 2023 — Secs. 110–111'
  },
  {
    id: 'evid-legitimacy-116',
    category: 'EVIDENCE_ADR',
    termEn: 'Presumption of Legitimacy of Child',
    termKn: 'ಮಗುವಿನ ನ್ಯಾಯಬದ್ಧ ಜನನದ ನಿರ್ಣಾಯಕ ಊಹೆ',
    meaningKn: 'ಸಿಂಧುವಾದ ವಿವಾಹದ ಅವಧಿಯಲ್ಲಿ ಅಥವಾ ವಿವಾಹ ವಿಚ್ಛೇದನದ 280 ದಿನಗಳೊಳಗೆ ಜನಿಸಿದ ಮಗು ಆ ದಂಪತಿಗಳ ನ್ಯಾಯಬದ್ಧ ಮಗು ಎಂಬುದು ನಿರ್ಣಾಯಕ ಸಾಕ್ಷ್ಯ (ಪತಿ-ಪತ್ನಿ ಭೇಟಿಯೇ ಸಾಧ್ಯವಿರಲಿಲ್ಲವೆಂದು ಸಾಬೀತಾದರೆ ಮಾತ್ರ ಅಪವಾದ).',
    meaningEn: 'Birth during continuance of a valid marriage or within 280 days after its dissolution (mother remaining unmarried) is conclusive proof of legitimacy unless non-access is proved.',
    lawRef: 'BSA, 2023 — Sec. 116'
  },
  {
    id: 'evid-estoppel',
    category: 'EVIDENCE_ADR',
    termEn: 'Doctrine of Estoppel',
    termKn: 'ಪ್ರತಿಬಂಧ ಸಿದ್ಧಾಂತ (Estoppel)',
    meaningKn: 'ಒಬ್ಬ ವ್ಯಕ್ತಿ ತನ್ನ ಮಾತು ಅಥವಾ ಕೃತ್ಯದಿಂದ ಇನ್ನೊಬ್ಬರಿಗೆ ಒಂದು ಸಂಗತಿ ಸತ್ಯವೆಂದು ನಂಬಿಸಿ ಅದರಂತೆ ನಡೆದುಕೊಳ್ಳುವಂತೆ ಮಾಡಿದ ಬಳಿಕ, ನಂತರ ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಆ ಮಾತನ್ನು ತಿರುಗಿಸಿ ನಿರಾಕರಿಸುವಂತಿಲ್ಲ.',
    meaningEn: 'Prevents a person from denying the truth of a representation they intentionally caused another to believe and act upon to their detriment.',
    lawRef: 'BSA, 2023 — Secs. 121–122'
  },
  {
    id: 'evid-attorney-privilege',
    category: 'EVIDENCE_ADR',
    termEn: 'Advocate–Client Privilege',
    termKn: 'ವಕೀಲ–ಕಕ್ಷಿದಾರ ಗೌಪ್ಯ ಸಂವಹನ ರಕ್ಷಣೆ',
    meaningKn: 'ಕಕ್ಷಿದಾರರು ತಮ್ಮ ವಕೀಲರೊಂದಿಗೆ ಹಂಚಿಕೊಂಡ ಗೌಪ್ಯ ಮಾಹಿತಿ ಅಥವಾ ದಾಖಲೆಗಳನ್ನು ಕಕ್ಷಿದಾರರ ಸ್ಪಷ್ಟ ಒಪ್ಪಿಗೆಯಿಲ್ಲದೆ ವಕೀಲರು ಬಹಿರಂಗಪಡಿಸುವಂತಿಲ್ಲ (ಭವಿಷ್ಯದ ಅಪರಾಧಕ್ಕೆ ನೆರವು ಹೊರತುಪಡಿಸಿ).',
    meaningEn: 'Protects confidential communications and legal advice between an advocate and client from compelled disclosure without the client’s express consent, except in furtherance of illegal purpose.',
    lawRef: 'BSA, 2023 — Sec. 132'
  },
  {
    id: 'evid-accomplice',
    category: 'EVIDENCE_ADR',
    termEn: 'Accomplice Witness (Approver)',
    termKn: 'ಸಹ-ಅಪರಾಧಿ ಸಾಕ್ಷಿ (ಅಪ್ರೂವರ್)',
    meaningKn: 'ಅಪರಾಧದಲ್ಲಿ ಭಾಗಿಯಾಗಿದ್ದ ವ್ಯಕ್ತಿ ಸಾಕ್ಷಿಯಾದರೆ ಆತನು ಸಮರ್ಥ ಸಾಕ್ಷಿಯಾಗುತ್ತಾನೆ; ಆದರೆ ವಿವೇಕದ ನಿಯಮದಂತೆ ಆತನ ಹೇಳಿಕೆಗೆ ಇತರ ಸ್ವತಂತ್ರ ಪೂರಕ ಸಾಕ್ಷ್ಯ (Corroboration) ಅಪೇಕ್ಷಿಸಲಾಗುತ್ತದೆ.',
    meaningEn: 'A partner in crime is a competent witness against co-accused, though courts prudently require independent material corroboration before convicting on accomplice testimony.',
    lawRef: 'BSA, 2023 — Sec. 138 & Sec. 119 Illus. (b)'
  },
  {
    id: 'evid-examinations',
    category: 'EVIDENCE_ADR',
    termEn: 'Chief, Cross & Re-Examination',
    termKn: 'ಮುಖ್ಯ ವಿಚಾರಣೆ, ಪಾಟೀಸವಾಲು ಮತ್ತು ಮರು-ವಿಚಾರಣೆ',
    meaningKn: 'ಸಾಕ್ಷಿಯನ್ನು ಕರೆಸಿದ ಪಕ್ಷದ ಪ್ರಶ್ನೋತ್ತರ "ಮುಖ್ಯ ವಿಚಾರಣೆ", ಎದುರಾಳಿ ವಕೀಲರು ಸತ್ಯಾಸತ್ಯತೆ ಪರೀಕ್ಷಿಸುವುದು "ಪಾಟೀಸವಾಲು (Cross-Examination)", ಮತ್ತು ಹೊಸದಾಗಿ ಬಂದ ಗೊಂದಲ ಸ್ಪಷ್ಟಪಡಿಸುವುದು "ಮರು-ವಿಚಾರಣೆ".',
    meaningEn: 'The three sequential stages of witness testimony: Examination-in-Chief by the calling party, Cross-Examination by the adverse party, and Re-Examination to clarify matters raised in cross.',
    lawRef: 'BSA, 2023 — Secs. 142–143'
  },
  {
    id: 'evid-leading-questions',
    category: 'EVIDENCE_ADR',
    termEn: 'Leading Questions',
    termKn: 'ಉತ್ತರ ಸೂಚಿಸುವ ಪ್ರಶ್ನೆಗಳು (Leading Questions)',
    meaningKn: 'ಪ್ರಶ್ನೆಯಲ್ಲೇ ಅಪೇಕ್ಷಿತ ಉತ್ತರವನ್ನು ಸೂಚಿಸುವ ಪ್ರಶ್ನೆಗಳು (ಉದಾ: “ನೀವು ಅಂದು 9 ಗಂಟೆಗೆ ಅಲ್ಲಿದ್ದಿರಿ ತಾನೇ?”). ಇವುಗಳಿಗೆ ಪಾಟೀಸವಾಲಿನಲ್ಲಿ ಮಾತ್ರ ಮುಕ್ತ ಅವಕಾಶವಿದೆ; ಮುಖ್ಯ ವಿಚಾರಣೆಯಲ್ಲಿ ನಿಷಿದ್ಧ.',
    meaningEn: 'Questions suggesting the expected answer; permitted freely in cross-examination but barred in examination-in-chief or re-examination if objected to, except on undisputed introductory matters.',
    lawRef: 'BSA, 2023 — Sec. 146'
  },
  {
    id: 'evid-hostile-witness',
    category: 'EVIDENCE_ADR',
    termEn: 'Hostile Witness',
    termKn: 'ಪ್ರತಿಕೂಲ ಸಾಕ್ಷಿ (Hostile Witness)',
    meaningKn: 'ತನ್ನನ್ನು ಕರೆಸಿದ ಪಕ್ಷದ ವಿರುದ್ಧವೇ ತಿರುಗಿಬಿದ್ದು ಹಿಂದಿನ ಹೇಳಿಕೆಗೆ ವಿರುದ್ಧವಾಗಿ ಸಾಕ್ಷ್ಯ ನೀಡುವ ಸಾಕ್ಷಿ; ನ್ಯಾಯಾಲಯದ ಅನುಮತಿಯೊಂದಿಗೆ ಅದೇ ಪಕ್ಷ ಆತನನ್ನು ಪಾಟೀಸವಾಲು ಮಾಡಬಹುದು.',
    meaningEn: 'A witness who turns adverse to the party calling them; with court permission, the calling party may cross-examine their own witness, and reliable parts of their testimony remain usable.',
    lawRef: 'BSA, 2023 — Sec. 157'
  },
  {
    id: 'evid-corroboration',
    category: 'EVIDENCE_ADR',
    termEn: 'Corroborative Evidence',
    termKn: 'ಪೂರಕ ಸಾಕ್ಷ್ಯ (Corroboration)',
    meaningKn: 'ಪ್ರಮುಖ ಸಾಕ್ಷಿಯ ಮಾತನ್ನು ದೃಢಪಡಿಸುವ ಸ್ವತಂತ್ರ ದಾಖಲೆ, ವೈದ್ಯಕೀಯ ವರದಿ ಅಥವಾ ಘಟನೆ ನಡೆದ ತಕ್ಷಣ ಸಾಕ್ಷಿ ನೀಡಿದ ಹಿಂದಿನ ಹೇಳಿಕೆ.',
    meaningEn: 'Independent supporting testimony, record, or contemporaneous former statement that confirms and strengthens the credibility of primary evidence.',
    lawRef: 'BSA, 2023 — Sec. 160'
  },
  {
    id: 'evid-refreshing-memory',
    category: 'EVIDENCE_ADR',
    termEn: 'Refreshing Memory',
    termKn: 'ಜ್ಞಾಪಕ ಶಕ್ತಿ ನವೀಕರಿಸಿಕೊಳ್ಳುವುದು',
    meaningKn: 'ಸಾಕ್ಷಿ ಹೇಳುವಾಗ ಘಟನೆ ನಡೆದ ಸಮಯದಲ್ಲಿ ತಾನೇ ಬರೆದಿದ್ದ ಡೈರಿ, ಟಿಪ್ಪಣಿ ಅಥವಾ ಪೊಲೀಸ್ ಕೇಸ್ ಡೈರಿಯನ್ನು ನೋಡಿ ನಿಖರ ವಿವರಗಳನ್ನು ನೆನಪಿಸಿಕೊಳ್ಳಲು ಸಾಕ್ಷಿಗೆ ಇರುವ ಅವಕಾಶ.',
    meaningEn: 'Permits a witness under examination to refer to contemporaneous notes or writings made at or near the time of the transaction to refresh recollection.',
    lawRef: 'BSA, 2023 — Sec. 162'
  },
  {
    id: 'evid-arbitration-agreement',
    category: 'EVIDENCE_ADR',
    termEn: 'Arbitration Agreement',
    termKn: 'ಮಧ್ಯಸ್ಥಿಕೆ (ಆರ್ಬಿಟ್ರೇಷನ್) ಒಪ್ಪಂದ',
    meaningKn: 'ವಾಣಿಜ್ಯ ಅಥವಾ ಒಪ್ಪಂದದ ವಿವಾದಗಳನ್ನು ಸಿವಿಲ್ ನ್ಯಾಯಾಲಯದ ಬದಲು ತಟಸ್ಥ ಆರ್ಬಿಟ್ರೇಟರ್ ಮುಂದೆ ಇತ್ಯರ್ಥಪಡಿಸಿಕೊಳ್ಳಲು ಪಕ್ಷಗಾರರು ಮಾಡಿಕೊಳ್ಳುವ ಲಿಖಿತ ಒಪ್ಪಂದ ಅಥವಾ ಒಪ್ಪಂದದ ಷರತ್ತು.',
    meaningEn: 'A written agreement or contract clause by which parties submit existing or future commercial/civil disputes to binding resolution by an arbitral tribunal instead of ordinary courts.',
    lawRef: 'Arbitration & Conciliation Act, 1996 — Sec. 7'
  },
  {
    id: 'evid-arbitral-award',
    category: 'EVIDENCE_ADR',
    termEn: 'Arbitral Award',
    termKn: 'ಆರ್ಬಿಟ್ರೇಷನ್ ತೀರ್ಪು (Arbitral Award)',
    meaningKn: 'ಆರ್ಬಿಟ್ರೇಟರ್ ಅಥವಾ ಆರ್ಬಿಟ್ರಲ್ ಟ್ರಿಬ್ಯುನಲ್ ನೀಡುವ ಅಂತಿಮ ಅಥವಾ ಮಧ್ಯಂತರ ಲಿಖಿತ ತೀರ್ಪು. ಇದು ಸಿವಿಲ್ ನ್ಯಾಯಾಲಯದ ಡಿಕ್ರಿಯಂತೆಯೇ ಜಾರಿಗೊಳಿಸಲ್ಪಡುತ್ತದೆ.',
    meaningEn: 'The final or interim binding decision rendered by an arbitral tribunal, enforceable in the same manner as a civil court decree under the CPC.',
    lawRef: 'Arbitration & Conciliation Act, 1996 — Secs. 31 & 36'
  },
  {
    id: 'evid-sec9-interim',
    category: 'EVIDENCE_ADR',
    termEn: 'Interim Measures in Arbitration (Sec. 9 & 17)',
    termKn: 'ಆರ್ಬಿಟ್ರೇಷನ್ ಮಧ್ಯಂತರ ರಕ್ಷಣಾ ಆದೇಶ',
    meaningKn: 'ಆರ್ಬಿಟ್ರೇಷನ್ ಆರಂಭವಾಗುವ ಮುನ್ನ ಅಥವಾ ನಡೆಯುವಾಗ ವಿವಾದಿತ ಆಸ್ತಿ/ಹಣ ನಾಶವಾಗದಂತೆ ರಕ್ಷಿಸಲು ನ್ಯಾಯಾಲಯ (Sec. 9) ಅಥವಾ ಟ್ರಿಬ್ಯುನಲ್ (Sec. 17) ನೀಡುವ ಮಧ್ಯಂತರ ತಡೆಯಾಜ್ಞೆ.',
    meaningEn: 'Protective interim orders granted by courts (Sec. 9) or the arbitral tribunal (Sec. 17) to preserve disputed assets, funds, or evidence pending arbitration.',
    lawRef: 'Arbitration & Conciliation Act, 1996 — Secs. 9 & 17'
  },
  {
    id: 'evid-kompetenz-kompetenz',
    category: 'EVIDENCE_ADR',
    termEn: 'Kompetenz-Kompetenz Principle',
    termKn: 'ಸ್ವಂತ ಅಧಿಕಾರ ವ್ಯಾಪ್ತಿ ನಿರ್ಧರಿಸುವ ತತ್ವ',
    meaningKn: 'ತನ್ನದೇ ಅಧಿಕಾರ ವ್ಯಾಪ್ತಿ ಮತ್ತು ಆರ್ಬಿಟ್ರೇಷನ್ ಒಪ್ಪಂದದ ಸಿಂಧುತ್ವದ ಮೇಲಿನ ಆಕ್ಷೇಪಗಳನ್ನು ಆರ್ಬಿಟ್ರಲ್ ಟ್ರಿಬ್ಯುನಲ್ ಸ್ವತಃ ತೀರ್ಮಾನಿಸುವ ಅಧಿಕಾರ ಹೊಂದಿರುತ್ತದೆ.',
    meaningEn: 'Doctrine empowering an arbitral tribunal to rule on its own jurisdiction, including objections regarding the existence or validity of the arbitration agreement.',
    lawRef: 'Arbitration & Conciliation Act, 1996 — Sec. 16'
  },
  {
    id: 'evid-sec34-set-aside',
    category: 'EVIDENCE_ADR',
    termEn: 'Setting Aside Arbitral Award (Sec. 34)',
    termKn: 'ಆರ್ಬಿಟ್ರೇಷನ್ ತೀರ್ಪು ರದ್ದತಿ ಅರ್ಜಿ',
    meaningKn: 'ನೈಸರ್ಗಿಕ ನ್ಯಾಯದ ಉಲ್ಲಂಘನೆ, ಸಾರ್ವಜನಿಕ ನೀತಿಗೆ ವಿರುದ್ಧ ಅಥವಾ ಸ್ಪಷ್ಟ ಕಾನೂನುಬಾಹಿರತೆ (Patent Illegality) ಇದ್ದರೆ ಮಾತ್ರ 3 ತಿಂಗಳೊಳಗೆ (+30 ದಿನ) ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಆರ್ಬಿಟ್ರೇಷನ್ ತೀರ್ಪನ್ನು ಪ್ರಶ್ನಿಸಬಹುದು.',
    meaningEn: 'Narrow statutory remedy to challenge an arbitral award within 3 months (extendable by max 30 days) on limited grounds like incapacity, violation of natural justice, or patent illegality.',
    lawRef: 'Arbitration & Conciliation Act, 1996 — Sec. 34'
  },
  {
    id: 'evid-fast-track-arb',
    category: 'EVIDENCE_ADR',
    termEn: 'Fast-Track Arbitration',
    termKn: 'ತ್ವರಿತ ಆರ್ಬಿಟ್ರೇಷನ್ ಪ್ರಕ್ರಿಯೆ',
    meaningKn: 'ಪಕ್ಷಗಾರರು ಲಿಖಿತವಾಗಿ ಒಪ್ಪಿದರೆ, ಮೌಖಿಕ ವಿಚಾರಣೆ ಕಡಿಮೆ ಮಾಡಿ ಕೇವಲ ಲಿಖಿತ ದಾಖಲೆಗಳ ಆಧಾರದ ಮೇಲೆ 6 ತಿಂಗಳೊಳಗೆ ತೀರ್ಪು ಪಡೆಯುವ ವೇಗದ ಆರ್ಬಿಟ್ರೇಷನ್ ವಿಧಾನ.',
    meaningEn: 'Streamlined document-based arbitration opted by written party agreement, mandating completion of the arbitral award within six months.',
    lawRef: 'Arbitration & Conciliation Act, 1996 — Sec. 29B'
  },
  {
    id: 'evid-emergency-arbitrator',
    category: 'EVIDENCE_ADR',
    termEn: 'Emergency Arbitrator',
    termKn: 'ತುರ್ತು ಆರ್ಬಿಟ್ರೇಟರ್',
    meaningKn: 'ಪೂರ್ಣ ಆರ್ಬಿಟ್ರಲ್ ಟ್ರಿಬ್ಯುನಲ್ ರಚನೆಯಾಗುವ ಮೊದಲೇ ತೀವ್ರ ತುರ್ತು ಮಧ್ಯಂತರ ಪರಿಹಾರ ನೀಡಲು ಸಂಸ್ಥಾತ್ಮಕ ನಿಯಮಗಳಡಿ ನೇಮಕವಾಗುವ ಆರ್ಬಿಟ್ರೇಟರ್; ಭಾರತದೊಳಗಿನ ಇಂತಹ ಆದೇಶಗಳು Sec. 17 ಅಡಿ ಜಾರಿಗೊಳಿಸಲ್ಪಡುತ್ತವೆ.',
    meaningEn: 'Arbitrator appointed urgently before constitution of the full tribunal under institutional rules; in India-seated arbitrations, emergency awards are enforceable under Sec. 17(2).',
    lawRef: 'Arbitration Act — Sec. 17(2); Amazon v. Future Retail (2021)'
  },
  {
    id: 'evid-conciliation',
    category: 'EVIDENCE_ADR',
    termEn: 'Conciliation',
    termKn: 'ಸಂಧಾನ ಪ್ರಕ್ರಿಯೆ (Conciliation)',
    meaningKn: 'ತಟಸ್ಥ ಸಂಧಾನಕಾರರು (Conciliator) ಎರಡೂ ಪಕ್ಷಗಳ ನಡುವೆ ಸಕ್ರಿಯವಾಗಿ ಪರಿಹಾರ ಸೂತ್ರಗಳನ್ನು ಸೂಚಿಸಿ ಒಪ್ಪಂದಕ್ಕೆ ತರುವ ಪ್ರಕ್ರಿಯೆ; ಸಹಿ ಮಾಡಿದ ಸಂಧಾನ ಒಪ್ಪಂದವು ಆರ್ಬಿಟ್ರೇಷನ್ ತೀರ್ಪಿಗೆ ಸಮಾನ.',
    meaningEn: 'Voluntary ADR process where a neutral conciliator actively proposes settlement terms; a signed settlement agreement has the same binding status as an arbitral award.',
    lawRef: 'Arbitration & Conciliation Act, 1996 — Secs. 61–74'
  },
  {
    id: 'evid-prelitigation-mediation',
    category: 'EVIDENCE_ADR',
    termEn: 'Pre-Litigation Mediation',
    termKn: 'ದಾವೆ ಪೂರ್ವ ಮಧ್ಯಸ್ಥಿಕೆ',
    meaningKn: 'ನ್ಯಾಯಾಲಯದಲ್ಲಿ ದಾವೆ ಹೂಡುವ ಮೊದಲೇ ಸಿವಿಲ್ ಅಥವಾ ವಾಣಿಜ್ಯ ವಿವಾದವನ್ನು ಮಧ್ಯಸ್ಥಿಕೆಯ ಮೂಲಕ ಇತ್ಯರ್ಥಪಡಿಸಿಕೊಳ್ಳಲು ಪ್ರಯತ್ನಿಸುವುದು (ವಾಣಿಜ್ಯ ದಾವೆಗಳಲ್ಲಿ Sec. 12A ಅಡಿ ಇದು ಕಡ್ಡಾಯ).',
    meaningEn: 'Mediation undertaken before filing a civil or commercial suit; statutorily mandatory for commercial suits not contemplating urgent interim relief.',
    lawRef: 'Mediation Act, 2023 — Sec. 5; Commercial Courts Act — Sec. 12A'
  },
  {
    id: 'evid-mediated-settlement',
    category: 'EVIDENCE_ADR',
    termEn: 'Mediated Settlement Agreement (MSA)',
    termKn: 'ಮಧ್ಯಸ್ಥಿಕೆ ಇತ್ಯರ್ಥ ಒಪ್ಪಂದ',
    meaningKn: 'ಮಧ್ಯಸ್ಥಿಕೆಯಲ್ಲಿ ಪಕ್ಷಗಾರರು ಮತ್ತು ಮಧ್ಯಸ್ಥಗಾರರು ಸಹಿ ಮಾಡಿದ ಲಿಖಿತ ಒಪ್ಪಂದ. Mediation Act, 2023 ಅಡಿ ಇದು ಅಂತಿಮವಾಗಿದ್ದು, ಸಿವಿಲ್ ನ್ಯಾಯಾಲಯದ ಡಿಕ್ರಿಯಂತೆಯೇ ಜಾರಿಗೊಳಿಸಲ್ಪಡುತ್ತದೆ.',
    meaningEn: 'Signed written agreement recording settlement reached through mediation; binding and enforceable like a court judgment or decree under the Mediation Act, 2023.',
    lawRef: 'Mediation Act, 2023 — Secs. 19 & 27'
  },
  {
    id: 'evid-online-mediation',
    category: 'EVIDENCE_ADR',
    termEn: 'Online Mediation (ODR)',
    termKn: 'ಆನ್‌ಲೈನ್ ಮಧ್ಯಸ್ಥಿಕೆ (ODR)',
    meaningKn: 'ವೀಡಿಯೋ ಕಾನ್ಫರೆನ್ಸ್ ಮತ್ತು ಸುರಕ್ಷಿತ ಎಲೆಕ್ಟ್ರಾನಿಕ್ ದಾಖಲೆಗಳ ಮೂಲಕ ದೂರದಲ್ಲಿದ್ದುಕೊಂಡೇ ಗೌಪ್ಯವಾಗಿ ವಿವಾದ ಬಗೆಹರಿಸಿಕೊಳ್ಳುವ ಶಾಸನಬದ್ಧ ಡಿಜಿಟಲ್ ಮಧ್ಯಸ್ಥಿಕೆ ವಿಧಾನ.',
    meaningEn: 'Statutory mediation conducted wholly or partly via secure electronic communication and video conferencing, maintaining confidentiality and digital signatures.',
    lawRef: 'Mediation Act, 2023 — Sec. 30'
  },
  {
    id: 'evid-community-mediation',
    category: 'EVIDENCE_ADR',
    termEn: 'Community Mediation',
    termKn: 'ಸಮುದಾಯ ಮಧ್ಯಸ್ಥಿಕೆ',
    meaningKn: 'ನೆರೆಹೊರೆ ಅಥವಾ ಸ್ಥಳೀಯ ಸಮುದಾಯದಲ್ಲಿ ಶಾಂತಿ ಮತ್ತು ಸೌಹಾರ್ದತೆಗೆ ಧಕ್ಕೆ ತರುವ ಸಣ್ಣಪುಟ್ಟ ವಿವಾದಗಳನ್ನು ಮೂವರು ಸ್ಥಳೀಯ ಮಧ್ಯಸ್ಥಗಾರರ ಸಮಿತಿಯ ಮೂಲಕ ಸೌಹಾರ್ದಯುತವಾಗಿ ಬಗೆಹರಿಸುವ ವ್ಯವಸ್ಥೆ.',
    meaningEn: 'Voluntary settlement of neighbourhood or local disputes likely to affect community harmony by a panel of three community mediators.',
    lawRef: 'Mediation Act, 2023 — Sec. 43'
  },
  {
    id: 'evid-permanent-lok-adalat',
    category: 'EVIDENCE_ADR',
    termEn: 'Permanent Lok Adalat (Public Utility)',
    termKn: 'ಶಾಶ್ವತ ಲೋಕ ಅದಾಲತ್ (ಸಾರ್ವಜನಿಕ ಸೇವಾ ವಿವಾದ)',
    meaningKn: 'ವಿದ್ಯುತ್, ನೀರು, ಸಾರಿಗೆ, ವಿಮೆ, ಆಸ್ಪತ್ರೆ ಮತ್ತು ದೂರಸಂಪರ್ಕದಂತಹ ಸಾರ್ವಜನಿಕ ಸೇವೆಗಳ ವಿವಾದಗಳಲ್ಲಿ (₹1 ಕೋಟಿಯವರೆಗೆ) ರಾಜಿ ವಿಫಲವಾದರೂ ಮೆರಿಟ್ ಆಧಾರದಲ್ಲಿ ಅಂತಿಮ ತೀರ್ಪು ನೀಡುವ ಅಧಿಕಾರ ಹೊಂದಿರುವ ವೇದಿಕೆ.',
    meaningEn: 'Permanent forum for pre-litigation Public Utility Service disputes (transport, power, telecom, insurance, hospitals) empowered to decide on merits if conciliation fails.',
    lawRef: 'Legal Services Authorities Act, 1987 — Secs. 22A–22E'
  }
];