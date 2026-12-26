import {
  decryptJson,
  encryptJson,
  FILE_ENVELOPE_ITERATIONS,
  sha256Hex,
  type EncryptedEnvelope
} from './crypto';
import type { StoredVaultFileRecord } from './db';
import type { VaultFolderFile } from './folderModel';

export const MAX_COMPRESSED_IMAGE_BYTES = 250 * 1024; // ~250 KB max for fast phone storage
export const MAX_PDF_BYTES = 10 * 1024 * 1024; // 10 MB offline guard

export const ALLOWED_VAULT_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'application/pdf'
]);

interface EncryptedFilePayload {
  dataB64: string;
  mimeType: string;
}

export function isSupportedVaultFile(file: Pick<File, 'type' | 'name'>): boolean {
  const mime = (file.type || '').toLowerCase();
  if (ALLOWED_VAULT_MIME_TYPES.has(mime)) return true;
  return /\.(jpe?g|png|webp|pdf)$/i.test(file.name || '');
}

export function inferMimeType(file: Pick<File, 'type' | 'name'>): string {
  const mime = (file.type || '').toLowerCase();
  if (mime === 'image/jpg') return 'image/jpeg';
  if (ALLOWED_VAULT_MIME_TYPES.has(mime)) return mime;
  const name = (file.name || '').toLowerCase();
  if (name.endsWith('.pdf')) return 'application/pdf';
  if (name.endsWith('.png')) return 'image/png';
  if (name.endsWith('.webp')) return 'image/webp';
  return 'image/jpeg';
}

export function uint8ToBase64(bytes: Uint8Array): string {
  const chunkSize = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const slice = bytes.subarray(i, Math.min(i + chunkSize, bytes.length));
    let chunk = '';
    for (let j = 0; j < slice.length; j += 1) {
      chunk += String.fromCharCode(slice[j]);
    }
    binary += chunk;
  }
  return btoa(binary);
}

export function base64ToUint8(b64: string): Uint8Array<ArrayBuffer> {
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function loadImageElement(blob: Blob): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Could not decode image for compression.'));
    };
    img.src = url;
  });
}

function canvasToBlob(canvas: HTMLCanvasElement, mimeType: string, quality: number): Promise<Blob | null> {
  return new Promise((resolve) => {
    canvas.toBlob((b) => resolve(b), mimeType, quality);
  });
}

/**
 * Client-side auto-compression for large images (~250 KB max)
 * so phone IndexedDB stays fast and .nyayavault backups remain light.
 */
export async function compressImageIfNeeded(
  originalBytes: Uint8Array,
  mimeType: string,
  maxBytes = MAX_COMPRESSED_IMAGE_BYTES
): Promise<{ bytes: Uint8Array; mimeType: string; compressed: boolean }> {
  if (!mimeType.startsWith('image/') || originalBytes.byteLength <= maxBytes) {
    return { bytes: originalBytes, mimeType, compressed: false };
  }
  if (typeof document === 'undefined' || typeof URL === 'undefined' || typeof Image === 'undefined') {
    return { bytes: originalBytes, mimeType, compressed: false };
  }

  try {
    const srcBlob = new Blob([new Uint8Array(originalBytes)], { type: mimeType });
    const img = await loadImageElement(srcBlob);
    const naturalW = img.naturalWidth || img.width;
    const naturalH = img.naturalHeight || img.height;
    if (!naturalW || !naturalH) {
      return { bytes: originalBytes, mimeType, compressed: false };
    }

    const outMime = mimeType === 'image/webp' ? 'image/webp' : 'image/jpeg';
    const maxDims = [1600, 1280, 1024, 800];
    const qualities = [0.82, 0.7, 0.58, 0.45, 0.34];

    let bestBlob: Blob | null = null;

    for (const maxDim of maxDims) {
      const scale = Math.min(1, maxDim / Math.max(naturalW, naturalH));
      const width = Math.max(1, Math.round(naturalW * scale));
      const height = Math.max(1, Math.round(naturalH * scale));
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) break;
      if (outMime === 'image/jpeg') {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, width, height);
      }
      ctx.drawImage(img, 0, 0, width, height);

      for (const quality of qualities) {
        const candidate = await canvasToBlob(canvas, outMime, quality);
        if (!candidate) continue;
        if (!bestBlob || candidate.size < bestBlob.size) {
          bestBlob = candidate;
        }
        if (candidate.size <= maxBytes) {
          const buf = await candidate.arrayBuffer();
          return {
            bytes: new Uint8Array(buf),
            mimeType: outMime,
            compressed: true
          };
        }
      }
    }

    if (bestBlob && bestBlob.size < originalBytes.byteLength) {
      const buf = await bestBlob.arrayBuffer();
      return {
        bytes: new Uint8Array(buf),
        mimeType: outMime,
        compressed: true
      };
    }
  } catch {
    // Gracefully store original if canvas compression is unavailable
  }

  return { bytes: originalBytes, mimeType, compressed: false };
}

