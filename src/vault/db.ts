import Dexie, { type Table } from 'dexie';
import type { EncryptedEnvelope, VaultBundle } from './crypto';

export interface StoredVaultRecord {
  id: 'primary';
  bundle: VaultBundle;
  lastBackupAt: string | null;
}

export interface StoredVaultPinRecord {
  id: 'primary';
  wrap: EncryptedEnvelope;
  createdAt: string;
}

export interface StoredVaultBiometricRecord {
  id: 'primary';
  credentialId: string;
  credentialPublicKeyB64: string;
  publicKeyAlgorithm: number;
  wrappingKey: CryptoKey;
  ivB64: string;
  ciphertextB64: string;
  createdAt: string;
}

export interface StoredVaultFileRecord {
  id: string;
  folderId: string;
  envelope: EncryptedEnvelope;
  createdAt: string;
}

class NyayaVaultDatabase extends Dexie {
  vaults!: Table<StoredVaultRecord, 'primary'>;
  pinLocks!: Table<StoredVaultPinRecord, 'primary'>;
  biometricCredentials!: Table<StoredVaultBiometricRecord, 'primary'>;
  files!: Table<StoredVaultFileRecord, string>;

  constructor() {
    super('nyaya_devate_local_vault');
    this.version(1).stores({
      vaults: 'id'
    });
    this.version(2).stores({
      vaults: 'id',
      pinLocks: 'id',
      biometricCredentials: 'id'
    });
    this.version(3).stores({
      vaults: 'id',
      pinLocks: 'id',
      biometricCredentials: 'id',
      files: 'id, folderId'
    });
  }
}

export const vaultDb = new NyayaVaultDatabase();

export async function loadStoredVault(): Promise<StoredVaultRecord | undefined> {
  return vaultDb.vaults.get('primary');
}

export async function saveStoredVault(
  bundle: VaultBundle,
  lastBackupAt: string | null = null
): Promise<void> {
  const existing = await vaultDb.vaults.get('primary');
  await vaultDb.vaults.put({
    id: 'primary',
    bundle,
    lastBackupAt: lastBackupAt ?? existing?.lastBackupAt ?? null
  });
}

export async function markVaultBackedUp(): Promise<string> {
  const now = new Date().toISOString();
  const existing = await vaultDb.vaults.get('primary');
  if (existing) {
    await vaultDb.vaults.put({ ...existing, lastBackupAt: now });
  }
  return now;
}

export async function deleteStoredVault(): Promise<void> {
  await vaultDb.vaults.delete('primary');
}

export async function loadStoredVaultPin(): Promise<StoredVaultPinRecord | undefined> {
  return vaultDb.pinLocks.get('primary');
}

export async function saveStoredVaultPin(wrap: EncryptedEnvelope): Promise<void> {
  await vaultDb.pinLocks.put({
    id: 'primary',
    wrap,
    createdAt: new Date().toISOString()
  });
}

export async function deleteStoredVaultPin(): Promise<void> {
  await vaultDb.pinLocks.delete('primary');
}

export async function loadStoredVaultBiometric(): Promise<StoredVaultBiometricRecord | undefined> {
  return vaultDb.biometricCredentials.get('primary');
}

export async function saveStoredVaultBiometric(
  record: Omit<StoredVaultBiometricRecord, 'id'>
): Promise<void> {
  await vaultDb.biometricCredentials.put({ id: 'primary', ...record });
}

export async function deleteStoredVaultBiometric(): Promise<void> {
  await vaultDb.biometricCredentials.delete('primary');
}

export async function saveVaultFileRecord(record: StoredVaultFileRecord): Promise<void> {
  await vaultDb.files.put(record);
}

export async function loadVaultFileRecord(id: string): Promise<StoredVaultFileRecord | undefined> {
  return vaultDb.files.get(id);
}

export async function loadVaultFilesForFolder(folderId: string): Promise<StoredVaultFileRecord[]> {
  return vaultDb.files.where('folderId').equals(folderId).toArray();
}

export async function loadAllVaultFileRecords(): Promise<StoredVaultFileRecord[]> {
  return vaultDb.files.toArray();
}

export async function deleteVaultFileRecord(id: string): Promise<void> {
  await vaultDb.files.delete(id);
}

export async function deleteVaultFilesForFolder(folderId: string): Promise<void> {
  await vaultDb.files.where('folderId').equals(folderId).delete();
}

export async function clearAllVaultFileRecords(): Promise<void> {
  await vaultDb.files.clear();
}