import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  createPinVaultBundle,
  rewrapBundleWithPin,
  unlockWithPassphrase,
  unlockWithPin,
  validateVaultBundle,
  type VaultCase
} from '../src/vault/crypto';
import {
  buildNoteIcsEvent,
  computeNoteCountdown,
  createNewFolderRecord,
  formatBytes,
  getFolderCounts,
  hasUnsavedBackupChanges,
  normalizeFolder,
  searchFolders,
  sortFolders,
  STARTER_FOLDER_CHIPS,
  type VaultFolder
} from '../src/vault/folderModel';
import {
  base64ToUint8,
  decryptVaultFileToBlob,
  isSupportedVaultFile,
  processAndEncryptVaultFile,
  uint8ToBase64
} from '../src/vault/fileMedia';
import { buildIcsContent } from '../src/utils/icsCalendar';

const root = process.cwd();

describe('Custom Folder Vault — PIN-only Security, Folder UX, Media Encryption & Backward Compatibility', () => {
  it('creates, unlocks, and rotates 4-digit PIN vaults directly without 24-word recovery UI', async () => {
    const created = await createPinVaultBundle('4829', undefined, 10_000, 10_000);
    expect(validateVaultBundle(created.bundle)).toBe(true);

    const unlockedPin = await unlockWithPin(created.bundle, created.pinWrap, '4829');
    expect(unlockedPin.mvk).toBe(created.mvk);

    // Exported PIN bundle unlocks directly on a new device using the same 4-digit PIN
    const unlockedBackup = await unlockWithPassphrase(created.bundle, '4829');
    expect(unlockedBackup.mvk).toBe(created.mvk);

    // Changing 4-digit PIN re-wraps both local PIN and bundle
    const rotated = await rewrapBundleWithPin(created.bundle, created.mvk, '7391', 10_000);
    await expect(unlockWithPin(rotated.bundle, rotated.pinWrap, '4829')).rejects.toThrow();
    const reopened = await unlockWithPin(rotated.bundle, rotated.pinWrap, '7391');
    expect(reopened.mvk).toBe(created.mvk);
  });

  it('migrates legacy VaultCase records seamlessly into folders with zero data loss', () => {
    const legacyCase: VaultCase = {
      id: 'legacy_case_99',
      title: 'ಬಾಡಿಗೆ ಅಡ್ವಾನ್ಸ್ ವಿವಾದ',
      category: 'Rental / ಬಾಡಿಗೆ',
      forum: 'Bengaluru Urban',
      incidentDate: '2026-03-10',
      summary: 'Landlord kept ₹75,000 deposit.',
      timeline: [
        {
          id: 'ev_1',
          eventDate: '2026-03-15',
          description: 'Sent RPAD notice',
          sourceTag: 'DOCUMENT_FACT',
          version: 1,
          createdAt: '2026-03-15T10:00:00Z'
        }
      ],
      evidence: [
        {
          id: 'doc_1',
          label: 'Rental Agreement PDF',
          hasOriginal: true,
          bsa63Ready: true
        }
      ],
      createdAt: '2026-03-15T10:00:00Z',
      updatedAt: '2026-03-15T10:00:00Z'
    };

    const migrated = normalizeFolder(legacyCase);
    expect(migrated.title).toBe('ಬಾಡಿಗೆ ಅಡ್ವಾನ್ಸ್ ವಿವಾದ');
    expect(migrated.summary).toBe('Landlord kept ₹75,000 deposit.');
    expect(migrated.timeline).toHaveLength(1);
    expect(migrated.evidence).toHaveLength(1);
    expect(migrated.color).toBe('gold');
    expect(migrated.pinned).toBe(false);

    const counts = getFolderCounts(migrated);
    expect(counts.files).toBe(1);
    expect(counts.notes).toBe(2); // summary + 1 timeline event
  });

  it('sorts pinned folders to the top and searches across folder names, files, notes, templates & metadata', () => {
    const f1: VaultFolder = {
      ...createNewFolderRecord('ಮನೆ / ಬಾಡಿಗೆ', 'gold', '2026-05-01T10:00:00Z'),
      id: 'f1',
      pinned: false,
      files: [
        {
          id: 'fl1',
          name: 'electric_bill_may.pdf',
          mimeType: 'application/pdf',
          originalSize: 42000,
          storedSize: 42000,
          compressed: false,
          sha256: 'a'.repeat(64),
          hashComputedAt: '2026-05-01T10:00:00Z',
          createdAt: '2026-05-01T10:00:00Z'
        }
      ],
      notes: [
        {
          id: 'n1',
          content: 'Check BESCOM meter reading before vacating',
          dueDate: '2026-12-30',
          createdAt: '2026-05-01T10:00:00Z',
          updatedAt: '2026-05-01T10:00:00Z'
        }
      ]
    };

    const f2: VaultFolder = {
      ...createNewFolderRecord('ಕೋರ್ಟ್ / ಕೇಸ್', 'amber', '2026-04-01T10:00:00Z'),
      id: 'f2',
      pinned: true,
      caseNumber: 'KABG010012342026',
      advocateName: 'Adv. Ramesh Rao',
      advocatePhone: '+919845012345',
      templates: [
        {
          id: 't1',
          title: 'Sec 138 Reply Clause',
          body: 'Without prejudice to rights and contentions...',
          createdAt: '2026-04-01T10:00:00Z',
          updatedAt: '2026-04-01T10:00:00Z'
        }
      ]
    };

    // Pinned folder f2 stays sorted ahead of newer unpinned f1
    const sorted = sortFolders([f1, f2]);
    expect(sorted.map((f) => f.id)).toEqual(['f2', 'f1']);

    // Universal search across file name, note content, template body, and advocate metadata
    expect(searchFolders([f1, f2], 'electric_bill')[0].folder.id).toBe('f1');
    expect(searchFolders([f1, f2], 'BESCOM')[0].folder.id).toBe('f1');
    expect(searchFolders([f1, f2], 'Without prejudice')[0].folder.id).toBe('f2');
    expect(searchFolders([f1, f2], 'Ramesh Rao')[0].folder.id).toBe('f2');
    expect(searchFolders([f1, f2], 'KABG010012342026')[0].folder.id).toBe('f2');
    expect(STARTER_FOLDER_CHIPS.map((c) => c.kn)).toEqual([
      'ಮನೆ / ಬಾಡಿಗೆ',
      'ಆಸ್ತಿ ದಾಖಲೆ',
      'ನನ್ನ ಟೆಂಪ್ಲೇಟ್‌ಗಳು',
      'ಕೋರ್ಟ್ / ಕೇಸ್'
    ]);
  });

  it('computes accurate note countdown pills and builds offline .ics calendar reminders', () => {
    const today = '2026-12-20';
    expect(computeNoteCountdown('2026-12-25', today)).toMatchObject({
      daysRemaining: 5,
      tone: 'urgent',
      labelKn: 'ಇನ್ನು 5 ದಿನ'
    });
    expect(computeNoteCountdown('2026-12-20', today)).toMatchObject({
      daysRemaining: 0,
      tone: 'today',
      labelKn: 'ಇಂದೇ!'
    });
    expect(computeNoteCountdown('2026-12-18', today)).toMatchObject({
      daysRemaining: -2,
      tone: 'overdue'
    });

    const icsEv = buildNoteIcsEvent('ಆಸ್ತಿ ದಾಖಲೆ', {
      id: 'n1',
      title: 'Khata Renewal',
      content: 'Visit BBMP office with EC copy',
      dueDate: '2026-12-28'
    });
    expect(icsEv).not.toBeNull();
    const icsText = buildIcsContent([icsEv!], 'kn');
    expect(icsText).toContain('BEGIN:VCALENDAR');
    expect(icsText).toContain('DTSTART;VALUE=DATE:20261228');
    expect(icsText).toContain('Khata Renewal');
  });

  it('shows zero backup nudge when vault is empty and triggers only for unsaved changes', () => {
    expect(hasUnsavedBackupChanges('2026-12-20T10:00:00Z', null, 0)).toBe(false);
    expect(hasUnsavedBackupChanges('2026-12-20T10:00:00Z', null, 1)).toBe(true);
    expect(hasUnsavedBackupChanges('2026-12-20T10:00:00Z', '2026-12-20T10:00:05Z', 2)).toBe(false);
    expect(hasUnsavedBackupChanges('2026-12-20T10:05:00Z', '2026-12-20T10:00:05Z', 2)).toBe(true);
  });

  it('encrypts PDF/image files with AES-256-GCM, computes SHA-256 hash, and decrypts cleanly', async () => {
    const rawBytes = new TextEncoder().encode('%PDF-1.4 sample receipt content');
    expect(uint8ToBase64(rawBytes)).toBeTruthy();
    expect(Array.from(base64ToUint8(uint8ToBase64(rawBytes)))).toEqual(Array.from(rawBytes));
    expect(formatBytes(2048)).toBe('2 KB');
    expect(isSupportedVaultFile({ type: 'application/pdf', name: 'doc.pdf' })).toBe(true);
    expect(isSupportedVaultFile({ type: 'image/webp', name: 'photo.webp' })).toBe(true);
    expect(isSupportedVaultFile({ type: 'application/x-msdownload', name: 'bad.exe' })).toBe(false);

    const file = new File([rawBytes], 'receipt.pdf', { type: 'application/pdf' });
    const { mvk, bundle } = await createPinVaultBundle('1234', undefined, 10_000, 10_000);
    const { meta, record } = await processAndEncryptVaultFile(file, mvk, 'folder_1');

    expect(meta.sha256).toMatch(/^[0-9a-f]{64}$/);
    expect(record.envelope.alg).toBe('AES-256-GCM');
    expect(validateVaultBundle({ ...bundle, attachments: { [record.id]: record.envelope } })).toBe(true);

    const decrypted = await decryptVaultFileToBlob(record.envelope, mvk);
    expect(decrypted.mimeType).toBe('application/pdf');
    expect(await decrypted.blob.text()).toBe('%PDF-1.4 sample receipt content');
  });

  it('removes 24-word / 24-code recovery UI completely from all user-facing Vault views & LegalHub', () => {
    const uiFiles = [
      'src/vault/VaultView.tsx',
      'src/vault/VaultSettingsDrawer.tsx',
      'src/vault/FolderDetailView.tsx',
      'src/components/VaultPinLock.tsx',
      'src/components/LegalHubView.tsx'
    ];
    const forbiddenUi = /24-ಪದ|24-word|24 ಗೋಪ್ಯ|Recovery Key|Recovery Kit|freshRecoveryWords|unlockWithRecoveryKey/i;

    for (const rel of uiFiles) {
      const src = fs.readFileSync(path.join(root, rel), 'utf8');
      expect(forbiddenUi.test(src), `Forbidden recovery UI found in ${rel}`).toBe(false);
    }

    // Verify single-line top bar & strictly ONE lock icon (no duplicate emoji + Lucide Lock)
    const vaultSrc = fs.readFileSync(path.join(root, 'src/vault/VaultView.tsx'), 'utf8');
    expect(vaultSrc).toContain('ನನ್ನ ಖಾಸಗಿ ವಾಲ್ಟ್');
    expect(vaultSrc).toContain('ಬ್ಯಾಕಪ್ ಬಾಕಿ ಇದೆ');
    expect(vaultSrc).not.toContain('🔒 ಲಾಕ್');
    expect(vaultSrc).not.toContain('Persistent:');
  });

  it('keeps all new Custom Folder Vault modules 100% offline with zero network calls', () => {
    const files = [
      'src/vault/folderModel.ts',
      'src/vault/fileMedia.ts',
      'src/vault/VaultSettingsDrawer.tsx',
      'src/vault/FolderDetailView.tsx',
      'src/vault/VaultView.tsx'
    ];
    for (const rel of files) {
      const src = fs.readFileSync(path.join(root, rel), 'utf8');
      expect(/\bfetch\s*\(|XMLHttpRequest|axios/i.test(src), `Network call found in ${rel}`).toBe(false);
    }
  });
});
