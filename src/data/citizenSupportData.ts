import type { GuideActionTarget } from './weeklyLegalGuides';

export const PHASE4D_VERIFIED_DATE = '2026-12-18';

// ============================================================================
// 1. ONE-TOUCH CITIZEN HELPLINES (NATIONAL + KARNATAKA)
// ============================================================================
export interface CitizenHelpline {
  code: string;
  kn: string;
  en: string;
  scopeKn: string;
  scopeEn: string;
}

export const CITIZEN_HELPLINES: readonly CitizenHelpline[] = [
  { code: '112', kn: 'ತುರ್ತು ಪೊಲೀಸ್ / ಆಂಬ್ಯುಲೆನ್ಸ್', en: 'Emergency Police / Fire / Medical', scopeKn: '24×7 ರಾಷ್ಟ್ರೀಯ ತುರ್ತು', scopeEn: '24×7 National Emergency' },
  { code: '1930', kn: 'ಸೈಬರ್ ಆರ್ಥಿಕ ವಂಚನೆ', en: 'Cyber Financial Fraud Helpline', scopeKn: 'ಖಾತೆ ಫ್ರೀಜ್ (Golden Hour)', scopeEn: 'Bank Account Freeze' },
  { code: '181', kn: 'ಮಹಿಳಾ ಸಹಾಯವಾಣಿ (ಸಖಿ)', en: 'Women Helpline (Sakhi OSC)', scopeKn: 'ಕೌಟುಂಬಿಕ ಹಿಂಸೆ & ರಕ್ಷಣೆ', scopeEn: 'Domestic Violence & Safety' },
  { code: '1098', kn: 'ಚೈಲ್ಡ್‌ಲೈನ್ (ಮಕ್ಕಳ ರಕ್ಷಣೆ)', en: 'Childline Emergency', scopeKn: '24×7 ಮಕ್ಕಳ ಸುರಕ್ಷತೆ', scopeEn: '24×7 Child Protection' },
  { code: '14567', kn: 'ಹಿರಿಯ ನಾಗರಿಕರ ಸಹಾಯವಾಣಿ', en: 'Elderline (Senior Citizens)', scopeKn: 'ಪೋಷಣೆ & ಕಾನೂನು ಮಾರ್ಗದರ್ಶನ', scopeEn: 'Senior Welfare & Guidance' },
  { code: '15100', kn: 'ಉಚಿತ ಕಾನೂನು ನೆರವು (NALSA/KSLSA)', en: 'Free Legal Aid (NALSA / KSLSA)', scopeKn: 'DLSA / ಲೋಕ ಅದಾಲತ್', scopeEn: 'DLSA / Lok Adalat' },
  { code: '1915', kn: 'ರಾಷ್ಟ್ರೀಯ ಗ್ರಾಹಕ ಸಹಾಯವಾಣಿ', en: 'National Consumer Helpline', scopeKn: 'e-Jagriti ಪೂರ್ವ ದೂರು', scopeEn: 'Pre-Litigation Consumer' },
  { code: '1902', kn: 'ಕರ್ನಾಟಕ ಜನಸ್ಪಂದನ / ಸಕಾಲ', en: 'Karnataka Janaspandana', scopeKn: 'ರಾಜ್ಯ ಸರ್ಕಾರಿ ಸೇವಾ ದೂರು', scopeEn: 'Karnataka Govt Grievance' }
];

// ============================================================================
// 2. KARNATAKA ALL 31 DISTRICTS — OFFICIAL DLSA DIRECTORY
// ============================================================================
export type KaRevenueDivision = 'BENGALURU' | 'MYSURU' | 'BELAGAVI' | 'KALABURAGI';

export interface KarnatakaDlsaDistrict {
  id: string;
  nameKn: string;
  nameEn: string;
  division: KaRevenueDivision;
  hqLocationKn: string;
  hqLocationEn: string;
  helpline: '15100';
  dlsaUrl: string;
  courtUrl: string;
}

export const KA_DIVISIONS: ReadonlyArray<{ id: KaRevenueDivision | 'ALL'; kn: string; en: string }> = [
  { id: 'ALL', kn: 'ಎಲ್ಲಾ 31 ಜಿಲ್ಲೆಗಳು', en: 'All 31 Districts' },
  { id: 'BENGALURU', kn: 'ಬೆಂಗಳೂರು ವಿಭಾಗ (9)', en: 'Bengaluru Div. (9)' },
  { id: 'MYSURU', kn: 'ಮೈಸೂರು ವಿಭಾಗ (8)', en: 'Mysuru Div. (8)' },
  { id: 'BELAGAVI', kn: 'ಬೆಳಗಾವಿ ವಿಭಾಗ (7)', en: 'Belagavi Div. (7)' },
  { id: 'KALABURAGI', kn: 'ಕಲಬುರಗಿ ವಿಭಾಗ (7)', en: 'Kalaburagi Div. (7)' }
];

function dlsa(
  id: string,
  nameKn: string,
  nameEn: string,
  division: KaRevenueDivision,
  dlsaUrl: string,
  courtUrl: string,
  hqKn?: string,
  hqEn?: string
): KarnatakaDlsaDistrict {
  return {
    id,
    nameKn,
    nameEn,
    division,
    hqLocationKn: hqKn || `ಜಿಲ್ಲಾ ನ್ಯಾಯಾಲಯ ಸಂಕೀರ್ಣ, ${nameKn} (DLSA Front Office)`,
    hqLocationEn: hqEn || `District Court Complex, ${nameEn} (DLSA Front Office)`,
    helpline: '15100',
    dlsaUrl,
    courtUrl
  };
}

