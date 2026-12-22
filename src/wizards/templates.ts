import { BRAND, type Lang } from '../i18n/config';
import type {
  ConsumerInput,
  GeneratedDocument,
  PoliceComplaintInput,
  RtiInput
} from './types';

const VERIFIED_DATE = '2026-12-17';

function safeVal(val: string, fallback: string): string {
  return val.trim() ? val.trim() : fallback;
}

function splitLines(raw: string): string[] {
  return raw
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export interface ConsumerForumDecision {
  forumKn: string;
  forumEn: string;
  feeNoteKn: string;
  feeNoteEn: string;
  level: 'DISTRICT' | 'STATE' | 'NATIONAL';
}

export function determineConsumerForum(amountPaidInr: number, district: string): ConsumerForumDecision {
  const dist = district.trim() || 'ಸಂಬಂಧಿತ ಜಿಲ್ಲೆ / Concerned District';
  if (amountPaidInr <= 5_000_000) {
    return {
      level: 'DISTRICT',
      forumKn: `ಜಿಲ್ಲಾ ಗ್ರಾಹಕ ವ್ಯಾಜ್ಯಗಳ ಪರಿಹಾರ ಆಯೋಗ, ${dist}`,
      forumEn: `District Consumer Disputes Redressal Commission, ${dist}`,
      feeNoteKn:
        amountPaidInr <= 500_000
          ? 'ಪಾವತಿಸಿದ ಮೊತ್ತ ₹5 ಲಕ್ಷದೊಳಗಿರುವುದರಿಂದ e-Jagriti ದೂರು ಶುಲ್ಕ ₹0 (ಶುಲ್ಕ ರಹಿತ).'
          : 'ಪಾವತಿಸಿದ ಮೊತ್ತ ₹5 ಲಕ್ಷದಿಂದ ₹50 ಲಕ್ಷದೊಳಗಿದೆ (ಶಾಸನಬದ್ಧ ಕನಿಷ್ಠ ಶುಲ್ಕ ಅನ್ವಯಿಸುತ್ತದೆ).',
      feeNoteEn:
        amountPaidInr <= 500_000
          ? 'Consideration paid is up to ₹5,00,000 — e-Jagriti filing fee is ₹0 (Nil).'
          : 'Consideration paid is between ₹5,00,001 and ₹50,00,000 (standard nominal fee applies).'
    };
  }
  if (amountPaidInr <= 20_000_000) {
    return {
      level: 'STATE',
      forumKn: 'ಕರ್ನಾಟಕ ರಾಜ್ಯ ಗ್ರಾಹಕ ವ್ಯಾಜ್ಯಗಳ ಪರಿಹಾರ ಆಯೋಗ (KSCDRC), ಬೆಂಗಳೂರು',
      forumEn: 'Karnataka State Consumer Disputes Redressal Commission (KSCDRC), Bengaluru',
      feeNoteKn: 'ಪಾವತಿಸಿದ ಮೊತ್ತ ₹50 ಲಕ್ಷದಿಂದ ₹2 ಕೋಟಿಯೊಳಗಿದೆ — ರಾಜ್ಯ ಆಯೋಗದ ವ್ಯಾಪ್ತಿ (ವಕೀಲರ ಪರಿಶೀಲನೆ ಶಿಫಾರಸು).',
      feeNoteEn: 'Consideration paid is ₹50 lakh to ₹2 crore — State Commission jurisdiction (advocate review recommended).'
    };
  }
  return {
    level: 'NATIONAL',
    forumKn: 'ರಾಷ್ಟ್ರೀಯ ಗ್ರಾಹಕ ವ್ಯಾಜ್ಯಗಳ ಪರಿಹಾರ ಆಯೋಗ (NCDRC), ನವದೆಹಲಿ',
    forumEn: 'National Consumer Disputes Redressal Commission (NCDRC), New Delhi',
    feeNoteKn: 'ಪಾವತಿಸಿದ ಮೊತ್ತ ₹2 ಕೋಟಿಗಿಂತ ಹೆಚ್ಚಿದೆ — ರಾಷ್ಟ್ರೀಯ ಆಯೋಗದ ವ್ಯಾಪ್ತಿ (ವಕೀಲರ ನೆರವು ಕಡ್ಡಾಯವಾಗಿ ಶಿಫಾರಸು).',
    feeNoteEn: 'Consideration paid exceeds ₹2 crore — National Commission jurisdiction (advocate counsel strongly recommended).'
  };
}

// =====================================================================
// WIZARD 1: POLICE COMPLAINT & SP/DCP ESCALATION (BNSS Sec. 173 / 173(4))
// =====================================================================
export function buildPoliceComplaintDoc(input: PoliceComplaintInput, lang: Lang): GeneratedDocument {
  const today = new Date().toISOString().slice(0, 10);
  const warnings: string[] = [];

  if (!input.complainantName.trim()) {
    warnings.push(lang === 'kn' ? 'ದೂರುದಾರರ ಪೂರ್ಣ ಹೆಸರು ನಮೂದಿಸಿಲ್ಲ.' : 'Complainant full name is missing.');
  }
  if (!input.policeStation.trim()) {
    warnings.push(lang === 'kn' ? 'ಪೊಲೀಸ್ ಠಾಣೆಯ ಹೆಸರು ನಮೂದಿಸಿಲ್ಲ.' : 'Police station name is missing.');
  }
  if (!input.incidentDate.trim()) {
    warnings.push(lang === 'kn' ? 'ಘಟನೆ ನಡೆದ ದಿನಾಂಕ ನಮೂದಿಸಿಲ್ಲ.' : 'Incident date is missing.');
  }
  if (input.facts.trim().length < 25) {
    warnings.push(
      lang === 'kn'
        ? 'ಘಟನೆಯ ವಿವರ ತುಂಬಾ ಸಂಕ್ಷಿಪ್ತವಾಗಿದೆ — ದಿನಾಂಕ, ಸಮಯ, ಸ್ಥಳ ಮತ್ತು ನಡೆದ ಘಟನೆಯನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಬರೆಯಿರಿ.'
        : 'Incident facts are very brief — include date, time, place, and exact sequence of events.'
    );
  }
  if (input.mode === 'SP_ESCALATION' && !input.previousComplaintDate.trim()) {
    warnings.push(
      lang === 'kn'
        ? 'SP/DCP ಮೇಲ್ಮನವಿಗೆ (Sec. 173(4)) ಹಿಂದೆ ಠಾಣೆಗೆ ದೂರು ನೀಡಿದ ದಿನಾಂಕ ನಮೂದಿಸುವುದು ಮುಖ್ಯ.'
        : 'For SP/DCP escalation (Sec. 173(4)), mention the date you first approached the police station.'
    );
  }

  const evidenceLines = splitLines(input.evidenceList);
  const isSp = input.mode === 'SP_ESCALATION';

  if (lang === 'kn') {
    const toBlock = isSp
      ? [
          `ಪೊಲೀಸ್ ಅಧೀಕ್ಷಕರು / ಉಪ ಪೊಲೀಸ್ ಆಯುಕ್ತರು (SP / DCP),`,
          `${safeVal(input.spOfficeName, '[SP/DCP ಕಚೇರಿ ಹೆಸರು]')}, ${safeVal(input.district, '[ಜಿಲ್ಲೆ]')}.`
        ]
      : [
          `ಠಾಣಾಧಿಕಾರಿಗಳು (Station House Officer),`,
          `${safeVal(input.policeStation, '[ಪೊಲೀಸ್ ಠಾಣೆ ಹೆಸರು]')}, ${safeVal(input.district, '[ಜಿಲ್ಲೆ]')}.`
        ];

    return {
      wizardId: 'police-bnss',
      lang,
      fileStem: isSp ? 'sp-escalation-bnss-173-4-kn' : 'police-complaint-bnss-173-kn',
      title: isSp
        ? 'BNSS ಸೆಕ್ಷನ್ 173(4) ಅಡಿ SP / DCP ಅವರಿಗೆ ಲಿಖಿತ ದೂರು'
        : 'BNSS ಸೆಕ್ಷನ್ 173 ಅಡಿ ಪೊಲೀಸ್ ಠಾಣೆಗೆ ಲಿಖಿತ ದೂರು',
      subtitle: `ದಿನಾಂಕ: ${today}`,
      statutoryBasis: isSp
        ? 'Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023 — Section 173(4)'
        : 'Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023 — Section 173 (FIR / Zero FIR)',
      officialUrl: 'https://indiacode.gov.in/handle/123456789/568091',
      lastVerifiedDate: VERIFIED_DATE,
      sections: [
        { heading: 'ಗೆ (To),', paragraphs: toBlock },
        {
          heading: 'ಇಂದ (From),',
          paragraphs: [
            `ಹೆಸರು: ${safeVal(input.complainantName, '[ದೂರುದಾರರ ಹೆಸರು]')}`,
            `ವಿಳಾಸ: ${safeVal(input.complainantAddress, '[ಪೂರ್ಣ ವಿಳಾಸ]')}`,
            `ದೂರವಾಣಿ: ${safeVal(input.complainantPhone, '[ಮೊಬೈಲ್ ಸಂಖ್ಯೆ]')}`
          ]
        },
        {
          heading: 'ವಿಷಯ (Subject):',
          paragraphs: [
            isSp
              ? `${safeVal(input.policeStation, '[ಠಾಣೆ]')} ಪೊಲೀಸ್ ಠಾಣೆಯಲ್ಲಿ FIR ದಾಖಲಿಸಲು ನಿರಾಕರಿಸಿರುವ ಕುರಿತು BNSS ಸೆಕ್ಷನ್ 173(4) ಅಡಿ ಕ್ರಮ ಕೈಗೊಳ್ಳುವ ಬಗ್ಗೆ.`
              : `ದಿನಾಂಕ ${safeVal(input.incidentDate, '[ದಿನಾಂಕ]')} ರಂದು ${safeVal(input.incidentPlace, '[ಸ್ಥಳ]')} ದಲ್ಲಿ ನಡೆದ ಅಪರಾಧದ ಕುರಿತು FIR ದಾಖಲಿಸಿ ಕಾನೂನು ಕ್ರಮ ಕೈಗೊಳ್ಳುವ ಬಗ್ಗೆ.`
          ]
        },
        {
          heading: 'ಘಟನೆಯ ವಿವರ (Facts of the Incident):',
          paragraphs: [
            'ಮಾನ್ಯರೇ,',
            ...(isSp
              ? [
                  `ನಾನು ದಿನಾಂಕ ${safeVal(input.previousComplaintDate, '[ಹಿಂದಿನ ದೂರಿನ ದಿನಾಂಕ]')} ರಂದು ${safeVal(input.policeStation, '[ಠಾಣೆ]')} ಪೊಲೀಸ್ ಠಾಣೆಗೆ ಲಿಖಿತ ದೂರು ನೀಡಲು ಹೋದಾಗ FIR ದಾಖಲಿಸಿಕೊಳ್ಳಲಿಲ್ಲ. ಆದ್ದರಿಂದ BNSS ಸೆಕ್ಷನ್ 173(4) ಅಡಿ ಈ ದೂರನ್ನು ತಮಗೆ ಸಲ್ಲಿಸುತ್ತಿದ್ದೇನೆ.`
                ]
              : []),
            `ಆರೋಪಿ / ಎದುರುದಾರರ ವಿವರ: ${safeVal(input.accusedDetails, '[ಆರೋಪಿ ಹೆಸರು/ವಿವರ ಅಥವಾ ಅಪರಿಚಿತ ವ್ಯಕ್ತಿ]')}`,
            `ಘಟನೆಯ ದಿನಾಂಕ ಮತ್ತು ಸ್ಥಳ: ${safeVal(input.incidentDate, '[ದಿನಾಂಕ]')} — ${safeVal(input.incidentPlace, '[ಸ್ಥಳ]')}`,
            safeVal(input.facts, '[ಘಟನೆಯ ಸಂಪೂರ್ಣ ವಿವರವನ್ನು ಇಲ್ಲಿ ನಮೂದಿಸಿ]')
          ]
        },
        {
          heading: 'ಲಗತ್ತಿಸಿರುವ ಸಾಕ್ಷ್ಯಗಳು (Enclosures / Evidence):',
          paragraphs:
            evidenceLines.length > 0
              ? evidenceLines.map((line, i) => `${i + 1}. ${line}`)
              : ['1. [ದಾಖಲೆಗಳು / ಸ್ಕ್ರೀನ್‌ಶಾಟ್ / ರಸೀದಿಗಳ ಪಟ್ಟಿ ಲಗತ್ತಿಸಿ]']
        },
        {
          heading: 'ಮನವಿ (Prayer):',
          paragraphs: [
            'ಮೇಲ್ಕಂಡ ಅಂಶಗಳನ್ನು ಪರಿಗಣಿಸಿ, ತಕ್ಷಣವೇ BNSS ಸೆಕ್ಷನ್ 173 ರ ಅಡಿ FIR ದಾಖಲಿಸಿ, ಸೂಕ್ತ ತನಿಖೆ ನಡೆಸಿ ನನಗೆ FIR ಉಚಿತ ಪ್ರತಿಯನ್ನು ನೀಡಬೇಕೆಂದು ವಿನಂತಿಸುತ್ತೇನೆ.',
            `ಇಂತಿ ತಮ್ಮ ವಿಶ್ವಾಸಿ,\n${safeVal(input.complainantName, '[ಸಹಿ ಮತ್ತು ಹೆಸರು]')}\nದಿನಾಂಕ: ${today}`
          ]
        }
      ],
      checklist: [
        'ತುರ್ತು ಜೀವಭಯ ಅಥವಾ ದೈಹಿಕ ಹಿಂಸೆ ಇದ್ದರೆ ತಕ್ಷಣ 112 ಕ್ಕೆ ಕರೆ ಮಾಡಿ.',
        'ದೂರಿನ ಎರಡು ಪ್ರತಿಗಳನ್ನು ತೆಗೆದುಕೊಂಡು ಹೋಗಿ — ಒಂದು ಪ್ರತಿಯ ಮೇಲೆ ಠಾಣೆಯ ಸ್ವೀಕೃತಿ ಮುದ್ರೆ (Acknowledgement Stamp & Date) ಪಡೆಯಿರಿ.',
        isSp
          ? 'SP/DCP ಅವರಿಗೆ Registered Post (RPAD) ಮೂಲಕ ಕಳುಹಿಸಿ ರಸೀದಿ ಉಳಿಸಿ; ಇನ್ನೂ ಕ್ರಮವಾಗದಿದ್ದರೆ ವಕೀಲರ ಮೂಲಕ BNSS Sec. 175(3) ಅಡಿ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಅಫಿಡವಿಟ್ ಸಹಿತ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು.'
          : 'ಸಂಜ್ಞೇಯ ಅಪರಾಧಕ್ಕೆ FIR ದಾಖಲಾದರೆ ಉಚಿತ ಪ್ರತಿ ಪಡೆಯುವುದು ನಿಮ್ಮ ಶಾಸನಬದ್ಧ ಹಕ್ಕು (BNSS Sec. 173(2)).'
      ],
      linterWarnings: warnings,
      disclaimer: BRAND.disclaimerKn
    };
  }

  // English version
  const toBlockEn = isSp
    ? [
        `The Superintendent of Police / Deputy Commissioner of Police (SP / DCP),`,
        `${safeVal(input.spOfficeName, '[SP/DCP Office]')}, ${safeVal(input.district, '[District]')}.`
      ]
    : [
        `The Station House Officer (SHO),`,
        `${safeVal(input.policeStation, '[Police Station]')}, ${safeVal(input.district, '[District]')}.`
      ];

  return {
    wizardId: 'police-bnss',
    lang,
    fileStem: isSp ? 'sp-escalation-bnss-173-4-en' : 'police-complaint-bnss-173-en',
    title: isSp
      ? 'REPRESENTATION TO SP / DCP UNDER SECTION 173(4) BNSS, 2023'
      : 'WRITTEN POLICE COMPLAINT UNDER SECTION 173 BNSS, 2023',
    subtitle: `Date: ${today}`,
    statutoryBasis: isSp
      ? 'Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023 — Section 173(4)'
      : 'Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023 — Section 173 (FIR / Zero FIR)',
    officialUrl: 'https://indiacode.gov.in/handle/123456789/568091',
    lastVerifiedDate: VERIFIED_DATE,
    sections: [
      { heading: 'To,', paragraphs: toBlockEn },
      {
        heading: 'From,',
        paragraphs: [
          `Name: ${safeVal(input.complainantName, '[Complainant Name]')}`,
          `Address: ${safeVal(input.complainantAddress, '[Full Address]')}`,
          `Phone: ${safeVal(input.complainantPhone, '[Mobile Number]')}`
        ]
      },
      {
        heading: 'Subject:',
        paragraphs: [
          isSp
            ? `Escalation under Section 173(4) BNSS regarding non-registration of FIR by ${safeVal(input.policeStation, '[Police Station]')}.`
            : `Complaint requesting registration of FIR under Section 173 BNSS for incident dated ${safeVal(input.incidentDate, '[Date]')} at ${safeVal(input.incidentPlace, '[Place]')}.`
        ]
      },
      {
        heading: 'Statement of Facts:',
        paragraphs: [
          'Respected Sir/Madam,',
          ...(isSp
            ? [
                `I approached ${safeVal(input.policeStation, '[Police Station]')} on ${safeVal(input.previousComplaintDate, '[Date]')} to report the cognizable offence detailed below, but an FIR was not registered. I therefore submit the substance of information in writing under Section 173(4) BNSS.`
              ]
            : []),
          `Accused / Opposite Person(s): ${safeVal(input.accusedDetails, '[Name/Description or Unknown Person]')}`,
          `Date & Place of Incident: ${safeVal(input.incidentDate, '[Date]')} at ${safeVal(input.incidentPlace, '[Place]')}`,
          safeVal(input.facts, '[Enter chronological facts clearly here]')
        ]
      },
      {
        heading: 'List of Enclosures / Evidence:',
        paragraphs:
          evidenceLines.length > 0
            ? evidenceLines.map((line, i) => `${i + 1}. ${line}`)
            : ['1. [Attach copies of receipts, screenshots, or identity proof]']
      },
      {
        heading: 'Prayer:',
        paragraphs: [
          'I request you to register an FIR under Section 173 BNSS, initiate lawful investigation, and provide a free copy of the FIR as mandated by Section 173(2) BNSS.',
          `Yours faithfully,\n${safeVal(input.complainantName, '[Signature & Name]')}\nDate: ${today}`
        ]
      }
    ],
    checklist: [
      'If facing immediate physical danger or violence, dial 112 immediately.',
      'Carry two signed copies and obtain a stamped & dated receiving acknowledgement on your duplicate copy.',
      isSp
        ? 'Send via Registered Post with Acknowledgement Due (RPAD) and keep the postal receipt; subsequent Magistrate application under Sec. 175(3) BNSS requires a sworn affidavit through counsel.'
        : 'Under BNSS Sec. 173(2), you are legally entitled to a free copy of the registered FIR.'
    ],
    linterWarnings: warnings,
    disclaimer: BRAND.disclaimerEn
  };
}

// =====================================================================
// WIZARD 2: RTI APPLICATION (Sec. 6(1)) & FIRST APPEAL (Sec. 19(1))
// =====================================================================
export function buildRtiApplicationDoc(input: RtiInput, lang: Lang): GeneratedDocument {
  const today = new Date().toISOString().slice(0, 10);
  const warnings: string[] = [];

  if (!input.applicantName.trim()) {
    warnings.push(lang === 'kn' ? 'ಅರ್ಜಿದಾರರ ಹೆಸರು ನಮೂದಿಸಿಲ್ಲ.' : 'Applicant name is missing.');
  }
  if (!input.departmentName.trim()) {
    warnings.push(lang === 'kn' ? 'ಸಾರ್ವಜನಿಕ ಪ್ರಾಧಿಕಾರ / ಇಲಾಖೆಯ ಹೆಸರು ನಮೂದಿಸಿಲ್ಲ.' : 'Public authority / department name is missing.');
  }

  const points = splitLines(input.infoPoints);
  if (points.length === 0) {
    warnings.push(lang === 'kn' ? 'ಕೇಳಬೇಕಾದ ಮಾಹಿತಿಯ ಅಂಶಗಳನ್ನು ನಮೂದಿಸಿ.' : 'Add at least one specific record/information item.');
  }
  // Anti-rejection linter: RTI Sec. 2(f) covers existing records, not "why" questions
  if (/\bwhy\b|ಏಕೆ|ಯಾಕೆ/i.test(input.infoPoints)) {
    warnings.push(
      lang === 'kn'
        ? 'RTI ತಿರಸ್ಕಾರ ತಪ್ಪಿಸಿ: "ಏಕೆ / ಯಾಕೆ" ಎಂಬ ಕಾರಣ ಕೇಳುವ ಬದಲು ನಿರ್ದಿಷ್ಟ "ದಾಖಲೆ, ಆದೇಶ, ಫೈಲ್ ನೋಟಿಂಗ್ ಅಥವಾ ದೃಢೀಕೃತ ಪ್ರತಿ" ಕೇಳಿ (Sec. 2(f)).'
        : 'Anti-Rejection Tip: Avoid asking "Why?" under RTI. Ask for specific existing "records, orders, file notings, or certified copies" (Sec. 2(f)).'
    );
  }
  if (input.mode === 'RTI_FIRST_APPEAL' && !input.originalRtiDate.trim()) {
    warnings.push(
      lang === 'kn'
        ? 'ಪ್ರಥಮ ಮೇಲ್ಮನವಿಗೆ ಮೂಲ RTI ಅರ್ಜಿ ಸಲ್ಲಿಸಿದ ದಿನಾಂಕ ನಮೂದಿಸಿ.'
        : 'Include the original RTI application filing date for a First Appeal.'
    );
  }

  const isAppeal = input.mode === 'RTI_FIRST_APPEAL';
  const isKa = input.jurisdiction === 'KARNATAKA_STATE';

  if (lang === 'kn') {
    return {
      wizardId: 'rti',
      lang,
      fileStem: isAppeal ? 'rti-first-appeal-kn' : 'rti-application-sec-6-kn',
      title: isAppeal
        ? 'ಮಾಹಿತಿ ಹಕ್ಕು ಕಾಯ್ದೆ, 2005 — ಸೆಕ್ಷನ್ 19(1) ಅಡಿ ಪ್ರಥಮ ಮೇಲ್ಮನವಿ'
        : 'ಮಾಹಿತಿ ಹಕ್ಕು ಕಾಯ್ದೆ, 2005 — ಸೆಕ್ಷನ್ 6(1) ಅಡಿ ಮಾಹಿತಿ ಕೋರಿ ಅರ್ಜಿ',
      subtitle: `${isKa ? 'ಕರ್ನಾಟಕ ರಾಜ್ಯ ಸಾರ್ವಜನಿಕ ಪ್ರಾಧಿಕಾರ' : 'ಕೇಂದ್ರ ಸರ್ಕಾರಿ ಸಾರ್ವಜನಿಕ ಪ್ರಾಧಿಕಾರ'} • ದಿನಾಂಕ: ${today}`,
      statutoryBasis: isAppeal
        ? 'Right to Information Act, 2005 — Section 19(1)'
        : 'Right to Information Act, 2005 — Section 6(1) & Section 7(5)',
      officialUrl: 'https://indiacode.gov.in/handle/123456789/587926',
      lastVerifiedDate: VERIFIED_DATE,
      sections: [
        {
          heading: 'ಗೆ (To),',
          paragraphs: [
            isAppeal ? 'ಪ್ರಥಮ ಮೇಲ್ಮನವಿ ಪ್ರಾಧಿಕಾರ (First Appellate Authority),' : 'ಸಾರ್ವಜನಿಕ ಮಾಹಿತಿ ಅಧಿಕಾರಿಗಳು (PIO / SPIO),',
            `${safeVal(input.departmentName, '[ಇಲಾಖೆ / ಕಚೇರಿ ಹೆಸರು]')},`,
            `${safeVal(input.officeAddress, '[ಕಚೇರಿ ವಿಳಾಸ]')}.`
          ]
        },
        {
          heading: 'ಅರ್ಜಿದಾರರ ವಿವರ (Applicant Details):',
          paragraphs: [
            `ಹೆಸರು: ${safeVal(input.applicantName, '[ಅರ್ಜಿದಾರರ ಪೂರ್ಣ ಹೆಸರು]')}`,
            `ವಿಳಾಸ: ${safeVal(input.applicantAddress, '[ಪತ್ರ ವ್ಯವಹಾರದ ವಿಳಾಸ]')}`,
            `ಮೊಬೈಲ್ ಸಂಖ್ಯೆ: ${safeVal(input.applicantPhone, '[ಮೊಬೈಲ್ ಸಂಖ್ಯೆ]')}`
          ]
        },
        ...(isAppeal
          ? [
              {
                heading: 'ಮೇಲ್ಮನವಿಯ ಕಾರಣ (Grounds for First Appeal):',
                paragraphs: [
                  `ಮೂಲ RTI ಅರ್ಜಿ ದಿನಾಂಕ: ${safeVal(input.originalRtiDate, '[ದಿನಾಂಕ]')}`,
                  safeVal(
                    input.appealGround,
                    '30 ದಿನಗಳು ಕಳೆದರೂ PIO ಅವರಿಂದ ಯಾವುದೇ ಉತ್ತರ ಬಂದಿಲ್ಲ (Deemed Refusal) / ಅಪೂರ್ಣ ಮಾಹಿತಿ ನೀಡಲಾಗಿದೆ.'
                  )
                ]
              }
            ]
          : []),
        {
          heading: 'ಕೋರಿರುವ ನಿರ್ದಿಷ್ಟ ಮಾಹಿತಿ / ದಾಖಲೆಗಳು (Information Requested):',
          paragraphs:
            points.length > 0
              ? points.map((p, i) => `${i + 1}. ${p}`)
              : ['1. [ಕೋರುವ ನಿರ್ದಿಷ್ಟ ಕಡತ, ಆದೇಶ ಅಥವಾ ದೃಢೀಕೃತ ಪ್ರತಿಯ ವಿವರ ನಮೂದಿಸಿ]']
        },
        {
          heading: 'ಅರ್ಜಿ ಶುಲ್ಕ & ಘೋಷಣೆ (Fee & Declaration):',
          paragraphs: [
            isAppeal
              ? 'RTI ಕಾಯ್ದೆಯಡಿ ಪ್ರಥಮ ಮೇಲ್ಮನವಿಗೆ ಯಾವುದೇ ಶುಲ್ಕ ಇರುವುದಿಲ್ಲ.'
              : input.isBpl
                ? 'ನಾನು ಬಡತನ ರೇಖೆಗಿಂತ ಕೆಳಗಿನ (BPL) ಕುಟುಂಬಕ್ಕೆ ಸೇರಿದ್ದು, ಸೆಕ್ಷನ್ 7(5) ಅಡಿ ಶುಲ್ಕದಿಂದ ವಿನಾಯಿತಿ ಹೊಂದಿದ್ದೇನೆ (BPL ಕಾರ್ಡ್ ಪ್ರತಿ ಲಗತ್ತಿಸಿದೆ).'
                : `ಅರ್ಜಿ ಶುಲ್ಕ ₹10 ಪಾವತಿ ವಿವರ: ${safeVal(input.feeDetails, '[IPO / DD / ಚಲನ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ]')}.`,
            'ನಾನು ಭಾರತೀಯ ನಾಗರಿಕನಾಗಿದ್ದು, ಕೋರಿರುವ ಮಾಹಿತಿಯು ಸೆಕ್ಷನ್ 8 ರ ವಿನಾಯಿತಿಗಳ ವ್ಯಾಪ್ತಿಗೆ ಬರುವುದಿಲ್ಲ ಎಂದು ಘೋಷಿಸುತ್ತೇನೆ. ದಯವಿಟ್ಟು 30 ದಿನಗಳೊಳಗೆ ದೃಢೀಕೃತ ಪ್ರತಿಗಳನ್ನು ಒದಗಿಸಬೇಕಾಗಿ ವಿನಂತಿ.',
            `ಸಹಿ: ___________________\n${safeVal(input.applicantName, '[ಅರ್ಜಿದಾರರ ಹೆಸರು]')}\nದಿನಾಂಕ: ${today}`
          ]
        }
      ],
      checklist: [
        'ಮೂರನೇ ವ್ಯಕ್ತಿಯ ಖಾಸಗಿ ಮಾಹಿತಿ (Sec. 8(1)(j)) ಕೇಳಿದರೆ ಅರ್ಜಿ ತಿರಸ್ಕೃತವಾಗಬಹುದು — ಸಾರ್ವಜನಿಕ ದಾಖಲೆಗಳನ್ನು ಮಾತ್ರ ಕೇಳಿ.',
        isKa
          ? 'ಕರ್ನಾಟಕದಲ್ಲಿ https://rtionline.karnataka.gov.in ಮೂಲಕವೂ ಆನ್‌ಲೈನ್ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು ಅಥವಾ ₹10 IPO/ಚಲನ್ ಲಗತ್ತಿಸಿ RPAD ಮೂಲಕ ಕಳುಹಿಸಬಹುದು.'
          : 'ಕೇಂದ್ರ ಇಲಾಖೆಗಳಿಗೆ https://rtionline.gov.in ಮೂಲಕ ಆನ್‌ಲೈನ್ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು.',
        'ಅರ್ಜಿ ತಲುಪಿದ 30 ದಿನಗಳೊಳಗೆ ಉತ್ತರ ಬರದಿದ್ದರೆ, ಮುಂದಿನ 30 ದಿನಗಳಲ್ಲಿ ಪ್ರಥಮ ಮೇಲ್ಮನವಿ (Sec. 19(1)) ಸಲ್ಲಿಸಿ.'
      ],
      linterWarnings: warnings,
      disclaimer: BRAND.disclaimerKn
    };
  }

  return {
    wizardId: 'rti',
    lang,
    fileStem: isAppeal ? 'rti-first-appeal-en' : 'rti-application-sec-6-en',
    title: isAppeal
      ? 'FIRST APPEAL UNDER SECTION 19(1) OF THE RTI ACT, 2005'
      : 'APPLICATION FOR INFORMATION UNDER SECTION 6(1) OF THE RTI ACT, 2005',
    subtitle: `${isKa ? 'Karnataka State Public Authority' : 'Central Public Authority'} • Date: ${today}`,
    statutoryBasis: isAppeal
      ? 'Right to Information Act, 2005 — Section 19(1)'
      : 'Right to Information Act, 2005 — Section 6(1) & Section 7(5)',
    officialUrl: 'https://indiacode.gov.in/handle/123456789/587926',
    lastVerifiedDate: VERIFIED_DATE,
    sections: [
      {
        heading: 'To,',
        paragraphs: [
          isAppeal ? 'The First Appellate Authority (FAA),' : 'The Public Information Officer (PIO / SPIO),',
          `${safeVal(input.departmentName, '[Department / Public Authority Name]')},`,
          `${safeVal(input.officeAddress, '[Office Address]')}.`
        ]
      },
      {
        heading: 'Applicant Details:',
        paragraphs: [
          `Name: ${safeVal(input.applicantName, '[Full Name]')}`,
          `Address: ${safeVal(input.applicantAddress, '[Postal Address]')}`,
          `Phone: ${safeVal(input.applicantPhone, '[Phone Number]')}`
        ]
      },
      ...(isAppeal
        ? [
            {
              heading: 'Grounds of First Appeal:',
              paragraphs: [
                `Original RTI Filing Date: ${safeVal(input.originalRtiDate, '[Date]')}`,
                safeVal(
                  input.appealGround,
                  'No response was received within the statutory 30-day period (deemed refusal) / incomplete information furnished.'
                )
              ]
            }
          ]
        : []),
      {
        heading: 'Particulars of Information / Records Requested:',
        paragraphs:
          points.length > 0
            ? points.map((p, i) => `${i + 1}. ${p}`)
            : ['1. [Specify exact file notings, certified copies, or official orders required]']
      },
      {
        heading: 'Application Fee & Declaration:',
        paragraphs: [
          isAppeal
            ? 'No statutory fee is required for a First Appeal under Section 19(1).'
            : input.isBpl
              ? 'I belong to a Below Poverty Line (BPL) household and am exempt from fees under Section 7(5) (BPL card copy enclosed).'
              : `Application Fee (₹10) Details: ${safeVal(input.feeDetails, '[IPO / DD / Treasury Challan No.]')}.`,
          'I hereby state that I am a citizen of India and request certified copies of the above records within the statutory 30-day period.',
          `Signature: ___________________\n${safeVal(input.applicantName, '[Applicant Name]')}\nDate: ${today}`
        ]
      }
    ],
    checklist: [
      'Avoid requesting personal third-party details barred under Section 8(1)(j).',
      isKa
        ? 'You may file online via https://rtionline.karnataka.gov.in or send via Speed Post/RPAD with a ₹10 IPO/DD.'
        : 'For Central departments, file online at https://rtionline.gov.in or send via Speed Post with ₹10 IPO.',
      'Track the 30-day response window; if unanswered, file First Appeal within the next 30 days.'
    ],
    linterWarnings: warnings,
    disclaimer: BRAND.disclaimerEn
  };
}

// =====================================================================
// WIZARD 3: CONSUMER COMPLAINT SKELETON (e-Jagriti / CPA 2019)
// =====================================================================
export function buildConsumerComplaintDoc(input: ConsumerInput, lang: Lang): GeneratedDocument {
  const today = new Date().toISOString().slice(0, 10);
  const forum = determineConsumerForum(input.amountPaidInr, input.district);
  const warnings: string[] = [];

  if (!input.complainantName.trim() || !input.oppositePartyName.trim()) {
    warnings.push(
      lang === 'kn'
        ? 'ದೂರುದಾರರು ಮತ್ತು ಎದುರುದಾರ (ಕಂಪನಿ/ಮಾರಾಟಗಾರ) ಇಬ್ಬರ ಹೆಸರು ಕಡ್ಡಾಯ.'
        : 'Both Complainant and Opposite Party (seller/company) names are required.'
    );
  }
  if (input.amountPaidInr <= 0) {
    warnings.push(
      lang === 'kn'
        ? 'ಸರಕು/ಸೇವೆಗೆ ನೀವು ಪಾವತಿಸಿದ ಮೊತ್ತವನ್ನು (₹) ನಮೂದಿಸಿ — ಇದರಿಂದ ಸರಿಯಾದ ಆಯೋಗ (District/State/National) ನಿರ್ಧಾರವಾಗುತ್ತದೆ.'
        : 'Enter the consideration amount paid (₹) to accurately determine District/State/National jurisdiction.'
    );
  }
  if (!input.priorNoticeDate.trim()) {
    warnings.push(
      lang === 'kn'
        ? 'ದೂರು ಸಲ್ಲಿಸುವ ಮುನ್ನ ಕಂಪನಿಗೆ ಕಳುಹಿಸಿದ ಲಿಖಿತ ಇಮೇಲ್/ನೋಟಿಸ್ ದಿನಾಂಕ ಸೇರಿಸುವುದು ಪ್ರಕರಣವನ್ನು ಬಲಪಡಿಸುತ್ತದೆ.'
        : 'Mentioning a prior written grievance email or notice date strengthens your consumer complaint.'
    );
  }
  if (forum.level !== 'DISTRICT') {
    warnings.push(lang === 'kn' ? forum.feeNoteKn : forum.feeNoteEn);
  }

  const evidenceLines = splitLines(input.evidenceList);

  if (lang === 'kn') {
    return {
      wizardId: 'consumer',
      lang,
      fileStem: 'consumer-complaint-ejagriti-kn',
      title: `ಗ್ರಾಹಕ ದೂರು ಕರಡು (e-Jagriti ಸಿದ್ಧತೆ — ಸೆಕ್ಷನ್ 35, ಗ್ರಾಹಕ ಸಂರಕ್ಷಣಾ ಕಾಯ್ದೆ 2019)`,
      subtitle: `${forum.forumKn} • ದಿನಾಂಕ: ${today}`,
      statutoryBasis: 'Consumer Protection Act, 2019 — Sections 34, 35, 47 & 58 (e-Jagriti)',
      officialUrl: 'https://indiacode.gov.in/handle/123456789/567968',
      lastVerifiedDate: VERIFIED_DATE,
      sections: [
        {
          heading: 'ನ್ಯಾಯಾಲಯದ ಶೀರ್ಷಿಕೆ (Cause Title):',
          paragraphs: [
            `ಮಾನ್ಯ ${forum.forumKn} ರವರ ಸನ್ನಿಧಾನದಲ್ಲಿ`,
            `ದೂರುದಾರರು: ${safeVal(input.complainantName, '[ನಿಮ್ಮ ಹೆಸರು]')}, ವಾಸ: ${safeVal(input.complainantAddress, '[ವಿಳಾಸ]')}, ಮೊಬೈಲ್: ${safeVal(input.complainantPhone, '[ಫೋನ್]')}`,
            'ವಿರುದ್ಧ (Versus)',
            `ಎದುರುದಾರರು: ${safeVal(input.oppositePartyName, '[ಕಂಪನಿ / ಮಾರಾಟಗಾರರ ಹೆಸರು]')}, ವಿಳಾಸ: ${safeVal(input.oppositePartyAddress, '[ಕಂಪನಿ ವಿಳಾಸ]')}`
          ]
        },
        {
          heading: '1. ಅಧಿಕಾರ ವ್ಯಾಪ್ತಿ & ಶುಲ್ಕ (Jurisdiction & Fee):',
          paragraphs: [
            `ಸರಕು/ಸೇವೆಗೆ ಪಾವತಿಸಿದ ಮೊತ್ತ: ₹${input.amountPaidInr.toLocaleString('en-IN')}.`,
            forum.feeNoteKn,
            'ದೂರುದಾರರು ಈ ಆಯೋಗದ ಪ್ರಾದೇಶಿಕ ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ವಾಸಿಸುತ್ತಿದ್ದು (Sec. 34(2)(d)), ಘಟನೆಯು 2 ವರ್ಷಗಳ ಶಾಸನಬದ್ಧ ಅವಧಿಯೊಳಗೆ (Sec. 69) ಇರುತ್ತದೆ.'
          ]
        },
        {
          heading: '2. ಪ್ರಕರಣದ ಸತ್ಯಾಂಶಗಳು & ಸೇವಾ ಲೋಪ (Facts & Deficiency):',
          paragraphs: [
            `ಖರೀದಿ / ಸೇವೆಯ ದಿನಾಂಕ: ${safeVal(input.purchaseDate, '[ದಿನಾಂಕ]')} • ವಸ್ತು/ಸೇವೆ: ${safeVal(input.productOrService, '[ವಸ್ತು/ಸೇವೆ ಹೆಸರು]')}`,
            safeVal(input.defectDetails, '[ಸರಕು ದೋಷ ಅಥವಾ ಸೇವಾ ಲೋಪದ ವಿವರವನ್ನು ಇಲ್ಲಿ ಬರೆಯಿರಿ]'),
            `ಹಿಂದಿನ ದೂರು / ನೋಟಿಸ್ ದಿನಾಂಕ: ${safeVal(input.priorNoticeDate, '[ಇಮೇಲ್/ನೋಟಿಸ್ ದಿನಾಂಕ]')}`
          ]
        },
        {
          heading: '3. ಕೋರಿರುವ ಪರಿಹಾರ (Prayer for Relief):',
          paragraphs: [
            `ಅ) ಪಾವತಿಸಿದ ಮೊತ್ತ ₹${input.amountPaidInr.toLocaleString('en-IN')} ಅನ್ನು ಸೂಕ್ತ ಬಡ್ಡಿಯೊಂದಿಗೆ ಮರುಪಾವತಿಸಲು (ಅಥವಾ ದೋಷರಹಿತ ವಸ್ತು ಬದಲಾಯಿಸಲು) ಆದೇಶಿಸುವುದು.`,
            `ಆ) ಮಾನಸಿಕ ಕಿರುಕುಳ ಮತ್ತು ವ್ಯಾಜ್ಯದ ಖರ್ಚಿಗಾಗಿ ₹${input.compensationClaimedInr.toLocaleString('en-IN')} ಪರಿಹಾರ ನೀಡಲು ಆದೇಶಿಸುವುದು.`
          ]
        },
        {
          heading: '4. ಲಗತ್ತುಗಳ ಪಟ್ಟಿ (Annexures) & ದೃಢೀಕರಣ (Verification):',
          paragraphs: [
            ...(evidenceLines.length > 0
              ? evidenceLines.map((l, i) => `Annexure ${i + 1}: ${l}`)
              : ['Annexure 1: ಬಿಲ್ / ಇನ್‌ವಾಯ್ಸ್ ಮತ್ತು ಪಾವತಿ ರಸೀದಿ', 'Annexure 2: ಕಂಪನಿಗೆ ಕಳುಹಿಸಿದ ದೂರು/ಇಮೇಲ್ ಪ್ರತಿಗಳು']),
            `ದೃಢೀಕರಣ: ಮೇಲ್ಕಂಡ ವಿವರಗಳು ನನ್ನ ತಿಳುವಳಿಕೆ ಮತ್ತು ನಂಬಿಕೆಯಂತೆ ಸತ್ಯವಾಗಿವೆ.\nಸ್ಥಳ: ${safeVal(input.district, '[ಸ್ಥಳ]')} • ದಿನಾಂಕ: ${today}\nಸಹಿ: ${safeVal(input.complainantName, '[ದೂರುದಾರರು]')}`
          ]
        }
      ],
      checklist: [
        '1. Index (ಪರಿವಿಡಿ — ಪುಟ ಸಂಖ್ಯೆಗಳೊಂದಿಗೆ)',
        '2. List of Dates & Synopsis (ಸಂಕ್ಷಿಪ್ತ ಸಾರಾಂಶ)',
        '3. Memo of Parties (ದೂರುದಾರರು & ಎದುರುದಾರರ ಪೂರ್ಣ ವಿಳಾಸ)',
        '4. Consumer Complaint (ಈ ಕರಡು — ಪ್ರತಿಯೊಂದು ಪುಟಕ್ಕೂ ಸಹಿ)',
        '5. Verification Affidavit (ಪ್ರಮಾಣಪತ್ರ — ನೋಟರಿ/ಓತ್ ಕಮಿಷನರ್)',
        '6. Self-Attested Annexures (ಬಿಲ್, ವಾರಂಟಿ, ಇಮೇಲ್/WhatsApp ಸಾಕ್ಷ್ಯ)',
        '7. ID Proof & Fee Receipt (₹5 ಲಕ್ಷದವರೆಗೆ ₹0 ಶುಲ್ಕ — https://e-jagriti.gov.in ನಲ್ಲಿ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ)'
      ],
      linterWarnings: warnings,
      disclaimer: BRAND.disclaimerKn
    };
  }

  return {
    wizardId: 'consumer',
    lang,
    fileStem: 'consumer-complaint-ejagriti-en',
    title: 'CONSUMER COMPLAINT SKELETON (e-JAGRITI — SECTION 35, CPA 2019)',
    subtitle: `${forum.forumEn} • Date: ${today}`,
    statutoryBasis: 'Consumer Protection Act, 2019 — Sections 34, 35, 47 & 58 (e-Jagriti)',
    officialUrl: 'https://indiacode.gov.in/handle/123456789/567968',
    lastVerifiedDate: VERIFIED_DATE,
    sections: [
      {
        heading: 'BEFORE THE HON’BLE COMMISSION (Cause Title & Memo of Parties):',
        paragraphs: [
          `BEFORE THE ${forum.forumEn.toUpperCase()}`,
          `Complainant: ${safeVal(input.complainantName, '[Complainant Name]')}, R/o ${safeVal(input.complainantAddress, '[Address]')}, Mob: ${safeVal(input.complainantPhone, '[Phone]')}`,
          'VERSUS',
          `Opposite Party: ${safeVal(input.oppositePartyName, '[Company / Seller Name]')}, Address: ${safeVal(input.oppositePartyAddress, '[Registered Address]')}`
        ]
      },
      {
        heading: '1. Pecuniary, Territorial Jurisdiction & Limitation:',
        paragraphs: [
          `Consideration paid for goods/services: ₹${input.amountPaidInr.toLocaleString('en-IN')}.`,
          forum.feeNoteEn,
          'The Complainant resides/works within the territorial jurisdiction of this Commission (Sec. 34(2)(d)), and the complaint is within the 2-year limitation period under Section 69.'
        ]
      },
      {
        heading: '2. Brief Facts & Particulars of Defect / Deficiency:',
        paragraphs: [
          `Date of Purchase/Service: ${safeVal(input.purchaseDate, '[Date]')} • Product/Service: ${safeVal(input.productOrService, '[Item/Service]')}`,
          safeVal(input.defectDetails, '[Describe defect in goods or deficiency in service chronologically]'),
          `Prior Written Grievance / Notice Date: ${safeVal(input.priorNoticeDate, '[Notice/Email Date]')}`
        ]
      },
      {
        heading: '3. Prayer for Relief:',
        paragraphs: [
          `a) Direct the Opposite Party to refund ₹${input.amountPaidInr.toLocaleString('en-IN')} with reasonable interest (or replace the defective item/rectify deficiency).`,
          `b) Award ₹${input.compensationClaimedInr.toLocaleString('en-IN')} towards mental agony, harassment, and litigation costs.`
        ]
      },
      {
        heading: '4. Annexures & Verification:',
        paragraphs: [
          ...(evidenceLines.length > 0
            ? evidenceLines.map((l, i) => `Annexure ${i + 1}: ${l}`)
            : ['Annexure 1: Tax Invoice / Payment Receipt', 'Annexure 2: Written grievance emails / notice proof']),
          `Verification: Verified at ${safeVal(input.district, '[Place]')} on ${today} that the contents above are true to the best of my knowledge.\nSignature: ${safeVal(input.complainantName, '[Complainant]')}`
        ]
      }
    ],
    checklist: [
      '1. Index with clear page numbering',
      '2. Brief Synopsis & List of Dates',
      '3. Memo of Parties with active email/phone/address',
      '4. Signed Consumer Complaint (each page signed)',
      '5. Attested Verification Affidavit',
      '6. Self-attested Annexures (Invoice, payment proof, notices, photos)',
      '7. Identity Proof & Fee Receipt (₹0 up to ₹5 lakh; upload PDFs on https://e-jagriti.gov.in)'
    ],
    linterWarnings: warnings,
    disclaimer: BRAND.disclaimerEn
  };
}