interface Env {
  RAZORPAY_KEY_ID?: string;
  RAZORPAY_KEY_SECRET?: string;
}

interface PagesContext {
  request: Request;
  env: Env;
}

const ANNUAL_PASS_PAISE = 9900;

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    }
  });
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  const keyId = context.env.RAZORPAY_KEY_ID?.trim();
  const keySecret = context.env.RAZORPAY_KEY_SECRET?.trim();

  if (!keyId || !keySecret) {
    return json({ ok: false, error: 'Razorpay server keys are not configured.' }, 500);
  }

  let body: { name?: unknown; email?: unknown };
  try {
    body = (await context.request.json()) as { name?: unknown; email?: unknown };
  } catch {
    return json({ ok: false, error: 'Invalid request body.' }, 400);
  }

  const name = typeof body.name === 'string' ? body.name.trim().slice(0, 80) : '';
  const email = typeof body.email === 'string' ? body.email.trim().slice(0, 120) : '';

  if (name.length < 2) {
    return json({ ok: false, error: 'Please enter your full name.' }, 400);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ ok: false, error: 'Please enter a valid email address.' }, 400);
  }

  const auth = btoa(`${keyId}:${keySecret}`);
  const receipt = `nd_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;

  const rzpRes = await fetch('https://api.razorpay.com/v1/orders', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${auth}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      amount: ANNUAL_PASS_PAISE,
      currency: 'INR',
      receipt,
      notes: {
        product: 'Nyaya Devate Annual Pass (365 Days)',
        holder_name: name,
        holder_email: email
      }
    })
  });

  if (!rzpRes.ok) {
    return json({ ok: false, error: 'Could not create Razorpay order. Please try again.' }, 502);
  }

  const order = (await rzpRes.json()) as { id?: string; amount?: number; currency?: string };
  if (!order.id) {
    return json({ ok: false, error: 'Invalid response from Razorpay.' }, 502);
  }

  return json({
    ok: true,
    keyId,
    orderId: order.id,
    amount: order.amount ?? ANNUAL_PASS_PAISE,
    currency: order.currency ?? 'INR'
  });
}