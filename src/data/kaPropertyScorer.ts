import type { Lang } from '../i18n/config';

export type PropertyCheckCategory =
  | 'TITLE'
  | 'KHATA_REVENUE'
  | 'ENCUMBRANCE'
  | 'APPROVALS'
  | 'RESTRICTIONS';

export interface PropertyCheckItem {
  id: string;
  category: PropertyCheckCategory;
  weight: number; // Sum of all 25 items = 100
  criticalBlocker?: boolean;
  labelKn: string;
  labelEn: string;
}

export interface PropertyRiskAssessment {
  checkedCount: number;
  totalCount: number;
  score: number; // 0-100
  band: 'LOW_RISK' | 'MODERATE_RISK' | 'HIGH_RISK' | 'CRITICAL_RISK';
  bandLabelKn: string;
  bandLabelEn: string;
  missingCritical: PropertyCheckItem[];
}

export const KA_PROPERTY_CATEGORIES: ReadonlyArray<{ id: PropertyCheckCategory; kn: string; en: string }> = [
  { id: 'TITLE', kn: '1. ಮಾಲೀಕತ್ವ & 30 ವರ್ಷಗಳ ದಾಖಲೆ ಸರಣಿ (Title)', en: '1. Title & 30-Year Mother Deed Chain' },
  { id: 'KHATA_REVENUE', kn: '2. e-Khata / e-Swathu / Bhoomi RTC', en: '2. Final e-Khata / e-Swathu / RTC' },
  { id: 'ENCUMBRANCE', kn: '3. EC, CERSAI & ಸಾಲದ ಹೊರೆ (Encumbrances)', en: '3. Kaveri EC, CERSAI & Loans' },
  { id: 'APPROVALS', kn: '4. DC ಕನ್ವರ್ಷನ್, ನಕ್ಷೆ & RERA ಅನುಮೋದನೆ', en: '4. DC Conversion, Plan & RERA' },
  { id: 'RESTRICTIONS', kn: '5. PTCL, ವಂಶವೃಕ್ಷ & ಭೌತಿಕ ಗಡಿ ತಪಾಸಣೆ', en: '5. PTCL, Family Tree & Boundaries' }
];

