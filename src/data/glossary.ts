import { rankSmartMatches } from '../utils/smartLegalSearch';
import type { VerifiedLegalMeta } from './types';
import type { ExtendedGlossaryCategory } from './glossaryPacks/types';
import { CONSTITUTIONAL_GLOSSARY_PACK } from './glossaryPacks/constitutionalPack';
import { LATIN_MAXIMS_GLOSSARY_PACK } from './glossaryPacks/latinMaximsPack';
import { CRIMINAL_GLOSSARY_PACK } from './glossaryPacks/criminalPack';
import { EVIDENCE_ADR_GLOSSARY_PACK } from './glossaryPacks/evidenceAdrPack';
import { CIVIL_COURT_GLOSSARY_PACK } from './glossaryPacks/civilCourtPack';
import { CONTRACT_TORTS_GLOSSARY_PACK } from './glossaryPacks/contractTortsPack';
import { PROPERTY_KA_GLOSSARY_PACK } from './glossaryPacks/propertyKaPack';
import { FAMILY_SUCCESSION_GLOSSARY_PACK } from './glossaryPacks/familySuccessionPack';
import { CONSUMER_RTI_CYBER_LABOUR_PACK } from './glossaryPacks/consumerRtiCyberLabourPack';

export type GlossaryCategory = ExtendedGlossaryCategory;

export interface GlossaryTerm {
  id: string;
  category: GlossaryCategory;
  termEn: string;
  termKn: string;
  meaningKn: string;
  meaningEn: string;
  lawRef: string;
}

export const GLOSSARY_META: VerifiedLegalMeta = {
  officialSourceName: 'India Code, Karnataka Revenue Dept & NALSA Primary Glossaries',
  officialUrl: 'https://indiacode.gov.in',
  effectiveFrom: '2024-07-01',
  lastVerifiedDate: '2026-12-18'
};

