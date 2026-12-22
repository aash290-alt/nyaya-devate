export type PropertyAreaType =
  | 'BENGALURU_BBMP'
  | 'URBAN_ULB'
  | 'GRAM_PANCHAYAT'
  | 'AGRICULTURAL_LAND';

export type PropertyPurpose =
  | 'BUYING'
  | 'INHERITANCE'
  | 'VERIFY_EXISTING'
  | 'LOAN_MORTGAGE';

export type DocDecoderId = 'rtc' | 'ec' | 'ekhata' | 'eswathu';

export interface OfficialPortalLink {
  id: string;
  nameKn: string;
  nameEn: string;
  url: string;
  noteKn: string;
  noteEn: string;
}

export const KA_PROPERTY_META = {
  officialSourceName:
    'Karnataka Land Revenue Act, 1964 • Registration Act, 1908 • BBMP Act, 2020 • Karnataka Gram Swaraj & Panchayat Raj Act, 1993 • PTCL Act, 1978',
  officialUrl: 'https://landrecords.karnataka.gov.in',
  lastVerifiedDate: '2026-12-17',
  jurisdiction: 'State of Karnataka (Bhoomi, Kaveri 2.0, BBMP/GBA e-Aasthi & RDPR e-Swathu)'
};

export const KA_OFFICIAL_PORTALS: OfficialPortalLink[] = [
  {
    id: 'bhoomi',
    nameKn: 'ಭೂಮಿ ಪೋರ್ಟಲ್ (Bhoomi RTC / MR)',
    nameEn: 'Bhoomi Portal (RTC / i-RTC / MR)',
    url: 'https://landrecords.karnataka.gov.in',
    noteKn: 'ಕೃಷಿ ಭೂಮಿ ಪಹಣಿ, ಮ್ಯುಟೇಶನ್ (MR) ಮತ್ತು i-RTC (₹15) ಪರಿಶೀಲನೆ',
    noteEn: 'Agricultural Pahani/RTC, Mutation Register (MR) & i-RTC (₹15)'
  },
  {
    id: 'kaveri',
    nameKn: 'ಕಾವೇರಿ 2.0 (Kaveri 2.0 EC & ನೋಂದಣಿ)',
    nameEn: 'Kaveri 2.0 (Online EC & Registration)',
    url: 'https://kaveri.karnataka.gov.in',
    noteKn: 'ಋಣಭಾರ ಪ್ರಮಾಣಪತ್ರ (Form 15 / 16 EC), ಮಾರ್ಗಸೂಚಿ ದರ ಮತ್ತು ನೋಂದಾಯಿತ ಪತ್ರಗಳು',
    noteEn: 'Encumbrance Certificate (Form 15/16), Guidance Value & Deed Registration'
  },
  {
    id: 'eaasthi-bbmp',
    nameKn: 'BBMP / GBA e-Aasthi (ಬೆಂಗಳೂರು e-Khata)',
    nameEn: 'BBMP / GBA e-Aasthi (Bengaluru e-Khata)',
    url: 'https://bbmpeaasthi.karnataka.gov.in',
    noteKn: 'ಬೆಂಗಳೂರು ಅಂತಿಮ e-Khata ಡೌನ್‌ಲೋಡ್ & ಆಸ್ತಿ ತೆರಿಗೆ ಪರಿಶೀಲನೆ (ಸಹಾಯವಾಣಿ: 9480683695)',
    noteEn: 'Bengaluru Final e-Khata download & verification (Helpline: 9480683695)'
  },
  {
    id: 'eswathu',
    nameKn: 'ಇ-ಸ್ವತ್ತು (RDPR e-Swathu — Form 9 & 11B)',
    nameEn: 'e-Swathu Portal (Gram Panchayat Form 9 & 11B)',
    url: 'https://eswathu.karnataka.gov.in',
    noteKn: 'ಗ್ರಾಮ ಪಂಚಾಯತಿ ವ್ಯಾಪ್ತಿಯ ಕೃಷಿಯೇತರ ನಿವೇಶನ/ಮನೆಗಳ Form 9 & 11B ಪರಿಶೀಲನೆ',
    noteEn: 'Verify Gram Panchayat non-agricultural Form 9 & Form 11B extracts'
  },
  {
    id: 'eaasthi-ulb',
    nameKn: 'ನಗರ ಸ್ಥಳೀಯ ಸಂಸ್ಥೆ e-Aasthi (ULB)',
    nameEn: 'Karnataka Municipal e-Aasthi (ULB)',
    url: 'https://eaasthi.karnataka.gov.in',
    noteKn: 'ಬೆಂಗಳೂರು ಹೊರತುಪಡಿಸಿ ಇತರೆ ನಗರಸಭೆ/ಪುರಸಭೆ/ಮಹಾನಗರ ಪಾಲಿಕೆ Form 2 & Form 3',
    noteEn: 'Municipalities & Corporations outside BBMP (Form 2 & Form 3 e-Khata)'
  }
];

export interface BilingualPoint {
  kn: string;
  en: string;
}

export interface PropertyPlanResult {
  areaTitleKn: string;
  areaTitleEn: string;
  authorityKn: string;
  authorityEn: string;
  mandatoryDocs: BilingualPoint[];
  purposeExtras: BilingualPoint[];
  criticalWarningKn: string;
  criticalWarningEn: string;
  recommendedPortalIds: string[];
}

