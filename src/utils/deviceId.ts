export const DEVICE_ID_STORAGE_KEY = 'nyayadevate_device_id';
const MIN_VALID_DEVICE_ID_LEN = 8;

let memoryFallbackDeviceId: string | null = null;

function generateUuidFallback(): string {
  if (typeof globalThis.crypto !== 'undefined') {
    if (typeof globalThis.crypto.randomUUID === 'function') {
      return globalThis.crypto.randomUUID();
    }
    if (typeof globalThis.crypto.getRandomValues === 'function') {
      const bytes = new Uint8Array(16);
      globalThis.crypto.getRandomValues(bytes);
      bytes[6] = (bytes[6] & 0x0f) | 0x40;
      bytes[8] = (bytes[8] & 0x3f) | 0x80;
      const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
      return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
    }
  }
  const partA = Date.now().toString(16).padStart(12, '0');
  const partB = Math.random().toString(16).slice(2, 14).padEnd(12, '0');
  const partC = Math.random().toString(16).slice(2, 10).padEnd(8, '0');
  return `nd-${partA}-${partB}-${partC}`;
}

export function getOrCreateDeviceId(): string {
  try {
    if (typeof localStorage !== 'undefined') {
      const existing = localStorage.getItem(DEVICE_ID_STORAGE_KEY)?.trim() ?? '';
      if (existing.length >= MIN_VALID_DEVICE_ID_LEN) {
        memoryFallbackDeviceId = existing;
        return existing;
      }
      const created = generateUuidFallback();
      localStorage.setItem(DEVICE_ID_STORAGE_KEY, created);
      memoryFallbackDeviceId = created;
      return created;
    }
  } catch {
    // Restricted browser storage fallback
  }

  if (!memoryFallbackDeviceId || memoryFallbackDeviceId.length < MIN_VALID_DEVICE_ID_LEN) {
    memoryFallbackDeviceId = generateUuidFallback();
  }
  return memoryFallbackDeviceId;
}
