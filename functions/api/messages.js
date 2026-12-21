// Private admin API for contact-form messages (Cloudflare Pages Function).
//
// Used only by /admin/messages/. Every request must carry Kendall's GitHub
// token (the same token used to sign in to the Sveltia admin panel) as
// "Authorization: Bearer <token>". The token is verified server-side with
// the GitHub API: it must belong to the "carbhaiya" account and have access
// to the carbhaiya/carbhaiya repository. The token is never logged or stored.
//
// Messages live in the private KV namespace bound as CONTACT_MESSAGES.

const ADMIN_LOGIN = 'carbhaiya';
const ADMIN_REPO = 'carbhaiya/carbhaiya';

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

async function verifyAdmin(request) {
  const auth = request.headers.get('Authorization') || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
  if (!token) return false;
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.github+json',
    'User-Agent': 'carbhaiya-admin-messages',
  };
  try {
    const userRes = await fetch('https://api.github.com/user', { headers });
    if (!userRes.ok) return false;
    const user = await userRes.json();
    if (String(user.login || '').toLowerCase() !== ADMIN_LOGIN) return false;
    const repoRes = await fetch(`https://api.github.com/repos/${ADMIN_REPO}`, { headers });
    return repoRes.ok;
  } catch {
    return false;
  }
}

export async function onRequestGet(context) {
  const { request, env } = context;
  if (!(await verifyAdmin(request))) {
    return jsonResponse({ ok: false, error: 'Login required. Use your GitHub admin token.' }, 401);
  }
  if (!env.CONTACT_MESSAGES) {
    return jsonResponse(
      { ok: false, error: 'Message storage is not set up yet (KV binding CONTACT_MESSAGES missing).' },
      503,
    );
  }
  const listed = await env.CONTACT_MESSAGES.list({ prefix: 'msg:', limit: 200 });
  const messages = [];
  for (const entry of listed.keys) {
    const raw = await env.CONTACT_MESSAGES.get(entry.name);
    if (!raw) continue;
    try {
      messages.push({ key: entry.name, ...JSON.parse(raw) });
    } catch {
      // Skip unreadable entries.
    }
  }
  messages.sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
  return jsonResponse({ ok: true, messages });
}

export async function onRequestPost(context) {
  const { request, env } = context;
  if (!(await verifyAdmin(request))) {
    return jsonResponse({ ok: false, error: 'Login required. Use your GitHub admin token.' }, 401);
  }
  if (!env.CONTACT_MESSAGES) {
    return jsonResponse({ ok: false, error: 'Message storage is not set up yet.' }, 503);
  }
  let data;
  try {
    data = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'Bad request.' }, 400);
  }
  const key = String(data.key || '');
  if (!key.startsWith('msg:')) {
    return jsonResponse({ ok: false, error: 'Bad message key.' }, 400);
  }
  if (data.action === 'delete') {
    await env.CONTACT_MESSAGES.delete(key);
    return jsonResponse({ ok: true });
  }
  if (data.action === 'read' || data.action === 'unread') {
    const raw = await env.CONTACT_MESSAGES.get(key);
    if (!raw) return jsonResponse({ ok: false, error: 'Message not found.' }, 404);
    const message = JSON.parse(raw);
    message.read = data.action === 'read';
    await env.CONTACT_MESSAGES.put(key, JSON.stringify(message));
    return jsonResponse({ ok: true });
  }
  return jsonResponse({ ok: false, error: 'Unknown action.' }, 400);
}
