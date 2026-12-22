import { describe, it, expect } from 'vitest';
import {
  createVaultBundle,
  sha256Hex,
  unlockWithPassphrase,
  updateVaultData,
  type VaultCase,
  type VaultPayload
} from '../src/vault/crypto';
import {
  recordVaultVersionTransition,
  buildRestoredVaultPayload
} from '../src/vault/caseVersioning';
import {
  PRESET_CASE_TAGS,
  asVaultCaseV3,
  buildCaseComparisonRows,
  buildVisualTimelineNodes,
  collectAllVaultTags,
  collectVaultAlerts,
  computeEvidenceReadiness,
  evaluateDeadline,
  filterVaultCases,
  formatIstTimestamp,
  getCaseDeadlines,
  getCaseEvidenceV3,
  getCaseTags,
  normalizeTag,
  toggleCaseTag,
  type VaultCaseV3
} from '../src/vault/vaultV3';

const legacyCase: VaultCase = {
  id: 'case_legacy_1',
  title: 'Bengaluru Rental Deposit Claim',
  category: 'Rental / ಬಾಡಿಗೆ',
  forum: 'Bengaluru Urban District Commission',
  incidentDate: '2026-06-01',
  summary: 'Landlord withheld security deposit without valid damage bills.',
  timeline: [
    {
      id: 'ev_1',
      eventDate: '2026-06-10',
      description: 'Sent legal notice via Registered Post',
      sourceTag: 'DOCUMENT_FACT',
      version: 1,
      createdAt: '2026-06-10T10:00:00Z'
    }
  ],
  evidence: [
    {
      id: 'doc_1',
      label: '11-Month Rental Agreement',
      hasOriginal: true,
      bsa63Ready: false
    }
  ],
  createdAt: '2026-06-10T10:00:00Z',
  updatedAt: '2026-06-10T10:00:00Z'
};