export function getRequiredPropertyDocs(
  area: PropertyAreaType,
  purpose: PropertyPurpose
): PropertyPlanResult {
  const purposeExtrasMap: Record<PropertyPurpose, BilingualPoint[]> = {
    BUYING: [
      {
        kn: 'ಕನಿಷ್ಠ 13 ರಿಂದ 30 ವರ್ಷಗಳ Mother Deed / Chain of Title (ಹಿಂದಿನ ಎಲ್ಲಾ ಕ್ರಯಪತ್ರಗಳ ಸರಣಿ)',
        en: 'Complete Chain of Title / Mother Deeds for at least 13–30 years'
      },
      {
        kn: 'ಕುಟುಂಬ ವೃಕ್ಷ (Genealogical Tree) — ಪಿತ್ರಾರ್ಜಿತ ಆಸ್ತಿಯಾಗಿದ್ದರೆ ಎಲ್ಲಾ ವಾರಸುದಾರರ ಸಮ್ಮತಿ ಪರಿಶೀಲಿಸಿ',
        en: 'Genealogical Tree (Family Tree) & consent of all legal heirs if ancestral'
      },
      {
        kn: 'ಮಾರಾಟಗಾರರ ಹೆಸರಿನಲ್ಲಿ ಯಾವುದೇ ಸಿವಿಲ್ ಕೋರ್ಟ್ ದಾವೆ (eCourts) ಅಥವಾ ಬ್ಯಾಂಕ್ ಸಾಲವಿಲ್ಲ ಎಂಬ ದೃಢೀಕರಣ',
        en: 'Check eCourts for pending civil suits & verify Bank Loan NOC / Discharge Deed'
      }
    ],
    INHERITANCE: [
      {
        kn: 'ಮರಣ ಪ್ರಮಾಣಪತ್ರ (Death Certificate) ಮತ್ತು ನಾಡಕಚೇರಿಯಿಂದ ವಂಶವೃಕ್ಷ (Family Tree)',
        en: 'Registered Death Certificate & Nadakacheri Family Tree (Vamshavruksha)'
      },
      {
        kn: 'ಪೌತಿ ಖಾತಾ (Pauthi Khata) / ಉತ್ತರಾಧಿಕಾರ ಮ್ಯುಟೇಶನ್ ಅರ್ಜಿ ಅಥವಾ ನೋಂದಾಯಿತ ವಿಭಾಗ ಪತ್ರ / ವಿಲ್',
        en: 'Pauthi Khata / Inheritance Mutation application, or Registered Partition Deed / Will'
      },
      {
        kn: 'ಎಲ್ಲಾ ವರ್ಗ-1 ವಾರಸುದಾರರ ಗುರುತಿನ ಚೀಟಿ ಮತ್ತು ಅಫಿಡವಿಟ್ / ನೋ-ಅಬ್ಜೆಕ್ಷನ್',
        en: 'KYC documents & affidavit / NOC of all Class-I legal heirs'
      }
    ],
    VERIFY_EXISTING: [
      {
        kn: 'ಇತ್ತೀಚಿನ ಆಸ್ತಿ ತೆರಿಗೆ ರಸೀದಿ ಮತ್ತು ಆನ್‌ಲೈನ್ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಹೆಸರು/ವಿಸ್ತೀರ್ಣ ಹೊಂದಾಣಿಕೆ ಪರಿಶೀಲನೆ',
        en: 'Latest property tax receipt & verification of owner name/extent on official portal'
      },
      {
        kn: 'ಹಳೆಯ ಕೈಬರಹದ ಖಾತಾ ಇದ್ದರೆ ತಕ್ಷಣ ಡಿಜಿಟಲ್ e-Khata / e-Swathu ಗೆ ನವೀಕರಿಸಿಕೊಳ್ಳಿ',
        en: 'Upgrade legacy manual Khata into digitized Final e-Khata / e-Swathu promptly'
      }
    ],
    LOAN_MORTGAGE: [
      {
        kn: 'ಬ್ಯಾಂಕ್ ಪ್ಯಾನೆಲ್ ವಕೀಲರ Legal Scrutiny Report (LSR) ಗಾಗಿ ಮೂಲ ಕ್ರಯಪತ್ರ + 13 ವರ್ಷಗಳ EC',
        en: 'Original Title Deed + 13-year EC for Bank Panel Advocate Legal Scrutiny Report'
      },
      {
        kn: 'ಸಾಲ ತೀರಿಸಿದ ನಂತರ ಸಬ್-ರಿಜಿಸ್ಟ್ರಾರ್ ಕಚೇರಿಯಲ್ಲಿ Mortgage Discharge / Reconveyance ನೋಂದಣಿ ಕಡ್ಡಾಯ',
        en: 'Upon loan closure, register Mortgage Discharge / Reconveyance deed to clear EC'
      }
    ]
  };

  if (area === 'BENGALURU_BBMP') {
    return {
      areaTitleKn: 'ಬೆಂಗಳೂರು ನಗರ (BBMP / GBA ವ್ಯಾಪ್ತಿ)',
      areaTitleEn: 'Bengaluru Urban (BBMP / GBA Limits)',
      authorityKn: 'BBMP / Greater Bengaluru Authority (e-Aasthi) & ಕಾವೇರಿ 2.0',
      authorityEn: 'BBMP / Greater Bengaluru Authority (e-Aasthi) & Kaveri 2.0',
      mandatoryDocs: [
        {
          kn: 'ಅಂತಿಮ e-Khata (Final e-Khata — EPID ಸಂಖ್ಯೆ ಸಹಿತ, bbmpeaasthi.karnataka.gov.in ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ)',
          en: 'Final e-Khata with EPID number (verify on bbmpeaasthi.karnataka.gov.in)'
        },
        {
          kn: 'A-Khata vs B-Khata ಸ್ಪಷ್ಟ ಪರಿಶೀಲನೆ (B-Khata ಕೇವಲ ತೆರಿಗೆ ವಹಿ — ಪೂರ್ಣ ಅನುಮೋದಿತ ಖಾತಾ ಅಲ್ಲ)',
          en: 'Verify A-Register (A-Khata) vs B-Register (B-Khata) — B-Khata is only a tax register'
        },
        {
          kn: 'ಕಾವೇರಿ 2.0 ಋಣಭಾರ ಪ್ರಮಾಣಪತ್ರ (EC — Form 15 ಅಥವಾ Form 16, ಕನಿಷ್ಠ 13 ವರ್ಷ)',
          en: 'Kaveri 2.0 Encumbrance Certificate (Form 15 or Form 16 for min. 13 years)'
        },
        {
          kn: 'BDA / BBMP ಮಂಜೂರಾದ ನಕ್ಷೆ (Sanctioned Building Plan), OC/CC ಮತ್ತು ಇತ್ತೀಚಿನ SAS ತೆರಿಗೆ ರಸೀದಿ',
          en: 'BDA/BBMP Sanctioned Building Plan, OC/CC (if constructed) & latest SAS tax receipt'
        },
        {
          kn: 'ಹಿಂದೆ ಕೃಷಿ ಭೂಮಿಯಾಗಿದ್ದರೆ DC Conversion Order (Sec. 95 KLR Act) & BDA/BMRDA ಲೇಔಟ್ ಅನುಮೋದನೆ',
          en: 'DC Conversion Order (Sec. 95 KLR Act) & layout approval if converted from agricultural land'
        }
      ],
      purposeExtras: purposeExtrasMap[purpose],
      criticalWarningKn:
        'ಮುಖ್ಯ ಎಚ್ಚರಿಕೆ: ಕಾವೇರಿ 2.0 ನಲ್ಲಿ ಬೆಂಗಳೂರು ಆಸ್ತಿ ನೋಂದಣಿಗೆ Final e-Khata ಕಡ್ಡಾಯವಾಗಿದೆ. ಖಾತಾ ಕೇವಲ ತೆರಿಗೆ ದಾಖಲೆ ಮಾತ್ರ — ಮಾಲೀಕತ್ವವನ್ನು ನೋಂದಾಯಿತ ಕ್ರಯಪತ್ರ (Sale Deed) ಮತ್ತು ಹಿಂದಿನ ದಾಖಲೆಗಳ ಸರಣಿಯೇ ಸಾಬೀತುಪಡಿಸುತ್ತದೆ.',
      criticalWarningEn:
        'Critical Alert: Final e-Khata is mandatory for Kaveri 2.0 registration in BBMP/GBA limits. Remember: Khata is only a municipal tax record — ownership is proved by registered Title Deeds.',
      recommendedPortalIds: ['eaasthi-bbmp', 'kaveri']
    };
  }

  if (area === 'URBAN_ULB') {
    return {
      areaTitleKn: 'ಕರ್ನಾಟಕ ನಗರಸಭೆ / ಪುರಸಭೆ / ಮಹಾನಗರ ಪಾಲಿಕೆ (ULB)',
      areaTitleEn: 'Karnataka Municipality / City Corporation (ULB)',
      authorityKn: 'ಪೌರಾಡಳಿತ ನಿರ್ದೇಶನಾಲಯ (DMA e-Aasthi) & ಕಾವೇರಿ 2.0',
      authorityEn: 'Directorate of Municipal Administration (e-Aasthi) & Kaveri 2.0',
      mandatoryDocs: [
        {
          kn: 'ULB e-Aasthi Form 2 (ಮಾಲೀಕತ್ವ/ಖಾತಾ) ಮತ್ತು Form 3 (ತೆರಿಗೆ ನಿರ್ಧರಣಾ ವಹಿ)',
          en: 'ULB e-Aasthi Form 2 (Khata extract) & Form 3 (Assessment extract)'
        },
        {
          kn: 'ಕಾವೇರಿ 2.0 ಋಣಭಾರ ಪ್ರಮಾಣಪತ್ರ (EC — Form 15 / 16)',
          en: 'Kaveri 2.0 Encumbrance Certificate (Form 15 / 16)'
        },
        {
          kn: 'ಸ್ಥಳೀಯ ನಗರಾಭಿವೃದ್ಧಿ ಪ್ರಾಧಿಕಾರ (MUDA / KUDA / Town Planning) ಲೇಔಟ್ ಅನುಮೋದನೆ & DC Conversion',
          en: 'Local Urban Development Authority / Town Planning approval & DC Conversion Order'
        },
        {
          kn: 'ಇತ್ತೀಚಿನ ಪಾಲಿಕೆ ಆಸ್ತಿ ತೆರಿಗೆ ಪಾವತಿ ರಸೀದಿ ಮತ್ತು ಕಟ್ಟಡ ಪರವಾನಗಿ',
          en: 'Latest Municipal Property Tax Receipt & Building Licence'
        }
      ],
      purposeExtras: purposeExtrasMap[purpose],
      criticalWarningKn:
        'ಮುಖ್ಯ ಎಚ್ಚರಿಕೆ: ನಗರ ಸ್ಥಳೀಯ ಸಂಸ್ಥೆ ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ಅನಧಿಕೃತ ಲೇಔಟ್‌ಗಳಿಗೆ Form 3 ಸಿಗದಿದ್ದರೆ ನೋಂದಣಿ ಮತ್ತು ಬ್ಯಾಂಕ್ ಸಾಲಕ್ಕೆ ತೊಂದರೆಯಾಗುತ್ತದೆ. ಖರೀದಿಗೆ ಮುನ್ನ eaasthi.karnataka.gov.in ನಲ್ಲಿ PID ಪರಿಶೀಲಿಸಿ.',
      criticalWarningEn:
        'Critical Alert: Unapproved layouts in ULB areas may lack valid Form 3 e-Khata, blocking registration and bank loans. Verify the PID directly on eaasthi.karnataka.gov.in before paying any advance.',
      recommendedPortalIds: ['eaasthi-ulb', 'kaveri']
    };
  }

  if (area === 'GRAM_PANCHAYAT') {
    return {
      areaTitleKn: 'ಗ್ರಾಮ ಪಂಚಾಯತಿ ವ್ಯಾಪ್ತಿ (ಕೃಷಿಯೇತರ ನಿವೇಶನ / ಮನೆ)',
      areaTitleEn: 'Gram Panchayat Limits (Non-Agricultural Site / House)',
      authorityKn: 'ಗ್ರಾಮೀಣಾಭಿವೃದ್ಧಿ ಮತ್ತು ಪಂಚಾಯತ್ ರಾಜ್ ಇಲಾಖೆ (RDPR e-Swathu) & ಕಾವೇರಿ 2.0',
      authorityEn: 'RDPR e-Swathu Portal & Kaveri 2.0',
      mandatoryDocs: [
        {
          kn: 'ಇ-ಸ್ವತ್ತು Form 9 (ನಮೂನೆ 9 — ಗ್ರಾಮಠಾಣಾ ಅಥವಾ DC ಪರಿವರ್ತಿತ ಆಸ್ತಿ ಪ್ರಮಾಣಪತ್ರ)',
          en: 'e-Swathu Form 9 (Property ownership/assessment extract for Gramatana / DC converted land)'
        },
        {
          kn: 'ಇ-ಸ್ವತ್ತು Form 11B (ನಮೂನೆ 11ಬಿ — ತೆರಿಗೆ ಬೇಡಿಕೆ ವಹಿ, ಡಿಜಿಟಲ್ ಸಹಿ & QR ಕೋಡ್ ಸಹಿತ)',
          en: 'e-Swathu Form 11B (Tax Demand Register with digital signature & QR code)'
        },
        {
          kn: 'ಗ್ರಾಮಠಾಣಾ ಹೊರಗಿನ ನಿವೇಶನವಾಗಿದ್ದರೆ ಕಡ್ಡಾಯ DC Conversion Order & Town Planning ಅನುಮೋದನೆ',
          en: 'Mandatory DC Conversion Order & Town Planning approval if outside Gramatana'
        },
        {
          kn: 'ಕಾವೇರಿ 2.0 ಋಣಭಾರ ಪ್ರಮಾಣಪತ್ರ (EC — Form 15 / 16)',
          en: 'Kaveri 2.0 Encumbrance Certificate (Form 15 / 16)'
        }
      ],
      purposeExtras: purposeExtrasMap[purpose],
      criticalWarningKn:
        'ಮುಖ್ಯ ಎಚ್ಚರಿಕೆ: ಗ್ರಾಮ ಪಂಚಾಯತಿ ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ನಕಲಿ/ಕೈಬರಹದ Form 9 & 11B ವಂಚನೆಗಳು ಹೆಚ್ಚು. eswathu.karnataka.gov.in ನಲ್ಲಿ ಆಸ್ತಿ ID ಹಾಕಿ PDO ಡಿಜಿಟಲ್ ಸಹಿ ಮತ್ತು QR ಕೋಡ್ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
      criticalWarningEn:
        'Critical Alert: Manual or forged Form 9/11B sheets are a major fraud vector. Always verify the Property ID and PDO digital signature live on eswathu.karnataka.gov.in.',
      recommendedPortalIds: ['eswathu', 'kaveri']
    };
  }

  return {
    areaTitleKn: 'ಕರ್ನಾಟಕ ಕೃಷಿ ಭೂಮಿ (Agricultural Land)',
    areaTitleEn: 'Karnataka Agricultural Land',
    authorityKn: 'ಕಂದಾಯ ಇಲಾಖೆ (ಭೂಮಿ ಪೋರ್ಟಲ್ — ತಹಶೀಲ್ದಾರ್ / ನಾಡಕಚೇರಿ) & ಕಾವೇರಿ 2.0',
    authorityEn: 'Revenue Department (Bhoomi Portal — Tahsildar) & Kaveri 2.0',
    mandatoryDocs: [
      {
        kn: 'ಇತ್ತೀಚಿನ i-RTC / ಪಹಣಿ (Bhoomi ಪೋರ್ಟಲ್ ₹15 — ಕಾಲಂ 3, 9, 10, 11 ಮತ್ತು 12 ಪರಿಶೀಲಿಸಿ)',
        en: 'Latest i-RTC / Pahani from Bhoomi portal (₹15 — inspect Columns 3, 9, 10, 11 & 12)'
      },
      {
        kn: 'ಮ್ಯುಟೇಶನ್ ವಹಿ ಪ್ರತಿಗಳು (Mutation Register — MR Extracts) ಮತ್ತು ಹಳೆಯ ಪಹಣಿಗಳು (1968 ರಿಂದ)',
        en: 'Mutation Register (MR) extracts & historical Pahani/RTCs tracing ownership'
      },
      {
        kn: 'ಆಕಾರಬಂದ್ (Aakarbandh), ಟಿಪ್ಪಣಿ (Tippan), ಹಿಸ್ಸಾ / ಪೋಡಿ (Phodi) ಮತ್ತು 11E ಸ್ಕೆಚ್ (ಭಾಗಶಃ ಮಾರಾಟಕ್ಕೆ)',
        en: 'Aakarbandh, Tippan, Phodi/Hissa map & 11E Sketch (mandatory for part-survey sale)'
      },
      {
        kn: 'PTCL (SC/ST ಮಂಜೂರಾತಿ ಭೂಮಿ) ಮತ್ತು ಭೂ ಸುಧಾರಣಾ ಕಾಯ್ದೆ (Sec. 79A/B/80) ಹಿನ್ನೆಲೆ ಪರಿಶೀಲನೆ',
        en: 'PTCL Act (SC/ST Granted Land) check & Endorsement of Non-Tenancy / Land Grant conditions'
      },
      {
        kn: 'ಕಾವೇರಿ 2.0 ಋಣಭಾರ ಪ್ರಮಾಣಪತ್ರ (EC — ಕನಿಷ್ಠ 13 ರಿಂದ 30 ವರ್ಷ)',
        en: 'Kaveri 2.0 Encumbrance Certificate (minimum 13–30 years)'
      }
    ],
    purposeExtras: purposeExtrasMap[purpose],
    criticalWarningKn:
      'ಮುಖ್ಯ ಎಚ್ಚರಿಕೆ: SC/ST ಮಂಜೂರಾತಿ ಭೂಮಿಯನ್ನು (PTCL Act) ಸರ್ಕಾರದ ಪೂರ್ವಾನುಮತಿ ಇಲ್ಲದೆ ಖರೀದಿಸಿದರೆ ಆ ಕ್ರಯಪತ್ರ ಕಾನೂನುಬದ್ಧವಾಗಿ ಶೂನ್ಯವಾಗಬಹುದು! ಹಾಗೆಯೇ ಪಹಣಿಯ ಕಾಲಂ 11 ರಲ್ಲಿ ಬ್ಯಾಂಕ್ ಸಾಲ ಅಥವಾ ಕೋರ್ಟ್ ಸ್ಟೇ ಇದೆಯೇ ಎಂದು ಕಡ್ಡಾಯವಾಗಿ ನೋಡಿ.',
    criticalWarningEn:
      'Critical Alert: Purchasing SC/ST granted land without prior Government permission violates the Karnataka PTCL Act, 1978 and risks cancellation of the sale. Always check RTC Column 11 for bank charges or court stays.',
    recommendedPortalIds: ['bhoomi', 'kaveri']
  };
}

