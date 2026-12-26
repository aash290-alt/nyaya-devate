import { useEffect, useRef, useState } from 'react';
import { Delete, Fingerprint, LockKeyhole } from 'lucide-react';
import type { Lang } from '../i18n/config';

const LOCKOUT_STORAGE_KEY = 'nyaya-vault-pin-lockout-v1';
const MAX_PIN_ATTEMPTS = 5;
const PIN_LOCKOUT_MS = 30_000;

interface PinLockout {
  failedAttempts: number;
  lockedUntil: number;
}

type VaultPinLockProps =
  | {
      mode: 'setup';
      lang: Lang;
      headingOverride?: string;
      subtitleOverride?: string;
      onSetupPin: (pin: string) => Promise<void>;
    }
  | {
      mode: 'unlock';
      lang: Lang;
      biometricEnabled: boolean;
      onUnlockPin: (pin: string) => Promise<void>;
      onBiometricUnlock: () => Promise<void>;
      onUsePassphrase?: () => void;
      passphraseButtonLabel?: string;
    };

function readLockout(): PinLockout {
  if (typeof window === 'undefined') return { failedAttempts: 0, lockedUntil: 0 };
  try {
    const stored = window.localStorage.getItem(LOCKOUT_STORAGE_KEY);
    if (!stored) return { failedAttempts: 0, lockedUntil: 0 };
    const parsed: unknown = JSON.parse(stored);
    if (
      !parsed ||
      typeof parsed !== 'object' ||
      typeof (parsed as PinLockout).failedAttempts !== 'number' ||
      typeof (parsed as PinLockout).lockedUntil !== 'number'
    ) {
      return { failedAttempts: 0, lockedUntil: 0 };
    }
    const lockout = parsed as PinLockout;
    return lockout.lockedUntil > Date.now()
      ? lockout
      : { failedAttempts: 0, lockedUntil: 0 };
  } catch {
    return { failedAttempts: 0, lockedUntil: 0 };
  }
}

function writeLockout(lockout: PinLockout): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LOCKOUT_STORAGE_KEY, JSON.stringify(lockout));
  } catch {
    // Keep the current-page cooldown active when browser storage is unavailable.
  }
}

export function clearVaultPinLockout(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(LOCKOUT_STORAGE_KEY);
  } catch {
    // A successful PIN still unlocks the vault if browser storage is unavailable.
  }
}

