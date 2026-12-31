const TO = 'imadmiri12@gmail.com';
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export default async function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
    const key = process.env.RESEND_API_KEY;
    if (!key) return res.status(500).json({ error: 'Email service is not configured' });

    const body = req.body || {};
    const field = (name, max) => (typeof body[name] === 'string' ? body[name].trim().slice(0, max) : '');
    const name = field('name', 100), email = field('email', 200), subject = field('subject', 150), message = field('message', 4000);
    if (body.website) return res.status(200).json({ ok: true }); // hidden field: only bots fill it
    if (!name || !subject || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
        return res.status(400).json({ error: 'Please fill in all fields with a valid email' });

    try {
        const response = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({
                from: 'onboarding@resend.dev',
                to: TO,
                reply_to: email,
                subject: `Portfolio: ${subject}`,
                html: `<p><strong>From:</strong> ${esc(name)} (${esc(email)})</p><p style="white-space:pre-wrap">${esc(message)}</p>`,
            }),
        });
        if (!response.ok) {
            console.error('Resend error:', await response.text());
            return res.status(502).json({ error: 'Failed to send the message' });
        }
        return res.status(200).json({ ok: true });
    } catch (error) {
        console.error('Contact error:', error);
        return res.status(500).json({ error: 'Failed to send the message' });
    }
}
