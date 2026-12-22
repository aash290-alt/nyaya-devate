export interface CaseVersionReason {
  kn: string;
  en: string;
}

export interface CaseVersionSnapshot {
  version: number;
  savedAt: string;
  reasonKn: string;
  reasonEn: string;
  timelineCount: number;
  evidenceCount: number;
  fingerprint: string;
  snapshot: Record<string, unknown>;
}

interface VersionedPayloadShape {
  schemaVersion?: 1 | 2;
  cases?: Array<Record<string, unknown>>;
  caseHistory?: Record<string, CaseVersionSnapshot[]>;
}

const MAX_VERSIONS_PER_CASE = 25;

function deepClone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function getArrayLength(obj: Record<string, unknown>, candidateKeys: string[]): number {
  for (const key of candidateKeys) {
    if (Array.isArray(obj[key])) {
      return (obj[key] as unknown[]).length;
    }
  }
  return 0;
}

export function getCaseCounts(caseObj: Record<string, unknown>): {
  timelineCount: number;
  evidenceCount: number;
} {
  return {
    timelineCount: getArrayLength(caseObj, ['timeline', 'events', 'timelineEvents']),
    evidenceCount: getArrayLength(caseObj, ['evidence', 'evidences', 'evidenceItems', 'documents'])
  };
}

export function computeCaseFingerprint(caseObj: Record<string, unknown>): string {
  const normalized: Record<string, unknown> = {};
  for (const key of Object.keys(caseObj).sort()) {
    if (key === 'updatedAt') continue;
    normalized[key] = caseObj[key];
  }
  const serialized = JSON.stringify(normalized);
  let hash = 5381;
  for (let i = 0; i < serialized.length; i++) {
    hash = ((hash << 5) + hash) ^ serialized.charCodeAt(i);
  }
  return `vfp_${(hash >>> 0).toString(16).padStart(8, '0')}_${serialized.length}`;
}

function buildSnapshot(
  caseObj: Record<string, unknown>,
  version: number,
  reason: CaseVersionReason,
  savedAt: string
): CaseVersionSnapshot {
  const { timelineCount, evidenceCount } = getCaseCounts(caseObj);
  return {
    version,
    savedAt,
    reasonKn: reason.kn,
    reasonEn: reason.en,
    timelineCount,
    evidenceCount,
    fingerprint: computeCaseFingerprint(caseObj),
    snapshot: deepClone(caseObj)
  };
}

function inferChangeReason(
  prevCase: Record<string, unknown>,
  nextCase: Record<string, unknown>
): CaseVersionReason {
  const prevCounts = getCaseCounts(prevCase);
  const nextCounts = getCaseCounts(nextCase);

  if (nextCounts.timelineCount !== prevCounts.timelineCount) {
    return {
      kn: `ಕಾಲಾನುಕ್ರಮ ನವೀಕರಿಸಲಾಗಿದೆ (${prevCounts.timelineCount} → ${nextCounts.timelineCount})`,
      en: `Timeline updated (${prevCounts.timelineCount} → ${nextCounts.timelineCount})`
    };
  }
  if (nextCounts.evidenceCount !== prevCounts.evidenceCount) {
    return {
      kn: `ಸಾಕ್ಷ್ಯ ಪಟ್ಟಿ ನವೀಕರಿಸಲಾಗಿದೆ (${prevCounts.evidenceCount} → ${nextCounts.evidenceCount})`,
      en: `Evidence inventory updated (${prevCounts.evidenceCount} → ${nextCounts.evidenceCount})`
    };
  }
  return {
    kn: 'ಪ್ರಕರಣದ ವಿವರಗಳನ್ನು ನವೀಕರಿಸಲಾಗಿದೆ',
    en: 'Case details updated'
  };
}

export function getVaultSchemaVersion(payload: unknown): 1 | 2 {
  if (!payload || typeof payload !== 'object') return 1;
  const shape = payload as VersionedPayloadShape;
  if (shape.schemaVersion === 2 || shape.caseHistory) return 2;
  return 1;
}

export function getCaseVersionHistory(payload: unknown, caseId: string): CaseVersionSnapshot[] {
  if (!payload || typeof payload !== 'object' || !caseId) return [];
  const shape = payload as VersionedPayloadShape;
  const stored = shape.caseHistory?.[caseId];
  if (Array.isArray(stored) && stored.length > 0) {
    return [...stored].sort((a, b) => b.version - a.version);
  }
  const liveCase = (shape.cases ?? []).find((c) => String(c.id) === caseId);
  if (!liveCase) return [];
  const fallbackDate =
    typeof liveCase.updatedAt === 'string'
      ? liveCase.updatedAt
      : typeof liveCase.createdAt === 'string'
        ? liveCase.createdAt
        : new Date().toISOString();
  return [
    buildSnapshot(
      liveCase,
      1,
      { kn: 'ಆರಂಭಿಕ ವಾಲ್ಟ್ ಆವೃತ್ತಿ (v1)', en: 'Initial vault state (v1)' },
      fallbackDate
    )
  ];
}

