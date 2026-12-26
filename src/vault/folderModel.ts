import type { VaultCase } from './crypto';
import type { VaultCaseV3 } from './vaultV3';
import { getCaseDeadlines, getCaseTags, getTodayIsoLocal, parseIsoToUtcMs } from './vaultV3';
import type { CalendarDeadlineEvent } from '../utils/icsCalendar';

export type FolderColor = 'gold' | 'emerald' | 'sky' | 'amber' | 'rose' | 'violet';

export interface VaultFolderFile {
  id: string;
  name: string;
  mimeType: string;
  originalSize: number;
  storedSize: number;
  compressed: boolean;
  sha256: string;
  hashComputedAt: string;
  createdAt: string;
}

export interface VaultFolderNote {
  id: string;
  title?: string;
  content: string;
  dueDate?: string; // YYYY-MM-DD
  createdAt: string;
  updatedAt: string;
}

export interface VaultFolderTemplate {
  id: string;
  title: string;
  body: string;
  createdAt: string;
  updatedAt: string;
}

export interface VaultFolder extends VaultCaseV3 {
  color?: FolderColor;
  pinned?: boolean;
  files?: VaultFolderFile[];
  notes?: VaultFolderNote[];
  templates?: VaultFolderTemplate[];
  opponentName?: string;
  advocateName?: string;
  advocatePhone?: string;
}

export interface StarterFolderChip {
  id: string;
  kn: string;
  en: string;
  color: FolderColor;
}

export const STARTER_FOLDER_CHIPS: readonly StarterFolderChip[] = [
  { id: 'home-rent', kn: 'ಮನೆ / ಬಾಡಿಗೆ', en: 'Home / Rent', color: 'gold' },
  { id: 'property-docs', kn: 'ಆಸ್ತಿ ದಾಖಲೆ', en: 'Property Docs', color: 'emerald' },
  { id: 'my-templates', kn: 'ನನ್ನ ಟೆಂಪ್ಲೇಟ್‌ಗಳು', en: 'My Templates', color: 'sky' },
  { id: 'court-case', kn: 'ಕೋರ್ಟ್ / ಕೇಸ್', en: 'Court / Case', color: 'amber' }
];

export interface FolderColorMeta {
  id: FolderColor;
  labelKn: string;
  labelEn: string;
  swatchClass: string;
  iconBgClass: string;
  iconTextClass: string;
  borderAccentClass: string;
}

export const FOLDER_COLORS: readonly FolderColorMeta[] = [
  {
    id: 'gold',
    labelKn: 'ಚಿನ್ನ',
    labelEn: 'Gold',
    swatchClass: 'bg-amber-400',
    iconBgClass: 'bg-gold-500/15 border-gold-400/35',
    iconTextClass: 'text-gold-300',
    borderAccentClass: 'border-gold-400/35 hover:border-gold-400/70'
  },
  {
    id: 'emerald',
    labelKn: 'ಹಸಿರು',
    labelEn: 'Green',
    swatchClass: 'bg-emerald-400',
    iconBgClass: 'bg-emerald-500/15 border-emerald-400/35',
    iconTextClass: 'text-emerald-300',
    borderAccentClass: 'border-emerald-400/30 hover:border-emerald-400/65'
  },
  {
    id: 'sky',
    labelKn: 'ನೀಲಿ',
    labelEn: 'Blue',
    swatchClass: 'bg-sky-400',
    iconBgClass: 'bg-sky-500/15 border-sky-400/35',
    iconTextClass: 'text-sky-300',
    borderAccentClass: 'border-sky-400/30 hover:border-sky-400/65'
  },
  {
    id: 'amber',
    labelKn: 'ಕೇಸರಿ',
    labelEn: 'Amber',
    swatchClass: 'bg-orange-400',
    iconBgClass: 'bg-amber-500/15 border-amber-400/35',
    iconTextClass: 'text-amber-300',
    borderAccentClass: 'border-amber-400/30 hover:border-amber-400/65'
  },
  {
    id: 'rose',
    labelKn: 'ಕೆಂಪು',
    labelEn: 'Rose',
    swatchClass: 'bg-rose-400',
    iconBgClass: 'bg-rose-500/15 border-rose-400/35',
    iconTextClass: 'text-rose-300',
    borderAccentClass: 'border-rose-400/30 hover:border-rose-400/65'
  },
  {
    id: 'violet',
    labelKn: 'ನೇರಳೆ',
    labelEn: 'Violet',
    swatchClass: 'bg-violet-400',
    iconBgClass: 'bg-violet-500/15 border-violet-400/35',
    iconTextClass: 'text-violet-300',
    borderAccentClass: 'border-violet-400/30 hover:border-violet-400/65'
  }
];

