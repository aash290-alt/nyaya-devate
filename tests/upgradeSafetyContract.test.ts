/**
 * ============================================================================
 * PERMANENT UPGRADE-SAFETY & BACKWARDS-COMPATIBILITY CONTRACT SUITE
 * ============================================================================
 * WARNING: DO NOT alter, rename, or weaken any locked storage keys, IndexedDB
 * database/store names, backup/encryption schema markers, or Cloudflare KV
 * bindings/prefixes asserted in this file!
 *
 * Breaking these contracts will silently wipe live users' encrypted Vault
 * folders/PINs, revoke paid ₹99 1-Year Pro Passes, reset anonymous Device IDs,
 * or orphan 1/2 and 2/2 Cloudflare KV device-limit records across updates.
 * ============================================================================
 */

import { describe, it, expect, vi, afterEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

import { vaultDb } from '../src/vault/db';
import {
  DEFAULT_DATA_ITERATIONS,
  DEFAULT_WRAP_ITERATIONS,
  FILE_ENVELOPE_ITERATIONS,
  PIN_WRAP_ITERATIONS,
  createEmptyPayload,
  createPinVaultBundle,
  createVaultBundle,
  unlockWithPassphrase,
  unlockWithPin,
  unlockWithRecoveryKey,
  updateVaultData,
  validateVaultBundle,
  type VaultBundle,
  type VaultCase,
  type VaultPayload
} from '../src/vault/crypto';
import {
  createNewFolderRecord,
  getFolderCounts,
  getFolderFiles,
  getFolderNotes,
  getFolderTemplates,
  normalizeFolder,
  type VaultFolder
} from '../src/vault/folderModel';
import {
  decryptVaultFileToBlob,
  processAndEncryptVaultFile
} from '../src/vault/fileMedia';
import {
  getCaseVersionHistory,
  recordVaultVersionTransition
} from '../src/vault/caseVersioning';

import {
  DEVICE_ID_STORAGE_KEY,
  getOrCreateDeviceId
} from '../src/utils/deviceId';
import {
  ANNUAL_PLAN_INR,
  PLAN_VALIDITY_DAYS,
  SUBSCRIPTION_CHANGE_EVENT,
  SUBSCRIPTION_STORAGE_KEY,
  getActiveProPassSummary,
  hasVerifiedServerEntitlement,
  isSubscriptionActive,
  loadLocalSubscription,
  type SubscriptionReceipt
} from '../src/utils/subscriptionManager';
import {
  PRO_PASS_TOKEN_PREFIX,
  PRO_PASS_VALIDITY_MS,
  bytesToHex,
  signProPassToken
} from '../src/utils/proPassToken';
import { ENTITLEMENT_TOKEN_PREFIX } from '../src/utils/entitlementToken';
import {
  MAX_PRO_DEVICES,
  PRO_DEVICES_KEY_PREFIX,
  buildProDevicesKey,
  type ProDevicesKvNamespace
} from '../src/utils/proDevicesKv';
import { onRequestPost as verifyPost } from '../functions/api/razorpay-verify';
import { onRequestPost as restorePost } from '../functions/api/razorpay-restore';

const ROOT = process.cwd();

function readProjectFile(relPath: string): string {
  return fs.readFileSync(path.join(ROOT, relPath), 'utf8');
}

function collectSourceFiles(dir: string, out: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectSourceFiles(full, out);
    } else if (/\.(ts|tsx|js|mjs)$/.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

interface MockKvEntry {
  value: string;
  expirationTtl?: number;
}

function createMockProDevicesKv(
  initialEntries: Record<string, unknown> = {}
): ProDevicesKvNamespace & { store: Map<string, MockKvEntry> } {
  const store = new Map<string, MockKvEntry>();
  for (const [k, v] of Object.entries(initialEntries)) {
    store.set(k, { value: JSON.stringify(v) });
  }
  return {
    store,
    async get(key: string, type: 'json'): Promise<unknown> {
      const entry = store.get(key);
      if (!entry) return null;
      return type === 'json' ? JSON.parse(entry.value) : entry.value;
    },
    async put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void> {
      store.set(key, { value, expirationTtl: options?.expirationTtl });
    }
  };
}

async function computeRazorpayHexSignature(
  orderId: string,
  paymentId: string,
  secret: string
): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign(
    'HMAC',
    key,
    new TextEncoder().encode(`${orderId}|${paymentId}`)
  );
  return bytesToHex(new Uint8Array(sig));
}

describe('PERMANENT CONTRACT — 1. Vault Storage Immutability & Round-Trip Compatibility', () => {
  it('locks the live Vault IndexedDB database name, schema progression, and object store names', () => {
    // Live Dexie instance checks (DO NOT change without an additive non-destructive migration)
    expect(vaultDb.name).toBe('nyaya_devate_local_vault');
    expect(vaultDb.verno).toBeGreaterThanOrEqual(3);
    expect(vaultDb.tables.map((t) => t.name).sort()).toEqual([
      'biometricCredentials',
      'files',
      'pinLocks',
      'vaults'
    ]);

    // Source-level lock on historical Dexie version chain so existing v1/v2/v3 users upgrade cleanly
    const dbSrc = readProjectFile('src/vault/db.ts');
    expect(dbSrc).toContain("super('nyaya_devate_local_vault')");
    expect(dbSrc).toContain('this.version(1).stores(');
    expect(dbSrc).toContain('this.version(2).stores(');
    expect(dbSrc).toContain('this.version(3).stores(');
    expect(dbSrc).toContain("vaults: 'id'");
    expect(dbSrc).toContain("pinLocks: 'id'");
    expect(dbSrc).toContain("biometricCredentials: 'id'");
    expect(dbSrc).toContain("files: 'id, folderId'");
    expect(dbSrc).toContain("id: 'primary'");
  });

  it('locks PIN lockout key, WebAuthn metadata identifiers, and .nyayavault crypto/schema markers', () => {
    expect(DEFAULT_WRAP_ITERATIONS).toBe(310_000);
    expect(DEFAULT_DATA_ITERATIONS).toBe(100_000);
    expect(PIN_WRAP_ITERATIONS).toBe(250_000);
    expect(FILE_ENVELOPE_ITERATIONS).toBe(10_000);
    expect(createEmptyPayload()).toEqual({ schemaVersion: '1.0', cases: [] });

    const cryptoSrc = readProjectFile('src/vault/crypto.ts');
    expect(cryptoSrc).toContain("schema: 'nyayavault-v1'");
    expect(cryptoSrc).toContain("alg: 'AES-256-GCM'");
    expect(cryptoSrc).toContain("kdf: 'PBKDF2-SHA256'");

    const pinLockSrc = readProjectFile('src/components/VaultPinLock.tsx');
    expect(pinLockSrc).toContain("LOCKOUT_STORAGE_KEY = 'nyaya-vault-pin-lockout-v1'");

    const biometricSrc = readProjectFile('src/vault/biometric.ts');
    expect(biometricSrc).toContain("name: 'nyaya-devate-local-vault'");
    expect(biometricSrc).toContain("rp: { name: 'Nyaya Devate' }");

    const vaultViewSrc = readProjectFile('src/vault/VaultView.tsx');
    expect(vaultViewSrc).toContain('.nyayavault');
  });

  it('preserves full round-trip compatibility for pre-existing PIN folders, attachments, and legacy v1/v2 cases without wiping', async () => {
    const legacyV1Case: VaultCase = {
      id: 'legacy_v1_case_01',
      title: 'ಮನೆ ಬಾಡಿಗೆ ಠೇವಣಿ ವಿವಾದ',
      category: 'Rental / ಬಾಡಿಗೆ',
      forum: 'Bengaluru Urban',
      incidentDate: '2026-01-15',
      summary: 'Owner withheld ₹60,000 security deposit.',
      timeline: [
        {
          id: 'tl_legacy_1',
          eventDate: '2026-01-20',
          description: 'Sent legal notice via RPAD',
          sourceTag: 'DOCUMENT_FACT',
          version: 1,
          createdAt: '2026-01-20T09:00:00.000Z'
        }
      ],
      evidence: [
        {
          id: 'ev_legacy_1',
          label: 'Signed Lease Deed',
          hasOriginal: true,
          bsa63Ready: true
        }
      ],
      createdAt: '2026-01-20T09:00:00.000Z',
      updatedAt: '2026-01-20T09:00:00.000Z'
    };

    const customFolder: VaultFolder = {
      ...createNewFolderRecord('ಆಸ್ತಿ ದಾಖಲೆ', 'emerald', '2026-06-10T10:00:00.000Z'),
      id: 'folder_live_02',
      pinned: true,
      notes: [
        {
          id: 'note_live_1',
          title: 'BBMP e-Khata',
          content: 'Check PID and tax paid receipt before sub-registrar visit',
          dueDate: '2027-01-15',
          createdAt: '2026-06-10T10:00:00.000Z',
          updatedAt: '2026-06-10T10:00:00.000Z'
        }
      ],
      templates: [
        {
          id: 'tpl_live_1',
          title: 'RTI Khata Status Request',
          body: 'Requesting certified copy of Khata extract under RTI Act 2005.',
          createdAt: '2026-06-10T10:00:00.000Z',
          updatedAt: '2026-06-10T10:00:00.000Z'
        }
      ]
    };

    const initialPayload: VaultPayload = recordVaultVersionTransition(
      null,
      {
        schemaVersion: '1.0',
        cases: [legacyV1Case, customFolder]
      },
      undefined,
      '2026-06-10T10:00:00.000Z'
    );

    // Create 4-digit PIN vault bundle and attach an encrypted PDF file
    const created = await createPinVaultBundle('4927', initialPayload, 10_000, 10_000);
    const pdfBytes = new TextEncoder().encode('%PDF-1.4 Nyaya Devate upgrade-safety sample');
    const pdfFile = new File([pdfBytes], 'khata_extract.pdf', { type: 'application/pdf' });
    const { meta: fileMeta, record: fileRecord } = await processAndEncryptVaultFile(
      pdfFile,
      created.mvk,
      customFolder.id
    );

    const updatedFolder: VaultFolder = { ...customFolder, files: [fileMeta] };
    const updatedPayload: VaultPayload = recordVaultVersionTransition(
      initialPayload,
      {
        schemaVersion: '1.0',
        cases: [legacyV1Case, updatedFolder]
      },
      undefined,
      '2026-06-11T10:00:00.000Z'
    );
    const updatedBundle = await updateVaultData(created.bundle, created.mvk, updatedPayload, 10_000);
    const persistedBundle: VaultBundle = {
      ...updatedBundle,
      attachments: {
        [fileRecord.id]: fileRecord.envelope
      }
    };

    // Simulate reload / upgrade by JSON round-tripping both bundle and pinWrap
    const reloadedBundle = JSON.parse(JSON.stringify(persistedBundle)) as VaultBundle;
    const reloadedPinWrap = JSON.parse(JSON.stringify(created.pinWrap));

    expect(reloadedBundle.schema).toBe('nyayavault-v1');
    expect(reloadedBundle.passphraseWrap.alg).toBe('AES-256-GCM');
    expect(reloadedBundle.passphraseWrap.kdf).toBe('PBKDF2-SHA256');
    expect(validateVaultBundle(reloadedBundle)).toBe(true);

    // Unlock using existing 4-digit PIN (local unlock) and direct backup unlock
    const unlockedLocal = await unlockWithPin(reloadedBundle, reloadedPinWrap, '4927');
    const unlockedBackup = await unlockWithPassphrase(reloadedBundle, '4927');
    expect(unlockedLocal.mvk).toBe(created.mvk);
    expect(unlockedBackup.mvk).toBe(created.mvk);
    expect(unlockedLocal.payload.cases).toHaveLength(2);

    // Verify legacy v1 case normalizes cleanly into VaultFolder with zero data loss
    const restoredLegacy = normalizeFolder(unlockedLocal.payload.cases[0]);
    expect(restoredLegacy.id).toBe('legacy_v1_case_01');
    expect(restoredLegacy.title).toBe('ಮನೆ ಬಾಡಿಗೆ ಠೇವಣಿ ವಿವಾದ');
    expect(restoredLegacy.timeline).toHaveLength(1);
    expect(restoredLegacy.evidence).toHaveLength(1);
    expect(getFolderCounts(restoredLegacy)).toMatchObject({ files: 1, notes: 2, templates: 0 });
    expect(getCaseVersionHistory(unlockedLocal.payload, 'legacy_v1_case_01')).toHaveLength(1);

    // Verify custom folder metadata, notes, templates, and encrypted attachment decrypt cleanly
    const restoredFolder = normalizeFolder(unlockedLocal.payload.cases[1]);
    expect(restoredFolder.id).toBe('folder_live_02');
    expect(restoredFolder.pinned).toBe(true);
    expect(restoredFolder.color).toBe('emerald');
    expect(getFolderNotes(restoredFolder)).toHaveLength(1);
    expect(getFolderTemplates(restoredFolder)).toHaveLength(1);
    expect(getFolderFiles(restoredFolder)).toHaveLength(1);
    expect(getFolderFiles(restoredFolder)[0].name).toBe('khata_extract.pdf');

    const attachmentEnvelope = reloadedBundle.attachments?.[fileRecord.id];
    expect(attachmentEnvelope).toBeDefined();
    const decryptedAttachment = await decryptVaultFileToBlob(attachmentEnvelope!, unlockedLocal.mvk);
    expect(decryptedAttachment.mimeType).toBe('application/pdf');
    expect(await decryptedAttachment.blob.text()).toBe('%PDF-1.4 Nyaya Devate upgrade-safety sample');

    // Also verify pre-existing passphrase + 24-word recovery backups still unlock cleanly
    const legacyPassVault = await createVaultBundle(
      'LegacyPass#2026',
      { schemaVersion: '1.0', cases: [legacyV1Case] },
      10_000,
      10_000
    );
    const reopenedLegacyPass = await unlockWithPassphrase(legacyPassVault.bundle, 'LegacyPass#2026');
    const reopenedRecovery = await unlockWithRecoveryKey(
      legacyPassVault.bundle,
      legacyPassVault.recoveryWords.join(' ')
    );
    expect(reopenedLegacyPass.payload.cases[0].id).toBe('legacy_v1_case_01');
    expect(reopenedRecovery.payload.cases[0].id).toBe('legacy_v1_case_01');
  });
});

describe('PERMANENT CONTRACT — 2. ₹99 Pro Pass & Device ID Immutability', () => {
  const originalLocalStorage = globalThis.localStorage;

  afterEach(() => {
    Object.defineProperty(globalThis, 'localStorage', {
      value: originalLocalStorage,
      configurable: true,
      writable: true
    });
    vi.restoreAllMocks();
  });

  it('locks the live Pro Pass localStorage key, offline IDB mirror names, Device ID key, and token prefixes', () => {
    expect(SUBSCRIPTION_STORAGE_KEY).toBe('nyaya-devate-subscription-v1');
    expect(SUBSCRIPTION_CHANGE_EVENT).toBe('nyaya:subscription-change');
    expect(DEVICE_ID_STORAGE_KEY).toBe('nyayadevate_device_id');
    expect(ANNUAL_PLAN_INR).toBe(99);
    expect(PLAN_VALIDITY_DAYS).toBe(365);
    expect(PRO_PASS_TOKEN_PREFIX).toBe('ND1');
    expect(ENTITLEMENT_TOKEN_PREFIX).toBe('NDT1');

    // Lock the offline IndexedDB mirror identifiers used to recover Pro Pass across browser restarts
    const proClientSrc = readProjectFile('src/utils/proPassClient.ts');
    expect(proClientSrc).toContain("const IDB_NAME = 'nyaya-devate-pro-pass-v1'");
    expect(proClientSrc).toContain("const IDB_STORE = 'entitlement'");
    expect(proClientSrc).toContain("const IDB_KEY = 'active'");
  });

  it('recognizes a previously saved ₹99 Pro entitlement and preserves existing Device ID after reload', async () => {
    const preUpdateStorage = new Map<string, string>();
    const preExistingDeviceId = 'a1b2c3d4-e5f6-4a7b-8c9d-0123456789ab';
    const issuedAt = Date.parse('2026-11-01T00:00:00.000Z');
    const expiresAt = issuedAt + PRO_PASS_VALIDITY_MS;
    const nowAfterUpdate = Date.parse('2026-12-26T12:00:00.000Z');

    const signedToken = await signProPassToken(
      { paymentId: 'pay_PreUpdatePro99', issuedAt, expiresAt },
      'upgrade-safety-test-secret'
    );

    const previouslySavedReceipt: SubscriptionReceipt = {
      receiptNo: 'ND-2026-EPRO99',
      holderName: 'Nyaya Devate Pro Member',
      holderEmail: 'citizen@example.com',
      provider: 'razorpay',
      paymentRef: 'pay_PreUpdatePro99',
      amountInr: 99,
      planNameKn: 'ವಾರ್ಷಿಕ ದಾಖಲೆ ಫಾರ್ಮ್ಯಾಟಿಂಗ್ & ಕಾನೂನು ಅಧ್ಯಯನ ಸಾಫ್ಟ್‌ವೇರ್ ಪಾಸ್ (365 ದಿನ)',
      planNameEn: 'Annual Document Formatting & Legal Study Software Pass (365 Days)',
      issuedAtIso: new Date(issuedAt).toISOString(),
      validUntilIso: new Date(expiresAt).toISOString(),
      isDemo: false,
      verificationTier: 'SERVER_SIGNED',
      entitlementToken: signedToken,
      paymentId: 'pay_PreUpdatePro99',
      issuedAt,
      expiresAt,
      passToken: signedToken,
      holderContact: '+919845012345',
      devicesUsed: 1,
      maxDevices: 2
    };

    // Seed exact live storage keys directly (simulating state written BEFORE an app upgrade)
    preUpdateStorage.set('nyayadevate_device_id', preExistingDeviceId);
    preUpdateStorage.set('nyaya-devate-subscription-v1', JSON.stringify(previouslySavedReceipt));

    Object.defineProperty(globalThis, 'localStorage', {
      value: {
        getItem: (k: string) => preUpdateStorage.get(k) ?? null,
        setItem: (k: string, v: string) => {
          preUpdateStorage.set(k, v);
        },
        removeItem: (k: string) => {
          preUpdateStorage.delete(k);
        }
      },
      configurable: true,
      writable: true
    });

    // 1. Existing Device ID must NOT rotate or change across updates
    expect(getOrCreateDeviceId()).toBe(preExistingDeviceId);
    expect(preUpdateStorage.get('nyayadevate_device_id')).toBe(preExistingDeviceId);

    // 2. Existing ₹99 Pro Pass must remain active Pro after reload
    const loaded = loadLocalSubscription();
    expect(loaded).not.toBeNull();
    expect(isSubscriptionActive(loaded, nowAfterUpdate)).toBe(true);
    expect(hasVerifiedServerEntitlement(loaded, nowAfterUpdate)).toBe(true);

    const summary = getActiveProPassSummary(loaded, nowAfterUpdate);
    expect(summary).not.toBeNull();
    expect(summary?.paymentId).toBe('pay_PreUpdatePro99');
    expect(summary?.expiresAt).toBe(expiresAt);
    expect(summary?.devicesUsed).toBe(1);
    expect(summary?.maxDevices).toBe(2);

    // 3. Earlier SERVER_SIGNED NDT1 receipt shape (validUntilIso + entitlementToken only) must also remain active
    const legacyNdt1Receipt: SubscriptionReceipt = {
      receiptNo: 'ND-2026-LEGACY1',
      holderName: 'Early Pro Buyer',
      holderEmail: 'early@example.com',
      provider: 'razorpay',
      paymentRef: 'pay_EarlyNDT101',
      amountInr: 99,
      planNameKn: 'ವಾರ್ಷಿಕ ಪಾಸ್',
      planNameEn: 'Annual Pass',
      issuedAtIso: new Date(issuedAt).toISOString(),
      validUntilIso: new Date(expiresAt).toISOString(),
      isDemo: false,
      verificationTier: 'SERVER_SIGNED',
      entitlementToken: 'NDT1.eyJ2IjoxfQ.legacyecdsasig'
    };
    preUpdateStorage.set('nyaya-devate-subscription-v1', JSON.stringify(legacyNdt1Receipt));

    const loadedLegacy = loadLocalSubscription();
    expect(hasVerifiedServerEntitlement(loadedLegacy, nowAfterUpdate)).toBe(true);
    expect(getActiveProPassSummary(loadedLegacy, nowAfterUpdate)?.paymentId).toBe('pay_EarlyNDT101');
  });
});

describe('PERMANENT CONTRACT — 3. Cloudflare Pages KV 2-Device Tracking Contract', () => {
  const originalFetch = globalThis.fetch;

  afterEach(() => {
    globalThis.fetch = originalFetch;
    vi.restoreAllMocks();
  });

  it('locks PRO_DEVICES_KV binding name and pro_devices: key prefix in functions/api/', () => {
    expect(PRO_DEVICES_KEY_PREFIX).toBe('pro_devices:');
    expect(MAX_PRO_DEVICES).toBe(2);
    expect(buildProDevicesKey('pay_ExistingUser01')).toBe('pro_devices:pay_ExistingUser01');

    const kvUtilSrc = readProjectFile('src/utils/proDevicesKv.ts');
    expect(kvUtilSrc).toContain("export const PRO_DEVICES_KEY_PREFIX = 'pro_devices:'");
    expect(kvUtilSrc).toContain('export const MAX_PRO_DEVICES = 2');

    for (const apiFile of ['functions/api/razorpay-verify.ts', 'functions/api/razorpay-restore.ts']) {
      const src = readProjectFile(apiFile);
      expect(src, `${apiFile} must keep PRO_DEVICES_KV Env binding`).toContain('PRO_DEVICES_KV?: ProDevicesKvNamespace');
      expect(src, `${apiFile} must check context.env.PRO_DEVICES_KV`).toContain('context.env.PRO_DEVICES_KV');
      expect(src, `${apiFile} must delegate device tracking to registerOrVerifyProDevice`).toContain(
        'registerOrVerifyProDevice'
      );
    }
  });

  it('keeps pre-existing 1/2 and 2/2 KV records under pro_devices:<paymentId> intact across deployments', async () => {
    const keySecret = 'rzp_live_upgrade_secret';
    const passSecret = 'pass_hmac_upgrade_secret';
    const orderId = 'order_ExistingKv01';
    const paymentId = 'pay_ExistingKv01';
    const paidAtSec = Math.floor((Date.now() - 45 * 24 * 60 * 60 * 1000) / 1000);
    const expiresAt = paidAtSec * 1000 + PRO_PASS_VALIDITY_MS;
    const preExistingDevice1 = 'device-existing-phone-1111';
    const secondDevice = 'device-upgraded-laptop-2222';
    const thirdDevice = 'device-blocked-extra-3333';

    // Pre-populate KV with an already-activated 1/2 record written before an update
    const kv = createMockProDevicesKv({
      [`pro_devices:${paymentId}`]: {
        devices: [preExistingDevice1],
        expiresAt,
        updatedAt: paidAtSec * 1000
      }
    });

    globalThis.fetch = vi.fn().mockImplementation(async () =>
      new Response(
        JSON.stringify({
          id: paymentId,
          order_id: orderId,
          amount: 9900,
          currency: 'INR',
          status: 'captured',
          created_at: paidAtSec,
          contact: '+919845099887',
          email: 'existing@nyayadevate.in'
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      )
    ) as unknown as typeof fetch;

    const env = {
      RAZORPAY_KEY_ID: 'rzp_live_test',
      RAZORPAY_KEY_SECRET: keySecret,
      PASS_SIGNING_SECRET: passSecret,
      PRO_DEVICES_KV: kv
    };

    // 1. Existing Device 1 re-verifying via /api/razorpay-verify must stay 1/2 under pro_devices:<paymentId>
    const sig = await computeRazorpayHexSignature(orderId, paymentId, keySecret);
    const verifyRes = await verifyPost({
      request: new Request('https://nyayadevate.in/api/razorpay-verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          razorpay_order_id: orderId,
          razorpay_payment_id: paymentId,
          razorpay_signature: sig,
          deviceId: preExistingDevice1
        })
      }),
      env
    });
    expect(verifyRes.status).toBe(200);
    const verifyJson = (await verifyRes.json()) as { valid: boolean; devicesUsed: number; maxDevices: number };
    expect(verifyJson.valid).toBe(true);
    expect(verifyJson.devicesUsed).toBe(1);
    expect(verifyJson.maxDevices).toBe(2);
    expect([...kv.store.keys()]).toEqual([`pro_devices:${paymentId}`]);

    // 2. Adding Device 2 via /api/razorpay-restore advances the SAME pro_devices:<paymentId> key to 2/2
    const restore2Res = await restorePost({
      request: new Request('https://nyayadevate.in/api/razorpay-restore', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          paymentId,
          contact: '9845099887',
          deviceId: secondDevice
        })
      }),
      env
    });
    expect(restore2Res.status).toBe(200);
    const restore2Json = (await restore2Res.json()) as { valid: boolean; devicesUsed: number; maxDevices: number };
    expect(restore2Json.valid).toBe(true);
    expect(restore2Json.devicesUsed).toBe(2);
    expect(restore2Json.maxDevices).toBe(2);
    expect(JSON.parse(kv.store.get(`pro_devices:${paymentId}`)!.value).devices).toEqual([
      preExistingDevice1,
      secondDevice
    ]);

    // 3. Device 3 is blocked (403 DEVICE_LIMIT_REACHED), keeping existing 2/2 devices intact
    const restore3Res = await restorePost({
      request: new Request('https://nyayadevate.in/api/razorpay-restore', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          paymentId,
          contact: '9845099887',
          deviceId: thirdDevice
        })
      }),
      env
    });
    expect(restore3Res.status).toBe(403);
    const restore3Json = (await restore3Res.json()) as { code: string; devicesUsed: number; maxDevices: number };
    expect(restore3Json.code).toBe('DEVICE_LIMIT_REACHED');
    expect(restore3Json.devicesUsed).toBe(2);
    expect(restore3Json.maxDevices).toBe(2);
    expect(JSON.parse(kv.store.get(`pro_devices:${paymentId}`)!.value).devices).toEqual([
      preExistingDevice1,
      secondDevice
    ]);
  });
});