export function recordVaultVersionTransition<TPayload>(
  prevPayload: TPayload | null,
  nextPayload: TPayload,
  reasonOverride?: CaseVersionReason,
  nowIso: string = new Date().toISOString()
): TPayload {
  if (!nextPayload || typeof nextPayload !== 'object') return nextPayload;

  const prevShape = (prevPayload ?? {}) as VersionedPayloadShape;
  const nextShape = deepClone(nextPayload) as VersionedPayloadShape;

  const prevCases = Array.isArray(prevShape.cases) ? prevShape.cases : [];
  const nextCases = Array.isArray(nextShape.cases) ? nextShape.cases : [];

  const prevMap = new Map<string, Record<string, unknown>>();
  for (const c of prevCases) {
    if (c && c.id != null) prevMap.set(String(c.id), c);
  }

  const prevHistory = prevShape.caseHistory ?? nextShape.caseHistory ?? {};
  const nextHistory: Record<string, CaseVersionSnapshot[]> = {};
  const activeIds = new Set<string>();

  for (const nextCase of nextCases) {
    if (!nextCase || nextCase.id == null) continue;
    const id = String(nextCase.id);
    activeIds.add(id);

    const existingList = Array.isArray(prevHistory[id]) ? deepClone(prevHistory[id]) : [];
    const prevCase = prevMap.get(id);
    const nextFp = computeCaseFingerprint(nextCase);

    if (!prevCase) {
      if (existingList.length === 0) {
        existingList.push(
          buildSnapshot(
            nextCase,
            1,
            reasonOverride ?? { kn: 'ಹೊಸ ಪ್ರಕರಣ ರಚಿಸಲಾಗಿದೆ', en: 'Case created' },
            nowIso
          )
        );
      }
      nextHistory[id] = existingList;
      continue;
    }

    const prevFp = computeCaseFingerprint(prevCase);
    if (prevFp === nextFp) {
      if (existingList.length === 0) {
        const baselineDate =
          typeof prevCase.updatedAt === 'string' ? prevCase.updatedAt : nowIso;
        existingList.push(
          buildSnapshot(
            prevCase,
            1,
            { kn: 'ಆರಂಭಿಕ ವಾಲ್ಟ್ ಆವೃತ್ತಿ (v1)', en: 'Baseline v1 snapshot' },
            baselineDate
          )
        );
      }
      nextHistory[id] = existingList;
      continue;
    }

    // Preserve pre-existing v1 state before recording v2 on legacy vaults
    if (existingList.length === 0) {
      const baselineDate =
        typeof prevCase.updatedAt === 'string' ? prevCase.updatedAt : nowIso;
      existingList.push(
        buildSnapshot(
          prevCase,
          1,
          { kn: 'ಆರಂಭಿಕ ವಾಲ್ಟ್ ಆವೃತ್ತಿ (v1)', en: 'Baseline v1 snapshot' },
          baselineDate
        )
      );
    }

    const nextVersionNum = existingList[existingList.length - 1].version + 1;
    const reason = reasonOverride ?? inferChangeReason(prevCase, nextCase);
    existingList.push(buildSnapshot(nextCase, nextVersionNum, reason, nowIso));

    nextHistory[id] =
      existingList.length > MAX_VERSIONS_PER_CASE
        ? existingList.slice(existingList.length - MAX_VERSIONS_PER_CASE)
        : existingList;
  }

  // Prune history for deleted cases (DPDP data minimization)
  for (const key of Object.keys(nextHistory)) {
    if (!activeIds.has(key)) {
      delete nextHistory[key];
    }
  }

  nextShape.schemaVersion = 2;
  nextShape.caseHistory = nextHistory;
  return nextShape as unknown as TPayload;
}

export function buildRestoredVaultPayload<TPayload>(
  payload: TPayload,
  caseId: string,
  targetVersion: number,
  nowIso: string = new Date().toISOString()
): { nextPayload: TPayload; reason: CaseVersionReason; newVersion: number } | null {
  if (!payload || typeof payload !== 'object') return null;

  const history = getCaseVersionHistory(payload, caseId);
  const target = history.find((item) => item.version === targetVersion);
  if (!target) return null;

  const latestVersion = history[0]?.version ?? 1;
  const clonedPayload = deepClone(payload) as VersionedPayloadShape;
  const cases = Array.isArray(clonedPayload.cases) ? clonedPayload.cases : [];
  const exists = cases.some((c) => String(c.id) === caseId);
  if (!exists) return null;

  const restoredCase = deepClone(target.snapshot);
  if ('updatedAt' in restoredCase) {
    restoredCase.updatedAt = nowIso;
  }

  clonedPayload.cases = cases.map((c) => (String(c.id) === caseId ? restoredCase : c));

  return {
    nextPayload: clonedPayload as unknown as TPayload,
    reason: {
      kn: `ಆವೃತ್ತಿ v${targetVersion} ಮರುಸ್ಥಾಪಿಸಲಾಗಿದೆ`,
      en: `Restored from v${targetVersion}`
    },
    newVersion: latestVersion + 1
  };
}