import type { PaymentProvider } from './subscriptionManager';

export const ENTITLEMENT_TOKEN_PREFIX = 'NDT1';

export interface EntitlementPayload {
  v: 1;
  jti: string;
  rcpt: string;
  email: string;
  name: string;
  plan: 'ANNUAL_99';
  prov: PaymentProvider;
  pref: string;
  amt: number;
  iat: number; // Unix seconds
  exp: number; // Unix seconds
}

export interface TokenVerificationResult {
  valid: boolean;
  reason?:
    | 'EMPTY'
    | 'MALFORMED'
    | 'NO_PUBLIC_KEY'
    | 'INVALID_SIGNATURE'
    | 'EXPIRED'
    | 'INVALID_PAYLOAD';
  payload?: EntitlementPayload;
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

export function getConfiguredPublicJwk(): JsonWebKey | null {
  try {
    const raw = (import.meta as unknown as { env?: Record<string, string | undefined> }).env
      ?.VITE_ENTITLEMENT_PUBLIC_JWK;
    if (!raw || !raw.trim()) return null;
    const parsed = JSON.parse(raw) as JsonWebKey;
    if (parsed && parsed.kty === 'EC' && parsed.crv === 'P-256' && parsed.x && parsed.y) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export async function generateEntitlementKeyPair(): Promise<{
  publicJwk: JsonWebKey;
  privateJwk: JsonWebKey;
}> {
  const kp = await globalThis.crypto.subtle.generateKey(
    { name: 'ECDSA', namedCurve: 'P-256' },
    true,
    ['sign', 'verify']
  );
  const publicJwk = await globalThis.crypto.subtle.exportKey('jwk', kp.publicKey);
  const privateJwk = await globalThis.crypto.subtle.exportKey('jwk', kp.privateKey);
  return { publicJwk, privateJwk };
}

export async function signEntitlementToken(
  payload: EntitlementPayload,
  privateJwk: JsonWebKey
): Promise<string> {
  const payloadBytes = new TextEncoder().encode(JSON.stringify(payload));
  const payloadB64 = bytesToBase64Url(payloadBytes);
  const signingInput = `${ENTITLEMENT_TOKEN_PREFIX}.${payloadB64}`;

  const key = await globalThis.crypto.subtle.importKey(
    'jwk',
    privateJwk,
    { name: 'ECDSA', namedCurve: 'P-256' },
    false,
    ['sign']
  );

  const sigBuf = await globalThis.crypto.subtle.sign(
    { name: 'ECDSA', hash: 'SHA-256' },
    key,
    toArrayBuffer(new TextEncoder().encode(signingInput))
  );

  return `${signingInput}.${bytesToBase64Url(new Uint8Array(sigBuf))}`;
}

function isValidPayloadShape(obj: unknown): obj is EntitlementPayload {
  if (!obj || typeof obj !== 'object') return false;
  const p = obj as Partial<EntitlementPayload>;
  return (
    p.v === 1 &&
    typeof p.jti === 'string' &&
    p.jti.length >= 6 &&
    typeof p.rcpt === 'string' &&
    p.rcpt.startsWith('ND-') &&
    typeof p.email === 'string' &&
    p.email.includes('@') &&
    typeof p.name === 'string' &&
    p.plan === 'ANNUAL_99' &&
    (p.prov === 'razorpay' || p.prov === 'cashfree' || p.prov === 'upi_utr') &&
    typeof p.pref === 'string' &&
    p.pref.length >= 6 &&
    typeof p.amt === 'number' &&
    p.amt >= 99 &&
    typeof p.iat === 'number' &&
    typeof p.exp === 'number' &&
    p.exp > p.iat
  );
}

export async function verifySignedEntitlementToken(
  rawToken: string,
  publicJwkOverride?: JsonWebKey | null,
  nowMs: number = Date.now()
): Promise<TokenVerificationResult> {
  const token = rawToken.trim();
  if (!token) {
    return {
      valid: false,
      reason: 'EMPTY',
      errorKn: 'ದಯವಿಟ್ಟು ಸರ್ವರ್ ಸಹಿ ಇರುವ Pass Key (NDT1....) ನಮೂದಿಸಿ.',
      errorEn: 'Please paste your signed Pass Key (NDT1....).'
    };
  }

  const parts = token.split('.');
  if (parts.length !== 3 || parts[0] !== ENTITLEMENT_TOKEN_PREFIX || !parts[1] || !parts[2]) {
    return {
      valid: false,
      reason: 'MALFORMED',
      errorKn: 'ತಪ್ಪಾದ Pass Key ವಿನ್ಯಾಸ — ಅಧಿಕೃತ ಪಾಸ್ ಕೀ "NDT1." ನಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ.',
      errorEn: 'Malformed Pass Key — an official signed pass starts with "NDT1.".'
    };
  }

  let parsedPayload: unknown;
  let sigBytes: Uint8Array;
  try {
    const payloadJson = new TextDecoder().decode(base64UrlToBytes(parts[1]));
    parsedPayload = JSON.parse(payloadJson);
    sigBytes = base64UrlToBytes(parts[2]);
  } catch {
    return {
      valid: false,
      reason: 'MALFORMED',
      errorKn: 'Pass Key ಡಿಕೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ — ಪೂರ್ಣ ಕೀ ಅನ್ನು ಕಾಪಿ ಮಾಡಿ.',
      errorEn: 'Could not decode Pass Key — ensure the complete key was pasted.'
    };
  }

  if (!isValidPayloadShape(parsedPayload)) {
    return {
      valid: false,
      reason: 'INVALID_PAYLOAD',
      errorKn: 'Pass Key ಒಳಗಿನ ಪಾವತಿ ವಿವರ ಅಪೂರ್ಣವಾಗಿದೆ.',
      errorEn: 'Signed Pass Key payload is incomplete or invalid.'
    };
  }

  const publicJwk = publicJwkOverride ?? getConfiguredPublicJwk();
  if (!publicJwk) {
    return {
      valid: false,
      reason: 'NO_PUBLIC_KEY',
      errorKn:
        'ಸರ್ವರ್ ಸಾರ್ವಜನಿಕ ಕೀ (VITE_ENTITLEMENT_PUBLIC_JWK) ಇನ್ನೂ ಪ್ರೊಡಕ್ಷನ್‌ನಲ್ಲಿ ಕಾನ್ಫಿಗರ್ ಆಗಿಲ್ಲ — ಜನವರಿ ಲೈವ್ ಲಾಂಚ್ ನಂತರ ಸಕ್ರಿಯವಾಗುತ್ತದೆ.',
      errorEn:
        'Production verification public key (VITE_ENTITLEMENT_PUBLIC_JWK) is not configured yet — activates on January live deployment.'
    };
  }

  try {
    const key = await globalThis.crypto.subtle.importKey(
      'jwk',
      publicJwk,
      { name: 'ECDSA', namedCurve: 'P-256' },
      false,
      ['verify']
    );

    const signingInputBytes = new TextEncoder().encode(`${parts[0]}.${parts[1]}`);
    const sigOk = await globalThis.crypto.subtle.verify(
      { name: 'ECDSA', hash: 'SHA-256' },
      key,
      toArrayBuffer(sigBytes),
      toArrayBuffer(signingInputBytes)
    );

    if (!sigOk) {
      return {
        valid: false,
        reason: 'INVALID_SIGNATURE',
        errorKn: 'ಎಚ್ಚರಿಕೆ: ಕ್ರಿಪ್ಟೋಗ್ರಾಫಿಕ್ ಸಹಿ ತಪ್ಪಾಗಿದೆ! ಈ Pass Key ನಕಲಿ ಅಥವಾ ಮಾರ್ಪಡಿಸಲ್ಪಟ್ಟಿದೆ.',
        errorEn: 'WARNING: Cryptographic signature verification failed! This Pass Key is invalid or tampered.'
      };
    }
  } catch {
    return {
      valid: false,
      reason: 'INVALID_SIGNATURE',
      errorKn: 'ಸಹಿ ಪರಿಶೀಲನೆ ವಿಫಲವಾಗಿದೆ — ಮಾನ್ಯ Pass Key ಬಳಸಿ.',
      errorEn: 'Signature verification failed — please use an official Pass Key.'
    };
  }

  if (parsedPayload.exp * 1000 <= nowMs) {
    return {
      valid: false,
      reason: 'EXPIRED',
      payload: parsedPayload,
      errorKn: 'ಈ ವಾರ್ಷಿಕ ಪಾಸ್‌ನ 365-ದಿನಗಳ ಮಾನ್ಯತೆ ಅವಧಿ ಮುಗಿದಿದೆ.',
      errorEn: 'This 365-day annual pass has expired.'
    };
  }

  return {
    valid: true,
    payload: parsedPayload
  };
}