const RECIPIENT_EMAIL = 'flowyoga280@gmail.com';
const EARLY_ACCESS_SENDER = 'earlyaccess@yogaflow.in';
const DOUBTS_SENDER = 'doubts@yogaflow.in';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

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

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', ...CORS_HEADERS },
  });
}

function buildHtmlTable(heading, rows) {
  const cells = rows
    .map(
      ([label, val]) => `
        <tr>
          <td style="padding: 8px 12px; border: 1px solid #e2ddd3; font-weight: 600; vertical-align: top;">${escapeHtml(label)}</td>
          <td style="padding: 8px 12px; border: 1px solid #e2ddd3; white-space: pre-wrap;">${escapeHtml(val)}</td>
        </tr>`
    )
    .join('');

  return `
    <div style="font-family: Arial, sans-serif; color: #1f2d24; line-height: 1.5;">
      <h2 style="margin-bottom: 12px; color: #125259;">${escapeHtml(heading)}</h2>
      <table style="border-collapse: collapse; width: 100%; max-width: 560px;">
        ${cells}
      </table>
    </div>
  `;
}

async function sendTeamEmail(env, { fromEmail, replyTo, subject, text, html }) {
  if (!env.EMAIL) return null;
  const result = await env.EMAIL.send({
    from: { email: fromEmail, name: 'YOGA Flow' },
    to: RECIPIENT_EMAIL,
    replyTo,
    subject,
    text,
    html,
  });
  return result?.messageId ?? null;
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

async function saveEarlyAccess(env, record) {
  if (!env.DB) return false;
  await env.DB.prepare(
    'INSERT INTO early_access_registrations (submitted_at, interest, name, email, phone) VALUES (?1, ?2, ?3, ?4, ?5)'
  )
    .bind(record.submittedAt, record.interest, record.name, record.email, record.phone)
    .run();
  return true;
}

async function saveDoubt(env, record) {
  if (!env.DB) return false;
  await env.DB.prepare(
    'INSERT INTO doubts (submitted_at, topic, name, email, phone, doubt) VALUES (?1, ?2, ?3, ?4, ?5, ?6)'
  )
    .bind(
      record.submittedAt,
      record.topic,
      record.name,
      record.email,
      record.phone,
      record.doubt
    )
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

  const emailText = [
    'New YOGA Flow Early Access Registration',
    '',
    `Section: ${interest}`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    `Submitted At (UTC): ${record.submittedAt}`,
  ].join('\n');

  const emailHtml = buildHtmlTable('New YOGA Flow Early Access Registration', [
    ['Section', interest],
    ['Name', name],
    ['Email', email],
    ['Phone', phone],
    ['Submitted (UTC)', record.submittedAt],
  ]);

  const [dbRes, sheetRes, emailRes] = await Promise.allSettled([
    saveEarlyAccess(env, record),
    appendToGoogleSheet(env, record),
    sendTeamEmail(env, {
      fromEmail: EARLY_ACCESS_SENDER,
      replyTo: { email, name },
      subject: `Early Access Registration: ${name} (${interest})`,
      text: emailText,
      html: emailHtml,
    }),
  ]);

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

async function handleDoubt(request, env) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid JSON request body.' }, 400);
  }

  const name = typeof payload?.name === 'string' ? payload.name.trim() : '';
  const email = typeof payload?.email === 'string' ? payload.email.trim() : '';
  const phone = typeof payload?.phone === 'string' ? payload.phone.trim() : '';
  const doubt = typeof payload?.doubt === 'string' ? payload.doubt.trim() : '';
  const topic =
    typeof payload?.topic === 'string' && payload.topic.trim()
      ? payload.topic.trim()
      : 'General Doubt';

  if (!name || !email || !phone || !doubt) {
    return jsonResponse(
      { ok: false, error: 'Name, email address, phone number, and your doubt are required.' },
      400
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return jsonResponse({ ok: false, error: 'Please enter a valid email address.' }, 400);
  }

  const record = {
    submittedAt: new Date().toISOString(),
    topic,
    name,
    email,
    phone,
    doubt,
  };

  const emailText = [
    'New Doubt Submitted on YOGA Flow Contact Page',
    '',
    `Topic: ${topic}`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    `Doubt: ${doubt}`,
    `Submitted At (UTC): ${record.submittedAt}`,
  ].join('\n');

  const emailHtml = buildHtmlTable('New Doubt Submitted on YOGA Flow Contact Page', [
    ['Topic', topic],
    ['Name', name],
    ['Email', email],
    ['Phone', phone],
    ['Doubt', doubt],
    ['Submitted (UTC)', record.submittedAt],
  ]);

  const [dbRes, emailRes] = await Promise.allSettled([
    saveDoubt(env, record),
    sendTeamEmail(env, {
      fromEmail: DOUBTS_SENDER,
      replyTo: { email, name },
      subject: `YOGA Flow Doubt [${topic}]: ${name}`,
      text: emailText,
      html: emailHtml,
    }),
  ]);

  if (dbRes.status === 'rejected') {
    console.error(JSON.stringify({ event: 'doubt_d1_insert_failed', message: String(dbRes.reason) }));
  }
  if (emailRes.status === 'rejected') {
    console.error(JSON.stringify({ event: 'doubt_email_send_failed', message: String(emailRes.reason) }));
  }

  const saved = dbRes.status === 'fulfilled' && dbRes.value === true;
  const emailed = emailRes.status === 'fulfilled' && emailRes.value !== null;

  if (!saved && !emailed) {
    return jsonResponse(
      { ok: false, error: 'Unable to send your doubt right now. Please try again.' },
      500
    );
  }

  return jsonResponse({
    ok: true,
    saved,
    messageId: emailRes.status === 'fulfilled' ? emailRes.value : null,
  });
}

function buildCsvResponse(headers, rows, filename) {
  const headerLine = headers.map(escapeCsvCell).join(',');
  const bodyLines = rows.map((row) => row.map(escapeCsvCell).join(','));
  return new Response([headerLine, ...bodyLines].join('\r\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="${filename}"`,
      'Cache-Control': 'no-store',
      ...CORS_HEADERS,
    },
  });
}