export interface DocDecoderItem {
  id: DocDecoderId;
  titleKn: string;
  titleEn: string;
  subtitleKn: string;
  subtitleEn: string;
  portalName: string;
  portalUrl: string;
  fields: Array<{
    codeKn: string;
    codeEn: string;
    meaningKn: string;
    meaningEn: string;
    watchOutKn: string;
    watchOutEn: string;
  }>;
  goldenRuleKn: string;
  goldenRuleEn: string;
}

export const KA_DOC_DECODERS: DocDecoderItem[] = [
  {
    id: 'rtc',
    titleKn: 'ಭೂಮಿ ಪಹಣಿ / RTC ಡಿಕೋಡರ್',
    titleEn: 'Bhoomi RTC (Pahani) Decoder',
    subtitleKn: 'ಕೃಷಿ ಭೂಮಿಯ ಹಕ್ಕು, ವಿಸ್ತೀರ್ಣ, ಋಣಭಾರ ಮತ್ತು ಬೆಳೆ ವಿವರದ ಕಂದಾಯ ದಾಖಲೆ',
    subtitleEn: 'Record of Rights, Tenancy & Crops — Karnataka Revenue Department',
    portalName: 'Bhoomi (landrecords.karnataka.gov.in)',
    portalUrl: 'https://landrecords.karnataka.gov.in',
    fields: [
      {
        codeKn: 'ಕಾಲಂ 3 (ಒಟ್ಟು ವಿಸ್ತೀರ್ಣ & ಖರಾಬು)',
        codeEn: 'Column 3 (Total Extent & Kharab A/B)',
        meaningKn: 'ಭೂಮಿಯ ಎಕರೆ-ಗುಂಟೆ ವಿಸ್ತೀರ್ಣ ಮತ್ತು A-ಖರಾಬು / B-ಖರಾಬು ವಿವರ ತೋರಿಸುತ್ತದೆ.',
        meaningEn: 'Shows Acre-Gunta extent and Phot Kharab A or B classification.',
        watchOutKn: 'B-ಖರಾಬು (ರಸ್ತೆ, ಹಳ್ಳ, ಸಾರ್ವಜನಿಕ ಜಾಗ) ಸರ್ಕಾರಕ್ಕೆ ಸೇರಿದ್ದು — ಅದನ್ನು ಖಾಸಗಿಯಾಗಿ ಮಾರಲು ಬರುವುದಿಲ್ಲ.',
        watchOutEn: 'B-Kharab (public road/nala/reserve) vests with Government and cannot be privately sold.'
      },
      {
        codeKn: 'ಕಾಲಂ 9 (ಖಾತೆದಾರ / ಮಾಲೀಕರ ಹೆಸರು)',
        codeEn: 'Column 9 (Owner / Kabjedar Name)',
        meaningKn: 'ಕಂದಾಯ ದಾಖಲೆ ಪ್ರಕಾರ ಭೂಮಿಯ ಹಾಲಿ ಖಾತೆದಾರರ ಹೆಸರು ಮತ್ತು ಪ್ರತಿಯೊಬ್ಬರ ಪಾಲು.',
        meaningEn: 'Current registered holder(s) and individual share extent in revenue records.',
        watchOutKn: 'ಒಂದಕ್ಕಿಂತ ಹೆಚ್ಚು ಹೆಸರುಗಳಿದ್ದರೆ (ಜಂಟಿ ಖಾತೆ) ಎಲ್ಲರ ಸಹಿ ಅಥವಾ ಪೋಡಿ/ವಿಭಾಗ ಪತ್ರ ಅಗತ್ಯ.',
        watchOutEn: 'If multiple co-owners appear (Joint Khata), all co-owners must sign or execute partition/Phodi.'
      },
      {
        codeKn: 'ಕಾಲಂ 10 (ಸ್ವಾಧೀನದ ಮೂಲ / MR ಸಂಖ್ಯೆ)',
        codeEn: 'Column 10 (Mode of Acquisition / MR No.)',
        meaningKn: 'ಆಸ್ತಿ ಹೇಗೆ ಬಂತು (ಕ್ರಯ, ಪೌತಿ/ವಾರಸು, ದಾನ, ಮಂಜೂರಾತಿ) ಮತ್ತು ಮ್ಯುಟೇಶನ್ ಸಂಖ್ಯೆ (MR).',
        meaningEn: 'How ownership passed (Sale, Inheritance, Gift, Grant) along with Mutation Register (MR) number.',
        watchOutKn: '"ಮಂಜೂರಾತಿ / Grant / Saguvali" ಎಂದು ಕಂಡರೆ PTCL ಮತ್ತು ಪರಭಾರೆ ನಿಷೇಧ ಅವಧಿ ಕಡ್ಡಾಯವಾಗಿ ಪರಿಶೀಲಿಸಿ.',
        watchOutEn: 'If it says "Grant / Saguvali", strictly verify PTCL Act & non-alienation clauses before buying.'
      },
      {
        codeKn: 'ಕಾಲಂ 11 (ಇತರೆ ಹಕ್ಕುಗಳು & ಋಣಭಾರ ★)',
        codeEn: 'Column 11 (Other Rights & Liabilities ★)',
        meaningKn: 'ಅತ್ಯಂತ ಮುಖ್ಯ ಕಾಲಂ: ಬ್ಯಾಂಕ್ ಸಾಲ, ಸೊಸೈಟಿ ಅಡಮಾನ, ನ್ಯಾಯಾಲಯದ ತಡೆಯಾಜ್ಞೆ (Stay), ಭೂಸ್ವಾಧೀನ (KIADB/BDA).',
        meaningEn: 'Most critical column: Bank loans, co-op charges, court stay orders, or land acquisition notices.',
        watchOutKn: 'ಕಾಲಂ 11 ರಲ್ಲಿ ಯಾವುದೇ ಸಾಲ ಅಥವಾ ದಾವೆ ಬರೆದಿದ್ದರೆ, ಅದು ಕಾನೂನುಬದ್ಧವಾಗಿ ರದ್ದಾಗುವವರೆಗೆ ಮುಂಗಡ ಹಣ ಕೊಡಬೇಡಿ.',
        watchOutEn: 'Never pay advance if Column 11 lists an active mortgage, stay order, or acquisition until cleared.'
      },
      {
        codeKn: 'ಕಾಲಂ 12 (ಸಾಗುವಳಿದಾರ & ಬೆಳೆ ವಿವರ)',
        codeEn: 'Column 12 (Cultivator & Crop Details)',
        meaningKn: 'ಜಮೀನಿನಲ್ಲಿ ವಾಸ್ತವವಾಗಿ ಕೃಷಿ ಮಾಡುತ್ತಿರುವವರು ಯಾರು (ಸ್ವಂತ ಸಾಗುವಳಿ ಅಥವಾ ಗೇಣಿದಾರ).',
        meaningEn: 'Who physically cultivates the land (self-cultivation vs third-party cultivator).',
        watchOutKn: 'ಕಾಲಂ 9 ಮತ್ತು ಕಾಲಂ 12 ರಲ್ಲಿ ಬೇರೆ ಬೇರೆ ಹೆಸರು ಇದ್ದರೆ ಸ್ವಾಧೀನ (Possession) ವಿವಾದ ಇರಬಹುದು.',
        watchOutEn: 'Mismatch between Column 9 (owner) and Column 12 (cultivator) can indicate possession/tenancy dispute.'
      }
    ],
    goldenRuleKn:
      'ಕಾನೂನು ನಿಯಮ: RTC (ಪಹಣಿ) ಕಂದಾಯ ಮತ್ತು ಸ್ವಾಧೀನದ ಬಲವಾದ ಸಾಕ್ಷ್ಯ (Sec. 133 KLR Act), ಆದರೆ ಅದು ಒಂದೇ ಮಾಲೀಕತ್ವದ ಅಂತಿಮ ಪತ್ರವಲ್ಲ — ನೋಂದಾಯಿತ ಕ್ರಯಪತ್ರ ಹಾಗೂ MR ಜೊತೆ ತಾಳೆ ಹಾಕಿ.',
    goldenRuleEn:
      'Legal Rule: RTC carries presumptive value for revenue entries (Sec. 133 KLR Act), but is not standalone title — always verify alongside registered title deeds and MR extracts.'
  },
  {
    id: 'ec',
    titleKn: 'ಕಾವೇರಿ 2.0 EC (ಋಣಭಾರ ಪ್ರಮಾಣಪತ್ರ)',
    titleEn: 'Kaveri 2.0 Encumbrance Certificate (EC)',
    subtitleKn: 'ಸಬ್-ರಿಜಿಸ್ಟ್ರಾರ್ ಕಚೇರಿಯಲ್ಲಿ ಆಸ್ತಿಯ ಮೇಲೆ ನಡೆದ ನೋಂದಾಯಿತ ವ್ಯವಹಾರಗಳ ಇತಿಹಾಸ',
    subtitleEn: 'Sub-Registrar record of registered sales, mortgages, gifts & releases',
    portalName: 'Kaveri 2.0 (kaveri.karnataka.gov.in)',
    portalUrl: 'https://kaveri.karnataka.gov.in',
    fields: [
      {
        codeKn: 'Form 15 (ನಮೂನೆ 15 — ವ್ಯವಹಾರ ಇದೆ)',
        codeEn: 'Form 15 (Transactions Recorded)',
        meaningKn: 'ನೀವು ಹುಡುಕಿದ ಅವಧಿಯಲ್ಲಿ ಆಸ್ತಿಯ ಮೇಲೆ ಕ್ರಯ, ಅಡಮಾನ (Mortgage), ದಾನ, ವಿಭಾಗ ಅಥವಾ ಬಿಡುಗಡೆ ಪತ್ರ ನೋಂದಣಿಯಾಗಿದೆ.',
        meaningEn: 'Lists every registered sale, mortgage, gift, partition, or release deed during the search period.',
        watchOutKn: 'ಹಿಂದಿನ ಬ್ಯಾಂಕ್ ಅಡಮಾನ (Deposit of Title Deeds / Mortgage) ದಾಖಲಾಗಿದ್ದರೆ, ಅದರ "Discharge / Reconveyance" ಎಂಟ್ರಿ ಇದೆಯೇ ನೋಡಿ.',
        watchOutEn: 'If a mortgage entry exists, verify a matching subsequent Discharge / Reconveyance deed entry.'
      },
      {
        codeKn: 'Form 16 (ನಮೂನೆ 16 — ಶೂನ್ಯ ಋಣಭಾರ / Nil EC)',
        codeEn: 'Form 16 (Nil Encumbrance)',
        meaningKn: 'ನಿಗದಿತ ಅವಧಿಯಲ್ಲಿ ಸಬ್-ರಿಜಿಸ್ಟ್ರಾರ್ ಕಚೇರಿಯಲ್ಲಿ ಆ ಆಸ್ತಿಯ ಮೇಲೆ ಯಾವುದೇ ನೋಂದಾಯಿತ ವ್ಯವಹಾರ ನಡೆದಿಲ್ಲ.',
        meaningEn: 'Certifies that no registered transactions were recorded for the property during that date range.',
        watchOutKn: 'ತಪ್ಪಾದ ಸರ್ವೆ/ಸೈಟ್ ಸಂಖ್ಯೆ ಅಥವಾ ಚಕ್ಕುಬಂದಿ (Boundaries) ಹಾಕಿದರೂ Form 16 ಬರಬಹುದು — ವಿವರ ನಿಖರವಾಗಿರಲಿ.',
        watchOutEn: 'Searching with a typo in survey/site number can wrongly produce a Nil Form 16 — double-check boundaries.'
      },
      {
        codeKn: 'ಚಕ್ಕುಬಂದಿ & ವಿಸ್ತೀರ್ಣ (Schedule & Boundaries)',
        codeEn: 'Property Schedule & Boundaries',
        meaningKn: 'ಪೂರ್ವ, ಪಶ್ಚಿಮ, ಉತ್ತರ, ದಕ್ಷಿಣ ದಿಕ್ಕುಗಳ ಗಡಿಗಳು ಮತ್ತು ಸೈಟ್/ಸರ್ವೆ ನಂಬರ್.',
        meaningEn: 'East, West, North, South boundaries and exact site/survey/khata identifiers.',
        watchOutKn: 'ಮೂಲ ಕ್ರಯಪತ್ರ, EC ಮತ್ತು ಸ್ಥಳದ ವಾಸ್ತವಿಕ ಅಳತೆ ಒಂದಕ್ಕೊಂದು ಹೊಂದಾಣಿಕೆಯಾಗಬೇಕು.',
        watchOutEn: 'Schedule boundaries in EC must match the Sale Deed and physical site measurements.'
      }
    ],
    goldenRuleKn:
      'ಕಾನೂನು ಮಿತಿ: EC ಕೇವಲ ಸಬ್-ರಿಜಿಸ್ಟ್ರಾರ್ ಕಚೇರಿಯಲ್ಲಿ "ನೋಂದಾಯಿತ" ಪತ್ರಗಳನ್ನು ಮಾತ್ರ ತೋರಿಸುತ್ತದೆ. ನೋಂದಣಿಯಾಗದ ಒಪ್ಪಂದಗಳು, ಕೋರ್ಟ್ ದಾವೆಗಳು, ಆದಾಯ ತೆರಿಗೆ ಬಾಕಿ ಅಥವಾ ಮೌಖಿಕ ವಿಭಾಗಗಳು EC ನಲ್ಲಿ ಕಾಣಿಸುವುದಿಲ್ಲ!',
    goldenRuleEn:
      'Crucial Legal Caveat: An EC reflects ONLY registered Sub-Registrar documents. It does NOT automatically reveal unregistered agreements, pending civil court suits, tax arrears, or oral family partitions.'
  },
  {
    id: 'ekhata',
    titleKn: 'ಬಿಬಿಎಂಪಿ / GBA ಇ-ಆಸ್ತಿ (A-ಖಾತಾ vs B-ಖಾತಾ)',
    titleEn: 'BBMP / GBA e-Aasthi (Final e-Khata)',
    subtitleKn: 'ಬೆಂಗಳೂರು ಮತ್ತು ನಗರ ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಗಳ ಡಿಜಿಟಲ್ ಆಸ್ತಿ ತೆರಿಗೆ & ಖಾತಾ ವ್ಯವಸ್ಥೆ',
    subtitleEn: 'Digital property tax & Khata register in Bengaluru & Karnataka ULBs',
    portalName: 'BBMP e-Aasthi (bbmpeaasthi.karnataka.gov.in)',
    portalUrl: 'https://bbmpeaasthi.karnataka.gov.in',
    fields: [
      {
        codeKn: 'Final e-Khata (EPID ಸಂಖ್ಯೆ)',
        codeEn: 'Final e-Khata (EPID Number)',
        meaningKn: 'ಕಾವೇರಿ 2.0 ನೋಂದಣಿಗೆ ಜೋಡಣೆಯಾದ ಆಧಾರ್-ಪರಿಶೀಲಿತ, GPS ಫೋಟೋ ಸಹಿತ ಡಿಜಿಟಲ್ ಖಾತಾ.',
        meaningEn: 'Aadhaar-verified, geo-tagged digital Khata linked directly with Kaveri 2.0 registration.',
        watchOutKn: 'Draft e-Khata ಸಾಕಾಗುವುದಿಲ್ಲ — ನೋಂದಣಿಗೆ Final e-Khata ಡೌನ್‌ಲೋಡ್ ಮಾಡಿಟ್ಟುಕೊಳ್ಳಬೇಕು (ಸಹಾಯವಾಣಿ: 9480683695).',
        watchOutEn: 'Draft e-Khata is not enough for sale registration — obtain Final e-Khata (Helpline: 9480683695).'
      },
      {
        codeKn: 'A-ಖಾತಾ (A-ರಿಜಿಸ್ಟರ್ — ಅಧಿಕೃತ ಖಾತಾ)',
        codeEn: 'A-Khata (A-Register)',
        meaningKn: 'ಕೃಷಿಯೇತರ ಭೂಪರಿವರ್ತನೆ (DC Conversion), BDA/BBMP ಅನುಮೋದನೆ ಮತ್ತು ಸಂಪೂರ್ಣ ತೆರಿಗೆ ಪಾವತಿಯಾದ ಕಾನೂನುಬದ್ಧ ಆಸ್ತಿ.',
        meaningEn: 'Fully compliant urban property with DC conversion, approved layout/plan & regularised municipal tax.',
        watchOutKn: 'A-Khata ಇದ್ದರೂ ಮೂಲ ಕ್ರಯಪತ್ರ, EC ಮತ್ತು ನಕ್ಷೆ ಮಂಜೂರಾತಿ (Sanctioned Plan) ಪ್ರತ್ಯೇಕವಾಗಿ ಪರಿಶೀಲಿಸಿ.',
        watchOutEn: 'Even with A-Khata, separately verify original Sale Deed, EC, and Building Plan deviations.'
      },
      {
        codeKn: 'B-Khata (B-Register — ಎಚ್ಚರಿಕೆ)',
        codeEn: 'B-Khata (B-Register — Caution)',
        meaningKn: 'ಅನಧಿಕೃತ ಲೇಔಟ್, DC Conversion ಇಲ್ಲದ ಅಥವಾ ನಿಯಮ ಉಲ್ಲಂಘಿಸಿದ ಆಸ್ತಿಗಳಿಂದ ತೆರಿಗೆ ವಸೂಲಿ ಮಾಡಲು ಇಟ್ಟ ಪ್ರತ್ಯೇಕ ವಹಿ.',
        meaningEn: 'Separate municipal tax demand register for properties lacking conversion/layout approval or having violations.',
        watchOutKn: 'B-Khata ನಿಂದ ರಾಷ್ಟ್ರೀಕೃತ ಬ್ಯಾಂಕ್ ಸಾಲ, ಕಟ್ಟಡ ನಕ್ಷೆ ಮಂಜೂರಾತಿ ಅಥವಾ ಮರುಮಾರಾಟಕ್ಕೆ ಗಂಭೀರ ಅಡೆತಡೆ ಇರುತ್ತದೆ.',
        watchOutEn: 'B-Khata properties face serious hurdles for nationalized bank loans, building permits & resale.'
      }
    ],
    goldenRuleKn:
      'ಸುಪ್ರೀಂ ಕೋರ್ಟ್ & ಕರ್ನಾಟಕ ಹೈಕೋರ್ಟ್ ಸಿದ್ಧಾಂತ: ಖಾತಾ ಕೇವಲ ಪುರಸಭೆ ತೆರಿಗೆ ವಸೂಲಿ ದಾಖಲೆ ಮಾತ್ರ — ಅದು ಮಾಲೀಕತ್ವದ ಪತ್ರ (Title Deed) ಅಲ್ಲ. ಖಾತಾ ಇದ್ದ ಮಾತ್ರಕ್ಕೆ ಮಾಲೀಕತ್ವ ಸಾಬೀತಾಗುವುದಿಲ್ಲ.',
    goldenRuleEn:
      'Settled Law: Khata is purely a fiscal/taxation entry and NEVER confers title by itself. Ownership flows from a valid registered conveyance deed and clear chain of title.'
  },
  {
    id: 'eswathu',
    titleKn: 'ಗ್ರಾಮ ಪಂಚಾಯತಿ ಇ-ಸ್ವತ್ತು (Form 9 & 11B)',
    titleEn: 'Gram Panchayat e-Swathu (Form 9 & 11B)',
    subtitleKn: 'ಗ್ರಾಮ ಪಂಚಾಯತಿ ವ್ಯಾಪ್ತಿಯ ಮನೆ ಮತ್ತು ಕೃಷಿಯೇತರ ನಿವೇಶನಗಳ ಕಡ್ಡಾಯ ದಾಖಲೆ',
    subtitleEn: 'Mandatory RDPR digital records for Gram Panchayat non-agricultural properties',
    portalName: 'e-Swathu (eswathu.karnataka.gov.in)',
    portalUrl: 'https://eswathu.karnataka.gov.in',
    fields: [
      {
        codeKn: 'Form 9 (ನಮೂನೆ 9 — ಆಸ್ತಿ ವಿವರ)',
        codeEn: 'Form 9 (Property Ownership Extract)',
        meaningKn: 'ಗ್ರಾಮಠಾಣಾ ವ್ಯಾಪ್ತಿಯ ಮನೆ/ನಿವೇಶನ ಅಥವಾ DC Conversion + Town Planning ಅನುಮೋದಿತ ಆಸ್ತಿಗೆ ಪಂಚಾಯತಿ ನೀಡುವ ಪ್ರಮಾಣಪತ್ರ.',
        meaningEn: 'Issued by Gram Panchayat for Gramatana properties or DC-converted & Town Planning approved plots.',
        watchOutKn: 'ಕೃಷಿ ಜಮೀನನ್ನು ಕಾನೂನುಬಾಹಿರವಾಗಿ ಸೈಟ್ ಮಾಡಿ ಮಾರುವ "Revenue Sites" ಗೆ ಅಧಿಕೃತ Form 9 ಸಿಗುವುದಿಲ್ಲ.',
        watchOutEn: 'Unconverted "Revenue Sites" carved out of farmland cannot legitimately obtain valid Form 9.'
      },
      {
        codeKn: 'Form 11B (ನಮೂನೆ 11ಬಿ — ತೆರಿಗೆ ವಹಿ)',
        codeEn: 'Form 11B (Tax Demand Register)',
        meaningKn: 'ಆ ಆಸ್ತಿಯ ವಾರ್ಷಿಕ ತೆರಿಗೆ, ಕಟ್ಟಡ/ನಿವೇಶನದ ಅಳತೆ ಮತ್ತು ಪ್ರಸ್ತುತ ಖಾತೆದಾರರ ವಿವರ.',
        meaningEn: 'Records tax assessment, dimensions, and current khata holder for non-agricultural property.',
        watchOutKn: 'ಕಾವೇರಿ 2.0 ನೋಂದಣಿಗೆ Form 9 ಮತ್ತು Form 11B ಎರಡೂ ಆನ್‌ಲೈನ್ e-Swathu ಐಡಿಯೊಂದಿಗೆ ಹೊಂದಿಕೆಯಾಗಬೇಕು.',
        watchOutEn: 'Both Form 9 and Form 11B must match live e-Swathu portal IDs for Kaveri 2.0 registration.'
      }
    ],
    goldenRuleKn:
      'ಪರಿಶೀಲನಾ ಕ್ರಮ: ಮುದ್ರಿತ ಕಾಗದ ನಂಬಬೇಡಿ — eswathu.karnataka.gov.in ನಲ್ಲಿ "Search Property" ತೆರೆದು QR ಕೋಡ್ ಮತ್ತು PDO ಡಿಜಿಟಲ್ ಸಹಿ ನೇರವಾಗಿ ದೃಢಪಡಿಸಿಕೊಳ್ಳಿ.',
    goldenRuleEn:
      'Verification Rule: Never rely on printed paper alone — verify the live e-Swathu Property ID, QR code, and PDO digital signature directly on eswathu.karnataka.gov.in.'
  }
];