describe('PERMANENT CONTRACT — 4. PWA & Service Worker Update Non-Destructive Safety', () => {
  it('guarantees SW update handlers ONLY refresh static caches/SW and NEVER wipe localStorage or IndexedDB', () => {
    const pwaFiles = ['src/main.tsx', 'public/sw.js', 'vite.config.ts'];
    const forbiddenDestructivePatterns = [
      /localStorage\.clear\s*\(/,
      /localStorage\.removeItem\s*\(/,
      /sessionStorage\.clear\s*\(/,
      /indexedDB\.deleteDatabase\s*\(/,
      /deleteStoredVault\s*\(/,
      /clearLocalSubscription\s*\(/,
      /nyaya_devate_local_vault/,
      /nyaya-devate-pro-pass-v1/,
      /nyaya-devate-subscription-v1/,
      /nyayadevate_device_id/
    ];

    for (const rel of pwaFiles) {
      const src = readProjectFile(rel);
      for (const pattern of forbiddenDestructivePatterns) {
        expect(pattern.test(src), `Destructive storage access ${pattern} found in ${rel}`).toBe(false);
      }
    }

    // Confirm legitimate non-destructive update flow stays in place
    const mainSrc = readProjectFile('src/main.tsx');
    expect(mainSrc).toContain("register('/sw.js', { updateViaCache: 'none' })");
    expect(mainSrc).toContain('controllerchange');
    expect(mainSrc).toContain('window.location.reload()');

    const swSrc = readProjectFile('public/sw.js');
    expect(swSrc).toContain('self.skipWaiting()');
    expect(swSrc).toContain('self.clients.claim()');

    const viteSrc = readProjectFile('vite.config.ts');
    expect(viteSrc).toContain('self.skipWaiting()');
    expect(viteSrc).toContain('self.clients.claim()');
    expect(viteSrc).toContain("event.data.type === 'SKIP_WAITING'");
  });

  it('executes public/sw.js install + activate lifecycle and verifies caches update while localStorage & IndexedDB stay untouched', async () => {
    const swCode = readProjectFile('public/sw.js');

    const listeners = new Map<string, Array<(event: unknown) => void>>();
    const cacheStorage = new Map<string, Set<string>>([
      ['nyaya-devate-shell-v1', new Set(['/', '/old-bundle.js'])],
      ['nyaya-devate-offline-1700000000000', new Set(['/', '/stale-chunk.js'])]
    ]);

    const skipWaiting = vi.fn().mockResolvedValue(undefined);
    const clientsClaim = vi.fn().mockResolvedValue(undefined);

    const localStorageBacking = new Map<string, string>([
      ['nyaya-devate-subscription-v1', JSON.stringify({ paymentId: 'pay_SafeDuringUpdate' })],
      ['nyayadevate_device_id', 'safe-device-id-12345678'],
      ['nyaya-vault-pin-lockout-v1', JSON.stringify({ failedAttempts: 0, lockedUntil: 0 })]
    ]);
    const localStorageClearSpy = vi.fn(() => localStorageBacking.clear());
    const localStorageRemoveSpy = vi.fn((k: string) => localStorageBacking.delete(k));
    const deleteDatabaseSpy = vi.fn();

    const sandboxSelf = {
      location: { origin: 'https://nyayadevate.in' },
      addEventListener: (type: string, fn: (event: unknown) => void) => {
        const list = listeners.get(type) ?? [];
        list.push(fn);
        listeners.set(type, list);
      },
      skipWaiting,
      clients: { claim: clientsClaim }
    };

    const sandboxCaches = {
      open: async (name: string) => {
        if (!cacheStorage.has(name)) cacheStorage.set(name, new Set());
        const bucket = cacheStorage.get(name)!;
        return {
          addAll: async (urls: string[]) => {
            for (const u of urls) bucket.add(u);
          },
          put: async () => {},
          match: async () => undefined
        };
      },
      keys: async () => [...cacheStorage.keys()],
      delete: async (name: string) => cacheStorage.delete(name),
      match: async () => undefined
    };

    const context = vm.createContext({
      self: sandboxSelf,
      caches: sandboxCaches,
      URL,
      localStorage: {
        getItem: (k: string) => localStorageBacking.get(k) ?? null,
        setItem: (k: string, v: string) => localStorageBacking.set(k, v),
        removeItem: localStorageRemoveSpy,
        clear: localStorageClearSpy
      },
      indexedDB: {
        deleteDatabase: deleteDatabaseSpy
      }
    });

    vm.runInContext(swCode, context);

    // Trigger SW install
    const installPromises: Promise<unknown>[] = [];
    for (const fn of listeners.get('install') ?? []) {
      fn({ waitUntil: (p: Promise<unknown>) => installPromises.push(p) });
    }
    await Promise.all(installPromises);

    // Trigger SW activate
    const activatePromises: Promise<unknown>[] = [];
    for (const fn of listeners.get('activate') ?? []) {
      fn({ waitUntil: (p: Promise<unknown>) => activatePromises.push(p) });
    }
    await Promise.all(activatePromises);

    // 1. Old caches cleaned, new cache populated, SW activated cleanly
    expect(skipWaiting).toHaveBeenCalledTimes(1);
    expect(clientsClaim).toHaveBeenCalledTimes(1);
    expect(cacheStorage.has('nyaya-devate-shell-v1')).toBe(false);
    expect(cacheStorage.has('nyaya-devate-offline-1700000000000')).toBe(false);
    expect(cacheStorage.has('nyaya-devate-shell-v2')).toBe(true);

    // 2. User Vault IndexedDB & Pro Pass / Device ID localStorage completely untouched
    expect(localStorageClearSpy).not.toHaveBeenCalled();
    expect(localStorageRemoveSpy).not.toHaveBeenCalled();
    expect(deleteDatabaseSpy).not.toHaveBeenCalled();
    expect(localStorageBacking.get('nyaya-devate-subscription-v1')).toContain('pay_SafeDuringUpdate');
    expect(localStorageBacking.get('nyayadevate_device_id')).toBe('safe-device-id-12345678');
  });

  it('forbids blanket localStorage.clear() or indexedDB.deleteDatabase() anywhere across src/ and public/', () => {
    const files = [
      ...collectSourceFiles(path.join(ROOT, 'src')),
      ...collectSourceFiles(path.join(ROOT, 'public'))
    ];

    for (const fullPath of files) {
      const rel = path.relative(ROOT, fullPath);
      const src = fs.readFileSync(fullPath, 'utf8');
      expect(
        /localStorage\.clear\s*\(/.test(src),
        `Blanket localStorage.clear() found in ${rel} — wipes Pro Pass & Device ID`
      ).toBe(false);
      expect(
        /indexedDB\.deleteDatabase\s*\(/.test(src),
        `Blanket indexedDB.deleteDatabase() found in ${rel} — wipes user Vault or Pro Pass mirror`
      ).toBe(false);
    }
  });
});
