import { describe, expect, it } from 'vitest';
import { isPlatformAuthenticatorAvailable } from '../src/vault/biometric';

describe('Vault platform authenticator support detection', () => {
  it('safely reports unavailable outside a secure browser context', async () => {
    await expect(isPlatformAuthenticatorAvailable()).resolves.toBe(false);
  });
});
