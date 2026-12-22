import type { EvidenceItem, SourceTag, VaultCase } from './crypto';

export type CaseDeadlineKind = 'LIMITATION' | 'HEARING' | 'NOTICE_REPLY' | 'FILING';

export interface CaseDeadline {
  id: string;
  label: string;
  dueDate: string; // YYYY-MM-DD
  kind: CaseDeadlineKind;
  completed?: boolean;
}

export interface EvidenceItemV3 extends EvidenceItem {
  sha256?: string;
  fileName?: string;
  hashComputedAt?: string;
}

export interface VaultCaseV3 extends VaultCase {
  tags?: string[];
  deadlines?: CaseDeadline[];
  keyNotes?: string;
  caseNumber?: string;
}

export interface PresetCaseTag {
  id: string;
  kn: string;
  en: string;
}

export const PRESET_CASE_TAGS: readonly PresetCaseTag[] = [
  { id: 'criminal-fir', kn: 'ಕ್ರಿಮಿನಲ್ / FIR', en: 'Criminal / FIR' },
  { id: 'property-rera', kn: 'ಆಸ್ತಿ / RERA', en: 'Property / RERA' },
  { id: 'cheque-138', kn: 'ಚೆಕ್ ಬೌನ್ಸ್ 138', en: 'Cheque 138' },
  { id: 'consumer', kn: 'ಗ್ರಾಹಕ ಆಯೋಗ', en: 'Consumer' },
  { id: 'family-dv', kn: 'ಕೌಟುಂಬಿಕ / DV', en: 'Family / DV' },
  { id: 'rti-sakala', kn: 'RTI / ಸಕಾಲ', en: 'RTI / Sakala' },
  { id: 'cyber-1930', kn: 'ಸೈಬರ್ / 1930', en: 'Cyber / 1930' },
  { id: 'labour-pf', kn: 'ಕಾರ್ಮಿಕ / PF', en: 'Labour / PF' },
  { id: 'senior-citizen', kn: 'ಹಿರಿಯ ನಾಗರಿಕ', en: 'Senior Citizen' },
  { id: 'urgent', kn: 'ತೀವ್ರ ತುರ್ತು', en: 'Urgent' }
];

export type DeadlineAlertStatus =
  | 'COMPLETED'
  | 'OVERDUE'
  | 'URGENT_7D'
  | 'UPCOMING_30D'
  | 'SCHEDULED';

export interface EvaluatedDeadline {
  deadline: CaseDeadline;
  daysRemaining: number;
  status: DeadlineAlertStatus;
}

export interface VaultAlertItem {
  caseId: string;
  caseTitle: string;
  evaluated: EvaluatedDeadline;
}

export interface VisualTimelineNode {
  id: string;
  date: string;
  kind: 'INCIDENT' | 'EVENT' | 'DEADLINE';
  title: string;
  badgeKn: string;
  badgeEn: string;
  tone: 'amber' | 'emerald' | 'gold' | 'red' | 'sky';
  sourceTag?: SourceTag;
  version?: number;
  completed?: boolean;
}

export interface EvidenceReadinessSummary {
  total: number;
  originals: number;
  bsaReady: number;
  hashed: number;
  readinessPercent: number;
}

export interface CaseComparisonRow {
  caseId: string;
  title: string;
  category: string;
  forum: string;
  tagsCount: number;
  timelineCount: number;
  evidence: EvidenceReadinessSummary;
  nextDeadline: EvaluatedDeadline | null;
  activeAlertsCount: number;
}

export function asVaultCaseV3(caseItem: VaultCase): VaultCaseV3 {
  return caseItem as VaultCaseV3;
}

export function getCaseEvidenceV3(caseItem: VaultCase): EvidenceItemV3[] {
  return (caseItem.evidence ?? []) as EvidenceItemV3[];
}

export function getCaseTags(caseItem: VaultCase): string[] {
  const raw = asVaultCaseV3(caseItem).tags;
  if (!Array.isArray(raw)) return [];
  return raw.filter((t): t is string => typeof t === 'string' && t.trim().length > 0);
}

export function getCaseDeadlines(caseItem: VaultCase): CaseDeadline[] {
  const raw = asVaultCaseV3(caseItem).deadlines;
  if (!Array.isArray(raw)) return [];
  return raw.filter(
    (d): d is CaseDeadline =>
      Boolean(d) && typeof d.id === 'string' && typeof d.dueDate === 'string' && typeof d.label === 'string'
  );
}

export function normalizeTag(raw: string): string {
  return raw.trim().replace(/\s+/g, ' ').slice(0, 32);
}

