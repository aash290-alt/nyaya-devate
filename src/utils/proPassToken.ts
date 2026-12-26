export const PRO_PASS_TOKEN_PREFIX = 'ND1';
export const PRO_PASS_MIN_PAISE = 9900;
export const PRO_PASS_VALIDITY_DAYS = 365;
export const PRO_PASS_VALIDITY_MS = PRO_PASS_VALIDITY_DAYS * 24 * 60 * 60 * 1000;

export interface ProPassTokenPayload {
  paymentId: string;
  issuedAt: number; // Unix ms
  expiresAt: number; // Unix ms
}

export interface ProPassVerifyResult {
  valid: boolean;
  code?: 'EMPTY' | 'MALFORMED' | 'INVALID_PAYLOAD' | 'INVALID_SIGNATURE' | 'EXPIRED';
  payload?: ProPassTokenPayload;
  token?: string;
  errorKn?: string;
  errorEn?: string;
}

function toArrayBuffer(bytes: Uint8Array): ArrayBuffer {
  const buf = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(buf).set(bytes);
  return buf;
}

export function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

export function base64UrlToBytes(b64url: string): Uint8Array {
  const clean = b64url.replace(/-/g, '+').replace(/_/g, '/');
  const pad = clean.length % 4 === 0 ? '' : '='.repeat(4 - (clean.length % 4));
  const binary = atob(clean + pad);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}

export function bytesToHex(bytes: Uint8Array): string {
  let out = '';
  for (let i = 0; i < bytes.length; i++) {
    out += bytes[i].toString(16).padStart(2, '0');
  }
  return out;
}