export const KA_PROPERTY_RED_FLAGS = [
  {
    id: 'col11',
    kn: 'ಪಹಣಿ (RTC) ಕಾಲಂ 11 ರಲ್ಲಿ ಬ್ಯಾಂಕ್ ಸಾಲ, ಸೊಸೈಟಿ ಅಡಮಾನ ಅಥವಾ ಕೋರ್ಟ್ ಸ್ಟೇ ನಮೂದಾಗಿದೆ',
    en: 'RTC Column 11 shows an active bank loan, co-operative charge, or civil court stay order'
  },
  {
    id: 'bkhata',
    kn: 'B-Khata ಅಥವಾ Revenue Site ಅನ್ನು "A-Khata / ಕನ್ವರ್ಷನ್ ಆಗಿದೆ" ಎಂದು ಮೌಖಿಕವಾಗಿ ಹೇಳಿ ಮಾರಲಾಗುತ್ತಿದೆ',
    en: 'B-Khata or unconverted Revenue Site verbally promised as "A-Khata / conversion in process"'
  },
  {
    id: 'ptcl',
    kn: 'ಹಳೆಯ ಪಹಣಿ/MR ನಲ್ಲಿ SC/ST ಮಂಜೂರಾತಿ (Grant Land — PTCL Act) ಇದೆ, ಆದರೆ ಸರ್ಕಾರದ ಮಾರಾಟ ಅನುಮತಿ ಇಲ್ಲ',
    en: 'Historical RTC/MR indicates SC/ST Granted Land (PTCL Act) without prior Government sale permission'
  },
  {
    id: 'ec-mortgage',
    kn: 'EC (Form 15) ನಲ್ಲಿ ಹಳೆಯ ಅಡಮಾನ (Mortgage) ದಾಖಲಾಗಿದೆ, ಆದರೆ ಸಾಲ ತೀರಿಸಿದ Discharge ಪತ್ರ ನೋಂದಣಿಯಾಗಿಲ್ಲ',
    en: 'EC Form 15 lists an old bank mortgage with no subsequent registered Discharge / Reconveyance deed'
  },
  {
    id: 'gpa',
    kn: 'ಮೂಲ ಮಾಲೀಕರ ಬದಲು ನೋಂದಣಿಯಾಗದ GPA ಅಥವಾ ಕೇವಲ Agreement of Sale ಮೇಲೆ ಆಸ್ತಿ ಮಾರಾಟ',
    en: 'Sale offered via unregistered GPA or bare Agreement of Sale instead of registered conveyance by owner'
  },
  {
    id: 'heirs',
    kn: 'ಪಿತ್ರಾರ್ಜಿತ ಆಸ್ತಿಯಲ್ಲಿ ಕುಟುಂಬ ವೃಕ್ಷ (Family Tree) ಇಲ್ಲದೆ ಅಥವಾ ಹೆಣ್ಣುಮಕ್ಕಳು/ಎಲ್ಲಾ ವಾರಸುದಾರರ ಸಹಿ ಇಲ್ಲದೆ ಮಾರಾಟ',
    en: 'Ancestral property sold without Genealogical Tree or signatures of all legal heirs (including daughters)'
  },
  {
    id: 'bkharab',
    kn: 'ಪಹಣಿ ಕಾಲಂ 3 ರಲ್ಲಿರುವ B-ಖರಾಬು (ಸಾರ್ವಜನಿಕ ರಸ್ತೆ/ಹಳ್ಳ/ಕೆರೆ ಬಫರ್ ಝೋನ್) ವಿಸ್ತೀರ್ಣವನ್ನೂ ಸೇರಿಸಿ ಮಾರಾಟ',
    en: 'Sale extent includes B-Kharab (public road/rajakaluve/lake buffer zone) which vests with Government'
  },
  {
    id: 'extent-mismatch',
    kn: 'ಕ್ರಯಪತ್ರ, e-Khata / e-Swathu, EC ಮತ್ತು ಭೌತಿಕ ಅಳತೆ ನಡುವೆ ಚಕ್ಕುಬಂದಿ ಅಥವಾ ಚದರ ಅಡಿ ವ್ಯತ್ಯಾಸ',
    en: 'Mismatch in boundaries or area measurements across Sale Deed, e-Khata/e-Swathu, EC, and actual site'
  }
] as const;

