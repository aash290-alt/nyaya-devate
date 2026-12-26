import { useEffect, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  Calendar,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  Eye,
  FileText,
  Image as ImageIcon,
  MoreVertical,
  Paperclip,
  Pencil,
  Phone,
  Pin,
  Plus,
  Printer,
  Scale,
  Share2,
  StickyNote,
  Trash2,
  X
} from 'lucide-react';
import type { Lang } from '../i18n/config';
import type { VaultFolder, VaultFolderFile, VaultFolderNote, VaultFolderTemplate } from './folderModel';
import {
  buildNoteIcsEvent,
  computeNoteCountdown,
  formatBytes,
  getFolderColorMeta,
  getFolderFiles,
  getFolderNotes,
  getFolderTemplates,
  normalizeFolder
} from './folderModel';
import {
  decryptVaultFileToBlob,
  saveBlobToDevice,
  shareOrSaveVaultFile
} from './fileMedia';
import { downloadIcsFile } from '../utils/icsCalendar';
import { getCaseDeadlines, getCaseEvidenceV3 } from './vaultV3';
import { CaseSummaryPrintDocument } from './VaultV3Panels';
import type { SourceTag } from './crypto';

import { loadVaultFileRecord } from './db';

type FolderTab = 'files' | 'notes' | 'templates';

interface FolderDetailViewProps {
  lang: Lang;
  folder: VaultFolder;
  mvk: string;
  busy: boolean;
  hasProPass: boolean;
  tagLabel: (tag: SourceTag) => string;
  onBack: () => void;
  onTogglePin: () => void;
  onOpenRename: () => void;
  onPrintSummary: () => void;
  onDeleteFolder: () => void;
  onAddFile: (file: File) => Promise<void>;
  onDeleteFile: (fileId: string) => Promise<void>;
  onSaveNote: (note: { id?: string; title?: string; content: string; dueDate?: string }) => Promise<void>;
  onDeleteNote: (noteId: string) => Promise<void>;
  onSaveTemplate: (tpl: { id?: string; title: string; body: string }) => Promise<void>;
  onDeleteTemplate: (tplId: string) => Promise<void>;
  onSaveCaseMeta: (meta: {
    caseNumber: string;
    forum: string;
    opponentName: string;
    advocateName: string;
    advocatePhone: string;
  }) => Promise<void>;
  renderAdvancedTools?: () => ReactNode;
  onNotify: (msg: string) => void;
  onError: (msg: string) => void;
}