export function getFolderColorMeta(color?: FolderColor): FolderColorMeta {
  return FOLDER_COLORS.find((c) => c.id === color) ?? FOLDER_COLORS[0];
}

/**
 * Seamless zero-data-loss adapter: any legacy VaultCase or VaultCaseV3
 * from IndexedDB or older .nyayavault backups opens cleanly as a VaultFolder.
 */
export function normalizeFolder(caseItem: VaultCase): VaultFolder {
  const raw = caseItem as VaultFolder;
  return {
    ...raw,
    color: raw.color ?? 'gold',
    pinned: Boolean(raw.pinned),
    files: Array.isArray(raw.files) ? raw.files : [],
    notes: Array.isArray(raw.notes) ? raw.notes : [],
    templates: Array.isArray(raw.templates) ? raw.templates : []
  };
}

export function getFolderFiles(caseItem: VaultCase): VaultFolderFile[] {
  const raw = (caseItem as VaultFolder).files;
  if (!Array.isArray(raw)) return [];
  return raw.filter((f): f is VaultFolderFile => Boolean(f) && typeof f.id === 'string' && typeof f.name === 'string');
}

export function getFolderNotes(caseItem: VaultCase): VaultFolderNote[] {
  const raw = (caseItem as VaultFolder).notes;
  if (!Array.isArray(raw)) return [];
  return raw.filter((n): n is VaultFolderNote => Boolean(n) && typeof n.id === 'string' && typeof n.content === 'string');
}

export function getFolderTemplates(caseItem: VaultCase): VaultFolderTemplate[] {
  const raw = (caseItem as VaultFolder).templates;
  if (!Array.isArray(raw)) return [];
  return raw.filter((t): t is VaultFolderTemplate => Boolean(t) && typeof t.id === 'string' && typeof t.title === 'string');
}

export interface FolderItemCounts {
  files: number;
  notes: number;
  templates: number;
  total: number;
}

export function getFolderCounts(caseItem: VaultCase): FolderItemCounts {
  const f = normalizeFolder(caseItem);
  const files = getFolderFiles(f).length + (f.evidence?.filter((ev) => !getFolderFiles(f).some((fl) => fl.id === ev.id)).length ?? 0);
  const legacyNoteCount =
    (f.summary && f.summary.trim() ? 1 : 0) +
    (f.keyNotes && f.keyNotes.trim() ? 1 : 0) +
    (f.timeline?.length ?? 0) +
    getCaseDeadlines(f).length;
  const notes = getFolderNotes(f).length + legacyNoteCount;
  const templates = getFolderTemplates(f).length;
  return { files, notes, templates, total: files + notes + templates };
}

export function sortFolders<T extends VaultCase>(cases: readonly T[]): VaultFolder[] {
  return cases
    .map((c) => normalizeFolder(c))
    .sort((a, b) => {
      const pinDiff = Number(Boolean(b.pinned)) - Number(Boolean(a.pinned));
      if (pinDiff !== 0) return pinDiff;
      return (b.updatedAt || b.createdAt || '').localeCompare(a.updatedAt || a.createdAt || '');
    });
}

export interface FolderSearchResult {
  folder: VaultFolder;
  matchHint?: string;
}

/**
 * Instant client-side universal search across folder names, file names,
 * legacy evidence, notes, legacy timeline/deadlines, templates, and optional case metadata.
 */
