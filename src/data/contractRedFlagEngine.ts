export type ContractDomain = 'auto' | 'rental' | 'property' | 'employment';
export type ContractVerdict = 'empty' | 'high-risk' | 'moderate-risk' | 'low-risk';

export interface ContractRedFlag {
  id: string;
  domain: 'rental' | 'property' | 'employment' | 'general';
  severity: 'high' | 'medium';
  titleKn: string;
  titleEn: string;
  issueKn: string;
  issueEn: string;
  saferClauseKn: string;
  saferClauseEn: string;
  citation: string;
}

export interface ContractScanResult {
  detectedDomain: Exclude<ContractDomain, 'auto'> | 'general';
  domainLabelKn: string;
  domainLabelEn: string;
  verdict: ContractVerdict;
  riskScore: number;
  highCount: number;
  mediumCount: number;
  safeClausesFound: number;
  flags: ContractRedFlag[];
  negotiationTipsKn: string[];
  negotiationTipsEn: string[];
}

interface ContractRule extends ContractRedFlag {
  weight: number;
  pattern: RegExp;
}

const CONTRACT_RULES: ContractRule[] = [
  // --- RENTAL / LEASE RED FLAGS ---
  {
    id: 'rent-deposit-forfeit',
    domain: 'rental',
    severity: 'high',
    weight: 25,
    pattern: /(forfeit\s+(the\s+)?(entire|full|whole)?\s*(security\s+)?deposit|non-refundable\s+deposit|deduct\s+arbitrarily|ಠೇವಣಿ\s*(ಮುಟ್ಟುಗೋಲು|ಮರುಪಾವತಿ\s*ಇಲ್ಲ))/i,
    titleKn: 'ಠೇವಣಿ ಸಂಪೂರ್ಣ ಮುಟ್ಟುಗೋಲು / ಮರುಪಾವತಿ ನಿರಾಕರಣೆ',
    titleEn: 'Unfair Security Deposit Forfeiture',
    issueKn: 'ಬಾಡಿಗೆ ಠೇವಣಿಯನ್ನು ಕಾರಣವಿಲ್ಲದೆ ಸಂಪೂರ್ಣ ಮುಟ್ಟುಗೋಲು ಹಾಕಿಕೊಳ್ಳುವ ಅಥವಾ "Non-refundable" ಷರತ್ತು ಬಾಡಿಗೆದಾರರಿಗೆ ಅಪಾಯಕಾರಿ.',
    issueEn: 'Blanket forfeiture or non-refundable security deposit clauses leave tenants exposed to arbitrary deductions.',
    saferClauseKn: 'ಸುರಕ್ಷಿತ ಷರತ್ತು: "ನೈಜ ಹಾನಿ ಬಿಲ್ ತೋರಿಸಿ ಮಾತ್ರ ಕಡಿತಗೊಳಿಸಿ, ಮನೆ ಖಾಲಿ ಮಾಡಿದ 15 ದಿನಗಳಲ್ಲಿ ಉಳಿದ ಠೇವಣಿ ಮರುಪಾವತಿಸಬೇಕು."',
    saferClauseEn: 'Safer clause: “Refund deposit within 15 days of handover; deductions only against actual itemized damage bills.”',
    citation: 'Indian Contract Act Sec. 74 & Model Tenancy Norms'
  },
  {
    id: 'rent-utility-cut',
    domain: 'rental',
    severity: 'high',
    weight: 28,
    pattern: /(disconnect\s+(water|electricity|power)|cut\s+(off\s+)?(water|electricity)|forcibl[ye]\s+evict|lock\s+the\s+premises|ನೀರು.*ವಿದ್ಯುತ್\s*ಕಡಿತ|ಬಲವಂತವಾಗಿ\s*ಖಾಲಿ)/i,
    titleKn: 'ನೀರು/ವಿದ್ಯುತ್ ಕಡಿತ ಅಥವಾ ಬಲವಂತದ ಉಚ್ಚಾಟನೆ',
    titleEn: 'Illegal Utility Cutoff or Forcible Eviction',
    issueKn: 'ಬಾಡಿಗೆ ಬಾಕಿ ಇದ್ದರೂ ನೀರು/ವಿದ್ಯುತ್ ಕಡಿತಗೊಳಿಸುವುದು ಅಥವಾ ಬೀಗ ಹಾಕುವುದು ಕರ್ನಾಟಕ ಬಾಡಿಗೆ ಕಾಯ್ದೆ ಅಡಿಯಲ್ಲಿ ಕಾನೂನುಬಾಹಿರ.',
    issueEn: 'Cutting essential supplies (water/electricity) or locking out a tenant without court due process is illegal.',
    saferClauseKn: 'ಸುರಕ್ಷಿತ ಷರತ್ತು: ಈ ಷರತ್ತನ್ನು ಸಂಪೂರ್ಣ ತೆಗೆದುಹಾಕಿ, ಕಾನೂನುಬದ್ಧ ನೋಟಿಸ್ ಮೂಲಕ ಮಾತ್ರ ವಿವಾದ ಇತ್ಯರ್ಥಪಡಿಸಬೇಕು.',
    saferClauseEn: 'Safer clause: Delete entirely; eviction or breach remedies must follow written notice and due process of law.',
    citation: 'Karnataka Rent Act — Sec. 49 & TPA'
  },
  {
    id: 'rent-unregistered-long',
    domain: 'rental',
    severity: 'medium',
    weight: 18,
    pattern: /((\b1[2-9]|\b[2-9]\d)\s*months?\s*(lease|tenancy|rental)|2\s*years?\s*lease|3\s*years?\s*lease|24\s*ತಿಂಗಳ\s*ಬಾಡಿಗೆ|12\s*ತಿಂಗಳಿಗಿಂತ\s*ಹೆಚ್ಚು)[\s\S]{0,80}(not\s+registered|unregistered|notarized|ನೋಂದಣಿ\s*ಇಲ್ಲ)/i,
    titleKn: '11 ತಿಂಗಳಿಗಿಂತ ಹೆಚ್ಚಿನ ನೋಂದಣಿಯಾಗದ ಬಾಡಿಗೆ ಕರಾರು',
    titleEn: 'Unregistered Lease Exceeding 11 Months',
    issueKn: '12 ತಿಂಗಳು ಅಥವಾ ಅದಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಅವಧಿಯ ಬಾಡಿಗೆ ಒಪ್ಪಂದವನ್ನು ಸಬ್-ರಿಜಿಸ್ಟ್ರಾರ್ ಕಚೇರಿಯಲ್ಲಿ ನೋಂದಣಿ ಮಾಡಿಸದಿದ್ದರೆ ಕೋರ್ಟ್‌ನಲ್ಲಿ ಸಾಕ್ಷ್ಯವಾಗಿ ಮಾನ್ಯವಾಗುವುದಿಲ್ಲ.',
    issueEn: 'A lease of 12 months or longer must be compulsorily registered; an unregistered deed is inadmissible to prove terms.',
    saferClauseKn: 'ಸುರಕ್ಷಿತ ಷರತ್ತು: ಒಪ್ಪಂದವನ್ನು 11 ತಿಂಗಳಿಗೆ ಸೀಮಿತಗೊಳಿಸಿ ಅಥವಾ ಸಬ್-ರಿಜಿಸ್ಟ್ರಾರ್ ಕಚೇರಿಯಲ್ಲಿ ನೋಂದಣಿ ಮಾಡಿಸಿ.',
    saferClauseEn: 'Safer clause: Keep unregistered rental agreements to 11 months, or register leases of 12+ months.',
    citation: 'Registration Act Sec. 17(1)(d) & TPA Sec. 107'
  },
  {
    id: 'rent-high-escalation',
    domain: 'rental',
    severity: 'medium',
    weight: 16,
    pattern: /((\b1[5-9]|\b[2-9]\d)\s*%\s*(annual|yearly|hike|increase|escalation)|increase\s+rent\s+at\s+any\s+time|sole\s+discretion\s+to\s+increase\s+rent|(15|20|25)%\s*ಬಾಡಿಗೆ\s*ಹೆಚ್ಚಳ)/i,
    titleKn: 'ಅತಿರೇಕದ ಅಥವಾ ಏಕಪಕ್ಷೀಯ ಬಾಡಿಗೆ ಏರಿಕೆ',
    titleEn: 'Excessive or Unilateral Rent Escalation',
    issueKn: 'ವಾರ್ಷಿಕ 15%+ ಬಾಡಿಗೆ ಏರಿಕೆ ಅಥವಾ ಮಾಲೀಕರ ಇಚ್ಛೆಯಂತೆ ಯಾವಾಗ ಬೇಕಾದರೂ ಬಾಡಿಗೆ ಹೆಚ್ಚಿಸುವ ಷರತ್ತು ಆರ್ಥಿಕ ಹೊರೆಯಾಗುತ್ತದೆ.',
    issueEn: 'Annual hikes of 15%+ or unilateral mid-term rent increases expose the tenant to sudden cost jumps.',
    saferClauseKn: 'ಸುರಕ್ಷಿತ ಷರತ್ತು: "ನವೀಕರಣದ ವೇಳೆ ಪರಸ್ಪರ ಒಪ್ಪಿಗೆಯೊಂದಿಗೆ ಗರಿಷ್ಠ 5%–7% ವಾರ್ಷಿಕ ಬಾಡಿಗೆ ಹೆಚ್ಚಳ."',
    saferClauseEn: 'Safer clause: “Cap annual renewal escalation at 5%–7% by mutual written consent.”',
    citation: 'Fair Rental Practice (Bengaluru / Karnataka)'
  },
  {
    id: 'rent-zero-notice-entry',
    domain: 'rental',
    severity: 'medium',
    weight: 15,
    pattern: /(enter\s+(the\s+)?premises\s+at\s+any\s+time\s+without\s+(prior\s+)?notice|vacate\s+immediately\s+without\s+notice|ಯಾವುದೇ\s*ಮುನ್ಸೂಚನೆ\s*ಇಲ್ಲದೆ\s*(ಪ್ರವೇಶ|ಖಾಲಿ))/i,
    titleKn: 'ಮುನ್ಸೂಚನೆ ಇಲ್ಲದೆ ಪ್ರವೇಶ ಅಥವಾ ತಕ್ಷಣ ಖಾಲಿ ಮಾಡುವ ಷರತ್ತು',
    titleEn: 'Zero-Notice Entry or Immediate Eviction Clause',
    issueKn: 'ಮುನ್ಸೂಚನೆ ಇಲ್ಲದೆ ಮನೆಗೆ ಪ್ರವೇಶಿಸುವುದು ಖಾಸಗಿತನದ ಉಲ್ಲಂಘನೆ; ಕನಿಷ್ಠ 1–2 ತಿಂಗಳ ಪರಸ್ಪರ ನೋಟಿಸ್ ಅವಧಿ ಇರಬೇಕು.',
    issueEn: 'Unannounced entry violates quiet enjoyment; termination should require mutual written notice.',
    saferClauseKn: 'ಸುರಕ್ಷಿತ ಷರತ್ತು: "ಪರಿಶೀಲನೆಗೆ ಕನಿಷ್ಠ 24 ಗಂಟೆ ಮುನ್ಸೂಚನೆ ಹಾಗೂ ಖಾಲಿ ಮಾಡಲು ಉಭಯ ಪಕ್ಷಗಳಿಗೆ 1–2 ತಿಂಗಳ ಲಿಖಿತ ನೋಟಿಸ್."',
    saferClauseEn: 'Safer clause: “Require 24-hour advance notice for inspection and mutual 1–2 month written notice to vacate.”',
    citation: 'Transfer of Property Act — Sec. 106 & 108'
  },

  // --- PROPERTY / SALE AGREEMENT RED FLAGS ---
  {
    id: 'prop-gpa-notary',
    domain: 'property',
    severity: 'high',
    weight: 35,
    pattern: /(transfer\s+(ownership|title)\s+via\s+(gpa|general\s+power\s+of\s+attorney|notarized)|notarized\s+sale\s+agreement\s+shall\s+confer\s+ownership|ಜಿಪಿಎ\s*ಮೂಲಕ\s*ಮಾಲೀಕತ್ವ|ನೋಟರಿ\s*ಕ್ರಯ)/i,
    titleKn: 'ನೋಂದಾಯಿತ ಕ್ರಯಪತ್ರವಿಲ್ಲದೆ GPA / ನೋಟರಿ ಮೂಲಕ ಮಾಲೀಕತ್ವ',
    titleEn: 'Invalid Title Transfer via GPA / Notarized Agreement',
    issueKn: 'ಸುಪ್ರೀಂ ಕೋರ್ಟ್‌ನ Suraj Lamp (2011) ತೀರ್ಪಿನಂತೆ ಕೇವಲ GPA ಅಥವಾ ನೋಟರಿ ಒಪ್ಪಂದದಿಂದ ಸ್ಥಿರಾಸ್ತಿ ಮಾಲೀಕತ್ವ ಬರುವುದಿಲ್ಲ.',
    issueEn: 'Under Suraj Lamp (2011), GPA/Sale Agreement/Will bundles do NOT convey valid legal ownership of immovable property.',
    saferClauseKn: 'ಸುರಕ್ಷಿತ ಷರತ್ತು: "ಸಬ್-ರಿಜಿಸ್ಟ್ರಾರ್ ಕಚೇರಿಯಲ್ಲಿ ನೋಂದಾಯಿತ ಕ್ರಯಪತ್ರ (Registered Sale Deed) ಮೂಲಕವೇ ಮಾಲೀಕತ್ವ ವರ್ಗಾವಣೆ."',
    saferClauseEn: 'Safer clause: “Ownership shall pass strictly through a duly stamped Registered Sale Deed at the Sub-Registrar office.”',
    citation: 'Suraj Lamp (2011) SC & TPA Sec. 54'
  },
  {
    id: 'prop-cash-269st',
    domain: 'property',
    severity: 'high',
    weight: 28,
    pattern: /(cash\s+payment\s+of\s+(₹|rs\.?|inr)?\s*([2-9]\d{5,}|[2-9],?\d{2},?\d{3}|[2-9]\s*lakhs?)|paid\s+in\s+cash\s+above|ನಗದು\s*ರೂಪದಲ್ಲಿ\s*(₹?[2-9]\s*ಲಕ್ಷ|[2-9],00,000)|ಬಾಕಿ\s*ಹಣ\s*ನಗದು)/i,
    titleKn: '₹2 ಲಕ್ಷಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ನಗದು ಪಾವತಿ (Sec. 269ST ದಂಡದ ಅಪಾಯ)',
    titleEn: 'Cash Payment Above ₹2 Lakh (Sec. 269ST Penalty)',
    issueKn: 'ಆದಾಯ ತೆರಿಗೆ ಕಾಯ್ದೆ ಸೆಕ್ಷನ್ 269ST ಅಡಿಯಲ್ಲಿ ₹2 ಲಕ್ಷ ಅಥವಾ ಹೆಚ್ಚಿನ ನಗದು ಸ್ವೀಕರಿಸಿದರೆ 100% ದಂಡ ಬೀಳುವ ಮತ್ತು ಪಾವತಿ ಸಾಕ್ಷ್ಯ ಕಳೆದುಕೊಳ್ಳುವ ಅಪಾಯವಿದೆ.',
    issueEn: 'Receiving ₹2 lakh+ in cash violates Sec. 269ST IT Act (100% penalty) and weakens proof of sale consideration.',
    saferClauseKn: 'ಸುರಕ್ಷಿತ ಷರತ್ತು: "ಎಲ್ಲಾ ಪಾವತಿಗಳನ್ನು ಬ್ಯಾಂಕ್ RTGS/NEFT/DD/ಚೆಕ್ ಮೂಲಕವೇ ಮಾಡಿ, UTR ಸಂಖ್ಯೆಗಳನ್ನು ಒಪ್ಪಂದದಲ್ಲಿ ದಾಖಲಿಸಿ."',
    saferClauseEn: 'Safer clause: “Route 100% of consideration via RTGS/NEFT/DD/Cheque and record exact UTR/cheque numbers in the deed.”',
    citation: 'Income Tax Act, 1961 — Sec. 269ST'
  },
  {
    id: 'prop-forfeit-advance',
    domain: 'property',
    severity: 'high',
    weight: 22,
    pattern: /(forfeit\s+(the\s+)?(entire|100%|full)\s+(advance|booking|earnest)|no\s+refund\s+even\s+if\s+(loan|title|ec)\s+fails|ಮುಂಗಡ\s*ಹಣ\s*ಸಂಪೂರ್ಣ\s*ಮುಟ್ಟುಗೋಲು)/i,
    titleKn: 'ಸಂಪೂರ್ಣ ಮುಂಗಡ ಹಣ ಮುಟ್ಟುಗೋಲು (Title/Loan ವಿಫಲವಾದರೂ)',
    titleEn: 'One-Sided Forfeiture of Entire Advance Money',
    issueKn: 'ಆಸ್ತಿಯ ಟೈಟಲ್/EC ದೋಷವಿದ್ದರೂ ಅಥವಾ ಬ್ಯಾಂಕ್ ಸಾಲ ತಿರಸ್ಕೃತವಾದರೂ ಸಂಪೂರ್ಣ ಮುಂಗಡ ಹಣ ಮುಟ್ಟುಗೋಲು ಹಾಕಿಕೊಳ್ಳುವುದು ಅನ್ಯಾಯದ ಷರತ್ತು.',
    issueEn: 'Forfeiting the entire advance even when title defects emerge or bank loan fails is punitive and unfair.',
    saferClauseKn: 'ಸುರಕ್ಷಿತ ಷರತ್ತು: "ಟೈಟಲ್/EC ದೋಷ ಕಂಡುಬಂದರೆ 100% ಮುಂಗಡ ಹಣವನ್ನು 15 ದಿನಗಳಲ್ಲಿ ಬಡ್ಡಿ ಸಹಿತ ಮರುಪಾವತಿಸಬೇಕು."',
    saferClauseEn: 'Safer clause: “If title/EC defects arise or legal opinion rejects title, seller must refund 100% advance within 15 days.”',
    citation: 'Indian Contract Act — Sec. 74 & RERA'
  },
  {
    id: 'prop-no-indemnity',
    domain: 'property',
    severity: 'medium',
    weight: 18,
    pattern: /(as\s+is\s+where\s+is.*no\s+liability|buyer\s+bears\s+all\s+past\s+(litigation|tax|dues)|seller\s+not\s+responsible\s+for\s+(title|encumbrance)|ಹಿಂದಿನ\s*ವಿವಾದಗಳಿಗೆ\s*ಮಾರಾಟಗಾರರು\s*ಜವಾಬ್ದಾರರಲ್ಲ)/i,
    titleKn: 'ಮಾರಾಟಗಾರರ ಟೈಟಲ್ ಜವಾಬ್ದಾರಿ ನಿರಾಕರಣೆ (No Indemnity)',
    titleEn: 'Seller Disclaiming Title & Past Encumbrance Liability',
    issueKn: 'ಹಿಂದಿನ ಬ್ಯಾಂಕ್ ಸಾಲ, ತೆರಿಗೆ ಬಾಕಿ ಅಥವಾ ಕೋರ್ಟ್ ವಿವಾದಗಳಿಗೆ ಮಾರಾಟಗಾರರು ಜವಾಬ್ದಾರರಲ್ಲ ಎಂಬ ಷರತ್ತು ಖರೀದಿದಾರರಿಗೆ ದೊಡ್ಡ ಅಪಾಯ.',
    issueEn: 'Shifting undisclosed past loans, tax arrears, or litigation onto the buyer strips away essential title indemnity.',
    saferClauseKn: 'ಸುರಕ್ಷಿತ ಷರತ್ತು: "ನೋಂದಣಿ ದಿನಾಂಕದವರೆಗಿನ ಎಲ್ಲಾ ತೆರಿಗೆ, ಸಾಲ ಮತ್ತು ಕಾನೂನು ವಿವಾದಗಳಿಗೆ ಮಾರಾಟಗಾರರೇ ಸಂಪೂರ್ಣ ಜವಾಬ್ದಾರರು (Indemnity)."',
    saferClauseEn: 'Safer clause: “Seller indemnifies buyer against all undisclosed encumbrances, taxes, and claims up to registration date.”',
    citation: 'Transfer of Property Act — Sec. 55(1)(g) & 55(2)'
  },

  // --- EMPLOYMENT AGREEMENT RED FLAGS ---
  {
    id: 'emp-original-certs',
    domain: 'employment',
    severity: 'high',
    weight: 35,
    pattern: /(submit|deposit|surrender|retain|hold)\s+(all\s+)?(original\s+)?(educational\s+certificates|marks\s*cards|degree\s+certificates|passport)|ಮೂಲ\s*(ಅಂಕಪಟ್ಟಿ|ಪ್ರಮಾಣಪತ್ರ|ಸರ್ಟಿಫಿಕೇಟ್)\s*(ಒಪ್ಪಿಸಬೇಕು|ಇಟ್ಟುಕೊಳ್ಳ)/i,
    titleKn: 'ಮೂಲ ಶೈಕ್ಷಣಿಕ ಪ್ರಮಾಣಪತ್ರ / ಪಾಸ್‌ಪೋರ್ಟ್ ಇಟ್ಟುಕೊಳ್ಳುವ ಷರತ್ತು',
    titleEn: 'Illegal Retention of Original Certificates / Passport',
    issueKn: 'ಯಾವುದೇ ಖಾಸಗಿ ಕಂಪನಿಯು ಉದ್ಯೋಗಿಯ ಮೂಲ ಅಂಕಪಟ್ಟಿ, ಡಿಗ್ರಿ ಸರ್ಟಿಫಿಕೇಟ್ ಅಥವಾ ಪಾಸ್‌ಪೋರ್ಟ್ ಇಟ್ಟುಕೊಳ್ಳುವುದು ಸಂಪೂರ್ಣ ಕಾನೂನುಬಾಹಿರ.',
    issueEn: 'Employers have no legal right to confiscate or retain an employee’s original educational certificates or passport.',
    saferClauseKn: 'ಸುರಕ್ಷಿತ ಷರತ್ತು: "ಪರಿಶೀಲನೆಗೆ ಕೇವಲ ಸ್ವಯಂ-ದೃಢೀಕೃತ ನಕಲು ಪ್ರತಿಗಳು (Self-attested copies) ಮಾತ್ರ ಸಲ್ಲಿಸಲಾಗುವುದು."',
    saferClauseEn: 'Safer clause: “Submit only self-attested photocopies; originals may be shown for verification and returned immediately.”',
    citation: 'Indian Contract Act & High Court Precedents'
  },
  {
    id: 'emp-non-compete',
    domain: 'employment',
    severity: 'high',
    weight: 28,
    pattern: /(shall\s+not\s+join\s+(any\s+)?competitor|non-compete\s+for\s+\d+\s*(year|month)|prohibited\s+from\s+working\s+in\s+(the\s+)?same\s+industry|ಪ್ರತಿಸ್ಪರ್ಧಿ\s*ಕಂಪನಿಗೆ\s*ಸೇರುವಂತಿಲ್ಲ)/i,
    titleKn: 'ಕೆಲಸ ಬಿಟ್ಟ ನಂತರದ Non-Compete ನಿರ್ಬಂಧ (Sec. 27 ಶೂನ್ಯ)',
    titleEn: 'Post-Employment Non-Compete Ban (Void u/s 27)',
    issueKn: 'ಉದ್ಯೋಗ ಬಿಟ್ಟ ನಂತರ ಪ್ರತಿಸ್ಪರ್ಧಿ ಕಂಪನಿಯಲ್ಲಿ ಕೆಲಸ ಮಾಡಬಾರದು ಎಂಬ ನಿರ್ಬಂಧವು ಭಾರತೀಯ ಒಪ್ಪಂದ ಕಾಯ್ದೆ ಸೆಕ್ಷನ್ 27 ರ ಅಡಿಯಲ್ಲಿ ಶೂನ್ಯ (Void).',
    issueEn: 'Post-termination non-compete clauses restricting future employment are void as restraint of trade under Sec. 27.',
    saferClauseKn: 'ಸುರಕ್ಷಿತ ಷರತ್ತು: Non-compete ತೆಗೆದುಹಾಕಿ, ಕೇವಲ ಗೌಪ್ಯ ಮಾಹಿತಿ ರಕ್ಷಣೆ (Confidentiality/NDA) ಮಾತ್ರ ಉಳಿಸಿಕೊಳ್ಳಿ.',
    saferClauseEn: 'Safer clause: Replace post-exit non-compete with a reasonable Confidentiality / Non-Disclosure clause.',
    citation: 'Indian Contract Act, 1872 — Sec. 27 (Percept D’Mark SC)'
  },
  {
    id: 'emp-punitive-bond',
    domain: 'employment',
    severity: 'high',
    weight: 25,
    pattern: /(employment\s+bond|service\s+bond|liquidated\s+damages\s+of\s+(₹|rs\.?)?\s*[\d,]+|pay\s+(₹|rs\.?)?\s*[\d,]+\s*(lakhs?|penalty)\s*if\s*(you\s+)?resign|ಸೇವಾ\s*ಬಾಂಡ್|ರಾಜೀನಾಮೆ.*ದಂಡ)/i,
    titleKn: 'ಅತಿರೇಕದ ಉದ್ಯೋಗ ಬಾಂಡ್ / ರಾಜೀನಾಮೆ ದಂಡ',
    titleEn: 'Punitive Employment / Service Bond Penalty',
    issueKn: 'ನಿಜವಾದ ವಿಶೇಷ ತರಬೇತಿ ವೆಚ್ಚ (Actual Training Cost) ಇಲ್ಲದೆ ಭಾರಿ ಬಾಂಡ್ ದಂಡ ವಿಧಿಸುವುದು ಸೆಕ್ಷನ್ 74 ರ ಅಡಿಯಲ್ಲಿ ಜಾರಿಗೊಳಿಸಲು ಕಷ್ಟ.',
    issueEn: 'Heavy bond penalties unrelated to actual documented training expenditure are unenforceable penalties under Sec. 74.',
    saferClauseKn: 'ಸುರಕ್ಷಿತ ಷರತ್ತು: "ದಾಖಲೆ ಸಹಿತ ನೈಜ ಬಾಹ್ಯ ತರಬೇತಿ ವೆಚ್ಚವನ್ನು ಮಾತ್ರ ಅನುಪಾತದಂತೆ (Pro-rata) ವಸೂಲಿ ಮಾಡಬಹುದು."',
    saferClauseEn: 'Safer clause: “Limit recovery strictly to documented external training costs on a pro-rata basis.”',
    citation: 'Indian Contract Act — Sec. 27 & Sec. 74'
  },
  {
    id: 'emp-asymmetric-notice',
    domain: 'employment',
    severity: 'medium',
    weight: 18,
    pattern: /(company\s+may\s+terminate\s+(immediately|without\s+notice)[\s\S]{0,120}(employee\s+must\s+serve\s+\d+\s*days|90\s*days?\s*notice)|withhold\s+(earned\s+)?salary|relieving\s+letter\s+will\s+be\s+withheld|ಸಂಬಳ\s*ತಡೆಹಿಡಿಯ)/i,
    titleKn: 'ಅಸಮಾನ ನೋಟಿಸ್ ಅವಧಿ / ದುಡಿದ ಸಂಬಳ ತಡೆಹಿಡಿಯುವಿಕೆ',
    titleEn: 'Asymmetric Notice Period or Salary Withholding',
    issueKn: 'ಕಂಪನಿಯು ನೋಟಿಸ್ ಇಲ್ಲದೆ ವಜಾ ಮಾಡಬಹುದು, ಆದರೆ ಉದ್ಯೋಗಿಗೆ 90 ದಿನ ನೋಟಿಸ್ ಕಡ್ಡಾಯ ಅಥವಾ ದುಡಿದ ಸಂಬಳ ತಡೆಹಿಡಿಯುವುದು ಅಸಮಾನ ಷರತ್ತು.',
    issueEn: 'One-sided instant termination without pay or withholding earned wages/relieving letters violates fair labour norms.',
    saferClauseKn: 'ಸುರಕ್ಷಿತ ಷರತ್ತು: "ಉಭಯ ಪಕ್ಷಗಳಿಗೂ ಸಮಾನ ನೋಟಿಸ್ ಅವಧಿ (ಅಥವಾ ನೋಟಿಸ್ ಪೇ) ಮತ್ತು 30 ದಿನಗಳಲ್ಲಿ F&F ಇತ್ಯರ್ಥ."',
    saferClauseEn: 'Safer clause: “Equal mutual notice period (or salary in lieu) and guaranteed F&F settlement within 30 days.”',
    citation: 'Karnataka Shops & Establishments Act & Payment of Wages Act'
  },
  {
    id: 'emp-blanket-ip',
    domain: 'employment',
    severity: 'medium',
    weight: 14,
    pattern: /(all\s+inventions|intellectual\s+property).{0,80}(personal\s+time|outside\s+working\s+hours|anywhere\s+at\s+any\s+time|ವೈಯಕ್ತಿಕ\s*ಸಮಯದ)/i,
    titleKn: 'ವೈಯಕ್ತಿಕ ಸಮಯದ ಸೃಜನಶೀಲ ಕೆಲಸದ ಮೇಲೂ ಕಂಪನಿ IP ಹಕ್ಕು',
    titleEn: 'Overbroad IP Assignment Covering Personal Projects',
    issueKn: 'ಕೆಲಸದ ಸಮಯದ ಹೊರಗೆ ವೈಯಕ್ತಿಕ ಸಾಧನದಲ್ಲಿ ಮಾಡಿದ ಸ್ವತಂತ್ರ ಕೆಲಸಗಳ ಹಕ್ಕನ್ನೂ ಕಂಪನಿಗೆ ವರ್ಗಾಯಿಸುವ ಷರತ್ತು ಅತಿಯಾದದ್ದು.',
    issueEn: 'Claiming ownership over unrelated personal creations made off-duty on personal devices is overbroad.',
    saferClauseKn: 'ಸುರಕ್ಷಿತ ಷರತ್ತು: "ಕಂಪನಿಯ ಕೆಲಸದ ವ್ಯಾಪ್ತಿ ಮತ್ತು ಕಂಪನಿ ಸಂಪನ್ಮೂಲ ಬಳಸಿ ಮಾಡಿದ ಕೆಲಸಗಳಿಗೆ ಮಾತ್ರ IP ಅನ್ವಯ."',
    saferClauseEn: 'Safer clause: “Limit IP assignment strictly to work created within employment scope or using company resources.”',
    citation: 'Copyright Act, 1957 — Sec. 17(c)'
  }
];