export const KA_PROPERTY_25_CHECKS: readonly PropertyCheckItem[] = [
  // 1. TITLE (5 items = 20 pts)
  { id: 't1-mother-deed', category: 'TITLE', weight: 5, criticalBlocker: true, labelKn: 'ಕನಿಷ್ಠ 30 ವರ್ಷಗಳ ಮೂಲ ಕ್ರಯಪತ್ರಗಳ ಸರಣಿ (Mother Deeds) ಪರಿಶೀಲಿಸಲಾಗಿದೆ', labelEn: 'Unbroken 30-year chain of registered Mother Deeds verified' },
  { id: 't2-original-custody', category: 'TITLE', weight: 5, criticalBlocker: true, labelKn: 'ಮೂಲ ನೋಂದಾಯಿತ ಕ್ರಯಪತ್ರ (Original Sale Deed) ಮಾರಾಟಗಾರರ ಬಳಿ ಇದ್ದು, ಬ್ಯಾಂಕ್ ಅಡಮಾನದಲ್ಲಿಲ್ಲ', labelEn: 'Original registered Sale Deed is physically with seller (not pledged to a bank)' },
  { id: 't3-seller-identity', category: 'TITLE', weight: 4, labelKn: 'ಮಾರಾಟಗಾರರ ಹೆಸರು ಕ್ರಯಪತ್ರ, e-Khata/RTC ಹಾಗೂ ಗುರುತಿನ ಚೀಟಿಯಲ್ಲಿ ನಿಖರವಾಗಿ ಹೊಂದುತ್ತದೆ', labelEn: 'Seller name matches exactly across Sale Deed, e-Khata/RTC & ID proof' },
  { id: 't4-gpa-check', category: 'TITLE', weight: 3, labelKn: 'GPA ಮೂಲಕ ಮಾರಾಟವಾಗಿದ್ದರೆ ಅದು ನೋಂದಾಯಿತ POA ಆಗಿದ್ದು ಮೂಲ ಮಾಲೀಕರು ಜೀವಂತವಾಗಿದ್ದಾರೆ', labelEn: 'If sold via POA, it is a registered POA and the principal owner is alive' },
  { id: 't5-stamp-adjudication', category: 'TITLE', weight: 3, labelKn: 'ಹಿಂದಿನ ಎಲ್ಲಾ ಕ್ರಯ/ದಾನ/ವಿಭಾಗ ಪತ್ರಗಳಿಗೆ ಸರಿಯಾದ ಮುದ್ರಾಂಕ ಶುಲ್ಕ (Stamp Duty) ಪಾವತಿಯಾಗಿದೆ', labelEn: 'All prior deeds are properly stamped and registered without deficit stamp duty' },

  // 2. KHATA & REVENUE (5 items = 20 pts)
  { id: 'k1-final-ekhata', category: 'KHATA_REVENUE', weight: 5, criticalBlocker: true, labelKn: 'BBMP/ULB ವ್ಯಾಪ್ತಿಯಲ್ಲಿ Final e-Khata (EPID ಸಹಿತ — Draft ಅಲ್ಲ) ಅಥವಾ e-Swathu Form 9 & 11B ಇದೆ', labelEn: 'Issued Final e-Khata with EPID (not Draft) for BBMP/ULB, or e-Swathu Form 9 & 11B' },
  { id: 'k2-a-khata-status', category: 'KHATA_REVENUE', weight: 5, criticalBlocker: true, labelKn: 'ಆಸ್ತಿಯು ಪೂರ್ಣ ಅನುಮೋದಿತ A-Khata (A-Register) ಆಗಿದೆ — B-Khata ಅಥವಾ ರೆವೆನ್ಯೂ ಸೈಟ್ ಅಲ್ಲ', labelEn: 'Confirmed A-Khata / approved status (NOT B-Khata or unregularised revenue site)' },
  { id: 'k3-tax-paid', category: 'KHATA_REVENUE', weight: 4, labelKn: 'ಪ್ರಸಕ್ತ ಸಾಲಿನವರೆಗೆ ಆಸ್ತಿ ತೆರಿಗೆ (Property Tax) ಸಂಪೂರ್ಣ ಪಾವತಿಯಾಗಿದ್ದು ಬಾಕಿ ಇಲ್ಲ', labelEn: 'Up-to-date property tax receipts verified with zero municipal arrears' },
  { id: 'k4-rtc-pahani', category: 'KHATA_REVENUE', weight: 3, labelKn: 'ಭೂಮಿ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಇತ್ತೀಚಿನ i-RTC / ಪಹಣಿ ಕಾಲಂ 9, 10, 11 ಮತ್ತು ಮ್ಯುಟೇಷನ್ (MR) ಹೊಂದಾಣಿಕೆಯಾಗಿದೆ', labelEn: 'Latest Bhoomi i-RTC Columns 9, 10, 11 and Mutation Register (MR) match' },
  { id: 'k5-11e-sketch', category: 'KHATA_REVENUE', weight: 3, labelKn: 'ಭಾಗಶಃ ಜಮೀನು/ಪಾಲು ಖರೀದಿಗೆ ಅಧಿಕೃತ 11E ಸ್ಕೆಚ್ / ಫೋಡಿ (Phodi) ಸಿದ್ಧವಾಗಿದೆ', labelEn: 'Official 11E Sketch / Phodi & Akarband verified where applicable' },

  // 3. ENCUMBRANCE & LOANS (5 items = 20 pts)
  { id: 'e1-kaveri-ec', category: 'ENCUMBRANCE', weight: 5, criticalBlocker: true, labelKn: 'ಕಾವೇರಿ 2.0 ನಲ್ಲಿ ಕನಿಷ್ಠ 13–30 ವರ್ಷಗಳ ಅಧಿಕೃತ EC (Form 15 / 16) ಸ್ವತಃ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ ಪರಿಶೀಲಿಸಲಾಗಿದೆ', labelEn: 'Independently downloaded 13–30 year Encumbrance Certificate (Form 15/16) on Kaveri 2.0' },
  { id: 'e2-cersai-search', category: 'ENCUMBRANCE', weight: 4, labelKn: 'CERSAI ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಯಾವುದೇ ಬ್ಯಾಂಕ್/NBFC ಅಡಮಾನ (Mortgage/Equitable Charge) ಇಲ್ಲವೆಂದು ಖಚಿತವಾಗಿದೆ', labelEn: 'CERSAI registry checked to rule out undisclosed bank/NBFC mortgages' },
  { id: 'e3-loan-noc', category: 'ENCUMBRANCE', weight: 4, labelKn: 'ಹಿಂದಿನ ಬ್ಯಾಂಕ್ ಸಾಲವಿದ್ದರೆ ಅಧಿಕೃತ Loan Closure Letter & Registered Discharge Deed ಇದೆ', labelEn: 'If previously mortgaged, Bank Closure NOC & registered Discharge Deed verified' },
  { id: 'e4-ecourts-litigation', category: 'ENCUMBRANCE', weight: 4, labelKn: 'eCourts ನಲ್ಲಿ ಆಸ್ತಿ/ಮಾರಾಟಗಾರರ ವಿರುದ್ಧ ಸಿವಿಲ್ ದಾವೆ, ಪಾಲು ಕೇಸ್ ಅಥವಾ ಕೋರ್ಟ್ ಸ್ಟೇ ಇಲ್ಲ', labelEn: 'eCourts checked for pending civil suits, partition disputes, or injunction stays' },
  { id: 'e5-rtc-col11', category: 'ENCUMBRANCE', weight: 3, labelKn: 'ಪಹಣಿಯ ಕಾಲಂ 11 (Other Rights & Liabilities) ನಲ್ಲಿ ಯಾವುದೇ ಬ್ಯಾಂಕ್/ಸಹಕಾರಿ ಸಂಘದ ಹೊರೆ ಇಲ್ಲ', labelEn: 'RTC Column 11 shows zero pending bank/co-operative society liabilities' },

  // 4. APPROVALS & RERA (5 items = 20 pts)
  { id: 'a1-dc-conversion', category: 'APPROVALS', weight: 5, criticalBlocker: true, labelKn: 'ಕೃಷಿಯೇತರ ಬಳಕೆಗೆ ಅಧಿಕೃತ DC Conversion ಆದೇಶ (KLR Act Sec. 95) ಪರಿಶೀಲಿಸಲಾಗಿದೆ', labelEn: 'Official DC Conversion Order (NA Conversion under KLR Sec. 95) verified for residential plots' },
  { id: 'a2-layout-approval', category: 'APPROVALS', weight: 4, labelKn: 'BDA / BMRDA / BIAPPA / DTCP / MUDA ಅನುಮೋದಿತ ಲೇಔಟ್ & Release Order ಇದೆ', labelEn: 'Planning Authority (BDA/BMRDA/DTCP/MUDA) Layout Approval & Site Release Order verified' },
  { id: 'a3-rera-ka', category: 'APPROVALS', weight: 4, labelKn: 'ಅಪಾರ್ಟ್‌ಮೆಂಟ್/ಹೊಸ ಲೇಔಟ್‌ಗೆ ಕರ್ನಾಟಕ RERA ನೋಂದಣಿ ಸಂಖ್ಯೆ (rera.karnataka.gov.in) ಸಕ್ರಿಯವಾಗಿದೆ', labelEn: 'Active Karnataka RERA registration verified on rera.karnataka.gov.in (for projects)' },
  { id: 'a4-plan-oc-cc', category: 'APPROVALS', weight: 4, labelKn: 'ಕಟ್ಟಡ ನಕ್ಷೆ ಮಂಜೂರಾತಿ (Sanctioned Plan), CC ಮತ್ತು OC (Occupancy Certificate) ಪರಿಶೀಲಿಸಲಾಗಿದೆ', labelEn: 'Sanctioned Building Plan, Commencement Certificate (CC) & Occupancy Certificate (OC) verified' },
  { id: 'a5-zoning-buffer', category: 'APPROVALS', weight: 3, labelKn: 'ಕೆರೆ ಬಫರ್ ಜೋನ್ (Lake/Rajakaluve Buffer), ಗ್ರೀನ್ ಬೆಲ್ಟ್ ಅಥವಾ ರಸ್ತೆ ಅಗಲೀಕರಣ (CDP) ವ್ಯಾಪ್ತಿಯಲ್ಲಿಲ್ಲ', labelEn: 'Verified outside Lake/Rajakaluve buffer zone, Green Belt, or road-widening alignment' },

  // 5. RESTRICTIONS & FAMILY TRAPS (5 items = 20 pts)
  { id: 'r1-ptcl-grant', category: 'RESTRICTIONS', weight: 5, criticalBlocker: true, labelKn: 'PTCL Act (SC/ST ಮಂಜೂರಾತಿ ಭೂಮಿ) ಅಥವಾ ಇನಾಂ/ಸರ್ಕಾರಿ ಭೂಮಿ ಅಲ್ಲವೆಂದು ದೃಢೀಕರಿಸಲಾಗಿದೆ', labelEn: 'Confirmed NOT restricted SC/ST Granted Land (PTCL Act, 1978) or Inam/Govt land' },
  { id: 'r2-family-tree', category: 'RESTRICTIONS', weight: 4, labelKn: 'ಪಿತ್ರಾರ್ಜಿತ ಆಸ್ತಿಗೆ ವಂಶವೃಕ್ಷ (Family Tree) ಪರಿಶೀಲಿಸಿ ಎಲ್ಲಾ ವಾರಸುದಾರರ (ಮಹಿಳೆಯರೂ ಸೇರಿ) ಸಹಿ/NOC ಇದೆ', labelEn: 'Family Tree verified; all legal heirs (including daughters) consenting/signing' },
  { id: 'r3-acquisition-noc', category: 'RESTRICTIONS', weight: 4, labelKn: 'BDA / KIADB / NHAI ಭೂಸ್ವಾಧೀನ (Land Acquisition) ಅಧಿಸೂಚನೆ ವ್ಯಾಪ್ತಿಯಲ್ಲಿಲ್ಲ', labelEn: 'Verified free from BDA / KIADB / NHAI Land Acquisition notifications' },
  { id: 'r4-physical-boundaries', category: 'RESTRICTIONS', weight: 4, labelKn: 'ಸ್ಥಳಕ್ಕೆ ಭೇಟಿ ನೀಡಿ ಚಕ್ಕುಬಂದಿ (East/West/North/South), ಅಳತೆ ಹಾಗೂ ರಸ್ತೆ ಸಂಪರ್ಕ ಖಚಿತಪಡಿಸಲಾಗಿದೆ', labelEn: 'Physical site inspection matches deed boundaries (Chakkubandi), dimensions & road access' },
  { id: 'r5-advocate-tsr', category: 'RESTRICTIONS', weight: 3, labelKn: 'ಮುಂಗಡ (Token Advance) ನೀಡುವ ಮುನ್ನ ಕರ್ನಾಟಕ ಆಸ್ತಿ ವಕೀಲರಿಂದ ಲಿಖಿತ Legal Title Opinion ಪಡೆಯುವ ಯೋಜನೆ ಇದೆ', labelEn: 'Committed to obtaining a written 30-year Legal Title Opinion from a Karnataka property advocate' }
];

