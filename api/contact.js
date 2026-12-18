// Vercel serverless function: POST /api/contact
// Sends the message by email through Resend. Secrets come from environment variables.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const { name = '', email = '', message = '', website = '' } = req.body || {};

  // Honeypot: real visitors never fill this hidden field.
  if (website) return res.status(200).json({ ok: true });

  const n = String(name).trim();
  const e = String(email).trim();
  const m = String(message).trim();

  if (n.length < 2 || n.length > 100) return res.status(400).json({ error: 'Enter your name (2–100 characters).' });
  if (!EMAIL_RE.test(e) || e.length > 200) return res.status(400).json({ error: 'Enter a valid email address.' });
  if (m.length < 10 || m.length > 5000) return res.status(400).json({ error: 'Write a message of 10–5000 characters.' });

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL) {
    return res.status(500).json({ error: 'The contact form is not configured yet.' });
  }

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>',
        to: [CONTACT_TO_EMAIL],
        reply_to: e,
        subject: `Portfolio message from ${n}`,
        html: `<p><strong>${escapeHtml(n)}</strong> (${escapeHtml(e)})</p><p>${escapeHtml(m).replace(/\n/g, '<br>')}</p>`,
      }),
    });
    if (!r.ok) return res.status(502).json({ error: 'The email service rejected the message. Try again later.' });
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(502).json({ error: 'Could not reach the email service. Try again later.' });
  }
}
