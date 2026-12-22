import { describe, expect, it } from 'vitest';
import {
  NI138_CHECKLIST,
  NI138_FIVE_QUESTIONS,
  NI138_META,
  calculateNi138Timeline
} from '../src/data/ni138Rules';
import {
  KA_DOC_DECODERS,
  KA_OFFICIAL_PORTALS,
  KA_PROPERTY_FIVE_QUESTIONS,
  KA_PROPERTY_META,
  KA_PROPERTY_RED_FLAGS,
  getRequiredPropertyDocs
} from '../src/data/kaPropertyRules';

describe('Phase 2.1 — Sec. 138 NI Act Cheque Bounce Tracker', () => {
  it('computes 3-month cheque expiry and 30-day statutory demand notice deadline accurately', () => {
    const res = calculateNi138Timeline({
      chequeDate: '2026-08-01',
      returnMemoDate: '2026-10-10',
      todayIso: '2026-10-20'
    });

    expect(res.chequeExpiryDate).toBe('2026-11-01');
    expect(res.presentedWithinValidity).toBe(true);
    expect(res.noticeDeadlineDate).toBe('2026-11-09');
    expect(res.noticeDaysRemaining).toBe(20);
    expect(res.noticeStatus).toBe('PENDING');
  });

  it('computes 15-day payment window, 16th-day cause of action, and 1-month Sec. 142 complaint deadline', () => {
    const res = calculateNi138Timeline({
      chequeDate: '2026-09-01',
      returnMemoDate: '2026-10-01',
      noticeSentDate: '2026-10-15',
      noticeReceivedDate: '2026-10-20',
      todayIso: '2026-11-10'
    });

    expect(res.noticeStatus).toBe('OK');
    expect(res.paymentWindowEndDate).toBe('2026-11-04');
    expect(res.causeOfActionDate).toBe('2026-11-05');
    expect(res.complaintDeadlineDate).toBe('2026-12-05');
    expect(res.complaintDaysRemaining).toBe(25);
    expect(res.complaintStatus).toBe('OK');
  });

  it('flags stale cheques presented beyond 3 months and late demand notices beyond 30 days', () => {
    const res = calculateNi138Timeline({
      chequeDate: '2026-01-01',
      returnMemoDate: '2026-05-01',
      noticeSentDate: '2026-06-10',
      todayIso: '2026-06-15'
    });

    expect(res.presentedWithinValidity).toBe(false);
    expect(res.noticeStatus).toBe('EXPIRED');
  });

  it('carries official India Code provenance, all 5 Non-Negotiable Questions, and checklist items', () => {
    expect(NI138_META.officialUrl).toContain('indiacode.gov.in');
    expect(NI138_META.lastVerifiedDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(NI138_FIVE_QUESTIONS).toHaveLength(5);
    expect(NI138_CHECKLIST.length).toBeGreaterThanOrEqual(5);
  });
});

describe('Phase 2.2 — Karnataka RTC / EC / e-Khata / e-Swathu Decoder', () => {
  it('routes Bengaluru BBMP/GBA property purchases to Final e-Khata and Kaveri 2.0 EC with A/B Khata warning', () => {
    const plan = getRequiredPropertyDocs('BENGALURU_BBMP', 'BUYING');
    expect(plan.recommendedPortalIds).toEqual(['eaasthi-bbmp', 'kaveri']);
    expect(plan.mandatoryDocs.some((d) => d.en.includes('Final e-Khata'))).toBe(true);
    expect(plan.criticalWarningEn).toContain('Khata is only a municipal tax record');
  });

  it('routes Agricultural Land to Bhoomi RTC/PTCL checks and Gram Panchayat to e-Swathu Form 9 & 11B', () => {
    const agri = getRequiredPropertyDocs('AGRICULTURAL_LAND', 'BUYING');
    expect(agri.recommendedPortalIds).toEqual(['bhoomi', 'kaveri']);
    expect(agri.criticalWarningEn).toContain('PTCL Act');

    const gp = getRequiredPropertyDocs('GRAM_PANCHAYAT', 'INHERITANCE');
    expect(gp.recommendedPortalIds).toEqual(['eswathu', 'kaveri']);
    expect(gp.mandatoryDocs.some((d) => d.en.includes('Form 9'))).toBe(true);
    expect(gp.mandatoryDocs.some((d) => d.en.includes('Form 11B'))).toBe(true);
    expect(gp.purposeExtras.some((d) => d.en.includes('Pauthi Khata'))).toBe(true);
  });

  it('provides all 4 core decoders with official Karnataka government URLs', () => {
    expect(KA_DOC_DECODERS.map((d) => d.id)).toEqual(['rtc', 'ec', 'ekhata', 'eswathu']);
    for (const portal of KA_OFFICIAL_PORTALS) {
      expect(portal.url).toMatch(/^https:\/\/.+\.karnataka\.gov\.in$/);
    }
    const ecDecoder = KA_DOC_DECODERS.find((d) => d.id === 'ec');
    expect(ecDecoder?.goldenRuleEn).toContain('ONLY registered Sub-Registrar documents');
  });

  it('carries official provenance, all 5 Non-Negotiable Questions, and 8 red-flag checks', () => {
    expect(KA_PROPERTY_META.officialUrl).toContain('karnataka.gov.in');
    expect(KA_PROPERTY_META.lastVerifiedDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(KA_PROPERTY_FIVE_QUESTIONS).toHaveLength(5);
    expect(KA_PROPERTY_RED_FLAGS).toHaveLength(8);
  });
});

import {
  BLR_RENTAL_FIVE_QUESTIONS,
  BLR_RENTAL_META,
  BLR_RENTAL_RED_FLAGS,
  analyzeBengaluruRental
} from '../src/data/blrRentalRules';

describe('Step 2.3 — Bengaluru Rental Agreement Red-Flag Guide', () => {
  it('flags 12+ month leases as mandatory registration and computes indicative stamp duty', () => {
    const res = analyzeBengaluruRental({
      monthlyRentInr: 25000,
      securityDepositInr: 150000,
      durationMonths: 12,
      noticePeriodMonths: 1,
      hasOneMonthPaintingDeduction: false
    });
    expect(res.registrationMandatory).toBe(true);
    expect(res.depositMonthsRatio).toBe(6);
    expect(res.depositRisk).toBe('NORMAL');
    expect(res.indicativeStampDutyInr).toBeGreaterThanOrEqual(500);
    expect(res.hraPanRequired).toBe(true);
  });

  it('flags excessive security deposits (>10x rent) and blanket painting deduction clauses', () => {
    const res = analyzeBengaluruRental({
      monthlyRentInr: 20000,
      securityDepositInr: 240000,
      durationMonths: 11,
      noticePeriodMonths: 3,
      hasOneMonthPaintingDeduction: true
    });
    expect(res.registrationMandatory).toBe(false);
    expect(res.depositRisk).toBe('EXCESSIVE');
    expect(res.alertsEn.some((a) => a.includes('Painting Deduction Alert'))).toBe(true);
    expect(res.alertsEn.some((a) => a.includes('Notice period'))).toBe(true);
  });

  it('carries official Kaveri 2.0 provenance, 5 Core Questions, and 8 red-flag checks', () => {
    expect(BLR_RENTAL_META.officialUrl).toContain('kaveri.karnataka.gov.in');
    expect(BLR_RENTAL_META.lastVerifiedDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(BLR_RENTAL_FIVE_QUESTIONS).toHaveLength(5);
    expect(BLR_RENTAL_RED_FLAGS).toHaveLength(8);
  });
});

import {
  WA_EXHIBIT_CHECKLIST,
  WA_EXHIBIT_FIVE_QUESTIONS,
  WA_EXHIBIT_META,
  parseWhatsAppExport
} from '../src/data/waExhibitRules';

describe('Step 2.4 — WhatsApp Exhibit Formatter (BSA Sec. 63)', () => {
  it('parses Android and iOS WhatsApp chat lines including multi-line messages and system notices', () => {
    const sample = [
      '12/08/2026, 10:10 am - Messages and calls are end-to-end encrypted.',
      '12/08/2026, 10:15 am - Ramesh: Line 1 of message',
      'Line 2 continuation',
      '[12/08/2026, 10:20:05 AM] You: Received and noted.'
    ].join('\n');

    const parsed = parseWhatsAppExport(sample);
    expect(parsed).toHaveLength(3);
    expect(parsed[0].isSystem).toBe(true);
    expect(parsed[1].sender).toBe('Ramesh');
    expect(parsed[1].text).toContain('Line 2 continuation');
    expect(parsed[2].sender).toBe('You');
    expect(parsed[2].text).toBe('Received and noted.');
  });

  it('carries official India Code BSA 2023 provenance, 5 Core Questions, and checklist', () => {
    expect(WA_EXHIBIT_META.officialUrl).toContain('indiacode.gov.in');
    expect(WA_EXHIBIT_META.lastVerifiedDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(WA_EXHIBIT_FIVE_QUESTIONS).toHaveLength(5);
    expect(WA_EXHIBIT_CHECKLIST.length).toBeGreaterThanOrEqual(5);
  });
});

import { WEEKLY_LEGAL_GUIDES } from '../src/data/weeklyLegalGuides';

describe('Weekly Citizen Legal Guides (Kannada & English)', () => {
  it('contains 10 verified guides with 5-question coverage, unique IDs, and direct tool/wizard/kit actions', () => {
    expect(WEEKLY_LEGAL_GUIDES.length).toBeGreaterThanOrEqual(10);
    const ids = new Set(WEEKLY_LEGAL_GUIDES.map((g) => g.id));
    expect(ids.size).toBe(WEEKLY_LEGAL_GUIDES.length);

    for (const guide of WEEKLY_LEGAL_GUIDES) {
      expect(guide.titleKn.length).toBeGreaterThan(5);
      expect(guide.titleEn.length).toBeGreaterThan(5);
      expect(guide.applicabilityKn.length).toBeGreaterThan(10);
      expect(guide.applicabilityEn.length).toBeGreaterThan(10);
      expect(guide.alternativesKn.length).toBeGreaterThan(10);
      expect(guide.alternativesEn.length).toBeGreaterThan(10);
      expect(guide.stepsKn.length).toBeGreaterThanOrEqual(4);
      expect(guide.stepsEn.length).toBeGreaterThanOrEqual(4);
      expect(guide.officialUrl).toMatch(/^https:\/\//);
      expect(guide.lastVerifiedDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(['wizard', 'tool', 'kit']).toContain(guide.action.kind);
    }

    const kitIds = WEEKLY_LEGAL_GUIDES.filter((g) => g.action.kind === 'kit').map(
      (g) => g.action.id
    );
    expect(kitIds).toEqual(
      expect.arrayContaining(['ni138', 'ka-property', 'blr-rental', 'wa-exhibit'])
    );
  });
});

import { STATUTORY_ENTRIES, getStatutoryEntry } from '../src/data/statutoryReader';

describe('Universal In-App Statutory & Schedule Reader (Phase 1 + Phase 2 + Guides)', () => {
  it('provides verified bilingual statutory entries for all 12 tools, wizards, and kits without bare India Code homepage links', () => {
    const expectedIds = [
      'bns-converter',
      'limitation',
      'cyber-fraud',
      'digital-evidence',
      'legal-aid',
      'police-bnss',
      'rti',
      'consumer',
      'ni138',
      'ka-property',
      'blr-rental',
      'wa-exhibit'
    ];

    expect(Object.keys(STATUTORY_ENTRIES).length).toBeGreaterThanOrEqual(12);
    for (const id of expectedIds) {
      const entry = getStatutoryEntry(id);
      expect(entry).not.toBeNull();
      expect(entry!.sections.length).toBeGreaterThanOrEqual(2);
      expect(entry!.officialDeepUrl).not.toContain('indiacode.nic.in');
      expect(entry!.officialDeepUrl).not.toBe('https://indiacode.gov.in/');
      expect(entry!.lastVerifiedDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it('includes BSA 2023 Schedule Part A and Part B structure for both digital-evidence and wa-exhibit', () => {
    const de = getStatutoryEntry('digital-evidence');
    const wa = getStatutoryEntry('wa-exhibit');
    expect(de?.schedule?.pointsEn.join(' ')).toContain('PART A');
    expect(de?.schedule?.pointsEn.join(' ')).toContain('PART B');
    expect(wa?.schedule?.pointsEn.join(' ')).toContain('Part A');
    expect(wa?.schedule?.pointsEn.join(' ')).toContain('Part B');
  });
});

import {
  recordVaultVersionTransition,
  buildRestoredVaultPayload,
  getCaseVersionHistory,
  getVaultSchemaVersion
} from '../src/vault/caseVersioning';

describe('.nyayavault Versioned Case Memory (v1 -> v2)', () => {
  it('upgrades legacy v1 payload cleanly to v2, preserving baseline v1 before recording v2 and v3', () => {
    const legacyV1 = {
      cases: [
        {
          id: 'case-1',
          title: 'Sec. 138 Cheque Bounce',
          timeline: [],
          evidence: [],
          updatedAt: '2026-12-10T10:00:00.000Z'
        }
      ]
    };
    expect(getVaultSchemaVersion(legacyV1)).toBe(1);
    expect(getCaseVersionHistory(legacyV1, 'case-1')).toHaveLength(1);

    const withTimeline = {
      cases: [
        {
          id: 'case-1',
          title: 'Sec. 138 Cheque Bounce',
          timeline: [{ id: 't1', date: '2026-12-11', description: 'Return memo received' }],
          evidence: [],
          updatedAt: '2026-12-11T10:00:00.000Z'
        }
      ]
    };
    const v2 = recordVaultVersionTransition(legacyV1, withTimeline, undefined, '2026-12-11T10:00:00.000Z');
    expect(getVaultSchemaVersion(v2)).toBe(2);

    const histAfterV2 = getCaseVersionHistory(v2, 'case-1');
    expect(histAfterV2).toHaveLength(2);
    expect(histAfterV2[0].version).toBe(2);
    expect(histAfterV2[0].timelineCount).toBe(1);
    expect(histAfterV2[1].version).toBe(1);
    expect(histAfterV2[1].timelineCount).toBe(0);

    const withEvidence = {
      ...v2,
      cases: [
        {
          ...v2.cases[0],
          evidence: [{ id: 'e1', label: 'Bank Return Memo' }],
          updatedAt: '2026-12-12T10:00:00.000Z'
        }
      ]
    };
    const v3 = recordVaultVersionTransition(v2, withEvidence, undefined, '2026-12-12T10:00:00.000Z');
    const histAfterV3 = getCaseVersionHistory(v3, 'case-1');
    expect(histAfterV3).toHaveLength(3);
    expect(histAfterV3[0].version).toBe(3);
    expect(histAfterV3[0].evidenceCount).toBe(1);
  });

  it('restores an earlier version non-destructively as v(N+1) and prunes history when a case is deleted', () => {
    const start = recordVaultVersionTransition(
      null,
      {
        cases: [
          { id: 'c-99', title: 'Rental Deposit', timeline: [], evidence: [], updatedAt: '2026-12-01T00:00:00.000Z' }
        ]
      },
      undefined,
      '2026-12-01T00:00:00.000Z'
    );

    const edited = recordVaultVersionTransition(
      start,
      {
        ...start,
        cases: [
          {
            id: 'c-99',
            title: 'Rental Deposit — Updated',
            timeline: [{ id: 'ev1', date: '2026-12-02', description: 'Notice sent' }],
            evidence: [],
            updatedAt: '2026-12-02T00:00:00.000Z'
          }
        ]
      },
      undefined,
      '2026-12-02T00:00:00.000Z'
    );

    const restorePrep = buildRestoredVaultPayload(edited, 'c-99', 1, '2026-12-03T00:00:00.000Z');
    expect(restorePrep).not.toBeNull();
    expect(restorePrep!.newVersion).toBe(3);

    const restored = recordVaultVersionTransition(
      edited,
      restorePrep!.nextPayload,
      restorePrep!.reason,
      '2026-12-03T00:00:00.000Z'
    );
    const history = getCaseVersionHistory(restored, 'c-99');
    expect(history).toHaveLength(3);
    expect(history[0].version).toBe(3);
    expect(history[0].reasonEn).toContain('Restored from v1');
    expect(history[0].timelineCount).toBe(0);

    // Deleting case must purge its history (DPDP minimization)
    const afterDelete = recordVaultVersionTransition(restored, { ...restored, cases: [] });
    expect(getCaseVersionHistory(afterDelete, 'c-99')).toHaveLength(0);
  });
});