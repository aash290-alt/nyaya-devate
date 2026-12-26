import type { StoredVaultBiometricRecord } from './db';

function toBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(value: string): Uint8Array<ArrayBuffer> {
  const base64 = value.replace(/-/g, '+').replace(/_/g, '/');
  const binary = atob(base64.padEnd(Math.ceil(base64.length / 4) * 4, '='));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

function randomBytes(length: number): Uint8Array<ArrayBuffer> {
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  return bytes;
}

function equalBytes(left: Uint8Array, right: Uint8Array): boolean {
  return left.length === right.length && left.every((byte, index) => byte === right[index]);
}

function toP1363Signature(signature: ArrayBuffer): Uint8Array<ArrayBuffer> {
  const der = new Uint8Array(signature);
  if (der.length === 64) return der;
  if (der[0] !== 0x30 || der[2] !== 0x02) {
    throw new Error('The biometric authenticator returned an invalid ECDSA signature.');
  }

  let offset = 3;
  const rLength = der[offset++];
  const r = der.subarray(offset, offset + rLength);
  offset += rLength;
  if (der[offset++] !== 0x02) {
    throw new Error('The biometric authenticator returned an invalid ECDSA signature.');
  }
  const sLength = der[offset++];
  const s = der.subarray(offset, offset + sLength);
  const raw = new Uint8Array(64);
  const rBytes = r[0] === 0 ? r.subarray(1) : r;
  const sBytes = s[0] === 0 ? s.subarray(1) : s;
  if (rBytes.length > 32 || sBytes.length > 32) {
    throw new Error('The biometric authenticator returned an invalid ECDSA signature.');
  }
  raw.set(rBytes, 32 - rBytes.length);
  raw.set(sBytes, 64 - sBytes.length);
  return raw;
}

export async function isPlatformAuthenticatorAvailable(): Promise<boolean> {
  if (typeof window === 'undefined' || !window.isSecureContext) return false;
  const credentialApi = window.PublicKeyCredential;
  if (
    !credentialApi ||
    typeof credentialApi.isUserVerifyingPlatformAuthenticatorAvailable !== 'function' ||
    !navigator.credentials
  ) {
    return false;
  }
  try {
    return await credentialApi.isUserVerifyingPlatformAuthenticatorAvailable();
  } catch {
    return false;
  }
}

export async function createBiometricUnlockRecord(
  mvk: string
): Promise<Omit<StoredVaultBiometricRecord, 'id'>> {
  if (!(await isPlatformAuthenticatorAvailable())) {
    throw new Error('A platform authenticator is unavailable.');
  }

  const credential = await navigator.credentials.create({
    publicKey: {
      challenge: randomBytes(32),
      rp: { name: 'Nyaya Devate' },
      user: {
        id: randomBytes(16),
        name: 'nyaya-devate-local-vault',
        displayName: 'Nyaya Devate local vault'
      },
      pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }],
      timeout: 60_000,
      authenticatorSelection: {
        authenticatorAttachment: 'platform',
        userVerification: 'required'
      },
      attestation: 'none'
    }
  });

  if (!(credential instanceof window.PublicKeyCredential)) {
    throw new Error('Platform authenticator registration was cancelled.');
  }
  if (!(credential.response instanceof AuthenticatorAttestationResponse)) {
    throw new Error('The platform authenticator returned an invalid registration response.');
  }
  const publicKey = credential.response.getPublicKey();
  const publicKeyAlgorithm = credential.response.getPublicKeyAlgorithm();
  if (!publicKey || (publicKeyAlgorithm !== -7 && publicKeyAlgorithm !== -257)) {
    throw new Error('The platform authenticator did not provide a supported verification key.');
  }

  const wrappingKey = await crypto.subtle.generateKey(
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
  const iv = randomBytes(12);
  const ciphertext = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    wrappingKey,
    new TextEncoder().encode(mvk)
  );

  return {
    credentialId: toBase64Url(new Uint8Array(credential.rawId)),
    credentialPublicKeyB64: toBase64Url(new Uint8Array(publicKey)),
    publicKeyAlgorithm,
    wrappingKey,
    ivB64: toBase64Url(iv),
    ciphertextB64: toBase64Url(new Uint8Array(ciphertext)),
    createdAt: new Date().toISOString()
  };
}

export async function unlockWithBiometricRecord(
  record: StoredVaultBiometricRecord
): Promise<string> {
  if (!(await isPlatformAuthenticatorAvailable())) {
    throw new Error('A platform authenticator is unavailable.');
  }

  const challenge = randomBytes(32);
  const credential = await navigator.credentials.get({
    publicKey: {
      challenge,
      allowCredentials: [
        { type: 'public-key', id: fromBase64Url(record.credentialId) }
      ],
      timeout: 60_000,
      userVerification: 'required'
    }
  });

  if (
    !(credential instanceof window.PublicKeyCredential) ||
    toBase64Url(new Uint8Array(credential.rawId)) !== record.credentialId ||
    !(credential.response instanceof AuthenticatorAssertionResponse)
  ) {
    throw new Error('Biometric verification did not complete.');
  }

  const assertion = credential.response;
  const clientData = JSON.parse(new TextDecoder().decode(assertion.clientDataJSON)) as {
    type?: unknown;
    challenge?: unknown;
    origin?: unknown;
    crossOrigin?: unknown;
  };
  const authenticatorData = new Uint8Array(assertion.authenticatorData);
  if (
    clientData.type !== 'webauthn.get' ||
    clientData.challenge !== toBase64Url(challenge) ||
    clientData.origin !== window.location.origin ||
    clientData.crossOrigin === true ||
    authenticatorData.length < 37 ||
    (authenticatorData[32] & 0x05) !== 0x05
  ) {
    throw new Error('Biometric verification did not confirm this device and user.');
  }

  const expectedRpIdHash = new Uint8Array(
    await crypto.subtle.digest('SHA-256', new TextEncoder().encode(window.location.hostname))
  );
  if (!equalBytes(authenticatorData.subarray(0, 32), expectedRpIdHash)) {
    throw new Error('Biometric verification was for a different relying party.');
  }

  const publicKeyAlgorithm =
    record.publicKeyAlgorithm === -7
      ? { name: 'ECDSA', namedCurve: 'P-256' }
      : { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' };
  const verificationKey = await crypto.subtle.importKey(
    'spki',
    fromBase64Url(record.credentialPublicKeyB64),
    publicKeyAlgorithm,
    false,
    ['verify']
  );
  const clientDataHash = new Uint8Array(
    await crypto.subtle.digest('SHA-256', assertion.clientDataJSON)
  );
  const signedData = new Uint8Array(authenticatorData.length + clientDataHash.length);
  signedData.set(authenticatorData);
  signedData.set(clientDataHash, authenticatorData.length);
  const verified = await crypto.subtle.verify(
    record.publicKeyAlgorithm === -7
      ? { name: 'ECDSA', hash: 'SHA-256' }
      : { name: 'RSASSA-PKCS1-v1_5' },
    verificationKey,
    record.publicKeyAlgorithm === -7
      ? toP1363Signature(assertion.signature)
      : assertion.signature,
    signedData
  );
  if (!verified) throw new Error('Biometric signature verification failed.');

  const plaintext = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: fromBase64Url(record.ivB64) },
    record.wrappingKey,
    fromBase64Url(record.ciphertextB64)
  );
  return new TextDecoder().decode(plaintext);
}
