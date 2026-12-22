import type { Lang } from '../i18n/config';

export interface CalendarDeadlineEvent {
  uid: string;
  dateIso: string; // YYYY-MM-DD
  titleKn: string;
  titleEn: string;
  descriptionKn: string;
  descriptionEn: string;
}

export interface CnrValidationResult {
  valid: boolean;
  normalized: string;
  stateCode?: string;
  filingYear?: number;
  isKarnataka?: boolean;
  messageKn: string;
  messageEn: string;
}

export interface FakeVsRealNoticeRow {
  topicKn: string;
  topicEn: string;
  fakeKn: string;
  fakeEn: string;
  realKn: string;
  realEn: string;
}

export const ECOURTS_CNR_VERIFY_URL = 'https://services.ecourts.gov.in/ecourtindia_v6/';

export const FAKE_VS_REAL_NOTICE_ROWS: readonly FakeVsRealNoticeRow[] = [
  {
    topicKn: 'ವಿಡಿಯೋ ಕರೆ / "Digital Arrest"',
    topicEn: 'Video Call / "Digital Arrest"',
    fakeKn: 'WhatsApp / Skype ವಿಡಿಯೋ ಕರೆಯಲ್ಲಿ ಕುಳಿತುಕೊಳ್ಳಲು ಹೇಳಿ "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ಬೆದರಿಕೆ ಹಾಕುವುದು.',
    fakeEn: 'Forcing you to stay on WhatsApp/Skype video claiming "Digital Arrest".',
    realKn: 'ಭಾರತೀಯ ಕಾನೂನಿನಲ್ಲಿ "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ಇಲ್ಲವೇ ಇಲ್ಲ; ಪೊಲೀಸರು ವಿಡಿಯೋ ಕರೆಯಲ್ಲಿ ಬಂಧಿಸುವುದಿಲ್ಲ.',
    realEn: 'Indian law has NO concept of "Digital Arrest"; police never arrest over video calls.'
  },
  {
    topicKn: 'ಹಣ ವರ್ಗಾವಣೆ ಬೇಡಿಕೆ',
    topicEn: 'Money Transfer Demand',
    fakeKn: '"RBI / ಸುಪ್ರೀಂ ಕೋರ್ಟ್ ವೆರಿಫಿಕೇಶನ್ ಖಾತೆ"ಗೆ ಹಣ ಕಳುಹಿಸಿದರೆ ತಪಾಸಣೆ ನಂತರ ವಾಪಸ್ ಕೊಡುತ್ತೇವೆ ಎನ್ನುವುದು.',
    fakeEn: 'Asking to transfer funds to an "RBI / Court verification account" for clearance.',
    realKn: 'ಯಾವುದೇ ಪೊಲೀಸ್, CBI, ED, RBI ಅಥವಾ ನ್ಯಾಯಾಲಯ ತನಿಖೆಗಾಗಿ ಹಣ ವರ್ಗಾಯಿಸಲು ಎಂದಿಗೂ ಕೇಳುವುದಿಲ್ಲ.',
    realEn: 'No police, CBI, ED, RBI, or Court ever asks citizens to transfer money for verification.'
  },
  {
    topicKn: 'ಕೇಸ್ ಸಂಖ್ಯೆ (16-ಅಕ್ಷರ CNR)',
    topicEn: 'Case Number (16-Char CNR)',
    fakeKn: '"CBI-WARRANT-998" ಅಥವಾ "ARREST-2026" ನಂತಹ ಕಾಲ್ಪನಿಕ ಸಂಖ್ಯೆಗಳು — eCourts ನಲ್ಲಿ ಸಿಗುವುದಿಲ್ಲ.',
    fakeEn: 'Invented codes like "CBI-WARRANT-998" that do not exist on eCourts.',
    realKn: 'ನಿಜವಾದ ಕೋರ್ಟ್ ಪ್ರಕರಣಕ್ಕೆ 16-ಅಕ್ಷರದ CNR (ಉದಾ: KABG010012342026) ಇರುತ್ತದೆ; services.ecourts.gov.in ನಲ್ಲಿ ಪರಿಶೀಲಿಸಬಹುದು.',
    realEn: 'Real court cases carry a 16-character CNR (e.g., KABG010012342026) verifiable on services.ecourts.gov.in.'
  },
  {
    topicKn: 'ನೋಟಿಸ್ / ಸಮನ್ಸ್ ಜಾರಿ ವಿಧಾನ',
    topicEn: 'Mode of Service (BNSS)',
    fakeKn: 'ವೈಯಕ್ತಿಕ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯಿಂದ ಕಳಿಸಿದ ಮಸುಕಾದ PDF, ಲೋಗೋ ತುಂಬಿದ "Supreme Court Arrest Order".',
    fakeEn: 'Blurry PDF "Arrest Orders" sent from random mobile numbers with fake logos.',
    realKn: 'BNSS ಅಡಿ ಸಮನ್ಸ್/ನೋಟಿಸ್ ಅಧಿಕೃತ ಪೊಲೀಸ್ ಠಾಣೆ, ಕೋರ್ಟ್ ಸಿಬ್ಬಂದಿ, RPAD ಅಥವಾ ಅಧಿಕೃತ ಕೋರ್ಟ್ ಇ-ಮೇಲ್/ಪೋರ್ಟಲ್ ಮೂಲಕ ಬರುತ್ತದೆ.',
    realEn: 'Under BNSS, summons/notices come via local police station, court bailiff, RPAD, or verified court electronic service.'
  },
  {
    topicKn: 'ಗೌಪ್ಯತೆ / ಕುಟುಂಬಕ್ಕೆ ಹೇಳಬೇಡಿ ಬೆದರಿಕೆ',
    topicEn: 'Secrecy / Isolation Pressure',
    fakeKn: '"ಇದು ರಾಷ್ಟ್ರೀಯ ಭದ್ರತಾ ಕೇಸ್ — ಕುಟುಂಬದವರಿಗೆ ಅಥವಾ ವಕೀಲರಿಗೆ ಹೇಳಿದರೆ ತಕ್ಷಣ ಜೈಲು" ಎಂದು ಹೆದರಿಸುವುದು.',
    fakeEn: '"National security case — do not tell family or lawyers or you will be jailed immediately."',
    realKn: 'BNSS ಕಲಂ 38 ಮತ್ತು 47 ರ ಪ್ರಕಾರ ಕುಟುಂಬದವರಿಗೆ ತಿಳಿಸುವುದು ಮತ್ತು ವಕೀಲರನ್ನು ಸಂಪರ್ಕಿಸುವುದು ನಿಮ್ಮ ಸಂವಿಧಾನಬದ್ಧ ಹಕ್ಕು.',
    realEn: 'Under BNSS Secs. 38 & 47, informing family and consulting an advocate is your constitutional right.'
  }
];

