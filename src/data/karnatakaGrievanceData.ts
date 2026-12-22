import type { Lang } from '../i18n/config';
import { rankSmartMatches } from '../utils/smartLegalSearch';

export type GrievanceCategoryId = 'ALL' | 'STATE_CIVIC' | 'PROPERTY_RERA' | 'POLICE_CORRUPTION' | 'CONSUMER_LABOUR';

export interface VerifiedPortalLink {
  labelKn: string;
  labelEn: string;
  url: string;
}

export interface EscalationStep {
  levelLabelKn: string;
  levelLabelEn: string;
  authorityKn: string;
  authorityEn: string;
  actionKn: string;
  actionEn: string;
  slaKn: string;
  slaEn: string;
}

export interface KarnatakaGrievanceTrack {
  id: string;
  category: Exclude<GrievanceCategoryId, 'ALL'>;
  badgeKn: string;
  badgeEn: string;
  titleKn: string;
  titleEn: string;
  summaryKn: string;
  summaryEn: string;
  lawBasis: string;
  helplineCode: string;
  helplineLabelKn: string;
  helplineLabelEn: string;
  keywords: readonly string[];
  levels: readonly EscalationStep[];
  docsKn: readonly string[];
  docsEn: readonly string[];
  verifiedPortals: readonly VerifiedPortalLink[];
  offlineNoteKn?: string;
  offlineNoteEn?: string;
}

export const GRIEVANCE_CATEGORIES: readonly { id: GrievanceCategoryId; kn: string; en: string }[] = [
  { id: 'ALL', kn: 'ಎಲ್ಲಾ 8 ದೂರು ಮಾರ್ಗಗಳು', en: 'All 8 Grievance Routes' },
  { id: 'STATE_CIVIC', kn: 'ಸಕಾಲ & ಜನಸ್ಪಂದನ', en: 'Sakala & Janaspandana' },
  { id: 'PROPERTY_RERA', kn: 'RERA & ಕಂದಾಯ/ಖಾತಾ', en: 'RERA & Revenue/Khata' },
  { id: 'POLICE_CORRUPTION', kn: 'ಲೋಕಾಯುಕ್ತ & ಪೊಲೀಸ್', en: 'Lokayukta & Police' },
  { id: 'CONSUMER_LABOUR', kn: 'ಗ್ರಾಹಕ, RTI & ಕಾರ್ಮಿಕ', en: 'Consumer, RTI & Labour' }
];

