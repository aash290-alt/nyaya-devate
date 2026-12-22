import type { Lang } from '../i18n/config';
import type { GeneratedDocument } from '../wizards/types';

export interface BriefTimelineItem {
  id: string;
  date: string;
  event: string;
}

export interface AdvocateBriefInput {
  clientName: string;
  cityDistrict: string;
  matterCategory: string;
  oppositeParty: string;
  disputeAmount: string;
  urgentDeadline: string;
  summaryText: string;
  timeline: BriefTimelineItem[];
  availableDocuments: string;
  questionsForAdvocate: string;
}

export const ADVOCATE_BRIEF_VERIFIED_DATE = '2026-12-19';

export function buildAdvocateBriefDoc(
  input: AdvocateBriefInput,
  lang: Lang
): GeneratedDocument {
  const isKn = lang === 'kn';
  const client = input.clientName.trim() || (isKn ? '[ಪಕ್ಷಕಾರರ ಹೆಸರು]' : '[Client Name]');
  const city = input.cityDistrict.trim() || (isKn ? 'ಬೆಂಗಳೂರು, ಕರ್ನಾಟಕ' : 'Bengaluru, Karnataka');
  const matter = input.matterCategory.trim() || (isKn ? 'ಸಿವಿಲ್ / ಕಾನೂನು ವಿಚಾರ' : 'Civil / Legal Matter');
  const opposite = input.oppositeParty.trim() || (isKn ? '[ಎದುರು ಪಕ್ಷಕಾರರ ವಿವರ]' : '[Opposite Party Name]');
  const amount = input.disputeAmount.trim() || (isKn ? 'ಅನ್ವಯಿಸುವುದಿಲ್ಲ / ನಮೂದಿಸಿಲ್ಲ' : 'N/A / Not specified');
  const deadline = input.urgentDeadline.trim() || (isKn ? 'ಪರಿಶೀಲಿಸಬೇಕು' : 'To be verified');
  const summary =
    input.summaryText.trim() ||
    (isKn
      ? 'ಸಮಸ್ಯೆಯ ಸಂಕ್ಷಿಪ್ತ ವಿವರವನ್ನು ಇಲ್ಲಿ ನಮೂದಿಸಿ.'
      : 'Enter a concise 3–4 line summary of the core dispute here.');

  const validTimeline = input.timeline.filter((t) => t.date.trim() || t.event.trim());
  const timelineParas =
    validTimeline.length > 0
      ? validTimeline.map(
          (t, i) =>
            `${i + 1}. [${t.date.trim() || (isKn ? 'ದಿನಾಂಕ' : 'Date')}] — ${t.event.trim() || '-'}`
        )
      : [
          isKn
            ? '1. [ದಿನಾಂಕ ನಮೂದಿಸಿ] — ಪ್ರಮುಖ ಘಟನೆ / ನೋಟಿಸ್ / ಪಾವತಿ ವಿವರ.'
            : '1. [Insert Date] — Key event, payment, or notice milestone.'
        ];

  const docLines = input.availableDocuments
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
  const evidenceParas =
    docLines.length > 0
      ? docLines.map((d, i) => `${i + 1}. ${d}`)
      : [
          isKn
            ? '1. ಒಪ್ಪಂದ / ರಸೀದಿ / ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್ / ನೋಟಿಸ್ ಪ್ರತಿಗಳು (ಲಭ್ಯವಿರುವುದನ್ನು ಪಟ್ಟಿ ಮಾಡಿ).'
            : '1. Agreement / Receipts / Bank Statement / Notice copies (list available originals).'
        ];

  const qLines = input.questionsForAdvocate
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
  const questionParas =
    qLines.length > 0
      ? qLines.map((q, i) => `${i + 1}. ${q}`)
      : isKn
        ? [
            '1. ಈ ಪ್ರಕರಣಕ್ಕೆ ಅನ್ವಯಿಸುವ ನಿಖರ ಕಾಲಮಿತಿ (Limitation) ಮತ್ತು ಸೂಕ್ತ ನ್ಯಾಯಾಲಯ ಯಾವುದು?',
            '2. ಮೊದಲು ಲೀಗಲ್ ನೋಟಿಸ್ / ಮಧ್ಯಸ್ಥಿಕೆ (Mediation) ಸೂಕ್ತವೇ ಅಥವಾ ನೇರ ಅರ್ಜಿ ಅಗತ್ಯವೇ?',
            '3. ಅಂದಾಜು ನ್ಯಾಯಾಲಯ ಶುಲ್ಕ, ಕಾಲಾವಧಿ ಮತ್ತು ಹೆಚ್ಚುವರಿ ದಾಖಲೆಗಳೇನು?'
          ]
        : [
            '1. What is the exact statutory limitation period and competent court/forum?',
            '2. Should we begin with a legal notice / mediation or immediate court filing?',
            '3. What are the expected court fees, timeline, and missing original proofs?'
          ];

  return {
    wizardId: 'money-recovery',
    lang,
    fileStem: 'nyaya-devate-advocate-brief',
    title: isKn
      ? 'ವಕೀಲರ ಸಮಾಲೋಚನೆಗಾಗಿ 1-ಪುಟದ ಕೇಸ್ ಸಾರಾಂಶ (ADVOCATE BRIEFING SHEET)'
      : '1-PAGE CASE BRIEFING SHEET FOR ADVOCATE CONSULTATION',
    subtitle: `${matter} • ${city}`,
    statutoryBasis: isKn
      ? 'ಸಮಾಲೋಚನಾ ಪೂರ್ವಸಿದ್ಧತಾ ಟಿಪ್ಪಣಿ (Pre-Consultation Fact Sheet — BCI Rule 36)'
      : 'Pre-Consultation Fact Sheet & Chronology (BCI Rule 36 Compliant)',
    officialUrl: 'https://nyayadevate.in/',
    lastVerifiedDate: ADVOCATE_BRIEF_VERIFIED_DATE,
    sections: [
      {
        heading: isKn ? '1. ಪಕ್ಷಕಾರರು & ಪ್ರಕರಣದ ಸ್ಥೂಲ ವಿವರ' : '1. Party & Matter Overview',
        paragraphs: isKn
          ? [
              `ಪಕ್ಷಕಾರರು (Client): ${client} (${city})`,
              `ಎದುರು ಪಕ್ಷಕಾರರು (Opposite Party): ${opposite}`,
              `ವಿಷಯ ವರ್ಗ: ${matter}`,
              `ವಿವಾದದ ಮೊತ್ತ / ಆಸ್ತಿ ವಿವರ: ${amount}`,
              `ತಿಳಿದಿರುವ ತುರ್ತು ಗಡುವು / ದಿನಾಂಕ: ${deadline}`
            ]
          : [
              `Client / Consulting Party: ${client} (${city})`,
              `Opposite Party: ${opposite}`,
              `Matter Category: ${matter}`,
              `Disputed Value / Subject: ${amount}`,
              `Known Urgent Deadline / Hearing: ${deadline}`
            ]
      },
      {
        heading: isKn ? '2. ಸಮಸ್ಯೆಯ ಸಂಕ್ಷಿಪ್ತ ಸಾರಾಂಶ' : '2. Concise Fact Summary',
        paragraphs: [summary]
      },
      {
        heading: isKn ? '3. ಕಾಲಾನುಕ್ರಮ ಘಟನೆಗಳ ಪಟ್ಟಿ (Chronological List of Dates)' : '3. Chronological List of Dates & Events',
        paragraphs: timelineParas
      },
      {
        heading: isKn ? '4. ನನ್ನ ಬಳಿ ಲಭ್ಯವಿರುವ ದಾಖಲೆಗಳು & ಸಾಕ್ಷ್ಯಗಳು' : '4. Available Documents & Evidence Inventory',
        paragraphs: evidenceParas
      },
      {
        heading: isKn ? '5. ವಕೀಲರೊಂದಿಗೆ ಚರ್ಚಿಸಬೇಕಾದ ಪ್ರಮುಖ ಪ್ರಶ್ನೆಗಳು' : '5. Key Questions for Advocate Consultation',
        paragraphs: questionParas
      },
      {
        heading: isKn ? '6. ಪಕ್ಷಕಾರರ ದೃಢೀಕರಣ' : '6. Client Note & Sign-Off',
        paragraphs: isKn
          ? [
              `ದಿನಾಂಕ: ${new Date().toISOString().slice(0, 10)}    ಸ್ಥಳ: ${city}`,
              `ಸಹಿ / ಹೆಸರು: ${client}`
            ]
          : [
              `Date: ${new Date().toISOString().slice(0, 10)}    Place: ${city}`,
              `Signature / Name: ${client}`
            ]
      }
    ],
    checklist: isKn
      ? [
          'ಮೂಲ ದಾಖಲೆಗಳ (Originals) ಜೊತೆಗೆ 2 ಸೆಟ್ ಫೋಟೋಕಾಪಿ ತೆಗೆದುಕೊಂಡು ಹೋಗಿ.',
          'WhatsApp / ಇಮೇಲ್ ಸಾಕ್ಷ್ಯವಿದ್ದರೆ ಮೂಲ ಫೋನ್ ಹಾಗೂ SHA-256 ಹ್ಯಾಶ್ ಟಿಪ್ಪಣಿ ಜೊತೆಗಿಡಿ.',
          'ಈ ಬ್ರೀಫ್ 100% ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲೇ ಸಿದ್ಧವಾಗಿದೆ — ಯಾವುದೇ ವಿವರ ಸರ್ವರ್‌ಗೆ ಹೋಗಿಲ್ಲ.'
        ]
      : [
          'Carry originals along with 2 indexed photocopy sets to the advocate meeting.',
          'Keep original mobile/device and BSA Sec. 63 SHA-256 notes ready for digital proofs.',
          'Prepared 100% locally in your browser — zero personal facts uploaded.'
        ],
    linterWarnings: [],
    disclaimer: isKn
      ? 'ಇದು ವಕೀಲರ ಭೇಟಿಗೆ ಸಮಯ ಉಳಿಸುವ ಸತ್ಯಾಂಶಗಳ ಪೂರ್ವಸಿದ್ಧತಾ ಟಿಪ್ಪಣಿ ಮಾತ್ರ — ಕಾನೂನು ಸಲಹೆ ಅಥವಾ ನ್ಯಾಯಾಲಯದ ಅರ್ಜಿ ಅಲ್ಲ (BCI Rule 36).'
      : 'Pre-consultation factual briefing utility only — not legal advice or a court pleading (BCI Rule 36).'
  };
}

export function buildAdvocateBriefText(doc: GeneratedDocument): string {
  const lines: string[] = [
    doc.title,
    `${doc.subtitle} | ${doc.statutoryBasis}`,
    '===================================================================='
  ];
  for (const sec of doc.sections) {
    lines.push('', sec.heading, ...sec.paragraphs);
  }
  lines.push('', '--------------------------------------------------------------------', doc.disclaimer);
  return lines.join('\n');
}