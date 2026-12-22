-- NYAYA DEVATE (ನ್ಯಾಯ ದೇವತೆ) — Zero-Cost Cloudflare D1 Billing, Entitlement & Audit Schema
-- Only minimal payment/entitlement metadata is stored; user legal files NEVER leave browser .nyayavault.

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  display_name TEXT,
  auth_provider TEXT NOT NULL DEFAULT 'magic_link', -- 'google' | 'magic_link'
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS subscriptions (
  receipt_no TEXT PRIMARY KEY,
  user_email TEXT NOT NULL,
  provider TEXT NOT NULL,            -- 'razorpay' | 'cashfree'
  payment_id TEXT NOT NULL UNIQUE,
  order_id TEXT,
  amount_inr INTEGER NOT NULL DEFAULT 99,
  status TEXT NOT NULL DEFAULT 'ACTIVE', -- 'ACTIVE' | 'REFUNDED' | 'EXPIRED'
  issued_at TEXT NOT NULL,
  valid_until TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS payment_events (
  event_id TEXT PRIMARY KEY,
  provider TEXT NOT NULL,
  event_type TEXT NOT NULL,
  payment_id TEXT,
  signature_valid INTEGER NOT NULL DEFAULT 0,
  received_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS entitlement_tokens (
  token_jti TEXT PRIMARY KEY,
  receipt_no TEXT NOT NULL,
  payment_id TEXT NOT NULL UNIQUE,
  user_email TEXT NOT NULL,
  plan_code TEXT NOT NULL DEFAULT 'ANNUAL_99',
  signed_token TEXT NOT NULL,
  issued_at TEXT NOT NULL,
  valid_until TEXT NOT NULL,
  revoked INTEGER NOT NULL DEFAULT 0,
  revoked_reason TEXT
);

CREATE INDEX IF NOT EXISTS idx_subs_email ON subscriptions(user_email);
CREATE INDEX IF NOT EXISTS idx_subs_payment ON subscriptions(payment_id);
CREATE INDEX IF NOT EXISTS idx_tokens_email ON entitlement_tokens(user_email);
CREATE INDEX IF NOT EXISTS idx_tokens_payment ON entitlement_tokens(payment_id);