export function toggleCaseTag(existingTags: readonly string[] | undefined, rawTag: string): string[] {
  const cleaned = normalizeTag(rawTag);
  const base = Array.isArray(existingTags) ? existingTags.map(normalizeTag).filter(Boolean) : [];
  if (!cleaned) return base;
  const lower = cleaned.toLowerCase();
  const exists = base.some((t) => t.toLowerCase() === lower);
  if (exists) {
    return base.filter((t) => t.toLowerCase() !== lower);
  }
  return [...base, cleaned];
}

export function collectAllVaultTags(cases: readonly VaultCase[]): Array<{ tag: string; count: number }> {
  const map = new Map<string, { tag: string; count: number }>();
  for (const c of cases) {
    for (const t of getCaseTags(c)) {
      const key = t.toLowerCase();
      const prev = map.get(key);
      if (prev) {
        prev.count += 1;
      } else {
        map.set(key, { tag: t, count: 1 });
      }
    }
  }
  return [...map.values()].sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

export function filterVaultCases(
  cases: readonly VaultCase[],
  query: string,
  activeTag: string | 'ALL' = 'ALL'
): VaultCase[] {
  const q = query.trim().toLowerCase();
  const tagFilter = activeTag === 'ALL' ? null : activeTag.toLowerCase();

  return cases.filter((c) => {
    const v3 = asVaultCaseV3(c);
    const tags = getCaseTags(c);

    if (tagFilter && !tags.some((t) => t.toLowerCase() === tagFilter)) {
      return false;
    }

    if (!q) return true;

    const hayParts = [
      c.title,
      c.category,
      c.forum,
      c.summary,
      v3.caseNumber ?? '',
      v3.keyNotes ?? '',
      ...tags,
      ...c.timeline.map((t) => t.description),
      ...c.evidence.map((e) => e.label)
    ];
    return hayParts.join(' ').toLowerCase().includes(q);
  });
}

export function parseIsoToUtcMs(isoDate: string): number | null {
  const parts = isoDate.trim().slice(0, 10).split('-').map(Number);
  if (parts.length !== 3) return null;
  const [y, m, d] = parts;
  if (!y || !m || !d) return null;
  const ms = Date.UTC(y, m - 1, d);
  return Number.isNaN(ms) ? null : ms;
}

export function getTodayIsoLocal(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function evaluateDeadline(
  deadline: CaseDeadline,
  todayIso: string = getTodayIsoLocal()
): EvaluatedDeadline {
  const dueMs = parseIsoToUtcMs(deadline.dueDate);
  const todayMs = parseIsoToUtcMs(todayIso);
  const daysRemaining =
    dueMs !== null && todayMs !== null ? Math.round((dueMs - todayMs) / 86400000) : 0;

  if (deadline.completed) {
    return { deadline, daysRemaining, status: 'COMPLETED' };
  }
  if (daysRemaining < 0) {
    return { deadline, daysRemaining, status: 'OVERDUE' };
  }
  if (daysRemaining <= 7) {
    return { deadline, daysRemaining, status: 'URGENT_7D' };
  }
  if (daysRemaining <= 30) {
    return { deadline, daysRemaining, status: 'UPCOMING_30D' };
  }
  return { deadline, daysRemaining, status: 'SCHEDULED' };
}

export function collectVaultAlerts(
  cases: readonly VaultCase[],
  todayIso: string = getTodayIsoLocal()
): VaultAlertItem[] {
  const alerts: VaultAlertItem[] = [];
  for (const c of cases) {
    for (const dl of getCaseDeadlines(c)) {
      const evaluated = evaluateDeadline(dl, todayIso);
      if (
        evaluated.status === 'OVERDUE' ||
        evaluated.status === 'URGENT_7D' ||
        evaluated.status === 'UPCOMING_30D'
      ) {
        alerts.push({ caseId: c.id, caseTitle: c.title, evaluated });
      }
    }
  }
  return alerts.sort((a, b) => a.evaluated.daysRemaining - b.evaluated.daysRemaining);
}

export function deadlineKindLabel(kind: CaseDeadlineKind, lang: 'kn' | 'en'): string {
  if (kind === 'LIMITATION') return lang === 'kn' ? 'ಕಾಲಮಿತಿ (Limitation)' : 'Limitation';
  if (kind === 'HEARING') return lang === 'kn' ? 'ವಿಚಾರಣೆ ದಿನಾಂಕ' : 'Hearing Date';
  if (kind === 'NOTICE_REPLY') return lang === 'kn' ? 'ನೋಟಿಸ್ ಉತ್ತರ' : 'Notice Reply';
  return lang === 'kn' ? 'ದಾಖಲೆ ಸಲ್ಲಿಕೆ' : 'Filing Due';
}

export function buildVisualTimelineNodes(
  caseItem: VaultCase,
  todayIso: string = getTodayIsoLocal()
): VisualTimelineNode[] {
  const nodes: VisualTimelineNode[] = [];

  if (caseItem.incidentDate && caseItem.incidentDate.trim()) {
    nodes.push({
      id: `inc_${caseItem.id}`,
      date: caseItem.incidentDate.trim(),
      kind: 'INCIDENT',
      title: caseItem.title,
      badgeKn: 'ಮೂಲ ಘಟನೆ ದಿನಾಂಕ',
      badgeEn: 'Incident Date',
      tone: 'amber'
    });
  }

  for (const ev of caseItem.timeline) {
    const isDoc = ev.sourceTag === 'DOCUMENT_FACT';
    nodes.push({
      id: ev.id,
      date: ev.eventDate,
      kind: 'EVENT',
      title: ev.description,
      badgeKn: isDoc ? `ದಾಖಲೆ ಸತ್ಯ (v${ev.version})` : `ಘಟನೆ (v${ev.version})`,
      badgeEn: isDoc ? `Document Fact (v${ev.version})` : `Event (v${ev.version})`,
      tone: isDoc ? 'emerald' : 'gold',
      sourceTag: ev.sourceTag,
      version: ev.version
    });
  }

  for (const dl of getCaseDeadlines(caseItem)) {
    const evalDl = evaluateDeadline(dl, todayIso);
    const tone: VisualTimelineNode['tone'] =
      evalDl.status === 'COMPLETED'
        ? 'emerald'
        : evalDl.status === 'OVERDUE' || evalDl.status === 'URGENT_7D'
          ? 'red'
          : 'sky';
    nodes.push({
      id: dl.id,
      date: dl.dueDate,
      kind: 'DEADLINE',
      title: dl.label,
      badgeKn: dl.completed ? 'ಪೂರ್ಣಗೊಂಡ ಗಡುವು' : deadlineKindLabel(dl.kind, 'kn'),
      badgeEn: dl.completed ? 'Completed Deadline' : deadlineKindLabel(dl.kind, 'en'),
      tone,
      completed: dl.completed
    });
  }

  return nodes.sort((a, b) => a.date.localeCompare(b.date));
}

export function computeEvidenceReadiness(caseItem: VaultCase): EvidenceReadinessSummary {
  const list = getCaseEvidenceV3(caseItem);
  const total = list.length;
  const originals = list.filter((e) => e.hasOriginal).length;
  const bsaReady = list.filter((e) => e.bsa63Ready).length;
  const hashed = list.filter((e) => typeof e.sha256 === 'string' && e.sha256.length === 64).length;

  if (total === 0) {
    return { total: 0, originals: 0, bsaReady: 0, hashed: 0, readinessPercent: 0 };
  }

  // Score: each evidence item gains 50% for original availability + 50% for BSA Sec. 63 or SHA-256 readiness
  let points = 0;
  for (const e of list) {
    if (e.hasOriginal) points += 0.5;
    if (e.bsa63Ready || (typeof e.sha256 === 'string' && e.sha256.length === 64)) points += 0.5;
  }

  return {
    total,
    originals,
    bsaReady,
    hashed,
    readinessPercent: Math.round((points / total) * 100)
  };
}

export function buildCaseComparisonRows(
  cases: readonly VaultCase[],
  selectedIds?: readonly string[],
  todayIso: string = getTodayIsoLocal()
): CaseComparisonRow[] {
  const subset =
    selectedIds && selectedIds.length > 0
      ? cases.filter((c) => selectedIds.includes(c.id))
      : [...cases];

  return subset.map((c) => {
    const evals = getCaseDeadlines(c)
      .map((d) => evaluateDeadline(d, todayIso))
      .filter((e) => e.status !== 'COMPLETED')
      .sort((a, b) => a.daysRemaining - b.daysRemaining);

    const activeAlertsCount = evals.filter(
      (e) => e.status === 'OVERDUE' || e.status === 'URGENT_7D' || e.status === 'UPCOMING_30D'
    ).length;

    return {
      caseId: c.id,
      title: c.title,
      category: c.category,
      forum: c.forum,
      tagsCount: getCaseTags(c).length,
      timelineCount: c.timeline.length,
      evidence: computeEvidenceReadiness(c),
      nextDeadline: evals[0] ?? null,
      activeAlertsCount
    };
  });
}

export function formatIstTimestamp(date: Date = new Date()): string {
  const utcMs = date.getTime() + date.getTimezoneOffset() * 60000;
  const ist = new Date(utcMs + 330 * 60000);
  const y = ist.getFullYear();
  const m = String(ist.getMonth() + 1).padStart(2, '0');
  const d = String(ist.getDate()).padStart(2, '0');
  const hh = String(ist.getHours()).padStart(2, '0');
  const mm = String(ist.getMinutes()).padStart(2, '0');
  return `${y}-${m}-${d} ${hh}:${mm} IST`;
}