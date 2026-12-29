import {
  buildApplicantConfirmationEmail,
  buildApplicationOrgEmail,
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

  const {
    fullName = '',
    email = '',
    phone = '',
    country = '',
    city = '',
    applicationType = '',
    programs = [],
    motivation = '',
    skills = '',
    availability = '',
    additionalInfo = '',
  } = req.body || {};

  if (
    !String(fullName).trim() ||
    !isValidEmail(String(email)) ||
    !String(country).trim() ||
    !String(city).trim() ||
    !String(applicationType).trim() ||
    !Array.isArray(programs) ||
    programs.length === 0 ||
    !String(motivation).trim()
  ) {
    return res.status(400).json({
      error:
        'Please complete all required fields, provide a valid email, and select at least one program.',
    });
  }

  const reference = generateRef('APP');
  const submittedAt = new Date().toISOString();
  const orgEmail = process.env.CLIMATE_FOR_HER_EMAIL || 'climateforher1@gmail.com';

  const orgResult = await sendViaResend({
    to: orgEmail,
    subject: `[CLIMATE FOR HER] New ${String(applicationType).trim()} Application — ${String(fullName).trim()}`,
    replyTo: String(email).trim(),
    html: buildApplicationOrgEmail({
      fullName: String(fullName).trim(),
      email: String(email).trim(),
      phone: String(phone).trim(),
      country: String(country).trim(),
      city: String(city).trim(),
      applicationType: String(applicationType).trim(),
      programs: programs.map((p: unknown) => String(p).trim()),
      motivation: String(motivation).trim(),
      skills: String(skills).trim(),
      availability: String(availability).trim(),
      additionalInfo: String(additionalInfo).trim(),
      submittedAt,
      reference,
    }),
  });

  if (!orgResult.ok) {
    return res.status(orgResult.status).json({ error: orgResult.error });
  }

  // Send confirmation email to applicant (best-effort)
  await sendViaResend({
    to: String(email).trim(),
    subject: 'We received your Climate For Her application',
    html: buildApplicantConfirmationEmail({
      fullName: String(fullName).trim(),
      applicationType: String(applicationType).trim(),
      programs: programs.map((p: unknown) => String(p).trim()),
      reference,
    }),
  }).catch(() => {});

  return res.status(200).json({ ok: true, reference, submittedAt });
}
