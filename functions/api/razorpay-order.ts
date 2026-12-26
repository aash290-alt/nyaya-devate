import { PRO_PASS_MIN_PAISE } from '../../src/utils/proPassToken';

interface Env {
  RAZORPAY_KEY_ID?: string;
  RAZORPAY_KEY_SECRET?: string;
}

interface PagesContext {
  request: Request;
  env: Env;
}

const HEADERS: Record<string, string> = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store'
};

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: HEADERS
  });
}

export async function onRequestOptions(): Promise<Response> {
  return new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  const keyId = context.env.RAZORPAY_KEY_ID?.trim();
  const keySecret = context.env.RAZORPAY_KEY_SECRET?.trim();

  if (!keyId || !keySecret) {
    return json(
      {
        ok: false,
        error: 'Razorpay server keys are not configured.',
        errorKn: 'ಪಾವತಿ ಸರ್ವರ್ ಇನ್ನೂ ಸಿದ್ಧವಾಗಿಲ್ಲ. ದಯವಿಟ್ಟು ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಪ್ರಯತ್ನಿಸಿ.',
        errorEn: 'Razorpay server keys are not configured.'
      },
      500
    );
  }

  let body: { name?: unknown; email?: unknown; contact?: unknown } = {};
  try {
    const text = await context.request.text();
    if (text.trim()) {
      const parsed = JSON.parse(text) as unknown;
      if (parsed && typeof parsed === 'object') {
        body = parsed as typeof body;
      }
    }
  } catch {
    return json(
      {
        ok: false,
        error: 'Invalid request body.',
        errorKn: 'ತಪ್ಪಾದ ವಿನಂತಿ ವಿವರ.',
        errorEn: 'Invalid request body.'
      },
      400
    );
  }

  const name = typeof body.name === 'string' ? body.name.trim().slice(0, 80) : '';
  const email = typeof body.email === 'string' ? body.email.trim().slice(0, 120) : '';
  const contact = typeof body.contact === 'string' ? body.contact.trim().slice(0, 24) : '';

  const notes: Record<string, string> = {
    product: 'Nyaya Devate 1-Year Pro Pass (365 Days)'
  };
  if (name) notes.holder_name = name;
  if (email) notes.holder_email = email;
  if (contact) notes.holder_contact = contact;

  const auth = btoa(`${keyId}:${keySecret}`);
  const receipt = `nd_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;

  let rzpRes: Response;
  try {
    rzpRes = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${auth}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        amount: PRO_PASS_MIN_PAISE,
        currency: 'INR',
        receipt,
        notes
      })
    });
  } catch {
    return json(
      {
        ok: false,
        error: 'Could not reach Razorpay. Please try again.',
        errorKn: 'Razorpay ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಇಂಟರ್ನೆಟ್ ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
        errorEn: 'Could not reach Razorpay. Please try again.'
      },
      502
    );
  }

  if (!rzpRes.ok) {
    return json(
      {
        ok: false,
        error: 'Could not create Razorpay order. Please try again.',
        errorKn: 'ಪಾವತಿ ಆರ್ಡರ್ ರಚಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
        errorEn: 'Could not create Razorpay order. Please try again.'
      },
      502
    );
  }

  const order = (await rzpRes.json()) as { id?: string; amount?: number; currency?: string };
  if (!order.id) {
    return json(
      {
        ok: false,
        error: 'Invalid response from Razorpay.',
        errorKn: 'Razorpay ನಿಂದ ಅಮಾನ್ಯ ಪ್ರತಿಕ್ರಿಯೆ ಬಂದಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
        errorEn: 'Invalid response from Razorpay.'
      },
      502
    );
  }

  return json({
    ok: true,
    keyId,
    orderId: order.id,
    amount: order.amount ?? PRO_PASS_MIN_PAISE,
    currency: order.currency ?? 'INR'
  });
}
