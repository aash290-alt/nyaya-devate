import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  Lock,
  Unlock,
  ShieldAlert,
  Download,
  Upload,
  KeyRound,
  LogOut,
  Plus,
  Printer,
  FileCheck2,
  Trash2,
  Clock,
  Search,
  Layers,
  Hash,
  FileText,
  X,
  Fingerprint
} from 'lucide-react';
import { BRAND, BRAND_ASSETS, type Lang } from '../i18n/config';
import { useNyayaHistoryValue } from '../hooks/useNyayaHistoryValue';
import { FullScreenSpokeView } from '../components/FullScreenSpokeView';
import { recordVaultVersionTransition, buildRestoredVaultPayload } from './caseVersioning';
import { CaseVersionPanel } from './CaseVersionPanel';
import {
  createVaultBundle,
  createPassphraseProtectedBackup,
  rewrapPassphrase,
  sha256Hex,
  unlockWithPassphrase,
  unlockWithPin,
  unlockWithVaultKey,
  unlockWithRecoveryKey,
  updateVaultData,
  validateVaultBundle,
  wrapVaultKeyWithPin,
  type SourceTag,
  type VaultBundle,
  type VaultCase,
  type VaultPayload
} from './crypto';
import {
  deleteStoredVault,
  deleteStoredVaultBiometric,
  deleteStoredVaultPin,
  loadStoredVault,
  loadStoredVaultBiometric,
  loadStoredVaultPin,
  markVaultBackedUp,
  saveStoredVault,
  saveStoredVaultBiometric,
  saveStoredVaultPin
} from './db';
import type { StoredVaultPinRecord } from './db';
import {
  createBiometricUnlockRecord,
  isPlatformAuthenticatorAvailable,
  unlockWithBiometricRecord
} from './biometric';
import { clearVaultPinLockout, VaultPinLock } from '../components/VaultPinLock';
import {
  asVaultCaseV3,
  collectAllVaultTags,
  collectVaultAlerts,
  computeEvidenceReadiness,
  filterVaultCases,
  getCaseDeadlines,
  getCaseEvidenceV3,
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

interface VaultViewProps {
  lang: Lang;
}

type PrintTarget =
  | { kind: 'recovery'; words: string[] }
  | { kind: 'handoff'; caseItem: VaultCase }
  | null;

const IDLE_LOCK_MS = 3 * 60 * 1000;
const BACKGROUND_LOCK_MS = 15 * 1000;

export function VaultView({ lang }: VaultViewProps) {
  const [loading, setLoading] = useState(true);
  const [bundle, setBundle] = useState<VaultBundle | null>(null);
  const [storedPin, setStoredPin] = useState<StoredVaultPinRecord | null>(null);
  const [biometricEnabled, setBiometricEnabled] = useState(false);
  const [biometricAvailable, setBiometricAvailable] = useState(false);
  const [lastBackupAt, setLastBackupAt] = useState<string | null>(null);
  const [persisted, setPersisted] = useState<boolean | null>(null);

  const [mvk, setMvk] = useState<string | null>(null);
  const [payload, setPayload] = useState<VaultPayload | null>(null);
  const [selectedCaseId, setSelectedCaseId, backToCases] = useNyayaHistoryValue<string>(
    'vaultCaseId',
    null
  );

  const [passphrase, setPassphrase] = useState('');
  const [confirmPassphrase, setConfirmPassphrase] = useState('');
  const [recoveryMode, setRecoveryMode] = useState(false);
  const [recoveryInput, setRecoveryInput] = useState('');
  const [newRecoveryPass, setNewRecoveryPass] = useState('');
  const [freshRecoveryWords, setFreshRecoveryWords] = useState<string[] | null>(null);
  const [pendingPinSetup, setPendingPinSetup] = useState<{
    mvk: string;
    payload: VaultPayload;
    recoveryWords: string[];
  } | null>(null);
  const [pinSetupOpen, setPinSetupOpen] = useState(false);
  const [usePassphraseUnlock, setUsePassphraseUnlock] = useState(false);
  const [showBackupOptions, setShowBackupOptions] = useState(false);
  const [backupPassphrase, setBackupPassphrase] = useState('');
  const [biometricBusy, setBiometricBusy] = useState(false);

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [printTarget, setPrintTarget] = useState<PrintTarget>(null);

  // Vault v3 Filter & Compare UI state
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTagFilter, setActiveTagFilter] = useState<string | 'ALL'>('ALL');
  const [showCompare, setShowCompare] = useState(false);

  // New Case Form
  const [caseTitle, setCaseTitle] = useState('');
  const [caseCategory, setCaseCategory] = useState('Consumer / ಗ್ರಾಹಕ');
  const [caseForum, setCaseForum] = useState('');
  const [caseNumberInput, setCaseNumberInput] = useState('');
  const [caseDate, setCaseDate] = useState('');
  const [caseSummary, setCaseSummary] = useState('');

  // Editable Key Notes for Selected Case
  const [notesDraft, setNotesDraft] = useState('');

  // New Timeline Form
  const [eventDate, setEventDate] = useState('');
  const [eventDesc, setEventDesc] = useState('');
  const [eventTag, setEventTag] = useState<SourceTag>('USER_STATEMENT');

  // New Evidence Form (with optional local SHA-256 BSA Sec. 63 hash)
  const [evLabel, setEvLabel] = useState('');
  const [evHasOriginal, setEvHasOriginal] = useState(true);
  const [evBsaReady, setEvBsaReady] = useState(false);
  const [evHashHex, setEvHashHex] = useState('');
  const [evHashFileName, setEvHashFileName] = useState('');
  const [hashingFile, setHashingFile] = useState(false);

  const idleTimerRef = useRef<number | null>(null);
  const visibilityTimerRef = useRef<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const hashFileRef = useRef<HTMLInputElement | null>(null);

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
        if (navigator.storage?.persisted) {
          const isPersisted = await navigator.storage.persisted();
          if (active) setPersisted(isPersisted);
        }
      } catch {
        if (active) setError(lang === 'kn' ? 'ಸ್ಥಳೀಯ ಸ್ಟೋರೇಜ್ ಓದಲಾಗಲಿಲ್ಲ.' : 'Could not read local storage.');
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [lang]);

  useEffect(() => {
    if (pendingPinSetup || (storedPin && !mvk)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pendingPinSetup, storedPin, mvk]);

  // Sync key notes draft whenever selected case changes
  useEffect(() => {
    const curr = payload?.cases.find((c) => c.id === selectedCaseId);
    setNotesDraft(curr ? asVaultCaseV3(curr).keyNotes ?? '' : '');
  }, [selectedCaseId, payload]);

  // Lock after three minutes idle or after fifteen seconds in the background.
  useEffect(() => {
    if (!mvk) return;
    const resetTimer = () => {
      if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
      idleTimerRef.current = window.setTimeout(() => {
        clearUnlockedVault(
          lang === 'kn'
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
            lang === 'kn'
              ? '15 ಸೆಕೆಂಡ್‌ಗಿಂತ ಹೆಚ್ಚು ಆಪ್‌ನಿಂದ ದೂರವಿದ್ದರಿಂದ ವಾಲ್ಟ್ ಲಾಕ್ ಆಗಿದೆ.'
              : 'Vault locked after the app stayed in the background for over 15 seconds.'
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
  }, [mvk, lang]);

  function clearUnlockedVault(message: string) {
    setMvk(null);
    setPayload(null);
    setFreshRecoveryWords(null);
    setPendingPinSetup(null);
    setPinSetupOpen(false);
    setUsePassphraseUnlock(false);
    setPassphrase('');
    setConfirmPassphrase('');
    setRecoveryInput('');
    setNewRecoveryPass('');
    setRecoveryMode(false);
    setSelectedCaseId(null);
    setNotesDraft('');
    setCaseTitle('');
    setCaseForum('');
    setCaseNumberInput('');
    setCaseSummary('');
    setCaseCategory('Consumer / ಗ್ರಾಹಕ');
    setCaseDate('');
    setEventDate('');
    setEventDesc('');
    setEventTag('USER_STATEMENT');
    setEvLabel('');
    setEvHasOriginal(true);
    setEvBsaReady(false);
    setEvHashHex('');
    setEvHashFileName('');
    setBackupPassphrase('');
    setShowBackupOptions(false);
    setPrintTarget(null);
    setShowCompare(false);
    setSearchQuery('');
    setActiveTagFilter('ALL');
    setHashingFile(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (hashFileRef.current) hashFileRef.current.value = '';
    setError(null);
    setNotice(message);
  }

  function handleQuickExit() {
    clearUnlockedVault(lang === 'kn' ? 'ವಾಲ್ಟ್ ಲಾಕ್ ಮಾಡಲಾಗಿದೆ.' : 'Vault locked.');
    window.location.replace('https://www.google.com');
  }

  function handleLockVault() {
    clearUnlockedVault(lang === 'kn' ? 'ವಾಲ್ಟ್ ಸುರಕ್ಷಿತವಾಗಿ ಲಾಕ್ ಆಗಿದೆ.' : 'Vault locked securely.');
  }

  async function requestPersistence() {
    if (navigator.storage?.persist) {
      const granted = await navigator.storage.persist();
      setPersisted(granted);
    }
  }

  function triggerPrint(target: PrintTarget) {
    setPrintTarget(target);
    window.setTimeout(() => {
      window.print();
    }, 150);
  }

  async function handleSetupVault(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setNotice(null);
    if (passphrase.trim().length < 8) {
      setError(lang === 'kn' ? 'ಪಾಸ್‌ವರ್ಡ್ ಕನಿಷ್ಠ 8 ಅಕ್ಷರಗಳಿರಬೇಕು.' : 'Passphrase must be at least 8 characters.');
      return;
    }
    if (passphrase !== confirmPassphrase) {
      setError(lang === 'kn' ? 'ಎರಡೂ ಪಾಸ್‌ವರ್ಡ್‌ಗಳು ಹೊಂದಾಣಿಕೆಯಾಗುತ್ತಿಲ್ಲ.' : 'Passphrases do not match.');
      return;
    }
    setBusy(true);
    try {
      const created = await createVaultBundle(passphrase);
      await saveStoredVault(created.bundle, null);
      await requestPersistence();
      setBundle(created.bundle);
      setPendingPinSetup({
        mvk: created.mvk,
        payload: { schemaVersion: '1.0', cases: [] },
        recoveryWords: created.recoveryWords
      });
      setPassphrase('');
      setConfirmPassphrase('');
    } catch {
      setError(lang === 'kn' ? 'ವಾಲ್ಟ್ ರಚಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.' : 'Failed to create encrypted vault.');
    } finally {
      setBusy(false);
    }
  }

  async function handleSetupPin(pin: string) {
    const keyToWrap = pendingPinSetup?.mvk ?? mvk;
    if (!keyToWrap) throw new Error('The vault must be unlocked before configuring a PIN.');
    const wrap = await wrapVaultKeyWithPin(keyToWrap, pin);
    await saveStoredVaultPin(wrap);
    const record = await loadStoredVaultPin();
    if (!record) throw new Error('The local PIN record could not be read after saving.');
    setStoredPin(record);
    if (pendingPinSetup) {
      setMvk(pendingPinSetup.mvk);
      setPayload(pendingPinSetup.payload);
      setFreshRecoveryWords(pendingPinSetup.recoveryWords);
      setPendingPinSetup(null);
      setSelectedCaseId(null);
    }
    setPinSetupOpen(false);
    setNotice(
      lang === 'kn'
        ? 'ಸ್ಥಳೀಯ 4-ಅಂಕಿಯ PIN ಸಿದ್ಧವಾಗಿದೆ. ನಿಮ್ಮ .nyayavault ಬ್ಯಾಕಪ್‌ಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಇಡಿ.'
        : 'Your local 4-digit PIN is ready. Keep your .nyayavault backups safe.'
    );
  }

  async function handleUnlockWithPin(pin: string) {
    if (!bundle || !storedPin) throw new Error('No local PIN is configured.');
    const unlocked = await unlockWithPin(bundle, storedPin.wrap, pin);
    setMvk(unlocked.mvk);
    setPayload(unlocked.payload);
    setSelectedCaseId(null);
    setUsePassphraseUnlock(false);
    setNotice(null);
  }

  async function handleUnlockWithBiometric() {
    if (!bundle || !biometricEnabled) throw new Error('Biometric unlock is not configured.');
    const record = await loadStoredVaultBiometric();
    if (!record) throw new Error('Biometric unlock is not configured.');
    const key = await unlockWithBiometricRecord(record);
    const unlocked = await unlockWithVaultKey(bundle, key);
    setMvk(unlocked.mvk);
    setPayload(unlocked.payload);
    setSelectedCaseId(null);
    setUsePassphraseUnlock(false);
    setNotice(null);
  }

  async function handleBiometricFallbackUnlock() {
    setBusy(true);
    setError(null);
    try {
      await handleUnlockWithBiometric();
    } catch {
      setError(
        lang === 'kn'
          ? 'ಬಯೋಮೆಟ್ರಿಕ್ ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಳ್ಳಲಿಲ್ಲ. ಪಾಸ್‌ಫ್ರೇಸ್ ಬಳಸಿ.'
          : 'Biometric verification did not complete. Use your passphrase.'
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
        setNotice(
          lang === 'kn' ? 'ಬಯೋಮೆಟ್ರಿಕ್ ಅನ್‌ಲಾಕ್ ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ.' : 'Biometric unlock disabled.'
        );
      } else {
        if (!mvk || !biometricAvailable) {
          throw new Error('Unlock the vault and use a supported platform authenticator first.');
        }
        const record = await createBiometricUnlockRecord(mvk);
        await saveStoredVaultBiometric(record);
        const saved = await loadStoredVaultBiometric();
        if (!saved) throw new Error('The biometric credential could not be saved locally.');
        setBiometricEnabled(true);
        setNotice(
          lang === 'kn'
            ? 'ಫಿಂಗರ್‌ಪ್ರಿಂಟ್ / Face Unlock ಈ ಸಾಧನದಲ್ಲಿ ಸಿದ್ಧವಾಗಿದೆ.'
            : 'Biometric unlock is ready on this device.'
        );
      }
    } catch {
      setError(
        lang === 'kn'
          ? 'ಈ ಸಾಧನದಲ್ಲಿ ಬಯೋಮೆಟ್ರಿಕ್ ಅನ್‌ಲಾಕ್ ಹೊಂದಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. PIN ಇನ್ನೂ ಲಭ್ಯವಿದೆ.'
          : 'Could not configure biometric unlock on this device. Your PIN remains available.'
      );
    } finally {
      setBiometricBusy(false);
    }
  }

  async function handleUnlockVault(e: FormEvent) {
    e.preventDefault();
    if (!bundle) return;
    setError(null);
    setNotice(null);
    setBusy(true);
    try {
      const unlocked = await unlockWithPassphrase(bundle, passphrase);
      setMvk(unlocked.mvk);
      setPayload(unlocked.payload);
      setSelectedCaseId(null);
      setPassphrase('');
      setUsePassphraseUnlock(false);
      setRecoveryMode(false);
    } catch {
      setError(
        lang === 'kn'
          ? 'ತಪ್ಪಾದ ಪಾಸ್‌ವರ್ಡ್. ದಯವಿಟ್ಟು ಮರುಪ್ರಯತ್ನಿಸಿ ಅಥವಾ 24-ಪದಗಳ Recovery Key ಬಳಸಿ.'
          : 'Incorrect passphrase. Please retry or use your 24-word Recovery Key.'
      );
    } finally {
      setBusy(false);
    }
  }

  async function handleRecoveryReset(e: FormEvent) {
    e.preventDefault();
    if (!bundle) return;
    setError(null);
    setNotice(null);
    if (newRecoveryPass.trim().length < 8) {
      setError(lang === 'kn' ? 'ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ ಕನಿಷ್ಠ 8 ಅಕ್ಷರಗಳಿರಬೇಕು.' : 'New passphrase must be at least 8 characters.');
      return;
    }
    setBusy(true);
    try {
      const unlocked = await unlockWithRecoveryKey(bundle, recoveryInput);
      const updated = await rewrapPassphrase(bundle, unlocked.mvk, newRecoveryPass);
      await saveStoredVault(updated);
      setBundle(updated);
      setMvk(unlocked.mvk);
      setPayload(unlocked.payload);
      setSelectedCaseId(null);
      setRecoveryMode(false);
      setUsePassphraseUnlock(false);
      setRecoveryInput('');
      setNewRecoveryPass('');
      setNotice(
        lang === 'kn'
          ? 'Recovery Key ಮೂಲಕ ಪಾಸ್‌ವರ್ಡ್ ಯಶಸ್ವಿಯಾಗಿ ಬದಲಾಯಿಸಲಾಗಿದೆ!'
          : 'Passphrase successfully reset using your Recovery Key!'
      );
    } catch {
      setError(
        lang === 'kn'
          ? '24-ಪದಗಳ Recovery Key ತಪ್ಪಾಗಿದೆ. ಪದಗಳನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಪರಿಶೀಲಿಸಿ.'
          : 'Invalid 24-word Recovery Key. Please check spelling and word order.'
      );
    } finally {
      setBusy(false);
    }
  }

  async function handleRestoreCaseVersion(caseId: string, versionNumber: number) {
    if (!payload) return;
    const restored = buildRestoredVaultPayload(payload, caseId, versionNumber);
    if (!restored) return;
    await persistPayload(restored.nextPayload, restored.reason);
    setNotice(
      lang === 'kn'
        ? `ಪ್ರಕರಣವನ್ನು ಆವೃತ್ತಿ v${versionNumber} ಗೆ ಮರುಸ್ಥಾಪಿಸಲಾಗಿದೆ (ಹೊಸ ಆವೃತ್ತಿ v${restored.newVersion}).`
        : `Case restored to v${versionNumber} (saved as new version v${restored.newVersion}).`
    );
  }

  async function persistPayload(
    nextPayload: VaultPayload,
    reasonOverride?: { kn: string; en: string }
  ) {
    nextPayload = recordVaultVersionTransition(payload, nextPayload, reasonOverride);
    if (!bundle || !mvk) return;
    const nextBundle = await updateVaultData(bundle, mvk, nextPayload);
    await saveStoredVault(nextBundle);
    setBundle(nextBundle);
    setPayload(nextPayload);
  }

  async function handleAddCase(e: FormEvent) {
    e.preventDefault();
    if (!payload || !caseTitle.trim()) return;
    const now = new Date().toISOString();
    const newCase: VaultCaseV3 = {
      id: `case_${Date.now()}`,
      title: caseTitle.trim(),
      category: caseCategory,
      forum: caseForum.trim() || (lang === 'kn' ? 'ನಿರ್ಧರಿಸಬೇಕಿದೆ' : 'To be determined'),
      caseNumber: caseNumberInput.trim() || undefined,
      incidentDate: caseDate,
      summary: caseSummary.trim(),
      keyNotes: '',
      tags: [],
      deadlines: [],
      timeline: [],
      evidence: [],
      createdAt: now,
      updatedAt: now
    };
    const nextPayload: VaultPayload = {
      ...payload,
      cases: [newCase, ...payload.cases]
    };
    await persistPayload(nextPayload);
    setSelectedCaseId(newCase.id);
    setCaseTitle('');
    setCaseForum('');
    setCaseNumberInput('');
    setCaseDate('');
    setCaseSummary('');
    setNotice(lang === 'kn' ? 'ಹೊಸ ಕೇಸ್ ಎನ್‌ಕ್ರಿಪ್ಟ್ ಆಗಿ ಸೇವ್ ಆಗಿದೆ.' : 'New case encrypted and saved locally.');
  }

  async function handleAddTimeline(e: FormEvent) {
    e.preventDefault();
    if (!payload || !selectedCaseId || !eventDesc.trim()) return;
    const now = new Date().toISOString();
    const nextCases = payload.cases.map((c) => {
      if (c.id !== selectedCaseId) return c;
      const nextVer = c.timeline.length + 1;
      return {
        ...c,
        updatedAt: now,
        timeline: [
          ...c.timeline,
          {
            id: `ev_${Date.now()}`,
            eventDate: eventDate || now.slice(0, 10),
            description: eventDesc.trim(),
            sourceTag: eventTag,
            version: nextVer,
            createdAt: now
          }
        ].sort((a, b) => a.eventDate.localeCompare(b.eventDate))
      };
    });
    await persistPayload({ ...payload, cases: nextCases });
    setEventDate('');
    setEventDesc('');
  }

  async function handleComputeLocalHash(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setHashingFile(true);
    try {
      const buf = await file.arrayBuffer();
      const digest = await sha256Hex(buf);
      setEvHashHex(digest);
      setEvHashFileName(file.name);
      if (!evLabel.trim()) {
        setEvLabel(file.name);
      }
      setEvBsaReady(true);
    } catch {
      setError(lang === 'kn' ? 'SHA-256 ಹ್ಯಾಶ್ ಲೆಕ್ಕಹಾಕಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.' : 'Could not compute SHA-256 hash.');
    } finally {
      setHashingFile(false);
      if (hashFileRef.current) hashFileRef.current.value = '';
    }
  }

  async function handleAddEvidence(e: FormEvent) {
    e.preventDefault();
    if (!payload || !selectedCaseId || !evLabel.trim()) return;
    const now = new Date().toISOString();
    const cleanHash = evHashHex.trim();
    const newItem: EvidenceItemV3 = {
      id: `doc_${Date.now()}`,
      label: evLabel.trim(),
      hasOriginal: evHasOriginal,
      bsa63Ready: evBsaReady,
      ...(cleanHash
        ? {
            sha256: cleanHash,
            ...(evHashFileName ? { fileName: evHashFileName } : {}),
            hashComputedAt: now
          }
        : {})
    };
    const nextCases = payload.cases.map((c) => {
      if (c.id !== selectedCaseId) return c;
      return {
        ...c,
        updatedAt: now,
        evidence: [...c.evidence, newItem]
      };
    });
    await persistPayload({ ...payload, cases: nextCases });
    setEvLabel('');
    setEvHasOriginal(true);
    setEvBsaReady(false);
    setEvHashHex('');
    setEvHashFileName('');
  }

  async function handleToggleTag(tag: string) {
    if (!payload || !selectedCaseId) return;
    const now = new Date().toISOString();
    const nextCases = payload.cases.map((c) => {
      if (c.id !== selectedCaseId) return c;
      const v3 = asVaultCaseV3(c);
      const updated: VaultCaseV3 = {
        ...v3,
        updatedAt: now,
        tags: toggleCaseTag(v3.tags, tag)
      };
      return updated;
    });
    await persistPayload(
      { ...payload, cases: nextCases },
      { kn: 'ಕೇಸ್ ಟ್ಯಾಗ್‌ಗಳನ್ನು ನವೀಕರಿಸಲಾಗಿದೆ', en: 'Case tags updated' }
    );
  }

  async function handleAddDeadline(label: string, dueDate: string, kind: CaseDeadlineKind) {
    if (!payload || !selectedCaseId) return;
    const now = new Date().toISOString();
    const nextDl: CaseDeadline = {
      id: `dl_${Date.now()}`,
      label,
      dueDate,
      kind,
      completed: false
    };
    const nextCases = payload.cases.map((c) => {
      if (c.id !== selectedCaseId) return c;
      const v3 = asVaultCaseV3(c);
      const updated: VaultCaseV3 = {
        ...v3,
        updatedAt: now,
        deadlines: [...getCaseDeadlines(c), nextDl]
      };
      return updated;
    });
    await persistPayload(
      { ...payload, cases: nextCases },
      { kn: 'ಕಾಲಮಿತಿ / ವಿಚಾರಣೆ ಗಡುವು ಸೇರಿಸಲಾಗಿದೆ', en: 'Limitation / hearing deadline added' }
    );
  }

  async function handleToggleDeadlineComplete(deadlineId: string) {
    if (!payload || !selectedCaseId) return;
    const now = new Date().toISOString();
    const nextCases = payload.cases.map((c) => {
      if (c.id !== selectedCaseId) return c;
      const v3 = asVaultCaseV3(c);
      const updated: VaultCaseV3 = {
        ...v3,
        updatedAt: now,
        deadlines: getCaseDeadlines(c).map((d) =>
          d.id === deadlineId ? { ...d, completed: !d.completed } : d
        )
      };
      return updated;
    });
    await persistPayload(
      { ...payload, cases: nextCases },
      { kn: 'ಗಡುವು ಸ್ಥಿತಿ ನವೀಕರಿಸಲಾಗಿದೆ', en: 'Deadline status updated' }
    );
  }

  async function handleDeleteDeadline(deadlineId: string) {
    if (!payload || !selectedCaseId) return;
    const now = new Date().toISOString();
    const nextCases = payload.cases.map((c) => {
      if (c.id !== selectedCaseId) return c;
      const v3 = asVaultCaseV3(c);
      const updated: VaultCaseV3 = {
        ...v3,
        updatedAt: now,
        deadlines: getCaseDeadlines(c).filter((d) => d.id !== deadlineId)
      };
      return updated;
    });
    await persistPayload(
      { ...payload, cases: nextCases },
      { kn: 'ಗಡುವು ತೆಗೆಯಲಾಗಿದೆ', en: 'Deadline removed' }
    );
  }

  async function handleSaveKeyNotes() {
    if (!payload || !selectedCaseId) return;
    const now = new Date().toISOString();
    const nextCases = payload.cases.map((c) => {
      if (c.id !== selectedCaseId) return c;
      const v3 = asVaultCaseV3(c);
      const updated: VaultCaseV3 = {
        ...v3,
        updatedAt: now,
        keyNotes: notesDraft.trim()
      };
      return updated;
    });
    await persistPayload(
      { ...payload, cases: nextCases },
      { kn: 'ವಕೀಲರ ಪ್ರಮುಖ ಟಿಪ್ಪಣಿ ಸೇವ್ ಮಾಡಲಾಗಿದೆ', en: 'Advocate key notes saved' }
    );
    setNotice(lang === 'kn' ? 'ಪ್ರಮುಖ ಟಿಪ್ಪಣಿಗಳು ಎನ್‌ಕ್ರಿಪ್ಟ್ ಆಗಿ ಸೇವ್ ಆಗಿವೆ.' : 'Key notes encrypted and saved.');
  }

  async function handleDeleteCase(caseId: string) {
    if (!payload) return;
    const nextCases = payload.cases.filter((c) => c.id !== caseId);
    await persistPayload({ ...payload, cases: nextCases });
    setSelectedCaseId(nextCases[0]?.id ?? null);
  }

  async function handleExportBackup() {
    if (!bundle) return;
    setError(null);
    setBusy(true);
    try {
      let exportBundle = bundle;
      if (backupPassphrase.trim()) {
        if (backupPassphrase.trim().length < 6) {
          throw new Error(
            lang === 'kn'
              ? 'ಬ್ಯಾಕಪ್ ಪಾಸ್‌ಫ್ರೇಸ್ ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳಿರಬೇಕು.'
              : 'Backup passphrase must be at least 6 characters.'
          );
        }
        if (!mvk) {
          throw new Error(
            lang === 'kn'
              ? 'ಹೊಸ ಬ್ಯಾಕಪ್ ಪಾಸ್‌ಫ್ರೇಸ್ ಬಳಸಲು ಮೊದಲು ವಾಲ್ಟ್ ತೆರೆಯಿರಿ.'
              : 'Unlock the vault to use a separate backup passphrase.'
          );
        }
        exportBundle = await createPassphraseProtectedBackup(bundle, mvk, backupPassphrase);
      }
      const blob = new Blob([JSON.stringify(exportBundle, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `nyaya-devate-backup-${new Date().toISOString().slice(0, 10)}.nyayavault`;
      a.click();
      URL.revokeObjectURL(url);
      const ts = await markVaultBackedUp();
      setLastBackupAt(ts);
      setBackupPassphrase('');
      setShowBackupOptions(false);
      setNotice(
        lang === 'kn'
          ? 'ಎನ್‌ಕ್ರಿಪ್ಟ್ ಆದ .nyayavault ಬ್ಯಾಕಪ್ ಫೈಲ್ ಡೌನ್‌ಲೋಡ್ ಆಗಿದೆ!'
          : 'Encrypted .nyayavault backup file downloaded!'
      );
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : lang === 'kn'
            ? 'ಬ್ಯಾಕಪ್ ರಚಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.'
            : 'Could not create the backup.'
      );
    } finally {
      setBusy(false);
    }
  }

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
      await saveStoredVault(parsed, new Date().toISOString());
      clearVaultPinLockout();
      setBundle(parsed);
      setStoredPin(null);
      setBiometricEnabled(false);
      setMvk(null);
      setPayload(null);
      setPendingPinSetup(null);
      setPassphrase('');
      setRecoveryInput('');
      setUsePassphraseUnlock(false);
      setPinSetupOpen(false);
      setNotice(
        lang === 'kn'
          ? '.nyayavault ಬ್ಯಾಕಪ್ ಆಮದು ಆಗಿದೆ! ಈಗ ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್ ಹಾಕಿ ತೆರೆಯಿರಿ.'
          : '.nyayavault backup imported! Enter your passphrase to unlock.'
      );
    } catch {
      setError(
        lang === 'kn'
          ? 'ಈ ಫೈಲ್ ಮಾನ್ಯವಾದ .nyayavault ಬ್ಯಾಕಪ್ ಅಲ್ಲ.'
          : 'This file is not a valid .nyayavault backup.'
      );
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  }

  async function handleWipeLocalVault() {
    const ok = window.confirm(
      lang === 'kn'
        ? 'ಎಚ್ಚರಿಕೆ: ಈ ಸಾಧನದಲ್ಲಿರುವ ವಾಲ್ಟ್ ಸಂಪೂರ್ಣ ಅಳಿಸಿಹೋಗುತ್ತದೆ. ಮೊದಲು .nyayavault ಬ್ಯಾಕಪ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿಕೊಂಡಿದ್ದೀರಾ?'
        : 'WARNING: This permanently deletes the local vault on this device. Have you downloaded your .nyayavault backup?'
    );
    if (!ok) return;
    await deleteStoredVault();
    await deleteStoredVaultPin();
    await deleteStoredVaultBiometric();
    clearVaultPinLockout();
    setBundle(null);
    setStoredPin(null);
    setBiometricEnabled(false);
    setMvk(null);
    setPayload(null);
    setFreshRecoveryWords(null);
    setPendingPinSetup(null);
    setLastBackupAt(null);
  }

  const allCases = payload?.cases ?? [];
  const filteredCases = filterVaultCases(allCases, searchQuery, activeTagFilter);
  const allVaultTags = collectAllVaultTags(allCases);
  const vaultAlerts = collectVaultAlerts(allCases);
  const selectedCase = allCases.find((c) => c.id === selectedCaseId) ?? null;
  const selectedCaseV3 = selectedCase ? asVaultCaseV3(selectedCase) : null;
  const selectedEvidenceV3 = selectedCase ? getCaseEvidenceV3(selectedCase) : [];
  const selectedReadiness = selectedCase ? computeEvidenceReadiness(selectedCase) : null;

  const tagLabel = (tag: SourceTag) => {
    if (tag === 'USER_STATEMENT') return lang === 'kn' ? 'ಬಳಕೆದಾರರ ಹೇಳಿಕೆ' : 'User Statement';
    if (tag === 'DOCUMENT_FACT') return lang === 'kn' ? 'ದಾಖಲೆ-ಆಧಾರಿತ ಸತ್ಯ' : 'Document-Backed Fact';
    return lang === 'kn' ? 'ಸಿಸ್ಟಮ್ ನೋಟ್' : 'System Note';
  };

  if (loading) {
    return (
      <div className="p-8 text-center text-gold-300">
        {lang === 'kn' ? 'ಸ್ಥಳೀಯ ವಾಲ್ಟ್ ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...' : 'Checking local encrypted vault...'}
      </div>
    );
  }

  return (
    <div className="min-w-0 max-w-full space-y-6 overflow-x-clip">
      {/* Hidden Input for .nyayavault Import */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".nyayavault,.json"
        onClick={(e) => {
          e.currentTarget.value = '';
        }}
        onChange={handleImportBackup}
        className="hidden"
      />
      {/* Hidden Input for Local SHA-256 BSA Sec. 63 Hash */}
      <input
        ref={hashFileRef}
        type="file"
        onClick={(e) => {
          e.currentTarget.value = '';
        }}
        onChange={handleComputeLocalHash}
        className="hidden"
      />

      {/* Top Vault Security Control Bar */}
      <div className={`no-print surface-panel min-w-0 max-w-full border-emerald-500/30 flex flex-wrap items-center justify-between gap-3 ${bundle && !mvk ? 'p-2.5 sm:p-5 gap-2' : 'p-4 sm:p-5'}`}>
        <div className={`flex min-w-0 items-center gap-2 sm:gap-3 ${bundle && !mvk ? 'flex-none' : 'flex-1'}`}>
          <div className={`${bundle && !mvk ? 'h-8 w-8' : 'h-10 w-10'} shrink-0 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-300`}>
            {mvk ? <Unlock className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
          </div>
          <div className="min-w-0">
            <h2 className={`break-words font-bold text-gold-400 ${bundle && !mvk ? 'text-xs leading-snug' : 'text-base md:text-lg'}`}>
              {bundle && !mvk
                ? '.nyayavault'
                : `.nyayavault — ${
                    lang === 'kn' ? 'ಖಾಸಗಿ ಎನ್‌ಕ್ರಿಪ್ಟೆಡ್ ಕೇಸ್ ವಾಲ್ಟ್' : 'Private Encrypted Case Vault'
                  }`}
            </h2>
            <p className={`text-xs text-emerald-300/90 ${bundle && !mvk ? 'hidden' : ''}`}>
              {lang === 'kn'
                ? 'AES-256-GCM • Case Summary PDF • ದೃಶ್ಯ ಟೈಮ್‌ಲೈನ್ • BSA 63 SHA-256 • 100% ಸ್ಥಳೀಯ'
                : 'AES-256-GCM • Case Summary PDF • Visual Timeline • BSA 63 SHA-256 • 100% Local'}
            </p>
          </div>
        </div>

        <div className={`flex max-w-full flex-wrap items-center ${bundle && !mvk ? 'gap-1' : 'gap-2'}`}>
          {mvk && allCases.length >= 2 && (
            <button
              type="button"
              onClick={() => setShowCompare((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gold-500/15 border border-gold-400/45 text-xs text-gold-200 hover:bg-gold-500/25"
            >
              <Layers className="w-3.5 h-3.5" />
              {lang === 'kn' ? 'ಕೇಸ್ ಹೋಲಿಕೆ' : 'Compare Cases'}
            </button>
          )}
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            aria-label={lang === 'kn' ? 'ಬ್ಯಾಕಪ್ ಆಮದು' : 'Import .nyayavault'}
            title={lang === 'kn' ? 'ಬ್ಯಾಕಪ್ ಆಮದು' : 'Import .nyayavault'}
            className={`inline-flex items-center rounded-lg bg-navy-800 border border-gold-500/40 text-xs text-gold-300 hover:bg-navy-700 ${bundle && !mvk ? 'min-h-8 min-w-8 justify-center p-1.5' : 'gap-1.5 px-3 py-1.5'}`}
          >
            <Upload className="w-3.5 h-3.5" />
            <span className={bundle && !mvk ? 'sr-only' : ''}>
              {lang === 'kn' ? 'ಬ್ಯಾಕಪ್ ಆಮದು' : 'Import .nyayavault'}
            </span>
          </button>
          {bundle && (
            <button
              type="button"
              onClick={() => {
                setShowBackupOptions((shown) => !shown);
                setBackupPassphrase('');
                setError(null);
              }}
              aria-label={lang === 'kn' ? 'ಬ್ಯಾಕಪ್ ಡೌನ್‌ಲೋಡ್' : 'Export Backup'}
              title={lang === 'kn' ? 'ಬ್ಯಾಕಪ್ ಡೌನ್‌ಲೋಡ್' : 'Export Backup'}
              className={`inline-flex items-center rounded-lg bg-emerald-900/60 border border-emerald-500/50 text-xs text-emerald-200 hover:bg-emerald-800/60 ${bundle && !mvk ? 'min-h-8 min-w-8 justify-center p-1.5' : 'gap-1.5 px-3 py-1.5'}`}
            >
              <Download className="w-3.5 h-3.5" />
              <span className={bundle && !mvk ? 'sr-only' : ''}>
                {lang === 'kn' ? 'ಬ್ಯಾಕಪ್ ಡೌನ್‌ಲೋಡ್' : 'Export Backup'}
              </span>
            </button>
          )}
          {mvk && !storedPin && (
            <button
              type="button"
              onClick={() => setPinSetupOpen(true)}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-gold-400/45 bg-gold-500/15 px-3 py-1.5 text-xs font-semibold text-gold-200 hover:bg-gold-500/25"
            >
              <Lock className="h-3.5 w-3.5" />
              {lang === 'kn' ? 'PIN ಹೊಂದಿಸಿ' : 'Set up PIN'}
            </button>
          )}
          {mvk && biometricAvailable && (
            <button
              type="button"
              onClick={() => void handleToggleBiometric()}
              disabled={biometricBusy}
              aria-pressed={biometricEnabled}
              className={`inline-flex min-h-10 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition disabled:opacity-50 ${
                biometricEnabled
                  ? 'border-emerald-400/45 bg-emerald-500/15 text-emerald-200'
                  : 'border-ivory/20 bg-navy-800 text-ivory hover:border-emerald-400/45'
              }`}
            >
              <Fingerprint className="h-3.5 w-3.5" />
              {lang === 'kn' ? 'ಫಿಂಗರ್‌ಪ್ರಿಂಟ್ / Face Unlock' : 'Biometric Unlock'}
              <span className="text-[10px]">{biometricEnabled ? 'ON' : 'OFF'}</span>
            </button>
          )}
          {mvk && (
            <button
              type="button"
              onClick={handleLockVault}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-gold-400/45 bg-navy-800 px-3 py-1.5 text-xs font-bold text-ivory hover:bg-navy-700"
            >
              <Lock className="w-3.5 h-3.5" />
              {lang === 'kn' ? '🔒 ಲಾಕ್' : 'Lock'}
            </button>
          )}
          <button
            type="button"
            onClick={handleQuickExit}
            aria-label={lang === 'kn' ? 'ತ್ವರಿತ ನಿರ್ಗಮನ' : 'Quick Exit'}
            title={lang === 'kn' ? 'ತ್ವರಿತ ನಿರ್ಗಮನ' : 'Quick Exit'}
            className={`inline-flex items-center rounded-lg bg-red-900/70 border border-red-500/60 text-xs font-semibold text-red-100 hover:bg-red-800 ${bundle && !mvk ? 'min-h-8 min-w-8 justify-center p-1.5' : 'gap-1.5 px-3 py-1.5'}`}
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className={bundle && !mvk ? 'sr-only' : ''}>
              {lang === 'kn' ? 'ತ್ವರಿತ ನಿರ್ಗಮನ' : 'Quick Exit'}
            </span>
          </button>
        </div>
      </div>

      {showBackupOptions && bundle && (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            void handleExportBackup();
          }}
          className="no-print surface-panel min-w-0 max-w-full border-emerald-500/25 p-4 sm:p-5 space-y-3"
        >
          <div className="space-y-1">
            <label htmlFor="vault-backup-passphrase" className="block text-xs font-semibold text-ivory">
              {lang === 'kn' ? 'ಐಚ್ಛಿಕ ಬ್ಯಾಕಪ್ ಪಾಸ್‌ಫ್ರೇಸ್' : 'Optional backup passphrase'}
            </label>
            <p className="text-[11px] leading-relaxed text-slateMuted">
              {lang === 'kn'
                ? 'ಖಾಲಿ ಬಿಡಿ: ಪ್ರಸ್ತುತ ವಾಲ್ಟ್ ಪಾಸ್‌ಫ್ರೇಸ್ ಉಳಿಯುತ್ತದೆ. ಬೇರೆ ಬ್ಯಾಕಪ್ ಪಾಸ್‌ಫ್ರೇಸ್ ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳಿರಲಿ; ಹೆಚ್ಚು ಉದ್ದವಾದದ್ದು ಇನ್ನಷ್ಟು ಬಲವಾದದ್ದು.'
                : 'Leave blank to keep your current vault passphrase. A separate backup passphrase needs 6+ characters; longer is stronger.'}
            </p>
          </div>
          <input
            id="vault-backup-passphrase"
            type="password"
            autoComplete="new-password"
            value={backupPassphrase}
            onChange={(event) => setBackupPassphrase(event.target.value)}
            disabled={!mvk}
            placeholder={
              !mvk
                ? lang === 'kn'
                  ? 'ಬೇರೆ ಪಾಸ್‌ಫ್ರೇಸ್‌ಗೆ ವಾಲ್ಟ್ ತೆರೆಯಿರಿ'
                  : 'Unlock to use a separate passphrase'
                : lang === 'kn'
                  ? '6+ ಅಕ್ಷರಗಳ ಬಲವಾದ ಬ್ಯಾಕಪ್ ಪಾಸ್‌ಫ್ರೇಸ್'
                  : 'Strong backup passphrase (6+ characters)'
            }
            className="surface-input"
          />
          <div className="flex flex-wrap gap-2">
            <button
              type="submit"
              disabled={busy}
              className="min-h-11 rounded-xl bg-emerald-500/20 px-4 py-2 text-xs font-bold text-emerald-100 hover:bg-emerald-500/30 disabled:opacity-50"
            >
              {busy
                ? lang === 'kn'
                  ? 'ಎನ್‌ಕ್ರಿಪ್ಟ್ ಆಗುತ್ತಿದೆ...'
                  : 'Encrypting...'
                : lang === 'kn'
                  ? 'ಎನ್‌ಕ್ರಿಪ್ಟ್ ಮಾಡಿದ ಬ್ಯಾಕಪ್ ಡೌನ್‌ಲೋಡ್'
                  : 'Download encrypted backup'}
            </button>
            <button
              type="button"
              onClick={() => setShowBackupOptions(false)}
              className="min-h-11 rounded-xl border border-ivory/15 px-4 py-2 text-xs text-ivory/80 hover:bg-navy-800"
            >
              {lang === 'kn' ? 'ರದ್ದು' : 'Cancel'}
            </button>
          </div>
        </form>
      )}

      {/* Safari / Eviction Persistence Warning */}
      {mvk && (
      <div className="no-print rounded-xl bg-amber-950/35 border border-amber-500/30 px-4 py-3 text-xs text-amber-200/95 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-2">
          <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <p>
            {lang === 'kn'
              ? 'ಬ್ಯಾಕಪ್ ಎಚ್ಚರಿಕೆ: ನಿಮ್ಮ ದಾಖಲೆಗಳು 100% ಈ ಸಾಧನದಲ್ಲೇ ಇರುತ್ತವೆ. ಫೋನ್/ಲ್ಯಾಪ್‌ಟಾಪ್ ಬದಲಿಸಿದರೆ, ಬ್ರೌಸರ್ ಡೇಟಾ/ಕ್ಯಾಶ್ ಅಳಿಸಿದರೆ ಅಥವಾ Safari 7 ದಿನ ನಿಷ್ಕ್ರಿಯವಾಗಿದ್ದರೆ ದಾಖಲೆಗಳು ಹೋಗಬಹುದು — ಪ್ರತಿ ಪ್ರಮುಖ ಬದಲಾವಣೆಯ ನಂತರ ಮೇಲಿನ ಬ್ಯಾಕಪ್ ಫೈಲ್ ಸೇವ್ (.nyayavault Export) ಬಟನ್ ಒತ್ತಿ ಸುರಕ್ಷಿತವಾಗಿ ಉಳಿಸಿಟ್ಟುಕೊಳ್ಳಿ.'
              : 'Backup Reminder: Your records stay 100% on this device. Changing your phone/device, clearing browser cache/data, or 7 days of Safari inactivity can erase local data — click Export Backup (.nyayavault) above after every major update.'}
          </p>
        </div>
        <span className="text-[11px] text-amber-300/90 whitespace-nowrap">
          {lastBackupAt
            ? `${lang === 'kn' ? 'ಕೊನೆಯ ಬ್ಯಾಕಪ್:' : 'Last backup:'} ${lastBackupAt.slice(0, 10)}`
            : lang === 'kn'
              ? 'ಇನ್ನೂ ಬ್ಯಾಕಪ್ ಮಾಡಿಲ್ಲ'
              : 'No backup downloaded yet'}
          {persisted !== null ? ` • Persistent: ${persisted ? 'Yes' : 'Browser Managed'}` : ''}
        </span>
      </div>
      )}

      {error && (
        <div className="no-print rounded-xl bg-red-950/60 border border-red-500/50 px-4 py-3 text-sm text-red-200">
          {error}
        </div>
      )}
      {notice && (
        (mvk || !storedPin || usePassphraseUnlock) &&
        <div className="no-print rounded-xl bg-emerald-950/60 border border-emerald-500/50 px-4 py-3 text-sm text-emerald-200">
          {notice}
        </div>
      )}

      {/* LOCAL LIMITATION & HEARING ALERTS ACROSS ALL CASES */}
      {mvk && payload && (
        <VaultAlertsBanner
          lang={lang}
          alerts={vaultAlerts}
          onSelectCase={(id) => setSelectedCaseId(id)}
        />
      )}

      {/* MULTI-CASE COMPARISON PANEL */}
      {mvk && payload && showCompare && allCases.length >= 2 && (
        <MultiCaseComparePanel
          lang={lang}
          cases={allCases}
          onSelectCase={(id) => setSelectedCaseId(id)}
          onClose={() => setShowCompare(false)}
        />
      )}

      {/* STATE 1: NO VAULT YET -> BALANCED 2-COLUMN SETUP */}
      {!bundle && (
        <div className="no-print grid lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 surface-panel border-emerald-500/25 p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-[11px] font-semibold">
                <Lock className="w-3.5 h-3.5" />
                {lang === 'kn' ? 'ಶೂನ್ಯ-ಜ್ಞಾನ (Zero-Knowledge) ಭದ್ರತೆ' : 'Zero-Knowledge Architecture'}
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-ivory leading-snug pt-1">
                {lang === 'kn'
                  ? 'ನಿಮ್ಮ ಕೇಸ್ ವಿವರಗಳು ನಿಮ್ಮ ಸಾಧನದಿಂದ ಹೊರಗೆ ಹೋಗುವುದಿಲ್ಲ'
                  : 'Your Case Records Stay Strictly on Your Device'}
              </h3>
              <p className="text-xs sm:text-sm text-slateMuted leading-relaxed">
                {lang === 'kn'
                  ? 'ಕೇಸ್ ಟಿಪ್ಪಣಿಗಳು, ದೃಶ್ಯ ಟೈಮ್‌ಲೈನ್, ಗಡುವುಗಳು ಮತ್ತು BSA Sec. 63 ಸಾಕ್ಷ್ಯ ಪಟ್ಟಿಗಳನ್ನು ಬ್ರೌಸರ್‌ನ ಒಳಗೇ ಎನ್‌ಕ್ರಿಪ್ಟ್ ಮಾಡಿ ಸಂಗ್ರಹಿಸುವ ಖಾಸಗಿ ಜಾಗ.'
                  : 'A private workspace that encrypts your case timelines, deadlines, notes, and BSA Sec. 63 evidence index locally inside your browser.'}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-3.5">
              <div className="surface-card p-3.5 space-y-1.5 h-full">
                <Lock className="w-4 h-4 text-emerald-300" />
                <h4 className="text-xs font-bold text-ivory">
                  {lang === 'kn' ? 'AES-256-GCM ಎನ್‌ಕ್ರಿಪ್ಷನ್' : 'AES-256-GCM Encryption'}
                </h4>
                <p className="text-[11px] text-slateMuted leading-relaxed">
                  {lang === 'kn'
                    ? 'ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್‌ನಿಂದಲೇ ಕೀ ರಚನೆಯಾಗುತ್ತದೆ; ಸರ್ವರ್‌ಗೆ ಅಪ್‌ಲೋಡ್ ಆಗುವುದಿಲ್ಲ.'
                    : 'Keys are derived locally from your passphrase; nothing is uploaded.'}
                </p>
              </div>

              <div className="surface-card p-3.5 space-y-1.5 h-full">
                <KeyRound className="w-4 h-4 text-gold-300" />
                <h4 className="text-xs font-bold text-ivory">
                  {lang === 'kn' ? '24-ಪದಗಳ Recovery Key' : '24-Word Recovery Key'}
                </h4>
                <p className="text-[11px] text-slateMuted leading-relaxed">
                  {lang === 'kn'
                    ? 'ಪಾಸ್‌ವರ್ಡ್ ಮರೆತರೆ ತೆರೆಯಲು ಮುದ್ರಿಸಿ ಇಟ್ಟುಕೊಳ್ಳುವ ತುರ್ತು ಕೀ.'
                    : 'Printable emergency key to recover access if you forget your passphrase.'}
                </p>
              </div>

              <div className="surface-card p-3.5 space-y-1.5 h-full">
                <FileCheck2 className="w-4 h-4 text-sky-300" />
                <h4 className="text-xs font-bold text-ivory">
                  {lang === 'kn' ? 'Case Summary PDF & SHA-256' : 'Case Summary PDF & SHA-256'}
                </h4>
                <p className="text-[11px] text-slateMuted leading-relaxed">
                  {lang === 'kn'
                    ? 'ವಕೀಲರಿಗೆ ಕೊಡಲು ಸ್ವಚ್ಛ A4 ಕೇಸ್ ಸಾರಾಂಶ PDF ಮತ್ತು BSA 63 ಹ್ಯಾಶ್ ಸೂಚ್ಯಂಕ.'
                    : 'Clean A4 advocate handoff PDF bundle with BSA Sec. 63 hash index.'}
                </p>
              </div>

              <div className="surface-card p-3.5 space-y-1.5 h-full">
                <Clock className="w-4 h-4 text-amber-300" />
                <h4 className="text-xs font-bold text-ivory">
                  {lang === 'kn' ? 'ಆಟೋ-ಲಾಕ್ & Quick Exit' : 'Auto-Lock & Quick Exit'}
                </h4>
                <p className="text-[11px] text-slateMuted leading-relaxed">
                  {lang === 'kn'
                    ? '3 ನಿಮಿಷ ನಿಷ್ಕ್ರಿಯವಾಗಿದ್ದರೆ ಅಥವಾ ಆಪ್‌ನಿಂದ 15 ಸೆಕೆಂಡ್‌ಗಿಂತ ಹೆಚ್ಚು ದೂರವಿದ್ದರೆ ಲಾಕ್ ಆಗುತ್ತದೆ.'
                    : 'Locks after 3 minutes idle or 15 seconds away from the app.'}
                </p>
              </div>
            </div>

            <p className="text-[11px] text-slateMuted border-t border-gold-500/15 pt-3 leading-relaxed">
              {lang === 'kn'
                ? 'ಸೂಚನೆ: ಇದು ಶೂನ್ಯ-ಜ್ಞಾನ ವಾಲ್ಟ್ ಆಗಿರುವುದರಿಂದ, ಪಾಸ್‌ವರ್ಡ್ ಮತ್ತು 24-ಪದಗಳ Recovery Key ಎರಡನ್ನೂ ಕಳೆದುಕೊಂಡರೆ ಡೇಟಾ ಮರುಪಡೆಯಲು ಸಾಧ್ಯವಿಲ್ಲ.'
                : 'Note: Because this is zero-knowledge, lost data cannot be recovered if both your passphrase and 24-word Recovery Key are lost.'}
            </p>
          </div>

          <form
            onSubmit={handleSetupVault}
            className="lg:col-span-6 surface-panel p-6 sm:p-7 flex flex-col justify-between gap-5"
          >
            <div className="space-y-2">
              <h3 className="text-lg sm:text-xl font-bold text-gold-300">
                {lang === 'kn' ? 'ಹೊಸ ಎನ್‌ಕ್ರಿಪ್ಟೆಡ್ ವಾಲ್ಟ್ ರಚಿಸಿ' : 'Create Your Private Encrypted Vault'}
              </h3>
              <p className="text-xs sm:text-sm text-slateMuted leading-relaxed">
                {lang === 'kn'
                  ? 'ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್ ನಮ್ಮ ಬಳಿ ಸೇವ್ ಆಗುವುದಿಲ್ಲ. ವಾಲ್ಟ್ ರಚಿಸಿದ ತಕ್ಷಣ ನಿಮಗೆ 24-ಪದಗಳ ತುರ್ತು Recovery Key ಸಿಗುತ್ತದೆ — ಅದನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಮುದ್ರಿಸಿಟ್ಟುಕೊಳ್ಳಿ.'
                  : 'Your passphrase is never stored on any server. Immediately after creation, you will receive a 24-word Emergency Recovery Key to print and store safely.'}
              </p>
            </div>

            <div className="space-y-4 flex-1 flex flex-col justify-center">
              <div className="space-y-1.5">
                <label htmlFor="vault-setup-pass" className="block text-xs font-semibold text-ivory/90">
                  {lang === 'kn' ? 'ಹೊಸ ವಾಲ್ಟ್ ಪಾಸ್‌ವರ್ಡ್' : 'New Vault Passphrase'}
                </label>
                <input
                  id="vault-setup-pass"
                  type="password"
                  autoComplete="new-password"
                  value={passphrase}
                  onChange={(e) => setPassphrase(e.target.value)}
                  placeholder={lang === 'kn' ? 'ಬಲವಾದ ಪಾಸ್‌ವರ್ಡ್ (ಕನಿಷ್ಠ 8 ಅಕ್ಷರ)' : 'Strong passphrase (min 8 characters)'}
                  className="surface-input"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="vault-setup-confirm" className="block text-xs font-semibold text-ivory/90">
                  {lang === 'kn' ? 'ಪಾಸ್‌ವರ್ಡ್ ದೃಢಪಡಿಸಿ' : 'Confirm Passphrase'}
                </label>
                <input
                  id="vault-setup-confirm"
                  type="password"
                  autoComplete="new-password"
                  value={confirmPassphrase}
                  onChange={(e) => setConfirmPassphrase(e.target.value)}
                  placeholder={lang === 'kn' ? 'ಅದೇ ಪಾಸ್‌ವರ್ಡ್ ಅನ್ನು ಮತ್ತೊಮ್ಮೆ ನಮೂದಿಸಿ' : 'Re-enter the same passphrase'}
                  className="surface-input"
                  required
                />
              </div>
            </div>

            <div className="space-y-3 pt-1">
              <button
                type="submit"
                disabled={busy}
                className="w-full py-3 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-sm shadow-lg shadow-gold-500/15 transition disabled:opacity-50"
              >
                {busy
                  ? lang === 'kn'
                    ? 'AES-256 ಕೀ ರಚಿಸಲಾಗುತ್ತಿದೆ...'
                    : 'Deriving AES-256 Key...'
                  : lang === 'kn'
                    ? 'ಎನ್‌ಕ್ರಿಪ್ಟೆಡ್ ವಾಲ್ಟ್ ರಚಿಸಿ'
                    : 'Create Encrypted Vault'}
              </button>
              <p className="text-[11px] text-center text-slateMuted">
                {lang === 'kn'
                  ? 'ಈಗಾಗಲೇ .nyayavault ಬ್ಯಾಕಪ್ ಇದ್ದರೆ ಮೇಲಿನ "ಬ್ಯಾಕಪ್ ಆಮದು" ಬಟನ್ ಬಳಸಿ.'
                  : 'Already have a .nyayavault backup? Use "Import .nyayavault" above.'}
              </p>
            </div>
          </form>
        </div>
      )}

      {pendingPinSetup && bundle && (
        <VaultPinLock mode="setup" lang={lang} onSetupPin={handleSetupPin} />
      )}

      {mvk && pinSetupOpen && (
        <div className="no-print flex min-w-0 max-w-full flex-col items-center">
          <VaultPinLock
            mode="setup"
            lang={lang}
            onSetupPin={handleSetupPin}
          />
          <button
            type="button"
            onClick={() => setPinSetupOpen(false)}
            className="mx-auto mt-2 block min-h-10 px-4 text-xs text-slateMuted hover:text-ivory"
          >
            {lang === 'kn' ? 'ರದ್ದು' : 'Cancel'}
          </button>
        </div>
      )}

      {/* STATE 2: VAULT EXISTS & LOCKED */}
      {bundle && !mvk && !pendingPinSetup && (
        storedPin && !usePassphraseUnlock && !recoveryMode ? (
          <VaultPinLock
            mode="unlock"
            lang={lang}
            biometricEnabled={Boolean(biometricEnabled && biometricAvailable)}
            onUnlockPin={handleUnlockWithPin}
            onBiometricUnlock={handleUnlockWithBiometric}
            onUsePassphrase={() => setUsePassphraseUnlock(true)}
          />
        ) : (
        <div className="no-print max-w-2xl mx-auto surface-panel p-6 sm:p-8 space-y-5">
          {biometricEnabled && biometricAvailable && !usePassphraseUnlock && !recoveryMode && (
            <button
              type="button"
              onClick={() => void handleBiometricFallbackUnlock()}
              disabled={busy}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-emerald-400/45 bg-emerald-500/15 px-3 py-2 text-sm font-bold text-emerald-200 transition hover:bg-emerald-500/25 disabled:opacity-50"
            >
              <Fingerprint className="h-5 w-5" />
              {lang === 'kn' ? 'ಫಿಂಗರ್‌ಪ್ರಿಂಟ್ ಮೂಲಕ ತೆರೆಯಿರಿ' : 'Unlock with biometrics'}
            </button>
          )}
          {!recoveryMode ? (
            <form onSubmit={handleUnlockVault} className="space-y-4">
              <h3 className="text-lg font-bold text-gold-400">
                {lang === 'kn' ? 'ನಿಮ್ಮ ವಾಲ್ಟ್ ತೆರೆಯಿರಿ' : 'Unlock Your Local Vault'}
              </h3>
              <input
                type="password"
                value={passphrase}
                onChange={(e) => setPassphrase(e.target.value)}
                placeholder={lang === 'kn' ? 'ನಿಮ್ಮ ವಾಲ್ಟ್ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ' : 'Enter your vault passphrase'}
                className="w-full rounded-lg bg-navy-950 border border-gold-500/30 px-3.5 py-2.5 text-sm text-ivory"
                required
              />
              <button
                type="submit"
                disabled={busy}
                className="w-full py-2.5 rounded-lg bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-sm transition disabled:opacity-50"
              >
                {busy
                  ? lang === 'kn'
                    ? 'ಡೀಕ್ರಿಪ್ಟ್ ಆಗುತ್ತಿದೆ...'
                    : 'Decrypting...'
                  : lang === 'kn'
                    ? 'ವಾಲ್ಟ್ ತೆರೆಯಿರಿ'
                    : 'Unlock Vault'}
              </button>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-xs">
                {storedPin && usePassphraseUnlock && (
                  <button
                    type="button"
                    onClick={() => {
                      setUsePassphraseUnlock(false);
                      setPassphrase('');
                    }}
                    className="text-emerald-300 hover:underline"
                  >
                    {lang === 'kn' ? 'PIN ಬಳಸಿ ತೆರೆಯಿರಿ' : 'Use PIN instead'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setRecoveryMode(true)}
                  className="inline-flex items-center gap-1 text-gold-300 hover:underline"
                >
                  <KeyRound className="w-3.5 h-3.5" />
                  {lang === 'kn' ? 'ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿದ್ದೀರಾ? Recovery Key ಬಳಸಿ' : 'Forgot passphrase? Use Recovery Key'}
                </button>
                <button
                  type="button"
                  onClick={handleWipeLocalVault}
                  className="text-red-400 hover:underline"
                >
                  {lang === 'kn' ? 'ಸ್ಥಳೀಯ ವಾಲ್ಟ್ ಅಳಿಸಿ' : 'Reset Local Vault'}
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleRecoveryReset} className="space-y-4">
              <h3 className="text-lg font-bold text-gold-400">
                {lang === 'kn' ? '24-ಪದಗಳ Recovery Key ಮೂಲಕ ಮರುಪಡೆಯಿರಿ' : 'Recover Vault via 24-Word Recovery Key'}
              </h3>
              <textarea
                rows={3}
                value={recoveryInput}
                onChange={(e) => setRecoveryInput(e.target.value)}
                placeholder={lang === 'kn' ? 'ನಿಮ್ಮ 24 ಪದಗಳನ್ನು ಕ್ರಮವಾಗಿ ನಮೂದಿಸಿ...' : 'Enter your 24 recovery words in order...'}
                className="w-full rounded-lg bg-navy-950 border border-gold-500/30 px-3.5 py-2.5 text-sm text-ivory"
                required
              />
              <input
                type="password"
                value={newRecoveryPass}
                onChange={(e) => setNewRecoveryPass(e.target.value)}
                placeholder={lang === 'kn' ? 'ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ (ಕನಿಷ್ಠ 8 ಅಕ್ಷರ)' : 'New passphrase (min 8 chars)'}
                className="w-full rounded-lg bg-navy-950 border border-gold-500/30 px-3.5 py-2.5 text-sm text-ivory"
                required
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={busy}
                  className="flex-1 py-2.5 rounded-lg bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-sm"
                >
                  {lang === 'kn' ? 'ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸಿ' : 'Reset Passphrase & Unlock'}
                </button>
                <button
                  type="button"
                  onClick={() => setRecoveryMode(false)}
                  className="px-4 py-2.5 rounded-lg bg-navy-800 text-ivory text-sm"
                >
                  {lang === 'kn' ? 'ರದ್ದು' : 'Cancel'}
                </button>
              </div>
            </form>
          )}
        </div>
        )
      )}

      {/* FRESH 24-WORD RECOVERY KIT BANNER */}
      {freshRecoveryWords && (
        <div className="no-print rounded-2xl bg-amber-950/50 border-2 border-gold-500 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-bold text-gold-300 flex items-center gap-2">
              <KeyRound className="w-5 h-5" />
              {lang === 'kn'
                ? 'ನಿಮ್ಮ 24-ಪದಗಳ ತುರ್ತು Recovery Key (ಒಮ್ಮೆ ಮಾತ್ರ ಕಾಣುತ್ತದೆ!)'
                : 'Your 24-Word Emergency Recovery Key (Shown Once!)'}
            </h3>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => triggerPrint({ kind: 'recovery', words: freshRecoveryWords })}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gold-500 text-navy-950 text-xs font-bold"
              >
                <Printer className="w-3.5 h-3.5" />
                {lang === 'kn' ? 'Recovery Kit PDF ಮುದ್ರಿಸಿ' : 'Print Recovery Kit PDF'}
              </button>
              <button
                type="button"
                onClick={() => setFreshRecoveryWords(null)}
                className="px-3 py-1.5 rounded-lg bg-navy-800 text-xs text-ivory"
              >
                {lang === 'kn' ? 'ನಾನು ಬರೆದಿಟ್ಟುಕೊಂಡಿದ್ದೇನೆ' : 'I Saved It Safely'}
              </button>
            </div>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
            {freshRecoveryWords.map((w, i) => (
              <div
                key={`${w}-${i}`}
                className="rounded-lg bg-navy-950 border border-gold-500/30 px-2.5 py-1.5 text-xs font-mono text-gold-200"
              >
                <span className="text-ivory/50 mr-1">{i + 1}.</span>
                {w}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* STATE 3: UNLOCKED VAULT WORKSPACE */}
      {bundle && mvk && payload && (
        <div className="no-print grid lg:grid-cols-12 gap-6">
          {/* Left Column: Search + Tag Filter + Case List + Create Case */}
          <div className={`${selectedCase ? 'lg:col-span-4' : 'lg:col-span-12'} space-y-4`}>
            <div className="rounded-2xl bg-navy-900 border border-gold-500/25 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-gold-400">
                  {lang === 'kn' ? 'ನಿಮ್ಮ ಕೇಸ್‌ಗಳು' : 'Your Encrypted Cases'} ({filteredCases.length}/{allCases.length})
                </h3>
              </div>

              {/* Search Input */}
              {allCases.length > 0 && (
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-gold-400 absolute left-2.5 top-2.5 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={lang === 'kn' ? 'ಕೇಸ್, ಟ್ಯಾಗ್, ಸಾಕ್ಷ್ಯ ಹುಡುಕಿ...' : 'Search case, tag, document...'}
                    className="w-full rounded-lg bg-navy-950 border border-ivory/15 pl-8 pr-7 py-1.5 text-xs text-ivory"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2 top-2 text-slateMuted hover:text-ivory"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              )}

              {/* Tag Filter Bar */}
              {allVaultTags.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setActiveTagFilter('ALL')}
                    className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                      activeTagFilter === 'ALL'
                        ? 'bg-gold-500 text-navy-950 border-gold-300'
                        : 'bg-navy-950 text-slateMuted border-ivory/15'
                    }`}
                  >
                    {lang === 'kn' ? 'ಎಲ್ಲಾ' : 'All'}
                  </button>
                  {allVaultTags.map(({ tag, count }) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setActiveTagFilter(activeTagFilter === tag ? 'ALL' : tag)}
                      className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                        activeTagFilter === tag
                          ? 'bg-gold-500 text-navy-950 border-gold-300'
                          : 'bg-navy-950 text-gold-200/80 border-gold-500/25'
                      }`}
                    >
                      #{tag} ({count})
                    </button>
                  ))}
                </div>
              )}

              {filteredCases.length === 0 ? (
                <p className="text-xs text-ivory/65">
                  {allCases.length === 0
                    ? lang === 'kn'
                      ? 'ಇನ್ನೂ ಯಾವುದೇ ಕೇಸ್ ಸೇರಿಸಿಲ್ಲ. ಕೆಳಗಿನ ಫಾರ್ಮ್ ಮೂಲಕ ಮೊದಲ ಕೇಸ್ ರಚಿಸಿ.'
                      : 'No cases yet. Create your first private case below.'
                    : lang === 'kn'
                      ? 'ಈ ಹುಡುಕಾಟ/ಟ್ಯಾಗ್‌ಗೆ ಹೊಂದುವ ಕೇಸ್ ಸಿಗಲಿಲ್ಲ.'
                      : 'No cases match your search or tag filter.'}
                </p>
              ) : (
                <div className="space-y-2">
                  {filteredCases.map((c) => {
                    const cTags = getCaseTags(c);
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setSelectedCaseId(c.id)}
                        className={`w-full text-left rounded-xl p-3 border transition space-y-1 ${
                          selectedCaseId === c.id
                            ? 'bg-navy-800 border-gold-500 text-ivory'
                            : 'bg-navy-950/60 border-ivory/10 text-ivory/80 hover:border-gold-500/40'
                        }`}
                      >
                        <div className="font-semibold text-sm truncate">{c.title}</div>
                        <div className="text-[11px] text-gold-300/80">
                          {c.category} • {c.timeline.length} {lang === 'kn' ? 'ಘಟನೆ' : 'events'} • {c.evidence.length}{' '}
                          {lang === 'kn' ? 'ಸಾಕ್ಷ್ಯ' : 'docs'}
                        </div>
                        {cTags.length > 0 && (
                          <div className="flex flex-wrap gap-1 pt-0.5">
                            {cTags.slice(0, 3).map((t) => (
                              <span
                                key={t}
                                className="text-[10px] px-1.5 py-0.5 rounded bg-gold-500/15 text-gold-200"
                              >
                                #{t}
                              </span>
                            ))}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <form
              onSubmit={handleAddCase}
              className="rounded-2xl bg-navy-900 border border-gold-500/25 p-4 space-y-3"
            >
              <h3 className="text-sm font-bold text-gold-400 flex items-center gap-1.5">
                <Plus className="w-4 h-4" />
                {lang === 'kn' ? 'ಹೊಸ ಕೇಸ್ ಸೇರಿಸಿ' : 'Add New Private Case'}
              </h3>
              <input
                type="text"
                value={caseTitle}
                onChange={(e) => setCaseTitle(e.target.value)}
                placeholder={lang === 'kn' ? 'ಕೇಸ್ ಶೀರ್ಷಿಕೆ (ಉದಾ: ಬಾಡಿಗೆ ಅಡ್ವಾನ್ಸ್ ವಿವಾದ)' : 'Case title (e.g., Rental Deposit Dispute)'}
                className="w-full rounded-lg bg-navy-950 border border-ivory/15 px-3 py-2 text-xs text-ivory"
                required
              />
              <select
                value={caseCategory}
                onChange={(e) => setCaseCategory(e.target.value)}
                className="w-full rounded-lg bg-navy-950 border border-ivory/15 px-3 py-2 text-xs text-ivory"
              >
                <option>Consumer / ಗ್ರಾಹಕ</option>
                <option>Police / BNSS / ಪೊಲೀಸ್</option>
                <option>RTI / ಮಾಹಿತಿ ಹಕ್ಕು</option>
                <option>Rental / ಬಾಡಿಗೆ</option>
                <option>Property / ಆಸ್ತಿ</option>
                <option>Cyber Fraud / ಸೈಬರ್ ವಂಚನೆ</option>
                <option>Cheque Bounce / ಚೆಕ್ ಬೌನ್ಸ್</option>
                <option>Family / ಕೌಟುಂಬಿಕ</option>
                <option>Labour / ಕಾರ್ಮಿಕ</option>
              </select>
              <input
                type="text"
                value={caseForum}
                onChange={(e) => setCaseForum(e.target.value)}
                placeholder={lang === 'kn' ? 'ಸಂಬಂಧಿತ ಫೋರಂ / ಠಾಣೆ (ಐಚ್ಛಿಕ)' : 'Forum / Police Station (optional)'}
                className="w-full rounded-lg bg-navy-950 border border-ivory/15 px-3 py-2 text-xs text-ivory"
              />
              <input
                type="text"
                value={caseNumberInput}
                onChange={(e) => setCaseNumberInput(e.target.value)}
                placeholder={lang === 'kn' ? 'FIR / Case / CNR ಸಂಖ್ಯೆ (ಐಚ್ಛಿಕ)' : 'FIR / Case / CNR No. (optional)'}
                className="w-full rounded-lg bg-navy-950 border border-ivory/15 px-3 py-2 text-xs text-ivory"
              />
              <input
                type="date"
                value={caseDate}
                onChange={(e) => setCaseDate(e.target.value)}
                className="w-full rounded-lg bg-navy-950 border border-ivory/15 px-3 py-2 text-xs text-ivory"
              />
              <textarea
                rows={2}
                value={caseSummary}
                onChange={(e) => setCaseSummary(e.target.value)}
                placeholder={lang === 'kn' ? 'ಸಂಕ್ಷಿಪ್ತ ವಿವರ...' : 'Brief summary...'}
                className="w-full rounded-lg bg-navy-950 border border-ivory/15 px-3 py-2 text-xs text-ivory"
              />
              <button
                type="submit"
                className="w-full py-2 rounded-lg bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-xs"
              >
                {lang === 'kn' ? 'ಎನ್‌ಕ್ರಿಪ್ಟ್ ಮಾಡಿ ಸೇವ್ ಮಾಡಿ' : 'Encrypt & Save Case'}
              </button>
            </form>
          </div>

          {/* Selected Case Workspace */}
          {selectedCase && selectedCaseV3 && (
            <FullScreenSpokeView
            lang={lang}
              title={selectedCase.title}
              onBack={backToCases}
              className="no-print"
            >
              <div className="w-full max-w-full min-w-0 rounded-2xl bg-navy-900 border border-gold-500/30 p-4 sm:p-6 space-y-6">
                {/* Case Header + 1-Click Case Summary PDF */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 border-b border-ivory/10 pb-4">
                  <div className="w-full flex-1 min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs px-2 py-0.5 rounded bg-gold-500/15 text-gold-300">
                        {selectedCase.category}
                      </span>
                      {selectedCaseV3.caseNumber && (
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-navy-950 border border-ivory/15 text-ivory/80">
                          {selectedCaseV3.caseNumber}
                        </span>
                      )}
                      {selectedReadiness && (
                        <span className="text-[11px] px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-400/30 text-emerald-200 font-semibold">
                          {lang === 'kn' ? 'ಸಾಕ್ಷ್ಯ ಸಿದ್ಧತೆ:' : 'Readiness:'} {selectedReadiness.readinessPercent}%
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl font-bold text-ivory leading-[1.65] break-words">{selectedCase.title}</h3>
                    <p className="text-xs text-ivory/70">
                      {lang === 'kn' ? 'ಫೋರಂ:' : 'Forum:'} {selectedCase.forum}
                      {selectedCase.incidentDate
                        ? ` • ${lang === 'kn' ? 'ಘಟನೆ ದಿನಾಂಕ:' : 'Incident:'} ${selectedCase.incidentDate}`
                        : ''}
                    </p>
                  </div>
                  <div className="self-start shrink-0 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => triggerPrint({ kind: 'handoff', caseItem: selectedCase })}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-gold-500 hover:bg-gold-400 text-navy-950 text-xs font-bold shadow-md shadow-gold-500/15"
                    >
                      <Printer className="w-4 h-4" />
                      {lang === 'kn' ? 'Case Summary PDF (A4)' : 'Case Summary PDF Bundle'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteCase(selectedCase.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg bg-red-950/70 border border-red-500/40 text-xs text-red-300"
                      title={lang === 'kn' ? 'ಕೇಸ್ ಅಳಿಸಿ' : 'Delete case'}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {selectedCase.summary && (
                  <p className="text-sm text-ivory/85 bg-navy-950/60 rounded-xl p-3.5 border border-ivory/10">
                    {selectedCase.summary}
                  </p>
                )}

                {/* Case Tags Editor */}
                <CaseTagsEditor
                  lang={lang}
                  tags={getCaseTags(selectedCase)}
                  onToggleTag={handleToggleTag}
                />

                {/* Key Notes for Advocate */}
                <div className="rounded-xl bg-navy-950/60 border border-ivory/10 p-3.5 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <label className="text-xs font-bold text-gold-300 flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5" />
                      {lang === 'kn' ? 'ವಕೀಲರಿಗೆ ಪ್ರಮುಖ ಟಿಪ್ಪಣಿಗಳು / ಪ್ರಶ್ನೆಗಳು (PDF ನಲ್ಲಿ ಬರುತ್ತದೆ)' : 'Key Notes / Questions for Advocate (Included in PDF)'}
                    </label>
                    <button
                      type="button"
                      onClick={handleSaveKeyNotes}
                      className="px-2.5 py-1 rounded-lg bg-gold-500/20 border border-gold-500/45 text-[11px] font-semibold text-gold-200 hover:bg-gold-500/30"
                    >
                      {lang === 'kn' ? 'ಟಿಪ್ಪಣಿ ಸೇವ್ ಮಾಡಿ' : 'Save Notes'}
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    value={notesDraft}
                    onChange={(e) => setNotesDraft(e.target.value)}
                    placeholder={
                      lang === 'kn'
                        ? 'ಉದಾ: ಕೇಳಬೇಕಾದ ಪರಿಹಾರ, ಸಾಕ್ಷಿಗಳ ಹೆಸರು, ವಕೀಲರೊಂದಿಗೆ ಚರ್ಚಿಸಬೇಕಾದ ಪ್ರಮುಖ ಅಂಶಗಳು...'
                        : 'e.g., Relief sought, witness contacts, key questions for your advocate...'
                    }
                    className="w-full rounded-lg bg-navy-900 border border-ivory/15 px-3 py-2 text-xs text-ivory"
                  />
                </div>

                {/* Local Limitation & Hearing Deadlines */}
                <CaseDeadlinesManager
                  lang={lang}
                  deadlines={getCaseDeadlines(selectedCase)}
                  onAddDeadline={handleAddDeadline}
                  onToggleComplete={handleToggleDeadlineComplete}
                  onDeleteDeadline={handleDeleteDeadline}
                />

                {/* Versioned Chronology + Visual Timeline */}
                <div className="space-y-3 pt-2 border-t border-ivory/10">
                  <h4 className="text-sm font-bold text-gold-400 flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    {lang === 'kn' ? 'ಘಟನೆಗಳ ದೃಶ್ಯ ಟೈಮ್‌ಲೈನ್ (Visual Chronology)' : 'Visual Case Chronology'}
                  </h4>
                  <form onSubmit={handleAddTimeline} className="grid sm:grid-cols-12 gap-2">
                    <input
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="sm:col-span-3 rounded-lg bg-navy-950 border border-ivory/15 px-2.5 py-2 text-xs text-ivory"
                      required
                    />
                    <select
                      value={eventTag}
                      onChange={(e) => setEventTag(e.target.value as SourceTag)}
                      className="sm:col-span-3 rounded-lg bg-navy-950 border border-ivory/15 px-2.5 py-2 text-xs text-ivory"
                    >
                      <option value="USER_STATEMENT">{lang === 'kn' ? 'ಬಳಕೆದಾರರ ಹೇಳಿಕೆ' : 'User Statement'}</option>
                      <option value="DOCUMENT_FACT">{lang === 'kn' ? 'ದಾಖಲೆ-ಆಧಾರಿತ ಸತ್ಯ' : 'Document Fact'}</option>
                      <option value="SYSTEM_NOTE">{lang === 'kn' ? 'ಸಿಸ್ಟಮ್ ನೋಟ್' : 'System Note'}</option>
                    </select>
                    <input
                      type="text"
                      value={eventDesc}
                      onChange={(e) => setEventDesc(e.target.value)}
                      placeholder={lang === 'kn' ? 'ಆ ದಿನ ಏನಾಯಿತು?' : 'What happened on this date?'}
                      className="sm:col-span-4 rounded-lg bg-navy-950 border border-ivory/15 px-2.5 py-2 text-xs text-ivory"
                      required
                    />
                    <button
                      type="submit"
                      className="sm:col-span-2 rounded-lg bg-gold-500/20 border border-gold-500/50 text-gold-300 text-xs font-semibold hover:bg-gold-500/30"
                    >
                      + {lang === 'kn' ? 'ಸೇರಿಸಿ' : 'Add'}
                    </button>
                  </form>

                  <VisualTimelineSection lang={lang} caseItem={selectedCase} tagLabel={tagLabel} />
                </div>

                {/* Evidence Checklist + Local BSA Sec. 63 SHA-256 Hash */}
                <div className="space-y-3 pt-2 border-t border-ivory/10">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-gold-400 flex items-center gap-1.5">
                      <FileCheck2 className="w-4 h-4" />
                      {lang === 'kn' ? 'ಸಾಕ್ಷ್ಯ ಮತ್ತು ದಾಖಲೆಗಳ ಪಟ್ಟಿ (BSA Sec. 63 ಹ್ಯಾಶ್ ಸಹಿತ)' : 'Evidence & Document Index (With BSA Sec. 63 SHA-256)'}
                    </h4>
                    <button
                      type="button"
                      onClick={() => hashFileRef.current?.click()}
                      disabled={hashingFile}
                      title={
                        lang === 'kn'
                          ? 'ನಿಮ್ಮ ಸಾಧನದಿಂದ ಫೈಲ್ ಆರಿಸಿದರೆ ಅದು ಅಪ್‌ಲೋಡ್ ಆಗದೆ ಸ್ಥಳೀಯವಾಗಿ SHA-256 ಕೋಡ್ ಮಾತ್ರ ಲೆಕ್ಕಹಾಕುತ್ತದೆ'
                          : 'Picks a local file strictly to calculate its SHA-256 hash in browser RAM—never uploaded or saved'
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-400/40 text-[11px] font-semibold text-emerald-200 hover:bg-emerald-500/25"
                    >
                      <Hash className="w-3 h-3" />
                      {hashingFile
                        ? lang === 'kn'
                          ? 'ಹ್ಯಾಶ್ ಲೆಕ್ಕಾಚಾರ...'
                          : 'Hashing...'
                        : lang === 'kn'
                          ? 'ಫೈಲ್ ಆರಿಸಿ ಹ್ಯಾಶ್ ಪಡೆಯಿರಿ (ಅಪ್‌ಲೋಡ್ ಆಗದು)'
                          : 'Pick File for SHA-256 (Local Only)'}
                    </button>
                  </div>

                  <div className="rounded-lg bg-navy-950/60 border border-ivory/10 p-2.5 space-y-1.5">
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={evHashHex}
                        onChange={(e) => {
                          setEvHashHex(e.target.value);
                          setEvHashFileName('');
                        }}
                        placeholder={
                          lang === 'kn'
                            ? 'ಐಚ್ಛಿಕ: 64-ಅಕ್ಷರದ SHA-256 ಹ್ಯಾಶ್ ಇಲ್ಲಿ ಪೇಸ್ಟ್ ಮಾಡಿ ಅಥವಾ ಮೇಲಿನ ಬಟನ್‌ನಿಂದ ಫೈಲ್ ಆರಿಸಿ...'
                            : 'Optional: Paste 64-char SHA-256 hash here or click Pick File above...'
                        }
                        className="flex-1 rounded-md bg-navy-900 border border-ivory/15 px-2.5 py-1.5 text-[11px] font-mono text-emerald-200"
                      />
                      {evHashHex && (
                        <button
                          type="button"
                          onClick={() => {
                            setEvHashHex('');
                            setEvHashFileName('');
                          }}
                          className="p-1.5 rounded-md bg-navy-800 text-slateMuted hover:text-ivory shrink-0"
                          aria-label={lang === 'kn' ? 'ಹ್ಯಾಶ್ ಅಳಿಸಿ' : 'Clear hash'}
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                    <p className="text-[10px] text-slateMuted leading-relaxed">
                      {evHashFileName
                        ? lang === 'kn'
                          ? `ಸ್ಥಳೀಯವಾಗಿ ಲೆಕ್ಕಹಾಕಿದ ಫೈಲ್: ${evHashFileName} (ಫೈಲ್ ಅಪ್‌ಲೋಡ್ ಆಗಿಲ್ಲ — ಕೇವಲ ಹ್ಯಾಶ್ ಕೋಡ್ ಮಾತ್ರ ಸೇವ್ ಆಗುತ್ತದೆ).`
                          : `Computed locally from: ${evHashFileName} (file was never uploaded — only the hash string is saved).`
                        : lang === 'kn'
                          ? 'ಸೂಚನೆ: ಫೈಲ್ ಆರಿಸಿದರೆ ಅದು ಎಲ್ಲಿಗೂ ಅಪ್‌ಲೋಡ್ ಅಥವಾ ಸೇವ್ ಆಗುವುದಿಲ್ಲ — BSA Sec. 63 ಡಿಜಿಟಲ್ ಫಿಂಗರ್‌ಪ್ರಿಂಟ್ (SHA-256) ಲೆಕ್ಕಹಾಕಲು ಮಾತ್ರ ಬಳಸಲಾಗುತ್ತದೆ.'
                          : 'Note: Picking a file never uploads or stores the file — it only computes the BSA Sec. 63 SHA-256 digital fingerprint locally.'}
                    </p>
                  </div>

                  <form onSubmit={handleAddEvidence} className="flex flex-wrap gap-2 items-center">
                    <input
                      type="text"
                      value={evLabel}
                      onChange={(e) => setEvLabel(e.target.value)}
                      placeholder={lang === 'kn' ? 'ದಾಖಲೆ ಹೆಸರು (ಉದಾ: ಬಾಡಿಗೆ ಒಪ್ಪಂದ, UPI ರಸೀದಿ)' : 'Document label (e.g., Rent Agreement, UPI Receipt)'}
                      className="flex-1 min-w-[200px] rounded-lg bg-navy-950 border border-ivory/15 px-3 py-2 text-xs text-ivory"
                      required
                    />
                    <label className="inline-flex items-center gap-1.5 text-xs text-ivory/80">
                      <input
                        type="checkbox"
                        checked={evHasOriginal}
                        onChange={(e) => setEvHasOriginal(e.target.checked)}
                      />
                      {lang === 'kn' ? 'ಮೂಲ ಪ್ರತಿ ಇದೆ' : 'Original Available'}
                    </label>
                    <label className="inline-flex items-center gap-1.5 text-xs text-ivory/80">
                      <input
                        type="checkbox"
                        checked={evBsaReady}
                        onChange={(e) => setEvBsaReady(e.target.checked)}
                      />
                      BSA Sec. 63
                    </label>
                    <button
                      type="submit"
                      className="px-3.5 py-2 rounded-lg bg-gold-500/20 border border-gold-500/50 text-gold-300 text-xs font-semibold"
                    >
                      + {lang === 'kn' ? 'ಸೇರಿಸಿ' : 'Add'}
                    </button>
                  </form>

                  <div className="space-y-2">
                    {selectedEvidenceV3.map((ev, idx) => (
                      <div
                        key={ev.id}
                        className="rounded-xl bg-navy-950/70 border border-ivory/10 px-3.5 py-2.5 space-y-1 text-xs"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span>
                            <strong className="text-gold-400 mr-2">Annexure {idx + 1}:</strong>
                            {ev.label}
                          </span>
                          <div className="flex gap-2 text-[11px]">
                            <span className={ev.hasOriginal ? 'text-emerald-300' : 'text-amber-300'}>
                              {ev.hasOriginal ? 'Original: Yes' : 'Copy Only'}
                            </span>
                            <span className={ev.bsa63Ready ? 'text-emerald-300' : 'text-ivory/50'}>
                              • BSA Sec. 63: {ev.bsa63Ready ? 'Ready' : 'Pending'}
                            </span>
                          </div>
                        </div>
                        {ev.sha256 && (
                          <div className="text-[10px] font-mono text-emerald-300/85 break-all">
                            SHA-256: {ev.sha256}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <CaseVersionPanel
                lang={lang}
                payload={payload}
                caseId={selectedCase.id}
                busy={busy}
                onRestoreVersion={handleRestoreCaseVersion}
              />
            </FullScreenSpokeView>
          )}
        </div>
      )}

      {/* PRINT-ONLY OFFICIAL OUTPUT (Recovery Kit PDF / Case Summary & Advocate Handoff PDF) */}
      {printTarget && (
        <div className="hidden print:block p-6 text-black bg-white space-y-5">
          {printTarget.kind === 'recovery' ? (
            <>
              <div className="flex items-center gap-4 border-b-2 border-black pb-4">
                <img src={BRAND_ASSETS.officialSeal} alt="Official Seal" className="w-16 h-16 rounded-full" />
                <div>
                  <h1 className="text-xl font-bold">
                    {BRAND.knName} | {BRAND.enName}
                  </h1>
                  <p className="text-xs">
                    EMERGENCY 24-WORD VAULT RECOVERY KIT — STORE OFFLINE SAFELY
                  </p>
                </div>
              </div>
              <div className="space-y-4">
                <p className="text-sm">
                  ಈ 24 ಪದಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಇಟ್ಟುಕೊಳ್ಳಿ. ಪಾಸ್‌ವರ್ಡ್ ಮರೆತರೆ ನಿಮ್ಮ .nyayavault ವಾಲ್ಟ್ ತೆರೆಯಲು ಇವೇ ಏಕೈಕ ಮಾರ್ಗ.
                </p>
                <div className="grid grid-cols-3 gap-2 border border-black p-4">
                  {printTarget.words.map((w, i) => (
                    <div key={`${w}-${i}`} className="text-sm font-mono">
                      <strong>{i + 1}.</strong> {w}
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <CaseSummaryPrintDocument caseItem={printTarget.caseItem} tagLabel={tagLabel} />
          )}
        </div>
      )}
    </div>
  );
}