export function evaluatePropertyRisk(checkedIds: string[]): PropertyRiskAssessment {
  const checkedSet = new Set(checkedIds);
  let score = 0;
  const missingCritical: PropertyCheckItem[] = [];

  for (const item of KA_PROPERTY_25_CHECKS) {
    if (checkedSet.has(item.id)) {
      score += item.weight;
    } else if (item.criticalBlocker) {
      missingCritical.push(item);
    }
  }

  let band: PropertyRiskAssessment['band'];
  if (score >= 85 && missingCritical.length === 0) {
    band = 'LOW_RISK';
  } else if (score >= 65 && missingCritical.length <= 1) {
    band = 'MODERATE_RISK';
  } else if (score >= 40) {
    band = 'HIGH_RISK';
  } else {
    band = 'CRITICAL_RISK';
  }

  const labels: Record<PropertyRiskAssessment['band'], { kn: string; en: string }> = {
    LOW_RISK: {
      kn: 'ಉತ್ತಮ ಪೂರ್ವ-ತಪಾಸಣೆ (ಕಡಿಮೆ ಅಪಾಯ — ವಕೀಲರ TSR ನಂತರ ಮುಂದುವರಿಯಿರಿ)',
      en: 'Strong Pre-Check (Low Risk — Proceed After Advocate Title Opinion)'
    },
    MODERATE_RISK: {
      kn: 'ಮಧ್ಯಮ ಅಪಾಯ — ಬಾಕಿ ದಾಖಲೆಗಳನ್ನು ಮುಂಗಡ ಹಣಕ್ಕೂ ಮುನ್ನ ದೃಢಪಡಿಸಿ',
      en: 'Moderate Risk — Verify Pending Documents Before Paying Advance'
    },
    HIGH_RISK: {
      kn: 'ಹೆಚ್ಚಿನ ಅಪಾಯ — ಪ್ರಮುಖ ಕಾನೂನು/ಖಾತಾ ದಾಖಲೆಗಳು ಬಾಕಿ ಇವೆ!',
      en: 'High Risk — Key Title/Khata/Approval Checks Are Missing!'
    },
    CRITICAL_RISK: {
      kn: 'ಅತಿ ಗಂಭೀರ ಅಪಾಯ — ಈಗಲೇ ಮುಂಗಡ ಹಣ (Token Advance) ನೀಡಬೇಡಿ!',
      en: 'Critical Risk — Do NOT Pay Any Token Advance Yet!'
    }
  };

  return {
    checkedCount: checkedIds.filter((id) => KA_PROPERTY_25_CHECKS.some((c) => c.id === id)).length,
    totalCount: KA_PROPERTY_25_CHECKS.length,
    score,
    band,
    bandLabelKn: labels[band].kn,
    bandLabelEn: labels[band].en,
    missingCritical
  };
}

