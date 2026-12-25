const RECIPIENT_EMAIL = 'flowyoga280@gmail.com';
const SENDER_EMAIL = 'earlyaccess@yogaflow.in';

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeCsvCell(value) {
  const str = String(value ?? '');
  const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${safe.replace(/"/g, '""')}"`;
}

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', ...CORS_HEADERS },
  });
}

function isAuthorizedAdmin(request, env) {
  const expected = env.ADMIN_PASSWORD;
  if (!expected) return false;

  const authHeader = request.headers.get('Authorization') || '';
  const provided = authHeader.startsWith('Bearer ')
    ? authHeader.slice(7).trim()
    : '';

  if (provided.length !== expected.length) return false;

  let diff = 0;
  for (let i = 0; i < expected.length; i += 1) {
    diff |= provided.charCodeAt(i) ^ expected.charCodeAt(i);
  }
  return diff === 0;
}

async function saveToDatabase(env, record) {
  if (!env.DB) return false;
  await env.DB.prepare(
    'INSERT INTO early_access_registrations (submitted_at, interest, name, email, phone) VALUES (?1, ?2, ?3, ?4, ?5)'
  )
    .bind(record.submittedAt, record.interest, record.name, record.email, record.phone)
    .run();
  return true;
}

async function appendToGoogleSheet(env, record) {
  if (!env.GOOGLE_SHEET_WEBHOOK_URL) return false;

  const response = await fetch(env.GOOGLE_SHEET_WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    redirect: 'follow',
    body: JSON.stringify({
      submittedAt: record.submittedAt,
      interest: record.interest,
      name: record.name,
      email: record.email,
      phone: record.phone,
      secret: env.GOOGLE_SHEET_SECRET || '',
    }),
  });

  if (!response.ok) {
    throw new Error(`Google Sheet webhook returned HTTP ${response.status}`);
  }
  return true;
}

async function sendNotificationEmail(env, record) {
  if (!env.EMAIL) return null;

  const safeName = escapeHtml(record.name);
  const safeEmail = escapeHtml(record.email);
  const safePhone = escapeHtml(record.phone);
  const safeInterest = escapeHtml(record.interest);

  const text = [
    'New YOGA Flow Early Access Registration',
    '',
    `Section: ${record.interest}`,
    `Name: ${record.name}`,
    `Email: ${record.email}`,
    `Phone: ${record.phone}`,
    `Submitted At (UTC): ${record.submittedAt}`,
  ].join('\n');

  const html = `
    <div style="font-family: Arial, sans-serif; color: #1f2d24; line-height: 1.5;">
      <h2 style="margin-bottom: 12px; color: #125259;">New YOGA Flow Early Access Registration</h2>
      <table style="border-collapse: collapse; width: 100%; max-width: 520px;">
        <tr>
          <td style="padding: 8px 12px; border: 1px solid #e2ddd3; font-weight: 600;">Section</td>
          <td style="padding: 8px 12px; border: 1px solid #e2ddd3;">${safeInterest}</td>
        </tr>
        <tr>
          <td style="padding: 8px 12px; border: 1px solid #e2ddd3; font-weight: 600;">Name</td>
          <td style="padding: 8px 12px; border: 1px solid #e2ddd3;">${safeName}</td>
        </tr>
        <tr>
          <td style="padding: 8px 12px; border: 1px solid #e2ddd3; font-weight: 600;">Email</td>
          <td style="padding: 8px 12px; border: 1px solid #e2ddd3;">${safeEmail}</td>
        </tr>
        <tr>
          <td style="padding: 8px 12px; border: 1px solid #e2ddd3; font-weight: 600;">Phone</td>
          <td style="padding: 8px 12px; border: 1px solid #e2ddd3;">${safePhone}</td>
        </tr>
        <tr>
          <td style="padding: 8px 12px; border: 1px solid #e2ddd3; font-weight: 600;">Submitted (UTC)</td>
          <td style="padding: 8px 12px; border: 1px solid #e2ddd3;">${escapeHtml(record.submittedAt)}</td>
        </tr>
      </table>
    </div>
  `;

  const result = await env.EMAIL.send({
    from: { email: SENDER_EMAIL, name: 'YOGA Flow' },
    to: RECIPIENT_EMAIL,
    replyTo: { email: record.email, name: record.name },
    subject: `Early Access Registration: ${record.name} (${record.interest})`,
    text,
    html,
  });

  return result?.messageId ?? null;
}

async function handleEarlyAccess(request, env) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid JSON request body.' }, 400);
  }

  const name = typeof payload?.name === 'string' ? payload.name.trim() : '';
  const email = typeof payload?.email === 'string' ? payload.email.trim() : '';
  const phone = typeof payload?.phone === 'string' ? payload.phone.trim() : '';
  const interest =
    typeof payload?.interest === 'string' && payload.interest.trim()
      ? payload.interest.trim()
      : 'Join Early Access';

  if (!name || !email || !phone) {
    return jsonResponse(
      { ok: false, error: 'Name, email address, and phone number are required.' },
      400
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return jsonResponse({ ok: false, error: 'Please enter a valid email address.' }, 400);
  }

  const record = {
    submittedAt: new Date().toISOString(),
    interest,
    name,
    email,
    phone,
  };

  const results = await Promise.allSettled([
    saveToDatabase(env, record),
    appendToGoogleSheet(env, record),
    sendNotificationEmail(env, record),
  ]);

  const [dbRes, sheetRes, emailRes] = results;

  if (dbRes.status === 'rejected') {
    console.error(JSON.stringify({ event: 'd1_insert_failed', message: String(dbRes.reason) }));
  }
  if (sheetRes.status === 'rejected') {
    console.error(JSON.stringify({ event: 'sheet_append_failed', message: String(sheetRes.reason) }));
  }
  if (emailRes.status === 'rejected') {
    console.error(JSON.stringify({ event: 'email_send_failed', message: String(emailRes.reason) }));
  }

  const saved = dbRes.status === 'fulfilled' && dbRes.value === true;
  const sheetSynced = sheetRes.status === 'fulfilled' && sheetRes.value === true;
  const emailed = emailRes.status === 'fulfilled' && emailRes.value !== null;

  if (!saved && !sheetSynced && !emailed) {
    return jsonResponse(
      { ok: false, error: 'Unable to submit registration right now. Please try again.' },
      500
    );
  }

  return jsonResponse({
    ok: true,
    saved,
    sheetSynced,
    messageId: emailRes.status === 'fulfilled' ? emailRes.value : null,
  });
}

async function handleAdminList(request, env, asCsv = false) {
  if (!isAuthorizedAdmin(request, env)) {
    return jsonResponse({ ok: false, error: 'Invalid admin passcode.' }, 401);
  }

  if (!env.DB) {
    return jsonResponse({ ok: false, error: 'Database binding is not configured.' }, 500);
  }

  const query = await env.DB.prepare(
    'SELECT id, submitted_at, interest, name, email, phone FROM early_access_registrations ORDER BY id DESC'
  ).all();

  const rows = query.results || [];

  if (!asCsv) {
    return jsonResponse({ ok: true, registrations: rows });
  }

  const header = ['Timestamp (UTC)', 'Section', 'Name', 'Email', 'Phone']
    .map(escapeCsvCell)
    .join(',');
  const lines = rows.map((r) =>
    [r.submitted_at, r.interest, r.name, r.email, r.phone]
      .map(escapeCsvCell)
      .join(',')
  );
  const csv = [header, ...lines].join('\r\n');

  return new Response(csv, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="yogaflow-early-access.csv"',
      'Cache-Control': 'no-store',
      ...CORS_HEADERS,
    },
  });
}

async function handleAdminDelete(request, env, idParam) {
  if (!isAuthorizedAdmin(request, env)) {
    return jsonResponse({ ok: false, error: 'Invalid admin passcode.' }, 401);
  }

  const id = Number(idParam);
  if (!Number.isInteger(id) || id <= 0) {
    return jsonResponse({ ok: false, error: 'Invalid registration ID.' }, 400);
  }

  if (!env.DB) {
    return jsonResponse({ ok: false, error: 'Database binding is not configured.' }, 500);
  }

  await env.DB.prepare('DELETE FROM early_access_registrations WHERE id = ?1')
    .bind(id)
    .run();

  return jsonResponse({ ok: true });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.hostname === 'www.yogaflow.in' && !url.pathname.startsWith('/api/')) {
      return Response.redirect(`https://yogaflow.in${url.pathname}${url.search}`, 301);
    }

    if (url.pathname.startsWith('/api/') && request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    if (url.pathname === '/api/early-access') {
      if (request.method === 'POST') {
        return handleEarlyAccess(request, env);
      }
      return jsonResponse({ ok: false, error: 'Method not allowed.' }, 405);
    }

    if (url.pathname === '/api/admin/registrations') {
      if (request.method === 'GET') {
        return handleAdminList(request, env, false);
      }
      return jsonResponse({ ok: false, error: 'Method not allowed.' }, 405);
    }

    if (url.pathname === '/api/admin/registrations.csv') {
      if (request.method === 'GET') {
        return handleAdminList(request, env, true);
      }
      return jsonResponse({ ok: false, error: 'Method not allowed.' }, 405);
    }

    if (url.pathname.startsWith('/api/admin/registrations/')) {
      const id = url.pathname.slice('/api/admin/registrations/'.length);
      if (request.method === 'DELETE') {
        return handleAdminDelete(request, env, id);
      }
      return jsonResponse({ ok: false, error: 'Method not allowed.' }, 405);
    }

    return env.ASSETS.fetch(request);
  },
};
