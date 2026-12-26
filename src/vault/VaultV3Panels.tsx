import { useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  Bell,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  Hash,
  Layers,
  List,
  Plus,
  ShieldCheck,
  Tag,
  Trash2,
  X
} from 'lucide-react';
import { BRAND, BRAND_ASSETS, type Lang } from '../i18n/config';
import type { SourceTag, VaultCase } from './crypto';
import {
  PRESET_CASE_TAGS,
  asVaultCaseV3,
  buildCaseComparisonRows,
  buildVisualTimelineNodes,
  computeEvidenceReadiness,
  deadlineKindLabel,
  evaluateDeadline,
  formatIstTimestamp,
  getCaseDeadlines,
  getCaseEvidenceV3,
  getCaseTags,
  type CaseDeadline,
  type CaseDeadlineKind,
  type VaultAlertItem
} from './vaultV3';
import {
  formatBytes,
  getFolderFiles,
  getFolderNotes,
  getFolderTemplates,
  normalizeFolder
} from './folderModel';

// 1. LOCAL LIMITATION & HEARING ALERTS BANNER
export function VaultAlertsBanner({
  lang,
  alerts,
  onSelectCase
}: {
  lang: Lang;
  alerts: VaultAlertItem[];
  onSelectCase: (caseId: string) => void;
}) {
  if (alerts.length === 0) return null;
  const isKn = lang === 'kn';

  return (
    <div className="no-print rounded-2xl bg-red-950/35 border border-amber-500/40 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-amber-200 font-bold text-xs sm:text-sm">
          <Bell className="w-4 h-4 text-amber-400" />
          <span>
            {isKn
              ? `ಸ್ಥಳೀಯ ಕಾಲಮಿತಿ ಮತ್ತು ವಿಚಾರಣೆ ಎಚ್ಚರಿಕೆಗಳು (${alerts.length})`
              : `Local Limitation & Hearing Alerts (${alerts.length})`}
          </span>
        </div>
        <span className="text-[11px] text-amber-300/80">
          {isKn ? '100% ಆಫ್‌ಲೈನ್ ಗಡುವು ತಪಾಸಣೆ' : '100% Offline Deadline Check'}
        </span>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {alerts.slice(0, 6).map(({ caseId, caseTitle, evaluated }) => {
          const isOverdue = evaluated.status === 'OVERDUE';
          const isUrgent = evaluated.status === 'URGENT_7D';
          const badgeClass = isOverdue
            ? 'bg-red-500/25 border-red-400/60 text-red-200'
            : isUrgent
              ? 'bg-amber-500/25 border-amber-400/60 text-amber-200'
              : 'bg-sky-500/20 border-sky-400/50 text-sky-200';

          const statusText = isOverdue
            ? isKn
              ? `${Math.abs(evaluated.daysRemaining)} ದಿನ ಮೀರಿದೆ`
              : `Overdue by ${Math.abs(evaluated.daysRemaining)}d`
            : evaluated.daysRemaining === 0
              ? isKn
                ? 'ಇಂದೇ ಕೊನೆಯ ದಿನ!'
                : 'Due Today!'
              : isKn
                ? `${evaluated.daysRemaining} ದಿನ ಬಾಕಿ`
                : `${evaluated.daysRemaining}d left`;

          return (
            <button
              key={`${caseId}-${evaluated.deadline.id}`}
              type="button"
              onClick={() => onSelectCase(caseId)}
              className="text-left rounded-xl bg-navy-950/80 border border-gold-500/20 hover:border-gold-400/50 p-3 transition space-y-1"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-gold-300 truncate">{caseTitle}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full border font-bold shrink-0 ${badgeClass}`}>
                  {statusText}
                </span>
              </div>
              <div className="text-xs text-ivory/90 truncate">{evaluated.deadline.label}</div>
              <div className="text-[10px] text-slateMuted flex items-center justify-between">
                <span>{deadlineKindLabel(evaluated.deadline.kind, lang)}</span>
                <span className="font-mono">{evaluated.deadline.dueDate}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// 2. CASE TAGS EDITOR
export function CaseTagsEditor({
  lang,
  tags,
  onToggleTag
}: {
  lang: Lang;
  tags: string[];
  onToggleTag: (tag: string) => void;
}) {
  const isKn = lang === 'kn';
  const [customTag, setCustomTag] = useState('');

  function handleCustomSubmit(e: FormEvent) {
    e.preventDefault();
    if (!customTag.trim()) return;
    onToggleTag(customTag.trim());
    setCustomTag('');
  }

  return (
    <div className="rounded-xl bg-navy-950/60 border border-ivory/10 p-3.5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-xs font-bold text-gold-300 flex items-center gap-1.5">
          <Tag className="w-3.5 h-3.5" />
          {isKn ? 'ಕೇಸ್ ಟ್ಯಾಗ್‌ಗಳು (ತ್ವರಿತ ಫಿಲ್ಟರ್‌ಗಾಗಿ)' : 'Case Tags (For Fast Filtering)'}
        </h4>
        <span className="text-[11px] text-slateMuted">
          {tags.length} {isKn ? 'ಆಯ್ಕೆಯಾಗಿವೆ' : 'selected'}
        </span>
      </div>

      {/* Active Tags */}
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => onToggleTag(t)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gold-500/20 border border-gold-400/50 text-[11px] font-semibold text-gold-200 hover:bg-red-900/40 hover:border-red-400/50 transition"
              title={isKn ? 'ತೆಗೆಯಲು ಕ್ಲಿಕ್ ಮಾಡಿ' : 'Click to remove'}
            >
              <span>#{t}</span>
              <X className="w-3 h-3" />
            </button>
          ))}
        </div>
      )}

      {/* Preset Quick Pills */}
      <div className="flex flex-wrap gap-1.5">
        {PRESET_CASE_TAGS.map((pt) => {
          const label = isKn ? pt.kn : pt.en;
          const active = tags.some(
            (t) => t.toLowerCase() === pt.kn.toLowerCase() || t.toLowerCase() === pt.en.toLowerCase()
          );
          if (active) return null;
          return (
            <button
              key={pt.id}
              type="button"
              onClick={() => onToggleTag(label)}
              className="px-2 py-0.5 rounded-lg bg-navy-900 border border-gold-500/20 text-[11px] text-ivory/75 hover:border-gold-400/60 hover:text-gold-200 transition"
            >
              + {label}
            </button>
          );
        })}
      </div>

      {/* Custom Tag Input */}
      <form onSubmit={handleCustomSubmit} className="flex gap-2">
        <input
          type="text"
          value={customTag}
          onChange={(e) => setCustomTag(e.target.value)}
          placeholder={isKn ? 'ಕಸ್ಟಮ್ ಟ್ಯಾಗ್ ಸೇರಿಸಿ (ಉದಾ: ಬೆಂಗಳೂರು ಸಿವಿಲ್)...' : 'Add custom tag (e.g., Bengaluru Civil)...'}
          className="flex-1 rounded-lg bg-navy-900 border border-ivory/15 px-2.5 py-1.5 text-xs text-ivory"
        />
        <button
          type="submit"
          className="px-3 py-1.5 rounded-lg bg-gold-500/20 border border-gold-500/40 text-gold-300 text-xs font-semibold hover:bg-gold-500/30"
        >
          + {isKn ? 'ಸೇರಿಸಿ' : 'Add'}
        </button>
      </form>
    </div>
  );
}

// 3. LOCAL DEADLINES & LIMITATION TRACKER
export function CaseDeadlinesManager({
  lang,
  deadlines,
  onAddDeadline,
  onToggleComplete,
  onDeleteDeadline
}: {
  lang: Lang;
  deadlines: CaseDeadline[];
  onAddDeadline: (label: string, dueDate: string, kind: CaseDeadlineKind) => void;
  onToggleComplete: (id: string) => void;
  onDeleteDeadline: (id: string) => void;
}) {
  const isKn = lang === 'kn';
  const [label, setLabel] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [kind, setKind] = useState<CaseDeadlineKind>('LIMITATION');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!label.trim() || !dueDate) return;
    onAddDeadline(label.trim(), dueDate, kind);
    setLabel('');
    setDueDate('');
  }

  const evaluatedList = deadlines
    .map((d) => evaluateDeadline(d))
    .sort((a, b) => Number(Boolean(a.deadline.completed)) - Number(Boolean(b.deadline.completed)) || a.daysRemaining - b.daysRemaining);

  return (
    <div className="space-y-3 pt-2 border-t border-ivory/10">
      <h4 className="text-sm font-bold text-gold-400 flex items-center gap-1.5">
        <Calendar className="w-4 h-4" />
        {isKn ? 'ಕಾಲಮಿತಿ & ವಿಚಾರಣೆ ಗಡುವುಗಳು (Local Alerts)' : 'Limitation & Hearing Deadlines (Local Alerts)'}
      </h4>

      <form onSubmit={handleSubmit} className="grid sm:grid-cols-12 gap-2">
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="sm:col-span-3 rounded-lg bg-navy-950 border border-ivory/15 px-2.5 py-2 text-xs text-ivory"
          required
        />
        <select
          value={kind}
          onChange={(e) => setKind(e.target.value as CaseDeadlineKind)}
          className="sm:col-span-3 rounded-lg bg-navy-950 border border-ivory/15 px-2.5 py-2 text-xs text-ivory"
        >
          <option value="LIMITATION">{deadlineKindLabel('LIMITATION', lang)}</option>
          <option value="HEARING">{deadlineKindLabel('HEARING', lang)}</option>
          <option value="NOTICE_REPLY">{deadlineKindLabel('NOTICE_REPLY', lang)}</option>
          <option value="FILING">{deadlineKindLabel('FILING', lang)}</option>
        </select>
        <input
          type="text"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder={isKn ? 'ಗಡುವು ವಿವರ (ಉದಾ: Sec. 138 ದೂರು ಕೊನೆಯ ದಿನ)' : 'Deadline note (e.g., Sec. 138 filing last date)'}
          className="sm:col-span-4 rounded-lg bg-navy-950 border border-ivory/15 px-2.5 py-2 text-xs text-ivory"
          required
        />
        <button
          type="submit"
          className="sm:col-span-2 rounded-lg bg-gold-500/20 border border-gold-500/50 text-gold-300 text-xs font-semibold hover:bg-gold-500/30 inline-flex items-center justify-center gap-1"
        >
          <Plus className="w-3.5 h-3.5" />
          {isKn ? 'ಸೇರಿಸಿ' : 'Add'}
        </button>
      </form>

      {evaluatedList.length > 0 && (
        <div className="space-y-2">
          {evaluatedList.map(({ deadline, daysRemaining, status }) => {
            const pillClass =
              status === 'COMPLETED'
                ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200'
                : status === 'OVERDUE'
                  ? 'bg-red-500/25 border-red-400/60 text-red-200'
                  : status === 'URGENT_7D'
                    ? 'bg-amber-500/25 border-amber-400/60 text-amber-200'
                    : 'bg-sky-500/20 border-sky-400/40 text-sky-200';

            const pillText =
              status === 'COMPLETED'
                ? isKn
                  ? 'ಪೂರ್ಣಗೊಂಡಿದೆ'
                  : 'Done'
                : status === 'OVERDUE'
                  ? isKn
                    ? `${Math.abs(daysRemaining)} ದಿನ ಮೀರಿದೆ`
                    : `${Math.abs(daysRemaining)}d overdue`
                  : daysRemaining === 0
                    ? isKn
                      ? 'ಇಂದೇ!'
                      : 'Today!'
                    : isKn
                      ? `${daysRemaining} ದಿನ ಬಾಕಿ`
                      : `${daysRemaining}d left`;

            return (
              <div
                key={deadline.id}
                className="rounded-xl bg-navy-950/70 border border-ivory/10 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <button
                    type="button"
                    onClick={() => onToggleComplete(deadline.id)}
                    className={`shrink-0 ${deadline.completed ? 'text-emerald-400' : 'text-slateMuted hover:text-gold-300'}`}
                    title={isKn ? 'ಪೂರ್ಣಗೊಂಡಿದೆ ಎಂದು ಗುರುತಿಸಿ' : 'Toggle complete'}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                  <div className="min-w-0">
                    <span className="font-mono text-gold-300 mr-2">{deadline.dueDate}</span>
                    <span className={deadline.completed ? 'line-through text-slateMuted' : 'text-ivory/95'}>
                      {deadline.label}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-[10px] text-slateMuted">{deadlineKindLabel(deadline.kind, lang)}</span>
                  <span className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${pillClass}`}>
                    {pillText}
                  </span>
                  <button
                    type="button"
                    onClick={() => onDeleteDeadline(deadline.id)}
                    className="text-red-400/75 hover:text-red-300"
                    aria-label={isKn ? 'ಗಡುವು ಅಳಿಸಿ' : 'Delete deadline'}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// 4. VISUAL TIMELINE SECTION
export function VisualTimelineSection({
  lang,
  caseItem,
  tagLabel
}: {
  lang: Lang;
  caseItem: VaultCase;
  tagLabel: (tag: SourceTag) => string;
}) {
  const isKn = lang === 'kn';
  const [viewMode, setViewMode] = useState<'visual' | 'compact'>('visual');
  const nodes = buildVisualTimelineNodes(caseItem);

  if (nodes.length === 0) {
    return (
      <p className="text-xs text-slateMuted italic">
        {isKn
          ? 'ಇನ್ನೂ ಯಾವುದೇ ಘಟನೆ ಅಥವಾ ಗಡುವು ದಾಖಲಿಸಿಲ್ಲ. ಮೇಲಿನ ಫಾರ್ಮ್ ಮೂಲಕ ಸೇರಿಸಿ.'
          : 'No events or deadlines logged yet. Add entries above to build your visual timeline.'}
      </p>
    );
  }

  const dotColor = (tone: string) => {
    if (tone === 'red') return 'bg-red-400 ring-red-400/30';
    if (tone === 'emerald') return 'bg-emerald-400 ring-emerald-400/30';
    if (tone === 'amber') return 'bg-amber-400 ring-amber-400/30';
    if (tone === 'sky') return 'bg-sky-400 ring-sky-400/30';
    return 'bg-gold-400 ring-gold-400/30';
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] text-slateMuted">
          {isKn ? `ಒಟ್ಟು ${nodes.length} ಕಾಲಾನುಕ್ರಮ ಬಿಂದುಗಳು` : `${nodes.length} chronological milestones`}
        </span>
        <div className="inline-flex rounded-lg bg-navy-950 border border-gold-500/20 p-0.5 text-[11px]">
          <button
            type="button"
            onClick={() => setViewMode('visual')}
            className={`px-2.5 py-1 rounded-md inline-flex items-center gap-1 transition ${
              viewMode === 'visual' ? 'bg-gold-500 text-navy-950 font-bold' : 'text-slateMuted hover:text-ivory'
            }`}
          >
            <Clock className="w-3 h-3" />
            {isKn ? 'ದೃಶ್ಯ ಟೈಮ್‌ಲೈನ್' : 'Visual'}
          </button>
          <button
            type="button"
            onClick={() => setViewMode('compact')}
            className={`px-2.5 py-1 rounded-md inline-flex items-center gap-1 transition ${
              viewMode === 'compact' ? 'bg-gold-500 text-navy-950 font-bold' : 'text-slateMuted hover:text-ivory'
            }`}
          >
            <List className="w-3 h-3" />
            {isKn ? 'ಪಟ್ಟಿ' : 'List'}
          </button>
        </div>
      </div>

      {viewMode === 'visual' ? (
        <div className="relative pl-6 space-y-3 before:content-[''] before:absolute before:left-[9px] before:top-2 before:bottom-2 before:w-0.5 before:bg-gold-500/30">
          {nodes.map((node) => (
            <div key={node.id} className="relative">
              <span
                className={`absolute -left-6 top-3 w-4 h-4 rounded-full ring-4 ${dotColor(node.tone)}`}
              />
              <div className="rounded-xl bg-navy-950/80 border border-ivory/10 px-3.5 py-2.5 space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-gold-300">{node.date}</span>
                  <span className="px-2 py-0.5 rounded-md bg-navy-800 border border-gold-500/25 text-[10px] text-gold-200">
                    {isKn ? node.badgeKn : node.badgeEn}
                    {node.sourceTag ? ` • ${tagLabel(node.sourceTag)}` : ''}
                  </span>
                </div>
                <p className={`text-xs ${node.completed ? 'line-through text-slateMuted' : 'text-ivory/90'}`}>
                  {node.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          {nodes.map((node) => (
            <div
              key={node.id}
              className="rounded-xl bg-navy-950/70 border border-ivory/10 px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 text-xs"
            >
              <div>
                <span className="font-mono text-gold-400 mr-2">{node.date}</span>
                <span className={node.completed ? 'line-through text-slateMuted' : 'text-ivory/90'}>{node.title}</span>
              </div>
              <span className="text-[10px] text-gold-300">{isKn ? node.badgeKn : node.badgeEn}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// 5. MULTI-CASE COMPARISON PANEL
export function MultiCaseComparePanel({
  lang,
  cases,
  onSelectCase,
  onClose
}: {
  lang: Lang;
  cases: VaultCase[];
  onSelectCase: (caseId: string) => void;
  onClose: () => void;
}) {
  const isKn = lang === 'kn';
  const rows = buildCaseComparisonRows(cases);

  return (
    <div className="no-print surface-panel border-gold-400/40 p-5 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm sm:text-base font-bold text-gold-300 flex items-center gap-2">
          <Layers className="w-4 h-4" />
          {isKn ? `ಬಹು-ಕೇಸ್ ಸಿದ್ಧತಾ ಹೋಲಿಕೆ (${rows.length} ಕೇಸ್‌ಗಳು)` : `Multi-Case Readiness Comparison (${rows.length} Cases)`}
        </h3>
        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-lg bg-navy-800 text-slateMuted hover:text-ivory"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-gold-500/25 text-gold-300">
              <th className="py-2 pr-3">{isKn ? 'ಪ್ರಕರಣ' : 'Case'}</th>
              <th className="py-2 px-2">{isKn ? 'ಘಟನೆಗಳು' : 'Events'}</th>
              <th className="py-2 px-2">{isKn ? 'ಸಾಕ್ಷ್ಯ / BSA 63' : 'Evidence / BSA 63'}</th>
              <th className="py-2 px-2">{isKn ? 'SHA-256 ಹ್ಯಾಶ್' : 'SHA-256'}</th>
              <th className="py-2 px-2">{isKn ? 'ಸಿದ್ಧತೆ %' : 'Readiness'}</th>
              <th className="py-2 pl-2">{isKn ? 'ಮುಂದಿನ ಗಡುವು' : 'Next Deadline'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ivory/10">
            {rows.map((r) => (
              <tr key={r.caseId} className="hover:bg-navy-800/50">
                <td className="py-2.5 pr-3">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCase(r.caseId);
                      onClose();
                    }}
                    className="font-semibold text-ivory hover:text-gold-300 text-left"
                  >
                    {r.title}
                  </button>
                  <div className="text-[10px] text-slateMuted">{r.category} • {r.forum}</div>
                </td>
                <td className="py-2.5 px-2 font-mono">{r.timelineCount}</td>
                <td className="py-2.5 px-2 font-mono">
                  {r.evidence.total} ({r.evidence.bsaReady} BSA)
                </td>
                <td className="py-2.5 px-2 font-mono text-emerald-300">{r.evidence.hashed}</td>
                <td className="py-2.5 px-2">
                  <span className="px-2 py-0.5 rounded-full bg-gold-500/15 border border-gold-500/30 text-gold-200 font-semibold">
                    {r.evidence.readinessPercent}%
                  </span>
                </td>
                <td className="py-2.5 pl-2">
                  {r.nextDeadline ? (
                    <span
                      className={
                        r.nextDeadline.status === 'OVERDUE'
                          ? 'text-red-300 font-bold'
                          : r.nextDeadline.status === 'URGENT_7D'
                            ? 'text-amber-300 font-semibold'
                            : 'text-sky-200'
                      }
                    >
                      {r.nextDeadline.deadline.dueDate} ({r.nextDeadline.daysRemaining}d)
                    </span>
                  ) : (
                    <span className="text-slateMuted">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// 6. CLEAN A4 CASE / FOLDER SUMMARY & ADVOCATE HANDOFF PDF DOCUMENT (PRINT-ONLY)
export function CaseSummaryPrintDocument({
  caseItem,
  tagLabel
}: {
  caseItem: VaultCase;
  tagLabel: (tag: SourceTag) => string;
}) {
  const folder = normalizeFolder(caseItem);
  const v3 = asVaultCaseV3(caseItem);
  const tags = getCaseTags(caseItem);
  const deadlines = getCaseDeadlines(caseItem);
  const evidenceV3 = getCaseEvidenceV3(caseItem);
  const files = getFolderFiles(caseItem);
  const notes = getFolderNotes(caseItem);
  const templates = getFolderTemplates(caseItem);
  const readiness = computeEvidenceReadiness(caseItem);
  const generatedIst = formatIstTimestamp();
  const hasCaseMeta = Boolean(
    v3.caseNumber ||
      (caseItem.forum && caseItem.forum.trim()) ||
      folder.opponentName ||
      folder.advocateName ||
      folder.advocatePhone
  );

  return (
    <div className="space-y-4 text-sm text-black">
      {/* Header Banner */}
      <div className="flex items-center justify-between gap-4 border-b-2 border-black pb-3">
        <div className="flex items-center gap-3">
          <img src={BRAND_ASSETS.officialSeal} alt="Official Seal" className="w-12 h-12 rounded-full" />
          <div>
            <h1 className="text-lg font-bold tracking-wide">
              {BRAND.knName} | {BRAND.enName}
            </h1>
            <p className="text-xs font-semibold text-gray-800">
              FOLDER SUMMARY &amp; RECORD BUNDLE (.nyayavault)
            </p>
            <p className="text-[11px] text-gray-600">
              Generated Locally (Offline): {generatedIst}
            </p>
          </div>
        </div>
        <div className="text-right text-[11px] text-gray-700 space-y-0.5">
          <div>
            <strong>Updated:</strong> {caseItem.updatedAt.slice(0, 10)}
          </div>
          {v3.caseNumber && (
            <div>
              <strong>Case / FIR / CNR No.:</strong> {v3.caseNumber}
            </div>
          )}
          <div>
            <strong>Items:</strong> {files.length} files • {notes.length} notes • {templates.length} templates
          </div>
        </div>
      </div>

      {/* Section 1: Folder & Optional Case Metadata */}
      <div className="border border-gray-400 p-3 space-y-2">
        <h2 className="text-base font-bold text-black">{caseItem.title}</h2>
        {hasCaseMeta && (
          <div className="grid grid-cols-2 gap-2 text-xs">
            {v3.caseNumber && (
              <div>
                <strong>Case / FIR / CNR No.:</strong> {v3.caseNumber}
              </div>
            )}
            {caseItem.forum && (
              <div>
                <strong>Court / Police Station:</strong> {caseItem.forum}
              </div>
            )}
            {folder.opponentName && (
              <div>
                <strong>Opponent:</strong> {folder.opponentName}
              </div>
            )}
            {(folder.advocateName || folder.advocatePhone) && (
              <div>
                <strong>Advocate:</strong> {[folder.advocateName, folder.advocatePhone].filter(Boolean).join(' • ')}
              </div>
            )}
          </div>
        )}
        {tags.length > 0 && (
          <div className="text-xs pt-1 border-t border-gray-300">
            <strong>Tags:</strong> {tags.map((t) => `#${t}`).join('  ')}
          </div>
        )}
      </div>

      {/* Section 2: Notes, Reminders & Key Summary */}
      {(notes.length > 0 || caseItem.summary || v3.keyNotes) && (
        <div className="space-y-2">
          <h3 className="font-bold border-b border-gray-500 pb-1 text-xs uppercase tracking-wider">
            1. Notes, Diary &amp; Reminders ({notes.length})
          </h3>
          {caseItem.summary && <p className="text-xs leading-relaxed">{caseItem.summary}</p>}
          {v3.keyNotes && (
            <div className="border-l-2 border-black pl-3 py-1 bg-gray-50 text-xs whitespace-pre-line">
              <strong>Key Notes:</strong>
              {'\n'}
              {v3.keyNotes}
            </div>
          )}
          {notes.length > 0 && (
            <table className="w-full border-collapse border border-gray-400 mt-1 text-xs">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-400 p-1.5 text-left">Date / Due</th>
                  <th className="border border-gray-400 p-1.5 text-left">Note / Diary Entry</th>
                </tr>
              </thead>
              <tbody>
                {notes.map((n) => (
                  <tr key={n.id}>
                    <td className="border border-gray-400 p-1.5 font-mono whitespace-nowrap">
                      {n.dueDate || n.createdAt.slice(0, 10)}
                    </td>
                    <td className="border border-gray-400 p-1.5 whitespace-pre-line">
                      {n.title ? <strong>{n.title}: </strong> : null}
                      {n.content}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* Section 3: Saved Encrypted Files & Digital Evidence (BSA Sec. 63 SHA-256) */}
      {(files.length > 0 || evidenceV3.length > 0) && (
        <div>
          <h3 className="font-bold border-b border-gray-500 pb-1 text-xs uppercase tracking-wider">
            2. Saved Files &amp; Digital Evidence Index (BSA, 2023 Sec. 63 SHA-256 Hash)
          </h3>
          <table className="w-full border-collapse border border-gray-400 mt-2 text-xs">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-400 p-1.5 text-left">#</th>
                <th className="border border-gray-400 p-1.5 text-left">File / Document</th>
                <th className="border border-gray-400 p-1.5 text-left">Size / Date</th>
                <th className="border border-gray-400 p-1.5 text-left">SHA-256 Hash (BSA Sec. 63)</th>
              </tr>
            </thead>
            <tbody>
              {files.map((fl, idx) => (
                <tr key={fl.id}>
                  <td className="border border-gray-400 p-1.5 font-semibold whitespace-nowrap">
                    {idx + 1}
                  </td>
                  <td className="border border-gray-400 p-1.5">{fl.name}</td>
                  <td className="border border-gray-400 p-1.5 whitespace-nowrap">
                    {formatBytes(fl.originalSize)} • {fl.hashComputedAt.slice(0, 10)}
                  </td>
                  <td className="border border-gray-400 p-1.5 font-mono text-[10px] break-all">
                    {fl.sha256}
                  </td>
                </tr>
              ))}
              {evidenceV3
                .filter((ev) => !files.some((fl) => fl.id === ev.id))
                .map((ev, idx) => (
                  <tr key={ev.id}>
                    <td className="border border-gray-400 p-1.5 font-semibold whitespace-nowrap">
                      A{idx + 1}
                    </td>
                    <td className="border border-gray-400 p-1.5">
                      {ev.label}
                      {ev.fileName ? ` [${ev.fileName}]` : ''}
                    </td>
                    <td className="border border-gray-400 p-1.5 whitespace-nowrap">
                      {ev.hasOriginal ? 'Original' : 'Copy'} • {ev.bsa63Ready ? 'BSA 63 Ready' : 'Pending'}
                    </td>
                    <td className="border border-gray-400 p-1.5 font-mono text-[10px] break-all">
                      {ev.sha256 || '—'}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
          {readiness.total > 0 && (
            <p className="text-[10px] text-gray-600 mt-1">
              Evidence Readiness: {readiness.readinessPercent}% ({readiness.total} indexed items)
            </p>
          )}
        </div>
      )}

      {/* Section 4: Reusable Templates */}
      {templates.length > 0 && (
        <div>
          <h3 className="font-bold border-b border-gray-500 pb-1 text-xs uppercase tracking-wider">
            3. Saved Templates &amp; Drafts ({templates.length})
          </h3>
          <div className="space-y-2 mt-2">
            {templates.map((tpl) => (
              <div key={tpl.id} className="border border-gray-300 p-2 text-xs">
                <div className="font-bold">{tpl.title}</div>
                <p className="whitespace-pre-line text-gray-800 mt-0.5">{tpl.body}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Section 5: Deadlines & Chronology (if present) */}
      {deadlines.length > 0 && (
        <div>
          <h3 className="font-bold border-b border-gray-500 pb-1 text-xs uppercase tracking-wider">
            Limitation &amp; Hearing Deadlines
          </h3>
          <table className="w-full border-collapse border border-gray-400 mt-2 text-xs">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-400 p-1.5 text-left">Due Date</th>
                <th className="border border-gray-400 p-1.5 text-left">Type</th>
                <th className="border border-gray-400 p-1.5 text-left">Description</th>
                <th className="border border-gray-400 p-1.5 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {deadlines.map((dl) => {
                const ev = evaluateDeadline(dl);
                return (
                  <tr key={dl.id}>
                    <td className="border border-gray-400 p-1.5 font-mono whitespace-nowrap">{dl.dueDate}</td>
                    <td className="border border-gray-400 p-1.5">{deadlineKindLabel(dl.kind, 'en')}</td>
                    <td className="border border-gray-400 p-1.5">{dl.label}</td>
                    <td className="border border-gray-400 p-1.5 font-semibold">{ev.status}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {caseItem.timeline.length > 0 && (
        <div>
          <h3 className="font-bold border-b border-gray-500 pb-1 text-xs uppercase tracking-wider">
            Chronology of Events ({caseItem.timeline.length})
          </h3>
          <table className="w-full border-collapse border border-gray-400 mt-2 text-xs">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-400 p-1.5 text-left w-8">#</th>
                <th className="border border-gray-400 p-1.5 text-left">Date</th>
                <th className="border border-gray-400 p-1.5 text-left">Event Description</th>
                <th className="border border-gray-400 p-1.5 text-left">Source</th>
              </tr>
            </thead>
            <tbody>
              {caseItem.timeline.map((t, idx) => (
                <tr key={t.id}>
                  <td className="border border-gray-400 p-1.5">{idx + 1}</td>
                  <td className="border border-gray-400 p-1.5 font-mono whitespace-nowrap">{t.eventDate}</td>
                  <td className="border border-gray-400 p-1.5">{t.description}</td>
                  <td className="border border-gray-400 p-1.5 whitespace-nowrap">
                    {tagLabel(t.sourceTag)} (v{t.version})
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Footer Legal & Privacy Notice */}
      <div className="border-t border-gray-400 pt-2 text-[10px] text-gray-700 space-y-1">
        <p className="flex items-center gap-1">
          <ShieldCheck className="w-3 h-3 inline" />
          <strong>Notice (BCI Rule 36 &amp; DPDP Act, 2023):</strong> {BRAND.disclaimerEn}
        </p>
        <p>
          Generated 100% locally inside the user&apos;s browser via NYAYA DEVATE (.nyayavault).
          Electronic evidence admissibility requires the statutory Certificate under Sec. 63(4) &amp; Schedule (Part A &amp; Part B) of the Bharatiya Sakshya Adhiniyam, 2023.
        </p>
      </div>
    </div>
  );
}

export { AlertTriangle, FileText, Hash };