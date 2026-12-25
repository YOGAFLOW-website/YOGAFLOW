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

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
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

  if (!env.EMAIL) {
    console.error(JSON.stringify({ event: 'email_binding_missing' }));
    return jsonResponse(
      { ok: false, error: 'Email service is not configured on the server.' },
      500
    );
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safePhone = escapeHtml(phone);
  const safeInterest = escapeHtml(interest);
  const submittedAt = new Date().toISOString();

  const text = [
    `New YOGA Flow Early Access Registration`,
    ``,
    `Section: ${interest}`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    `Submitted At (UTC): ${submittedAt}`,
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
          <td style="padding: 8px 12px; border: 1px solid #e2ddd3;">${escapeHtml(submittedAt)}</td>
        </tr>
      </table>
    </div>
  `;

  try {
    const result = await env.EMAIL.send({
      from: { email: SENDER_EMAIL, name: 'YOGA Flow' },
      to: RECIPIENT_EMAIL,
      replyTo: { email, name },
      subject: `Early Access Registration: ${name} (${interest})`,
      text,
      html,
    });
    return jsonResponse({ ok: true, messageId: result?.messageId ?? null });
  } catch (err) {
    console.error(
      JSON.stringify({
        event: 'email_send_failed',
        message: err instanceof Error ? err.message : String(err),
      })
    );
    return jsonResponse(
      { ok: false, error: 'Unable to submit registration right now. Please try again.' },
      500
    );
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/early-access') {
      if (request.method === 'POST') {
        return handleEarlyAccess(request, env);
      }
      return jsonResponse({ ok: false, error: 'Method not allowed.' }, 405);
    }

    return env.ASSETS.fetch(request);
  },
};