async function handleAdminList(request, env, mode = 'json') {
  if (!isAuthorizedAdmin(request, env)) {
    return jsonResponse({ ok: false, error: 'Invalid admin passcode.' }, 401);
  }

  if (!env.DB) {
    return jsonResponse({ ok: false, error: 'Database binding is not configured.' }, 500);
  }

  const [regQuery, doubtQuery] = await Promise.all([
    env.DB.prepare(
      'SELECT id, submitted_at, interest, name, email, phone FROM early_access_registrations ORDER BY id DESC'
    ).all(),
    env.DB.prepare(
      'SELECT id, submitted_at, topic, name, email, phone, doubt FROM doubts ORDER BY id DESC'
    ).all(),
  ]);

  const registrations = regQuery.results || [];
  const doubts = doubtQuery.results || [];

  if (mode === 'registrations_csv') {
    return buildCsvResponse(
      ['Timestamp (UTC)', 'Section', 'Name', 'Email', 'Phone'],
      registrations.map((r) => [r.submitted_at, r.interest, r.name, r.email, r.phone]),
      'yogaflow-early-access.csv'
    );
  }

  if (mode === 'doubts_csv') {
    return buildCsvResponse(
      ['Timestamp (UTC)', 'Topic', 'Name', 'Email', 'Phone', 'Doubt'],
      doubts.map((d) => [d.submitted_at, d.topic, d.name, d.email, d.phone, d.doubt]),
      'yogaflow-doubts.csv'
    );
  }

  return jsonResponse({ ok: true, registrations, doubts });
}

async function handleAdminDelete(request, env, table, idParam) {
  if (!isAuthorizedAdmin(request, env)) {
    return jsonResponse({ ok: false, error: 'Invalid admin passcode.' }, 401);
  }

  const id = Number(idParam);
  if (!Number.isInteger(id) || id <= 0) {
    return jsonResponse({ ok: false, error: 'Invalid record ID.' }, 400);
  }

  if (!env.DB) {
    return jsonResponse({ ok: false, error: 'Database binding is not configured.' }, 500);
  }

  const sql =
    table === 'doubts'
      ? 'DELETE FROM doubts WHERE id = ?1'
      : 'DELETE FROM early_access_registrations WHERE id = ?1';

  await env.DB.prepare(sql).bind(id).run();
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
      if (request.method === 'POST') return handleEarlyAccess(request, env);
      return jsonResponse({ ok: false, error: 'Method not allowed.' }, 405);
    }

    if (url.pathname === '/api/doubt') {
      if (request.method === 'POST') return handleDoubt(request, env);
      return jsonResponse({ ok: false, error: 'Method not allowed.' }, 405);
    }

    if (url.pathname === '/api/admin/registrations') {
      if (request.method === 'GET') return handleAdminList(request, env, 'json');
      return jsonResponse({ ok: false, error: 'Method not allowed.' }, 405);
    }

    if (url.pathname === '/api/admin/registrations.csv') {
      if (request.method === 'GET') return handleAdminList(request, env, 'registrations_csv');
      return jsonResponse({ ok: false, error: 'Method not allowed.' }, 405);
    }

    if (url.pathname === '/api/admin/doubts.csv') {
      if (request.method === 'GET') return handleAdminList(request, env, 'doubts_csv');
      return jsonResponse({ ok: false, error: 'Method not allowed.' }, 405);
    }

    if (url.pathname.startsWith('/api/admin/registrations/')) {
      const id = url.pathname.slice('/api/admin/registrations/'.length);
      if (request.method === 'DELETE') {
        return handleAdminDelete(request, env, 'registrations', id);
      }
      return jsonResponse({ ok: false, error: 'Method not allowed.' }, 405);
    }

    if (url.pathname.startsWith('/api/admin/doubts/')) {
      const id = url.pathname.slice('/api/admin/doubts/'.length);
      if (request.method === 'DELETE') {
        return handleAdminDelete(request, env, 'doubts', id);
      }
      return jsonResponse({ ok: false, error: 'Method not allowed.' }, 405);
    }

    return env.ASSETS.fetch(request);
  },
};
