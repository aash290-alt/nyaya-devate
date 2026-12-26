import { WORDLIST_256 } from './wordlist';

export type SourceTag = 'USER_STATEMENT' | 'DOCUMENT_FACT' | 'SYSTEM_NOTE';

export interface TimelineEntry {
  id: string;
  eventDate: string;
  description: string;
  sourceTag: SourceTag;
  version: number;
  createdAt: string;
}

export interface EvidenceItem {
  id: string;
  label: string;
  hasOriginal: boolean;
  bsa63Ready: boolean;
  sha256Hash?: string;
  notes?: string;
}

export interface VaultCase {
  id: string;
  title: string;
  category: string;
  forum: string;
  incidentDate: string;
  summary: string;
  timeline: TimelineEntry[];
  evidence: EvidenceItem[];
  createdAt: string;
  updatedAt: string;
}

export interface VaultPayload {
  schemaVersion: '1.0';
  cases: VaultCase[];
}

export interface EncryptedEnvelope {
  alg: 'AES-256-GCM';
  kdf: 'PBKDF2-SHA256';
  iterations: number;
  saltB64: string;
  ivB64: string;
  ctB64: string;
}

export interface VaultBundle {
  schema: 'nyayavault-v1';
  passphraseWrap: EncryptedEnvelope;
  recoveryWrap: EncryptedEnvelope;
  dataEnvelope: EncryptedEnvelope;
  attachments?: Record<string, EncryptedEnvelope>;
  updatedAt: string;
}

export const DEFAULT_WRAP_ITERATIONS = 310_000;
export const DEFAULT_DATA_ITERATIONS = 100_000;
export const PIN_WRAP_ITERATIONS = 250_000;
export const FILE_ENVELOPE_ITERATIONS = 10_000;

function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function base64ToBytes(b64: string): Uint8Array<ArrayBuffer> {
  const binary = atob(b64);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function generateRandomHex(byteLength = 32): string {
  const buf = new Uint8Array(byteLength);
  crypto.getRandomValues(buf);
  return bytesToHex(buf);
}

export function generateRecoveryWords(wordCount = 24): string[] {
  const buf = new Uint8Array(wordCount);
  crypto.getRandomValues(buf);
  return Array.from(buf).map((idx) => WORDLIST_256[idx % WORDLIST_256.length]);
}

export function normalizeRecoveryKey(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[^a-z\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

async function deriveAesKey(
  secret: string,
  salt: Uint8Array<ArrayBuffer>,
  iterations: number
): Promise<CryptoKey> {
  const encoder = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    'PBKDF2',
    false,
    ['deriveKey']
  );

  return crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt,
      iterations,
      hash: 'SHA-256'
    },
    keyMaterial,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

export async function encryptJson<T>(
  data: T,
  secret: string,
  iterations = DEFAULT_WRAP_ITERATIONS
): Promise<EncryptedEnvelope> {
  if (!secret || secret.length < 4) {
    throw new Error('Secret must be at least 4 characters long.');
  }
  const salt = new Uint8Array(16);
  const iv = new Uint8Array(12);
  crypto.getRandomValues(salt);
  crypto.getRandomValues(iv);

  const key = await deriveAesKey(secret, salt, iterations);
  const encoded = new TextEncoder().encode(JSON.stringify(data));
  const cipherBuffer = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, encoded);

  return {
    alg: 'AES-256-GCM',
    kdf: 'PBKDF2-SHA256',
    iterations,
    saltB64: bytesToBase64(salt),
    ivB64: bytesToBase64(iv),
    ctB64: bytesToBase64(new Uint8Array(cipherBuffer))
  };
}

export async function decryptJson<T>(envelope: EncryptedEnvelope, secret: string): Promise<T> {
  const salt = base64ToBytes(envelope.saltB64);
  const iv = base64ToBytes(envelope.ivB64);
  const ct = base64ToBytes(envelope.ctB64);

  const key = await deriveAesKey(secret, salt, envelope.iterations);
  const plainBuffer = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, ct);
  const decoded = new TextDecoder().decode(plainBuffer);
  return JSON.parse(decoded) as T;
}