export const KA_PROPERTY_FIVE_QUESTIONS = [
  {
    id: 1,
    qKn: '1. ಕಾನೂನು ಏನು ಹೇಳುತ್ತದೆ?',
    qEn: '1. What does the law say?',
    aKn: 'ಆಸ್ತಿ ವರ್ಗಾವಣೆ ಕಾಯ್ದೆ (Transfer of Property Act, 1882) ಮತ್ತು ನೋಂದಣಿ ಕಾಯ್ದೆ (Registration Act, 1908 Sec. 17) ಅಡಿ ₹100 ಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಸ್ಥಿರಾಸ್ತಿ ಮಾಲೀಕತ್ವವು ನೋಂದಾಯಿತ ಪತ್ರದಿಂದ (Sale/Gift/Partition Deed) ಮಾತ್ರ ವರ್ಗಾವಣೆಯಾಗುತ್ತದೆ. RTC, e-Khata ಮತ್ತು e-Swathu ಕಂದಾಯ/ಪುರಸಭೆ ದಾಖಲೆಗಳಾಗಿದ್ದು, ನೋಂದಣಿ ಮತ್ತು ತೆರಿಗೆ ಪಾವತಿಗೆ ಅತ್ಯಗತ್ಯ.',
    aEn: 'Under the Transfer of Property Act, 1882 and Sec. 17 of the Registration Act, 1908, title to immovable property transfers only through a properly stamped, registered deed. RTC, e-Khata, and e-Swathu are statutory revenue/municipal records essential for verification and registration.'
  },
  {
    id: 2,
    qKn: '2. ಅಧಿಕೃತ ಮೂಲ ಎಲ್ಲಿದೆ?',
    qEn: '2. Where does it come from?',
    aKn: 'ಕರ್ನಾಟಕ ಭೂ ಕಂದಾಯ ಕಾಯ್ದೆ 1964 (Bhoomi — landrecords.karnataka.gov.in), ನೋಂದಣಿ & ಮುದ್ರಾಂಕ ಇಲಾಖೆ (Kaveri 2.0 — kaveri.karnataka.gov.in), BBMP/GBA e-Aasthi (bbmpeaasthi.karnataka.gov.in) ಮತ್ತು RDPR e-Swathu (eswathu.karnataka.gov.in).',
    aEn: 'Karnataka Land Revenue Act, 1964 (Bhoomi), Dept. of Stamps & Registration (Kaveri 2.0), BBMP/GBA e-Aasthi, and RDPR e-Swathu official Karnataka government portals.'
  },
  {
    id: 3,
    qKn: '3. ಇದು ಈಗ ಮತ್ತು ಕರ್ನಾಟಕದಲ್ಲಿ ಅನ್ವಯಿಸುತ್ತದೆಯೇ?',
    qEn: '3. Is it current and applicable in Karnataka?',
    aKn: 'ಹೌದು. ಕರ್ನಾಟಕದಲ್ಲಿ ಕಾವೇರಿ 2.0 ಮೂಲಕ ಆಸ್ತಿ ನೋಂದಣಿಗೆ BBMP/GBA ವ್ಯಾಪ್ತಿಯಲ್ಲಿ Final e-Khata, ನಗರಸಭೆಗಳಲ್ಲಿ ULB e-Aasthi (Form 2/3), ಗ್ರಾಮ ಪಂಚಾಯತಿಗಳಲ್ಲಿ e-Swathu (Form 9 & 11B) ಮತ್ತು ಕೃಷಿ ಭೂಮಿಗೆ Bhoomi RTC/11E ಸ್ಕೆಚ್ ಪ್ರಸ್ತುತ ಕಡ್ಡಾಯವಾಗಿವೆ.',
    aEn: 'Yes. For Kaveri 2.0 property registration in Karnataka, Final e-Khata (BBMP/GBA), ULB e-Aasthi, e-Swathu Form 9 & 11B (Gram Panchayats), and Bhoomi RTC/11E sketch (agricultural land) are currently enforced.'
  },
  {
    id: 4,
    qKn: '4. ಹಕ್ಕುಗಳು, ಅಪಾಯಗಳು, ಮಿತಿಗಳು ಮತ್ತು ಪರ್ಯಾಯ ಮಾರ್ಗಗಳು?',
    qEn: '4. Rights, risks, limitations & lawful alternatives?',
    aKn: '• ಆನ್‌ಲೈನ್ ದಾಖಲೆಗಳು (RTC/EC/e-Khata) ಪ್ರಾಥಮಿಕ ಪರಿಶೀಲನೆಗೆ ಅತ್ಯುತ್ತಮ; ಆದರೆ EC ಯಲ್ಲಿ ನೋಂದಣಿಯಾಗದ ಒಪ್ಪಂದಗಳು ಅಥವಾ ಬಾಕಿ ಇರುವ ಸಿವಿಲ್ ಕೋರ್ಟ್ ದಾವೆಗಳು ಕಾಣಿಸದೇ ಇರಬಹುದು.\n• ಖಾತಾ / ಪಹಣಿ ತಪ್ಪಾಗಿದ್ದರೆ ಕಂದಾಯ ಮೇಲ್ಮನವಿ (AC Court — Sec. 136(2) KLR Act), ಸಕಾಲ (Sakala) ಅಥವಾ RTI ಮೂಲಕ ಅಧಿಕೃತ ಪ್ರತಿ ಪಡೆಯಬಹುದು.\n• ಗಡಿ/ಪಾಲು ವಿವಾದಗಳಿಗೆ ಕೋರ್ಟ್ ದಾವೆಗಿಂತ ಮುನ್ನ ಲೋಕ ಅದಾಲತ್ ಅಥವಾ ಮಧ್ಯಸ್ಥಿಕೆ (Mediation) ಪರಿಗಣಿಸಬಹುದು.',
    aEn: '• Online portals are essential first checks, but EC may miss unregistered claims or pending civil suits.\n• Wrong revenue entries can be challenged via statutory appeal before the Assistant Commissioner (Sec. 136(2) KLR Act), Sakala tracking, or RTI.\n• For family/boundary disputes, Lok Adalat or Mediation is a lawful, low-cost alternative before litigation.'
  },
  {
    id: 5,
    qKn: '5. ಮುಂದಿನ ಸರಿಯಾದ ಹೆಜ್ಜೆ & ಸಿದ್ಧಪಡಿಸಬೇಕಾದ ದಾಖಲೆಗಳು?',
    qEn: '5. Next appropriate step & what to prepare?',
    aKn: 'ಯಾವುದೇ ಮುಂಗಡ ಹಣ (Token Advance) ನೀಡುವ ಮುನ್ನ ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗಳಲ್ಲಿ RTC/EC/e-Khata ಸ್ವತಃ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ ಪರಿಶೀಲಿಸಿ. ಬಳಿಕ 30 ವರ್ಷಗಳ ದಾಖಲೆಗಳ ಸರಣಿಯನ್ನು ಕರ್ನಾಟಕದ ಅನುಭವಿ ಆಸ್ತಿ ವಕೀಲರಿಂದ ಲಿಖಿತ Legal Title Opinion ಮಾಡಿಸಿಕೊಳ್ಳಿ.',
    aEn: 'Before paying any token advance, independently download RTC/EC/e-Khata from the official Karnataka portals. Then obtain a written Legal Title Opinion on the 30-year chain of title from a qualified Karnataka property advocate.'
  }
] as const;