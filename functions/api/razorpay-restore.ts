import {
  PRO_PASS_MIN_PAISE,
  PRO_PASS_VALIDITY_MS,
  doesContactMatchPayment,
  signProPassToken,
  verifyProPassToken
} from '../../src/utils/proPassToken';

interface Env {
  RAZORPAY_KEY_ID?: string;
  RAZORPAY_KEY_SECRET?: string;
  PASS_SIGNING_SECRET?: string;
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

  // Mode A — 1-Tap Magic Link / Signed Pass Token (Zero database, zero external API call)
  if (rawPassToken) {
    if (!signingSecret) {
      return json(
        {
          ok: false,
          valid: false,
          code: 'SERVER_CONFIG',
          error: 'Pass signing secret is not configured.',
          errorKn: 'ಪಾಸ್ ಪರಿಶೀಲನೆ ಸರ್ವರ್ ಇನ್ನೂ ಕಾನ್ಫಿಗರ್ ಆಗಿಲ್ಲ.',
          errorEn: 'Pass verification secret is not configured.'
        },
        500
      );
    }

    const verified = await verifyProPassToken(rawPassToken, signingSecret, Date.now());
    if (!verified.valid || !verified.payload || !verified.token) {
      const status = verified.code === 'EXPIRED' ? 403 : 400;
      return json(
        {
          ok: false,
          valid: false,
          code: verified.code ?? 'INVALID_TOKEN',
          error: verified.errorEn ?? 'Invalid Pro Pass token.',
          errorKn: verified.errorKn ?? 'ತಪ್ಪಾದ ಅಥವಾ ಅವಧಿ ಮುಗಿದ ಪಾಸ್ ಲಿಂಕ್.',
          errorEn: verified.errorEn ?? 'Invalid or expired Pro Pass link.'
        },
        status
      );
    }

    return json({
      ok: true,
      valid: true,
      paymentId: verified.payload.paymentId,
      issuedAt: verified.payload.issuedAt,
      expiresAt: verified.payload.expiresAt,
      passToken: verified.token
    });
  }

  // Mode B — Payment ID + Payer Mobile/Email via Razorpay REST API
  const paymentId = typeof body.paymentId === 'string' ? body.paymentId.trim() : '';
  const contactInput =
    (typeof body.contact === 'string' ? body.contact.trim() : '') ||
    (typeof body.email === 'string' ? body.email.trim() : '');

  if (!paymentId || !contactInput) {
    return json(
      {
        ok: false,
        valid: false,
        code: 'MISSING_FIELDS',
        error: 'Please enter both your Payment ID (pay_...) and the mobile number or email used during payment.',
        errorKn: 'ದಯವಿಟ್ಟು Payment ID (pay_...) ಮತ್ತು ಪಾವತಿಸಿದ ಮೊಬೈಲ್ ನಂಬರ್ ಅಥವಾ ಇಮೇಲ್ ಎರಡನ್ನೂ ನಮೂದಿಸಿ.',
        errorEn: 'Please enter both your Payment ID (pay_...) and the mobile number or email used during payment.'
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
        errorKn: 'ಪಾವತಿಸಿದ ಮೊಬೈಲ್ ನಂಬರ್ ಅಥವಾ ಇಮೇಲ್ ಹೊಂದಿಕೆಯಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಪಾವತಿ ಸಮಯದಲ್ಲಿ ಬಳಸಿದ ನಂಬರ್/ಇಮೇಲ್ ನಮೂದಿಸಿ.',
        errorEn: 'Mobile number or email did not match the payment record. Please enter the phone or email used during checkout.'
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
    email: payment.email ?? undefined,
    contact: payment.contact ?? undefined
  });
}