export function createEmptyPayload(): VaultPayload {
  return { schemaVersion: '1.0', cases: [] };
}

export async function createVaultBundle(
  passphrase: string,
  initialPayload: VaultPayload = createEmptyPayload(),
  wrapIterations = DEFAULT_WRAP_ITERATIONS,
  dataIterations = DEFAULT_DATA_ITERATIONS
): Promise<{ bundle: VaultBundle; recoveryWords: string[]; mvk: string }> {
  if (passphrase.trim().length < 8) {
    throw new Error('Passphrase must be at least 8 characters.');
  }
  const mvk = generateRandomHex(32);
  const recoveryWords = generateRecoveryWords(24);
  const recoverySecret = normalizeRecoveryKey(recoveryWords.join(' '));

  const [passphraseWrap, recoveryWrap, dataEnvelope] = await Promise.all([
    encryptJson({ mvk }, passphrase, wrapIterations),
    encryptJson({ mvk }, recoverySecret, wrapIterations),
    encryptJson(initialPayload, mvk, dataIterations)
  ]);

  return {
    bundle: {
      schema: 'nyayavault-v1',
      passphraseWrap,
      recoveryWrap,
      dataEnvelope,
      updatedAt: new Date().toISOString()
    },
    recoveryWords,
    mvk
  };
}

export async function createPinVaultBundle(
  pin: string,
  initialPayload: VaultPayload = createEmptyPayload(),
  pinIterations = PIN_WRAP_ITERATIONS,
  dataIterations = DEFAULT_DATA_ITERATIONS
): Promise<{ bundle: VaultBundle; pinWrap: EncryptedEnvelope; mvk: string }> {
  if (!/^\d{4}$/.test(pin)) {
    throw new Error('PIN must contain exactly four digits.');
  }
  const mvk = generateRandomHex(32);
  const internalFallbackSecret = generateRandomHex(32);

  const [pinWrap, internalWrap, dataEnvelope] = await Promise.all([
    encryptJson({ mvk }, pin, pinIterations),
    encryptJson({ mvk }, internalFallbackSecret, FILE_ENVELOPE_ITERATIONS),
    encryptJson(initialPayload, mvk, dataIterations)
  ]);

  return {
    bundle: {
      schema: 'nyayavault-v1',
      passphraseWrap: pinWrap,
      recoveryWrap: internalWrap,
      dataEnvelope,
      updatedAt: new Date().toISOString()
    },
    pinWrap,
    mvk
  };
}

export async function rewrapBundleWithPin(
  bundle: VaultBundle,
  mvk: string,
  newPin: string,
  pinIterations = PIN_WRAP_ITERATIONS
): Promise<{ bundle: VaultBundle; pinWrap: EncryptedEnvelope }> {
  if (!/^\d{4}$/.test(newPin)) {
    throw new Error('PIN must contain exactly four digits.');
  }
  const pinWrap = await encryptJson({ mvk }, newPin, pinIterations);
  return {
    bundle: {
      ...bundle,
      passphraseWrap: pinWrap,
      updatedAt: new Date().toISOString()
    },
    pinWrap
  };
}

export async function unlockWithPassphrase(
  bundle: VaultBundle,
  passphrase: string
): Promise<{ mvk: string; payload: VaultPayload }> {
  const { mvk } = await decryptJson<{ mvk: string }>(bundle.passphraseWrap, passphrase);
  const payload = await decryptJson<VaultPayload>(bundle.dataEnvelope, mvk);
  return { mvk, payload };
}

export async function unlockWithVaultKey(
  bundle: VaultBundle,
  mvk: string
): Promise<{ mvk: string; payload: VaultPayload }> {
  const payload = await decryptJson<VaultPayload>(bundle.dataEnvelope, mvk);
  return { mvk, payload };
}

