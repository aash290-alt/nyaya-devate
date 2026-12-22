import Dexie, { type Table } from 'dexie';
import type { VaultBundle } from './crypto';

export interface StoredVaultRecord {
  id: 'primary';
  bundle: VaultBundle;
  lastBackupAt: string | null;
}

class NyayaVaultDatabase extends Dexie {
  vaults!: Table<StoredVaultRecord, 'primary'>;

  constructor() {
    super('nyaya_devate_local_vault');
    this.version(1).stores({
      vaults: 'id'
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