export const KARNATAKA_GRIEVANCE_TRACKS: readonly KarnatakaGrievanceTrack[] = [
  {
    id: 'sakala-service-delay',
    category: 'STATE_CIVIC',
    badgeKn: 'ಸಕಾಲ ವಿಳಂಬ',
    badgeEn: 'Sakala Delay',
    titleKn: 'ಸಕಾಲ (Sakala) — ಜಾತಿ, ಆದಾಯ, ಖಾತಾ & ಪ್ರಮಾಣಪತ್ರ ವಿಳಂಬ',
    titleEn: 'Sakala Services — Caste, Income, Khata & Certificate Delay',
    summaryKn: 'ಕರ್ನಾಟಕ ಸಕಾಲ ಕಾಯ್ದೆಯಡಿ ನಿಗದಿತ ದಿನಗಳಲ್ಲಿ ಸರ್ಕಾರಿ ಸೇವೆ ಸಿಗದಿದ್ದರೆ GSC ಸಂಖ್ಯೆಯೊಂದಿಗೆ ಮೇಲ್ಮನವಿ ಮತ್ತು ವಿಳಂಬ ಪರಿಹಾರ ಕೋರಬಹುದು.',
    summaryEn: 'When notified Karnataka citizen services cross the promised Sakala timeline, escalate using your 15-digit GSC acknowledgment number.',
    lawBasis: 'Karnataka Sakala Services Act, 2011 • Sec. 5, 8 & 9',
    helplineCode: '1902',
    helplineLabelKn: 'ಜನಸ್ಪಂದನ / ಸಕಾಲ ಸಹಾಯವಾಣಿ',
    helplineLabelEn: 'Janaspandana / Sakala Helpline',
    keywords: ['ಸಕಾಲ', 'sakala', 'gsc', 'ಜಾತಿ', 'ಆದಾಯ', 'ಪ್ರಮಾಣಪತ್ರ', 'ನಾಡಕಚೇರಿ', 'ವಿಳಂಬ', 'delay', 'certificate'],
    levels: [
      {
        levelLabelKn: 'ಹಂತ 1 (ತಕ್ಷಣ)',
        levelLabelEn: 'Level 1 (Immediate)',
        authorityKn: 'ಸಂಬಂಧಿತ ನಾಡಕಚೇರಿ / ತಾಲೂಕು / BBMP ನಿಯೋಜಿತ ಅಧಿಕಾರಿ',
        authorityEn: 'Designated Officer (Nadakacheri / Taluk / ULB Office)',
        actionKn: 'ಅರ್ಜಿ ಸಲ್ಲಿಸಿದಾಗ ಸಿಕ್ಕ 15-ಅಂಕಿಯ GSC ಸಂಖ್ಯೆ ಮತ್ತು ಕಾಲಮಿತಿ ದಿನಾಂಕವನ್ನು ತೋರಿಸಿ ಲಿಖಿತ ನೆನಪೋಲೆ ನೀಡಿ.',
        actionEn: 'Submit a written reminder quoting your 15-digit GSC acknowledgment number and promised delivery date.',
        slaKn: 'ನಿಗದಿತ ಸಕಾಲ ದಿನಗಳು (7–30 ದಿನ)',
        slaEn: 'Notified Sakala SLA (7–30 working days)'
      },
      {
        levelLabelKn: 'ಹಂತ 2 (ಪ್ರಥಮ ಮೇಲ್ಮನವಿ)',
        levelLabelEn: 'Level 2 (First Appeal)',
        authorityKn: 'ಸಕ್ಷಮ ಅಧಿಕಾರಿ (Competent Officer) & ಜನಸ್ಪಂದನ (1902)',
        authorityEn: 'Competent Officer & Karnataka Janaspandana (1902)',
        actionKn: 'ಗಡುವು ಮೀರಿದ 30 ದಿನದೊಳಗೆ ಸಕ್ಷಮ ಅಧಿಕಾರಿಗೆ ಮೇಲ್ಮನವಿ ಸಲ್ಲಿಸಿ ಹಾಗೂ ipgrs.karnataka.gov.in ನಲ್ಲಿ ದೂರು ದಾಖಲಿಸಿ (ವಿಳಂಬಕ್ಕೆ ದಿನಕ್ಕೆ ₹20, ಗರಿಷ್ಠ ₹500 ಪರಿಹಾರ ಅವಕಾಶ).',
        actionEn: 'File an appeal before the Competent Officer within 30 days of default and log a ticket on ipgrs.karnataka.gov.in (statutory compensatory cost ₹20/day up to ₹500).',
        slaKn: '30 ದಿನಗಳೊಳಗೆ ವಿಲೇವಾರಿ',
        slaEn: 'Disposal target within 30 days'
      },
      {
        levelLabelKn: 'ಹಂತ 3 (ಮೇಲ್ಮನವಿ & RTI)',
        levelLabelEn: 'Level 3 (Appellate & RTI)',
        authorityKn: 'ಮೇಲ್ಮನವಿ ಪ್ರಾಧಿಕಾರ (Appellate Authority) + ₹10 RTI',
        authorityEn: 'Appellate Authority + ₹10 Karnataka RTI',
        actionKn: 'ಸಕ್ಷಮ ಅಧಿಕಾರಿಯ ಆದೇಶದ ವಿರುದ್ಧ ಮೇಲ್ಮನವಿ ಸಲ್ಲಿಸಿ ಮತ್ತು ಆನ್‌ಲೈನ್ RTI ಮೂಲಕ ನಿಮ್ಮ ಅರ್ಜಿಯ ದೈನಂದಿನ ಕಡತದ ಸ್ಥಿತಿ (File Noting) ಪಡೆಯಿರಿ.',
        actionEn: 'Escalate to the Appellate Authority and file a ₹10 RTI requesting certified daily progress (file noting) on your GSC number.',
        slaKn: '30 ದಿನಗಳಲ್ಲಿ ಲಿಖಿತ RTI ಉತ್ತರ',
        slaEn: 'Written RTI reply within 30 days'
      }
    ],
    docsKn: [
      '15-ಅಂಕಿಯ ಸಕಾಲ ಸ್ವೀಕೃತಿ ರಸೀದಿ (GSC Number)',
      'ಮೂಲ ಅರ್ಜಿಯ ಪ್ರತಿ ಮತ್ತು ಸಲ್ಲಿಸಿದ ದಾಖಲೆಗಳ ಸೆಟ್',
      'SMS / ಆನ್‌ಲೈನ್ ಸ್ಥಿತಿಯ ಸ್ಕ್ರೀನ್‌ಶಾಟ್'
    ],
    docsEn: [
      '15-digit Sakala acknowledgment receipt (GSC Number)',
      'Copy of original application and submitted enclosures',
      'Screenshot of pending/rejected SMS or portal status'
    ],
    verifiedPortals: [
      { labelKn: 'ಜನಸ್ಪಂದನ ಪೋರ್ಟಲ್ (iPGRS)', labelEn: 'Janaspandana Portal (iPGRS)', url: 'https://ipgrs.karnataka.gov.in/' },
      { labelKn: 'ಕರ್ನಾಟಕ ಆನ್‌ಲೈನ್ RTI', labelEn: 'Karnataka RTI Online', url: 'https://rtionline.karnataka.gov.in' }
    ]
  },
  {
    id: 'janaspandana-civic',
    category: 'STATE_CIVIC',
    badgeKn: 'ಜನಸ್ಪಂದನ (1902)',
    badgeEn: 'Janaspandana (1902)',
    titleKn: 'ಜನಸ್ಪಂದನ (iPGRS) — ರಸ್ತೆ, ನೀರು, ವಿದ್ಯುತ್, BBMP & ಪಂಚಾಯಿತಿ ದೂರು',
    titleEn: 'Janaspandana (iPGRS) — Civic Roads, Water, BBMP, Panchayat & State Depts',
    summaryKn: 'ಕರ್ನಾಟಕದ ಯಾವುದೇ ರಾಜ್ಯ ಸರ್ಕಾರಿ ಇಲಾಖೆ, ನಗರಸಭೆ, BBMP ಅಥವಾ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಸೇವಾ ಲೋಪಕ್ಕೆ ಒಂದೇ ಅಧಿಕೃತ ದೂರು ವೇದಿಕೆ.',
    summaryEn: 'Single unified grievance portal for Karnataka State departments, BBMP/ULBs, Gram Panchayats, and public utilities.',
    lawBasis: 'Karnataka Integrated Public Grievance Redressal System (iPGRS)',
    helplineCode: '1902',
    helplineLabelKn: 'ಕರ್ನಾಟಕ ಜನಸ್ಪಂದನ ಸಹಾಯವಾಣಿ',
    helplineLabelEn: 'Karnataka Janaspandana Helpline',
    keywords: ['ಜನಸ್ಪಂದನ', 'janaspandana', 'ipgrs', '1902', 'bbmp', 'ರಸ್ತೆ', 'ನೀರು', 'ವಿದ್ಯುತ್', 'ಪಂಚಾಯಿತಿ', 'civic', 'municipal'],
    levels: [
      {
        levelLabelKn: 'ಹಂತ 1 (ದೂರು ದಾಖಲಾತಿ)',
        levelLabelEn: 'Level 1 (Docket Filing)',
        authorityKn: 'ಜನಸ್ಪಂದನ ಪೋರ್ಟಲ್ (iPGRS) / 1902 ಕಾಲ್ ಸೆಂಟರ್',
        authorityEn: 'Janaspandana Portal (iPGRS) / 1902 Call Centre',
        actionKn: 'ಸ್ಥಳದ ವಿಳಾಸ, ವಾರ್ಡ್/ಗ್ರಾಮ, ದಿನಾಂಕ ಸಹಿತ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ದೂರು ದಾಖಲಿಸಿ — SMS ನಲ್ಲಿ ಬರುವ Grievance ID ಸುರಕ್ಷಿತವಾಗಿ ಇಡಿ.',
        actionEn: 'Log your grievance with exact ward/village address and dated photos to receive a tracked Grievance ID via SMS.',
        slaKn: '7–21 ದಿನ (ಇಲಾಖೆ ಆಧಾರಿತ)',
        slaEn: '7–21 days (department dependent)'
      },
      {
        levelLabelKn: 'ಹಂತ 2 (ಮರು-ತೆರೆಯುವಿಕೆ / ಮೇಲ್ಮನವಿ)',
        levelLabelEn: 'Level 2 (Re-open / Escalation)',
        authorityKn: 'ಜಿಲ್ಲಾಧಿಕಾರಿ (DC) / BBMP ಜಂಟಿ ಆಯುಕ್ತರು / ಇಲಾಖಾ ಮುಖ್ಯಸ್ಥರು',
        authorityEn: 'Deputy Commissioner (DC) / BBMP Joint Commissioner / HOD',
        actionKn: 'ಕೆಲಸವಾಗದೆ ದೂರು "Closed" ಎಂದು ತೋರಿಸಿದರೆ ತಕ್ಷಣ Re-open ಮಾಡಿ ಅಥವಾ ವಾರದ ಜನಸ್ಪಂದನ ಸಭೆಯಲ್ಲಿ Grievance ID ಸಮೇತ ಹಾಜರಾಗಿ.',
        actionEn: 'If closed without actual resolution, re-open immediately with proof photos or present the Grievance ID at the DC/Taluk Janaspandana desk.',
        slaKn: '15 ದಿನಗಳೊಳಗೆ ಪರಿಶೀಲನೆ',
        slaEn: 'Review within 15 days'
      },
      {
        levelLabelKn: 'ಹಂತ 3 (RTI ಉತ್ತರದಾಯಿತ್ವ)',
        levelLabelEn: 'Level 3 (RTI Accountability)',
        authorityKn: 'ಸಾರ್ವಜನಿಕ ಮಾಹಿತಿ ಅಧಿಕಾರಿ (PIO) — ₹10 RTI',
        authorityEn: 'Public Information Officer (PIO) — ₹10 RTI',
        actionKn: 'ನಿಮ್ಮ Grievance ID ಮೇಲೆ ಕೈಗೊಂಡ ಕ್ರಮ, ಮಂಜೂರಾದ ಅನುದಾನ ಮತ್ತು ಜವಾಬ್ದಾರ ಅಧಿಕಾರಿಯ ವಿವರ ಕೇಳಿ RTI ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
        actionEn: 'File a ₹10 RTI seeking action-taken report, sanctioned work order, and officer responsible for your Grievance ID.',
        slaKn: '30 ದಿನಗಳಲ್ಲಿ ಕಡ್ಡಾಯ ಉತ್ತರ',
        slaEn: 'Mandatory reply within 30 days'
      }
    ],
    docsKn: [
      'ದಿನಾಂಕ ಮತ್ತು ಸ್ಥಳ ಕಾಣಿಸುವ ಸಮಸ್ಯೆಯ 2–3 ಫೋಟೋಗಳು',
      'ನಿಖರ ವಾರ್ಡ್ ಸಂಖ್ಯೆ / ಪಂಚಾಯಿತಿ / ಇಲಾಖೆಯ ಹೆಸರು',
      'ಹಿಂದಿನ ದೂರು ಸಂಖ್ಯೆ (ಇದ್ದರೆ)'
    ],
    docsEn: [
      '2–3 clear dated photos showing the civic issue and location',
      'Exact ward number, Gram Panchayat, or department name',
      'Previous complaint / docket number (if any)'
    ],
    verifiedPortals: [
      { labelKn: 'ಜನಸ್ಪಂದನ ಪೋರ್ಟಲ್ (iPGRS)', labelEn: 'Janaspandana Portal (iPGRS)', url: 'https://ipgrs.karnataka.gov.in/' },
      { labelKn: 'ಕರ್ನಾಟಕ ಆನ್‌ಲೈನ್ RTI', labelEn: 'Karnataka RTI Online', url: 'https://rtionline.karnataka.gov.in' }
    ]
  },
  {
    id: 'rera-builder-delay',
    category: 'PROPERTY_RERA',
    badgeKn: 'ಕರ್ನಾಟಕ RERA',
    badgeEn: 'Karnataka RERA',
    titleKn: 'ಕರ್ನಾಟಕ RERA — ಫ್ಲ್ಯಾಟ್/ನಿವೇಶನ ವಿಳಂಬ, ಬಡ್ಡಿ & ಗುಣಮಟ್ಟ ದೂರು',
    titleEn: 'Karnataka RERA — Flat/Plot Delay, Interest & Structural Defect Claim',
    summaryKn: 'ಬಿಲ್ಡರ್ ಒಪ್ಪಂದದ ದಿನಾಂಕಕ್ಕೆ ಮನೆ ಹಸ್ತಾಂತರಿಸದಿದ್ದರೆ ಅಥವಾ ಗುಣಮಟ್ಟ ಲೋಪವಿದ್ದರೆ RERA ಕಲಂ 18 & 31 ಅಡಿ ಮರುಪಾವತಿ ಅಥವಾ ವಿಳಂಬ ಬಡ್ಡಿ ಕೇಳಬಹುದು.',
    summaryEn: 'Claim delay interest, refund with interest, or 5-year structural defect rectification under RERA Sec. 14(3), 18 & 31.',
    lawBasis: 'RERA, 2016 • Sec. 14(3), 18, 31 & 44 (Karnataka RERA)',
    helplineCode: '1915',
    helplineLabelKn: 'ಗ್ರಾಹಕ ಸಹಾಯವಾಣಿ (ಪರ್ಯಾಯ ಮಾರ್ಗ)',
    helplineLabelEn: 'National Consumer Helpline (Alternative)',
    keywords: ['rera', 'ರೇರಾ', 'builder', 'ಬಿಲ್ಡರ್', 'flat', 'ಫ್ಲ್ಯಾಟ್', 'apartment', 'delay', 'ವಿಳಂಬ', 'possession', 'refund', 'interest'],
    levels: [
      {
        levelLabelKn: 'ಹಂತ 1 (ಲಿಖಿತ ನೋಟಿಸ್)',
        levelLabelEn: 'Level 1 (Written Notice)',
        authorityKn: 'ಬಿಲ್ಡರ್ / ಡೆವಲಪರ್ ಕಂಪನಿ (RPAD + ಇಮೇಲ್)',
        authorityEn: 'Builder / Promoter (Registered Post + Email)',
        actionKn: 'Sale Agreement ನ ಹಸ್ತಾಂತರ ದಿನಾಂಕ ಮತ್ತು ಪಾವತಿಸಿದ ಒಟ್ಟು ಮೊತ್ತ ಉಲ್ಲೇಖಿಸಿ 15 ದಿನಗಳ ಲಿಖಿತ ನೋಟಿಸ್ ಕಳುಹಿಸಿ (ಮರುಪಾವತಿ + ಬಡ್ಡಿ ಅಥವಾ ಪ್ರತಿ ತಿಂಗಳ ವಿಳಂಬ ಬಡ್ಡಿ ಬೇಡಿಕೆ).',
        actionEn: 'Send a 15-day formal demand citing the Sale Agreement possession date and total payments, seeking delay interest or full refund with interest.',
        slaKn: '15 ದಿನಗಳ ನೋಟಿಸ್ ಅವಧಿ',
        slaEn: '15-day notice period'
      },
      {
        levelLabelKn: 'ಹಂತ 2 (K-RERA ದೂರು)',
        levelLabelEn: 'Level 2 (K-RERA Filing)',
        authorityKn: 'ಕರ್ನಾಟಕ ರಿಯಲ್ ಎಸ್ಟೇಟ್ ನಿಯಂತ್ರಣ ಪ್ರಾಧಿಕಾರ (K-RERA, ಬೆಂಗಳೂರು)',
        authorityEn: 'Karnataka Real Estate Regulatory Authority (K-RERA, Bengaluru)',
        actionKn: 'ಯೋಜನೆಯ RERA ನೋಂದಣಿ ಸಂಖ್ಯೆ, Sale Agreement ಮತ್ತು ಬ್ಯಾಂಕ್ ಪಾವತಿ ರಸೀದಿಗಳೊಂದಿಗೆ K-RERA ದೂರು ಸಲ್ಲಿಸಿ (ಪರಿಹಾರ/Compensation ಕ್ಕೆ Adjudicating Officer ಮುಂದೆ Form N).',
        actionEn: 'File a complaint before K-RERA attaching the project RERA number, Sale Agreement, and payment ledger (Form N before Adjudicating Officer for compensation).',
        slaKn: '60 ದಿನಗಳ ಶಾಸನಬದ್ಧ ಗುರಿ (Sec. 29)',
        slaEn: '60-day statutory disposal target (Sec. 29)'
      },
      {
        levelLabelKn: 'ಹಂತ 3 (K-REAT ಮೇಲ್ಮನವಿ / ಗ್ರಾಹಕ ಆಯೋಗ)',
        levelLabelEn: 'Level 3 (K-REAT Appeal / Consumer Commission)',
        authorityKn: 'ಕರ್ನಾಟಕ RERA ಮೇಲ್ಮನವಿ ನ್ಯಾಯಾಧಿಕರಣ (K-REAT) / e-Jagriti',
        authorityEn: 'Karnataka REAT (60 days) / e-Jagriti Consumer Commission',
        actionKn: 'K-RERA ಆದೇಶದ ವಿರುದ್ಧ 60 ದಿನದೊಳಗೆ K-REAT ಗೆ ಮೇಲ್ಮನವಿ; ಅಥವಾ RERA ನೋಂದಣಿ ಇಲ್ಲದ/ಸೇವಾ ಲೋಪದ ಪ್ರಕರಣಕ್ಕೆ e-Jagriti ಗ್ರಾಹಕ ಆಯೋಗದ ಆಯ್ಕೆ ಪರಿಶೀಲಿಸಿ (ಒಂದೇ ಪರಿಹಾರಕ್ಕೆ ಎರಡೂ ಕಡೆ ಏಕಕಾಲಕ್ಕೆ ದಾವೆ ಹೂಡಬೇಡಿ).',
        actionEn: 'Appeal K-RERA orders to K-REAT within 60 days, or evaluate e-Jagriti Consumer Commission (avoid parallel claims for identical relief).',
        slaKn: 'ಆದೇಶದ 60 ದಿನದೊಳಗೆ ಮೇಲ್ಮನವಿ',
        slaEn: 'Appeal within 60 days of order'
      }
    ],
    docsKn: [
      'ನೋಂದಾಯಿತ Sale Agreement / Allotment Letter & ಬ್ರೋಶರ್ ಪ್ರತಿ',
      'ಎಲ್ಲಾ ಬ್ಯಾಂಕ್/ಚೆಕ್ ಪಾವತಿ ರಸೀದಿಗಳು ಮತ್ತು ಸ್ಟೇಟ್‌ಮೆಂಟ್',
      'ಯೋಜನೆಯ K-RERA ನೋಂದಣಿ ಸಂಖ್ಯೆ & ಬಿಲ್ಡರ್‌ಗೆ ಕಳುಹಿಸಿದ ನೋಟಿಸ್ ಪ್ರತಿ'
    ],
    docsEn: [
      'Registered Agreement for Sale / Allotment Letter & project brochure',
      'All payment receipts, bank statements & demand letters',
      'Project K-RERA registration number & written notice copy'
    ],
    verifiedPortals: [
      { labelKn: 'Kaveri 2.0 (ನೋಂದಾಯಿತ ದಾಖಲೆ/EC)', labelEn: 'Kaveri 2.0 (Registered Deed / EC)', url: 'https://kaveri.karnataka.gov.in/' },
      { labelKn: 'e-Jagriti (ಗ್ರಾಹಕ ಆಯೋಗ ಪರ್ಯಾಯ)', labelEn: 'e-Jagriti (Consumer Commission Option)', url: 'https://e-jagriti.gov.in/' }
    ],
    offlineNoteKn: 'K-RERA ಕಚೇರಿ: ಸಿಲ್ವರ್ ಜುಬಿಲಿ ಬ್ಲಾಕ್, ಯೂನಿಟಿ ಬಿಲ್ಡಿಂಗ್ ಬ್ಯಾಕ್‌ಸೈಡ್, CSI ಕಾಂಪೌಂಡ್, ಬೆಂಗಳೂರು (ಅಧಿಕೃತ .karnataka.gov.in ಪೋರ್ಟಲ್ ವಿಳಾಸವನ್ನು ನೇರವಾಗಿ ಪರಿಶೀಲಿಸಿ).',
    offlineNoteEn: 'K-RERA Office: Silver Jubilee Block, Unity Building Backside, CSI Compound, Bengaluru (verify the official .karnataka.gov.in URL before filing).'
  },
  {
    id: 'lokayukta-corruption',
    category: 'POLICE_CORRUPTION',
    badgeKn: 'ಕರ್ನಾಟಕ ಲೋಕಾಯುಕ್ತ',
    badgeEn: 'Karnataka Lokayukta',
    titleKn: 'ಕರ್ನಾಟಕ ಲೋಕಾಯುಕ್ತ — ಲಂಚ ಬೇಡಿಕೆ, ದುರಾಡಳಿತ & ಅಧಿಕಾರ ದುರುಪಯೋಗ',
    titleEn: 'Karnataka Lokayukta — Bribery Demand, Maladministration & Abuse of Office',
    summaryKn: 'ರಾಜ್ಯ ಸರ್ಕಾರಿ ಅಧಿಕಾರಿ ಲಂಚ ಕೇಳಿದರೆ, ಕಾನೂನುಬದ್ಧ ಕಡತವನ್ನು ಉದ್ದೇಶಪೂರ್ವಕವಾಗಿ ತಡೆಹಿಡಿದರೆ ಅಥವಾ ಭ್ರಷ್ಟಾಚಾರ ನಡೆಸಿದರೆ ಲೋಕಾಯುಕ್ತಕ್ಕೆ ದೂರು ಸಲ್ಲಿಸಬಹುದು.',
    summaryEn: 'Report bribery demands, deliberate harassment, or maladministration by Karnataka State public servants to Lokayukta.',
    lawBasis: 'Karnataka Lokayukta Act, 1984 (Sec. 7 & 9) • Prevention of Corruption Act, 1988',
    helplineCode: '1902',
    helplineLabelKn: 'ರಾಜ್ಯ ದೂರು ಸಹಾಯವಾಣಿ',
    helplineLabelEn: 'State Grievance Helpline',
    keywords: ['ಲೋಕಾಯುಕ್ತ', 'lokayukta', 'ಲಂಚ', 'bribe', 'ಭ್ರಷ್ಟಾಚಾರ', 'corruption', 'ಅಧಿಕಾರಿ', 'ದುರಾಡಳಿತ', 'harassment'],
    levels: [
      {
        levelLabelKn: 'ಹಂತ 1 (ಸಾಕ್ಷ್ಯ ಸಂಗ್ರಹಣೆ)',
        levelLabelEn: 'Level 1 (Preserve Evidence)',
        authorityKn: 'ದೂರುದಾರರ ಸ್ವಯಂ ಸಿದ್ಧತೆ (ಮೂಲ ಸಾಕ್ಷ್ಯ ಸುರಕ್ಷತೆ)',
        authorityEn: 'Citizen Evidence Preparation (Original Records)',
        actionKn: 'ನಿಮ್ಮ ಮೂಲ ಅರ್ಜಿ ಸ್ವೀಕೃತಿ (GSC/Tapal), ಅಧಿಕಾರಿಯ ಹೆಸರು/ಹುದ್ದೆ, ಕಚೇರಿ ಮತ್ತು ದಿನಾಂಕ-ಸಮಯದ ನಿಖರ ವಿವರಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಬರೆದಿಡಿ — ನಗದು ಲಂಚ ನೀಡಬೇಡಿ.',
        actionEn: 'Keep your original application receipt, exact officer name/designation, dates, and unedited digital evidence — do not pay bribes.',
        slaKn: 'ತಕ್ಷಣ (ದೂರು ಸಲ್ಲಿಸುವ ಮುನ್ನ)',
        slaEn: 'Immediate (before formal complaint)'
      },
      {
        levelLabelKn: 'ಹಂತ 2 (ಜಿಲ್ಲಾ ಲೋಕಾಯುಕ್ತ SP / Form I & II)',
        levelLabelEn: 'Level 2 (District SP Lokayukta / Form I & II)',
        authorityKn: 'ಜಿಲ್ಲಾ ಲೋಕಾಯುಕ್ತ ಪೊಲೀಸ್ ಅಧೀಕ್ಷಕರು (SP) / ಕರ್ನಾಟಕ ಲೋಕಾಯುಕ್ತ',
        authorityEn: 'District SP (Lokayukta Police) / Hon’ble Karnataka Lokayukta',
        actionKn: 'ತಕ್ಷಣದ ಲಂಚ ಬೇಡಿಕೆಗೆ ನಿಮ್ಮ ಜಿಲ್ಲೆಯ ಲೋಕಾಯುಕ್ತ ಪೊಲೀಸ್ ಅಧೀಕ್ಷಕರ (SP) ಕಚೇರಿಯನ್ನು ನೇರವಾಗಿ ಸಂಪರ್ಕಿಸಿ. ದುರಾಡಳಿತ/ವಿಳಂಬ ದೂರಿಗೆ Form I & II (ನೋಟರಿ ಅಫಿಡವಿಟ್ ಸಹಿತ) ಸಲ್ಲಿಸಿ.',
        actionEn: 'For live bribery demands, approach your District SP (Lokayukta Police) directly. For maladministration/inaction, submit Form I & II with notarized affidavit.',
        slaKn: 'ತುರ್ತು (ಲಂಚ) / ವಿಚಾರಣಾ ಅವಧಿ',
        slaEn: 'Immediate (trap) / Inquiry timeline'
      },
      {
        levelLabelKn: 'ಹಂತ 3 (ಸಮಾಂತರ ಇಲಾಖಾ ದೂರು & RTI)',
        levelLabelEn: 'Level 3 (Departmental Escalation & RTI)',
        authorityKn: 'ಇಲಾಖಾ ಮುಖ್ಯಸ್ಥರು (ಜನಸ್ಪಂದನ) & ₹10 RTI',
        authorityEn: 'Head of Department (iPGRS) & ₹10 RTI',
        actionKn: 'ಸಮಾಂತರವಾಗಿ ಜನಸ್ಪಂದನ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ದೂರು ದಾಖಲಿಸಿ ಮತ್ತು ತಡೆಹಿಡಿದ ಕಡತದ ಅಧಿಕೃತ ಟಿಪ್ಪಣಿ ಪ್ರತಿಯನ್ನು RTI ಮೂಲಕ ಪಡೆಯಿರಿ.',
        actionEn: 'In parallel, record a grievance on Janaspandana and request certified file notings of the stalled file under RTI.',
        slaKn: '30 ದಿನಗಳಲ್ಲಿ RTI ದಾಖಲೆ',
        slaEn: 'Certified RTI record within 30 days'
      }
    ],
    docsKn: [
      'Form I (ದೂರು ಪತ್ರ) & Form II (ನೋಟರಿ ಮಾಡಿಸಿದ ಅಫಿಡವಿಟ್ — ದುರಾಡಳಿತ ದೂರಿಗೆ)',
      'ಆಧಾರ್/ಗುರುತಿನ ಚೀಟಿ & ಬಾಕಿ ಇರುವ ಸರ್ಕಾರಿ ಅರ್ಜಿಯ ಸ್ವೀಕೃತಿ ಪ್ರತಿ',
      'ದಿನಾಂಕ ಸಹಿತ ಪತ್ರವ್ಯವಹಾರ ಅಥವಾ ಮೂಲ ಡಿಜಿಟಲ್ ಸಾಕ್ಷ್ಯ'
    ],
    docsEn: [
      'Form I (Complaint) & Form II (Notarized Affidavit — for maladministration)',
      'ID proof & copy of pending government application receipt',
      'Chronological correspondence or unedited original digital proof'
    ],
    verifiedPortals: [
      { labelKn: 'ಜನಸ್ಪಂದನ ಪೋರ್ಟಲ್ (iPGRS)', labelEn: 'Janaspandana Portal (iPGRS)', url: 'https://ipgrs.karnataka.gov.in/' },
      { labelKn: 'ಕರ್ನಾಟಕ ಆನ್‌ಲೈನ್ RTI', labelEn: 'Karnataka RTI Online', url: 'https://rtionline.karnataka.gov.in' }
    ],
    offlineNoteKn: 'ಕರ್ನಾಟಕ ಲೋಕಾಯುಕ್ತ ಕೇಂದ್ರ ಕಚೇರಿ: ಬಹುಮಹಡಿ ಕಟ್ಟಡ (M.S. Building), ಡಾ. ಬಿ.ಆರ್. ಅಂಬೇಡ್ಕರ್ ವೀದಿ, ಬೆಂಗಳೂರು – 560001 (ಪ್ರತಿ ಜಿಲ್ಲಾ ಕೇಂದ್ರದಲ್ಲೂ ಲೋಕಾಯುಕ್ತ SP ಕಚೇರಿ ಇರುತ್ತದೆ).',
    offlineNoteEn: 'Karnataka Lokayukta HQ: M.S. Building, Dr. B.R. Ambedkar Veedhi, Bengaluru – 560001 (plus District SP Lokayukta offices in all districts).'
  },
  {
    id: 'revenue-property-khata',
    category: 'PROPERTY_RERA',
    badgeKn: 'ಕಂದಾಯ & ಖಾತಾ',
    badgeEn: 'Revenue & Khata',
    titleKn: 'ಕಂದಾಯ & ಆಸ್ತಿ ದಾಖಲೆ — e-Khata, RTC (ಪಹಣಿ), ಪೌತಿ ಖಾತಾ & Kaveri EC',
    titleEn: 'Revenue & Property — e-Khata, RTC (Pahani), Pauthi Khata & Kaveri EC',
    summaryKn: 'ಪಹಣಿ ತಪ್ಪು, ಪೌತಿ ಖಾತಾ ತಿರಸ್ಕಾರ, ನಗರ e-Khata ಅಥವಾ ಗ್ರಾಮೀಣ e-Swathu ಸಮಸ್ಯೆಗಳಿಗೆ ಕರ್ನಾಟಕ ಭೂ ಕಂದಾಯ ಕಾಯ್ದೆಯ ಮೇಲ್ಮನವಿ ಕ್ರಮ.',
    summaryEn: 'Statutory appeal path under the Karnataka Land Revenue Act for RTC errors, Pauthi Khata rejections, e-Khata, and e-Swathu delays.',
    lawBasis: 'Karnataka Land Revenue Act, 1964 • Sec. 128, 129 & 136(2)–(3)',
    helplineCode: '1902',
    helplineLabelKn: 'ಜನಸ್ಪಂದನ / ಕಂದಾಯ ಸಹಾಯವಾಣಿ',
    helplineLabelEn: 'Janaspandana / Revenue Helpline',
    keywords: ['ಖಾತಾ', 'ಖಾತೆ', 'khata', 'ekhata', 'ಪೌತಿ', 'pauthi', 'rtc', 'ಪಹಣಿ', 'ಭೂಮಿ', 'bhoomi', 'eswathu', 'eaasthi', 'kaveri', 'ಕಂದಾಯ', 'ಆಸ್ತಿ'],
    levels: [
      {
        levelLabelKn: 'ಹಂತ 1 (ಪೋರ್ಟಲ್ ಪರಿಶೀಲನೆ & ತಿದ್ದುಪಡಿ)',
        levelLabelEn: 'Level 1 (Portal Verification & Application)',
        authorityKn: 'ತಹಶೀಲ್ದಾರ್ / BBMP ARO / ನಗರಸಭೆ / PDO (ಗ್ರಾಮ ಪಂಚಾಯಿತಿ)',
        authorityEn: 'Tahsildar / BBMP ARO / Municipal Commissioner / Gram Panchayat PDO',
        actionKn: 'Bhoomi (RTC), Kaveri 2.0 (EC), BBMP/e-Aasthi ಅಥವಾ e-Swathu ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ದಾಖಲೆ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ ಲಿಖಿತ ತಿದ್ದುಪಡಿ / ಪೌತಿ ಖಾತಾ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
        actionEn: 'Download current records from Bhoomi/Kaveri/e-Aasthi/e-Swathu and file a formal rectification or Pauthi Khata application with receipt.',
        slaKn: '30 ದಿನ (ಆಕ್ಷೇಪಣೆ ಇಲ್ಲದಿದ್ದರೆ)',
        slaEn: '30 days (uncontested mutation)'
      },
      {
        levelLabelKn: 'ಹಂತ 2 (AC ಮೇಲ್ಮನವಿ — Sec. 136(2))',
        levelLabelEn: 'Level 2 (AC Appeal — Sec. 136(2))',
        authorityKn: 'ಉಪವಿಭಾಗಾಧಿಕಾರಿ (Assistant Commissioner — AC)',
        authorityEn: 'Assistant Commissioner (AC) Revenue Court',
        actionKn: 'ತಹಶೀಲ್ದಾರ್ / ಕಂದಾಯ ಅಧಿಕಾರಿಯ ಆದೇಶ ಅಥವಾ ತಪ್ಪು ಮ್ಯುಟೇಷನ್ ವಿರುದ್ಧ ಆದೇಶದ 60 ದಿನದೊಳಗೆ KLR Act Sec. 136(2) ಅಡಿ AC ಅವರಿಗೆ ಮೇಲ್ಮನವಿ ಸಲ್ಲಿಸಿ.',
        actionEn: 'Challenge wrongful Tahsildar mutation/rejection before the Assistant Commissioner within 60 days under KLR Act Sec. 136(2).',
        slaKn: 'ಆದೇಶದ 60 ದಿನದೊಳಗೆ ಮೇಲ್ಮನವಿ',
        slaEn: 'Appeal within 60 days of order'
      },
      {
        levelLabelKn: 'ಹಂತ 3 (DC ಪುನರ್‌ಪರಿಶೀಲನೆ — Sec. 136(3))',
        levelLabelEn: 'Level 3 (DC Revision — Sec. 136(3))',
        authorityKn: 'ಜಿಲ್ಲಾಧಿಕಾರಿ (Deputy Commissioner — DC)',
        authorityEn: 'Deputy Commissioner (DC) Revision Court',
        actionKn: 'AC ಆದೇಶದ ವಿರುದ್ಧ KLR Act Sec. 136(3) ಅಡಿ ಜಿಲ್ಲಾಧಿಕಾರಿಗಳ ನ್ಯಾಯಾಲಯದಲ್ಲಿ Revision Petition ಸಲ್ಲಿಸಿ (ಮಾಲೀಕತ್ವದ ವಿವಾದವಿದ್ದರೆ ಸಿವಿಲ್ ನ್ಯಾಯಾಲಯ ಅಂತಿಮ).',
        actionEn: 'File a Revision Petition before the Deputy Commissioner under KLR Act Sec. 136(3) (note: disputed title itself requires a Civil Court suit).',
        slaKn: 'ಕಾನೂನು ವಿಚಾರಣಾ ಅವಧಿ',
        slaEn: 'Statutory revision proceedings'
      }
    ],
    docsKn: [
      'ನೋಂದಾಯಿತ ಕ್ರಯಪತ್ರ / ದಾನಪತ್ರ / ವಿಭಾಗಪತ್ರ & 13–15 ವರ್ಷಗಳ Kaveri EC',
      'ಇತ್ತೀಚಿನ RTC / ಪಹಣಿ, ಮ್ಯುಟೇಷನ್ ಪ್ರತಿ (MR) ಅಥವಾ e-Khata / Form 9-11B',
      'ಪೌತಿ ಖಾತಾಗೆ ಮರಣ ಪ್ರಮಾಣಪತ್ರ + ನಾಡಕಚೇರಿ ವಂಶವೃಕ್ಷ'
    ],
    docsEn: [
      'Registered Sale/Gift/Partition Deed & 13–15 year Kaveri EC',
      'Latest RTC/Pahani, Mutation Register (MR), or e-Khata / Form 9-11B',
      'Death Certificate + Nadakacheri Family Tree (for Pauthi Khata)'
    ],
    verifiedPortals: [
      { labelKn: 'Bhoomi (RTC / MR)', labelEn: 'Bhoomi Land Records', url: 'https://landrecords.karnataka.gov.in/' },
      { labelKn: 'Kaveri 2.0 (EC / ನೋಂದಣಿ)', labelEn: 'Kaveri 2.0 (EC)', url: 'https://kaveri.karnataka.gov.in/' },
      { labelKn: 'BBMP e-Aasthi', labelEn: 'BBMP e-Aasthi', url: 'https://bbmpeaasthi.karnataka.gov.in/' },
      { labelKn: 'e-Aasthi (ನಗರ)', labelEn: 'e-Aasthi (Urban)', url: 'https://eaasthi.karnataka.gov.in/' },
      { labelKn: 'e-Swathu (ಗ್ರಾಮೀಣ)', labelEn: 'e-Swathu (Rural)', url: 'https://eswathu.karnataka.gov.in/' }
    ]
  },
  {
    id: 'police-oversight-bnss',
    category: 'POLICE_CORRUPTION',
    badgeKn: 'ಪೊಲೀಸ್ ದೂರು',
    badgeEn: 'Police Oversight',
    titleKn: 'ಪೊಲೀಸ್ FIR ನಿರಾಕರಣೆ / ತನಿಖಾ ವಿಳಂಬ — BNSS 173(4) & ದೂರು ಪ್ರಾಧಿಕಾರ',
    titleEn: 'Police FIR Refusal / Misconduct — BNSS Sec. 173(4) & Complaints Authority',
    summaryKn: 'ಠಾಣೆಯಲ್ಲಿ FIR ದಾಖಲಿಸದಿದ್ದರೆ ಅಥವಾ ಪೊಲೀಸ್ ದುರ್ವರ್ತನೆ ನಡೆದರೆ BNSS ಅಡಿ SP/DCP, ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ಮತ್ತು ಪೊಲೀಸ್ ದೂರು ಪ್ರಾಧಿಕಾರದ ಕ್ರಮ.',
    summaryEn: 'Legal escalation ladder if a police station refuses to register an FIR or commits misconduct, under BNSS 2023.',
    lawBasis: 'BNSS, 2023 • Sec. 173(1), 173(4) & 175(3)',
    helplineCode: '112',
    helplineLabelKn: 'ತುರ್ತು ಪೊಲೀಸ್ ಸಹಾಯವಾಣಿ',
    helplineLabelEn: 'Emergency Police Helpline',
    keywords: ['ಪೊಲೀಸ್', 'ಪೋಲಿಸ್', 'police', 'fir', 'ಎಫ್ಐಆರ್', 'ನಿರಾಕರಣೆ', 'refusal', '173', 'sp', 'dcp', 'ಠಾಣೆ'],
    levels: [
      {
        levelLabelKn: 'ಹಂತ 1 (ಠಾಣೆಯಲ್ಲಿ ಲಿಖಿತ ದೂರು)',
        levelLabelEn: 'Level 1 (Written Station Complaint)',
        authorityKn: 'ಠಾಣಾಧಿಕಾರಿ (SHO) — ಯಾವುದೇ ಠಾಣೆಯಲ್ಲಿ Zero FIR ಅವಕಾಶ',
        authorityEn: 'Station House Officer (SHO) — Zero FIR at any station',
        actionKn: 'ಎರಡು ಪ್ರತಿಗಳಲ್ಲಿ ಲಿಖಿತ ದೂರು ನೀಡಿ, ಸಹಿ ಮತ್ತು ಸೀಲ್ ಇರುವ ಸ್ವೀಕೃತಿ ಪಡೆಯಿರಿ; FIR ದಾಖಲಾದರೆ ಉಚಿತ ಪ್ರತಿ ಕೇಳಿ ಪಡೆಯಿರಿ.',
        actionEn: 'Submit a signed written complaint in duplicate, obtain stamped acknowledgment, and collect a free copy of the FIR.',
        slaKn: 'ತಕ್ಷಣ (ಗುರುತರ ಅಪರಾಧಕ್ಕೆ)',
        slaEn: 'Immediate (cognizable offence)'
      },
      {
        levelLabelKn: 'ಹಂತ 2 (SP / DCP ಗೆ RPAD — Sec. 173(4))',
        levelLabelEn: 'Level 2 (SP / DCP via RPAD — Sec. 173(4))',
        authorityKn: 'ಜಿಲ್ಲಾ ಪೊಲೀಸ್ ವರಿಷ್ಠಾಧಿಕಾರಿ (SP) / DCP',
        authorityEn: 'Superintendent of Police (SP) / DCP',
        actionKn: 'SHO ನಿರಾಕರಿಸಿದರೆ ಮೂಲ ದೂರಿನ ಪ್ರತಿಯೊಂದಿಗೆ SP/DCP ಅವರಿಗೆ Registered Post (RPAD) ಮೂಲಕ ಕಳುಹಿಸಿ ಅಂಚೆ ರಸೀದಿ ಉಳಿಸಿಕೊಳ್ಳಿ.',
        actionEn: 'Send the substance of your complaint in writing by Registered Post (RPAD) to the SP/DCP under BNSS Sec. 173(4) and preserve postal proof.',
        slaKn: '7–14 ದಿನಗಳಲ್ಲಿ ಪರಿಶೀಲನೆ',
        slaEn: 'Review within 7–14 days'
      },
      {
        levelLabelKn: 'ಹಂತ 3 (ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ Sec. 175(3) / PCA)',
        levelLabelEn: 'Level 3 (Magistrate Sec. 175(3) / PCA)',
        authorityKn: 'JMFC ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ನ್ಯಾಯಾಲಯ / ಜಿಲ್ಲಾ-ರಾಜ್ಯ ಪೊಲೀಸ್ ದೂರು ಪ್ರಾಧಿಕಾರ',
        authorityEn: 'Jurisdictional Magistrate / State-District Police Complaints Authority',
        actionKn: 'SP ಹಂತದಲ್ಲೂ ಕ್ರಮವಾಗದಿದ್ದರೆ ಅಫಿಡವಿಟ್ ಸಹಿತ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ಮುಂದೆ BNSS Sec. 175(3) ಅರ್ಜಿ ಸಲ್ಲಿಸಿ (ಗಂಭೀರ ಪೊಲೀಸ್ ದುರ್ವರ್ತನೆಗೆ PCA ದೂರು; ಉಚಿತ ವಕೀಲರಿಗೆ DLSA 15100).',
        actionEn: 'File an affidavit-backed application before the Magistrate under BNSS Sec. 175(3) (or Police Complaints Authority for serious misconduct; free aid via 15100).',
        slaKn: 'ನ್ಯಾಯಾಲಯದ ವಿಚಾರಣೆ',
        slaEn: 'Magisterial direction'
      }
    ],
    docsKn: [
      'ಠಾಣೆಗೆ ನೀಡಿದ ಲಿಖಿತ ದೂರಿನ ಪ್ರತಿ (ದಿನಾಂಕ, ಸಮಯ, ಸಾಕ್ಷಿಗಳ ವಿವರ ಸಹಿತ)',
      'SP/DCP ಅವರಿಗೆ ಕಳುಹಿಸಿದ RPAD ಅಂಚೆ ರಸೀದಿ & ಡೆಲಿವರಿ ಟ್ರ್ಯಾಕಿಂಗ್',
      'ವೈದ್ಯಕೀಯ ವರದಿ, CCTV, ಫೋಟೋ ಅಥವಾ BSA Sec. 63 ಡಿಜಿಟಲ್ ಸಾಕ್ಷ್ಯ'
    ],
    docsEn: [
      'Copy of written complaint submitted at police station with exact facts',
      'RPAD postal receipt & tracking proof sent to SP/DCP',
      'Medical report, photos, call logs, or BSA Sec. 63 digital evidence'
    ],
    verifiedPortals: [
      { labelKn: 'ಕರ್ನಾಟಕ ರಾಜ್ಯ ಪೊಲೀಸ್ (KSP)', labelEn: 'Karnataka State Police (KSP)', url: 'https://ksp.karnataka.gov.in/' },
      { labelKn: 'ಉಚಿತ ಕಾನೂನು ನೆರವು (KSLSA / DLSA)', labelEn: 'Free Legal Aid (KSLSA / DLSA)', url: 'https://karnataka.nalsa.gov.in/' }
    ]
  },
  {
    id: 'consumer-banking-cyber',
    category: 'CONSUMER_LABOUR',
    badgeKn: 'ಗ್ರಾಹಕ & ಸೈಬರ್',
    badgeEn: 'Consumer & Cyber',
    titleKn: 'ಗ್ರಾಹಕ ಮೋಸ, ಇ-ಕಾಮರ್ಸ್ ರಿಫಂಡ್ & ಸೈಬರ್/UPI ವಂಚನೆ ದೂರು',
    titleEn: 'Consumer Fraud, E-Commerce Refund & Cyber / UPI Scam Routing',
    summaryKn: 'ದೋಷಪೂರಿತ ಉತ್ಪನ್ನ, ರಿಫಂಡ್ ನಿರಾಕರಣೆ, ವಿಮೆ ತಿರಸ್ಕಾರ ಅಥವಾ ಸೈಬರ್/UPI ಹಣ ಕಳವಿಗೆ ತ್ವರಿತ ಆನ್‌ಲೈನ್ ದೂರು ಮಾರ್ಗ.',
    summaryEn: 'Fast-track online complaint routing for defective goods, denied refunds, insurance claims, and UPI/cyber fraud.',
    lawBasis: 'Consumer Protection Act, 2019 (Sec. 35) • BNS Sec. 318 • RBI Ombudsman',
    helplineCode: '1915',
    helplineLabelKn: 'ಗ್ರಾಹಕ ಸಹಾಯವಾಣಿ (ಸೈಬರ್‌ಗೆ 1930)',
    helplineLabelEn: 'Consumer Helpline (Dial 1930 for Cyber)',
    keywords: ['ಗ್ರಾಹಕ', 'consumer', 'ರಿಫಂಡ್', 'refund', 'ejagriti', 'ಸೈಬರ್', 'cyber', 'upi', '1930', '1915', 'ಬ್ಯಾಂಕ್', 'bank', 'ವಿಮೆ', 'insurance'],
    levels: [
      {
        levelLabelKn: 'ಹಂತ 1 (ಗೋಲ್ಡನ್ ಅವರ್ / NCH 1915)',
        levelLabelEn: 'Level 1 (Golden Hour / NCH 1915)',
        authorityKn: 'ಸೈಬರ್‌ಗೆ 1930 (1 ಗಂಟೆಯೊಳಗೆ) • ಗ್ರಾಹಕ ಮೋಸಕ್ಕೆ 1915 & ಕಂಪನಿ ನೋಟಿಸ್',
        authorityEn: '1930 for Cyber (within 1 hr) • 1915 & Written Vendor Notice',
        actionKn: 'ಸೈಬರ್ ಹಣ ಕಟ್ ಆದರೆ ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ UTR ನೀಡಿ + cybercrime.gov.in ದೂರು; ಗ್ರಾಹಕ ಮೋಸಕ್ಕೆ 1915 ದೂರು ಮತ್ತು ಕಂಪನಿಗೆ 15 ದಿನಗಳ ಲಿಖಿತ ಇಮೇಲ್/RPAD ನೋಟಿಸ್.',
        actionEn: 'For UPI/bank scams dial 1930 immediately with UTR & log on cybercrime.gov.in; for consumer disputes call 1915 and send a 15-day written refund demand.',
        slaKn: '1 ಗಂಟೆ (ಸೈಬರ್) / 15 ದಿನ (ಗ್ರಾಹಕ)',
        slaEn: '1 hour (cyber) / 15 days (consumer)'
      },
      {
        levelLabelKn: 'ಹಂತ 2 (e-Jagriti ಆನ್‌ಲೈನ್ ದೂರು)',
        levelLabelEn: 'Level 2 (e-Jagriti Online Filing)',
        authorityKn: 'ಜಿಲ್ಲಾ ಗ್ರಾಹಕ ವ್ಯಾಜ್ಯಗಳ ಪರಿಹಾರ ಆಯೋಗ (e-Jagriti)',
        authorityEn: 'District Consumer Disputes Redressal Commission (e-Jagriti)',
        actionKn: 'ಪರಿಹಾರ ಸಿಗದಿದ್ದರೆ ವಕೀಲರಿಲ್ಲದೆಯೇ ಮನೆಯಿಂದಲೇ e-Jagriti ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ದೂರು ಸಲ್ಲಿಸಿ — ₹5 ಲಕ್ಷದವರೆಗಿನ ದಾವೆಗೆ ಕೋರ್ಟ್ ಶುಲ್ಕ ₹0 (2 ವರ್ಷದ ಕಾಲಮಿತಿ).',
        actionEn: 'File online via e-Jagriti without mandatorily hiring a lawyer — ₹0 court fee for claims up to ₹5 lakh (2-year statutory limitation).',
        slaKn: '3–5 ತಿಂಗಳ ಶಾಸನಬದ್ಧ ಗುರಿ',
        slaEn: '3–5 month statutory disposal target'
      },
      {
        levelLabelKn: 'ಹಂತ 3 (ರಾಜ್ಯ ಆಯೋಗ ಮೇಲ್ಮನವಿ)',
        levelLabelEn: 'Level 3 (State Commission Appeal)',
        authorityKn: 'ಕರ್ನಾಟಕ ರಾಜ್ಯ ಗ್ರಾಹಕ ಆಯೋಗ (KSCDRC) / RBI ಒಂಬುಡ್ಸ್‌ಮನ್',
        authorityEn: 'Karnataka State Consumer Commission (KSCDRC) / RBI Ombudsman',
        actionKn: 'ಜಿಲ್ಲಾ ಆಯೋಗದ ಆದೇಶದ ವಿರುದ್ಧ 45 ದಿನದೊಳಗೆ ರಾಜ್ಯ ಆಯೋಗಕ್ಕೆ ಮೇಲ್ಮನವಿ; ಬ್ಯಾಂಕ್ ಸೇವಾ ಲೋಪಕ್ಕೆ ಬ್ಯಾಂಕ್ ದೂರಿನ 30 ದಿನದ ನಂತರ RBI ಒಂಬುಡ್ಸ್‌ಮನ್ ದೂರು.',
        actionEn: 'Appeal District Commission orders to KSCDRC within 45 days; escalate unresolved bank disputes after 30 days to RBI Integrated Ombudsman.',
        slaKn: 'ಆದೇಶದ 45 ದಿನದೊಳಗೆ ಮೇಲ್ಮನವಿ',
        slaEn: 'Appeal within 45 days of order'
      }
    ],
    docsKn: [
      'ತೆರಿಗೆ ಇನ್‌ವಾಯ್ಸ್ / ಬಿಲ್, ವಾರಂಟಿ ಕಾರ್ಡ್ & ಪಾವತಿ ರಸೀದಿ (UTR / ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್)',
      'ಕಂಪನಿ/ಮಾರಾಟಗಾರರೊಂದಿಗಿನ ಇಮೇಲ್, ಚಾಟ್ & ದೋಷದ ಫೋಟೋಗಳು',
      'ಕಳುಹಿಸಿದ 15-ದಿನದ ಲಿಖಿತ ನೋಟಿಸ್ ಪ್ರತಿ'
    ],
    docsEn: [
      'Tax invoice/bill, warranty card & payment proof (UTR / bank statement)',
      'Emails, chats & clear defect photos with vendor/service provider',
      'Copy of 15-day written legal/demand notice'
    ],
    verifiedPortals: [
      { labelKn: 'e-Jagriti ಗ್ರಾಹಕ ಪೋರ್ಟಲ್', labelEn: 'e-Jagriti Consumer Portal', url: 'https://e-jagriti.gov.in/' },
      { labelKn: 'ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಕ್ರೈಮ್ ಪೋರ್ಟಲ್', labelEn: 'National Cybercrime Portal', url: 'https://cybercrime.gov.in' }
    ]
  },
  {
    id: 'rti-labour-welfare',
    category: 'CONSUMER_LABOUR',
    badgeKn: 'RTI & ಕಾರ್ಮಿಕ',
    badgeEn: 'RTI & Labour',
    titleKn: 'RTI ಮೇಲ್ಮನವಿ, ಸಂಬಳ/PF/ಗ್ರ್ಯಾಚುಟಿ ಬಾಕಿ & ಕಾರ್ಮಿಕ ದೂರು',
    titleEn: 'RTI Appeals, Unpaid Salary / PF / Gratuity & Labour Escalation',
    summaryKn: 'RTI ಉತ್ತರ ಬರದಿದ್ದರೆ ಪ್ರಥಮ/ದ್ವಿತೀಯ ಮೇಲ್ಮನವಿ ಹಾಗೂ ಉದ್ಯೋಗದಾತರು ಸಂಬಳ, ಗ್ರ್ಯಾಚುಟಿ ಅಥವಾ PF ತಡೆಹಿಡಿದರೆ ಕಾನೂನುಬದ್ಧ ದೂರು ಕ್ರಮ.',
    summaryEn: 'Statutory escalation for unanswered RTI requests (KIC) and withheld wages, gratuity, or PF dues.',
    lawBasis: 'RTI Act, 2005 (Sec. 19) • Payment of Wages & Gratuity Acts',
    helplineCode: '15100',
    helplineLabelKn: 'ಉಚಿತ ಕಾನೂನು ನೆರವು (DLSA)',
    helplineLabelEn: 'Free Legal Aid Helpline (DLSA)',
    keywords: ['rti', 'ಆರ್ಟಿಐ', 'kic', 'ಸಂಬಳ', 'ವೇತನ', 'salary', 'pf', 'ಗ್ರ್ಯಾಚುಟಿ', 'gratuity', 'ಕಾರ್ಮಿಕ', 'labour', 'ಮೇಲ್ಮನವಿ'],
    levels: [
      {
        levelLabelKn: 'ಹಂತ 1 (PIO / ಉದ್ಯೋಗದಾತರಿಗೆ ಲಿಖಿತ ಮನವಿ)',
        levelLabelEn: 'Level 1 (PIO / Employer Written Demand)',
        authorityKn: 'ಸಾರ್ವಜನಿಕ ಮಾಹಿತಿ ಅಧಿಕಾರಿ (PIO) / ಕಂಪನಿ HR & ಆಡಳಿತ',
        authorityEn: 'Public Information Officer (PIO) / Employer HR',
        actionKn: 'RTI ಗೆ ₹10 ಶುಲ್ಕದೊಂದಿಗೆ (BPL ₹0) ಸ್ಪಷ್ಟ ಪ್ರಶ್ನೆ ಸಲ್ಲಿಸಿ; ಸಂಬಳ/ಗ್ರ್ಯಾಚುಟಿ ಬಾಕಿಗೆ ಬಾಕಿ ಮೊತ್ತ & ಬ್ಯಾಂಕ್ ವಿವರ ಸಹಿತ ಲಿಖಿತ ಇಮೇಲ್/RPAD ನೋಟಿಸ್ ಕಳುಹಿಸಿ.',
        actionEn: 'File a clear ₹10 RTI (₹0 for BPL) online/by post; for unpaid salary or gratuity, send a dated written demand detailing exact dues.',
        slaKn: '30 ದಿನ (RTI) / 15 ದಿನ (ಸಂಬಳ ನೋಟಿಸ್)',
        slaEn: '30 days (RTI) / 15 days (wage demand)'
      },
      {
        levelLabelKn: 'ಹಂತ 2 (FAA ಮೇಲ್ಮನವಿ / ಕಾರ್ಮಿಕ ಆಯುಕ್ತರು)',
        levelLabelEn: 'Level 2 (First Appeal / Labour Commissioner)',
        authorityKn: 'ಪ್ರಥಮ ಮೇಲ್ಮನವಿ ಅಧಿಕಾರಿ (FAA) / ಸಹಾಯಕ ಕಾರ್ಮಿಕ ಆಯುಕ್ತರು (ALC)',
        authorityEn: 'First Appellate Authority (FAA) / Assistant Labour Commissioner',
        actionKn: '30 ದಿನದಲ್ಲಿ RTI ಉತ್ತರ ಸಿಗದಿದ್ದರೆ Sec. 19(1) ಅಡಿ FAA ಗೆ ಉಚಿತ ಪ್ರಥಮ ಮೇಲ್ಮನವಿ; ಸಂಬಳ/ಗ್ರ್ಯಾಚುಟಿ ದೂರಿಗೆ ಜಿಲ್ಲಾ ಕಾರ್ಮಿಕ ಕಚೇರಿ (ALC) ನಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
        actionEn: 'If RTI is unanswered in 30 days, file a free First Appeal under Sec. 19(1); for unpaid wages/gratuity, file before the Assistant Labour Commissioner.',
        slaKn: '30–45 ದಿನಗಳಲ್ಲಿ ಆದೇಶ',
        slaEn: 'Order within 30–45 days'
      },
      {
        levelLabelKn: 'ಹಂತ 3 (KIC ದ್ವಿತೀಯ ಮೇಲ್ಮನವಿ / ಕಾರ್ಮಿಕ ನ್ಯಾಯಾಲಯ)',
        levelLabelEn: 'Level 3 (KIC Second Appeal / Labour Court)',
        authorityKn: 'ಕರ್ನಾಟಕ ಮಾಹಿತಿ ಆಯೋಗ (KIC) / ಕಾರ್ಮಿಕ ನ್ಯಾಯಾಲಯ & DLSA',
        authorityEn: 'Karnataka Information Commission (KIC) / Labour Court & DLSA',
        actionKn: 'FAA ಆದೇಶದ 90 ದಿನದೊಳಗೆ KIC ಗೆ Sec. 19(3) ದ್ವಿತೀಯ ಮೇಲ್ಮನವಿ (ದಂಡ ವಿಧಿಸಲು Sec. 20 ಕೋರಿಕೆ); ಕೈಗಾರಿಕಾ ಕಾರ್ಮಿಕರಿಗೆ ಆದಾಯ ಮಿತಿ ಇಲ್ಲದೆ DLSA (15100) ಉಚಿತ ವಕೀಲರು ಲಭ್ಯ.',
        actionEn: 'File Second Appeal before KIC within 90 days under Sec. 19(3); industrial workers qualify for free legal aid via DLSA (15100) regardless of income.',
        slaKn: '90 ದಿನದೊಳಗೆ KIC ಮೇಲ್ಮನವಿ',
        slaEn: 'File KIC appeal within 90 days'
      }
    ],
    docsKn: [
      'ಮೂಲ RTI ಅರ್ಜಿ, ₹10 ಶುಲ್ಕ ರಸೀದಿ & ಪ್ರಥಮ ಮೇಲ್ಮನವಿ ಪ್ರತಿ',
      'ನೇಮಕಾತಿ ಪತ್ರ (Appointment Letter), ಪೇ-ಸ್ಲಿಪ್, ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್ & ರಾಜೀನಾಮೆ/ರಿಲೀವಿಂಗ್ ಇಮೇಲ್',
      'ಉದ್ಯೋಗದಾತರಿಗೆ ಕಳುಹಿಸಿದ ಲಿಖಿತ ಬಾಕಿ ನೋಟಿಸ್'
    ],
    docsEn: [
      'Original RTI application, ₹10 fee proof & First Appeal copy',
      'Appointment letter, payslips, bank salary credits & resignation/relieving emails',
      'Written demand notice for unpaid salary / gratuity'
    ],
    verifiedPortals: [
      { labelKn: 'ಕರ್ನಾಟಕ ಆನ್‌ಲೈನ್ RTI', labelEn: 'Karnataka RTI Online', url: 'https://rtionline.karnataka.gov.in' },
      { labelKn: 'ಕರ್ನಾಟಕ ಮಾಹಿತಿ ಆಯೋಗ (KIC)', labelEn: 'Karnataka Information Commission', url: 'https://kic.karnataka.gov.in' },
      { labelKn: 'ಕಾರ್ಮಿಕ ಇಲಾಖೆ (Labour)', labelEn: 'Ministry of Labour Portal', url: 'https://labour.gov.in' },
      { labelKn: 'ಉಚಿತ ಕಾನೂನು ನೆರವು (KSLSA)', labelEn: 'Free Legal Aid (KSLSA)', url: 'https://karnataka.nalsa.gov.in/' }
    ]
  }
];