export async function processAndEncryptVaultFile(
  file: File,
  mvk: string,
  folderId: string
): Promise<{ meta: VaultFolderFile; record: StoredVaultFileRecord }> {
  if (!isSupportedVaultFile(file)) {
    throw new Error('UNSUPPORTED_TYPE');
  }
  const mimeType = inferMimeType(file);
  if (mimeType === 'application/pdf' && file.size > MAX_PDF_BYTES) {
    throw new Error('PDF_TOO_LARGE');
  }

  const originalBuffer = await file.arrayBuffer();
  const hashComputedAt = new Date().toISOString();
  // Always compute BSA Sec. 63 SHA-256 on the untouched original file bytes
  const sha256 = await sha256Hex(originalBuffer);

  const originalBytes = new Uint8Array(originalBuffer);
  const processed = await compressImageIfNeeded(originalBytes, mimeType);
  const dataB64 = uint8ToBase64(processed.bytes);

  const envelope = await encryptJson<EncryptedFilePayload>(
    { dataB64, mimeType: processed.mimeType },
    mvk,
    FILE_ENVELOPE_ITERATIONS
  );

  const id = `file_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const meta: VaultFolderFile = {
    id,
    name: file.name || (mimeType === 'application/pdf' ? 'document.pdf' : 'photo.jpg'),
    mimeType: processed.mimeType,
    originalSize: originalBytes.byteLength,
    storedSize: processed.bytes.byteLength,
    compressed: processed.compressed,
    sha256,
    hashComputedAt,
    createdAt: hashComputedAt
  };

  const record: StoredVaultFileRecord = {
    id,
    folderId,
    envelope,
    createdAt: hashComputedAt
  };

  return { meta, record };
}

export async function decryptVaultFileToBlob(
  envelope: EncryptedEnvelope,
  mvk: string
): Promise<{ blob: Blob; mimeType: string }> {
  const payload = await decryptJson<EncryptedFilePayload>(envelope, mvk);
  const bytes = base64ToUint8(payload.dataB64);
  return {
    blob: new Blob([bytes], { type: payload.mimeType }),
    mimeType: payload.mimeType
  };
}

export function saveBlobToDevice(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export async function shareOrSaveVaultFile(
  blob: Blob,
  fileName: string,
  mimeType: string
): Promise<'shared' | 'downloaded' | 'cancelled'> {
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function' && typeof File !== 'undefined') {
    try {
      const shareFile = new File([blob], fileName, { type: mimeType });
      if (!navigator.canShare || navigator.canShare({ files: [shareFile] })) {
        await navigator.share({
          files: [shareFile],
          title: fileName
        });
        return 'shared';
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return 'cancelled';
      }
      // Fall back cleanly to direct download if Web Share rejects
    }
  }
  saveBlobToDevice(blob, fileName);
  return 'downloaded';
}