const CORE_GLOSSARY_TERMS: readonly GlossaryTerm[] = [
  {
    id: 'fir',
    category: 'CRIMINAL',
    termEn: 'FIR (First Information Report)',
    termKn: 'ಪ್ರಥಮ ವರ್ತಮಾನ ವರದಿ (FIR)',
    meaningKn: 'ಸಂಜ್ಞೇಯ (ಗಂಭೀರ) ಅಪರಾಧ ನಡೆದಾಗ ಪೊಲೀಸ್ ಠಾಣೆಯಲ್ಲಿ ದಾಖಲಾಗುವ ಮೊದಲ ಅಧಿಕೃತ ಲಿಖಿತ ವರದಿ. ಇದರ ಉಚಿತ ಪ್ರತಿ ಪಡೆಯುವುದು ದೂರುದಾರರ ಹಕ್ಕು.',
    meaningEn: 'The first formal written report recorded by police when information about a cognizable offence is received. The informant is entitled to a free copy.',
    lawRef: 'BNSS, 2023 — Sec. 173'
  },
  {
    id: 'zero-fir',
    category: 'CRIMINAL',
    termEn: 'Zero FIR',
    termKn: 'ಶೂನ್ಯ ಎಫ್‌ಐಆರ್ (Zero FIR)',
    meaningKn: 'ಅಪರಾಧ ಎಲ್ಲಿಯೇ ನಡೆದಿರಲಿ, ಹತ್ತಿರದ ಯಾವುದೇ ಪೊಲೀಸ್ ಠಾಣೆಯಲ್ಲಿ ದೂರು ದಾಖಲಿಸುವ ಹಕ್ಕು. ನಂತರ ಆ ಠಾಣೆಯು ಸಂಬಂಧಿತ ವ್ಯಾಪ್ತಿಯ ಠಾಣೆಗೆ ವರ್ಗಾಯಿಸುತ್ತದೆ.',
    meaningEn: 'An FIR that can be registered at any police station regardless of where the offence occurred, before being transferred to the jurisdictional station.',
    lawRef: 'BNSS, 2023 — Sec. 173(1)'
  },
  {
    id: 'cognizable',
    category: 'CRIMINAL',
    termEn: 'Cognizable Offence',
    termKn: 'ಸಂಜ್ಞೇಯ ಅಪರಾಧ',
    meaningKn: 'ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ಅನುಮತಿಯಿಲ್ಲದೆ ಪೊಲೀಸರು ನೇರವಾಗಿ FIR ದಾಖಲಿಸಿ ತನಿಖೆ ನಡೆಸಬಹುದಾದ ಗಂಭೀರ ಅಪರಾಧ (ಉದಾ: ಕಳ್ಳತನ, ವಂಚನೆ, ಹಲ್ಲೆ).',
    meaningEn: 'A serious offence where police are empowered to register an FIR and begin investigation without prior Magistrate approval.',
    lawRef: 'BNSS, 2023 — Sec. 2(1)(g)'
  },
  {
    id: 'non-cognizable',
    category: 'CRIMINAL',
    termEn: 'Non-Cognizable Report (NCR)',
    termKn: 'ಅಸಂಜ್ಞೇಯ ವರದಿ (NCR)',
    meaningKn: 'ಕಡಿಮೆ ಗಂಭೀರತೆಯ ಅಪರಾಧಗಳಲ್ಲಿ ಪೊಲೀಸರು ನೇರ FIR ದಾಖಲಿಸದೆ NCR ಬರೆದು ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ಅನುಮತಿ ಪಡೆಯುವಂತೆ ಸೂಚಿಸುತ್ತಾರೆ.',
    meaningEn: 'Report recorded for less grave offences where police cannot investigate or arrest without a Magistrate’s prior order.',
    lawRef: 'BNSS, 2023 — Sec. 174'
  },
  {
    id: 'anticipatory-bail',
    category: 'CRIMINAL',
    termEn: 'Anticipatory Bail',
    termKn: 'ನಿರೀಕ್ಷಣಾ ಜಾಮೀನು',
    meaningKn: 'ಜಾಮೀನುರಹಿತ ಪ್ರಕರಣದಲ್ಲಿ ಬಂಧನವಾಗುವ ಭೀತಿ ಇದ್ದಾಗ, ಬಂಧನಕ್ಕೂ ಮುನ್ನವೇ ಸೆಷನ್ಸ್ ಅಥವಾ ಹೈಕೋರ್ಟ್‌ನಿಂದ ಪಡೆಯುವ ಮುಂಗಡ ಜಾಮೀನು.',
    meaningEn: 'Pre-arrest bail sought from a Sessions Court or High Court by a person apprehending arrest in a non-bailable offence.',
    lawRef: 'BNSS, 2023 — Sec. 482'
  },
  {
    id: 'bnss-35-notice',
    category: 'CRIMINAL',
    termEn: 'Notice of Appearance',
    termKn: 'ವಿಚಾರಣೆಗೆ ಹಾಜರಾಗಲು ನೋಟಿಸ್',
    meaningKn: '7 ವರ್ಷದೊಳಗಿನ ಶಿಕ್ಷೆಯ ಪ್ರಕರಣಗಳಲ್ಲಿ ತಕ್ಷಣ ಬಂಧಿಸದೆ ಪೊಲೀಸ್ ಅಧಿಕಾರಿ ಮುಂದೆ ಹಾಜರಾಗಿ ಹೇಳಿಕೆ ನೀಡಲು ಕೊಡುವ ಲಿಖಿತ ನೋಟಿಸ್ (ಹಿಂದಿನ CrPC 41A).',
    meaningEn: 'Written notice directing a person to appear for inquiry instead of immediate arrest in offences punishable up to 7 years.',
    lawRef: 'BNSS, 2023 — Sec. 35(3)'
  },
  {
    id: 'charge-sheet',
    category: 'CRIMINAL',
    termEn: 'Charge Sheet (Police Report)',
    termKn: 'ದೋಷಾರೋಪಣಾ ಪಟ್ಟಿ (ಚಾರ್ಜ್ ಶೀಟ್)',
    meaningKn: 'ತನಿಖೆ ಪೂರ್ಣಗೊಂಡ ನಂತರ ಸಾಕ್ಷ್ಯಾಧಾರಗಳೊಂದಿಗೆ ಪೊಲೀಸರು ನ್ಯಾಯಾಲಯಕ್ಕೆ ಸಲ್ಲಿಸುವ ಅಂತಿಮ ವರದಿ.',
    meaningEn: 'Final report filed by police before the Magistrate upon completing investigation, listing evidence and alleged offences.',
    lawRef: 'BNSS, 2023 — Sec. 193'
  },
  {
    id: 'cause-of-action',
    category: 'CIVIL_COURT',
    termEn: 'Cause of Action',
    termKn: 'ದಾವೆಗೆ ಕಾರಣ (Cause of Action)',
    meaningKn: 'ನ್ಯಾಯಾಲಯದಲ್ಲಿ ದಾವೆ ಅಥವಾ ದೂರು ದಾಖಲಿಸಲು ನಿಮಗೆ ಹಕ್ಕು ಹುಟ್ಟುವ ಮೂಲ ಘಟನೆ ಮತ್ತು ದಿನಾಂಕ.',
    meaningEn: 'The essential bundle of facts and date that gives a person the legal right to seek relief in court or a commission.',
    lawRef: 'CPC, 1908 & Limitation Act, 1963'
  },
  {
    id: 'limitation-period',
    category: 'CIVIL_COURT',
    termEn: 'Limitation Period',
    termKn: 'ಕಾನೂನು ಕಾಲಮಿತಿ (Limitation)',
    meaningKn: 'ಘಟನೆ ನಡೆದ ನಂತರ ನ್ಯಾಯಾಲಯದಲ್ಲಿ ದಾವೆ ಅಥವಾ ಮೇಲ್ಮನವಿ ಸಲ್ಲಿಸಲು ಕಾನೂನು ನಿಗದಿಪಡಿಸಿದ ಗರಿಷ್ಠ ಅವಧಿ.',
    meaningEn: 'The statutory maximum time limit within which a suit, complaint, or appeal must be filed.',
    lawRef: 'Limitation Act, 1963 — Sec. 3'
  },
  {
    id: 'condonation',
    category: 'CIVIL_COURT',
    termEn: 'Condonation of Delay',
    termKn: 'ವಿಳಂಬ ಮನ್ನಾ',
    meaningKn: 'ಮೇಲ್ಮನವಿ ಅಥವಾ ಅರ್ಜಿ ಸಲ್ಲಿಸಲು ತಡವಾದಾಗ ಸೂಕ್ತ ಕಾರಣ (Sufficient Cause) ತೋರಿಸಿ ವಿಳಂಬ ಕ್ಷಮಿಸುವಂತೆ ಕೋರುವ ಅರ್ಜಿ (ಮೂಲ ಸಿವಿಲ್ ದಾವೆಗಳಿಗೆ ಅನ್ವಯಿಸುವುದಿಲ್ಲ).',
    meaningEn: 'Discretionary power of a court to excuse delay in appeals/applications for sufficient cause (does not apply to original civil suits).',
    lawRef: 'Limitation Act, 1963 — Sec. 5'
  },
  {
    id: 'affidavit',
    category: 'CIVIL_COURT',
    termEn: 'Affidavit',
    termKn: 'ಪ್ರಮಾಣಪತ್ರ (ಅಫಿಡವಿಟ್)',
    meaningKn: 'ಹೇಳಿಕೆಗಳು ಸತ್ಯವಾಗಿವೆ ಎಂದು ಪ್ರಮಾಣ ಮಾಡಿ ನೋಟರಿ ಅಥವಾ ಓತ್ ಕಮಿಷನರ್ ಮುಂದೆ ಸಹಿ ಹಾಕುವ ಲಿಖಿತ ದಾಖಲೆ.',
    meaningEn: 'A sworn written statement of facts signed before a Notary Public or Oath Commissioner.',
    lawRef: 'CPC Order XIX / Oaths Act'
  },
  {
    id: 'caveat',
    category: 'CIVIL_COURT',
    termEn: 'Caveat Petition',
    termKn: 'ಕೇವಿಯಟ್ ಅರ್ಜಿ',
    meaningKn: 'ಎದುರುದಾರರು ನಿಮ್ಮ ವಿರುದ್ಧ ದಾವೆ ಹಾಕಿದರೆ, ನಿಮ್ಮ ವಾದ ಕೇಳದೆ ಯಾವುದೇ ಏಕಪಕ್ಷೀಯ ತಡೆಯಾಜ್ಞೆ (Stay) ನೀಡಬಾರದು ಎಂದು ಮುಂಚಿತವಾಗಿ ಸಲ್ಲಿಸುವ ಅರ್ಜಿ (90 ದಿನ ಮಾನ್ಯ).',
    meaningEn: 'A precautionary notice filed in civil court requesting a hearing before any ex-parte interim order is passed against you (valid 90 days).',
    lawRef: 'CPC, 1908 — Sec. 148A'
  },
  {
    id: 'ex-parte',
    category: 'CIVIL_COURT',
    termEn: 'Ex-Parte Order',
    termKn: 'ಏಕಪಕ್ಷೀಯ ಆದೇಶ',
    meaningKn: 'ಸಮನ್ಸ್ ತಲುಪಿದ ನಂತರವೂ ಪ್ರತಿವಾದಿ ನ್ಯಾಯಾಲಯಕ್ಕೆ ಹಾಜರಾಗದಿದ್ದಾಗ, ಹಾಜರಿದ್ದ ಒಬ್ಬರ ವಾದವನ್ನೇ ಆಲಿಸಿ ನೀಡುವ ಆದೇಶ.',
    meaningEn: 'An order or decree passed in the absence of a party who failed to appear despite due service of notice/summons.',
    lawRef: 'CPC, 1908 — Order IX'
  },
  {
    id: 'injunction',
    category: 'CIVIL_COURT',
    termEn: 'Temporary Injunction (Stay)',
    termKn: 'ತಾತ್ಕಾಲಿಕ ತಡೆಯಾಜ್ಞೆ',
    meaningKn: 'ದಾವೆ ಇತ್ಯರ್ಥವಾಗುವವರೆಗೆ ಆಸ್ತಿ ಮಾರಾಟ, ಕಟ್ಟಡ ನೆಲಸಮ ಅಥವಾ ಹಸ್ತಕ್ಷೇಪ ತಡೆಯಲು ನ್ಯಾಯಾಲಯ ನೀಡುವ ಮಧ್ಯಂತರ ಆದೇಶ.',
    meaningEn: 'An interim court order restraining a party from performing a specific act until the dispute is decided.',
    lawRef: 'CPC, 1908 — Order XXXIX'
  },
  {
    id: 'vakalatnama',
    category: 'CIVIL_COURT',
    termEn: 'Vakalatnama',
    termKn: 'ವಕಾಲತ್ತುನಾಮೆ',
    meaningKn: 'ನ್ಯಾಯಾಲಯದಲ್ಲಿ ನಿಮ್ಮ ಪರವಾಗಿ ವಾದಿಸಲು ಒಬ್ಬ ವಕೀಲರಿಗೆ ನೀವು ಸಹಿ ಹಾಕಿ ನೀಡುವ ಅಧಿಕೃತ ಅಧಿಕಾರ ಪತ್ರ.',
    meaningEn: 'A formal written document signed by a litigant authorizing an advocate to appear and plead on their behalf in court.',
    lawRef: 'CPC, 1908 — Order III Rule 4'
  },
  {
    id: 'cnr-number',
    category: 'CIVIL_COURT',
    termEn: 'CNR Number (16-Digit)',
    termKn: 'ಸಿಎನ್‌ಆರ್ ಸಂಖ್ಯೆ (CNR)',
    meaningKn: 'ಭಾರತದ ಜಿಲ್ಲಾ/ತಾಲ್ಲೂಕು ನ್ಯಾಯಾಲಯಗಳಲ್ಲಿ ದಾಖಲಾಗುವ ಪ್ರತಿ ಪ್ರಕರಣಕ್ಕೂ ನೀಡಲಾಗುವ 16 ಅಕ್ಷರ-ಅಂಕಿಗಳ ವಿಶಿಷ್ಟ ಗುರುತು ಸಂಖ್ಯೆ. ಇದರಿಂದ eCourts ನಲ್ಲಿ ಕೇಸ್ ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಬಹುದು.',
    meaningEn: 'A unique 16-character Case Number Record assigned to every Indian district/taluka court case for live verification on eCourts.',
    lawRef: 'eCourts Services (e-Committee SCI)'
  },
  {
    id: 'prima-facie',
    category: 'CIVIL_COURT',
    termEn: 'Prima Facie Case',
    termKn: 'ಮೇಲ್ನೋಟಕ್ಕೆ ಸಾಬೀತಾಗುವ ಕೇಸ್',
    meaningKn: 'ಮೊದಲ ನೋಟದಲ್ಲೇ ದಾಖಲೆ ಮತ್ತು ವಾಸ್ತವಾಂಶಗಳ ಆಧಾರದಲ್ಲಿ ವಾದಿಸಲು ಯೋಗ್ಯವಾದ ಪ್ರಕರಣ ಇದೆ ಎಂದು ಕಂಡುಬರುವ ಸ್ಥಿತಿ.',
    meaningEn: 'A case that appears sufficient on initial examination of facts and documents to proceed for trial or interim relief.',
    lawRef: 'General Legal Principle / LSA Act Sec. 13'
  },
  {
    id: 'rtc-pahani',
    category: 'PROPERTY_KA',
    termEn: 'RTC / Pahani (Record of Rights)',
    termKn: 'ಆರ್‌ಟಿಸಿ / ಪಹಣಿ',
    meaningKn: 'ಕರ್ನಾಟಕದಲ್ಲಿ ಕೃಷಿ ಭೂಮಿಯ ಮಾಲೀಕತ್ವ, ವಿಸ್ತೀರ್ಣ, ಸರ್ವೇ ನಂಬರ್, ಸಾಲ ಮತ್ತು ಬೆಳೆಯ ವಿವರ ತೋರಿಸುವ ಪ್ರಮುಖ ಕಂದಾಯ ದಾಖಲೆ (Bhoomi ಪೋರ್ಟಲ್).',
    meaningEn: 'Karnataka’s primary revenue record for agricultural land showing ownership, survey number, extent, tenancy, and loans (via Bhoomi).',
    lawRef: 'Karnataka Land Revenue Act, 1964'
  },
  {
    id: 'ec-encumbrance',
    category: 'PROPERTY_KA',
    termEn: 'EC (Encumbrance Certificate)',
    termKn: 'ಋಣಭಾರ ಪ್ರಮಾಣಪತ್ರ (EC)',
    meaningKn: 'ನಿರ್ದಿಷ್ಟ ಅವಧಿಯಲ್ಲಿ ಆಸ್ತಿಯ ಮೇಲೆ ನಡೆದ ಮಾರಾಟ, ಅಡಮಾನ ಅಥವಾ ಕಾನೂನು ಬಾಧ್ಯತೆಗಳ ದಾಖಲೆ (Kaveri 2.0 ಪೋರ್ಟಲ್).',
    meaningEn: 'Sub-Registrar record showing registered sales, mortgages, or financial charges on an immovable property over a chosen period.',
    lawRef: 'Registration Act, 1908 (Karnataka Rules)'
  },
  {
    id: 'khata-ab',
    category: 'PROPERTY_KA',
    termEn: 'A-Khata & B-Khata (BBMP / Urban)',
    termKn: 'ಎ-ಖಾತಾ ಮತ್ತು ಬಿ-ಖಾತಾ',
    meaningKn: 'ಎ-ಖಾತಾ ಸಂಪೂರ್ಣ ಕಾನೂನುಬದ್ಧ ಆಸ್ತಿ ತೆರಿಗೆ ಖಾತೆ (ಕಟ್ಟಡ ಪರವಾನಗಿ/ಸಾಲಕ್ಕೆ ಯೋಗ್ಯ); ಬಿ-ಖಾತಾ ಎಂಬುದು ನಿಯಮಿತವಾಗದ ಆಸ್ತಿಗಳ ತೆರಿಗೆ ವಸೂಲಿ ರಿಜಿಸ್ಟರ್ ಮಾತ್ರ — ಅದು ಮಾಲೀಕತ್ವದ ಶೀರ್ಷಿಕೆ ಅಲ್ಲ.',
    meaningEn: 'A-Khata denotes a fully compliant municipal tax account; B-Khata is merely a tax-collection register for irregular properties and is NOT proof of legal title.',
    lawRef: 'BBMP Act, 2020 & Karnataka Municipal Laws'
  },
  {
    id: 'adverse-possession',
    category: 'PROPERTY_KA',
    termEn: 'Adverse Possession',
    termKn: 'ವಿರುದ್ಧ ಸ್ವಾಧೀನ',
    meaningKn: 'ನಿಜವಾದ ಮಾಲೀಕರ ಅನುಮತಿಯಿಲ್ಲದೆ, ಬಹಿರಂಗವಾಗಿ ಮತ್ತು ನಿರಂತರ 12 ವರ್ಷಗಳ ಕಾಲ ಖಾಸಗಿ ಆಸ್ತಿಯನ್ನು ಸ್ವಾಧೀನದಲ್ಲಿಟ್ಟುಕೊಂಡಾಗ ಉದ್ಭವಿಸುವ ಕಾನೂನು ಹಕ್ಕಿನ ವಾದ.',
    meaningEn: 'Continuous, open, and hostile possession of private immovable property against the true owner’s title for 12 years.',
    lawRef: 'Limitation Act, 1963 — Article 65'
  },
  {
    id: 'rpad',
    category: 'PROPERTY_KA',
    termEn: 'RPAD (Registered Post AD)',
    termKn: 'ನೋಂದಾಯಿತ ಅಂಚೆ ಸ್ವೀಕೃತಿ ಸಹಿತ (RPAD)',
    meaningKn: 'ಲೀಗಲ್ ನೋಟಿಸ್, SP ದೂರು ಅಥವಾ RTI ಅರ್ಜಿ ತಲುಪಿದೆ ಎಂಬುದಕ್ಕೆ ಅಂಚೆ ಇಲಾಖೆಯಿಂದ ಸಿಗುವ ಅಧಿಕೃತ ಸಾಕ್ಷ್ಯ. ನ್ಯಾಯಾಲಯದಲ್ಲಿ ನೋಟಿಸ್ ಜಾರಿಯಾದ ದಿನಾಂಕ ಸಾಬೀತುಪಡಿಸಲು ಅತ್ಯಗತ್ಯ.',
    meaningEn: 'Registered Post with Acknowledgement Due — provides formal postal proof of delivery date crucial for Sec. 138 notices and legal escalations.',
    lawRef: 'General Clauses Act, 1897 — Sec. 27'
  },
  {
    id: 'ejagriti',
    category: 'CONSUMER_RTI',
    termEn: 'e-Jagriti Portal',
    termKn: 'ಇ-ಜಾಗೃತಿ ಗ್ರಾಹಕ ಪೋರ್ಟಲ್',
    meaningKn: 'ಭಾರತ ಸರ್ಕಾರದ ಅಧಿಕೃತ ಆನ್‌ಲೈನ್ ಗ್ರಾಹಕ ದೂರು ದಾಖಲಾತಿ ಪೋರ್ಟಲ್. ₹5 ಲಕ್ಷದವರೆಗಿನ ಖರೀದಿ ಮೊತ್ತದ ದೂರುಗಳಿಗೆ ಸರ್ಕಾರಿ ಶುಲ್ಕ ₹0.',
    meaningEn: 'India’s unified official portal for filing online consumer complaints across District, State, and National Commissions (₹0 fee up to ₹5 lakh).',
    lawRef: 'Consumer Protection Act, 2019 — Sec. 35'
  },
  {
    id: 'pecuniary-jurisdiction',
    category: 'CONSUMER_RTI',
    termEn: 'Pecuniary Jurisdiction',
    termKn: 'ಆರ್ಥಿಕ ಅಧಿಕಾರ ವ್ಯಾಪ್ತಿ',
    meaningKn: 'ವಿವಾದದ ಹಣದ ಮೌಲ್ಯದ ಆಧಾರದಲ್ಲಿ ಯಾವ ನ್ಯಾಯಾಲಯ ಅಥವಾ ಆಯೋಗಕ್ಕೆ ದೂರು ಸಲ್ಲಿಸಬೇಕು ಎಂಬ ಮಿತಿ (ಉದಾ: ಗ್ರಾಹಕ ಜಿಲ್ಲಾ ಆಯೋಗ ₹50 ಲಕ್ಷದವರೆಗೆ).',
    meaningEn: 'Monetary threshold deciding which court or commission can hear a claim (e.g., District Consumer Commission up to ₹50 lakh consideration paid).',
    lawRef: 'CPA, 2019 — Secs. 34, 47, 58'
  },
  {
    id: 'deemed-refusal',
    category: 'CONSUMER_RTI',
    termEn: 'Deemed Refusal (RTI)',
    termKn: 'ತಿರಸ್ಕಾರವೆಂದು ಪರಿಗಣನೆ (RTI)',
    meaningKn: 'RTI ಅರ್ಜಿ ಸಲ್ಲಿಸಿದ 30 ದಿನಗಳೊಳಗೆ PIO ಉತ್ತರ ನೀಡದಿದ್ದರೆ ಅದನ್ನು ಮಾಹಿತಿ ನಿರಾಕರಣೆ ಎಂದು ಪರಿಗಣಿಸಿ ನೇರವಾಗಿ ಪ್ರಥಮ ಮೇಲ್ಮನವಿ ಸಲ್ಲಿಸಬಹುದು.',
    meaningEn: 'Failure by a Public Information Officer to respond within 30 days is legally treated as refusal, enabling a First Appeal under Sec. 19(1).',
    lawRef: 'RTI Act, 2005 — Sec. 7(2)'
  },
  {
    id: 'cheque-return-memo',
    category: 'CONSUMER_RTI',
    termEn: 'Cheque Return Memo',
    termKn: 'ಚೆಕ್ ವಾಪಸಾತಿ ಮೆಮೊ',
    meaningKn: 'ಖಾತೆಯಲ್ಲಿ ಹಣವಿಲ್ಲದೆ ಚೆಕ್ ಬೌನ್ಸ್ ಆದಾಗ ಬ್ಯಾಂಕ್ ನೀಡುವ ಕಾರಣಸಹಿತ ರಸೀದಿ. ಈ ದಿನಾಂಕದಿಂದ 30 ದಿನಗಳೊಳಗೆ ಲೀಗಲ್ ನೋಟಿಸ್ ಕಳುಹಿಸುವುದು ಕಡ್ಡಾಯ.',
    meaningEn: 'Bank slip stating why a cheque was dishonoured; triggers the mandatory 30-day statutory notice period under Sec. 138 NI Act.',
    lawRef: 'Negotiable Instruments Act, 1881 — Sec. 138'
  },
  {
    id: 'bsa-63-cert',
    category: 'EVIDENCE_ADR',
    termEn: 'BSA Sec. 63 Certificate',
    termKn: 'BSA ಸೆಕ್ಷನ್ 63 ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಪ್ರಮಾಣಪತ್ರ',
    meaningKn: 'WhatsApp, ಇಮೇಲ್, CCTV, ಪೆನ್‌ಡ್ರೈವ್ ಮುಂತಾದ ಡಿಜಿಟಲ್ ಸಾಕ್ಷ್ಯಗಳನ್ನು ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಸಲ್ಲಿಸುವಾಗ ಕಡ್ಡಾಯವಾಗಿ ಲಗತ್ತಿಸಬೇಕಾದ ದೃಢೀಕರಣ ಪ್ರಮಾಣಪತ್ರ (ಹಿಂದಿನ IEA 65B).',
    meaningEn: 'Mandatory statutory certificate (Schedule Part A & B) required for proving secondary electronic records in Indian courts.',
    lawRef: 'Bharatiya Sakshya Adhiniyam, 2023 — Sec. 63'
  },
  {
    id: 'lok-adalat',
    category: 'EVIDENCE_ADR',
    termEn: 'Lok Adalat',
    termKn: 'ಲೋಕ ಅದಾಲತ್ (ಜನತಾ ನ್ಯಾಯಾಲಯ)',
    meaningKn: 'ಎರಡೂ ಕಡೆಯವರ ಪರಸ್ಪರ ಒಪ್ಪಂದದ ಮೂಲಕ ಶುಲ್ಕ ರಹಿತವಾಗಿ ಮತ್ತು ಶೀಘ್ರವಾಗಿ ವಿವಾದ ಇತ್ಯರ್ಥಪಡಿಸುವ ವ್ಯವಸ್ಥೆ. ಇದರ ತೀರ್ಪು ಸಿವಿಲ್ ಡಿಕ್ರಿಗೆ ಸಮಾನವಾಗಿದ್ದು ಮೇಲ್ಮನವಿ ಇರುವುದಿಲ್ಲ.',
    meaningEn: 'Free, amicable settlement forum under Legal Services Authorities; its award has the force of a final civil decree with no appeal.',
    lawRef: 'Legal Services Authorities Act, 1987 — Sec. 19–22'
  },
  {
    id: 'mediation',
    category: 'EVIDENCE_ADR',
    termEn: 'Mediation',
    termKn: 'ಮಧ್ಯಸ್ಥಿಕೆ (Mediation)',
    meaningKn: 'ತಟಸ್ಥ ತರಬೇತಿ ಪಡೆದ ಮಧ್ಯಸ್ಥಗಾರರ ಸಹಾಯದಿಂದ ನ್ಯಾಯಾಲಯದ ಹೊರಗೆ ಗೌಪ್ಯವಾಗಿ ಮತ್ತು ಸೌಹಾರ್ದಯುತವಾಗಿ ವಿವಾದ ಪರಿಹರಿಸಿಕೊಳ್ಳುವ ಕಾನೂನುಬದ್ಧ ವಿಧಾನ.',
    meaningEn: 'Confidential, voluntary dispute resolution facilitated by a neutral mediator without adversarial courtroom battles.',
    lawRef: 'Mediation Act, 2023'
  },
  {
    id: 'legal-aid-12',
    category: 'EVIDENCE_ADR',
    termEn: 'Free Legal Aid (KSLSA / DLSA)',
    termKn: 'ಉಚಿತ ಕಾನೂನು ನೆರವು',
    meaningKn: 'ಮಹಿಳೆಯರು, ಮಕ್ಕಳು, SC/ST, ವಿಕಲಚೇತನರು ಹಾಗೂ ಕರ್ನಾಟಕದಲ್ಲಿ ವಾರ್ಷಿಕ ₹3 ಲಕ್ಷದೊಳಗೆ ಆದಾಯವಿರುವವರಿಗೆ ಸರ್ಕಾರದಿಂದ ಉಚಿತ ವಕೀಲರು ಮತ್ತು ಕೋರ್ಟ್ ಶುಲ್ಕ ನೆರವು.',
    meaningEn: 'Constitutional and statutory right to free legal representation via NALSA/KSLSA/DLSA (Helpline 15100).',
    lawRef: 'Legal Services Authorities Act, 1987 — Sec. 12'
  }
] as const;