function escapeIcsText(raw: string): string {
  return raw
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

function toCompactDate(isoDate: string): string {
  return isoDate.replace(/-/g, '').slice(0, 8);
}

function nextDayCompact(isoDate: string): string {
  const parts = isoDate.split('-').map((n) => parseInt(n, 10));
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) {
    return toCompactDate(isoDate);
  }
  const dt = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2] + 1));
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const d = String(dt.getUTCDate()).padStart(2, '0');
  return `${y}${m}${d}`;
}

function formatUtcStamp(now: Date): string {
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, '0');
  const d = String(now.getUTCDate()).padStart(2, '0');
  const hh = String(now.getUTCHours()).padStart(2, '0');
  const mm = String(now.getUTCMinutes()).padStart(2, '0');
  const ss = String(now.getUTCSeconds()).padStart(2, '0');
  return `${y}${m}${d}T${hh}${mm}${ss}Z`;
}

export function buildIcsContent(
  events: CalendarDeadlineEvent[],
  lang: Lang,
  now: Date = new Date()
): string {
  const dtStamp = formatUtcStamp(now);
  const disclaimer =
    lang === 'kn'
      ? 'ಸೂಚನೆ: ಇದು ಕಾನೂನು ಅರಿವು ಗಡುವು ರಿಮೈಂಡರ್ ಮಾತ್ರ — ನ್ಯಾಯಾಲಯ ರಜೆ & ಸ್ಥಳೀಯ ನಿಯಮಗಳನ್ನು ವಕೀಲರೊಂದಿಗೆ ದೃಢಪಡಿಸಿ (BCI Rule 36). https://nyayadevate.in/'
      : 'Notice: Indicative statutory deadline reminder only — verify court holidays & exact filing date with an advocate (BCI Rule 36). https://nyayadevate.in/';

  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Nyaya Devate//Karnataka Legal Deadline Reminder//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH'
  ];

  for (const ev of events) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(ev.dateIso)) continue;
    const summary = escapeIcsText(lang === 'kn' ? ev.titleKn : ev.titleEn);
    const body = escapeIcsText(`${lang === 'kn' ? ev.descriptionKn : ev.descriptionEn}\n\n${disclaimer}`);
    const dtStart = toCompactDate(ev.dateIso);
    const dtEnd = nextDayCompact(ev.dateIso);

    lines.push(
      'BEGIN:VEVENT',
      `UID:${ev.uid.replace(/[^A-Za-z0-9._-]/g, '-')}@nyayadevate.in`,
      `DTSTAMP:${dtStamp}`,
      `DTSTART;VALUE=DATE:${dtStart}`,
      `DTEND;VALUE=DATE:${dtEnd}`,
      `SUMMARY:${summary}`,
      `DESCRIPTION:${body}`,
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      'TRIGGER:-P7D',
      `DESCRIPTION:${summary} (7 Days Left)`,
      'END:VALARM',
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      'TRIGGER:-P2D',
      `DESCRIPTION:${summary} (2 Days Left)`,
      'END:VALARM',
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      'TRIGGER:PT0S',
      `DESCRIPTION:${summary} (Due Today)`,
      'END:VALARM',
      'END:VEVENT'
    );
  }

  lines.push('END:VCALENDAR');
  return `${lines.join('\r\n')}\r\n`;
}

