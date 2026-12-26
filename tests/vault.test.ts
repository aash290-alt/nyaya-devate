import { describe, it, expect } from 'vitest';
import { WORDLIST_256 } from '../src/vault/wordlist';
import {
  createPassphraseProtectedBackup,
  createVaultBundle,
  decryptJson,
  encryptJson,
  generateRecoveryWords,
  rewrapPassphrase,
  sha256Hex,
  unlockWithPassphrase,
  unlockWithPin,
  unlockWithRecoveryKey,
  updateVaultData,
  validateVaultBundle,
  wrapVaultKeyWithPin,
  type VaultPayload
} from '../src/vault/crypto';

describe('NYAYA DEVATE — .nyayavault v1 Cryptographic & Integrity Tests', () => {
  it('maintains exactly 256 unique recovery wordlist entries', () => {
    expect(WORDLIST_256).toHaveLength(256);
    expect(new Set(WORDLIST_256).size).toBe(256);
  });

  it('generates 24 valid recovery words', () => {
    const words = generateRecoveryWords(24);
    expect(words).toHaveLength(24);
    for (const w of words) {
      expect(WORDLIST_256).toContain(w);
    }
  });

  it('encrypts and decrypts bilingual Kannada + English JSON via AES-256-GCM', async () => {
    const sample = { title: 'ಬಾಡಿಗೆ ಠೇವಣಿ ವಿವಾದ', amount: 75000, forum: 'Bengaluru Urban' };
    const env = await encryptJson(sample, 'StrongPass#2026', 10_000);
    expect(env.alg).toBe('AES-256-GCM');
    expect(env.ctB64).not.toContain('ಬಾಡಿಗೆ');
    const restored = await decryptJson<typeof sample>(env, 'StrongPass#2026');
    expect(restored).toEqual(sample);
  });

  it('rejects wrong passphrase cleanly', async () => {
    const { bundle } = await createVaultBundle('CorrectPass123!', undefined, 10_000, 10_000);
    await expect(unlockWithPassphrase(bundle, 'WrongPass123!')).rejects.toThrow();
  });

  it('wraps the local vault key with a four-digit PIN without changing the backup bundle', async () => {
    const { bundle, mvk } = await createVaultBundle('CorrectPass123!', undefined, 10_000, 10_000);
    const pinWrap = await wrapVaultKeyWithPin(mvk, '0427');
    expect(pinWrap.iterations).toBe(250_000);
    expect(pinWrap.saltB64).not.toBe('');
    await expect(unlockWithPin(bundle, pinWrap, '0427')).resolves.toMatchObject({
      mvk,
      payload: { schemaVersion: '1.0', cases: [] }
    });
    await expect(unlockWithPin(bundle, pinWrap, '0428')).rejects.toThrow();
    await expect(wrapVaultKeyWithPin(mvk, '427')).rejects.toThrow();
  });

  it('creates a separately passphrase-protected export while keeping the local bundle unchanged', async () => {
    const { bundle, mvk } = await createVaultBundle('CurrentPassphrase!', undefined, 10_000, 10_000);
    const backup = await createPassphraseProtectedBackup(bundle, mvk, 'backup6');
    expect(validateVaultBundle(backup)).toBe(true);
    await expect(unlockWithPassphrase(backup, 'backup6')).resolves.toMatchObject({
      mvk,
      payload: { schemaVersion: '1.0', cases: [] }
    });
    await expect(unlockWithPassphrase(bundle, 'CurrentPassphrase!')).resolves.toMatchObject({ mvk });
    await expect(createPassphraseProtectedBackup(bundle, mvk, 'short')).rejects.toThrow();
  });

  it('detects tampered ciphertext via AES-GCM authentication tag', async () => {
    const env = await encryptJson({ secret: 'confidential' }, 'MySecretPass#1', 10_000);
    const tampered = {
      ...env,
      ctB64: env.ctB64.slice(0, -2) + (env.ctB64.endsWith('AA') ? 'BB' : 'AA')
    };
    await expect(decryptJson(tampered, 'MySecretPass#1')).rejects.toThrow();
  });

  it('recovers vault using 24-word Recovery Key and resets passphrase without data loss', async () => {
    const initial: VaultPayload = {
      schemaVersion: '1.0',
      cases: [
        {
          id: 'case_1',
          title: 'ಪೊಲೀಸ್ ದೂರು ಸಿದ್ಧತೆ',
          category: 'Police / BNSS',
          forum: 'J.P. Nagar PS',
          incidentDate: '2026-12-01',
          summary: 'ದಾಖಲೆ ಸಿದ್ಧತೆ',
          timeline: [],
          evidence: [],
          createdAt: '2026-12-17T00:00:00.000Z',
          updatedAt: '2026-12-17T00:00:00.000Z'
        }
      ]
    };

    const { bundle, recoveryWords, mvk } = await createVaultBundle(
      'OldPassphrase#1',
      initial,
      10_000,
      10_000
    );

    const updatedPayload: VaultPayload = {
      ...initial,
      cases: [
        {
          ...initial.cases[0],
          summary: 'ಅಪ್‌ಡೇಟ್ ಆದ ವಿವರ'
        }
      ]
    };
    const savedBundle = await updateVaultData(bundle, mvk, updatedPayload, 10_000);
    expect(validateVaultBundle(savedBundle)).toBe(true);

    // Recover with 24 words (even with extra spaces/uppercase)
    const recovered = await unlockWithRecoveryKey(
      savedBundle,
      '  ' + recoveryWords.join('   ').toUpperCase() + '  '
    );
    expect(recovered.payload.cases[0].summary).toBe('ಅಪ್‌ಡೇಟ್ ಆದ ವಿವರ');

    // Reset passphrase and verify old fails & new works
    const resetBundle = await rewrapPassphrase(savedBundle, recovered.mvk, 'BrandNewPass#2026', 10_000);
    await expect(unlockWithPassphrase(resetBundle, 'OldPassphrase#1')).rejects.toThrow();
    const reopened = await unlockWithPassphrase(resetBundle, 'BrandNewPass#2026');
    expect(reopened.payload.cases[0].title).toBe('ಪೊಲೀಸ್ ದೂರು ಸಿದ್ಧತೆ');
  });

  it('rejects malformed .nyayavault backup JSON', () => {
    expect(validateVaultBundle(null)).toBe(false);
    expect(validateVaultBundle({ schema: 'wrong' })).toBe(false);
  });

  it('computes exact NIST SHA-256 hex digest', async () => {
    const bytes = new TextEncoder().encode('abc');
    const hash = await sha256Hex(bytes.buffer);
    expect(hash).toBe('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
  });
});