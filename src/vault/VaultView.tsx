import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import {
  Folder,
  FolderPlus,
  Lock,
  Pin,
  Search,
  Settings,
  Upload,
  X
} from 'lucide-react';
import type { Lang } from '../i18n/config';
import { useNyayaHistoryValue } from '../hooks/useNyayaHistoryValue';
import { useProPassEntitlement } from '../hooks/useProPassEntitlement';
import { useDialogAccessibility } from '../hooks/useDialogAccessibility';
import { FullScreenSpokeView } from '../components/FullScreenSpokeView';
import { clearVaultPinLockout, VaultPinLock } from '../components/VaultPinLock';
import { recordVaultVersionTransition, buildRestoredVaultPayload } from './caseVersioning';
import { CaseVersionPanel } from './CaseVersionPanel';
import {
  createPassphraseProtectedBackup,
  createPinVaultBundle,
  rewrapBundleWithPin,
  sha256Hex,
  unlockWithPassphrase,
  unlockWithPin,
  unlockWithVaultKey,
  updateVaultData,
  validateVaultBundle,
  wrapVaultKeyWithPin,
  type SourceTag,
  type VaultBundle,
  type VaultCase,
  type VaultPayload
} from './crypto';
import {
  clearAllVaultFileRecords,
  deleteStoredVault,
  deleteStoredVaultBiometric,
  deleteStoredVaultPin,
  deleteVaultFileRecord,
  deleteVaultFilesForFolder,
  loadAllVaultFileRecords,
  loadStoredVault,
  loadStoredVaultBiometric,
  loadStoredVaultPin,
  markVaultBackedUp,
  saveStoredVault,
  saveStoredVaultBiometric,
  saveStoredVaultPin,
  saveVaultFileRecord,
  type StoredVaultPinRecord
} from './db';
import {
  createBiometricUnlockRecord,
  isPlatformAuthenticatorAvailable,
  unlockWithBiometricRecord
} from './biometric';
import {
  asVaultCaseV3,
  collectVaultAlerts,
  getCaseDeadlines,
  getCaseTags,
  toggleCaseTag,
  type CaseDeadline,
  type CaseDeadlineKind,
  type EvidenceItemV3,
  type VaultCaseV3
} from './vaultV3';
import {
  CaseDeadlinesManager,
  CaseSummaryPrintDocument,
  CaseTagsEditor,
  MultiCaseComparePanel,
  VaultAlertsBanner,
  VisualTimelineSection
} from './VaultV3Panels';
import {
  createNewFolderRecord,
  FOLDER_COLORS,
  getFolderColorMeta,
  getFolderCounts,
  getFolderFiles,
  getFolderNotes,
  getFolderTemplates,
  hasUnsavedBackupChanges,
  normalizeFolder,
  searchFolders,
  STARTER_FOLDER_CHIPS,
  type FolderColor,
  type VaultFolder,
  type VaultFolderNote,
  type VaultFolderTemplate
} from './folderModel';
import { processAndEncryptVaultFile } from './fileMedia';
import { requestProPassView } from '../navigationHistory';
import { VaultSettingsDrawer } from './VaultSettingsDrawer';
import { FolderDetailView } from './FolderDetailView';

interface VaultViewProps {
  lang: Lang;
}

const IDLE_LOCK_MS = 3 * 60 * 1000;
const BACKGROUND_LOCK_MS = 15 * 1000;

