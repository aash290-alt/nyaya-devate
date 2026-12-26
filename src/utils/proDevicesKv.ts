export const MAX_PRO_DEVICES = 2;
export const PRO_DEVICES_KEY_PREFIX = 'pro_devices:';
export const MIN_DEVICE_ID_LENGTH = 8;
export const MAX_DEVICE_ID_LENGTH = 128;
export const MIN_KV_TTL_SECONDS = 60;
export const MAX_KV_TTL_SECONDS = 366 * 24 * 60 * 60;

export const DEVICE_LIMIT_REACHED_ERROR =
  'ಈ Pro ಪಾಸ್ ಈಗಾಗಲೇ ಗರಿಷ್ಠ 2 ಡಿವೈಸ್‌ಗಳಲ್ಲಿ ಸಕ್ರಿಯವಾಗಿದೆ. ಭದ್ರತೆಗಾಗಿ 3ನೇ ಡಿವೈಸ್‌ನಲ್ಲಿ ಬಳಸಲು ಸಾಧ್ಯವಿಲ್ಲ. (Limit: 2 devices reached)';

export const DEVICE_LIMIT_REACHED_ERROR_EN =
  'This Pro Pass is already active on the maximum of 2 devices. For security, it cannot be used on a 3rd device. (Limit: 2 devices reached)';

export interface ProDevicesKvNamespace {
  get(key: string, type: 'json'): Promise<unknown>;
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
}

export interface ProDevicesRecord {
  devices: string[];
  expiresAt: number;
  updatedAt: number;
}

export type ProDeviceCheckResult =
  | {
      allowed: true;
      devicesUsed: number;
      maxDevices: number;
      isNewDevice: boolean;
    }
  | {
      allowed: false;
      code: 'DEVICE_LIMIT_REACHED';
      devicesUsed: number;
      maxDevices: number;
      error: string;
      errorKn: string;
      errorEn: string;
    };

export function normalizeDeviceId(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (trimmed.length < MIN_DEVICE_ID_LENGTH || trimmed.length > MAX_DEVICE_ID_LENGTH) {
    return null;
  }
  return trimmed;
}

export function buildProDevicesKey(paymentId: string): string {
  return `${PRO_DEVICES_KEY_PREFIX}${paymentId.trim()}`;
}

export function computeKvExpirationTtl(expiresAtMs: number, nowMs: number = Date.now()): number {
  const remainingSec = Math.ceil((expiresAtMs - nowMs) / 1000);
  if (!Number.isFinite(remainingSec) || remainingSec <= MIN_KV_TTL_SECONDS) {
    return MIN_KV_TTL_SECONDS;
  }
  return Math.min(MAX_KV_TTL_SECONDS, remainingSec);
}

function extractStoredDevices(rawRecord: unknown): string[] {
  if (!rawRecord || typeof rawRecord !== 'object') return [];
  const rawDevices = (rawRecord as Partial<ProDevicesRecord>).devices;
  if (!Array.isArray(rawDevices)) return [];
  const seen = new Set<string>();
  const devices: string[] = [];
  for (const item of rawDevices) {
    const clean = normalizeDeviceId(item);
    if (clean && !seen.has(clean)) {
      seen.add(clean);
      devices.push(clean);
    }
  }
  return devices;
}

export async function registerOrVerifyProDevice(params: {
  kv: ProDevicesKvNamespace;
  paymentId: string;
  deviceId: string;
  expiresAt: number;
  nowMs?: number;
}): Promise<ProDeviceCheckResult> {
  const nowMs = params.nowMs ?? Date.now();
  const key = buildProDevicesKey(params.paymentId);
  const existingRecord = await params.kv.get(key, 'json');
  const existingDevices = extractStoredDevices(existingRecord);

  // Rule 3: Existing device is always allowed without consuming an extra slot
  if (existingDevices.includes(params.deviceId)) {
    return {
      allowed: true,
      devicesUsed: existingDevices.length,
      maxDevices: MAX_PRO_DEVICES,
      isNewDevice: false
    };
  }

  // Rule 5: Already at or above MAX_PRO_DEVICES -> reject new device
  if (existingDevices.length >= MAX_PRO_DEVICES) {
    return {
      allowed: false,
      code: 'DEVICE_LIMIT_REACHED',
      devicesUsed: existingDevices.length,
      maxDevices: MAX_PRO_DEVICES,
      error: DEVICE_LIMIT_REACHED_ERROR,
      errorKn: DEVICE_LIMIT_REACHED_ERROR,
      errorEn: DEVICE_LIMIT_REACHED_ERROR_EN
    };
  }

  // Rule 4: Slot available -> register device and persist with auto-expiry TTL
  const nextDevices = [...existingDevices, params.deviceId];
  const record: ProDevicesRecord = {
    devices: nextDevices,
    expiresAt: params.expiresAt,
    updatedAt: nowMs
  };
  const expirationTtl = computeKvExpirationTtl(params.expiresAt, nowMs);
  await params.kv.put(key, JSON.stringify(record), { expirationTtl });

  return {
    allowed: true,
    devicesUsed: nextDevices.length,
    maxDevices: MAX_PRO_DEVICES,
    isNewDevice: true
  };
}
