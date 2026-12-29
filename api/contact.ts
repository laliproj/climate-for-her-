import {
  buildContactOrgEmail,
  checkRateLimit,
  generateRef,
  isValidEmail,
  sendViaResend,
} from './_lib/email.js';

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const ip =
    (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() ||
    req.socket?.remoteAddress ||
    'unknown';

  if (!checkRateLimit(ip)) {
    return res.status(429).json({ error: 'Too many requests. Please try again later.' });
  }

  const { fullName = '', email = '', subject = '', reason = '', message = '' } = req.body || {};

  if (
    !String(fullName).trim() ||
    !isValidEmail(String(email)) ||
    !String(subject).trim() ||
    !String(reason).trim() ||
    !String(message).trim()
  ) {
    return res.status(400).json({
      error: 'Please complete all required fields with a valid email address.',
    });
  }

  const reference = generateRef('CON');
  const submittedAt = new Date().toISOString();
  const orgEmail = process.env.CLIMATE_FOR_HER_EMAIL || 'climateforher1@gmail.com';

  const result = await sendViaResend({
    to: orgEmail,
    subject: `[CLIMATE FOR HER] New Contact Inquiry — ${String(subject).trim()}`,
    replyTo: String(email).trim(),
    html: buildContactOrgEmail({
      fullName: String(fullName).trim(),
      email: String(email).trim(),
      subject: String(subject).trim(),
      reason: String(reason).trim(),
      message: String(message).trim(),
      submittedAt,
      reference,
    }),
  });

  if (!result.ok) {
    return res.status(result.status).json({ error: result.error });
  }

  return res.status(200).json({ ok: true, reference, submittedAt });
}