const SAFE_CLAUSE_PATTERNS: RegExp[] = [
  /(jurisdiction|courts?\s+at\s+bengaluru|ನ್ಯಾಯವ್ಯಾಪ್ತಿ)/i,
  /(mutual\s+(written\s+)?notice|ಪರಸ್ಪರ\s*ಲಿಖಿತ\s*ನೋಟಿಸ್)/i,
  /(witness|ಸಾಕ್ಷಿ)/i,
  /(registered\s+sale\s+deed|e-stamp|ಇ-ಸ್ಟ್ಯಾಂಪ್)/i,
  /(refund.*within\s+\d+\s*days|ಮರುಪಾವತಿ)/i
];

function detectContractDomain(text: string, hint: ContractDomain): Exclude<ContractDomain, 'auto'> | 'general' {
  if (hint !== 'auto') return hint;
  const rentScore = (text.match(/(tenant|landlord|rent|security\s+deposit|premises|lease|ಬಾಡಿಗೆ|ಮಾಲೀಕ|ಠೇವಣಿ)/gi) ?? []).length;
  const propScore = (text.match(/(sale\s+deed|gpa|property|khata|ec|earnest|vendor|purchaser|ಕ್ರಯಪತ್ರ|ಆಸ್ತಿ|ಜಮೀನು|ಮುಂಗಡ)/gi) ?? []).length;
  const empScore = (text.match(/(employee|employer|salary|resign|non-compete|bond|probation|offer\s+letter|ಉದ್ಯೋಗ|ಸಂಬಳ|ಬಾಂಡ್|ರಾಜೀನಾಮೆ)/gi) ?? []).length;

  const maxScore = Math.max(rentScore, propScore, empScore);
  if (maxScore === 0) return 'general';
  if (empScore === maxScore) return 'employment';
  if (propScore === maxScore) return 'property';
  return 'rental';
}