export function buildPropertyRiskReportText(
  assessment: PropertyRiskAssessment,
  lang: Lang
): string {
  const missingLines =
    assessment.missingCritical.length > 0
      ? assessment.missingCritical
          .map((m, i) => `  ${i + 1}. ${lang === 'kn' ? m.labelKn : m.labelEn}`)
          .join('\n')
      : lang === 'kn'
        ? '  ಯಾವುದೇ ಕಡ್ಡಾಯ Critical Blocker ಬಾಕಿ ಇಲ್ಲ.'
        : '  No critical blockers pending.';

  if (lang === 'kn') {
    return [
      'ನ್ಯಾಯ ದೇವತೆ (NYAYA DEVATE) — ಕರ್ನಾಟಕ ಆಸ್ತಿ 25-ಪಾಯಿಂಟ್ ಪೂರ್ವ-ತಪಾಸಣೆ ವರದಿ',
      '--------------------------------------------------------------------',
      `ಪರಿಶೀಲಿಸಿದ ಅಂಶಗಳು : ${assessment.checkedCount} / ${assessment.totalCount}`,
      `ಸುರಕ್ಷತಾ ಸ್ಕೋರ್    : ${assessment.score} / 100`,
      `ಅಪಾಯದ ಮಟ್ಟ       : ${assessment.bandLabelKn}`,
      '',
      'ಬಾಕಿ ಇರುವ ಅತಿ ಮುಖ್ಯ (Critical) ದಾಖಲೆಗಳು:',
      missingLines,
      '--------------------------------------------------------------------',
      'ಸೂಚನೆ (BCI Rule 36): ಇದು ಖರೀದಿದಾರರ ಪೂರ್ವ-ತಪಾಸಣೆ ಪಟ್ಟಿ ಮಾತ್ರ — ಇದು ಕರ್ನಾಟಕದ ನೋಂದಾಯಿತ ಆಸ್ತಿ ವಕೀಲರ 30-ವರ್ಷಗಳ Legal Title Search Report (TSR) ಗೆ ಪರ್ಯಾಯವಲ್ಲ. https://nyayadevate.in/'
    ].join('\n');
  }

  return [
    'NYAYA DEVATE — Karnataka Property 25-Point Pre-Verification Risk Report',
    '--------------------------------------------------------------------',
    `Checks Completed : ${assessment.checkedCount} / ${assessment.totalCount}`,
    `Readiness Score  : ${assessment.score} / 100`,
    `Risk Assessment  : ${assessment.bandLabelEn}`,
    '',
    'Pending Critical Blockers:',
    missingLines,
    '--------------------------------------------------------------------',
    'Notice (BCI Rule 36): Pre-verification buyer checklist only — NOT a substitute for a 30-year Legal Title Search Report (TSR) by an enrolled Karnataka property advocate. https://nyayadevate.in/'
  ].join('\n');
}