export const KARNATAKA_DLSA_DISTRICTS: readonly KarnatakaDlsaDistrict[] = [
  dlsa('bengaluru-urban', 'ಬೆಂಗಳೂರು ನಗರ', 'Bengaluru Urban', 'BENGALURU', 'https://bengaluru.dcourts.gov.in/dlsa/', 'https://bengaluru.dcourts.gov.in/', 'ಸಿಟಿ ಸಿವಿಲ್ ಕೋರ್ಟ್ ಸಂಕೀರ್ಣ, ಬೆಂಗಳೂರು (DLSA)', 'City Civil Court Complex, Bengaluru (DLSA)'),
  dlsa('bengaluru-rural', 'ಬೆಂಗಳೂರು ಗ್ರಾಮಾಂತರ', 'Bengaluru Rural', 'BENGALURU', 'https://bengalururural.dcourts.gov.in/dlsa-tlsc/', 'https://bengalururural.dcourts.gov.in/', 'ಬೆಂಗಳೂರು ಗ್ರಾಮಾಂತರ ಜಿಲ್ಲಾ ನ್ಯಾಯಾಲಯ ಸಂಕೀರ್ಣ (DLSA)', 'Bengaluru Rural District Court Complex (DLSA)'),
  dlsa('chitradurga', 'ಚಿತ್ರದುರ್ಗ', 'Chitradurga', 'BENGALURU', 'https://chitradurga.dcourts.gov.in/dlsa-tlsa/', 'https://chitradurga.dcourts.gov.in/'),
  dlsa('davanagere', 'ದಾವಣಗೆರೆ', 'Davanagere', 'BENGALURU', 'https://davanagere.dcourts.gov.in/dlsadistrict-legal-service-authority/', 'https://davanagere.dcourts.gov.in/'),
  dlsa('kolar', 'ಕೋಲಾರ', 'Kolar', 'BENGALURU', 'https://kolar.dcourts.gov.in/dlsa-tlsc/', 'https://kolar.dcourts.gov.in/'),
  dlsa('chikkaballapura', 'ಚಿಕ್ಕಬಳ್ಳಾಪುರ', 'Chikkaballapura', 'BENGALURU', 'https://chikkaballapur.dcourts.gov.in/', 'https://chikkaballapur.dcourts.gov.in/'),
  dlsa('ramanagara', 'ರಾಮನಗರ (ಬೆಂಗಳೂರು ದಕ್ಷಿಣ)', 'Ramanagara (Bengaluru South)', 'BENGALURU', 'https://ramanagara.dcourts.gov.in/Judges/dlsa-tlsc/', 'https://ramanagara.dcourts.gov.in/', 'ಜಿಲ್ಲಾ ನ್ಯಾಯಾಲಯ ಸಂಕೀರ್ಣ, ರಾಮನಗರ / ಬೆಂಗಳೂರು ದಕ್ಷಿಣ (DLSA)', 'District Court Complex, Ramanagara / Bengaluru South (DLSA)'),
  dlsa('shivamogga', 'ಶಿವಮೊಗ್ಗ', 'Shivamogga', 'BENGALURU', 'https://shivamogga.dcourts.gov.in/dlsa-tlsc/', 'https://shivamogga.dcourts.gov.in/'),
  dlsa('tumakuru', 'ತುಮಕೂರು', 'Tumakuru', 'BENGALURU', 'https://tumakuru.dcourts.gov.in/', 'https://tumakuru.dcourts.gov.in/'),
  dlsa('mysuru', 'ಮೈಸೂರು', 'Mysuru', 'MYSURU', 'https://mysuru.dcourts.gov.in/Judges/dlsa-tlsc/', 'https://mysuru.dcourts.gov.in/'),
  dlsa('chamarajanagara', 'ಚಾಮರಾಜನಗರ', 'Chamarajanagara', 'MYSURU', 'https://chamarajanagara.dcourts.gov.in/dlsa-chamarajanagara/', 'https://chamarajanagara.dcourts.gov.in/'),
  dlsa('chikkamagaluru', 'ಚಿಕ್ಕಮಗಳೂರು', 'Chikkamagaluru', 'MYSURU', 'https://chikkamagaluru.dcourts.gov.in/dlsa-tlsc/', 'https://chikkamagaluru.dcourts.gov.in/'),
  dlsa('dakshina-kannada', 'ದಕ್ಷಿಣ ಕನ್ನಡ (ಮಂಗಳೂರು)', 'Dakshina Kannada (Mangaluru)', 'MYSURU', 'https://dk.dcourts.gov.in/dlsa-tlsc/', 'https://dk.dcourts.gov.in/', 'ಜಿಲ್ಲಾ ನ್ಯಾಯಾಲಯ ಸಂಕೀರ್ಣ, ಮಂಗಳೂರು (DLSA)', 'District Court Complex, Mangaluru (DLSA)'),
  dlsa('hassan', 'ಹಾಸನ', 'Hassan', 'MYSURU', 'https://hassan.dcourts.gov.in/dlsa/', 'https://hassan.dcourts.gov.in/'),
  dlsa('kodagu', 'ಕೊಡಗು (ಮಡಿಕೇರಿ)', 'Kodagu (Madikeri)', 'MYSURU', 'https://kodagu.dcourts.gov.in/dlsa-tlsa/', 'https://kodagu.dcourts.gov.in/', 'ಜಿಲ್ಲಾ ನ್ಯಾಯಾಲಯ ಸಂಕೀರ್ಣ, ಮಡಿಕೇರಿ (DLSA)', 'District Court Complex, Madikeri (DLSA)'),
  dlsa('mandya', 'ಮಂಡ್ಯ', 'Mandya', 'MYSURU', 'https://mandya.dcourts.gov.in/Judges/dlsa-tlsc/', 'https://mandya.dcourts.gov.in/'),
  dlsa('udupi', 'ಉಡುಪಿ', 'Udupi', 'MYSURU', 'https://udupi.dcourts.gov.in/', 'https://udupi.dcourts.gov.in/'),
  dlsa('belagavi', 'ಬೆಳಗಾವಿ', 'Belagavi', 'BELAGAVI', 'https://belagavi.dcourts.gov.in/dlsa-tlsa/', 'https://belagavi.dcourts.gov.in/'),
  dlsa('bagalkote', 'ಬಾಗಲಕೋಟೆ', 'Bagalkote', 'BELAGAVI', 'https://bagalkot.dcourts.gov.in/dlsa/', 'https://bagalkot.dcourts.gov.in/'),
  dlsa('dharwad', 'ಧಾರವಾಡ', 'Dharwad', 'BELAGAVI', 'https://dharwad.dcourts.gov.in/dlsa-tlsc/', 'https://dharwad.dcourts.gov.in/'),
  dlsa('gadag', 'ಗದಗ', 'Gadag', 'BELAGAVI', 'https://gadag.dcourts.gov.in/dlsa-tlsc/', 'https://gadag.dcourts.gov.in/'),
  dlsa('haveri', 'ಹಾವೇರಿ', 'Haveri', 'BELAGAVI', 'https://haveri.dcourts.gov.in/dlsa-tlsc/', 'https://haveri.dcourts.gov.in/'),
  dlsa('uttara-kannada', 'ಉತ್ತರ ಕನ್ನಡ (ಕಾರವಾರ)', 'Uttara Kannada (Karwar)', 'BELAGAVI', 'https://uttarakannada.dcourts.gov.in/dlsa-tlsc/', 'https://uttarakannada.dcourts.gov.in/', 'ಜಿಲ್ಲಾ ನ್ಯಾಯಾಲಯ ಸಂಕೀರ್ಣ, ಕಾರವಾರ (DLSA)', 'District Court Complex, Karwar (DLSA)'),
  dlsa('vijayapura', 'ವಿಜಯಪುರ', 'Vijayapura', 'BELAGAVI', 'https://vijayapura.dcourts.gov.in/dlsa/', 'https://vijayapura.dcourts.gov.in/'),
  dlsa('kalaburagi', 'ಕಲಬುರಗಿ', 'Kalaburagi', 'KALABURAGI', 'https://kalaburagi.dcourts.gov.in/publication/dlsa-tlsa/', 'https://kalaburagi.dcourts.gov.in/'),
  dlsa('ballari', 'ಬಳ್ಳಾರಿ', 'Ballari', 'KALABURAGI', 'https://ballari.dcourts.gov.in/document/dlsa-tlsa/', 'https://ballari.dcourts.gov.in/'),
  dlsa('bidar', 'ಬೀದರ್', 'Bidar', 'KALABURAGI', 'https://bidar.dcourts.gov.in/dlsa-tlsc/', 'https://bidar.dcourts.gov.in/'),
  dlsa('koppal', 'ಕೊಪ್ಪಳ', 'Koppal', 'KALABURAGI', 'https://koppal.dcourts.gov.in/dlsa-tlsa/', 'https://koppal.dcourts.gov.in/'),
  dlsa('raichur', 'ರಾಯಚೂರು', 'Raichur', 'KALABURAGI', 'https://raichur.dcourts.gov.in/publication/rti-dlsa-tlsc-information-details/', 'https://raichur.dcourts.gov.in/'),
  dlsa('vijayanagara', 'ವಿಜಯನಗರ (ಹೊಸಪೇಟೆ)', 'Vijayanagara (Hosapete)', 'KALABURAGI', 'https://vijayanagar.dcourts.gov.in/', 'https://vijayanagar.dcourts.gov.in/', 'ಜಿಲ್ಲಾ / ತಾಲೂಕು ನ್ಯಾಯಾಲಯ ಸಂಕೀರ್ಣ, ಹೊಸಪೇಟೆ (ಬಳ್ಳಾರಿ ನ್ಯಾಯಾಂಗ ಜಿಲ್ಲೆ — DLSA/TLSC)', 'Court Complex, Hosapete (Ballari Judicial District — DLSA/TLSC)'),
  dlsa('yadgir', 'ಯಾದಗಿರಿ', 'Yadgir', 'KALABURAGI', 'https://yadgir.dcourts.gov.in/Judges/dlsa-tlsc/', 'https://yadgir.dcourts.gov.in/')
];