export function scanContractRedFlags(rawText: string, hint: ContractDomain = 'auto'): ContractScanResult {
  const clean = (rawText || '').trim();
  if (!clean) {
    return {
      detectedDomain: 'general',
      domainLabelKn: 'ಕರಾರು ಪಠ್ಯ ನಿರೀಕ್ಷಿಸಲಾಗುತ್ತಿದೆ',
      domainLabelEn: 'Waiting for Agreement Text',
      verdict: 'empty',
      riskScore: 0,
      highCount: 0,
      mediumCount: 0,
      safeClausesFound: 0,
      flags: [],
      negotiationTipsKn: ['ಸ್ಕ್ಯಾನ್ ಮಾಡಲು ಬಾಡಿಗೆ, ಆಸ್ತಿ ಅಥವಾ ಉದ್ಯೋಗ ಒಪ್ಪಂದದ ಪಠ್ಯ ಪೇಸ್ಟ್ ಮಾಡಿ ಅಥವಾ ಮಾದರಿ ಆಯ್ಕೆಮಾಡಿ.'],
      negotiationTipsEn: ['Paste a rental, property, or employment agreement above — or click a sample preset.']
    };
  }

  const detectedDomain = detectContractDomain(clean, hint);
  const domainLabels: Record<Exclude<ContractDomain, 'auto'> | 'general', { kn: string; en: string }> = {
    rental: { kn: 'ಬಾಡಿಗೆ / ಲೀಸ್ ಒಪ್ಪಂದ (Rental Agreement)', en: 'Rental / Lease Agreement' },
    property: { kn: 'ಆಸ್ತಿ / ಕ್ರಯ ಒಪ್ಪಂದ (Property Agreement)', en: 'Property / Sale Agreement' },
    employment: { kn: 'ಉದ್ಯೋಗ / ಆಫರ್ ಒಪ್ಪಂದ (Employment Contract)', en: 'Employment / Offer Agreement' },
    general: { kn: 'ಸಾಮಾನ್ಯ ಕಾನೂನು ಕರಾರು (General Contract)', en: 'General Legal Contract' }
  };

  let riskScore = 0;
  const flags: ContractRedFlag[] = [];

  for (const rule of CONTRACT_RULES) {
    if (rule.pattern.test(clean)) {
      riskScore += rule.weight;
      flags.push({
        id: rule.id,
        domain: rule.domain,
        severity: rule.severity,
        titleKn: rule.titleKn,
        titleEn: rule.titleEn,
        issueKn: rule.issueKn,
        issueEn: rule.issueEn,
        saferClauseKn: rule.saferClauseKn,
        saferClauseEn: rule.saferClauseEn,
        citation: rule.citation
      });
    }
  }

  riskScore = Math.min(100, riskScore);
  const highCount = flags.filter((f) => f.severity === 'high').length;
  const mediumCount = flags.filter((f) => f.severity === 'medium').length;
  const safeClausesFound = SAFE_CLAUSE_PATTERNS.filter((rx) => rx.test(clean)).length;

  const verdict: ContractVerdict =
    riskScore >= 45 || highCount >= 2
      ? 'high-risk'
      : riskScore >= 15 || flags.length > 0
        ? 'moderate-risk'
        : 'low-risk';

  const negotiationTipsKn: string[] = [];
  const negotiationTipsEn: string[] = [];

  if (flags.length === 0) {
    negotiationTipsKn.push(
      'ಯಾವುದೇ ಪ್ರಮುಖ Red-Flag ಪತ್ತೆಯಾಗಿಲ್ಲ — ಆದರೂ ಸಹಿ ಮಾಡುವ ಮುನ್ನ ಮೊತ್ತ, ದಿನಾಂಕ, ನೋಟಿಸ್ ಅವಧಿ ಮತ್ತು ಇಬ್ಬರು ಸಾಕ್ಷಿಗಳ ಸಹಿ ಪರಿಶೀಲಿಸಿ.',
      'ಆಸ್ತಿ ಅಥವಾ ದೀರ್ಘಾವಧಿ ಒಪ್ಪಂದವಾಗಿದ್ದರೆ ನೋಂದಣಿ ಮತ್ತು ಸ್ಟ್ಯಾಂಪ್ ಶುಲ್ಕದ ಬಗ್ಗೆ ವಕೀಲರೊಂದಿಗೆ ದೃಢೀಕರಿಸಿ.'
    );
    negotiationTipsEn.push(
      'No major red flags triggered — still verify exact figures, dates, notice periods, and witness signatures before signing.',
      'For high-value property or multi-year leases, confirm stamp duty and registration with an advocate.'
    );
  } else {
    negotiationTipsKn.push(
      'ಕೆಳಗಿನ ಕೆಂಪು (High Risk) ಷರತ್ತುಗಳನ್ನು ತಿದ್ದುಪಡಿ ಮಾಡುವವರೆಗೆ ಒಪ್ಪಂದಕ್ಕೆ ಸಹಿ ಹಾಕಬೇಡಿ.',
      'ಪ್ರತಿ Red-Flag ಕಾರ್ಡ್‌ನಲ್ಲಿರುವ "ಸುರಕ್ಷಿತ ಷರತ್ತು" ವಾಕ್ಯವನ್ನು ಇಮೇಲ್/WhatsApp ಮೂಲಕ ಎದುರು ಪಕ್ಷಕ್ಕೆ ತಿದ್ದುಪಡಿ ಕೋರಿಕೆಯಾಗಿ ಕಳುಹಿಸಿ.',
      'ಮೌಖಿಕ ಭರವಸೆಗಳನ್ನು ನಂಬಬೇಡಿ — ಒಪ್ಪಿದ ಪ್ರತಿ ಬದಲಾವಣೆಯೂ ಲಿಖಿತ ಕರಾರಿನಲ್ಲಿ ದಾಖಲಾಗಲಿ.'
    );
    negotiationTipsEn.push(
      'Do not sign until every High-Risk red flag below is deleted or amended in writing.',
      'Copy the “Safer Clause” from each card below and propose redlines politely via email/WhatsApp.',
      'Never rely on verbal assurances — every agreed modification must appear inside the signed contract.'
    );
  }

  return {
    detectedDomain,
    domainLabelKn: domainLabels[detectedDomain].kn,
    domainLabelEn: domainLabels[detectedDomain].en,
    verdict,
    riskScore,
    highCount,
    mediumCount,
    safeClausesFound,
    flags,
    negotiationTipsKn,
    negotiationTipsEn
  };
}