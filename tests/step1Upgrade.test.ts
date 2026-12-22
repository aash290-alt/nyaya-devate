import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  FAKE_VS_REAL_NOTICE_ROWS,
  build1930CallScript,
  buildFamilyScamAlertText,
  buildIcsContent,
  buildLimitationCalendarEvents,
  buildNi138CalendarEvents,
  validateCnrNumber
} from '../src/utils/icsCalendar';

describe('Sankranti Upgrade Step 1 — Anti-Scam Notice Shield & Offline .ics Calendar Reminders', () => {
  it('validates authentic 16-character Indian/Karnataka eCourts CNR format and flags fake codes', () => {
    const validKa = validateCnrNumber('kabg-01-001234-2026');
    expect(validKa.valid).toBe(true);
    expect(validKa.normalized).toBe('KABG010012342026');
    expect(validKa.isKarnataka).toBe(true);
    expect(validKa.filingYear).toBe(2026);

    const fakeWarrant = validateCnrNumber('CBI-ARREST-2026');
    expect(fakeWarrant.valid).toBe(false);
    expect(fakeWarrant.messageEn).toContain('WARNING');
  });

  it('generates RFC 5545 compliant .ics calendar content with 7-day, 2-day & due-day VALARMs', () => {
    const ics = buildIcsContent(
      [
        {
          uid: 'test-rti-2026-12-30',
          dateIso: '2026-12-30',
          titleKn: 'RTI ಪ್ರಥಮ ಮೇಲ್ಮನವಿ ಗಡುವು',
          titleEn: 'RTI First Appeal Deadline',
          descriptionKn: 'RTI ಕಾಯ್ದೆ Sec. 19(1)',
          descriptionEn: 'RTI Act Sec. 19(1)'
        }
      ],
      'kn',
      new Date('2026-12-19T06:00:00Z')
    );

    expect(ics).toContain('BEGIN:VCALENDAR');
    expect(ics).toContain('DTSTART;VALUE=DATE:20261230');
    expect(ics).toContain('DTEND;VALUE=DATE:20261231');
    expect(ics).toContain('TRIGGER:-P7D');
    expect(ics).toContain('TRIGGER:-P2D');
    expect(ics).toContain('BCI Rule 36');
    expect(ics).toContain('END:VCALENDAR');
  });

  it('builds 3-stage NI Sec. 138 calendar events when court filing deadline is available', () => {
    const events = buildNi138CalendarEvents({
      chequeExpiryDate: '2027-02-10',
      noticeDeadlineDate: '2027-01-15',
      complaintDeadlineDate: '2027-03-01'
    });
    expect(events.length).toBe(3);
    const ics = buildIcsContent(events, 'en');
    expect((ics.match(/BEGIN:VEVENT/g) || []).length).toBe(3);
  });

  it('builds Limitation calendar events including chained cheque bounce complaint deadline', () => {
    const events = buildLimitationCalendarEvents({
      rule: {
        id: 'cheque-bounce-138',
        categoryKn: 'ಚೆಕ್ ಬೌನ್ಸ್ ನೋಟಿಸ್',
        categoryEn: 'Cheque Bounce Notice',
        actAndSection: 'NI Act Sec. 138'
      },
      deadlineDate: '2027-01-20',
      chequeChain: {
        noticeDeadline: '2027-01-20',
        exampleComplaintDeadline: '2027-03-05'
      }
    });
    expect(events.length).toBe(2);
    expect(events[1].dateIso).toBe('2027-03-05');
  });

  it('provides bilingual WhatsApp family scam alert & 1930 emergency call checklist', () => {
    const knAlert = buildFamilyScamAlertText('kn');
    const enAlert = buildFamilyScamAlertText('en');
    expect(knAlert).toContain('1930');
    expect(knAlert).toContain('ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್');
    expect(enAlert).toContain('cybercrime.gov.in');
    expect(build1930CallScript('kn')).toContain('UTR');
  });

  it('includes at least 5 bilingual Fake vs Real Notice comparison rows', () => {
    expect(FAKE_VS_REAL_NOTICE_ROWS.length).toBeGreaterThanOrEqual(5);
    for (const r of FAKE_VS_REAL_NOTICE_ROWS) {
      expect(r.fakeKn.length).toBeGreaterThan(10);
      expect(r.realKn.length).toBeGreaterThan(10);
    }
  });

  it('keeps new Step 1 utilities and components 100% browser-local with zero external fetch', () => {
    const files = [
      'src/utils/icsCalendar.ts',
      'src/components/AntiScamNoticeShield.tsx',
      'src/components/CalendarReminderBar.tsx'
    ];
    for (const rel of files) {
      const code = fs.readFileSync(path.join(process.cwd(), rel), 'utf8');
      expect(/\bfetch\s*\(|XMLHttpRequest|axios/i.test(code)).toBe(false);
    }
  });

  it('wires AntiScamNoticeShield into CyberFraudTool and CalendarReminderBar into LimitationTool & Ni138TrackerTool', () => {
    const cyber = fs.readFileSync(path.join(process.cwd(), 'src/tools/CyberFraudTool.tsx'), 'utf8');
    const lim = fs.readFileSync(path.join(process.cwd(), 'src/tools/LimitationTool.tsx'), 'utf8');
    const ni = fs.readFileSync(path.join(process.cwd(), 'src/phase2/Ni138TrackerTool.tsx'), 'utf8');
    expect(cyber).toContain('AntiScamNoticeShield');
    expect(lim).toContain('CalendarReminderBar');
    expect(ni).toContain('CalendarReminderBar');
  });
});