describe('Phase 4B — .nyayavault v3 (Case Summary PDF, Tags, Deadlines & Visual Timeline)', () => {
  it('handles legacy v1/v2 VaultCase objects safely without crashing when v3 fields are absent', () => {
    expect(getCaseTags(legacyCase)).toEqual([]);
    expect(getCaseDeadlines(legacyCase)).toEqual([]);
    expect(asVaultCaseV3(legacyCase).keyNotes).toBeUndefined();
    expect(computeEvidenceReadiness(legacyCase)).toEqual({
      total: 1,
      originals: 1,
      bsaReady: 0,
      hashed: 0,
      readinessPercent: 50
    });
  });

  it('normalizes, deduplicates case-insensitively, and toggles case tags cleanly', () => {
    expect(normalizeTag('   Cheque   138   ')).toBe('Cheque 138');
    const step1 = toggleCaseTag([], 'Urgent');
    expect(step1).toEqual(['Urgent']);
    const step2 = toggleCaseTag(step1, 'Property / RERA');
    expect(step2).toEqual(['Urgent', 'Property / RERA']);
    const step3 = toggleCaseTag(step2, 'urgent');
    expect(step3).toEqual(['Property / RERA']);
    expect(PRESET_CASE_TAGS.length).toBeGreaterThanOrEqual(10);
  });

  it('filters cases by Kannada/English text across title, notes, tags, timeline & evidence', () => {
    const v3Case: VaultCaseV3 = {
      ...legacyCase,
      id: 'case_2',
      title: 'ಚೆಕ್ ಬೌನ್ಸ್ ಪ್ರಕರಣ',
      tags: ['Cheque 138', 'Urgent'],
      keyNotes: 'Verify Bank Return Memo date'
    };
    const all = [legacyCase, v3Case];

    expect(filterVaultCases(all, 'Return Memo', 'ALL')).toHaveLength(1);
    expect(filterVaultCases(all, 'ಚೆಕ್', 'ALL')).toHaveLength(1);
    expect(filterVaultCases(all, '', 'Cheque 138')).toHaveLength(1);
    expect(filterVaultCases(all, 'Rental Agreement', 'ALL')).toHaveLength(2);
    expect(collectAllVaultTags(all)).toEqual([
      { tag: 'Cheque 138', count: 1 },
      { tag: 'Urgent', count: 1 }
    ]);
  });

  it('evaluates deadline alert tiers accurately in UTC with zero timezone drift', () => {
    const today = '2026-12-18';
    expect(evaluateDeadline({ id: '1', label: 'A', dueDate: '2026-12-15', kind: 'LIMITATION' }, today)).toMatchObject({
      daysRemaining: -3,
      status: 'OVERDUE'
    });
    expect(evaluateDeadline({ id: '2', label: 'B', dueDate: '2026-12-22', kind: 'HEARING' }, today)).toMatchObject({
      daysRemaining: 4,
      status: 'URGENT_7D'
    });
    expect(evaluateDeadline({ id: '3', label: 'C', dueDate: '2027-01-10', kind: 'NOTICE_REPLY' }, today)).toMatchObject({
      daysRemaining: 23,
      status: 'UPCOMING_30D'
    });
    expect(evaluateDeadline({ id: '4', label: 'D', dueDate: '2027-03-01', kind: 'FILING' }, today)).toMatchObject({
      status: 'SCHEDULED'
    });
    expect(
      evaluateDeadline({ id: '5', label: 'E', dueDate: '2026-12-10', kind: 'FILING', completed: true }, today).status
    ).toBe('COMPLETED');
  });

  it('collects and sorts cross-case local alerts by urgency while excluding completed/far deadlines', () => {
    const today = '2026-12-18';
    const c1: VaultCaseV3 = {
      ...legacyCase,
      id: 'c1',
      title: 'Case One',
      deadlines: [
        { id: 'd1', label: 'Upcoming Notice', dueDate: '2026-12-30', kind: 'NOTICE_REPLY' },
        { id: 'd2', label: 'Done Item', dueDate: '2026-12-01', kind: 'FILING', completed: true },
        { id: 'd3', label: 'Far Hearing', dueDate: '2027-06-01', kind: 'HEARING' }
      ]
    };
    const c2: VaultCaseV3 = {
      ...legacyCase,
      id: 'c2',
      title: 'Case Two',
      deadlines: [
        { id: 'd4', label: 'Overdue Sec 138 Filing', dueDate: '2026-12-16', kind: 'LIMITATION' }
      ]
    };

    const alerts = collectVaultAlerts([c1, c2], today);
    expect(alerts).toHaveLength(2);
    expect(alerts[0].caseId).toBe('c2');
    expect(alerts[0].evaluated.status).toBe('OVERDUE');
    expect(alerts[1].caseId).toBe('c1');
    expect(alerts[1].evaluated.status).toBe('UPCOMING_30D');
  });

  it('merges incident date, timeline entries, and deadlines into one chronological visual timeline', () => {
    const c: VaultCaseV3 = {
      ...legacyCase,
      deadlines: [{ id: 'd1', label: 'Limitation Cutoff', dueDate: '2026-12-20', kind: 'LIMITATION' }]
    };
    const nodes = buildVisualTimelineNodes(c, '2026-12-18');
    expect(nodes.map((n) => n.kind)).toEqual(['INCIDENT', 'EVENT', 'DEADLINE']);
    expect(nodes[0].date).toBe('2026-06-01');
    expect(nodes[2].tone).toBe('red');
  });

  it('computes evidence readiness including BSA Sec. 63 and 64-char SHA-256 hashes', () => {
    const hash64 = 'a'.repeat(64);
    const c: VaultCaseV3 = {
      ...legacyCase,
      evidence: [
        { id: 'e1', label: 'WhatsApp Export', hasOriginal: true, bsa63Ready: true, sha256: hash64 } as VaultCase['evidence'][number],
        { id: 'e2', label: 'Bank Statement', hasOriginal: true, bsa63Ready: false }
      ]
    };
    const summary = computeEvidenceReadiness(c);
    expect(summary).toEqual({
      total: 2,
      originals: 2,
      bsaReady: 1,
      hashed: 1,
      readinessPercent: 75
    });
    expect(getCaseEvidenceV3(c)[0].sha256).toBe(hash64);
  });

  it('builds multi-case comparison rows with next active deadline and readiness metrics', () => {
    const c1: VaultCaseV3 = { ...legacyCase, id: 'c1', tags: ['Rental'] };
    const c2: VaultCaseV3 = {
      ...legacyCase,
      id: 'c2',
      title: 'Consumer Case',
      deadlines: [{ id: 'd1', label: 'Filing Due', dueDate: '2026-12-21', kind: 'FILING' }]
    };
    const rows = buildCaseComparisonRows([c1, c2], undefined, '2026-12-18');
    expect(rows).toHaveLength(2);
    expect(rows[0].nextDeadline).toBeNull();
    expect(rows[1].nextDeadline?.daysRemaining).toBe(3);
    expect(rows[1].activeAlertsCount).toBe(1);
  });

  it('computes valid 64-hex SHA-256 digest locally for BSA Sec. 63 digital evidence', async () => {
    const sampleBytes = new TextEncoder().encode('Nyaya Devate BSA Sec 63 Test Record').buffer;
    const hex = await sha256Hex(sampleBytes);
    expect(hex).toMatch(/^[0-9a-f]{64}$/);
  });

  it('preserves all v3 fields across AES-256-GCM encryption and Vault v2 version restore', async () => {
    const hash64 = 'b'.repeat(64);
    const created = await createVaultBundle('StrongPass#2026');
    const cV1: VaultCaseV3 = {
      ...legacyCase,
      caseNumber: 'OS/101/2026',
      tags: ['Property / RERA'],
      keyNotes: 'Original advocate note',
      deadlines: [{ id: 'dl1', label: 'Reply due', dueDate: '2026-12-25', kind: 'NOTICE_REPLY' }],
      evidence: [
        { id: 'doc_h', label: 'Sale Deed PDF', hasOriginal: true, bsa63Ready: true, sha256: hash64 } as VaultCase['evidence'][number]
      ]
    };

    const p1 = recordVaultVersionTransition(null, { schemaVersion: '1.0', cases: [cV1] } as VaultPayload);
    const cV2: VaultCaseV3 = { ...cV1, tags: ['Property / RERA', 'Urgent'], keyNotes: 'Updated note' };
    const p2 = recordVaultVersionTransition(p1, { ...p1, cases: [cV2] });

    const encrypted = await updateVaultData(created.bundle, created.mvk, p2);
    const unlocked = await unlockWithPassphrase(encrypted, 'StrongPass#2026');
    const restoredCase = asVaultCaseV3(unlocked.payload.cases[0]);

    expect(restoredCase.caseNumber).toBe('OS/101/2026');
    expect(restoredCase.tags).toEqual(['Property / RERA', 'Urgent']);
    expect(getCaseEvidenceV3(restoredCase)[0].sha256).toBe(hash64);

    const rolled = buildRestoredVaultPayload(unlocked.payload, cV1.id, 1);
    expect(rolled).not.toBeNull();
    expect(asVaultCaseV3(rolled!.nextPayload.cases[0]).keyNotes).toBe('Original advocate note');
  });

  it('formats IST timestamp cleanly for Case Summary PDF output', () => {
    const ist = formatIstTimestamp(new Date('2026-12-18T09:30:00Z'));
    expect(ist).toBe('2026-12-18 15:00 IST');
  });

  it('keeps Vault v3 free of external network calls (zero-knowledge privacy guarantee)', async () => {
    const fs = await import('node:fs');
    const path = await import('node:path');
    const code =
      fs.readFileSync(path.join(process.cwd(), 'src/vault/vaultV3.ts'), 'utf8') +
      fs.readFileSync(path.join(process.cwd(), 'src/vault/VaultV3Panels.tsx'), 'utf8');
    expect(/\bfetch\s*\(|XMLHttpRequest|axios/i.test(code)).toBe(false);
  });
});