// ============================================================================
// 3. BCI RULE 36 COMPLIANT LEGAL FORUM & PREPARATION TRIAGE
// ============================================================================
export type TriageDomainId =
  | 'cyber-digital-arrest'
  | 'police-fir-criminal'
  | 'consumer-ecommerce'
  | 'cheque-bounce-138'
  | 'property-pauti-mutation'
  | 'rental-deposit'
  | 'women-family-dv'
  | 'senior-citizen-mwpsc'
  | 'labour-pf-gratuity'
  | 'rti-govt-delay';

export interface ForumTriageInput {
  domain: TriageDomainId;
  isUrgentThreat: boolean;
  isLowIncomeOrPriority: boolean;
}

export interface ForumTriageResult {
  domain: TriageDomainId;
  complexityKn: 'ಸರಳ / ಸ್ವಯಂ ಸಲ್ಲಿಕೆ ಸಾಧ್ಯ' | 'ಮಧ್ಯಮ (ದಾಖಲೆ & ನೋಟಿಸ್ ಅಗತ್ಯ)' | 'ಜಟಿಲ (ನೋಂದಾಯಿತ ವಕೀಲರ ಅಗತ್ಯ)';
  complexityEn: 'Simple / Self-Filing Possible' | 'Moderate (Notice & Records Key)' | 'Complex (Enrolled Advocate Advised)';
  advocateNeededKn: string;
  advocateNeededEn: string;
  primaryForumKn: string;
  primaryForumEn: string;
  statutoryRef: string;
  officialUrl: string;
  helplineCode: string;
  documentsChecklistKn: string[];
  documentsChecklistEn: string[];
  freeAidNoteKn: string;
  freeAidNoteEn: string;
  action: GuideActionTarget;
  actionLabelKn: string;
  actionLabelEn: string;
}

export const TRIAGE_DOMAINS: ReadonlyArray<{ id: TriageDomainId; kn: string; en: string }> = [
  { id: 'cyber-digital-arrest', kn: 'ಸೈಬರ್ ವಂಚನೆ / "Digital Arrest" ಕರೆ', en: 'Cyber Fraud / "Digital Arrest" Call' },
  { id: 'police-fir-criminal', kn: 'ಪೊಲೀಸ್ FIR ನಿರಾಕರಣೆ / ಅಪರಾಧ ದೂರು', en: 'Police FIR Refusal / Criminal Complaint' },
  { id: 'consumer-ecommerce', kn: 'ಗ್ರಾಹಕ ಮೋಸ / ದೋಷಯುಕ್ತ ವಸ್ತು-ಸೇವೆ', en: 'Consumer Fraud / Defective Product' },
  { id: 'cheque-bounce-138', kn: 'ಚೆಕ್ ಬೌನ್ಸ್ (Sec. 138 NI Act)', en: 'Cheque Bounce (Sec. 138 NI Act)' },
  { id: 'property-pauti-mutation', kn: 'ಆಸ್ತಿ / ಪೌತಿ ಖಾತಾ / ಮ್ಯುಟೇಷನ್ / RERA', en: 'Property / Pauti Khata / Mutation / RERA' },
  { id: 'rental-deposit', kn: 'ಬಾಡಿಗೆ ಒಪ್ಪಂದ / ಠೇವಣಿ ಮರುಪಾವತಿ', en: 'Rental Agreement / Deposit Recovery' },
  { id: 'women-family-dv', kn: 'ಮಹಿಳಾ ಸುರಕ್ಷತೆ / ಕೌಟುಂಬಿಕ ಹಿಂಸೆ / ಜೀವನಾಂಶ', en: 'Women Safety / Domestic Violence / Maintenance' },
  { id: 'senior-citizen-mwpsc', kn: 'ಹಿರಿಯ ನಾಗರಿಕರ ಪೋಷಣೆ / Sec. 23 ದಾನಪತ್ರ', en: 'Senior Citizen Maintenance / Sec. 23 Deed' },
  { id: 'labour-pf-gratuity', kn: 'ವೇತನ ಬಾಕಿ / ಗ್ರ್ಯಾಚುಟಿ / PF / ESI', en: 'Unpaid Wages / Gratuity / PF / ESI' },
  { id: 'rti-govt-delay', kn: 'ಸರ್ಕಾರಿ ಕಡತ ವಿಳಂಬ / RTI ಮಾಹಿತಿ', en: 'Govt Delay / RTI Information & Appeal' }
];

