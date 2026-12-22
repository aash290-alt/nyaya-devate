/**
 * Run ONCE before January live deployment:
 *   node docs/billing/generate-entitlement-keys.mjs
 *
 * 1) Copy VITE_ENTITLEMENT_PUBLIC_JWK into Cloudflare Pages Environment Variables.
 * 2) Upload ENTITLEMENT_PRIVATE_JWK via: wrangler secret put ENTITLEMENT_PRIVATE_JWK
 * NEVER commit the private JWK to Git.
 */
const kp = await crypto.subtle.generateKey(
  { name: 'ECDSA', namedCurve: 'P-256' },
  true,
  ['sign', 'verify']
);

const publicJwk = await crypto.subtle.exportKey('jwk', kp.publicKey);
const privateJwk = await crypto.subtle.exportKey('jwk', kp.privateKey);

console.log('=== 1. CLOUDFLARE PAGES PUBLIC ENV (SAFE FOR FRONTEND) ===');
console.log(`VITE_ENTITLEMENT_PUBLIC_JWK=${JSON.stringify(publicJwk)}`);
console.log('\n=== 2. CLOUDFLARE WORKER SECRET (KEEP STRICTLY PRIVATE!) ===');
console.log(`ENTITLEMENT_PRIVATE_JWK=${JSON.stringify(privateJwk)}`);