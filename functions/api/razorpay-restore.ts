import {
  PRO_PASS_MIN_PAISE,
  PRO_PASS_VALIDITY_MS,
  doesContactMatchPayment,
  signProPassToken
} from '../../src/utils/proPassToken';
import {
  normalizeDeviceId,
  registerOrVerifyProDevice,
  type ProDevicesKvNamespace
} from '../../src/utils/proDevicesKv';

interface Env {
  RAZORPAY_KEY_ID?: string;
  RAZORPAY_KEY_SECRET?: string;
  PASS_SIGNING_SECRET?: string;
  PRO_DEVICES_KV?: ProDevicesKvNamespace;
}

interface PagesContext {
  request: Request;
  env: Env;
}

interface RazorpayPaymentResponse {
  id?: string;
  amount?: number;
  currency?: string;
  status?: string;
  created_at?: number;
  email?: string | null;
  contact?: string | null;
}

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    }
  });
}

export async function onRequestOptions(): Promise<Response> {
  return new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  const keyId = context.env.RAZORPAY_KEY_ID?.trim();
  const keySecret = context.env.RAZORPAY_KEY_SECRET?.trim();
  const signingSecret = context.env.PASS_SIGNING_SECRET?.trim() || keySecret;

  let body: {
    passToken?: unknown;
    paymentId?: unknown;
    contact?: unknown;
    email?: unknown;
    deviceId?: unknown;
  };
  try {
    body = (await context.request.json()) as typeof body;
  } catch {
    return json(
      {
        ok: false,
        valid: false,
        code: 'INVALID_BODY',
        error: 'Invalid request body.',
        errorKn: 'ತಪ್ಪಾದ ವಿನಂತಿ ವಿವರ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
        errorEn: 'Invalid request body. Please try again.'
      },
      400
    );
  }

  const rawPassToken = typeof body.passToken === 'string' ? body.passToken.trim() : '';
  const paymentId = typeof body.paymentId === 'string' ? body.paymentId.trim() : '';
  const contactInput =
    (typeof body.contact === 'string' ? body.contact.trim() : '') ||
    (typeof body.email === 'string' ? body.email.trim() : '');

  // Shareable Magic Link / passToken-only restore is strictly disabled for anti-sharing security
  if (rawPassToken && (!paymentId || !contactInput)) {
    return json(
      {
        ok: false,
        valid: false,
        code: 'MAGIC_LINK_DISABLED',
        error:
          'Shareable pass link restore is disabled. Please unlock using your Payment ID and the mobile number or email used during payment (max 2 devices).',
        errorKn:
          'ಶೇರ್ ಮಾಡಬಹುದಾದ ಪಾಸ್ ಲಿಂಕ್ ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು Payment ID ಮತ್ತು ಪಾವತಿಸಿದ ಮೊಬೈಲ್ ನಂಬರ್ / ಇಮೇಲ್ ಬಳಸಿ ಅನ್‌ಲಾಕ್ ಮಾಡಿ (ಗರಿಷ್ಠ 2 ಡಿವೈಸ್).',
        errorEn:
          'Shareable pass link restore is disabled. Please unlock using your Payment ID and the mobile number or email used during payment (max 2 devices).'
      },
      403
    );
  }

  if (!paymentId || !contactInput) {
    return json(
      {
        ok: false,
        valid: false,
        code: 'MISSING_FIELDS',
        error:
          'Please enter both your Payment ID (pay_...) and the mobile number or email used during payment.',
        errorKn:
          'ದಯವಿಟ್ಟು Payment ID (pay_...) ಮತ್ತು ಪಾವತಿಸಿದ ಮೊಬೈಲ್ ನಂಬರ್ ಅಥವಾ ಇಮೇಲ್ ಎರಡನ್ನೂ ನಮೂದಿಸಿ.',
        errorEn:
          'Please enter both your Payment ID (pay_...) and the mobile number or email used during payment.'
      },
      400
    );
  }

  if (!/^pay_[A-Za-z0-9]{6,32}$/.test(paymentId)) {
    return json(
      {
        ok: false,
        valid: false,
        code: 'INVALID_PAYMENT_ID',
        error: 'Please enter a valid Razorpay Payment ID starting with pay_.',
        errorKn: 'ಮಾನ್ಯ Razorpay Payment ID ನಮೂದಿಸಿ (ಉದಾ: pay_P1234567890).',
        errorEn: 'Please enter a valid Razorpay Payment ID starting with pay_.'
      },
      400
    );
  }

  const deviceId = normalizeDeviceId(body.deviceId);
  if (!deviceId) {
    return json(
      {
        ok: false,
        valid: false,
        code: 'INVALID_DEVICE_ID',
        error: 'A valid deviceId (minimum 8 characters) is required.',
        errorKn: 'ಮಾನ್ಯ ಡಿವೈಸ್ ಗುರುತು (deviceId) ಲಭ್ಯವಾಗಿಲ್ಲ. ಪುಟವನ್ನು ರಿಫ್ರೆಶ್ ಮಾಡಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
        errorEn: 'A valid deviceId (minimum 8 characters) is required. Please refresh and try again.'
      },
      400
    );
  }

  if (!keyId || !keySecret || !signingSecret) {
    return json(
      {
        ok: false,
        valid: false,
        code: 'SERVER_CONFIG',
        error: 'Razorpay server keys are not configured.',
        errorKn: 'ಪಾವತಿ ಪರಿಶೀಲನೆ ಸರ್ವರ್ ಇನ್ನೂ ಕಾನ್ಫಿಗರ್ ಆಗಿಲ್ಲ.',
        errorEn: 'Razorpay server keys are not configured.'
      },
      500
    );
  }

  if (!context.env.PRO_DEVICES_KV) {
    return json(
      {
        ok: false,
        valid: false,
        code: 'KV_NOT_CONFIGURED',
        error: 'Device limit storage (PRO_DEVICES_KV) is not configured on the server.',
        errorKn: 'ಡಿವೈಸ್ ಸುರಕ್ಷತಾ ಸ್ಟೋರೇಜ್ ಸರ್ವರ್‌ನಲ್ಲಿ ಕಾನ್ಫಿಗರ್ ಆಗಿಲ್ಲ. ದಯವಿಟ್ಟು ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಪ್ರಯತ್ನಿಸಿ.',
        errorEn: 'Device limit storage (PRO_DEVICES_KV) is not configured on the server.'
      },
      503
    );
  }

  const auth = btoa(`${keyId}:${keySecret}`);
  let payRes: Response;
  try {
    payRes = await fetch(`https://api.razorpay.com/v1/payments/${encodeURIComponent(paymentId)}`, {
      headers: { Authorization: `Basic ${auth}` }
    });
  } catch {
    return json(
      {
        ok: false,
        valid: false,
        code: 'RAZORPAY_UNREACHABLE',
        error: 'Unable to reach Razorpay to verify this payment. Please try again.',
        errorKn: 'Razorpay ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
        errorEn: 'Unable to reach Razorpay to verify this payment. Please try again.'
      },
      502
    );
  }

  if (payRes.status === 400 || payRes.status === 404) {
    return json(
      {
        ok: false,
        valid: false,
        code: 'PAYMENT_NOT_FOUND',
        error: 'Payment ID not found. Please check the pay_... ID from your Razorpay SMS/email receipt.',
        errorKn: 'ಈ Payment ID ಕಂಡುಬಂದಿಲ್ಲ — ನಿಮ್ಮ Razorpay SMS/ಇಮೇಲ್ ರಸೀದಿಯಲ್ಲಿರುವ pay_... ಸಂಖ್ಯೆಯನ್ನು ಪರಿಶೀಲಿಸಿ.',
        errorEn: 'Payment ID not found. Please check the pay_... ID from your Razorpay SMS/email receipt.'
      },
      404
    );
  }

  if (!payRes.ok) {
    return json(
      {
        ok: false,
        valid: false,
        code: 'RAZORPAY_ERROR',
        error: 'Could not verify payment with Razorpay right now. Please try again.',
        errorKn: 'ಈಗ Razorpay ಪಾವತಿ ಪರಿಶೀಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
        errorEn: 'Could not verify payment with Razorpay right now. Please try again.'
      },
      502
    );
  }

  const payment = (await payRes.json()) as RazorpayPaymentResponse;

  // 1. Verify payment.status === 'captured'
  if (payment.status !== 'captured') {
    return json(
      {
        ok: false,
        valid: false,
        code: 'PAYMENT_NOT_CAPTURED',
        error: `This payment is not captured (status: ${payment.status ?? 'unknown'}).`,
        errorKn: 'ಈ ಪಾವತಿ ಇನ್ನೂ ಪೂರ್ಣಗೊಂಡಿಲ್ಲ (captured ಆಗಿಲ್ಲ) ಅಥವಾ ಮರುಪಾವತಿಯಾಗಿದೆ.',
        errorEn: `This payment is not captured (status: ${payment.status ?? 'unknown'}).`
      },
      400
    );
  }

  // 2. Verify payment.amount >= 9900 (₹99 in paise)
  const amountPaise = typeof payment.amount === 'number' ? payment.amount : 0;
  if (amountPaise < PRO_PASS_MIN_PAISE || (payment.currency && payment.currency !== 'INR')) {
    return json(
      {
        ok: false,
        valid: false,
        code: 'INSUFFICIENT_AMOUNT',
        error: 'This payment does not qualify for the ₹99 1-Year Pro Pass.',
        errorKn: 'ಈ ಪಾವತಿ ಮೊತ್ತ ₹99 1-ವರ್ಷದ Pro ಪಾಸ್‌ಗೆ ಹೊಂದಿಕೆಯಾಗುವುದಿಲ್ಲ.',
        errorEn: 'This payment does not qualify for the ₹99 1-Year Pro Pass.'
      },
      400
    );
  }

  // 3. Verify contact/email matches payer so strangers cannot guess Payment IDs
  if (!doesContactMatchPayment(contactInput, payment.contact, payment.email)) {
    return json(
      {
        ok: false,
        valid: false,
        code: 'CONTACT_MISMATCH',
        error: 'Mobile number or email did not match the payment record.',
        errorKn:
          'ಪಾವತಿಸಿದ ಮೊಬೈಲ್ ನಂಬರ್ ಅಥವಾ ಇಮೇಲ್ ಹೊಂದಿಕೆಯಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಪಾವತಿ ಸಮಯದಲ್ಲಿ ಬಳಸಿದ ನಂಬರ್/ಇಮೇಲ್ ನಮೂದಿಸಿ.',
        errorEn:
          'Mobile number or email did not match the payment record. Please enter the phone or email used during checkout.'
      },
      403
    );
  }

  // 4. Compute exact remaining validity from original payment date (never resets to fresh year)
  if (typeof payment.created_at !== 'number' || payment.created_at <= 0) {
    return json(
      {
        ok: false,
        valid: false,
        code: 'INVALID_PAYMENT_DATE',
        error: 'Payment timestamp is missing.',
        errorKn: 'ಪಾವತಿ ದಿನಾಂಕ ಲಭ್ಯವಿಲ್ಲ.',
        errorEn: 'Payment timestamp is missing.'
      },
      502
    );
  }

  const paidAt = payment.created_at * 1000;
  const expiresAt = paidAt + PRO_PASS_VALIDITY_MS;

  if (expiresAt <= Date.now()) {
    return json(
      {
        ok: false,
        valid: false,
        code: 'EXPIRED',
        error: 'This 1-year Pro Pass has expired. Please renew for ₹99.',
        errorKn: 'ಈ ಪಾವತಿಯ 1 ವರ್ಷದ ಅವಧಿ ಮುಗಿದಿದೆ. ಮುಂದುವರಿಸಲು ಹೊಸ ₹99 ಪಾಸ್ ಪಡೆಯಿರಿ.',
        errorEn: 'This 1-year Pro Pass has expired. Please renew for ₹99.'
      },
      403
    );
  }

  const resolvedPaymentId = payment.id || paymentId;

  // 5. Enforce strict Maximum 2-Device Limit in Cloudflare KV
  let deviceCheck;
  try {
    deviceCheck = await registerOrVerifyProDevice({
      kv: context.env.PRO_DEVICES_KV,
      paymentId: resolvedPaymentId,
      deviceId,
      expiresAt
    });
  } catch {
    return json(
      {
        ok: false,
        valid: false,
        code: 'KV_ERROR',
        error: 'Could not verify device limit right now. Please try again.',
        errorKn: 'ಡಿವೈಸ್ ಮಿತಿ ಪರಿಶೀಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
        errorEn: 'Could not verify device limit right now. Please try again.'
      },
      503
    );
  }

  if (!deviceCheck.allowed) {
    return json(
      {
        ok: false,
        valid: false,
        code: deviceCheck.code,
        error: deviceCheck.error,
        errorKn: deviceCheck.errorKn,
        errorEn: deviceCheck.errorEn,
        devicesUsed: deviceCheck.devicesUsed,
        maxDevices: deviceCheck.maxDevices
      },
      403
    );
  }

  const passToken = await signProPassToken(
    { paymentId: resolvedPaymentId, issuedAt: paidAt, expiresAt },
    signingSecret
  );

  return json({
    ok: true,
    valid: true,
    paymentId: resolvedPaymentId,
    issuedAt: paidAt,
    expiresAt,
    passToken,
    devicesUsed: deviceCheck.devicesUsed,
    maxDevices: deviceCheck.maxDevices,
    email: payment.email ?? undefined,
    contact: payment.contact ?? undefined
  });
}