export const GLOSSARY_TERMS: readonly GlossaryTerm[] = [
  ...CORE_GLOSSARY_TERMS,
  ...CONSTITUTIONAL_GLOSSARY_PACK,
  ...LATIN_MAXIMS_GLOSSARY_PACK,
  ...CRIMINAL_GLOSSARY_PACK,
  ...EVIDENCE_ADR_GLOSSARY_PACK,
  ...CIVIL_COURT_GLOSSARY_PACK,
  ...CONTRACT_TORTS_GLOSSARY_PACK,
  ...PROPERTY_KA_GLOSSARY_PACK,
  ...FAMILY_SUCCESSION_GLOSSARY_PACK,
  ...CONSUMER_RTI_CYBER_LABOUR_PACK
];

export const GLOSSARY_TOTAL_COUNT = GLOSSARY_TERMS.length;

export function searchGlossary(query: string, category: GlossaryCategory | 'ALL' = 'ALL'): GlossaryTerm[] {
  const pool =
    category === 'ALL'
      ? GLOSSARY_TERMS
      : GLOSSARY_TERMS.filter((t) => t.category === category);
  return rankSmartMatches(pool, query, (t) => ({
    primary: `${t.termKn} ${t.termEn}`,
    secondary: `${t.meaningKn} ${t.meaningEn} ${t.lawRef}`
  }));
}