export function VaultView({ lang }: VaultViewProps) {
  const isKn = lang === 'kn';
  const hasProPass = useProPassEntitlement();

  const [loading, setLoading] = useState(true);
  const [bundle, setBundle] = useState<VaultBundle | null>(null);
  const [storedPin, setStoredPin] = useState<StoredVaultPinRecord | null>(null);
  const [biometricEnabled, setBiometricEnabled] = useState(false);
  const [biometricAvailable, setBiometricAvailable] = useState(false);
  const [lastBackupAt, setLastBackupAt] = useState<string | null>(null);

  const [mvk, setMvk] = useState<string | null>(null);
  const [payload, setPayload] = useState<VaultPayload | null>(null);
  const [selectedFolderId, setSelectedFolderId, backToFolders] = useNyayaHistoryValue<string>(
    'vaultCaseId',
    null
  );

  // Unlock fallback only for imported legacy passphrase backups
  const [useLegacyPassword, setUseLegacyPassword] = useState(false);
  const [legacyPassword, setLegacyPassword] = useState('');

  // Settings drawer, Change PIN modal, Compare panel & Backup nudge
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [changePinOpen, setChangePinOpen] = useState(false);
  const [showCompare, setShowCompare] = useState(false);
  const [backupNudgeDismissed, setBackupNudgeDismissed] = useState(false);
  const [biometricBusy, setBiometricBusy] = useState(false);

  // Universal Search
  const [searchQuery, setSearchQuery] = useState('');

  // Create / Rename Folder Modal
  const [folderModal, setFolderModal] = useState<{
    mode: 'create' | 'rename';
    folderId?: string;
    name: string;
    color: FolderColor;
  } | null>(null);
  const folderModalRef = useRef<HTMLDivElement>(null);

  // Advanced timeline inputs inside optional Case Tools
  const [advEventDate, setAdvEventDate] = useState('');
  const [advEventDesc, setAdvEventDesc] = useState('');
  const [advEventTag, setAdvEventTag] = useState<SourceTag>('USER_STATEMENT');

  // Print target (Folder Summary PDF)
  const [printFolder, setPrintFolder] = useState<VaultCase | null>(null);

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const idleTimerRef = useRef<number | null>(null);
  const visibilityTimerRef = useRef<number | null>(null);
  const importInputRef = useRef<HTMLInputElement | null>(null);

  useDialogAccessibility(Boolean(folderModal), folderModalRef, () => setFolderModal(null));

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const stored = await loadStoredVault();
        const pin = await loadStoredVaultPin();
        const biometric = await loadStoredVaultBiometric();
        const biometricSupport = await isPlatformAuthenticatorAvailable();
        if (active && stored) {
          setBundle(stored.bundle);
          setLastBackupAt(stored.lastBackupAt);
        }
        if (active) {
          setStoredPin(pin ?? null);
          setBiometricEnabled(Boolean(biometric));
          setBiometricAvailable(biometricSupport);
        }
      } catch {
        if (active) {
          setError(isKn ? 'ಸ್ಥಳೀಯ ಸ್ಟೋರೇಜ್ ಓದಲಾಗಲಿಲ್ಲ.' : 'Could not read local storage.');
        }
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [isKn]);

  // Auto-lock after 3 minutes idle or 15 seconds in background
  useEffect(() => {
    if (!mvk) return;
    const resetTimer = () => {
      if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
      idleTimerRef.current = window.setTimeout(() => {
        clearUnlockedVault(
          isKn
            ? '3 ನಿಮಿಷ ನಿಷ್ಕ್ರಿಯವಾಗಿದ್ದರಿಂದ ವಾಲ್ಟ್ ಸ್ವಯಂ ಲಾಕ್ ಆಗಿದೆ.'
            : 'Vault auto-locked after 3 minutes of inactivity.'
        );
      }, IDLE_LOCK_MS);
    };
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        if (visibilityTimerRef.current) window.clearTimeout(visibilityTimerRef.current);
        visibilityTimerRef.current = window.setTimeout(() => {
          clearUnlockedVault(
            isKn
              ? '15 ಸೆಕೆಂಡ್‌ಗಿಂತ ಹೆಚ್ಚು ದೂರವಿದ್ದರಿಂದ ವಾಲ್ಟ್ ಲಾಕ್ ಆಗಿದೆ.'
              : 'Vault locked after staying in the background for over 15 seconds.'
          );
        }, BACKGROUND_LOCK_MS);
      } else if (visibilityTimerRef.current) {
        window.clearTimeout(visibilityTimerRef.current);
        visibilityTimerRef.current = null;
      }
    };
    resetTimer();
    const events = ['mousemove', 'keydown', 'click', 'touchstart'];
    events.forEach((ev) => window.addEventListener(ev, resetTimer));
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
      if (visibilityTimerRef.current) window.clearTimeout(visibilityTimerRef.current);
      events.forEach((ev) => window.removeEventListener(ev, resetTimer));
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [mvk, isKn]);

  function showNotice(message: string) {
    setError(null);
    setNotice(message);
  }

  function showError(message: string) {
    setNotice(null);
    setError(message);
  }

  function clearUnlockedVault(message: string) {
    setMvk(null);
    setPayload(null);
    setSelectedFolderId(null);
    setSettingsOpen(false);
    setChangePinOpen(false);
    setShowCompare(false);
    setFolderModal(null);
    setUseLegacyPassword(false);
    setLegacyPassword('');
    setSearchQuery('');
    setPrintFolder(null);
    if (importInputRef.current) importInputRef.current.value = '';
    setError(null);
    setNotice(message);
  }

  function handleQuickExit() {
    clearUnlockedVault(isKn ? 'ವಾಲ್ಟ್ ಲಾಕ್ ಮಾಡಲಾಗಿದೆ.' : 'Vault locked.');
    window.location.replace('https://www.google.com');
  }

  function handleLockVault() {
    clearUnlockedVault(isKn ? 'ವಾಲ್ಟ್ ಸುರಕ್ಷಿತವಾಗಿ ಲಾಕ್ ಆಗಿದೆ.' : 'Vault locked securely.');
  }

  async function requestPersistence() {
    try {
      if (navigator.storage?.persist) {
        await navigator.storage.persist();
      }
    } catch {
      // Ignore storage persistence denial gracefully
    }
  }

  // First-time Vault creation directly via 4-Digit PIN
  async function handleCreateVaultWithPin(pin: string) {
    setError(null);
    const created = await createPinVaultBundle(pin);
    await saveStoredVault(created.bundle, null);
    await saveStoredVaultPin(created.pinWrap);
    await requestPersistence();
    const savedPin = await loadStoredVaultPin();
    setBundle(created.bundle);
    setStoredPin(savedPin ?? null);
    setMvk(created.mvk);
    setPayload({ schemaVersion: '1.0', cases: [] });
    setSelectedFolderId(null);
    showNotice(
      isKn
        ? 'ನಿಮ್ಮ ಖಾಸಗಿ ವಾಲ್ಟ್ ಸಿದ್ಧವಾಗಿದೆ! ಮೊದಲ ಫೋಲ್ಡರ್ ರಚಿಸಿ.'
        : 'Your private vault is ready! Create your first folder.'
    );
  }

  // Change 4-Digit PIN inside Settings
  async function handleChangePin(newPin: string) {
    if (!bundle || !mvk) throw new Error('Vault must be unlocked.');
    const rewrapped = await rewrapBundleWithPin(bundle, mvk, newPin);
    await saveStoredVault(rewrapped.bundle);
    await saveStoredVaultPin(rewrapped.pinWrap);
    const savedPin = await loadStoredVaultPin();
    setBundle(rewrapped.bundle);
    setStoredPin(savedPin ?? null);
    setChangePinOpen(false);
    showNotice(isKn ? 'ಹೊಸ 4-ಅಂಕಿಯ PIN ಉಳಿಸಲಾಗಿದೆ.' : 'Your 4-digit PIN has been updated.');
  }

  // Unlock with 4-Digit PIN (works for local storedPin AND freshly imported PIN backups)
  async function handleUnlockWithPin(pin: string) {
    if (!bundle) throw new Error('No vault found.');
    if (storedPin) {
      const unlocked = await unlockWithPin(bundle, storedPin.wrap, pin);
      setMvk(unlocked.mvk);
      setPayload(unlocked.payload);
      setSelectedFolderId(null);
      setUseLegacyPassword(false);
      setNotice(null);
      return;
    }
    // Imported PIN-protected backup: unlock passphraseWrap using the 4-digit PIN & store local PIN
    const unlocked = await unlockWithPassphrase(bundle, pin);
    const pinWrap = await wrapVaultKeyWithPin(unlocked.mvk, pin);
    await saveStoredVaultPin(pinWrap);
    const savedPin = await loadStoredVaultPin();
    setStoredPin(savedPin ?? null);
    setMvk(unlocked.mvk);
    setPayload(unlocked.payload);
    setSelectedFolderId(null);
    setUseLegacyPassword(false);
    setNotice(null);
  }

  // Unlock with WebAuthn Fingerprint / Face Unlock
  async function handleUnlockWithBiometric() {
    if (!bundle || !biometricEnabled) throw new Error('Biometric unlock is not enabled.');
    const record = await loadStoredVaultBiometric();
    if (!record) throw new Error('Biometric record not found.');
    const key = await unlockWithBiometricRecord(record);
    const unlocked = await unlockWithVaultKey(bundle, key);
    setMvk(unlocked.mvk);
    setPayload(unlocked.payload);
    setSelectedFolderId(null);
    setUseLegacyPassword(false);
    setNotice(null);
  }

  // Legacy passphrase unlock (for older imported .nyayavault backups only)
  async function handleLegacyPasswordUnlock(e: FormEvent) {
    e.preventDefault();
    if (!bundle) return;
    setError(null);
    setBusy(true);
    try {
      const unlocked = await unlockWithPassphrase(bundle, legacyPassword);
      setMvk(unlocked.mvk);
      setPayload(unlocked.payload);
      setSelectedFolderId(null);
      setLegacyPassword('');
      setUseLegacyPassword(false);
      if (!storedPin) {
        setChangePinOpen(true);
        showNotice(
          isKn
            ? 'ಬ್ಯಾಕಪ್ ತೆರೆಯಲಾಗಿದೆ! ದೈನಂದಿನ ಬಳಕೆಗಾಗಿ 4-ಅಂಕಿಯ PIN ಹೊಂದಿಸಿ.'
            : 'Backup unlocked! Set a 4-digit PIN for quick daily access.'
        );
      }
    } catch {
      showError(
        isKn ? 'ತಪ್ಪಾದ ಬ್ಯಾಕಪ್ ಪಾಸ್‌ವರ್ಡ್. ದಯವಿಟ್ಟು ಮರುಪ್ರಯತ್ನಿಸಿ.' : 'Incorrect backup password. Please retry.'
      );
    } finally {
      setBusy(false);
    }
  }

  async function handleToggleBiometric() {
    if (biometricBusy) return;
    setBiometricBusy(true);
    setError(null);
    try {
      if (biometricEnabled) {
        await deleteStoredVaultBiometric();
        setBiometricEnabled(false);
        showNotice(
          isKn ? 'ಫಿಂಗರ್‌ಪ್ರಿಂಟ್ ಅನ್‌ಲಾಕ್ ಆಫ್ ಮಾಡಲಾಗಿದೆ.' : 'Biometric unlock turned off.'
        );
      } else {
        if (!mvk || !biometricAvailable) {
          throw new Error('Platform authenticator unavailable.');
        }
        const record = await createBiometricUnlockRecord(mvk);
        await saveStoredVaultBiometric(record);
        const saved = await loadStoredVaultBiometric();
        if (!saved) throw new Error('Could not save biometric credential.');
        setBiometricEnabled(true);
        showNotice(
          isKn
            ? 'ಫಿಂಗರ್‌ಪ್ರಿಂಟ್ / Face Unlock ಸಕ್ರಿಯವಾಗಿದೆ!'
            : 'Fingerprint / Face Unlock is now active!'
        );
      }
    } catch {
      showError(
        isKn
          ? 'ಈ ಸಾಧನದಲ್ಲಿ ಬಯೋಮೆಟ್ರಿಕ್ ಹೊಂದಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. 4-ಅಂಕಿಯ PIN ಸಕ್ರಿಯವಾಗಿದೆ.'
          : 'Could not enable biometric unlock on this device. Your 4-digit PIN remains active.'
      );
    } finally {
      setBiometricBusy(false);
    }
  }

  async function persistPayload(
    nextPayload: VaultPayload,
    reasonOverride?: { kn: string; en: string }
  ) {
    const versioned = recordVaultVersionTransition(payload, nextPayload, reasonOverride);
    if (!bundle || !mvk) return;
    const nextBundle = await updateVaultData(bundle, mvk, versioned);
    await saveStoredVault(nextBundle);
    setBundle(nextBundle);
    setPayload(versioned);
    setBackupNudgeDismissed(false);
  }

  // Folder CRUD
  async function handleFolderModalSubmit(e: FormEvent) {
    e.preventDefault();
    if (!payload || !folderModal || !folderModal.name.trim()) return;
    setBusy(true);
    try {
      const now = new Date().toISOString();
      if (folderModal.mode === 'create') {
        const created = createNewFolderRecord(folderModal.name.trim(), folderModal.color, now);
        await persistPayload(
          { ...payload, cases: [created, ...payload.cases] },
          { kn: 'ಹೊಸ ಫೋಲ್ಡರ್ ರಚಿಸಲಾಗಿದೆ', en: 'Folder created' }
        );
        setFolderModal(null);
        setSelectedFolderId(created.id);
      } else if (folderModal.folderId) {
        const nextCases = payload.cases.map((c) => {
          if (c.id !== folderModal.folderId) return c;
          const f = normalizeFolder(c);
          return {
            ...f,
            title: folderModal.name.trim(),
            color: folderModal.color,
            updatedAt: now
          };
        });
        await persistPayload(
          { ...payload, cases: nextCases },
          { kn: 'ಫೋಲ್ಡರ್ ಹೆಸರು / ಬಣ್ಣ ಬದಲಿಸಲಾಗಿದೆ', en: 'Folder renamed' }
        );
        setFolderModal(null);
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleTogglePin(folderId: string) {
    if (!payload) return;
    const now = new Date().toISOString();
    const nextCases = payload.cases.map((c) => {
      if (c.id !== folderId) return c;
      const f = normalizeFolder(c);
      return { ...f, pinned: !f.pinned, updatedAt: now };
    });
    await persistPayload(
      { ...payload, cases: nextCases },
      { kn: 'ಫೋಲ್ಡರ್ ಪಿನ್ ನವೀಕರಿಸಲಾಗಿದೆ', en: 'Folder pin updated' }
    );
  }

  async function handleDeleteFolder(folderId: string) {
    if (!payload) return;
    await deleteVaultFilesForFolder(folderId);
    const nextCases = payload.cases.filter((c) => c.id !== folderId);
    await persistPayload({ ...payload, cases: nextCases });
    if (selectedFolderId === folderId) {
      backToFolders();
    }
    showNotice(isKn ? 'ಫೋಲ್ಡರ್ ಅಳಿಸಲಾಗಿದೆ.' : 'Folder deleted.');
  }

  // Inside Folder: Encrypted File & Photo Locker
  async function handleAddFolderFile(folderId: string, file: File) {
    if (!payload || !mvk) return;
    setError(null);
    try {
      // Compute BSA Sec. 63 SHA-256 fingerprint locally on original bytes
      const originalHash = await sha256Hex(await file.arrayBuffer());
      const { meta, record } = await processAndEncryptVaultFile(file, mvk, folderId);
      const finalMeta = { ...meta, sha256: originalHash };
      await saveVaultFileRecord(record);

      const now = new Date().toISOString();
      const evidenceEntry: EvidenceItemV3 = {
        id: finalMeta.id,
        label: finalMeta.name,
        hasOriginal: true,
        bsa63Ready: true,
        sha256: finalMeta.sha256,
        fileName: finalMeta.name,
        hashComputedAt: finalMeta.hashComputedAt
      };

      const nextCases = payload.cases.map((c) => {
        if (c.id !== folderId) return c;
        const f = normalizeFolder(c);
        return {
          ...f,
          updatedAt: now,
          files: [finalMeta, ...getFolderFiles(f)],
          evidence: [...f.evidence, evidenceEntry]
        };
      });

      await persistPayload(
        { ...payload, cases: nextCases },
        { kn: `ಫೈಲ್ ಉಳಿಸಲಾಗಿದೆ: ${finalMeta.name}`, en: `Saved file: ${finalMeta.name}` }
      );
      showNotice(
        isKn
          ? `“${finalMeta.name}” ಎನ್‌ಕ್ರಿಪ್ಟ್ ಆಗಿ ಉಳಿಸಲಾಗಿದೆ (SHA-256 ಸಿದ್ಧ).`
          : `Encrypted & saved "${finalMeta.name}" (SHA-256 ready).`
      );
    } catch (err) {
      const code = err instanceof Error ? err.message : '';
      if (code === 'UNSUPPORTED_TYPE') {
        showError(
          isKn
            ? 'ದಯವಿಟ್ಟು JPG, PNG, WebP ಫೋಟೋ ಅಥವಾ PDF ಫೈಲ್ ಮಾತ್ರ ಆರಿಸಿ.'
            : 'Please pick a JPG, PNG, WebP image or PDF file.'
        );
      } else if (code === 'PDF_TOO_LARGE') {
        showError(
          isKn
            ? 'PDF ಫೈಲ್ 10 MB ಗಿಂತ ಚಿಕ್ಕದಾಗಿರಬೇಕು.'
            : 'PDF file must be under 10 MB for fast offline storage.'
        );
      } else {
        showError(
          isKn ? 'ಫೈಲ್ ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.' : 'Could not save file. Please retry.'
        );
      }
    }
  }

  async function handleDeleteFolderFile(folderId: string, fileId: string) {
    if (!payload) return;
    await deleteVaultFileRecord(fileId);
    const now = new Date().toISOString();
    const nextCases = payload.cases.map((c) => {
      if (c.id !== folderId) return c;
      const f = normalizeFolder(c);
      return {
        ...f,
        updatedAt: now,
        files: getFolderFiles(f).filter((fl) => fl.id !== fileId),
        evidence: f.evidence.filter((ev) => ev.id !== fileId)
      };
    });
    await persistPayload(
      { ...payload, cases: nextCases },
      { kn: 'ಫೈಲ್ ಅಳಿಸಲಾಗಿದೆ', en: 'File deleted' }
    );
  }

  // Inside Folder: Notes & Reminders
  async function handleSaveFolderNote(
    folderId: string,
    input: { id?: string; title?: string; content: string; dueDate?: string }
  ) {
    if (!payload) return;
    const now = new Date().toISOString();
    const nextCases = payload.cases.map((c) => {
      if (c.id !== folderId) return c;
      const f = normalizeFolder(c);
      const existing = getFolderNotes(f);
      let nextNotes: VaultFolderNote[];
      if (input.id) {
        nextNotes = existing.map((n) =>
          n.id === input.id
            ? { ...n, title: input.title, content: input.content, dueDate: input.dueDate, updatedAt: now }
            : n
        );
      } else {
        nextNotes = [
          {
            id: `note_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            title: input.title,
            content: input.content,
            dueDate: input.dueDate,
            createdAt: now,
            updatedAt: now
          },
          ...existing
        ];
      }
      return { ...f, updatedAt: now, notes: nextNotes };
    });
    await persistPayload(
      { ...payload, cases: nextCases },
      { kn: 'ಟಿಪ್ಪಣಿ ಉಳಿಸಲಾಗಿದೆ', en: 'Note saved' }
    );
  }

  async function handleDeleteFolderNote(folderId: string, noteId: string) {
    if (!payload) return;
    const now = new Date().toISOString();
    const nextCases = payload.cases.map((c) => {
      if (c.id !== folderId) return c;
      const f = normalizeFolder(c);
      return { ...f, updatedAt: now, notes: getFolderNotes(f).filter((n) => n.id !== noteId) };
    });
    await persistPayload({ ...payload, cases: nextCases }, { kn: 'ಟಿಪ್ಪಣಿ ಅಳಿಸಲಾಗಿದೆ', en: 'Note deleted' });
  }

  // Inside Folder: Templates
  async function handleSaveFolderTemplate(
    folderId: string,
    input: { id?: string; title: string; body: string }
  ) {
    if (!payload) return;
    const now = new Date().toISOString();
    const nextCases = payload.cases.map((c) => {
      if (c.id !== folderId) return c;
      const f = normalizeFolder(c);
      const existing = getFolderTemplates(f);
      let nextTemplates: VaultFolderTemplate[];
      if (input.id) {
        nextTemplates = existing.map((t) =>
          t.id === input.id ? { ...t, title: input.title, body: input.body, updatedAt: now } : t
        );
      } else {
        nextTemplates = [
          {
            id: `tpl_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            title: input.title,
            body: input.body,
            createdAt: now,
            updatedAt: now
          },
          ...existing
        ];
      }
      return { ...f, updatedAt: now, templates: nextTemplates };
    });
    await persistPayload(
      { ...payload, cases: nextCases },
      { kn: 'ಟೆಂಪ್ಲೇಟ್ ಉಳಿಸಲಾಗಿದೆ', en: 'Template saved' }
    );
  }

  async function handleDeleteFolderTemplate(folderId: string, tplId: string) {
    if (!payload) return;
    const now = new Date().toISOString();
    const nextCases = payload.cases.map((c) => {
      if (c.id !== folderId) return c;
      const f = normalizeFolder(c);
      return { ...f, updatedAt: now, templates: getFolderTemplates(f).filter((t) => t.id !== tplId) };
    });
    await persistPayload(
      { ...payload, cases: nextCases },
      { kn: 'ಟೆಂಪ್ಲೇಟ್ ಅಳಿಸಲಾಗಿದೆ', en: 'Template deleted' }
    );
  }

  // Inside Folder: Optional Case / Contact Details
  async function handleSaveCaseMeta(
    folderId: string,
    meta: {
      caseNumber: string;
      forum: string;
      opponentName: string;
      advocateName: string;
      advocatePhone: string;
    }
  ) {
    if (!payload) return;
    const now = new Date().toISOString();
    const nextCases = payload.cases.map((c) => {
      if (c.id !== folderId) return c;
      const f = normalizeFolder(c);
      return {
        ...f,
        caseNumber: meta.caseNumber || undefined,
        forum: meta.forum,
        opponentName: meta.opponentName || undefined,
        advocateName: meta.advocateName || undefined,
        advocatePhone: meta.advocatePhone || undefined,
        updatedAt: now
      };
    });
    await persistPayload(
      { ...payload, cases: nextCases },
      { kn: 'ಕೇಸ್ / ಸಂಪರ್ಕ ವಿವರ ಉಳಿಸಲಾಗಿದೆ', en: 'Case / contact details saved' }
    );
    showNotice(isKn ? 'ಕೇಸ್ / ಸಂಪರ್ಕ ವಿವರ ಉಳಿಸಲಾಗಿದೆ.' : 'Case / contact details saved.');
  }

  // Legacy / Advanced Case Tools handlers (Tags, Deadlines, Timeline, Version Restore)
  async function handleToggleTag(folderId: string, tag: string) {
    if (!payload) return;
    const now = new Date().toISOString();
    const nextCases = payload.cases.map((c) => {
      if (c.id !== folderId) return c;
      const v3 = asVaultCaseV3(c);
      const updated: VaultCaseV3 = { ...v3, updatedAt: now, tags: toggleCaseTag(v3.tags, tag) };
      return updated;
    });
    await persistPayload({ ...payload, cases: nextCases }, { kn: 'ಟ್ಯಾಗ್ ನವೀಕರಿಸಲಾಗಿದೆ', en: 'Tags updated' });
  }

  async function handleAddDeadline(folderId: string, label: string, dueDate: string, kind: CaseDeadlineKind) {
    if (!payload) return;
    const now = new Date().toISOString();
    const nextDl: CaseDeadline = { id: `dl_${Date.now()}`, label, dueDate, kind, completed: false };
    const nextCases = payload.cases.map((c) => {
      if (c.id !== folderId) return c;
      const v3 = asVaultCaseV3(c);
      return { ...v3, updatedAt: now, deadlines: [...getCaseDeadlines(c), nextDl] };
    });
    await persistPayload({ ...payload, cases: nextCases }, { kn: 'ಗಡುವು ಸೇರಿಸಲಾಗಿದೆ', en: 'Deadline added' });
  }

  async function handleToggleDeadlineComplete(folderId: string, deadlineId: string) {
    if (!payload) return;
    const now = new Date().toISOString();
    const nextCases = payload.cases.map((c) => {
      if (c.id !== folderId) return c;
      const v3 = asVaultCaseV3(c);
      return {
        ...v3,
        updatedAt: now,
        deadlines: getCaseDeadlines(c).map((d) =>
          d.id === deadlineId ? { ...d, completed: !d.completed } : d
        )
      };
    });
    await persistPayload({ ...payload, cases: nextCases });
  }

  async function handleDeleteDeadline(folderId: string, deadlineId: string) {
    if (!payload) return;
    const now = new Date().toISOString();
    const nextCases = payload.cases.map((c) => {
      if (c.id !== folderId) return c;
      const v3 = asVaultCaseV3(c);
      return { ...v3, updatedAt: now, deadlines: getCaseDeadlines(c).filter((d) => d.id !== deadlineId) };
    });
    await persistPayload({ ...payload, cases: nextCases });
  }

  async function handleAddTimeline(folderId: string, e: FormEvent) {
    e.preventDefault();
    if (!payload || !advEventDesc.trim()) return;
    const now = new Date().toISOString();
    const nextCases = payload.cases.map((c) => {
      if (c.id !== folderId) return c;
      return {
        ...c,
        updatedAt: now,
        timeline: [
          ...c.timeline,
          {
            id: `ev_${Date.now()}`,
            eventDate: advEventDate || now.slice(0, 10),
            description: advEventDesc.trim(),
            sourceTag: advEventTag,
            version: c.timeline.length + 1,
            createdAt: now
          }
        ].sort((a, b) => a.eventDate.localeCompare(b.eventDate))
      };
    });
    await persistPayload({ ...payload, cases: nextCases });
    setAdvEventDate('');
    setAdvEventDesc('');
  }

  async function handleRestoreCaseVersion(caseId: string, versionNumber: number) {
    if (!payload) return;
    const restored = buildRestoredVaultPayload(payload, caseId, versionNumber);
    if (!restored) return;
    await persistPayload(restored.nextPayload, restored.reason);
    showNotice(
      isKn
        ? `ಆವೃತ್ತಿ v${versionNumber} ಮರುಸ್ಥಾಪಿಸಲಾಗಿದೆ.`
        : `Restored to version v${versionNumber}.`
    );
  }

  // Encrypted .nyayavault Backup Export (includes encrypted file attachments!)
  async function handleExportBackup(customPassphrase?: string) {
    if (!bundle) return;
    setError(null);
    setBusy(true);
    try {
      let exportBundle: VaultBundle = { ...bundle };
      if (customPassphrase && customPassphrase.trim()) {
        if (customPassphrase.trim().length < 6) {
          throw new Error(
            isKn
              ? 'ಬ್ಯಾಕಪ್ ಪಾಸ್‌ವರ್ಡ್ ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳಿರಬೇಕು.'
              : 'Backup password must be at least 6 characters.'
          );
        }
        if (!mvk) {
          throw new Error(
            isKn ? 'ಮೊದಲು ವಾಲ್ಟ್ ತೆರೆಯಿರಿ.' : 'Unlock the vault first.'
          );
        }
        exportBundle = await createPassphraseProtectedBackup(bundle, mvk, customPassphrase);
      }

      const storedFiles = await loadAllVaultFileRecords();
      if (storedFiles.length > 0) {
        const attachments: Record<string, (typeof storedFiles)[number]['envelope']> = {};
        for (const rec of storedFiles) {
          attachments[rec.id] = rec.envelope;
        }
        exportBundle = { ...exportBundle, attachments };
      }

      const blob = new Blob([JSON.stringify(exportBundle, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `nyaya-devate-backup-${new Date().toISOString().slice(0, 10)}.nyayavault`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);

      const ts = await markVaultBackedUp();
      setLastBackupAt(ts);
      setBackupNudgeDismissed(true);
      setSettingsOpen(false);
      showNotice(
        isKn
          ? '.nyayavault ಬ್ಯಾಕಪ್ ಫೈಲ್ ಡೌನ್‌ಲೋಡ್ ಆಗಿದೆ!'
          : 'Encrypted .nyayavault backup downloaded!'
      );
    } catch (cause) {
      showError(
        cause instanceof Error
          ? cause.message
          : isKn
            ? 'ಬ್ಯಾಕಪ್ ಸೇವ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.'
            : 'Could not create backup.'
      );
    } finally {
      setBusy(false);
    }
  }

  // Import .nyayavault Backup (supports both new PIN backups & older legacy case backups!)
  async function handleImportBackup(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    setNotice(null);
    try {
      const text = await file.text();
      const parsed: unknown = JSON.parse(text);
      if (!validateVaultBundle(parsed)) {
        throw new Error('Invalid format');
      }

      await deleteStoredVaultPin();
      await deleteStoredVaultBiometric();
      await clearAllVaultFileRecords();

      // Restore any encrypted attachments bundled in the backup
      if (parsed.attachments) {
        const now = new Date().toISOString();
        for (const [id, envelope] of Object.entries(parsed.attachments)) {
          await saveVaultFileRecord({
            id,
            folderId: 'imported',
            envelope,
            createdAt: now
          });
        }
      }

      const cleanBundle: VaultBundle = {
        schema: parsed.schema,
        passphraseWrap: parsed.passphraseWrap,
        recoveryWrap: parsed.recoveryWrap,
        dataEnvelope: parsed.dataEnvelope,
        updatedAt: parsed.updatedAt
      };
      await saveStoredVault(cleanBundle, new Date().toISOString());
      clearVaultPinLockout();

      setBundle(cleanBundle);
      setStoredPin(null);
      setBiometricEnabled(false);
      setMvk(null);
      setPayload(null);
      setSelectedFolderId(null);
      setUseLegacyPassword(false);
      setLegacyPassword('');
      setChangePinOpen(false);
      setLastBackupAt(new Date().toISOString());
      showNotice(
        isKn
          ? '.nyayavault ಬ್ಯಾಕಪ್ ಆಮದು ಆಗಿದೆ! ನಿಮ್ಮ 4-ಅಂಕಿಯ PIN (ಅಥವಾ ಬ್ಯಾಕಪ್ ಪಾಸ್‌ವರ್ಡ್) ಹಾಕಿ ತೆರೆಯಿರಿ.'
          : '.nyayavault backup imported! Enter your 4-digit PIN (or backup password) to unlock.'
      );
    } catch {
      showError(
        isKn ? 'ಈ ಫೈಲ್ ಮಾನ್ಯವಾದ .nyayavault ಬ್ಯಾಕಪ್ ಅಲ್ಲ.' : 'This file is not a valid .nyayavault backup.'
      );
    } finally {
      if (importInputRef.current) importInputRef.current.value = '';
    }
  }

  async function handleWipeLocalVault() {
    const ok = window.confirm(
      isKn
        ? 'ಎಚ್ಚರಿಕೆ: ಈ ಸಾಧನದಲ್ಲಿರುವ ವಾಲ್ಟ್ ಮತ್ತು ಎಲ್ಲಾ ಫೋಲ್ಡರ್‌ಗಳು ಅಳಿಸಿಹೋಗುತ್ತವೆ. ಮೊದಲು .nyayavault ಬ್ಯಾಕಪ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿಕೊಂಡಿದ್ದೀರಾ?'
        : 'WARNING: This permanently deletes the local vault and all folders on this device. Have you downloaded your .nyayavault backup?'
    );
    if (!ok) return;
    await deleteStoredVault();
    await deleteStoredVaultPin();
    await deleteStoredVaultBiometric();
    await clearAllVaultFileRecords();
    clearVaultPinLockout();
    setBundle(null);
    setStoredPin(null);
    setBiometricEnabled(false);
    setMvk(null);
    setPayload(null);
    setSelectedFolderId(null);
    setLastBackupAt(null);
    setBackupNudgeDismissed(false);
    showNotice(isKn ? 'ಸ್ಥಳೀಯ ವಾಲ್ಟ್ ಅಳಿಸಲಾಗಿದೆ.' : 'Local vault cleared.');
  }

  function triggerFolderPrint(folder: VaultCase) {
    setPrintFolder(folder);
    window.setTimeout(() => {
      window.print();
    }, 150);
  }

  const allCases = payload?.cases ?? [];
  const searchResults = searchFolders(allCases, searchQuery);
  const vaultAlerts = collectVaultAlerts(allCases);
  const selectedRaw = allCases.find((c) => c.id === selectedFolderId) ?? null;
  const selectedFolder: VaultFolder | null = selectedRaw ? normalizeFolder(selectedRaw) : null;
  const isUnlocked = Boolean(bundle && mvk && payload);

  const showBackupNudge =
    isUnlocked &&
    !backupNudgeDismissed &&
    hasUnsavedBackupChanges(bundle?.updatedAt, lastBackupAt, allCases.length);

  const tagLabel = (tag: SourceTag) => {
    if (tag === 'USER_STATEMENT') return isKn ? 'ಬಳಕೆದಾರರ ಹೇಳಿಕೆ' : 'User Statement';
    if (tag === 'DOCUMENT_FACT') return isKn ? 'ದಾಖಲೆ-ಆಧಾರಿತ ಸತ್ಯ' : 'Document-Backed Fact';
    return isKn ? 'ಸಿಸ್ಟಮ್ ನೋಟ್' : 'System Note';
  };

  if (loading) {
    return (
      <div className="p-8 text-center text-sm text-gold-300">
        {isKn ? 'ಖಾಸಗಿ ವಾಲ್ಟ್ ತೆರೆಯುತ್ತಿದೆ...' : 'Loading private vault...'}
      </div>
    );
  }

  return (
    <div className="min-w-0 max-w-full space-y-4 overflow-x-clip">
      {/* Hidden Input for .nyayavault Backup Import */}
      <input
        ref={importInputRef}
        type="file"
        accept=".nyayavault,.json"
        onClick={(e) => {
          e.currentTarget.value = '';
        }}
        onChange={handleImportBackup}
        className="hidden"
      />

      {/* ====================================================================
          ZERO-CLUTTER SINGLE-LINE TOP BAR
          Left: Green active-lock dot + ನನ್ನ ಖಾಸಗಿ ವಾಲ್ಟ್ + compact count pill
          Right: ONLY TWO buttons — Settings & Lock (strictly ONE lock icon)
         ==================================================================== */}
      <div className="no-print surface-panel min-w-0 max-w-full px-3.5 py-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span
            aria-hidden="true"
            className={`w-2.5 h-2.5 rounded-full shrink-0 ${
              isUnlocked
                ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]'
                : 'bg-amber-400'
            }`}
          />
          <h2 className="text-sm sm:text-base font-bold text-ivory truncate">
            {isKn ? 'ನನ್ನ ಖಾಸಗಿ ವಾಲ್ಟ್' : 'My Private Vault'}
          </h2>
          {isUnlocked && (
            <span className="px-2 py-0.5 rounded-full bg-gold-500/15 border border-gold-400/35 text-[11px] font-bold text-gold-300 shrink-0">
              {allCases.length}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            aria-label={isKn ? 'ವಾಲ್ಟ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳು' : 'Vault settings'}
            title={isKn ? 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು' : 'Settings'}
            className="min-h-10 min-w-10 inline-flex items-center justify-center rounded-xl bg-navy-800 border border-ivory/15 text-ivory hover:border-gold-400/50 transition"
          >
            <Settings className="w-4 h-4" />
          </button>

          {isUnlocked && (
            <button
              type="button"
              onClick={handleLockVault}
              className="min-h-10 inline-flex items-center gap-1.5 rounded-xl bg-navy-800 border border-gold-400/45 px-3 text-xs font-bold text-ivory hover:bg-navy-700 transition"
            >
              <Lock className="w-3.5 h-3.5 text-gold-300" />
              <span>{isKn ? 'ಲಾಕ್' : 'Lock'}</span>
            </button>
          )}
        </div>
      </div>

      {/* SMART 1-LINE DISMISSIBLE BACKUP NUDGE (ZERO warning when empty!) */}
      {showBackupNudge && (
        <div className="no-print rounded-xl bg-amber-950/35 border border-amber-500/35 px-3.5 py-2 flex items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
            <span className="text-amber-200 font-medium truncate">
              {isKn ? 'ಬ್ಯಾಕಪ್ ಬಾಕಿ ಇದೆ' : 'Backup pending'}
            </span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              disabled={busy}
              onClick={() => void handleExportBackup()}
              className="min-h-8 rounded-lg bg-amber-500/25 border border-amber-400/50 px-3 py-1 text-[11px] font-bold text-amber-100 hover:bg-amber-500/35 disabled:opacity-50"
            >
              {isKn ? 'ಸೇವ್' : 'Save'}
            </button>
            <button
              type="button"
              onClick={() => setBackupNudgeDismissed(true)}
              aria-label={isKn ? 'ಮುಚ್ಚಿ' : 'Dismiss'}
              className="min-h-8 min-w-8 inline-flex items-center justify-center rounded-lg text-amber-200/75 hover:text-amber-100"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Compact Error / Notice Alerts */}
      {error && (
        <div className="no-print rounded-xl bg-red-950/60 border border-red-500/50 px-3.5 py-2.5 text-xs text-red-200 flex items-center justify-between gap-2">
          <span>{error}</span>
          <button type="button" onClick={() => setError(null)} className="text-red-300 shrink-0">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
      {notice && (
        <div className="no-print rounded-xl bg-emerald-950/60 border border-emerald-500/50 px-3.5 py-2.5 text-xs text-emerald-200 flex items-center justify-between gap-2">
          <span>{notice}</span>
          <button type="button" onClick={() => setNotice(null)} className="text-emerald-300 shrink-0">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* ====================================================================
          STATE 1: FIRST-TIME SETUP (DIRECT 4-DIGIT PIN ONLY)
         ==================================================================== */}
      {!bundle && (
        <div className="no-print max-w-md mx-auto space-y-3">
          <VaultPinLock
            mode="setup"
            lang={lang}
            headingOverride={isKn ? 'ಖಾಸಗಿ ವಾಲ್ಟ್ PIN ರಚಿಸಿ' : 'Create Vault 4-Digit PIN'}
            subtitleOverride={
              isKn
                ? '100% ಆಫ್‌ಲೈನ್ • ನಿಮ್ಮ ಫೋಲ್ಡರ್‌ಗಳು ಈ ಫೋನ್‌ನಲ್ಲೇ ಸುರಕ್ಷಿತವಾಗಿರುತ್ತವೆ.'
                : '100% offline • Your folders stay private on this device.'
            }
            onSetupPin={handleCreateVaultWithPin}
          />
          <button
            type="button"
            onClick={() => importInputRef.current?.click()}
            className="w-full min-h-11 inline-flex items-center justify-center gap-2 rounded-xl border border-gold-500/30 bg-navy-900/70 px-4 py-2 text-xs font-semibold text-gold-300 hover:border-gold-400/60 transition"
          >
            <Upload className="w-3.5 h-3.5" />
            {isKn
              ? 'ಈಗಾಗಲೇ .nyayavault ಬ್ಯಾಕಪ್ ಇದೆಯೇ? ಆಮದು ಮಾಡಿ'
              : 'Already have a .nyayavault backup? Import'}
          </button>
        </div>
      )}

      {/* ====================================================================
          STATE 2: VAULT LOCKED (4-DIGIT PIN + MOBILE FINGERPRINT ONLY)
         ==================================================================== */}
      {bundle && !mvk && (
        !useLegacyPassword ? (
          <VaultPinLock
            mode="unlock"
            lang={lang}
            biometricEnabled={Boolean(biometricEnabled && biometricAvailable)}
            onUnlockPin={handleUnlockWithPin}
            onBiometricUnlock={handleUnlockWithBiometric}
            onUsePassphrase={!storedPin ? () => setUseLegacyPassword(true) : undefined}
            passphraseButtonLabel={
              isKn ? 'ಬ್ಯಾಕಪ್ ಪಾಸ್‌ವರ್ಡ್ ಬಳಸಿ ತೆರೆಯಿರಿ' : 'Unlock with backup password'
            }
          />
        ) : (
          <form
            onSubmit={handleLegacyPasswordUnlock}
            className="no-print max-w-sm mx-auto surface-panel p-5 space-y-4"
          >
            <div className="space-y-1">
              <h3 className="text-base font-bold text-gold-300">
                {isKn ? 'ಬ್ಯಾಕಪ್ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ' : 'Enter Backup Password'}
              </h3>
              <p className="text-xs text-slateMuted">
                {isKn
                  ? 'ಆಮದು ಮಾಡಿದ .nyayavault ಫೈಲ್ ತೆರೆಯಲು ನಿಮ್ಮ ಬ್ಯಾಕಪ್ ಪಾಸ್‌ವರ್ಡ್ ಹಾಕಿ.'
                  : 'Enter the password used when this .nyayavault backup was exported.'}
              </p>
            </div>
            <input
              type="password"
              value={legacyPassword}
              onChange={(e) => setLegacyPassword(e.target.value)}
              placeholder={isKn ? 'ಬ್ಯಾಕಪ್ ಪಾಸ್‌ವರ್ಡ್' : 'Backup password'}
              className="surface-input"
              required
            />
            <div className="flex gap-2">
              <button
                type="submit"
                disabled={busy}
                className="btn-gold-luxury flex-1 rounded-xl py-2.5 text-xs disabled:opacity-50"
              >
                {busy
                  ? isKn
                    ? 'ತೆರೆಯುತ್ತಿದೆ...'
                    : 'Unlocking...'
                  : isKn
                    ? 'ತೆರೆಯಿರಿ'
                    : 'Unlock'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setUseLegacyPassword(false);
                  setLegacyPassword('');
                }}
                className="min-h-11 rounded-xl border border-ivory/15 px-4 text-xs text-slateMuted hover:text-ivory"
              >
                {isKn ? 'PIN ಬಳಸಿ' : 'Use PIN'}
              </button>
            </div>
          </form>
        )
      )}

      {/* CHANGE 4-DIGIT PIN MODAL */}
      {isUnlocked &&
        changePinOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={isKn ? '4-ಅಂಕಿಯ PIN ಬದಲಿಸಿ' : 'Change 4-Digit PIN'}
            onClick={(e) => {
              if (e.target === e.currentTarget) setChangePinOpen(false);
            }}
            className="no-print nd-modal-backdrop fixed inset-0 z-[10025] flex items-center justify-center p-3 sm:p-4"
          >
            <div className="w-[calc(100vw-24px)] max-w-sm max-h-[88dvh] overflow-y-auto overflow-x-hidden space-y-2">
              <VaultPinLock
                mode="setup"
                lang={lang}
                headingOverride={isKn ? 'ಹೊಸ 4-ಅಂಕಿಯ PIN ಹೊಂದಿಸಿ' : 'Set New 4-Digit PIN'}
                subtitleOverride={
                  isKn
                    ? 'ನಿಮ್ಮ ಹೊಸ 4 ಅಂಕಿಗಳನ್ನು ನಮೂದಿಸಿ.'
                    : 'Enter your new 4-digit PIN.'
                }
                onSetupPin={handleChangePin}
              />
              <button
                type="button"
                onClick={() => setChangePinOpen(false)}
                className="w-full min-h-10 rounded-xl bg-navy-900/90 border border-ivory/15 text-xs font-semibold text-ivory"
              >
                {isKn ? 'ರದ್ದು' : 'Cancel'}
              </button>
            </div>
          </div>,
          document.body
        )}

      {/* ====================================================================
          STATE 3: UNLOCKED VAULT HOME — CUSTOM FOLDERS, SEARCH & PINNING
         ==================================================================== */}
      {isUnlocked && payload && (
        <div className="no-print space-y-4">
          {/* Local Deadline Alerts (renders null when no active alerts) */}
          <VaultAlertsBanner
            lang={lang}
            alerts={vaultAlerts}
            onSelectCase={(id) => setSelectedFolderId(id)}
          />

          {/* Optional Multi-Folder Comparison Panel (opened from Settings) */}
          {showCompare && allCases.length >= 2 && (
            <MultiCaseComparePanel
              lang={lang}
              cases={allCases}
              onSelectCase={(id) => setSelectedFolderId(id)}
              onClose={() => setShowCompare(false)}
            />
          )}

          {/* CALM EMPTY STATE (0 FOLDERS) */}
          {allCases.length === 0 ? (
            <div className="surface-panel p-6 sm:p-8 text-center space-y-5">
              <div className="mx-auto w-14 h-14 rounded-2xl bg-gold-500/15 border border-gold-400/35 flex items-center justify-center text-gold-300">
                <Folder className="w-7 h-7" />
              </div>

              <div className="space-y-1.5 max-w-md mx-auto">
                <p className="text-sm font-semibold text-ivory leading-relaxed">
                  {isKn
                    ? 'ನಿಮ್ಮ ದಾಖಲೆಗಳು, ಫೋಟೋಗಳು ಮತ್ತು ಟೆಂಪ್ಲೇಟ್‌ಗಳನ್ನು ಫೋಲ್ಡರ್‌ಗಳಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿ ಜೋಡಿಸಿ'
                    : 'Organize your documents, photos, and templates safely inside private folders'}
                </p>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() =>
                    setFolderModal({ mode: 'create', name: '', color: 'gold' })
                  }
                  className="btn-gold-luxury inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm"
                >
                  <FolderPlus className="w-4 h-4" />
                  {isKn ? '+ ಹೊಸ ಫೋಲ್ಡರ್' : '+ New Folder'}
                </button>
              </div>

              {/* 1-Tap Starter Chips (simply pre-fill the folder name!) */}
              <div className="pt-2 space-y-2">
                <p className="text-[11px] text-slateMuted">
                  {isKn ? 'ಅಥವಾ 1-ಟ್ಯಾಪ್ ಆರಂಭಿಕ ಫೋಲ್ಡರ್ ಆರಿಸಿ:' : 'Or start quickly with 1 tap:'}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {STARTER_FOLDER_CHIPS.map((chip) => (
                    <button
                      key={chip.id}
                      type="button"
                      onClick={() =>
                        setFolderModal({
                          mode: 'create',
                          name: isKn ? chip.kn : chip.en,
                          color: chip.color
                        })
                      }
                      className="min-h-10 rounded-full border border-gold-500/30 bg-navy-800/80 px-3.5 py-1.5 text-xs font-semibold text-ivory hover:border-gold-400 hover:text-gold-300 transition"
                    >
                      + {isKn ? chip.kn : chip.en}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* ABOVE-THE-FOLD ACTION ROW: + New Folder + Universal Search */}
              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    setFolderModal({ mode: 'create', name: '', color: 'gold' })
                  }
                  className="btn-gold-luxury sm:w-auto w-full inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs sm:text-sm shrink-0"
                >
                  <FolderPlus className="w-4 h-4" />
                  {isKn ? '+ ಹೊಸ ಫೋಲ್ಡರ್' : '+ New Folder'}
                </button>

                <div className="relative flex-1 min-w-0">
                  <Search className="w-4 h-4 text-gold-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={
                      isKn
                        ? 'ಫೋಲ್ಡರ್, ಫೈಲ್, ಟಿಪ್ಪಣಿ, ಟೆಂಪ್ಲೇಟ್ ಹುಡುಕಿ...'
                        : 'Search folders, files, notes, templates...'
                    }
                    className="surface-input pl-10 pr-9 text-xs sm:text-sm"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label={isKn ? 'ಹುಡುಕಾಟ ತೆರವುಗೊಳಿಸಿ' : 'Clear search'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slateMuted hover:text-ivory"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* FOLDER GRID: 2-Column Mobile / 3-Column Desktop */}
              {searchResults.length === 0 ? (
                <div className="surface-panel p-6 text-center text-xs text-slateMuted">
                  {isKn
                    ? `“${searchQuery}” ಗೆ ಹೊಂದುವ ಯಾವುದೇ ಫೋಲ್ಡರ್ ಅಥವಾ ಫೈಲ್ ಸಿಗಲಿಲ್ಲ.`
                    : `No folder, file, note, or template matched "${searchQuery}".`}
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {searchResults.map(({ folder, matchHint }) => {
                    const colorMeta = getFolderColorMeta(folder.color);
                    const counts = getFolderCounts(folder);
                    const updatedDate = (folder.updatedAt || folder.createdAt || '').slice(0, 10);

                    return (
                      <div
                        key={folder.id}
                        className={`petal-card relative flex flex-col justify-between p-3.5 sm:p-4 min-w-0 border ${colorMeta.borderAccentClass}`}
                      >
                        <div className="flex items-start justify-between gap-1.5">
                          <button
                            type="button"
                            onClick={() => setSelectedFolderId(folder.id)}
                            className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${colorMeta.iconBgClass} ${colorMeta.iconTextClass}`}
                            aria-label={folder.title}
                          >
                            <Folder className="w-5 h-5" />
                          </button>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              void handleTogglePin(folder.id);
                            }}
                            aria-pressed={Boolean(folder.pinned)}
                            aria-label={
                              folder.pinned
                                ? isKn
                                  ? 'ಪಿನ್ ತೆಗೆಯಿರಿ'
                                  : 'Unpin folder'
                                : isKn
                                  ? 'ಪಿನ್ ಮಾಡಿ'
                                  : 'Pin folder'
                            }
                            className={`min-h-9 min-w-9 -mt-1 -mr-1 inline-flex items-center justify-center rounded-lg transition ${
                              folder.pinned
                                ? 'text-gold-300 bg-gold-500/15'
                                : 'text-slateMuted/70 hover:text-gold-300 hover:bg-navy-800/60'
                            }`}
                          >
                            <Pin className={`w-3.5 h-3.5 ${folder.pinned ? 'fill-current' : ''}`} />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => setSelectedFolderId(folder.id)}
                          className="mt-3 text-left space-y-1.5 min-w-0 flex-1 flex flex-col justify-between"
                        >
                          <div className="space-y-1 min-w-0">
                            <h3 className="text-xs sm:text-sm font-bold text-ivory leading-snug line-clamp-2 break-words">
                              {folder.title}
                            </h3>
                            {matchHint && (
                              <div className="text-[10px] text-emerald-300 truncate font-medium">
                                {matchHint}
                              </div>
                            )}
                          </div>

                          <div className="pt-2 space-y-1">
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10.5px] text-slateMuted">
                              <span>📎 {counts.files}</span>
                              <span>📝 {counts.notes}</span>
                              <span>📄 {counts.templates}</span>
                            </div>
                            <div className="text-[10px] text-slateMuted/80 font-mono">
                              {updatedDate}
                            </div>
                          </div>
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}

          {/* INSIDE ANY FOLDER (FULL-SCREEN SPOKE WITH SINGLE-SCROLL LOCK) */}
          {selectedFolder && mvk && (
            <FullScreenSpokeView
              lang={lang}
              title={selectedFolder.title}
              onBack={backToFolders}
              showBack={false}
            >
              <FolderDetailView
                lang={lang}
                folder={selectedFolder}
                mvk={mvk}
                busy={busy}
                hasProPass={hasProPass}
                tagLabel={tagLabel}
                onBack={backToFolders}
                onTogglePin={() => void handleTogglePin(selectedFolder.id)}
                onOpenRename={() =>
                  setFolderModal({
                    mode: 'rename',
                    folderId: selectedFolder.id,
                    name: selectedFolder.title,
                    color: selectedFolder.color ?? 'gold'
                  })
                }
                onPrintSummary={() => {
                  if (!hasProPass) {
                    requestProPassView();
                    return;
                  }
                  triggerFolderPrint(selectedFolder);
                }}
                onDeleteFolder={() => void handleDeleteFolder(selectedFolder.id)}
                onAddFile={(file) => handleAddFolderFile(selectedFolder.id, file)}
                onDeleteFile={(fileId) => handleDeleteFolderFile(selectedFolder.id, fileId)}
                onSaveNote={(note) => handleSaveFolderNote(selectedFolder.id, note)}
                onDeleteNote={(noteId) => handleDeleteFolderNote(selectedFolder.id, noteId)}
                onSaveTemplate={(tpl) => handleSaveFolderTemplate(selectedFolder.id, tpl)}
                onDeleteTemplate={(tplId) => handleDeleteFolderTemplate(selectedFolder.id, tplId)}
                onSaveCaseMeta={(meta) => handleSaveCaseMeta(selectedFolder.id, meta)}
                onNotify={showNotice}
                onError={showError}
                renderAdvancedTools={() => (
                  <>
                    <CaseTagsEditor
                      lang={lang}
                      tags={getCaseTags(selectedFolder)}
                      onToggleTag={(t) => void handleToggleTag(selectedFolder.id, t)}
                    />
                    <CaseDeadlinesManager
                      lang={lang}
                      deadlines={getCaseDeadlines(selectedFolder)}
                      onAddDeadline={(l, d, k) => void handleAddDeadline(selectedFolder.id, l, d, k)}
                      onToggleComplete={(id) => void handleToggleDeadlineComplete(selectedFolder.id, id)}
                      onDeleteDeadline={(id) => void handleDeleteDeadline(selectedFolder.id, id)}
                    />
                    <div className="space-y-3 pt-2 border-t border-ivory/10">
                      <form
                        onSubmit={(e) => void handleAddTimeline(selectedFolder.id, e)}
                        className="grid sm:grid-cols-12 gap-2"
                      >
                        <input
                          type="date"
                          value={advEventDate}
                          onChange={(e) => setAdvEventDate(e.target.value)}
                          className="sm:col-span-3 rounded-lg bg-navy-950 border border-ivory/15 px-2.5 py-2 text-xs text-ivory"
                          required
                        />
                        <select
                          value={advEventTag}
                          onChange={(e) => setAdvEventTag(e.target.value as SourceTag)}
                          className="sm:col-span-3 rounded-lg bg-navy-950 border border-ivory/15 px-2.5 py-2 text-xs text-ivory"
                        >
                          <option value="USER_STATEMENT">{isKn ? 'ಬಳಕೆದಾರರ ಹೇಳಿಕೆ' : 'User Statement'}</option>
                          <option value="DOCUMENT_FACT">{isKn ? 'ದಾಖಲೆ-ಆಧಾರಿತ ಸತ್ಯ' : 'Document Fact'}</option>
                          <option value="SYSTEM_NOTE">{isKn ? 'ಸಿಸ್ಟಮ್ ನೋಟ್' : 'System Note'}</option>
                        </select>
                        <input
                          type="text"
                          value={advEventDesc}
                          onChange={(e) => setAdvEventDesc(e.target.value)}
                          placeholder={isKn ? 'ಘಟನೆ ವಿವರ...' : 'Event description...'}
                          className="sm:col-span-4 rounded-lg bg-navy-950 border border-ivory/15 px-2.5 py-2 text-xs text-ivory"
                          required
                        />
                        <button
                          type="submit"
                          className="sm:col-span-2 rounded-lg bg-gold-500/20 border border-gold-500/50 text-gold-300 text-xs font-semibold"
                        >
                          + {isKn ? 'ಸೇರಿಸಿ' : 'Add'}
                        </button>
                      </form>
                      <VisualTimelineSection lang={lang} caseItem={selectedFolder} tagLabel={tagLabel} />
                    </div>
                    <CaseVersionPanel
                      lang={lang}
                      payload={payload}
                      caseId={selectedFolder.id}
                      busy={busy}
                      onRestoreVersion={handleRestoreCaseVersion}
                    />
                  </>
                )}
              />
            </FullScreenSpokeView>
          )}
        </div>
      )}

      {/* ====================================================================
          QUICK CREATE / RENAME FOLDER MODAL (2-SECOND CREATION)
          Only asks for ಫೋಲ್ಡರ್ ಹೆಸರು (required) + optional color tag
         ==================================================================== */}
      {folderModal &&
        createPortal(
          <div
            ref={folderModalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="vault-folder-modal-title"
            tabIndex={-1}
            onClick={(e) => {
              if (e.target === e.currentTarget) setFolderModal(null);
            }}
            className="no-print nd-modal-backdrop fixed inset-0 z-[10025] flex items-end sm:items-center justify-center p-0 sm:p-4"
          >
            <form
              onSubmit={handleFolderModalSubmit}
              className="nd-modal-card surface-panel w-full max-w-full sm:w-[calc(100vw-24px)] sm:max-w-md max-h-[88dvh] overflow-y-auto overflow-x-hidden rounded-t-3xl sm:rounded-2xl p-5 space-y-4 border-gold-500/35"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 id="vault-folder-modal-title" className="text-base font-bold text-gold-300">
                  {folderModal.mode === 'create'
                    ? isKn
                      ? 'ಹೊಸ ಫೋಲ್ಡರ್'
                      : 'New Folder'
                    : isKn
                      ? 'ಫೋಲ್ಡರ್ ಹೆಸರು ಬದಲಿಸಿ'
                      : 'Rename Folder'}
                </h3>
                <button
                  type="button"
                  onClick={() => setFolderModal(null)}
                  aria-label={isKn ? 'ಮುಚ್ಚಿ' : 'Close'}
                  className="min-h-9 min-w-9 inline-flex items-center justify-center rounded-xl bg-navy-800 text-slateMuted hover:text-ivory"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="vault-folder-name-input" className="block text-xs font-semibold text-ivory">
                  {isKn ? 'ಫೋಲ್ಡರ್ ಹೆಸರು' : 'Folder Name'}
                </label>
                <input
                  id="vault-folder-name-input"
                  type="text"
                  autoFocus
                  value={folderModal.name}
                  onChange={(e) =>
                    setFolderModal((prev) => (prev ? { ...prev, name: e.target.value } : null))
                  }
                  placeholder={isKn ? 'ಉದಾ: ಮನೆ ಬಾಡಿಗೆ, ಆಸ್ತಿ ದಾಖಲೆ...' : 'e.g., Home Rent, Property Docs...'}
                  className="surface-input"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <span className="block text-xs font-semibold text-slateMuted">
                  {isKn ? 'ಬಣ್ಣ (ಐಚ್ಛಿಕ)' : 'Color Tag (Optional)'}
                </span>
                <div className="flex flex-wrap gap-2">
                  {FOLDER_COLORS.map((c) => {
                    const selected = folderModal.color === c.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() =>
                          setFolderModal((prev) => (prev ? { ...prev, color: c.id } : null))
                        }
                        aria-pressed={selected}
                        className={`min-h-9 px-3 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 transition ${
                          selected
                            ? 'border-gold-400 bg-gold-500/20 text-ivory'
                            : 'border-ivory/15 bg-navy-900 text-slateMuted hover:border-gold-400/50'
                        }`}
                      >
                        <span className={`w-2.5 h-2.5 rounded-full ${c.swatchClass}`} />
                        {isKn ? c.labelKn : c.labelEn}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex gap-2 pt-1">
                <button
                  type="submit"
                  disabled={busy || !folderModal.name.trim()}
                  className="btn-gold-luxury flex-1 rounded-xl py-2.5 text-xs sm:text-sm disabled:opacity-50"
                >
                  {folderModal.mode === 'create'
                    ? isKn
                      ? 'ರಚಿಸಿ'
                      : 'Create Folder'
                    : isKn
                      ? 'ಉಳಿಸಿ'
                      : 'Save Changes'}
                </button>
                <button
                  type="button"
                  onClick={() => setFolderModal(null)}
                  className="min-h-11 rounded-xl border border-ivory/15 px-4 text-xs text-slateMuted hover:text-ivory"
                >
                  {isKn ? 'ರದ್ದು' : 'Cancel'}
                </button>
              </div>
            </form>
          </div>,
          document.body
        )}

      {/* SETTINGS DRAWER (Backup Export/Import, Biometric, Change PIN, Quick Exit) */}
      <VaultSettingsDrawer
        open={settingsOpen}
        lang={lang}
        isUnlocked={isUnlocked}
        hasBundle={Boolean(bundle)}
        folderCount={allCases.length}
        lastBackupAt={lastBackupAt}
        biometricAvailable={biometricAvailable}
        biometricEnabled={biometricEnabled}
        biometricBusy={biometricBusy}
        busy={busy}
        onClose={() => setSettingsOpen(false)}
        onExportBackup={handleExportBackup}
        onTriggerImport={() => importInputRef.current?.click()}
        onToggleBiometric={handleToggleBiometric}
        onOpenChangePin={() => setChangePinOpen(true)}
        onToggleCompare={() => setShowCompare((v) => !v)}
        onQuickExit={handleQuickExit}
        onWipeVault={handleWipeLocalVault}
      />

      {/* PRINT-ONLY 1-PAGE FOLDER SUMMARY PDF (when triggered outside spoke) */}
      {hasProPass && printFolder && !selectedFolder && (
        <div className="hidden print:block p-6 text-black bg-white">
          <CaseSummaryPrintDocument caseItem={printFolder} tagLabel={tagLabel} />
        </div>
      )}
    </div>
  );
}