export function timingSafeEqualStr(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

export function extractPassTokenFromInput(rawInput: string): string {
  const trimmed = rawInput.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith(`${PRO_PASS_TOKEN_PREFIX}.`) || trimmed.startsWith('NDT1.')) {
    return trimmed.split(/\s+/)[0] ?? trimmed;
  }
  const urlMatch = trimmed.match(/[?&]pro_pass=([^&#\s]+)/i);
  if (urlMatch?.[1]) {
    try {
      return decodeURIComponent(urlMatch[1]).trim();
    } catch {
      return urlMatch[1].trim();
    }
  }
  const inlineTokenMatch = trimmed.match(/\b(ND1\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+)\b/);
  if (inlineTokenMatch?.[1]) {
    return inlineTokenMatch[1];
  }
  return trimmed;
}

async function computeHmacSha256(message: string, secret: string): Promise<Uint8Array> {
  const key = await globalThis.crypto.subtle.importKey(
    'raw',
    toArrayBuffer(new TextEncoder().encode(secret)),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sigBuf = await globalThis.crypto.subtle.sign(
    'HMAC',
    key,
    toArrayBuffer(new TextEncoder().encode(message))
  );
  return new Uint8Array(sigBuf);
}

export async function signProPassToken(
  payload: ProPassTokenPayload,
  secret: string
): Promise<string> {
  const compactPayload: ProPassTokenPayload = {
    paymentId: payload.paymentId.trim(),
    issuedAt: Math.floor(payload.issuedAt),
    expiresAt: Math.floor(payload.expiresAt)
  };
  const payloadB64 = bytesToBase64Url(new TextEncoder().encode(JSON.stringify(compactPayload)));
  const signingInput = `${PRO_PASS_TOKEN_PREFIX}.${payloadB64}`;
  const sigBytes = await computeHmacSha256(signingInput, secret);
  return `${signingInput}.${bytesToBase64Url(sigBytes)}`;
}

function isValidProPassPayload(obj: unknown): obj is ProPassTokenPayload {
  if (!obj || typeof obj !== 'object') return false;
  const p = obj as Partial<ProPassTokenPayload>;
  return (
    typeof p.paymentId === 'string' &&
    p.paymentId.trim().length >= 6 &&
    typeof p.issuedAt === 'number' &&
    Number.isFinite(p.issuedAt) &&
    p.issuedAt > 0 &&
    typeof p.expiresAt === 'number' &&
    Number.isFinite(p.expiresAt) &&
    p.expiresAt > p.issuedAt
  );
}

export async function verifyProPassToken(
  rawInput: string,
  secret: string,
  nowMs: number = Date.now()
): Promise<ProPassVerifyResult> {
  const token = extractPassTokenFromInput(rawInput);
  if (!token) {
    return {
      valid: false,
      code: 'EMPTY',
      errorKn: 'ದಯವಿಟ್ಟು ಮಾನ್ಯ Pro ಪಾಸ್ ಲಿಂಕ್ ಅಥವಾ ಕೋಡ್ ನಮೂದಿಸಿ.',
      errorEn: 'Please provide a valid Pro Pass link or token.'
    };
  }

  const parts = token.split('.');
  if (parts.length !== 3 || parts[0] !== PRO_PASS_TOKEN_PREFIX || !parts[1] || !parts[2]) {
    return {
      valid: false,
      code: 'MALFORMED',
      errorKn: 'ತಪ್ಪಾದ ಪಾಸ್ ಕೋಡ್ ವಿನ್ಯಾಸ — ಅಧಿಕೃತ ಪಾಸ್ ಕೋಡ್ "ND1." ನಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ.',
      errorEn: 'Malformed pass token — an official Pro Pass starts with "ND1.".'
    };
  }

  const signingInput = `${parts[0]}.${parts[1]}`;
  const expectedSigBytes = await computeHmacSha256(signingInput, secret);
  const expectedSigB64 = bytesToBase64Url(expectedSigBytes);

  if (!timingSafeEqualStr(expectedSigB64, parts[2])) {
    return {
      valid: false,
      code: 'INVALID_SIGNATURE',
      errorKn: 'ಈ ಪಾಸ್ ಲಿಂಕ್ / ಕೋಡ್ ಅಮಾನ್ಯವಾಗಿದೆ. ದಯವಿಟ್ಟು ಪೂರ್ಣ ಲಿಂಕ್ ಅಥವಾ Payment ID ಬಳಸಿ.',
      errorEn: 'Invalid or tampered Pro Pass token. Please use the full link or your Payment ID.'
    };
  }

  let parsed: unknown;
  try {
    const jsonText = new TextDecoder().decode(base64UrlToBytes(parts[1]));
    parsed = JSON.parse(jsonText);
  } catch {
    return {
      valid: false,
      code: 'MALFORMED',
      errorKn: 'ಪಾಸ್ ಕೋಡ್ ಓದಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ — ಪೂರ್ಣ ಲಿಂಕ್ ಅನ್ನು ಮತ್ತೆ ಕಾಪಿ ಮಾಡಿ.',
      errorEn: 'Could not decode pass token — please copy the complete link again.'
    };
  }

  if (!isValidProPassPayload(parsed)) {
    return {
      valid: false,
      code: 'INVALID_PAYLOAD',
      errorKn: 'ಪಾಸ್ ಕೋಡ್ ಒಳಗಿನ ವಿವರ ಅಪೂರ್ಣವಾಗಿದೆ.',
      errorEn: 'Pass token payload is incomplete or invalid.'
    };
  }

  if (parsed.expiresAt <= nowMs) {
    return {
      valid: false,
      code: 'EXPIRED',
      payload: parsed,
      token,
      errorKn: 'ಈ Pro ಪಾಸ್‌ನ 1 ವರ್ಷದ ಅವಧಿ ಮುಗಿದಿದೆ. ಮುಂದುವರಿಸಲು ಹೊಸ ₹99 ಪಾಸ್ ಪಡೆಯಿರಿ.',
      errorEn: 'This 1-year Pro Pass has expired. Please renew for ₹99 to continue.'
    };
  }

  return {
    valid: true,
    payload: parsed,
    token
  };
}

export async function verifyRazorpayCheckoutSignature(
  orderId: string,
  paymentId: string,
  signature: string,
  secret: string
): Promise<boolean> {
  if (!orderId || !paymentId || !signature || !secret) return false;
  const sigBytes = await computeHmacSha256(`${orderId}|${paymentId}`, secret);
  const expectedHex = bytesToHex(sigBytes);
  return timingSafeEqualStr(expectedHex, signature.trim().toLowerCase());
}

export function normalizeIndianPhoneLast10(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length < 10) return '';
  return digits.slice(-10);
}

export function doesContactMatchPayment(
  inputContact: string,
  paymentContact?: string | null,
  paymentEmail?: string | null
): boolean {
  const clean = inputContact.trim();
  if (!clean) return false;

  if (clean.includes('@')) {
    const expectedEmail = (paymentEmail ?? '').trim().toLowerCase();
    return Boolean(expectedEmail) && clean.toLowerCase() === expectedEmail;
  }

  const inputPhone = normalizeIndianPhoneLast10(clean);
  const expectedPhone = normalizeIndianPhoneLast10(paymentContact ?? '');
  return Boolean(inputPhone) && Boolean(expectedPhone) && inputPhone === expectedPhone;
}
