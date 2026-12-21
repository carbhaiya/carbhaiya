// Car Bhaiya contact form endpoint (Cloudflare Pages Function).
//
// The form on /contact/ posts here. This function validates the message and
// forwards it server-side to the free FormSubmit form-to-email service, so
// the destination inbox address never appears in the website HTML, JS or
// this repository.
//
// One-time setup (Cloudflare dashboard, not in code):
//   Pages project "carbhaiya" -> Settings -> Variables and Secrets ->
//   add CONTACT_DESTINATION_EMAIL (secret) for Production, then redeploy.
//   The first submission triggers a FormSubmit activation email to that
//   inbox; the owner clicks the activation link once and delivery starts.
//
// Until the variable is set (or activation is pending) visitors get an
// honest "form is being set up" error instead of a fake success.

const TOPICS = {
  correction: 'Correction in an article',
  question: 'Question or suggestion',
  business: 'Business or advertising',
  other: 'Something else',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

function htmlResponse(title, message, status = 200) {
  const page = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} — Car Bhaiya</title></head>
<body style="font-family:system-ui,sans-serif;max-width:640px;margin:40px auto;padding:0 16px;line-height:1.6;color:#1e293b">
<h1 style="color:#0f172a">${title}</h1><p>${message}</p>
<p><a href="/contact/">Back to the contact page</a></p></body></html>`;
  return new Response(page, {
    status,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

async function sha256Hex(text) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

// Best-effort per-IP rate limit using the Cache API (per Cloudflare location).
// Allows 5 submissions per IP per 10 minutes; fails open if cache is unavailable.
async function rateLimited(request) {
  try {
    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    const windowId = Math.floor(Date.now() / 600000);
    const key = `https://carbhaiya.in/__ratelimit/contact/${await sha256Hex(ip)}/${windowId}`;
    const cache = caches.default;
    const hit = await cache.match(key);
    const count = hit ? parseInt(await hit.text(), 10) || 0 : 0;
    if (count >= 5) return true;
    await cache.put(
      key,
      new Response(String(count + 1), { headers: { 'Cache-Control': 'max-age=600' } }),
    );
    return false;
  } catch {
    return false;
  }
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const contentType = request.headers.get('Content-Type') || '';
  const wantsHtml = !contentType.includes('application/json');

  const fail = (status, message) =>
    wantsHtml
      ? htmlResponse('Message not sent', message, status)
      : jsonResponse({ ok: false, error: message }, status);

  let data;
  try {
    if (contentType.includes('application/json')) {
      data = await request.json();
    } else {
      const form = await request.formData();
      data = Object.fromEntries(form.entries());
    }
  } catch {
    return fail(400, 'We could not read your message. Please try again.');
  }

  // Honeypot: real visitors never see or fill this field.
  if (data.website) {
    return wantsHtml
      ? htmlResponse('Message sent', 'Thank you. We read every genuine message.')
      : jsonResponse({ ok: true });
  }

  // Bots usually submit instantly; humans need a moment to type.
  const startedAt = Number(data.startedAt);
  if (startedAt && Date.now() - startedAt < 1500) {
    return fail(400, 'That was a bit too fast. Please wait a second and send again.');
  }

  const name = String(data.name || '').trim();
  const email = String(data.email || '').trim();
  const topic = String(data.topic || '').trim();
  const message = String(data.message || '').trim();

  if (name.length < 2 || name.length > 80) {
    return fail(400, 'Please write your name (2 to 80 characters).');
  }
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return fail(400, 'Please write a correct email address so we can reply.');
  }
  if (!TOPICS[topic]) {
    return fail(400, 'Please choose what your message is about.');
  }
  if (message.length < 10 || message.length > 4000) {
    return fail(400, 'Please write a message of 10 to 4,000 characters.');
  }

  if (await rateLimited(request)) {
    return fail(429, 'Too many messages from your connection. Please try again after some time.');
  }

  const destination = (env.CONTACT_DESTINATION_EMAIL || '').trim();
  if (!destination) {
    return fail(
      503,
      'Our contact form is being set up right now, so your message could not be sent. Please try again later.',
    );
  }

  let upstream;
  try {
    upstream = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(destination)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Origin: 'https://carbhaiya.in',
        Referer: 'https://carbhaiya.in/contact/',
      },
      body: JSON.stringify({
        name,
        email,
        topic: TOPICS[topic],
        message,
        _subject: `Car Bhaiya contact: ${TOPICS[topic]} — from ${name}`,
        _template: 'table',
        _captcha: 'false',
        _honey: '',
      }),
    });
  } catch {
    return fail(502, 'Your message could not be sent right now. Please try again in a few minutes.');
  }

  let result = {};
  try {
    result = await upstream.json();
  } catch {
    // Non-JSON upstream response: treat as failure below.
  }

  if (upstream.ok && String(result.success) === 'true') {
    return wantsHtml
      ? htmlResponse(
          'Message sent',
          'Thank you. Your message has reached the Car Bhaiya Editorial Team. We reply to genuine messages as soon as we can.',
        )
      : jsonResponse({ ok: true });
  }

  const upstreamMessage = String(result.message || '');
  if (/activat/i.test(upstreamMessage)) {
    return fail(
      503,
      'Our contact form is being set up right now, so your message could not be sent. Please try again later.',
    );
  }
  return fail(502, 'Your message could not be sent right now. Please try again in a few minutes.');
}

export function onRequestGet() {
  return jsonResponse({ ok: false, error: 'Use the form on the contact page.' }, 405);
}