export function VaultPinLock(props: VaultPinLockProps) {
  const isKn = props.lang === 'kn';
  const [digits, setDigits] = useState('');
  const digitsRef = useRef('');
  const [step, setStep] = useState<'create' | 'confirm'>('create');
  const [firstPin, setFirstPin] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [shake, setShake] = useState(false);
  const [lockout, setLockout] = useState(readLockout);
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const isLockedOut =
    props.mode === 'unlock' &&
    (remainingSeconds > 0 || lockout.lockedUntil > Date.now());

  useEffect(() => {
    const updateCountdown = () => {
      const remaining = Math.max(0, Math.ceil((lockout.lockedUntil - Date.now()) / 1000));
      setRemainingSeconds(remaining);
      if (remaining === 0 && lockout.lockedUntil !== 0) {
        const cleared = { failedAttempts: 0, lockedUntil: 0 };
        setLockout(cleared);
        writeLockout(cleared);
      }
    };
    updateCountdown();
    if (lockout.lockedUntil === 0) return;
    const interval = window.setInterval(updateCountdown, 250);
    return () => window.clearInterval(interval);
  }, [lockout.lockedUntil]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLElement && event.target.isContentEditable) return;
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return;
      if (/^\d$/.test(event.key)) {
        event.preventDefault();
        enterDigit(event.key);
      } else if (event.key === 'Backspace') {
        event.preventDefault();
        removeDigit();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  function setCurrentDigits(value: string) {
    digitsRef.current = value;
    setDigits(value);
  }

  function showError(message: string) {
    setError(message);
    setShake(true);
    window.setTimeout(() => setShake(false), 420);
  }

  async function completePin(pin: string) {
    setBusy(true);
    setError('');
    try {
      if (props.mode === 'setup') {
        if (step === 'create') {
          setFirstPin(pin);
          setStep('confirm');
          setCurrentDigits('');
          return;
        }
        if (pin !== firstPin) {
          setFirstPin('');
          setStep('create');
          setCurrentDigits('');
          showError(isKn ? 'PIN ಹೊಂದಿಕೆಯಾಗಿಲ್ಲ. ಮತ್ತೆ ರಚಿಸಿ.' : 'PINs did not match. Create a new PIN.');
          return;
        }
        await props.onSetupPin(pin);
        return;
      }

      await props.onUnlockPin(pin);
      clearVaultPinLockout();
      setLockout({ failedAttempts: 0, lockedUntil: 0 });
    } catch {
      setCurrentDigits('');
      if (props.mode === 'setup') {
        showError(
          isKn ? 'ಸ್ಥಳೀಯ PIN ಉಳಿಸಲಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.' : 'Could not save the local PIN. Please retry.'
        );
      } else {
        const failedAttempts = lockout.failedAttempts + 1;
        const nextLockout =
          failedAttempts >= MAX_PIN_ATTEMPTS
            ? { failedAttempts: 0, lockedUntil: Date.now() + PIN_LOCKOUT_MS }
            : { failedAttempts, lockedUntil: 0 };
        writeLockout(nextLockout);
        setLockout(nextLockout);
        showError(
          failedAttempts >= MAX_PIN_ATTEMPTS
            ? isKn
              ? 'ತಪ್ಪಾದ PIN. ಸುರಕ್ಷತೆಗಾಗಿ 30 ಸೆಕೆಂಡ್ ಲಾಕ್ ಮಾಡಲಾಗಿದೆ.'
              : 'Incorrect PIN. Input is locked for 30 seconds for your security.'
            : isKn
              ? 'ತಪ್ಪಾದ PIN. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'
              : 'Incorrect PIN. Please try again.'
        );
      }
    } finally {
      setBusy(false);
    }
  }

  function enterDigit(digit: string) {
    if (
      busy ||
      isLockedOut ||
      digitsRef.current.length >= 4
    ) {
      return;
    }
    const next = digitsRef.current + digit;
    setCurrentDigits(next);
    setError('');
    if (next.length === 4) void completePin(next);
  }

  function removeDigit() {
    if (busy || isLockedOut) return;
    setCurrentDigits(digitsRef.current.slice(0, -1));
    setError('');
  }

  async function handleBiometricUnlock() {
    if (props.mode !== 'unlock' || busy || isLockedOut) return;
    setBusy(true);
    setError('');
    try {
      await props.onBiometricUnlock();
      clearVaultPinLockout();
      setLockout({ failedAttempts: 0, lockedUntil: 0 });
    } catch {
      setError(
        isKn
          ? 'ಫಿಂಗರ್‌ಪ್ರಿಂಟ್ ದೃಢೀಕರಣ ಪೂರ್ಣಗೊಳ್ಳಲಿಲ್ಲ. PIN ಬಳಸಿ.'
          : 'Biometric verification was cancelled or unavailable. Use your PIN.'
      );
    } finally {
      setBusy(false);
    }
  }

  const title =
    props.mode === 'setup'
      ? step === 'create'
        ? props.headingOverride ?? (isKn ? '4-ಅಂಕಿಯ PIN ರಚಿಸಿ' : 'Create 4-Digit PIN')
        : isKn
          ? 'PIN ದೃಢೀಕರಿಸಿ'
          : 'Confirm PIN'
      : isKn
        ? 'ನಿಮ್ಮ ವಾಲ್ಟ್ ತೆರೆಯಿರಿ'
        : 'Unlock your vault';

  const subtitle =
    props.mode === 'setup'
      ? step === 'create'
        ? props.subtitleOverride ??
          (isKn
            ? 'ತ್ವರಿತ ಸ್ಥಳೀಯ ಪ್ರವೇಶಕ್ಕಾಗಿ 4 ಅಂಕಿಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ.'
            : 'Choose four digits for quick, local access.')
        : isKn
          ? 'ಅದೇ 4 ಅಂಕಿಗಳನ್ನು ಮತ್ತೊಮ್ಮೆ ನಮೂದಿಸಿ.'
          : 'Re-enter the same four digits.'
      : isKn
        ? 'ನಿಮ್ಮ PIN ಸಾಧನದಲ್ಲೇ ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ.'
        : 'Your PIN is verified on this device.';

  return (
    <section
      className={`vault-pin-panel nd-modal-card mx-auto w-full max-w-sm min-w-0 overflow-x-hidden rounded-2xl border border-emerald-500/35 bg-navy-900 p-3 sm:p-6 ${
        shake ? 'vault-pin-shake' : ''
      }`}
      aria-label={title}
    >
      <div className="mb-3 text-center">
        <span className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/35 bg-emerald-500/10 text-emerald-300">
          <LockKeyhole className="h-5 w-5" />
        </span>
        <h2 className="text-base font-bold text-gold-300">{title}</h2>
        <p className="mt-0.5 text-[11px] text-slateMuted">{subtitle}</p>
      </div>

      <div className="mb-3 flex justify-center gap-3" aria-label={`${digits.length} of 4 digits entered`}>
        {[0, 1, 2, 3].map((index) => (
          <span
            key={index}
            className={`vault-pin-dot h-3.5 w-3.5 rounded-full border ${
              index < digits.length
                ? 'border-emerald-300 bg-emerald-300'
                : 'border-gold-400/55 bg-navy-950'
            }`}
          />
        ))}
      </div>

      {props.mode === 'setup' && (
        <p className="mb-3 rounded-xl border border-gold-500/20 bg-navy-950/70 p-2.5 text-center text-[10.5px] leading-relaxed text-slateMuted">
          {isKn
            ? '100% ಆಫ್‌ಲೈನ್ — PIN ಮರೆತರೆ ರಿಕವರಿ ಸಾಧ್ಯವಿಲ್ಲ; ನಿಯಮಿತವಾಗಿ .nyayavault ಬ್ಯಾಕಪ್ ಇಟ್ಟುಕೊಳ್ಳಿ.'
            : '100% offline — a forgotten PIN cannot be recovered; keep regular .nyayavault backups.'}
        </p>
      )}

      {props.mode === 'unlock' && props.biometricEnabled && (
        <button
          type="button"
          onClick={() => void handleBiometricUnlock()}
          disabled={busy || isLockedOut}
          className="mb-3 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-emerald-400/45 bg-emerald-500/15 px-3 py-2 text-sm font-bold text-emerald-200 transition hover:bg-emerald-500/25 disabled:opacity-50"
        >
          <Fingerprint className="h-5 w-5" />
          {isKn ? 'ಫಿಂಗರ್‌ಪ್ರಿಂಟ್ ಮೂಲಕ ತೆರೆಯಿರಿ' : 'Unlock with biometrics'}
        </button>
      )}

      <div className="grid grid-cols-3 gap-2">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
          <button
            key={digit}
            type="button"
            onClick={() => enterDigit(digit)}
            disabled={busy || isLockedOut}
            className="min-h-[52px] rounded-xl border border-gold-500/20 bg-navy-950 text-xl font-semibold text-ivory transition active:scale-[0.98] active:bg-gold-500/15 hover:border-gold-400/50 disabled:opacity-45"
            aria-label={digit}
          >
            {digit}
          </button>
        ))}
        <span aria-hidden="true" />
        <button
          type="button"
          onClick={() => enterDigit('0')}
          disabled={busy || isLockedOut}
          className="min-h-[52px] rounded-xl border border-gold-500/20 bg-navy-950 text-xl font-semibold text-ivory transition active:scale-[0.98] active:bg-gold-500/15 hover:border-gold-400/50 disabled:opacity-45"
          aria-label="0"
        >
          0
        </button>
        <button
          type="button"
          onClick={removeDigit}
          disabled={busy || isLockedOut || digits.length === 0}
          className="flex min-h-[52px] items-center justify-center rounded-xl border border-ivory/15 bg-navy-800 text-ivory transition hover:border-gold-400/40 disabled:opacity-40"
          aria-label={isKn ? 'ಕೊನೆಯ ಅಂಕಿ ಅಳಿಸಿ' : 'Delete last digit'}
        >
          <Delete className="h-5 w-5" />
        </button>
      </div>

      <div className="mt-2 min-h-8 text-center" aria-live="polite">
        {busy ? (
          <p className="text-xs text-gold-300">
            {isKn ? 'ಸ್ಥಳೀಯವಾಗಿ ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...' : 'Verifying locally...'}
          </p>
        ) : remainingSeconds > 0 ? (
          <p className="text-xs font-semibold text-amber-300">
            {isKn ? `ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಲು ${remainingSeconds} ಸೆಕೆಂಡ್ ಕಾಯಿರಿ` : `Try again in ${remainingSeconds}s`}
          </p>
        ) : error ? (
          <p className="text-xs text-rose-300">{error}</p>
        ) : null}
      </div>

      {props.mode === 'unlock' && props.onUsePassphrase && (
        <button
          type="button"
          onClick={props.onUsePassphrase}
          className="mt-1 min-h-10 w-full text-xs font-semibold text-gold-300 hover:text-gold-200 hover:underline"
        >
          {props.passphraseButtonLabel ??
            (isKn ? 'ಹಳೆಯ ಬ್ಯಾಕಪ್ ಪಾಸ್‌ವರ್ಡ್ ಬಳಸಿ' : 'Use backup password instead')}
        </button>
      )}
    </section>
  );
}