export function FolderDetailView({
  lang,
  folder: rawFolder,
  mvk,
  busy,
  hasProPass,
  tagLabel,
  onBack,
  onTogglePin,
  onOpenRename,
  onPrintSummary,
  onDeleteFolder,
  onAddFile,
  onDeleteFile,
  onSaveNote,
  onDeleteNote,
  onSaveTemplate,
  onDeleteTemplate,
  onSaveCaseMeta,
  renderAdvancedTools,
  onNotify,
  onError
}: FolderDetailViewProps) {
  const isKn = lang === 'kn';
  const folder = normalizeFolder(rawFolder);
  const colorMeta = getFolderColorMeta(folder.color);
  const files = getFolderFiles(folder);
  const notes = getFolderNotes(folder);
  const templates = getFolderTemplates(folder);
  const legacyEvidence = getCaseEvidenceV3(folder).filter(
    (ev) => !files.some((fl) => fl.id === ev.id)
  );
  const legacyDeadlines = getCaseDeadlines(folder);
  const hasLegacyCaseContent = Boolean(
    folder.summary?.trim() ||
      folder.keyNotes?.trim() ||
      folder.timeline.length > 0 ||
      legacyDeadlines.length > 0
  );

  const [activeTab, setActiveTab] = useState<FolderTab>('files');
  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  // File locker state
  const filePickerRef = useRef<HTMLInputElement | null>(null);
  const [uploadingFile, setUploadingFile] = useState(false);
  const [activeFileActionId, setActiveFileActionId] = useState<string | null>(null);
  const [copiedHashId, setCopiedHashId] = useState<string | null>(null);
  const [previewFile, setPreviewFile] = useState<{
    meta: VaultFolderFile;
    url: string;
    mimeType: string;
  } | null>(null);

  // Notes state
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [noteDueDate, setNoteDueDate] = useState('');

  // Templates state
  const [showTemplateForm, setShowTemplateForm] = useState(false);
  const [editingTplId, setEditingTplId] = useState<string | null>(null);
  const [tplTitle, setTplTitle] = useState('');
  const [tplBody, setTplBody] = useState('');
  const [copiedTplId, setCopiedTplId] = useState<string | null>(null);

  // Optional Collapsible Case / Contact Details (collapsed by default!)
  const [caseSectionOpen, setCaseSectionOpen] = useState(false);
  const [advancedCaseOpen, setAdvancedCaseOpen] = useState(false);
  const [caseNumber, setCaseNumber] = useState(folder.caseNumber ?? '');
  const [forum, setForum] = useState(folder.forum ?? '');
  const [opponentName, setOpponentName] = useState(folder.opponentName ?? '');
  const [advocateName, setAdvocateName] = useState(folder.advocateName ?? '');
  const [advocatePhone, setAdvocatePhone] = useState(folder.advocatePhone ?? '');

  useEffect(() => {
    setCaseNumber(folder.caseNumber ?? '');
    setForum(folder.forum ?? '');
    setOpponentName(folder.opponentName ?? '');
    setAdvocateName(folder.advocateName ?? '');
    setAdvocatePhone(folder.advocatePhone ?? '');
  }, [folder.id, folder.caseNumber, folder.forum, folder.opponentName, folder.advocateName, folder.advocatePhone]);

  useEffect(() => {
    if (!previewFile) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        closePreview();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewFile]);

  useEffect(() => {
    return () => {
      if (previewFile?.url) URL.revokeObjectURL(previewFile.url);
    };
  }, [previewFile]);

  function closePreview() {
    if (previewFile?.url) URL.revokeObjectURL(previewFile.url);
    setPreviewFile(null);
  }

  async function handleFileSelected(e: ChangeEvent<HTMLInputElement>) {
    const picked = e.target.files?.[0];
    if (!picked) return;
    setUploadingFile(true);
    try {
      await onAddFile(picked);
    } finally {
      setUploadingFile(false);
      if (filePickerRef.current) filePickerRef.current.value = '';
    }
  }

  async function decryptFileRecord(fileMeta: VaultFolderFile) {
    const record = await loadVaultFileRecord(fileMeta.id);
    if (!record) {
      throw new Error(
        isKn
          ? 'ಈ ಫೈಲ್‌ನ ಎನ್‌ಕ್ರಿಪ್ಟ್ ಡೇಟಾ ಈ ಸಾಧನದಲ್ಲಿ ಸಿಗಲಿಲ್ಲ.'
          : 'Encrypted file data not found on this device.'
      );
    }
    return decryptVaultFileToBlob(record.envelope, mvk);
  }

  async function handlePreviewFile(fileMeta: VaultFolderFile) {
    setActiveFileActionId(fileMeta.id);
    try {
      const { blob, mimeType } = await decryptFileRecord(fileMeta);
      const url = URL.createObjectURL(blob);
      if (previewFile?.url) URL.revokeObjectURL(previewFile.url);
      setPreviewFile({ meta: fileMeta, url, mimeType });
    } catch (err) {
      onError(
        err instanceof Error
          ? err.message
          : isKn
            ? 'ಫೈಲ್ ತೆರೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.'
            : 'Could not preview file.'
      );
    } finally {
      setActiveFileActionId(null);
    }
  }

  async function handleDownloadFile(fileMeta: VaultFolderFile) {
    setActiveFileActionId(fileMeta.id);
    try {
      const { blob } = await decryptFileRecord(fileMeta);
      saveBlobToDevice(blob, fileMeta.name);
      onNotify(
        isKn ? `“${fileMeta.name}” ಫೋನ್‌ಗೆ ಉಳಿಸಲಾಗಿದೆ.` : `Saved "${fileMeta.name}" to Downloads.`
      );
    } catch (err) {
      onError(
        err instanceof Error
          ? err.message
          : isKn
            ? 'ಫೈಲ್ ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.'
            : 'Could not save file.'
      );
    } finally {
      setActiveFileActionId(null);
    }
  }

  async function handleShareFile(fileMeta: VaultFolderFile) {
    setActiveFileActionId(fileMeta.id);
    try {
      const { blob, mimeType } = await decryptFileRecord(fileMeta);
      const outcome = await shareOrSaveVaultFile(blob, fileMeta.name, mimeType);
      if (outcome === 'downloaded') {
        onNotify(
          isKn
            ? 'ನೇರ ಶೇರ್ ಲಭ್ಯವಿಲ್ಲ — ಫೈಲ್ ಅನ್ನು ಫೋನ್‌ಗೆ ಉಳಿಸಲಾಗಿದೆ.'
            : 'Direct share unavailable — file saved to your device.'
        );
      }
    } catch (err) {
      onError(
        err instanceof Error
          ? err.message
          : isKn
            ? 'ಫೈಲ್ ಶೇರ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.'
            : 'Could not share file.'
      );
    } finally {
      setActiveFileActionId(null);
    }
  }

  async function handleCopyText(text: string, onMark: () => void) {
    try {
      await navigator.clipboard.writeText(text);
      onMark();
    } catch {
      onError(isKn ? 'ಕಾಪಿ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.' : 'Could not copy to clipboard.');
    }
  }

  async function handleNoteSubmit(e: FormEvent) {
    e.preventDefault();
    if (!noteContent.trim()) return;
    await onSaveNote({
      id: editingNoteId ?? undefined,
      title: noteTitle.trim() || undefined,
      content: noteContent.trim(),
      dueDate: noteDueDate.trim() || undefined
    });
    setEditingNoteId(null);
    setNoteTitle('');
    setNoteContent('');
    setNoteDueDate('');
  }

  function startEditNote(note: VaultFolderNote) {
    setEditingNoteId(note.id);
    setNoteTitle(note.title ?? '');
    setNoteContent(note.content);
    setNoteDueDate(note.dueDate ?? '');
  }

  function handleDownloadNoteIcs(note: VaultFolderNote) {
    const ev = buildNoteIcsEvent(folder.title, note);
    if (!ev) return;
    const ok = downloadIcsFile(`nyayavault-${folder.title.slice(0, 24)}-${note.dueDate}`, [ev], lang);
    if (ok) {
      onNotify(
        isKn ? 'ಕ್ಯಾಲೆಂಡರ್ (.ics) ರಿಮೈಂಡರ್ ಡೌನ್‌ಲೋಡ್ ಆಗಿದೆ!' : 'Calendar (.ics) reminder downloaded!'
      );
    }
  }

  async function handleTemplateSubmit(e: FormEvent) {
    e.preventDefault();
    if (!tplTitle.trim() || !tplBody.trim()) return;
    await onSaveTemplate({
      id: editingTplId ?? undefined,
      title: tplTitle.trim(),
      body: tplBody.trim()
    });
    setEditingTplId(null);
    setTplTitle('');
    setTplBody('');
    setShowTemplateForm(false);
  }

  function startEditTemplate(tpl: VaultFolderTemplate) {
    setEditingTplId(tpl.id);
    setTplTitle(tpl.title);
    setTplBody(tpl.body);
    setShowTemplateForm(true);
  }

  async function handleCaseMetaSubmit(e: FormEvent) {
    e.preventDefault();
    await onSaveCaseMeta({
      caseNumber: caseNumber.trim(),
      forum: forum.trim(),
      opponentName: opponentName.trim(),
      advocateName: advocateName.trim(),
      advocatePhone: advocatePhone.trim()
    });
  }

  const sanitizedPhone = advocatePhone.replace(/[^+\d]/g, '');
  const hasCaseMetaFilled = Boolean(
    caseNumber.trim() || forum.trim() || opponentName.trim() || advocateName.trim() || advocatePhone.trim()
  );

  // Sort notes: upcoming/dated notes first, then newest
  const sortedNotes = [...notes].sort((a, b) => {
    if (a.dueDate && !b.dueDate) return -1;
    if (!a.dueDate && b.dueDate) return 1;
    if (a.dueDate && b.dueDate) return a.dueDate.localeCompare(b.dueDate);
    return (b.updatedAt || b.createdAt).localeCompare(a.updatedAt || a.createdAt);
  });

  return (
    <>
      {/* Hidden File Picker for Images (JPG/PNG/WebP) or PDFs */}
      <input
        ref={filePickerRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,application/pdf,.jpg,.jpeg,.png,.webp,.pdf"
        onClick={(e) => {
          e.currentTarget.value = '';
        }}
        onChange={handleFileSelected}
        className="hidden"
      />

      {/* CLEAN STICKY TOP ROW — Strictly ONE ← arrow (SubPageTopBar style) */}
      <header className="subpage-top-bar subpage-top-bar--fullscreen no-print">
        <button
          type="button"
          onClick={onBack}
          className="group inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-semibold transition-colors hover:bg-amber-500/10"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
          <span>{isKn ? 'ಫೋಲ್ಡರ್‌ಗಳು' : 'Folders'}</span>
        </button>

        <div className="min-w-0 flex-1 flex items-center justify-center sm:justify-start gap-2">
          <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${colorMeta.swatchClass}`} />
          <h1 className="min-w-0 truncate text-sm font-bold">{folder.title}</h1>
        </div>

        <div className="relative flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onTogglePin}
            aria-pressed={Boolean(folder.pinned)}
            aria-label={
              folder.pinned
                ? isKn
                  ? 'ಪಿನ್ ತೆಗೆಯಿರಿ'
                  : 'Unpin folder'
                : isKn
                  ? 'ಮೇಲೆ ಪಿನ್ ಮಾಡಿ'
                  : 'Pin folder'
            }
            title={folder.pinned ? (isKn ? 'ಪಿನ್ ಆಗಿದೆ' : 'Pinned') : isKn ? 'ಪಿನ್ ಮಾಡಿ' : 'Pin'}
            className={`min-h-10 min-w-10 inline-flex items-center justify-center rounded-xl transition ${
              folder.pinned
                ? 'bg-gold-500/20 text-gold-300 border border-gold-400/45'
                : 'hover:bg-amber-500/10 text-slateMuted'
            }`}
          >
            <Pin className={`w-4 h-4 ${folder.pinned ? 'fill-current' : ''}`} />
          </button>

          <button
            type="button"
            onClick={() => {
              setMenuOpen((v) => !v);
              setConfirmDelete(false);
            }}
            aria-expanded={menuOpen}
            aria-label={isKn ? 'ಫೋಲ್ಡರ್ ಆಯ್ಕೆಗಳು' : 'Folder options'}
            className="min-h-10 min-w-10 inline-flex items-center justify-center rounded-xl hover:bg-amber-500/10"
          >
            <MoreVertical className="w-4 h-4" />
          </button>

          {menuOpen && (
            <div className="nd-modal-card absolute right-0 top-12 z-40 w-60 max-w-[calc(100vw-24px)] rounded-2xl surface-panel border-gold-500/35 p-1.5 shadow-xl space-y-1">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenRename();
                }}
                className="w-full min-h-10 px-3 py-2 rounded-xl text-left text-xs font-semibold text-ivory hover:bg-navy-800 flex items-center gap-2.5"
              >
                <Pencil className="w-3.5 h-3.5 text-gold-300" />
                {isKn ? 'ಹೆಸರು / ಬಣ್ಣ ಬದಲಿಸಿ' : 'Rename / Color'}
              </button>

              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onPrintSummary();
                }}
                className="w-full min-h-10 px-3 py-2 rounded-xl text-left text-xs font-semibold text-ivory hover:bg-navy-800 flex items-center gap-2.5"
              >
                <Printer className="w-3.5 h-3.5 text-emerald-300" />
                {isKn
                  ? hasProPass ? '1-ಪುಟ ಫೋಲ್ಡರ್ ಸಾರಾಂಶ PDF' : 'ಸಾರಾಂಶ PDF — ₹99 Pro'
                  : hasProPass ? 'Export 1-Page Summary PDF' : 'Summary PDF — ₹99 Pro'}
              </button>

              <div className="border-t border-ivory/10 my-1" />

              {!confirmDelete ? (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="w-full min-h-10 px-3 py-2 rounded-xl text-left text-xs font-semibold text-red-300 hover:bg-red-950/60 flex items-center gap-2.5"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  {isKn ? 'ಫೋಲ್ಡರ್ ಅಳಿಸಿ' : 'Delete Folder'}
                </button>
              ) : (
                <div className="p-2 rounded-xl bg-red-950/50 border border-red-500/40 space-y-2">
                  <p className="text-[11px] text-red-200">
                    {isKn ? 'ಈ ಫೋಲ್ಡರ್ ಮತ್ತು ಎಲ್ಲಾ ಫೈಲ್‌ಗಳನ್ನು ಅಳಿಸಲೇ?' : 'Delete this folder and all its files?'}
                  </p>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        setConfirmDelete(false);
                        onDeleteFolder();
                      }}
                      className="flex-1 min-h-9 rounded-lg bg-red-600 text-white text-xs font-bold"
                    >
                      {isKn ? 'ಹೌದು, ಅಳಿಸಿ' : 'Yes, Delete'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(false)}
                      className="px-2.5 min-h-9 rounded-lg bg-navy-800 text-ivory text-xs"
                    >
                      {isKn ? 'ರದ್ದು' : 'Cancel'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      {/* MAIN FOLDER BODY (NO-PRINT) */}
      <div
        className="no-print w-full max-w-4xl mx-auto min-w-0 space-y-5 pt-2"
        onClick={() => {
          if (menuOpen) setMenuOpen(false);
        }}
      >
        {/* 3 CLEAN SEGMENTED TABS */}
        <div
          role="tablist"
          aria-label={isKn ? 'ಫೋಲ್ಡರ್ ವಿಭಾಗಗಳು' : 'Folder sections'}
          className="grid grid-cols-3 gap-1.5 rounded-2xl bg-navy-900 border border-gold-500/25 p-1"
        >
          {(
            [
              {
                id: 'files',
                icon: Paperclip,
                labelKn: 'ದಾಖಲೆ',
                labelEn: 'Files',
                count: files.length + legacyEvidence.length
              },
              {
                id: 'notes',
                icon: StickyNote,
                labelKn: 'ಟಿಪ್ಪಣಿ',
                labelEn: 'Notes',
                count: notes.length + (hasLegacyCaseContent ? 1 : 0)
              },
              {
                id: 'templates',
                icon: FileText,
                labelKn: 'ಟೆಂಪ್ಲೇಟ್',
                labelEn: 'Templates',
                count: templates.length
              }
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(t.id)}
                className={`min-h-[44px] rounded-xl px-2 py-2 text-xs font-bold inline-flex items-center justify-center gap-1.5 transition ${
                  active
                    ? 'bg-gold-500 text-navy-950 shadow-sm'
                    : 'text-slateMuted hover:text-ivory'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{isKn ? t.labelKn : t.labelEn}</span>
                {t.count > 0 && (
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] leading-none ${
                      active ? 'bg-navy-950/20 text-navy-950' : 'bg-navy-950 text-gold-300'
                    }`}
                  >
                    {t.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* ============================================================
            TAB 1: 📎 ENCRYPTED FILE & PHOTO LOCKER
           ============================================================ */}
        {activeTab === 'files' && (
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-bold text-ivory">
                  {isKn ? 'ಫೋಟೋ / PDF ದಾಖಲೆಗಳು' : 'Encrypted Files & Photos'}
                </h2>
                <p className="text-[11px] text-slateMuted">
                  {isKn
                    ? 'JPG / PNG / WebP (~250KB ಆಟೋ-ಕಂಪ್ರೆಸ್) ಅಥವಾ PDF • SHA-256 + AES-256 ಆಫ್‌ಲೈನ್'
                    : 'JPG / PNG / WebP (~250KB auto-compressed) or PDF • SHA-256 + AES-256 offline'}
                </p>
              </div>
              <button
                type="button"
                disabled={uploadingFile || busy}
                onClick={() => filePickerRef.current?.click()}
                className="btn-gold-luxury inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs disabled:opacity-50"
              >
                <Plus className="w-4 h-4" />
                {uploadingFile
                  ? isKn
                    ? 'ಎನ್‌ಕ್ರಿಪ್ಟ್ ಆಗುತ್ತಿದೆ...'
                    : 'Encrypting...'
                  : isKn
                    ? 'ಫೋಟೋ / PDF ಸೇರಿಸಿ'
                    : 'Add Photo / PDF'}
              </button>
            </div>

            {files.length === 0 ? (
              <div className="surface-panel p-6 text-center space-y-2">
                <Paperclip className="w-7 h-7 text-gold-400/70 mx-auto" />
                <p className="text-xs text-slateMuted">
                  {isKn
                    ? 'ರಸೀದಿಗಳು, ಒಪ್ಪಂದಗಳು, ಫೋಟೋಗಳು ಅಥವಾ PDF ದಾಖಲೆಗಳನ್ನು ಇಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿ ಉಳಿಸಿ.'
                    : 'Store receipts, agreements, photos, or PDF documents securely right here.'}
                </p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-3">
                {files.map((fl) => {
                  const isPdf = fl.mimeType === 'application/pdf';
                  const working = activeFileActionId === fl.id;
                  return (
                    <div
                      key={fl.id}
                      className="surface-panel p-3.5 space-y-3 flex flex-col justify-between min-w-0"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <span
                          className={`w-10 h-10 rounded-xl shrink-0 flex items-center justify-center border ${
                            isPdf
                              ? 'bg-rose-500/15 border-rose-400/35 text-rose-300'
                              : 'bg-emerald-500/15 border-emerald-400/35 text-emerald-300'
                          }`}
                        >
                          {isPdf ? <FileText className="w-5 h-5" /> : <ImageIcon className="w-5 h-5" />}
                        </span>
                        <div className="min-w-0 flex-1 space-y-0.5">
                          <div className="text-xs font-bold text-ivory truncate" title={fl.name}>
                            {fl.name}
                          </div>
                          <div className="text-[11px] text-slateMuted flex flex-wrap items-center gap-1.5">
                            <span>{formatBytes(fl.storedSize)}</span>
                            <span>•</span>
                            <span>{fl.createdAt.slice(0, 10)}</span>
                            {fl.compressed && (
                              <span className="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 text-[10px] font-semibold">
                                {isKn ? 'ಲೈಟ್' : 'Light'}
                              </span>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              void handleCopyText(fl.sha256, () => {
                                setCopiedHashId(fl.id);
                                window.setTimeout(() => setCopiedHashId(null), 1800);
                              })
                            }
                            className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-300/90 hover:underline pt-0.5"
                            title={fl.sha256}
                          >
                            {copiedHashId === fl.id ? (
                              <>
                                <Check className="w-3 h-3" />
                                {isKn ? 'SHA-256 ಕಾಪಿ ಆಯಿತು' : 'SHA-256 copied'}
                              </>
                            ) : (
                              <>
                                <span>BSA 63 SHA-256: {fl.sha256.slice(0, 12)}…</span>
                                <Copy className="w-2.5 h-2.5" />
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      {/* 4 Required Actions: Preview, Save to Phone, Share, Delete */}
                      <div className="grid grid-cols-4 gap-1.5 pt-1 border-t border-ivory/10">
                        <button
                          type="button"
                          disabled={working}
                          onClick={() => void handlePreviewFile(fl)}
                          className="min-h-10 rounded-xl bg-navy-800 hover:bg-navy-700 border border-ivory/10 px-2 py-1.5 text-[11px] font-semibold text-ivory inline-flex items-center justify-center gap-1 disabled:opacity-50"
                        >
                          <Eye className="w-3.5 h-3.5 text-gold-300 shrink-0" />
                          <span className="truncate">{isKn ? 'ನೋಡಿ' : 'View'}</span>
                        </button>

                        <button
                          type="button"
                          disabled={working}
                          onClick={() => void handleDownloadFile(fl)}
                          className="min-h-10 col-span-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/35 px-2 py-1.5 text-[11px] font-bold text-emerald-200 inline-flex items-center justify-center gap-1 disabled:opacity-50"
                        >
                          <Download className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">{isKn ? 'ಫೋನ್‌ಗೆ ಉಳಿಸಿ' : 'Save'}</span>
                        </button>

                        <div className="flex gap-1">
                          <button
                            type="button"
                            disabled={working}
                            onClick={() => void handleShareFile(fl)}
                            aria-label={isKn ? 'ಶೇರ್' : 'Share'}
                            title={isKn ? 'ಶೇರ್' : 'Share'}
                            className="min-h-10 flex-1 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/35 text-sky-200 inline-flex items-center justify-center disabled:opacity-50"
                          >
                            <Share2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={working}
                            onClick={() => void onDeleteFile(fl.id)}
                            aria-label={isKn ? 'ಅಳಿಸಿ' : 'Delete file'}
                            title={isKn ? 'ಅಳಿಸಿ' : 'Delete'}
                            className="min-h-10 w-9 shrink-0 rounded-xl bg-red-950/60 hover:bg-red-900/70 border border-red-500/35 text-red-300 inline-flex items-center justify-center disabled:opacity-50"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Seamless Legacy Evidence Index (from older cases/backups) */}
            {legacyEvidence.length > 0 && (
              <div className="surface-card p-3.5 space-y-2">
                <h3 className="text-xs font-bold text-gold-300">
                  {isKn ? 'ದಾಖಲೆ ಸೂಚ್ಯಂಕ (ಹಿಂದಿನ ಕೇಸ್ ದಾಖಲೆಗಳು)' : 'Indexed Evidence Records (Migrated)'}
                </h3>
                <div className="space-y-1.5">
                  {legacyEvidence.map((ev, idx) => (
                    <div
                      key={ev.id}
                      className="rounded-xl bg-navy-950/70 border border-ivory/10 px-3 py-2 text-xs space-y-0.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-ivory">
                          {idx + 1}. {ev.label}
                        </span>
                        <span className="text-[10px] text-emerald-300">
                          {ev.hasOriginal ? (isKn ? 'ಮೂಲ ಪ್ರತಿ' : 'Original') : isKn ? 'ನಕಲು' : 'Copy'}
                          {ev.bsa63Ready ? ' • BSA 63' : ''}
                        </span>
                      </div>
                      {ev.sha256 && (
                        <div className="text-[10px] font-mono text-emerald-300/80 break-all">
                          SHA-256: {ev.sha256}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* ============================================================
            TAB 2: 📝 NOTES, DIARY & REMINDERS
           ============================================================ */}
        {activeTab === 'notes' && (
          <section className="space-y-4">
            <form onSubmit={handleNoteSubmit} className="surface-panel p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-bold text-gold-300">
                  {editingNoteId
                    ? isKn
                      ? 'ಟಿಪ್ಪಣಿ ತಿದ್ದುಪಡಿ'
                      : 'Edit Note'
                    : isKn
                      ? 'ಹೊಸ ಟಿಪ್ಪಣಿ / ದಿನಾಂಕ ಸೇರಿಸಿ'
                      : 'Add Note / Reminder'}
                </h2>
                {editingNoteId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingNoteId(null);
                      setNoteTitle('');
                      setNoteContent('');
                      setNoteDueDate('');
                    }}
                    className="text-xs text-slateMuted hover:text-ivory"
                  >
                    {isKn ? 'ರದ್ದು' : 'Cancel'}
                  </button>
                )}
              </div>

              <textarea
                rows={3}
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
                placeholder={
                  isKn
                    ? 'ಟಿಪ್ಪಣಿ, ಡೈರಿ ವಿವರ ಅಥವಾ ಮುಂದಿನ ದಿನಾಂಕದ ಜ್ಞಾಪನೆ ಬರೆಯಿರಿ...'
                    : 'Write a quick note, diary entry, or reminder...'
                }
                className="surface-input text-xs"
                required
              />

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                <input
                  type="text"
                  value={noteTitle}
                  onChange={(e) => setNoteTitle(e.target.value)}
                  placeholder={isKn ? 'ಶೀರ್ಷಿಕೆ (ಐಚ್ಛಿಕ)' : 'Short title (optional)'}
                  className="surface-input sm:col-span-5 text-xs"
                />
                <div className="sm:col-span-4 relative">
                  <input
                    type="date"
                    value={noteDueDate}
                    onChange={(e) => setNoteDueDate(e.target.value)}
                    aria-label={isKn ? 'ದಿನಾಂಕ / ಗಡುವು (ಐಚ್ಛಿಕ)' : 'Date / deadline (optional)'}
                    className="surface-input text-xs"
                  />
                </div>
                <button
                  type="submit"
                  disabled={busy}
                  className="btn-gold-luxury sm:col-span-3 rounded-xl px-4 py-2 text-xs inline-flex items-center justify-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  {editingNoteId
                    ? isKn
                      ? 'ನವೀಕರಿಸಿ'
                      : 'Update'
                    : isKn
                      ? 'ಉಳಿಸಿ'
                      : 'Save'}
                </button>
              </div>
            </form>

            {sortedNotes.length === 0 && !hasLegacyCaseContent ? (
              <div className="surface-panel p-6 text-center space-y-1.5">
                <StickyNote className="w-7 h-7 text-gold-400/70 mx-auto" />
                <p className="text-xs text-slateMuted">
                  {isKn
                    ? 'ದಿನಾಂಕ ಸೇರಿಸಿದರೆ "ಇನ್ನು X ದಿನ" ಎಣಿಕೆ ಮತ್ತು 1-ಟ್ಯಾಪ್ ಕ್ಯಾಲೆಂಡರ್ (.ics) ಸಿಗುತ್ತದೆ.'
                    : 'Add an optional date to get a live countdown pill and 1-tap offline calendar (.ics) reminder.'}
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {sortedNotes.map((n) => {
                  const countdown = n.dueDate ? computeNoteCountdown(n.dueDate) : null;
                  const pillTone =
                    countdown?.tone === 'overdue'
                      ? 'bg-red-500/20 border-red-400/50 text-red-200'
                      : countdown?.tone === 'today' || countdown?.tone === 'urgent'
                        ? 'bg-amber-500/20 border-amber-400/50 text-amber-200'
                        : 'bg-emerald-500/15 border-emerald-400/40 text-emerald-200';

                  return (
                    <div key={n.id} className="surface-panel p-3.5 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0 space-y-1">
                          {n.title && (
                            <h3 className="text-xs font-bold text-gold-300">{n.title}</h3>
                          )}
                          <p className="text-xs text-ivory/95 whitespace-pre-line leading-relaxed">
                            {n.content}
                          </p>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => startEditNote(n)}
                            aria-label={isKn ? 'ತಿದ್ದುಪಡಿ' : 'Edit note'}
                            className="min-h-9 min-w-9 rounded-lg bg-navy-800 text-slateMuted hover:text-gold-300 inline-flex items-center justify-center"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => void onDeleteNote(n.id)}
                            aria-label={isKn ? 'ಅಳಿಸಿ' : 'Delete note'}
                            className="min-h-9 min-w-9 rounded-lg bg-red-950/50 text-red-300 hover:bg-red-900/60 inline-flex items-center justify-center"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-ivory/10">
                        <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                          {n.dueDate ? (
                            <>
                              <span className="font-mono text-gold-300">{n.dueDate}</span>
                              {countdown && (
                                <span
                                  className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${pillTone}`}
                                >
                                  {isKn ? countdown.labelKn : countdown.labelEn}
                                </span>
                              )}
                            </>
                          ) : (
                            <span className="text-slateMuted">{n.createdAt.slice(0, 10)}</span>
                          )}
                        </div>

                        {n.dueDate && (
                          <button
                            type="button"
                            onClick={() => handleDownloadNoteIcs(n)}
                            className="min-h-9 inline-flex items-center gap-1.5 rounded-xl bg-sky-500/15 border border-sky-400/40 px-2.5 py-1 text-[11px] font-bold text-sky-200 hover:bg-sky-500/25"
                          >
                            <Calendar className="w-3.5 h-3.5" />
                            {isKn ? 'ಕ್ಯಾಲೆಂಡರ್ (.ics)' : 'Calendar (.ics)'}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}

                {/* Migrated Legacy Case Summary / Key Notes / Timeline preview */}
                {hasLegacyCaseContent && (
                  <div className="surface-card p-3.5 space-y-2">
                    <div className="text-xs font-bold text-gold-300">
                      {isKn ? 'ಹಿಂದಿನ ಕೇಸ್ ಟಿಪ್ಪಣಿ & ಕಾಲಾನುಕ್ರಮ' : 'Migrated Case Notes & Timeline'}
                    </div>
                    {folder.summary?.trim() && (
                      <p className="text-xs text-ivory/90 whitespace-pre-line">{folder.summary}</p>
                    )}
                    {folder.keyNotes?.trim() && (
                      <p className="text-xs text-ivory/85 whitespace-pre-line border-l-2 border-gold-400/50 pl-2.5">
                        {folder.keyNotes}
                      </p>
                    )}
                    {folder.timeline.length > 0 && (
                      <div className="space-y-1 pt-1">
                        {folder.timeline.map((ev) => (
                          <div key={ev.id} className="text-[11px] text-ivory/85">
                            <span className="font-mono text-gold-300 mr-1.5">{ev.eventDate}</span>
                            {ev.description}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </section>
        )}

        {/* ============================================================
            TAB 3: 📄 REUSABLE DRAFTS & TEMPLATES
           ============================================================ */}
        {activeTab === 'templates' && (
          <section className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-bold text-ivory">
                  {isKn ? 'ನನ್ನ ಟೆಂಪ್ಲೇಟ್‌ಗಳು & ಕರಡುಗಳು' : 'Reusable Drafts & Templates'}
                </h2>
                <p className="text-[11px] text-slateMuted">
                  {isKn
                    ? 'ನೋಟಿಸ್ ಕರಡು, ಕ್ಲಾಸ್ ಅಥವಾ ಉತ್ತರಗಳನ್ನು ಸೇವ್ ಮಾಡಿ — 1-ಟ್ಯಾಪ್ ಕಾಪಿ'
                    : 'Save notice drafts, clauses, or replies — copy in 1 tap'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEditingTplId(null);
                  setTplTitle('');
                  setTplBody('');
                  setShowTemplateForm((v) => !v);
                }}
                className="btn-gold-luxury inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs"
              >
                <Plus className="w-4 h-4" />
                {isKn ? 'ಹೊಸ ಟೆಂಪ್ಲೇಟ್' : 'New Template'}
              </button>
            </div>

            {showTemplateForm && (
              <form onSubmit={handleTemplateSubmit} className="surface-panel p-4 space-y-3">
                <input
                  type="text"
                  value={tplTitle}
                  onChange={(e) => setTplTitle(e.target.value)}
                  placeholder={
                    isKn
                      ? 'ಟೆಂಪ್ಲೇಟ್ ಹೆಸರು (ಉದಾ: ಬಾಡಿಗೆ ಠೇವಣಿ ನೋಟಿಸ್ ಕರಡು)'
                      : 'Template title (e.g., Standard Legal Notice Clause)'
                  }
                  className="surface-input text-xs"
                  required
                />
                <textarea
                  rows={5}
                  value={tplBody}
                  onChange={(e) => setTplBody(e.target.value)}
                  placeholder={isKn ? 'ಟೆಂಪ್ಲೇಟ್ ಪಠ್ಯ ಇಲ್ಲಿ ಬರೆಯಿರಿ ಅಥವಾ ಪೇಸ್ಟ್ ಮಾಡಿ...' : 'Write or paste reusable draft text...'}
                  className="surface-input text-xs"
                  required
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    disabled={busy}
                    className="btn-gold-luxury flex-1 rounded-xl px-4 py-2 text-xs"
                  >
                    {editingTplId
                      ? isKn
                        ? 'ಟೆಂಪ್ಲೇಟ್ ನವೀಕರಿಸಿ'
                        : 'Update Template'
                      : isKn
                        ? 'ಟೆಂಪ್ಲೇಟ್ ಉಳಿಸಿ'
                        : 'Save Template'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowTemplateForm(false);
                      setEditingTplId(null);
                    }}
                    className="min-h-11 rounded-xl border border-ivory/15 px-4 text-xs text-slateMuted hover:text-ivory"
                  >
                    {isKn ? 'ರದ್ದು' : 'Cancel'}
                  </button>
                </div>
              </form>
            )}

            {templates.length === 0 ? (
              <div className="surface-panel p-6 text-center space-y-1.5">
                <FileText className="w-7 h-7 text-gold-400/70 mx-auto" />
                <p className="text-xs text-slateMuted">
                  {isKn
                    ? 'ಪದೇ ಪದೇ ಬಳಸುವ ನೋಟಿಸ್, ಉತ್ತರ ಅಥವಾ ಅರ್ಜಿ ಟೆಂಪ್ಲೇಟ್‌ಗಳನ್ನು ಇಲ್ಲಿ ಸಂಗ್ರಹಿಸಿ.'
                    : 'Save frequently used notices, clauses, or standard replies here.'}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {templates.map((tpl) => {
                  const isCopied = copiedTplId === tpl.id;
                  return (
                    <div key={tpl.id} className="surface-panel p-4 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-xs sm:text-sm font-bold text-gold-300">{tpl.title}</h3>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              void handleCopyText(tpl.body, () => {
                                setCopiedTplId(tpl.id);
                                window.setTimeout(() => setCopiedTplId(null), 1800);
                              })
                            }
                            className="min-h-9 inline-flex items-center gap-1.5 rounded-xl bg-emerald-500/20 border border-emerald-400/45 px-3 py-1.5 text-xs font-bold text-emerald-200 hover:bg-emerald-500/30"
                          >
                            {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                            {isCopied
                              ? isKn
                                ? 'ಕಾಪಿ ಆಯಿತು!'
                                : 'Copied!'
                              : isKn
                                ? 'ಕಾಪಿ'
                                : 'Copy'}
                          </button>
                          <button
                            type="button"
                            onClick={() => startEditTemplate(tpl)}
                            aria-label={isKn ? 'ತಿದ್ದುಪಡಿ' : 'Edit template'}
                            className="min-h-9 min-w-9 rounded-xl bg-navy-800 text-slateMuted hover:text-gold-300 inline-flex items-center justify-center"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => void onDeleteTemplate(tpl.id)}
                            aria-label={isKn ? 'ಅಳಿಸಿ' : 'Delete template'}
                            className="min-h-9 min-w-9 rounded-xl bg-red-950/50 text-red-300 hover:bg-red-900/60 inline-flex items-center justify-center"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      <p className="text-xs text-ivory/85 whitespace-pre-line leading-relaxed max-h-48 overflow-y-auto rounded-xl bg-navy-950/60 border border-ivory/10 p-3">
                        {tpl.body}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* ============================================================
            SECTION 4: ⚖️ OPTIONAL COLLAPSIBLE CASE / CONTACT DETAILS
            (Collapsed by default so non-litigation folders stay clean)
           ============================================================ */}
        <section className="surface-panel overflow-hidden">
          <button
            type="button"
            aria-expanded={caseSectionOpen}
            onClick={() => setCaseSectionOpen((v) => !v)}
            className="w-full min-h-[54px] px-4 py-3 flex items-center justify-between gap-2 text-left hover:bg-navy-800/40 transition"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <Scale className="w-4 h-4 text-gold-400 shrink-0" />
              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-bold text-ivory truncate">
                  {isKn ? 'ಕೇಸ್ / ಸಂಪರ್ಕ ವಿವರ — ಐಚ್ಛಿಕ' : 'Case / Contact Details — Optional'}
                </div>
                {hasCaseMetaFilled && !caseSectionOpen && (
                  <div className="text-[11px] text-gold-300 truncate">
                    {[caseNumber, forum, advocateName].filter(Boolean).join(' • ')}
                  </div>
                )}
              </div>
            </div>
            {caseSectionOpen ? (
              <ChevronUp className="w-4 h-4 text-slateMuted shrink-0" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slateMuted shrink-0" />
            )}
          </button>

          {caseSectionOpen && (
            <div className="px-4 pb-4 pt-2 border-t border-ivory/10 space-y-4 collapsible-reveal">
              <form onSubmit={handleCaseMetaSubmit} className="space-y-3">
                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-slateMuted">
                      {isKn ? 'ಕೇಸ್ / FIR / CNR ಸಂಖ್ಯೆ' : 'Case / FIR / CNR Number'}
                    </label>
                    <input
                      type="text"
                      value={caseNumber}
                      onChange={(e) => setCaseNumber(e.target.value)}
                      placeholder={isKn ? 'ಉದಾ: KABG010012342026 / FIR 45/2026' : 'e.g., KABG010012342026 / OS 101/2026'}
                      className="surface-input text-xs"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-slateMuted">
                      {isKn ? 'ಕೋರ್ಟ್ / ಪೊಲೀಸ್ ಠಾಣೆ' : 'Court / Police Station'}
                    </label>
                    <input
                      type="text"
                      value={forum}
                      onChange={(e) => setForum(e.target.value)}
                      placeholder={isKn ? 'ಉದಾ: ಬೆಂಗಳೂರು ಸಿವಿಲ್ ಕೋರ್ಟ್ / J.P. ನಗರ ಠಾಣೆ' : 'e.g., City Civil Court / Police Station'}
                      className="surface-input text-xs"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-slateMuted">
                      {isKn ? 'ಎದುರಾಳಿ ಹೆಸರು' : 'Opponent Name'}
                    </label>
                    <input
                      type="text"
                      value={opponentName}
                      onChange={(e) => setOpponentName(e.target.value)}
                      placeholder={isKn ? 'ಎದುರಾಳಿ / ಪ್ರತಿವಾದಿ ಹೆಸರು' : 'Opposite party / respondent name'}
                      className="surface-input text-xs"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-slateMuted">
                      {isKn ? 'ವಕೀಲರ ಹೆಸರು' : 'Advocate Name'}
                    </label>
                    <input
                      type="text"
                      value={advocateName}
                      onChange={(e) => setAdvocateName(e.target.value)}
                      placeholder={isKn ? 'ನಿಮ್ಮ ವಕೀಲರ ಹೆಸರು' : 'Your advocate name'}
                      className="surface-input text-xs"
                    />
                  </div>

                  <div className="space-y-1 sm:col-span-2">
                    <label className="text-[11px] font-semibold text-slateMuted">
                      {isKn ? 'ವಕೀಲರ ಫೋನ್ ಸಂಖ್ಯೆ' : 'Advocate Phone'}
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="tel"
                        value={advocatePhone}
                        onChange={(e) => setAdvocatePhone(e.target.value)}
                        placeholder={isKn ? '+91 98XXXXXXXX' : '+91 98XXXXXXXX'}
                        className="surface-input text-xs flex-1"
                      />
                      {sanitizedPhone.length >= 7 && (
                        <a
                          href={`tel:${sanitizedPhone}`}
                          className="min-h-11 shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-emerald-500/20 border border-emerald-400/45 px-3.5 text-xs font-bold text-emerald-200 hover:bg-emerald-500/30"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          {isKn ? 'ಕರೆ ಮಾಡಿ' : 'Call'}
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={busy}
                  className="btn-gold-luxury rounded-xl px-4 py-2 text-xs"
                >
                  {isKn ? 'ವಿವರ ಉಳಿಸಿ' : 'Save Details'}
                </button>
              </form>

              {/* Secondary Advanced Case Tools (Tags, Deadlines, Visual Timeline, Version History) */}
              {renderAdvancedTools && (
                <div className="pt-2 border-t border-ivory/10">
                  <button
                    type="button"
                    onClick={() => setAdvancedCaseOpen((v) => !v)}
                    className="text-xs font-semibold text-gold-300 hover:underline inline-flex items-center gap-1"
                  >
                    {advancedCaseOpen
                      ? isKn
                        ? '− ಟ್ಯಾಗ್, ಗಡುವು, ಟೈಮ್‌ಲೈನ್ & ಆವೃತ್ತಿ ಇತಿಹಾಸ ಮರೆಮಾಡಿ'
                        : '− Hide Tags, Deadlines, Timeline & Version History'
                      : isKn
                        ? '+ ಟ್ಯಾಗ್, ಗಡುವು, ದೃಶ್ಯ ಟೈಮ್‌ಲೈನ್ & ಆವೃತ್ತಿ ಇತಿಹಾಸ'
                        : '+ Tags, Deadlines, Visual Timeline & Version History'}
                  </button>

                  {advancedCaseOpen && (
                    <div className="mt-3 space-y-4">{renderAdvancedTools()}</div>
                  )}
                </div>
              )}
            </div>
          )}
        </section>
      </div>

      {/* FILE PREVIEW MODAL */}
      {previewFile &&
        (() => {
          const modal = (
            <div
              role="dialog"
              aria-modal="true"
              aria-label={previewFile.meta.name}
              onClick={(e) => {
                if (e.target === e.currentTarget) closePreview();
              }}
              className="no-print nd-modal-backdrop fixed inset-0 z-[10035] flex items-center justify-center p-3 sm:p-6"
            >
              <div className="nd-modal-card surface-panel w-[calc(100vw-24px)] max-w-3xl max-h-[88dvh] flex flex-col overflow-hidden rounded-2xl">
                <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-ivory/10">
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-bold text-ivory truncate">
                      {previewFile.meta.name}
                    </div>
                    <div className="text-[10px] font-mono text-emerald-300 truncate">
                      SHA-256: {previewFile.meta.sha256}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => void handleDownloadFile(previewFile.meta)}
                      className="min-h-9 px-3 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-xs font-bold text-emerald-200 inline-flex items-center gap-1"
                    >
                      <Download className="w-3.5 h-3.5" />
                      {isKn ? 'ಉಳಿಸಿ' : 'Save'}
                    </button>
                    <button
                      type="button"
                      onClick={closePreview}
                      aria-label={isKn ? 'ಮುಚ್ಚಿ' : 'Close preview'}
                      className="min-h-9 min-w-9 rounded-xl bg-navy-800 text-slateMuted hover:text-ivory inline-flex items-center justify-center"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="flex-1 overflow-auto p-4 flex items-center justify-center bg-navy-950/50">
                  {previewFile.mimeType === 'application/pdf' ? (
                    <div className="w-full space-y-3">
                      <iframe
                        src={previewFile.url}
                        title={previewFile.meta.name}
                        className="w-full h-[65dvh] rounded-xl bg-white border border-ivory/15"
                      />
                      <div className="text-center">
                        <a
                          href={previewFile.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-300 hover:underline"
                        >
                          {isKn ? 'ಹೊಸ ಟ್ಯಾಬ್‌ನಲ್ಲಿ PDF ತೆರೆಯಿರಿ' : 'Open PDF in new tab'}
                        </a>
                      </div>
                    </div>
                  ) : (
                    <img
                      src={previewFile.url}
                      alt={previewFile.meta.name}
                      className="max-w-full max-h-[70dvh] object-contain rounded-xl"
                    />
                  )}
                </div>
              </div>
            </div>
          );
          return typeof document !== 'undefined' ? createPortal(modal, document.body) : modal;
        })()}

      {/* PRINT-ONLY 1-PAGE FOLDER SUMMARY PDF (renders cleanly when inside FullScreenSpokeView) */}
      {hasProPass && (
        <div className="hidden print:block p-6 text-black bg-white">
          <CaseSummaryPrintDocument caseItem={folder} tagLabel={tagLabel} />
        </div>
      )}
    </>
  );
}