export async function wrapVaultKeyWithPin(mvk: string, pin: string): Promise<EncryptedEnvelope> {
  if (!/^\d{4}$/.test(pin)) {
    throw new Error('PIN must contain exactly four digits.');
  }
  return encryptJson({ mvk }, pin, PIN_WRAP_ITERATIONS);
}

export async function unlockWithPin(
  bundle: VaultBundle,
  pinWrap: EncryptedEnvelope,
  pin: string
): Promise<{ mvk: string; payload: VaultPayload }> {
  if (!/^\d{4}$/.test(pin)) {
    throw new Error('PIN must contain exactly four digits.');
  }
  const { mvk } = await decryptJson<{ mvk: string }>(pinWrap, pin);
  return unlockWithVaultKey(bundle, mvk);
}

export async function createPassphraseProtectedBackup(
  bundle: VaultBundle,
  mvk: string,
  passphrase: string
): Promise<VaultBundle> {
  if (passphrase.trim().length < 6) {
    throw new Error('Backup passphrase must be at least 6 characters.');
  }
  const passphraseWrap = await encryptJson({ mvk }, passphrase);
  return {
    ...bundle,
    passphraseWrap,
    updatedAt: new Date().toISOString()
  };
}

export async function unlockWithRecoveryKey(
  bundle: VaultBundle,
  recoveryInput: string
): Promise<{ mvk: string; payload: VaultPayload }> {
  const normalized = normalizeRecoveryKey(recoveryInput);
  const { mvk } = await decryptJson<{ mvk: string }>(bundle.recoveryWrap, normalized);
  const payload = await decryptJson<VaultPayload>(bundle.dataEnvelope, mvk);
  return { mvk, payload };
}

export async function updateVaultData(
  bundle: VaultBundle,
  mvk: string,
  payload: VaultPayload,
  dataIterations = DEFAULT_DATA_ITERATIONS
): Promise<VaultBundle> {
  const dataEnvelope = await encryptJson(payload, mvk, dataIterations);
  return {
    ...bundle,
    dataEnvelope,
    updatedAt: new Date().toISOString()
  };
}

export async function rewrapPassphrase(
  bundle: VaultBundle,
  mvk: string,
  newPassphrase: string,
  wrapIterations = DEFAULT_WRAP_ITERATIONS
): Promise<VaultBundle> {
  if (newPassphrase.trim().length < 8) {
    throw new Error('New passphrase must be at least 8 characters.');
  }
  const passphraseWrap = await encryptJson({ mvk }, newPassphrase, wrapIterations);
  return {
    ...bundle,
    passphraseWrap,
    updatedAt: new Date().toISOString()
  };
}

function isEnvelope(v: unknown): v is EncryptedEnvelope {
  if (!v || typeof v !== 'object') return false;
  const e = v as Record<string, unknown>;
  return (
    e.alg === 'AES-256-GCM' &&
    e.kdf === 'PBKDF2-SHA256' &&
    typeof e.iterations === 'number' &&
    e.iterations >= 1000 &&
    typeof e.saltB64 === 'string' &&
    typeof e.ivB64 === 'string' &&
    typeof e.ctB64 === 'string'
  );
}

export function validateVaultBundle(obj: unknown): obj is VaultBundle {
  if (!obj || typeof obj !== 'object') return false;
  const b = obj as Record<string, unknown>;
  const attachmentsValid =
    b.attachments === undefined ||
    (Boolean(b.attachments) &&
      typeof b.attachments === 'object' &&
      !Array.isArray(b.attachments) &&
      Object.values(b.attachments as Record<string, unknown>).every((env) => isEnvelope(env)));

  return (
    b.schema === 'nyayavault-v1' &&
    typeof b.updatedAt === 'string' &&
    isEnvelope(b.passphraseWrap) &&
    isEnvelope(b.recoveryWrap) &&
    isEnvelope(b.dataEnvelope) &&
    attachmentsValid
  );
}

export async function sha256Hex(buffer: ArrayBuffer): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', buffer);
  return bytesToHex(new Uint8Array(digest));
}