export function searchFolders(cases: readonly VaultCase[], query: string): FolderSearchResult[] {
  const sorted = sortFolders(cases);
  const q = query.trim().toLowerCase();
  if (!q) return sorted.map((folder) => ({ folder }));

  const results: FolderSearchResult[] = [];
  for (const folder of sorted) {
    if (folder.title.toLowerCase().includes(q)) {
      results.push({ folder });
      continue;
    }

    const matchedFile = getFolderFiles(folder).find(
      (fl) => fl.name.toLowerCase().includes(q) || fl.mimeType.toLowerCase().includes(q)
    );
    if (matchedFile) {
      results.push({ folder, matchHint: `📎 ${matchedFile.name}` });
      continue;
    }

    const matchedEvidence = (folder.evidence ?? []).find((ev) => ev.label.toLowerCase().includes(q));
    if (matchedEvidence) {
      results.push({ folder, matchHint: `📎 ${matchedEvidence.label}` });
      continue;
    }

    const matchedNote = getFolderNotes(folder).find(
      (n) =>
        (n.title ?? '').toLowerCase().includes(q) ||
        n.content.toLowerCase().includes(q) ||
        (n.dueDate ?? '').toLowerCase().includes(q)
    );
    if (matchedNote) {
      results.push({
        folder,
        matchHint: `📝 ${(matchedNote.title || matchedNote.content).slice(0, 40)}`
      });
      continue;
    }

    const matchedTemplate = getFolderTemplates(folder).find(
      (t) => t.title.toLowerCase().includes(q) || t.body.toLowerCase().includes(q)
    );
    if (matchedTemplate) {
      results.push({ folder, matchHint: `📄 ${matchedTemplate.title}` });
      continue;
    }

    const metaHay = [
      folder.category,
      folder.forum,
      folder.summary,
      folder.caseNumber ?? '',
      folder.keyNotes ?? '',
      folder.opponentName ?? '',
      folder.advocateName ?? '',
      folder.advocatePhone ?? '',
      ...getCaseTags(folder),
      ...(folder.timeline ?? []).map((t) => t.description),
      ...getCaseDeadlines(folder).map((d) => d.label)
    ]
      .join(' ')
      .toLowerCase();

    if (metaHay.includes(q)) {
      results.push({
        folder,
        matchHint: folder.caseNumber || folder.advocateName || folder.forum || undefined
      });
    }
  }
  return results;
}

export interface NoteCountdownInfo {
  daysRemaining: number;
  tone: 'overdue' | 'today' | 'urgent' | 'upcoming';
  labelKn: string;
  labelEn: string;
}

export function computeNoteCountdown(
  dueDateIso: string,
  todayIso: string = getTodayIsoLocal()
): NoteCountdownInfo | null {
  const dueMs = parseIsoToUtcMs(dueDateIso);
  const todayMs = parseIsoToUtcMs(todayIso);
  if (dueMs === null || todayMs === null) return null;

  const daysRemaining = Math.round((dueMs - todayMs) / 86_400_000);
  if (daysRemaining < 0) {
    const abs = Math.abs(daysRemaining);
    return {
      daysRemaining,
      tone: 'overdue',
      labelKn: `${abs} ದಿನ ಮೀರಿದೆ`,
      labelEn: `${abs}d overdue`
    };
  }
  if (daysRemaining === 0) {
    return {
      daysRemaining: 0,
      tone: 'today',
      labelKn: 'ಇಂದೇ!',
      labelEn: 'Today!'
    };
  }
  if (daysRemaining <= 7) {
    return {
      daysRemaining,
      tone: 'urgent',
      labelKn: `ಇನ್ನು ${daysRemaining} ದಿನ`,
      labelEn: `In ${daysRemaining}d`
    };
  }
  return {
    daysRemaining,
    tone: 'upcoming',
    labelKn: `ಇನ್ನು ${daysRemaining} ದಿನ`,
    labelEn: `In ${daysRemaining}d`
  };
}

export function hasUnsavedBackupChanges(
  bundleUpdatedAt: string | null | undefined,
  lastBackupAt: string | null | undefined,
  folderCount: number
): boolean {
  if (folderCount <= 0) return false;
  if (!lastBackupAt) return true;
  if (!bundleUpdatedAt) return false;
  const updatedMs = Date.parse(bundleUpdatedAt);
  const backupMs = Date.parse(lastBackupAt);
  if (Number.isNaN(updatedMs) || Number.isNaN(backupMs)) return false;
  return updatedMs > backupMs + 1000;
}

export function buildNoteIcsEvent(
  folderTitle: string,
  note: Pick<VaultFolderNote, 'id' | 'title' | 'content' | 'dueDate'>
): CalendarDeadlineEvent | null {
  if (!note.dueDate || !/^\d{4}-\d{2}-\d{2}$/.test(note.dueDate)) return null;
  const heading = note.title?.trim() || note.content.trim().slice(0, 60);
  return {
    uid: `vault-note-${note.id}`,
    dateIso: note.dueDate,
    titleKn: `${folderTitle}: ${heading}`,
    titleEn: `${folderTitle}: ${heading}`,
    descriptionKn: note.content.trim(),
    descriptionEn: note.content.trim()
  };
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.round(kb)} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
}

export function createNewFolderRecord(
  title: string,
  color: FolderColor = 'gold',
  now: string = new Date().toISOString()
): VaultFolder {
  return {
    id: `folder_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    title: title.trim(),
    category: 'Custom Folder / ಫೋಲ್ಡರ್',
    forum: '',
    incidentDate: '',
    summary: '',
    timeline: [],
    evidence: [],
    tags: [],
    deadlines: [],
    keyNotes: '',
    color,
    pinned: false,
    files: [],
    notes: [],
    templates: [],
    createdAt: now,
    updatedAt: now
  };
}