export function matchGrievanceTracks(
  query: string,
  category: GrievanceCategoryId = 'ALL'
): KarnatakaGrievanceTrack[] {
  const pool =
    category === 'ALL'
      ? KARNATAKA_GRIEVANCE_TRACKS
      : KARNATAKA_GRIEVANCE_TRACKS.filter((t) => t.category === category);

  return rankSmartMatches(pool, query, (t) => ({
    primary: `${t.badgeKn} ${t.badgeEn} ${t.titleKn} ${t.titleEn}`,
    secondary: [
      t.summaryKn,
      t.summaryEn,
      t.lawBasis,
      ...t.keywords,
      ...t.levels.map((l) => `${l.authorityKn} ${l.authorityEn} ${l.actionKn} ${l.actionEn}`)
    ].join(' ')
  }));
}

export function buildGrievanceBriefText(track: KarnatakaGrievanceTrack, lang: Lang): string {
  const isKn = lang === 'kn';
  const lines: string[] = [
    isKn
      ? `ನ್ಯಾಯ ದೇವತೆ — ಕರ್ನಾಟಕ ಸರ್ಕಾರಿ ದೂರು ಮಾರ್ಗಸೂಚಿ`
      : `NYAYA DEVATE — Karnataka Government Grievance Escalation Brief`,
    isKn ? track.titleKn : track.titleEn,
    `${isKn ? 'ಕಾನೂನು ಆಧಾರ' : 'Legal Basis'}: ${track.lawBasis}`,
    `${isKn ? 'ಸಹಾಯವಾಣಿ' : 'Helpline'}: ${track.helplineCode}`,
    '',
    isKn ? '3-ಹಂತದ ಮೇಲ್ಮನವಿ ಕ್ರಮ:' : '3-Level Escalation Ladder:'
  ];

  track.levels.forEach((lvl) => {
    lines.push(
      `- ${isKn ? lvl.levelLabelKn : lvl.levelLabelEn} | ${isKn ? lvl.authorityKn : lvl.authorityEn} (${isKn ? lvl.slaKn : lvl.slaEn})`
    );
    lines.push(`  ${isKn ? lvl.actionKn : lvl.actionEn}`);
  });

  lines.push('');
  lines.push(isKn ? 'ಕಡ್ಡಾಯ ದಾಖಲೆಗಳು:' : 'Required Documents:');
  (isKn ? track.docsKn : track.docsEn).forEach((d, idx) => {
    lines.push(`${idx + 1}. ${d}`);
  });

  lines.push('');
  lines.push(
    isKn
      ? 'ಸೂಚನೆ: ಸಾರ್ವಜನಿಕ ಕಾನೂನು ಅರಿವು ಮಾರ್ಗದರ್ಶನ ಮಾತ್ರ — ವೈಯಕ್ತಿಕ ಕಾನೂನು ಸಲಹೆಯಲ್ಲ (BCI Rule 36).'
      : 'Note: Public legal awareness guidance only — not legal advice (BCI Rule 36).'
  );

  return lines.join('\n');
}