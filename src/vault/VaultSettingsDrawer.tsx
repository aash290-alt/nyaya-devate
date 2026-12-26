import { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Download,
  Fingerprint,
  KeyRound,
  Layers,
  LogOut,
  Trash2,
  Upload,
  X
} from 'lucide-react';
import type { Lang } from '../i18n/config';
import { useDialogAccessibility } from '../hooks/useDialogAccessibility';
import { useDocumentScrollLock } from '../hooks/useDocumentScrollLock';

interface VaultSettingsDrawerProps {
  open: boolean;
  lang: Lang;
  isUnlocked: boolean;
  hasBundle: boolean;
  folderCount: number;
  lastBackupAt: string | null;
  biometricAvailable: boolean;
  biometricEnabled: boolean;
  biometricBusy: boolean;
  busy: boolean;
  onClose: () => void;
  onExportBackup: (customPassphrase?: string) => Promise<void>;
  onTriggerImport: () => void;
  onToggleBiometric: () => Promise<void>;
  onOpenChangePin: () => void;
  onToggleCompare: () => void;
  onQuickExit: () => void;
  onWipeVault: () => Promise<void>;
}

export function VaultSettingsDrawer({
  open,
  lang,
  isUnlocked,
  hasBundle,
  folderCount,
  lastBackupAt,
  biometricAvailable,
  biometricEnabled,
  biometricBusy,
  busy,
  onClose,
  onExportBackup,
  onTriggerImport,
  onToggleBiometric,
  onOpenChangePin,
  onToggleCompare,
  onQuickExit,
  onWipeVault
}: VaultSettingsDrawerProps) {
  const isKn = lang === 'kn';
  const dialogRef = useRef<HTMLDivElement>(null);
  const [showTransferPass, setShowTransferPass] = useState(false);
  const [transferPass, setTransferPass] = useState('');

  useDocumentScrollLock(open);
  useDialogAccessibility(open, dialogRef, onClose);

  if (!open) return null;

  async function handleExportClick() {
    await onExportBackup(showTransferPass ? transferPass.trim() : '');
    setTransferPass('');
    setShowTransferPass(false);
  }

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="vault-settings-title"
      tabIndex={-1}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="no-print nd-modal-backdrop fixed inset-0 z-[10020] flex items-end sm:items-center justify-center p-0 sm:p-4"
    >
      <div className="nd-modal-card surface-panel w-full max-w-full sm:w-[calc(100vw-24px)] sm:max-w-md max-h-[88dvh] overflow-y-auto overflow-x-hidden rounded-t-3xl sm:rounded-2xl p-5 space-y-4 border-gold-500/30">
        {/* Drawer Header */}
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-ivory/10">
          <h3 id="vault-settings-title" className="text-base font-bold text-gold-300">
            {isKn ? 'ವಾಲ್ಟ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳು' : 'Vault Settings'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label={isKn ? 'ಮುಚ್ಚಿ' : 'Close settings'}
            className="min-h-10 min-w-10 inline-flex items-center justify-center rounded-xl bg-navy-800 text-slateMuted hover:text-ivory"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 1. Encrypted Backup Export (.nyayavault) */}
        {hasBundle && (
          <div className="surface-card p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-xs font-bold text-ivory">
                  {isKn ? '.nyayavault ಬ್ಯಾಕಪ್ ಸೇವ್' : 'Download .nyayavault Backup'}
                </div>
                <div className="text-[11px] text-slateMuted">
                  {lastBackupAt
                    ? `${isKn ? 'ಕೊನೆಯ ಬ್ಯಾಕಪ್:' : 'Last saved:'} ${lastBackupAt.slice(0, 10)}`
                    : isKn
                      ? 'ಹೊಸ ಫೋನ್‌ಗೆ ವರ್ಗಾಯಿಸಲು ಸುರಕ್ಷಿತ ಫೈಲ್'
                      : 'Encrypted file for safe offline device transfer'}
                </div>
              </div>
              <button
                type="button"
                disabled={busy}
                onClick={() => void handleExportClick()}
                className="min-h-10 shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-emerald-500/20 border border-emerald-400/45 px-3.5 py-2 text-xs font-bold text-emerald-200 hover:bg-emerald-500/30 disabled:opacity-50"
              >
                <Download className="w-3.5 h-3.5" />
                {busy
                  ? isKn
                    ? 'ಸೇವ್...'
                    : 'Saving...'
                  : isKn
                    ? 'ಡೌನ್‌ಲೋಡ್'
                    : 'Export'}
              </button>
            </div>

            {isUnlocked && (
              <div>
                <button
                  type="button"
                  onClick={() => setShowTransferPass((v) => !v)}
                  className="text-[11px] font-semibold text-gold-300 hover:underline"
                >
                  {showTransferPass
                    ? isKn
                      ? '− ಪ್ರತ್ಯೇಕ ಬ್ಯಾಕಪ್ ಪಾಸ್‌ವರ್ಡ್ ಮರೆಮಾಡಿ'
                      : '− Hide custom transfer password'
                    : isKn
                      ? '+ ಐಚ್ಛಿಕ ಬ್ಯಾಕಪ್ ಪಾಸ್‌ವರ್ಡ್ ಸೇರಿಸಿ'
                      : '+ Optional custom transfer password'}
                </button>
                {showTransferPass && (
                  <div className="mt-2 space-y-1.5">
                    <input
                      type="password"
                      autoComplete="new-password"
                      value={transferPass}
                      onChange={(e) => setTransferPass(e.target.value)}
                      placeholder={
                        isKn
                          ? 'ಖಾಲಿ ಬಿಟ್ಟರೆ ನಿಮ್ಮ 4-ಅಂಕಿಯ PIN ಅನ್ವಯಿಸುತ್ತದೆ (ಅಥವಾ 6+ ಅಕ್ಷರ)'
                          : 'Leave blank to use your 4-digit PIN (or 6+ chars)'
                      }
                      className="surface-input text-xs"
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* 2. Import Backup (.nyayavault) */}
        <button
          type="button"
          onClick={() => {
            onClose();
            onTriggerImport();
          }}
          className="surface-card w-full min-h-[52px] p-3.5 flex items-center justify-between gap-3 text-left hover:border-gold-400/50 transition"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-xl bg-gold-500/15 border border-gold-400/35 flex items-center justify-center text-gold-300 shrink-0">
              <Upload className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <div className="text-xs font-bold text-ivory">
                {isKn ? '.nyayavault ಬ್ಯಾಕಪ್ ಆಮದು' : 'Import .nyayavault Backup'}
              </div>
              <div className="text-[11px] text-slateMuted">
                {isKn ? 'ಹಳೆಯ ಫೋನ್ ಅಥವಾ ಬ್ಯಾಕಪ್ ಫೈಲ್ ತೆರೆಯಿರಿ' : 'Restore folders from a backup file'}
              </div>
            </div>
          </div>
        </button>

        {/* 3. Fingerprint / Face Unlock Toggle */}
        {isUnlocked && (
          <div className="surface-card p-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-400/35 flex items-center justify-center text-emerald-300 shrink-0">
                <Fingerprint className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <div className="text-xs font-bold text-ivory">
                  {isKn ? 'ಫಿಂಗರ್‌ಪ್ರಿಂಟ್ / Face Unlock' : 'Fingerprint / Face Unlock'}
                </div>
                <div className="text-[11px] text-slateMuted">
                  {biometricAvailable
                    ? biometricEnabled
                      ? isKn
                        ? 'ಈ ಸಾಧನದಲ್ಲಿ ಸಕ್ರಿಯವಾಗಿದೆ'
                        : 'Active on this device'
                      : isKn
                        ? '1-ಟ್ಯಾಪ್ ಬಯೋಮೆಟ್ರಿಕ್ ಪ್ರವೇಶ'
                        : '1-tap biometric access'
                    : isKn
                      ? 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಲಭ್ಯವಿಲ್ಲ (4-ಅಂಕಿಯ PIN ಸಕ್ರಿಯ)'
                      : 'Unavailable on this browser (4-digit PIN active)'}
                </div>
              </div>
            </div>
            {biometricAvailable && (
              <button
                type="button"
                role="switch"
                aria-checked={biometricEnabled}
                disabled={biometricBusy}
                onClick={() => void onToggleBiometric()}
                className={`min-h-9 min-w-[54px] shrink-0 rounded-full border px-2.5 text-[11px] font-bold transition disabled:opacity-50 ${
                  biometricEnabled
                    ? 'bg-emerald-500/25 border-emerald-400/60 text-emerald-200'
                    : 'bg-navy-900 border-ivory/20 text-slateMuted'
                }`}
              >
                {biometricEnabled ? 'ON' : 'OFF'}
              </button>
            )}
          </div>
        )}

        {/* 4. Change 4-Digit PIN */}
        {isUnlocked && (
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenChangePin();
            }}
            className="surface-card w-full min-h-[52px] p-3.5 flex items-center gap-3 text-left hover:border-gold-400/50 transition"
          >
            <span className="w-9 h-9 rounded-xl bg-gold-500/15 border border-gold-400/35 flex items-center justify-center text-gold-300 shrink-0">
              <KeyRound className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <div className="text-xs font-bold text-ivory">
                {isKn ? '4-ಅಂಕಿಯ PIN ಬದಲಿಸಿ' : 'Change 4-Digit PIN'}
              </div>
              <div className="text-[11px] text-slateMuted">
                {isKn ? 'ಹೊಸ 4-ಅಂಕಿಯ PIN ಹೊಂದಿಸಿ' : 'Set a new 4-digit local PIN'}
              </div>
            </div>
          </button>
        )}

        {/* Optional Folder Comparison (when 2+ folders exist) */}
        {isUnlocked && folderCount >= 2 && (
          <button
            type="button"
            onClick={() => {
              onClose();
              onToggleCompare();
            }}
            className="surface-card w-full min-h-[48px] p-3.5 flex items-center gap-3 text-left hover:border-gold-400/50 transition"
          >
            <span className="w-9 h-9 rounded-xl bg-sky-500/15 border border-sky-400/35 flex items-center justify-center text-sky-300 shrink-0">
              <Layers className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <div className="text-xs font-bold text-ivory">
                {isKn ? 'ಫೋಲ್ಡರ್ / ಕೇಸ್ ಹೋಲಿಕೆ' : 'Compare Folders / Cases'}
              </div>
              <div className="text-[11px] text-slateMuted">
                {isKn ? 'ಎಲ್ಲಾ ಫೋಲ್ಡರ್‌ಗಳ ಸಿದ್ಧತೆ ಮತ್ತು ಗಡುವು ನೋಡಿ' : 'Overview of deadlines & readiness'}
              </div>
            </div>
          </button>
        )}

        {/* 5. Quick Exit & Reset */}
        <div className="pt-2 border-t border-ivory/10 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={onQuickExit}
            className="min-h-11 flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-red-900/65 border border-red-500/50 px-3.5 py-2 text-xs font-bold text-red-100 hover:bg-red-800/80 transition"
          >
            <LogOut className="w-4 h-4" />
            {isKn ? 'ತ್ವರಿತ ನಿರ್ಗಮನ (Quick Exit)' : 'Quick Exit'}
          </button>
          {hasBundle && (
            <button
              type="button"
              onClick={() => {
                onClose();
                void onWipeVault();
              }}
              className="min-h-11 inline-flex items-center justify-center gap-1.5 rounded-xl border border-red-500/35 px-3 py-2 text-xs font-semibold text-red-300 hover:bg-red-950/50 transition"
              title={isKn ? 'ಸ್ಥಳೀಯ ವಾಲ್ಟ್ ಅಳಿಸಿ' : 'Reset Local Vault'}
            >
              <Trash2 className="w-3.5 h-3.5" />
              {isKn ? 'ಅಳಿಸಿ' : 'Reset'}
            </button>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