export function downloadIcsFile(
  filenameStem: string,
  events: CalendarDeadlineEvent[],
  lang: Lang
): boolean {
  if (!events.length || typeof document === 'undefined' || typeof URL === 'undefined') {
    return false;
  }
  try {
    const content = buildIcsContent(events, lang);
    const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filenameStem.replace(/[^A-Za-z0-9_-]/g, '-')}.ics`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    return true;
  } catch {
    return false;
  }
}

export function buildLimitationCalendarEvents(calc: {
  rule: { id: string; categoryKn: string; categoryEn: string; actAndSection: string };
  deadlineDate: string;
  chequeChain?: { noticeDeadline: string; exampleComplaintDeadline: string };
}): CalendarDeadlineEvent[] {
  const events: CalendarDeadlineEvent[] = [
    {
      uid: `limitation-${calc.rule.id}-${calc.deadlineDate}`,
      dateIso: calc.deadlineDate,
      titleKn: `ನ್ಯಾಯ ದೇವತೆ ಗಡುವು: ${calc.rule.categoryKn}`,
      titleEn: `Nyaya Devate Deadline: ${calc.rule.categoryEn}`,
      descriptionKn: `ಕಾನೂನು ಆಧಾರ: ${calc.rule.actAndSection}. ಕೊನೆಯ ದಿನಾಂಕದ ಮುನ್ನವೇ ಅರ್ಜಿ/ನೋಟಿಸ್ ಸಲ್ಲಿಸಿ.`,
      descriptionEn: `Statutory basis: ${calc.rule.actAndSection}. Complete filing/notice before expiry.`
    }
  ];

  if (calc.chequeChain) {
    events.push({
      uid: `limitation-ni138-complaint-${calc.chequeChain.exampleComplaintDeadline}`,
      dateIso: calc.chequeChain.exampleComplaintDeadline,
      titleKn: 'ಚೆಕ್ ಬೌನ್ಸ್ (NI 138) ಅಂದಾಜು ಕೋರ್ಟ್ ದೂರು ಕೊನೆ ದಿನ',
      titleEn: 'Cheque Bounce (NI 138) Indicative Court Complaint Deadline',
      descriptionKn:
        '15 ದಿನಗಳ ಪಾವತಿ ಅವಧಿ ಮುಗಿದ ನಂತರ 1 ತಿಂಗಳೊಳಗೆ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ನ್ಯಾಯಾಲಯದಲ್ಲಿ ದೂರು ದಾಖಲಿಸಬೇಕು (NI Act Sec. 142).',
      descriptionEn:
        'Magistrate court complaint must be filed within 1 month after expiry of the 15-day cure period (NI Act Sec. 142).'
    });
  }

  return events;
}

export function buildNi138CalendarEvents(result: {
  chequeExpiryDate: string;
  noticeDeadlineDate: string;
  complaintDeadlineDate: string | null;
}): CalendarDeadlineEvent[] {
  const events: CalendarDeadlineEvent[] = [
    {
      uid: `ni138-cheque-expiry-${result.chequeExpiryDate}`,
      dateIso: result.chequeExpiryDate,
      titleKn: 'ಚೆಕ್ ಮಾನ್ಯತೆ ಕೊನೆ ದಿನ (3 ತಿಂಗಳು — RBI ನಿಯಮ)',
      titleEn: 'Cheque Validity Expiry (3 Months — RBI Rule)',
      descriptionKn: 'ಚೆಕ್ ದಿನಾಂಕದಿಂದ 3 ತಿಂಗಳೊಳಗೆ ಬ್ಯಾಂಕ್‌ಗೆ ಹಾಜರುಪಡಿಸಬೇಕು.',
      descriptionEn: 'Cheque must be presented to the bank within 3 months from cheque date.'
    },
    {
      uid: `ni138-notice-deadline-${result.noticeDeadlineDate}`,
      dateIso: result.noticeDeadlineDate,
      titleKn: 'NI Sec. 138 ಲೀಗಲ್ ನೋಟಿಸ್ ಕೊನೆ ದಿನ (30 ದಿನ ಕಡ್ಡಾಯ)',
      titleEn: 'NI Sec. 138 Demand Notice Deadline (Strict 30 Days)',
      descriptionKn:
        'ಬ್ಯಾಂಕ್ Return Memo ಬಂದ 30 ದಿನಗಳೊಳಗೆ RPAD ಲೀಗಲ್ ನೋಟಿಸ್ ಕಳುಹಿಸುವುದು ಕಡ್ಡಾಯ (ವಿಳಂಬ ಮನ್ನಾ ಇಲ್ಲ).',
      descriptionEn:
        'RPAD statutory demand notice MUST be sent within 30 days of Return Memo (strict, no condonation).'
    }
  ];

  if (result.complaintDeadlineDate) {
    events.push({
      uid: `ni138-court-complaint-${result.complaintDeadlineDate}`,
      dateIso: result.complaintDeadlineDate,
      titleKn: 'NI Sec. 138 ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ಕೋರ್ಟ್ ದೂರು ಕೊನೆ ದಿನ (1 ತಿಂಗಳು)',
      titleEn: 'NI Sec. 138 Magistrate Court Complaint Deadline (1 Month)',
      descriptionKn:
        '15 ದಿನಗಳ ಗಡುವು ಮುಗಿದ 1 ತಿಂಗಳೊಳಗೆ ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ನ್ಯಾಯಾಲಯದಲ್ಲಿ ದೂರು ಸಲ್ಲಿಸಿ (ದಿನ 25 ರೊಳಗೆ ವಕೀಲರೊಂದಿಗೆ ಫೈಲ್ ಮಾಡುವುದು ಸುರಕ್ಷಿತ).',
      descriptionEn:
        'File complaint before Magistrate Court within 1 month after the 15-day grace window (consult advocate before Day 25).'
    });
  }

  return events;
}

export function validateCnrNumber(rawInput: string): CnrValidationResult {
  const normalized = rawInput.replace(/[\s-]+/g, '').toUpperCase();
  if (!normalized) {
    return {
      valid: false,
      normalized: '',
      messageKn: 'ನೋಟಿಸ್‌ನಲ್ಲಿರುವ 16-ಅಕ್ಷರಗಳ CNR ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ (ಉದಾ: KABG010012342026).',
      messageEn: 'Enter the 16-character CNR number printed on the notice (e.g., KABG010012342026).'
    };
  }

  // Indian eCourts CNR format: 2-letter State + 2-letter District + 2-digit Est + 6-digit Serial + 4-digit Year = 16 chars
  const match = /^([A-Z]{2})([A-Z0-9]{2})(\d{2})(\d{6})((?:19|20)\d{2})$/.exec(normalized);
  if (!match) {
    return {
      valid: false,
      normalized,
      messageKn:
        'ಎಚ್ಚರಿಕೆ: ಇದು ಅಧಿಕೃತ 16-ಅಕ್ಷರದ ಭಾರತೀಯ eCourts CNR ವಿನ್ಯಾಸದಲ್ಲಿ ಇಲ್ಲ! ನಕಲಿ PDF/WhatsApp ವಾರೆಂಟ್ ಆಗಿರಬಹುದು — ಯಾವುದೇ ಹಣ ಕಳುಹಿಸಬೇಡಿ.',
      messageEn:
        'WARNING: This does NOT match India’s official 16-character eCourts CNR format! It may be a fake WhatsApp warrant — do NOT transfer money.'
    };
  }

  const stateCode = match[1];
  const filingYear = parseInt(match[5], 10);
  const currentYear = new Date().getFullYear();
  if (filingYear > currentYear + 1 || filingYear < 1950) {
    return {
      valid: false,
      normalized,
      stateCode,
      filingYear,
      messageKn: `ಅನುಮಾನಾಸ್ಪದ ವರ್ಷ (${filingYear}) ಕಂಡುಬಂದಿದೆ. ಅಧಿಕೃತ eCourts ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಮಾತ್ರ ದೃಢಪಡಿಸಿ.`,
      messageEn: `Suspicious filing year (${filingYear}). Verify directly on the official eCourts portal only.`
    };
  }

  const isKarnataka = stateCode === 'KA';
  return {
    valid: true,
    normalized,
    stateCode,
    filingYear,
    isKarnataka,
    messageKn: isKarnataka
      ? `ವಿನ್ಯಾಸ ಸರಿ ಇದೆ (ಕರ್ನಾಟಕ ಕೋಡ್: KA • ವರ್ಷ: ${filingYear}). ಈಗಲೇ ಕೆಳಗಿನ ಅಧಿಕೃತ eCourts ಲಿಂಕ್‌ನಲ್ಲಿ ಈ CNR ಇದೆಯೇ ಎಂದು ದೃಢಪಡಿಸಿ (ವಿನ್ಯಾಸ ಸರಿ ಇದ್ದರೂ ಕೇಸ್ ನಿಜವೇ ಎಂದು ಪೋರ್ಟಲ್‌ನಲ್ಲೇ ಚೆಕ್ ಮಾಡಬೇಕು).`
      : `ವಿನ್ಯಾಸ ಸರಿ ಇದೆ (ರಾಜ್ಯ ಕೋಡ್: ${stateCode} • ವರ್ಷ: ${filingYear}). ಈಗಲೇ ಅಧಿಕೃತ eCourts ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಈ CNR ನಿಜವಾಗಿಯೂ ದಾಖಲಾಗಿದೆಯೇ ಎಂದು ದೃಢಪಡಿಸಿ.`,
    messageEn: isKarnataka
      ? `Valid eCourts CNR format (Karnataka: KA • Year: ${filingYear}). Confirm this exact case exists on the official eCourts portal below before trusting any notice.`
      : `Valid eCourts CNR format (State: ${stateCode} • Year: ${filingYear}). Always verify actual existence on the official eCourts portal below.`
  };
}

export function buildFamilyScamAlertText(lang: Lang): string {
  if (lang === 'kn') {
    return [
      '⚠️ ಕುಟುಂಬಕ್ಕೆ ತುರ್ತು ಕಾನೂನು ಎಚ್ಚರಿಕೆ — "Digital Arrest" ವಂಚನೆ!',
      '1) ಭಾರತೀಯ ಕಾನೂನಿನಲ್ಲಿ "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ಎಂಬ ವ್ಯವಸ್ಥೆಯೇ ಇಲ್ಲ.',
      '2) CBI, ED, TRAI, ಪೊಲೀಸ್, RBI ಅಥವಾ ಕೋರ್ಟ್ ಎಂದಿಗೂ WhatsApp ವಿಡಿಯೋ ಕರೆಯಲ್ಲಿ ಬಂಧಿಸುವುದಿಲ್ಲ ಅಥವಾ "ವೆರಿಫಿಕೇಶನ್"ಗಾಗಿ ಹಣ ಕೇಳುವುದಿಲ್ಲ.',
      '3) ಇಂತಹ ಕರೆ ಬಂದರೆ ತಕ್ಷಣ ಕಟ್ ಮಾಡಿ, ಕುಟುಂಬದವರಿಗೆ ತಿಳಿಸಿ ಮತ್ತು 1930 (cybercrime.gov.in) ಗೆ ದೂರು ನೀಡಿ.',
      'ಉಚಿತ ಕನ್ನಡ ನಕಲಿ ನೋಟಿಸ್ ಪರಿಶೀಲಕ: https://nyayadevate.in/'
    ].join('\n');
  }
  return [
    '⚠️ Urgent Family Scam Alert — "Digital Arrest" Fraud!',
    '1) Indian law has NO concept of "Digital Arrest".',
    '2) Police, CBI, ED, TRAI, RBI, or Courts NEVER arrest on WhatsApp/Skype video or ask for money transfers to verify innocence.',
    '3) Hang up immediately, inform your family, and report on 1930 or cybercrime.gov.in.',
    'Free Bilingual Fake Notice Verifier: https://nyayadevate.in/'
  ].join('\n');
}

export function build1930CallScript(lang: Lang): string {
  if (lang === 'kn') {
    return '1930 ಕರೆ ಮಾಡುವಾಗ ಸಿದ್ಧವಾಗಿಟ್ಟುಕೊಳ್ಳಿ: (1) ನಿಮ್ಮ ಹೆಸರು, ಮೊಬೈಲ್, ಜಿಲ್ಲೆ (2) ವಂಚನೆ ನಡೆದ ದಿನಾಂಕ & ಸಮಯ (3) ವಂಚನೆ ಮೊತ್ತ & UPI UTR / Transaction ID (4) ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆ & ವಂಚಕರ ಕರೆ/UPI ಸಂಖ್ಯೆ.';
  }
  return 'Keep ready before calling 1930: (1) Your name, phone & district (2) Exact date & time of incident (3) Amount lost & 12-digit UPI UTR / Transaction ID (4) Your bank account & scammer phone/UPI handle.';
}