export function evaluateForumTriage(input: ForumTriageInput): ForumTriageResult {
  const freeAidNoteKn = input.isLowIncomeOrPriority
    ? 'ನೀವು LSA Act ಕಲಂ 12 (ಮಹಿಳೆ, ಮಕ್ಕಳು, SC/ST, ವಿಕಲಚೇತನರು ಅಥವಾ ಕರ್ನಾಟಕದಲ್ಲಿ ₹3 ಲಕ್ಷದೊಳಗಿನ ವಾರ್ಷಿಕ ಆದಾಯ) ಅಡಿ ಜಿಲ್ಲಾ DLSA / 15100 ಮೂಲಕ ಸಂಪೂರ್ಣ ಉಚಿತ ವಕೀಲರನ್ನು ಪಡೆಯಲು ಅರ್ಹರಾಗಬಹುದು.'
    : 'ಉಚಿತ ಕಾನೂನು ನೆರವಿಗೆ ಅರ್ಹತೆಯಿಲ್ಲದಿದ್ದರೂ, ರಾಜಿ ಪ್ರಕರಣಗಳಿಗೆ ಲೋಕ ಅದಾಲತ್ (ಶೂನ್ಯ ಶುಲ್ಕ) ಮತ್ತು ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್‌ಗಳನ್ನು ಬಳಸಬಹುದು.';
  const freeAidNoteEn = input.isLowIncomeOrPriority
    ? 'You may qualify for a 100% free Panel Advocate via Karnataka DLSA / Helpline 15100 under Sec. 12 of the Legal Services Authorities Act, 1987.'
    : 'Even if outside Sec. 12 free legal aid limits, you can use zero-fee Lok Adalat for settlements and official citizen portals for direct filings.';

  switch (input.domain) {
    case 'cyber-digital-arrest':
      return {
        domain: input.domain,
        complexityKn: 'ಸರಳ / ಸ್ವಯಂ ಸಲ್ಲಿಕೆ ಸಾಧ್ಯ',
        complexityEn: 'Simple / Self-Filing Possible',
        advocateNeededKn: 'ತಕ್ಷಣ 1930 ಮತ್ತು cybercrime.gov.in ದೂರಿಗೆ ವಕೀಲರ ಅಗತ್ಯವಿಲ್ಲ. ಖಾತೆ ಫ್ರೀಜ್ ಆದ ಹಣವನ್ನು ನ್ಯಾಯಾಲಯದಿಂದ ಮರಳಿ ಪಡೆಯುವ ಹಂತದಲ್ಲಿ (BNSS Sec. 497) ವಕೀಲರ ನೆರವು ಬೇಕಾಗುತ್ತದೆ.',
        advocateNeededEn: 'No lawyer needed to immediately call 1930 or file on cybercrime.gov.in. An enrolled advocate is helpful later for Magistrate refund orders (BNSS Sec. 497).',
        primaryForumKn: '1930 ಸಹಾಯವಾಣಿ + cybercrime.gov.in + ಸ್ಥಳೀಯ CEN ಸೈಬರ್ ಠಾಣೆ',
        primaryForumEn: '1930 Helpline + cybercrime.gov.in + Local CEN Cyber Police Station',
        statutoryRef: 'IT Act, 2000 — Secs. 66C & 66D; BNSS, 2023 — Secs. 106 & 497',
        officialUrl: 'https://cybercrime.gov.in',
        helplineCode: '1930',
        documentsChecklistKn: ['ಬ್ಯಾಂಕ್ / UPI UTR ಸಂಖ್ಯೆ & ವಹಿವಾಟು ಸ್ಕ್ರೀನ್‌ಶಾಟ್', 'ವಂಚಕರ ಫೋನ್ ಸಂಖ್ಯೆ / ಕರೆ ಲಾಗ್ / ವಾಟ್ಸಾಪ್ ಚಾಟ್', '1930 ದೂರು ಸ್ವೀಕೃತಿ ಸಂಖ್ಯೆ (Acknowledgement No.)', 'ಆಧಾರ್ / ಪ್ಯಾನ್ ಪ್ರತಿ & ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್'],
        documentsChecklistEn: ['Bank / UPI UTR number & transaction screenshots', 'Caller numbers / call logs / WhatsApp chat export', '1930 / NCRP Complaint Acknowledgement Number', 'ID proof & stamped bank statement'],
        freeAidNoteKn,
        freeAidNoteEn,
        action: { kind: 'tool', id: 'cyber-fraud' },
        actionLabelKn: 'ಸೈಬರ್ 1930 & Digital Arrest ಸಾಧನ ತೆರೆಯಿರಿ',
        actionLabelEn: 'Open Cyber 1930 & Digital Arrest Tool'
      };

    case 'police-fir-criminal':
      return {
        domain: input.domain,
        complexityKn: input.isUrgentThreat ? 'ಜಟಿಲ (ನೋಂದಾಯಿತ ವಕೀಲರ ಅಗತ್ಯ)' : 'ಮಧ್ಯಮ (ದಾಖಲೆ & ನೋಟಿಸ್ ಅಗತ್ಯ)',
        complexityEn: input.isUrgentThreat ? 'Complex (Enrolled Advocate Advised)' : 'Moderate (Notice & Records Key)',
        advocateNeededKn: 'ಠಾಣೆ ದೂರು (BNSS 173) ಮತ್ತು SP ಮೇಲ್ಮನವಿ (173(4)) ನೀವೇ ಸಲ್ಲಿಸಬಹುದು. ಜಾಮೀನು, ಚಾರ್ಜ್‌ಶೀಟ್ ಅಥವಾ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ಅರ್ಜಿಗೆ (Sec. 175(3)) ನೋಂದಾಯಿತ ವಕೀಲರ ಅಗತ್ಯವಿದೆ.',
        advocateNeededEn: 'You can file a Station Complaint (BNSS 173) or SP escalation (173(4)) yourself. Bail, Magistrate petitions (Sec. 175(3)), or trial defence require an enrolled advocate.',
        primaryForumKn: 'ಸ್ಥಳೀಯ ಪೊಲೀಸ್ ಠಾಣೆ (Zero FIR) → SP/DCP (173(4)) → ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ (175(3))',
        primaryForumEn: 'Police Station (Zero FIR) → SP/DCP (173(4)) → Jurisdictional Magistrate (175(3))',
        statutoryRef: 'BNSS, 2023 — Secs. 173(1), 173(2), 173(4) & 175(3)',
        officialUrl: 'https://indiacode.gov.in/handle/123456789/568091',
        helplineCode: '112',
        documentsChecklistKn: ['ದಿನಾಂಕ-ಸಮಯ ಸಹಿತ ಸಹಿ ಮಾಡಿದ ಲಿಖಿತ ದೂರು', 'ಗಾಯವಾಗಿದ್ದರೆ ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆ MLC ವರದಿ', 'ಫೋಟೋ / ವೀಡಿಯೋ / CCTV / BSA Sec. 63 ಹ್ಯಾಶ್', 'SP ಗೆ ಕಳುಹಿಸಿದ RPAD ಅಂಚೆ ರಶೀದಿ'],
        documentsChecklistEn: ['Signed chronological written complaint', 'Hospital MLC report (if physical injury)', 'Photos / CCTV / digital evidence with BSA Sec. 63 hash', 'Postal receipt for SP/DCP escalation'],
        freeAidNoteKn,
        freeAidNoteEn,
        action: { kind: 'wizard', id: 'police-bnss' },
        actionLabelKn: 'ಪೊಲೀಸ್ / SP ದೂರು ಕರಡು ರಚಿಸಿ',
        actionLabelEn: 'Draft Police / SP Complaint'
      };

    case 'consumer-ecommerce':
      return {
        domain: input.domain,
        complexityKn: 'ಸರಳ / ಸ್ವಯಂ ಸಲ್ಲಿಕೆ ಸಾಧ್ಯ',
        complexityEn: 'Simple / Self-Filing Possible',
        advocateNeededKn: 'ಗ್ರಾಹಕ ಆಯೋಗದಲ್ಲಿ (e-Jagriti) ನಾಗರಿಕರು ವಕೀಲರಿಲ್ಲದೆ ಸ್ವತಃ ದೂರು ಸಲ್ಲಿಸಿ ವಾದಿಸಬಹುದು (₹5 ಲಕ್ಷದವರೆಗೆ ಶುಲ್ಕ ₹0). ಹೆಚ್ಚಿನ ಮೊತ್ತದ ಅಥವಾ ಸಂಕೀರ್ಣ ವೈದ್ಯಕೀಯ/ರಿಯಲ್ ಎಸ್ಟೇಟ್ ದೂರುಗಳಿಗೆ ವಕೀಲರ ನೆರವು ಉಪಯುಕ್ತ.',
        advocateNeededEn: 'Consumers can file and appear in person on e-Jagriti without a lawyer (₹0 fee up to ₹5 lakh). Complex medical or high-value builder claims benefit from counsel.',
        primaryForumKn: '1915 ಗ್ರಾಹಕ ಸಹಾಯವಾಣಿ → e-Jagriti ಜಿಲ್ಲಾ / ರಾಜ್ಯ / ರಾಷ್ಟ್ರೀಯ ಗ್ರಾಹಕ ಆಯೋಗ',
        primaryForumEn: '1915 National Consumer Helpline → e-Jagriti District / State / National Commission',
        statutoryRef: 'Consumer Protection Act, 2019 — Secs. 34, 35 & 69; Jurisdiction Rules, 2021',
        officialUrl: 'https://e-jagriti.gov.in',
        helplineCode: '1915',
        documentsChecklistKn: ['ತೆರಿಗೆ ಬಿಲ್ / Tax Invoice & ಪಾವತಿ ರಶೀದಿ', 'ವಾರಂಟಿ ಕಾರ್ಡ್ / ಸೇವಾ ಒಪ್ಪಂದ', 'ಕಂಪನಿಗೆ ಕಳುಹಿಸಿದ ದೂರು ಇಮೇಲ್ / ಲೀಗಲ್ ನೋಟಿಸ್', 'ದೋಷದ ಫೋಟೋ / ವೀಡಿಯೋ & ಸತ್ಯಾಪನ ಅಫಿಡವಿಟ್'],
        documentsChecklistEn: ['Tax Invoice & UPI/Bank payment proof', 'Warranty card / service terms', 'Prior written notice / support ticket emails', 'Defect photos/videos & verification affidavit'],
        freeAidNoteKn,
        freeAidNoteEn,
        action: { kind: 'wizard', id: 'consumer' },
        actionLabelKn: 'ಗ್ರಾಹಕ ದೂರು ಕರಡು ರಚಿಸಿ',
        actionLabelEn: 'Draft Consumer Complaint'
      };

    case 'cheque-bounce-138':
      return {
        domain: input.domain,
        complexityKn: 'ಜಟಿಲ (ನೋಂದಾಯಿತ ವಕೀಲರ ಅಗತ್ಯ)',
        complexityEn: 'Complex (Enrolled Advocate Advised)',
        advocateNeededKn: '30 ದಿನಗಳೊಳಗೆ ನೋಟಿಸ್ ಸಿದ್ಧಪಡಿಸಿ ಕಳುಹಿಸಲು ಈ ವೇದಿಕೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ; ಆದರೆ 15 ದಿನಗಳ ನಂತರ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ನ್ಯಾಯಾಲಯದಲ್ಲಿ Sec. 138 ಕ್ರಿಮಿನಲ್ ದೂರು ನಡೆಸಲು ನೋಂದಾಯಿತ ವಕೀಲರು ಅಗತ್ಯ.',
        advocateNeededEn: 'Drafting the 30-day demand notice can start here, but filing and prosecuting the Sec. 138 criminal complaint before the Magistrate requires an enrolled advocate.',
        primaryForumKn: 'RPAD 15-ದಿನ ನೋಟಿಸ್ → ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಶಾಖೆ ವ್ಯಾಪ್ತಿಯ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ನ್ಯಾಯಾಲಯ (Sec. 142)',
        primaryForumEn: 'RPAD 15-Day Notice → Magistrate Court of Payee’s Bank Branch (Sec. 142)',
        statutoryRef: 'Negotiable Instruments Act, 1881 — Secs. 138, 139, 141 & 142',
        officialUrl: 'https://indiacode.gov.in/handle/123456789/548923',
        helplineCode: '15100',
        documentsChecklistKn: ['ಮೂಲ ಅಮಾನ್ಯಗೊಂಡ ಚೆಕ್ (Original Cheque)', 'ಬ್ಯಾಂಕ್ ಸಹಿ/ಮುದ್ರೆ ಇರುವ ಮೂಲ ರಿಟರ್ನ್ ಮೆಮೊ', 'ಸಾಲ/ಬಿಲ್/ಒಪ್ಪಂದದ ದಾಖಲೆ', '30 ದಿನಗಳೊಳಗೆ ಕಳುಹಿಸಿದ RPAD ನೋಟಿಸ್ & ಟ್ರ್ಯಾಕಿಂಗ್ ರಶೀದಿ'],
        documentsChecklistEn: ['Original dishonoured cheque', 'Original stamped Bank Return Memo', 'Underlying loan/invoice/agreement proof', 'RPAD notice dispatch receipt & India Post delivery proof'],
        freeAidNoteKn,
        freeAidNoteEn,
        action: { kind: 'wizard', id: 'cheque-138' },
        actionLabelKn: 'Sec. 138 ನೋಟಿಸ್ ಕರಡು ರಚಿಸಿ',
        actionLabelEn: 'Draft Sec. 138 Notice'
      };

    case 'property-pauti-mutation':
      return {
        domain: input.domain,
        complexityKn: 'ಜಟಿಲ (ನೋಂದಾಯಿತ ವಕೀಲರ ಅಗತ್ಯ)',
        complexityEn: 'Complex (Enrolled Advocate Advised)',
        advocateNeededKn: 'ಪಹಣಿ/EC ಪರಿಶೀಲನೆ ಮತ್ತು ವಿವಾದವಿಲ್ಲದ ಪೌತಿ ಖಾತಾ ಅರ್ಜಿಯನ್ನು ನೀವೇ ಸಲ್ಲಿಸಬಹುದು. ಆದರೆ ಆಸ್ತಿ ಖರೀದಿ Title Verification, ತಕರಾರು ಮ್ಯುಟೇಷನ್ (AC ಮೇಲ್ಮನವಿ) ಅಥವಾ ಸಿವಿಲ್ ದಾವೆಗೆ ಆಸ್ತಿ ವಕೀಲರು ಕಡ್ಡಾಯ.',
        advocateNeededEn: 'You can inspect RTC/EC and apply for undisputed Pauti Khata directly. Title verification before purchase, disputed mutation appeals (AC), or civil title suits require a property advocate.',
        primaryForumKn: 'ನಾಡಕಚೇರಿ / ತಹಶೀಲ್ದಾರ್ (ಭೂಮಿ) → AC ಮೇಲ್ಮನವಿ (60 ದಿನ, Sec. 136(2)) / K-RERA / ಸಿವಿಲ್ ಕೋರ್ಟ್',
        primaryForumEn: 'Nadakacheri / Tahsildar (Bhoomi) → AC Appeal (60 days, Sec. 136(2)) / K-RERA / Civil Court',
        statutoryRef: 'Karnataka Land Revenue Act, 1964 — Secs. 128, 129, 136; RERA, 2016',
        officialUrl: 'https://landrecords.karnataka.gov.in',
        helplineCode: '1902',
        documentsChecklistKn: ['ಇತ್ತೀಚಿನ ಪಹಣಿ (RTC), ಮ್ಯುಟೇಷನ್ (MR) & 30 ವರ್ಷದ Kaveri EC', 'ನೋಂದಾಯಿತ ಕ್ರಯ/ದಾನ/ವಿಭಾಗ ಪತ್ರ ಅಥವಾ ಮರಣ ಪ್ರಮಾಣಪತ್ರ + ವಂಶವೃಕ್ಷ', 'BBMP/ULB Final e-Khata ಅಥವಾ ಗ್ರಾ.ಪಂ. e-Swathu (Form 9/11B)', 'DC Conversion & ಲೇಔಟ್ ಅನುಮೋದನೆ (ಕೃಷಿಯೇತರ ನಿವೇಶನಕ್ಕೆ)'],
        documentsChecklistEn: ['Latest RTC, Mutation Register (MR) & 30-year Kaveri EC', 'Registered deed OR Death Certificate + Nadakacheri Family Tree', 'Final e-Khata / e-Swathu (Form 9 & 11B)', 'DC Conversion & layout approval (if non-agricultural site)'],
        freeAidNoteKn,
        freeAidNoteEn,
        action: { kind: 'kit', id: 'ka-property' },
        actionLabelKn: 'ಕರ್ನಾಟಕ ಆಸ್ತಿ ಡಿಕೋಡರ್ ತೆರೆಯಿರಿ',
        actionLabelEn: 'Open Karnataka Property Decoder'
      };

    case 'rental-deposit':
      return {
        domain: input.domain,
        complexityKn: 'ಮಧ್ಯಮ (ದಾಖಲೆ & ನೋಟಿಸ್ ಅಗತ್ಯ)',
        complexityEn: 'Moderate (Notice & Records Key)',
        advocateNeededKn: '11-ತಿಂಗಳ ಒಪ್ಪಂದ, ಲಿಖಿತ ಠೇವಣಿ ಬೇಡಿಕೆ ನೋಟಿಸ್ ಮತ್ತು ಲೋಕ ಅದಾಲತ್ ಮಧ್ಯಸ್ಥಿಕೆ ನೀವೇ ಆರಂಭಿಸಬಹುದು. ಠೇವಣಿ ಮರಳಿಸದೆ ಸಿವಿಲ್ ವಸೂಲಾತಿ ದಾವೆ ಹೂಡಬೇಕಾದರೆ ವಕೀಲರ ನೆರವು ಬೇಕು.',
        advocateNeededEn: 'You can draft an 11-month agreement, send a written deposit demand, and try Lok Adalat yourself. Filing a civil money recovery suit requires an enrolled advocate.',
        primaryForumKn: 'ಲಿಖಿತ ಬೇಡಿಕೆ ನೋಟಿಸ್ → ಲೋಕ ಅದಾಲತ್ (Pre-Litigation) → ಸಿವಿಲ್ ನ್ಯಾಯಾಲಯ',
        primaryForumEn: 'Written Demand Notice → Pre-Litigation Lok Adalat → Civil Court',
        statutoryRef: 'Transfer of Property Act, 1882 — Secs. 106–108; KA Stamp Act Art. 30',
        officialUrl: 'https://kaveri.karnataka.gov.in',
        helplineCode: '15100',
        documentsChecklistKn: ['ಸಹಿ ಮಾಡಿದ ಬಾಡಿಗೆ ಒಪ್ಪಂದದ ಪ್ರತಿ', 'ಠೇವಣಿ & ಬಾಡಿಗೆ ಪಾವತಿಸಿದ ಬ್ಯಾಂಕ್/UPI UTR ವಿವರ', 'ಮನೆ ಪ್ರವೇಶ ಮತ್ತು ಖಾಲಿ ಮಾಡಿದ ದಿನದ ಫೋಟೋ/ವೀಡಿಯೋ', 'ಖಾಲಿ ಮಾಡುವ ನೋಟಿಸ್ & ಕೀಲಿ ಹಸ್ತಾಂತರದ ವಾಟ್ಸಾಪ್/ಇಮೇಲ್'],
        documentsChecklistEn: ['Signed Rental Agreement copy', 'Bank/UPI UTR proof of deposit & rent payments', 'Move-in and move-out timestamped photos/videos', 'Written vacating notice & key handover confirmation'],
        freeAidNoteKn,
        freeAidNoteEn,
        action: { kind: 'wizard', id: 'rental-11m' },
        actionLabelKn: '11-ತಿಂಗಳ ಬಾಡಿಗೆ ಒಪ್ಪಂದ ರಚಿಸಿ',
        actionLabelEn: 'Draft 11-Month Rental Agreement'
      };

    case 'women-family-dv':
      return {
        domain: input.domain,
        complexityKn: 'ಜಟಿಲ (ನೋಂದಾಯಿತ ವಕೀಲರ ಅಗತ್ಯ)',
        complexityEn: 'Complex (Enrolled Advocate Advised)',
        advocateNeededKn: 'ತುರ್ತು ರಕ್ಷಣೆಗೆ 181 (ಸಖಿ ಕೇಂದ್ರ) ಮತ್ತು ರಕ್ಷಣಾಧಿಕಾರಿ (Protection Officer) ಉಚಿತ ನೆರವು ನೀಡುತ್ತಾರೆ. ನ್ಯಾಯಾಲಯದಲ್ಲಿ PWDVA / ಜೀವನಾಂಶ (BNSS 144) ಪ್ರಕರಣಕ್ಕೆ ಮಹಿಳೆಯರಿಗೆ DLSA (15100) ಮೂಲಕ ಆದಾಯ ಮಿತಿಯಿಲ್ಲದೆ ಉಚಿತ ವಕೀಲರು ಸಿಗುತ್ತಾರೆ.',
        advocateNeededEn: '181 (Sakhi OSC) & Protection Officers provide immediate free DIR assistance. Women qualify for a 100% free DLSA Panel Advocate (15100) irrespective of income under LSA Act Sec. 12(c).',
        primaryForumKn: '181 ಸಖಿ ಒನ್-ಸ್ಟಾಪ್ ಕೇಂದ್ರ / ರಕ್ಷಣಾಧಿಕಾರಿ (DIR) → ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ / ಕೌಟುಂಬಿಕ ನ್ಯಾಯಾಲಯ',
        primaryForumEn: '181 Sakhi One Stop Centre / Protection Officer (DIR) → Magistrate / Family Court',
        statutoryRef: 'PWDVA, 2005 — Secs. 12, 18–23; BNSS Sec. 144; LSA Act Sec. 12(c)',
        officialUrl: 'https://karnataka.nalsa.gov.in/',
        helplineCode: '181',
        documentsChecklistKn: ['ಮದುವೆ ಪ್ರಮಾಣಪತ್ರ / ಫೋಟೋ & ಗುರುತಿನ ಚೀಟಿ', 'ಹಿಂಸೆಯ ವೈದ್ಯಕೀಯ ವರದಿ / ಫೋಟೋ / ವಾಟ್ಸಾಪ್ ಸಂದೇಶ', 'Rajnesh v. Neha ಆದಾಯ-ವೆಚ್ಚ ವಿವರ & ಮಕ್ಕಳ ಶಾಲಾ/ವೈದ್ಯಕೀಯ ರಶೀದಿ', 'ರಕ್ಷಣಾಧಿಕಾರಿ ಸಿದ್ಧಪಡಿಸಿದ DIR ಪ್ರತಿ'],
        documentsChecklistEn: ['Marriage certificate / photos & ID proof', 'Medical reports, photos, messages documenting abuse', 'Rajnesh v. Neha monthly expenses & 3-year bank/ITR records', 'Domestic Incident Report (DIR) copy'],
        freeAidNoteKn,
        freeAidNoteEn,
        action: { kind: 'tool', id: 'calculators' },
        actionLabelKn: 'ಜೀವನಾಂಶ ವರ್ಕ್‌ಶೀಟ್ ತೆರೆಯಿರಿ',
        actionLabelEn: 'Open Maintenance Worksheet'
      };

    case 'senior-citizen-mwpsc':
      return {
        domain: input.domain,
        complexityKn: 'ಸರಳ / ಸ್ವಯಂ ಸಲ್ಲಿಕೆ ಸಾಧ್ಯ',
        complexityEn: 'Simple / Self-Filing Possible',
        advocateNeededKn: 'MWPSC ಕಾಯ್ದೆ ಕಲಂ 17 ರ ಪ್ರಕಾರ AC ಟ್ರಿಬ್ಯುನಲ್‌ನಲ್ಲಿ ವಕೀಲರ ಹಾಜರಾತಿ ಇಲ್ಲ — ಹಿರಿಯ ನಾಗರಿಕರು ಸ್ವತಃ ಅಥವಾ NGO ಮೂಲಕ ಉಚಿತವಾಗಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು. ₹10,000 ಮೀರಿದ ಜೀವನಾಂಶಕ್ಕೆ BNSS 144 ಕೋರ್ಟ್‌ಗೆ ವಕೀಲರು ಅಗತ್ಯ.',
        advocateNeededEn: 'Under Sec. 17 MWPSC Act, lawyers do not represent parties before the AC Tribunal—seniors file directly without court fee. Claims above ₹10,000/month under BNSS Sec. 144 need counsel.',
        primaryForumKn: 'ಉಪ-ವಿಭಾಗಾಧಿಕಾರಿ (AC) ಹಿರಿಯ ನಾಗರಿಕರ ನ್ಯಾಯಾಧಿಕರಣ (90 ದಿನ ಇತ್ಯರ್ಥ) • ಸಹಾಯವಾಣಿ 14567',
        primaryForumEn: 'Assistant Commissioner (AC) Maintenance Tribunal (90-day process) • Elderline 14567',
        statutoryRef: 'MWPSC Act, 2007 — Secs. 4, 5, 9(2), 16, 17 & 23',
        officialUrl: 'https://socialjustice.gov.in',
        helplineCode: '14567',
        documentsChecklistKn: ['ವಯಸ್ಸಿನ ಪುರಾವೆ (ಆಧಾರ್ / ಹಿರಿಯ ನಾಗರಿಕರ ಕಾರ್ಡ್)', 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್ & ವೈದ್ಯಕೀಯ ಬಿಲ್‌ಗಳು', 'ಮಕ್ಕಳ/ಎದುರುದಾರರ ವಿಳಾಸ ವಿವರ', 'Sec. 23 ಕೇಳುತ್ತಿದ್ದರೆ 2007ರ ನಂತರದ ದಾನಪತ್ರದ ಪ್ರತಿ'],
        documentsChecklistEn: ['Age proof (Aadhaar / Senior Citizen Card)', 'Bank passbook & ongoing medical bills', 'Address details of children/relatives', 'Copy of post-2007 gift/transfer deed (if seeking Sec. 23)'],
        freeAidNoteKn,
        freeAidNoteEn,
        action: { kind: 'wizard', id: 'senior-citizen' },
        actionLabelKn: 'ಹಿರಿಯ ನಾಗರಿಕರ ಅರ್ಜಿ ರಚಿಸಿ',
        actionLabelEn: 'Draft Senior Citizen Petition'
      };

    case 'labour-pf-gratuity':
      return {
        domain: input.domain,
        complexityKn: 'ಮಧ್ಯಮ (ದಾಖಲೆ & ನೋಟಿಸ್ ಅಗತ್ಯ)',
        complexityEn: 'Moderate (Notice & Records Key)',
        advocateNeededKn: 'EPFiGMS (PF ದೂರು), Samadhan ಪೋರ್ಟಲ್ ಮತ್ತು ಕಾರ್ಮಿಕ ಆಯುಕ್ತರ ಕಚೇರಿ ದೂರನ್ನು ನೀವೇ ಸಲ್ಲಿಸಬಹುದು. ಕೈಗಾರಿಕಾ ಕಾರ್ಮಿಕರು LSA Act Sec. 12(f) ಅಡಿ DLSA ಉಚಿತ ವಕೀಲರಿಗೆ ಅರ್ಹರು.',
        advocateNeededEn: 'You can directly file on EPFiGMS (PF), Samadhan portal, or before the Controlling Authority for Gratuity. Industrial workmen qualify for free DLSA legal aid under Sec. 12(f).',
        primaryForumKn: 'Samadhan / EPFiGMS ಪೋರ್ಟಲ್ → ಸಹಾಯಕ ಕಾರ್ಮಿಕ ಆಯುಕ್ತರು (ALC) / ಗ್ರ್ಯಾಚುಟಿ ನಿಯಂತ್ರಣ ಪ್ರಾಧಿಕಾರ',
        primaryForumEn: 'Samadhan / EPFiGMS Portal → Assistant Labour Commissioner / Controlling Authority',
        statutoryRef: 'Code on Wages 2019 & Code on Social Security 2020 (In force Nov 2025; Central Rules May 2026)',
        officialUrl: 'https://labour.gov.in',
        helplineCode: '15100',
        documentsChecklistKn: ['ನೇಮಕಾತಿ ಪತ್ರ (Appointment Letter) & Relieving Letter', 'ಕೊನೆಯ 6 ತಿಂಗಳ ವೇತನ ಚೀಟಿ & ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್', 'UAN ಸಂಖ್ಯೆ, PF ಪಾಸ್‌ಬುಕ್ / ESI ಕಾರ್ಡ್', 'HR ಗೆ ಕಳುಹಿಸಿದ ಬಾಕಿ ವೇತನ/ಗ್ರ್ಯಾಚುಟಿ ಇಮೇಲ್'],
        documentsChecklistEn: ['Appointment Letter & Relieving/Experience Letter', 'Last 6 months payslips & salary bank statements', 'UAN number, EPF Passbook / ESIC card', 'Written demand email sent to HR/Employer'],
        freeAidNoteKn,
        freeAidNoteEn,
        action: { kind: 'tool', id: 'calculators' },
        actionLabelKn: 'ಗ್ರ್ಯಾಚುಟಿ ಕ್ಯಾಲ್ಕುಲೇಟರ್ ತೆರೆಯಿರಿ',
        actionLabelEn: 'Open Gratuity Calculator'
      };

    case 'rti-govt-delay':
    default:
      return {
        domain: 'rti-govt-delay',
        complexityKn: 'ಸರಳ / ಸ್ವಯಂ ಸಲ್ಲಿಕೆ ಸಾಧ್ಯ',
        complexityEn: 'Simple / Self-Filing Possible',
        advocateNeededKn: 'RTI ಅರ್ಜಿ, ಪ್ರಥಮ ಮೇಲ್ಮನವಿ (19(1)) ಮತ್ತು KSIC/CIC ದ್ವಿತೀಯ ಮೇಲ್ಮನವಿ (19(3)) ಗೆ ವಕೀಲರ ಅಗತ್ಯವೇ ಇಲ್ಲ — ಸಾಮಾನ್ಯ ನಾಗರಿಕರು ₹10 ಶುಲ್ಕದಲ್ಲಿ (BPL ಉಚಿತ) ಸ್ವತಃ ಸಲ್ಲಿಸಬಹುದು.',
        advocateNeededEn: 'No advocate is required for RTI Applications, First Appeals, or KSIC/CIC Second Appeals—citizens file directly for ₹10 (BPL exempt).',
        primaryForumKn: 'PIO (30 ದಿನ) → FAA ಪ್ರಥಮ ಮೇಲ್ಮನವಿ (30 ದಿನ) → KSIC / CIC ದ್ವಿತೀಯ ಮೇಲ್ಮನವಿ (90 ದಿನ)',
        primaryForumEn: 'PIO (30 days) → FAA First Appeal (30 days) → KSIC / CIC Second Appeal (90 days)',
        statutoryRef: 'Right to Information Act, 2005 — Secs. 6, 7, 19(1), 19(3) & 20',
        officialUrl: 'https://rtionline.karnataka.gov.in',
        helplineCode: '1902',
        documentsChecklistKn: ['ಸ್ಪಷ್ಟ ಪಾಯಿಂಟ್-ವಾರು RTI ಅರ್ಜಿ ("ಏಕೆ" ಬದಲು ದಾಖಲೆ ಪ್ರತಿ ಕೇಳಿ)', '₹10 IPO / ಆನ್‌ಲೈನ್ ಪಾವತಿ ರಶೀದಿ ಅಥವಾ BPL ಕಾರ್ಡ್ ಪ್ರತಿ', 'RPAD / Speed Post ರಶೀದಿ & ಸ್ವೀಕೃತಿ', 'ಹಿಂದಿನ PIO/FAA ಉತ್ತರಗಳ ಸ್ವಯಂ-ದೃಢೀಕೃತ ಪ್ರತಿ (ಮೇಲ್ಮನವಿಗೆ)'],
        documentsChecklistEn: ['Point-wise RTI seeking specific records (avoid "Why" questions)', '₹10 IPO / online receipt OR BPL card copy', 'Speed Post / RPAD dispatch & tracking receipt', 'Self-attested copies of prior RTI & PIO/FAA replies (for appeals)'],
        freeAidNoteKn,
        freeAidNoteEn,
        action: { kind: 'wizard', id: 'rti' },
        actionLabelKn: 'RTI ಅರ್ಜಿ / ಮೇಲ್ಮನವಿ ರಚಿಸಿ',
        actionLabelEn: 'Draft RTI / Appeal'
      };
  }
}