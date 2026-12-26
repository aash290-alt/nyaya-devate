import {
  PRO_PASS_MIN_PAISE,
  PRO_PASS_VALIDITY_MS,
  signProPassToken,
  verifyRazorpayCheckoutSignature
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
  order_id?: string;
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

  if (!keyId || !keySecret || !signingSecret) {
    return json(
      {
        ok: false,
        valid: false,
        code: 'SERVER_CONFIG',
        error: 'Server payment or signing keys are not configured.',
        errorKn: 'ಪಾವತಿ ದೃಢೀಕರಣ ಸರ್ವರ್ ಸಿದ್ಧವಾಗಿಲ್ಲ. ದಯವಿಟ್ಟು ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಪ್ರಯತ್ನಿಸಿ.',
        errorEn: 'Server payment or signing keys are not configured.'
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

  let body: {
    razorpay_order_id?: unknown;
    razorpay_payment_id?: unknown;
    razorpay_signature?: unknown;
    deviceId?: unknown;
    name?: unknown;
    email?: unknown;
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
        errorKn: 'ತಪ್ಪಾದ ಪಾವತಿ ವಿವರ.',
        errorEn: 'Invalid request body.'
      },
      400
    );
  }

  const orderId = typeof body.razorpay_order_id === 'string' ? body.razorpay_order_id.trim() : '';
  const paymentId = typeof body.razorpay_payment_id === 'string' ? body.razorpay_payment_id.trim() : '';
  const signature = typeof body.razorpay_signature === 'string' ? body.razorpay_signature.trim() : '';
  const deviceId = normalizeDeviceId(body.deviceId);

  if (!orderId || !paymentId || !signature) {
    return json(
      {
        ok: false,
        valid: false,
        code: 'MISSING_FIELDS',
        error: 'Missing required payment verification details.',
        errorKn: 'ಪಾವತಿ ದೃಢೀಕರಣಕ್ಕೆ ಅಗತ್ಯ ವಿವರಗಳು ಅಪೂರ್ಣವಾಗಿವೆ.',
        errorEn: 'Missing required payment verification details.'
      },
      400
    );
  }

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

  const sigValid = await verifyRazorpayCheckoutSignature(orderId, paymentId, signature, keySecret);
  if (!sigValid) {
    return json(
      {
        ok: false,
        valid: false,
        code: 'INVALID_SIGNATURE',
        error: 'Payment signature verification failed.',
        errorKn: 'ಪಾವತಿ ಸಹಿ ಪರಿಶೀಲನೆ ವಿಫಲವಾಗಿದೆ.',
        errorEn: 'Payment signature verification failed.'
      },
      400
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
        error: 'Unable to confirm payment status with Razorpay.',
        errorKn: 'Razorpay ನಿಂದ ಪಾವತಿ ಸ್ಥಿತಿ ದೃಢೀಕರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು Restore Pass ಮೂಲಕ ಪ್ರಯತ್ನಿಸಿ.',
        errorEn: 'Unable to confirm payment status with Razorpay. Please try Restore Pass.'
      },
      502
    );
  }

  if (!payRes.ok) {
    return json(
      {
        ok: false,
        valid: false,
        code: 'RAZORPAY_ERROR',
        error: 'Unable to confirm payment status with Razorpay.',
        errorKn: 'Razorpay ನಿಂದ ಪಾವತಿ ಸ್ಥಿತಿ ದೃಢೀಕರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
        errorEn: 'Unable to confirm payment status with Razorpay.'
      },
      502
    );
  }

  const payment = (await payRes.json()) as RazorpayPaymentResponse;
  const amountPaise = typeof payment.amount === 'number' ? payment.amount : 0;

  if (
    payment.id !== paymentId ||
    payment.order_id !== orderId ||
    amountPaise < PRO_PASS_MIN_PAISE ||
    payment.currency !== 'INR' ||
    (payment.status !== 'captured' && payment.status !== 'authorized')
  ) {
    return json(
      {
        ok: false,
        valid: false,
        code: 'PAYMENT_MISMATCH',
        error: 'Payment amount or status did not match the ₹99 Pro Pass order.',
        errorKn: 'ಪಾವತಿ ಮೊತ್ತ (₹99) ಅಥವಾ ಸ್ಥಿತಿ ಹೊಂದಿಕೆಯಾಗಲಿಲ್ಲ.',
        errorEn: 'Payment amount or status did not match the ₹99 Pro Pass order.'
      },
      400
    );
  }

  const paidAt =
    typeof payment.created_at === 'number' && payment.created_at > 0
      ? payment.created_at * 1000
      : Date.now();
  const issuedAt = paidAt;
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

  let deviceCheck;
  try {
    deviceCheck = await registerOrVerifyProDevice({
      kv: context.env.PRO_DEVICES_KV,
      paymentId,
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
    { paymentId, issuedAt, expiresAt },
    signingSecret
  );

  const resolvedEmail =
    (typeof payment.email === 'string' && payment.email.trim()) ||
    (typeof body.email === 'string' && body.email.trim()) ||
    undefined;
  const resolvedContact =
    (typeof payment.contact === 'string' && payment.contact.trim()) || undefined;

  return json({
    ok: true,
    valid: true,
    paymentId,
    issuedAt,
    expiresAt,
    passToken,
    token: passToken,
    devicesUsed: deviceCheck.devicesUsed,
    maxDevices: deviceCheck.maxDevices,
    email: resolvedEmail,
    contact: resolvedContact
  });
}
