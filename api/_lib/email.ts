export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function generateRef(prefix: 'APP' | 'CON'): string {
  const rand = Math.random().toString(36).substring(2, 7).toUpperCase();
  const ts = Date.now().toString(36).toUpperCase().slice(-4);
  return `CFH-${prefix}-${ts}${rand}`;
}

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(ip: string, limit = 10, windowMs = 15 * 60 * 1000): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= limit) return false;
  entry.count += 1;
  return true;
}

interface SendEmailParams {
  to: string | string[];
  subject: string;
  html: string;
  replyTo?: string;
}

export async function sendViaResend({ to, subject, html, replyTo }: SendEmailParams) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return {
      ok: false,
      status: 503,
      error:
        'Email service is not configured yet (missing RESEND_API_KEY). Please configure environment variables to enable live email delivery.',
    };
  }

  const from = process.env.RESEND_FROM_EMAIL || 'Climate For Her <onboarding@resend.dev>';

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: Array.isArray(to) ? to : [to],
      subject,
      html,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => 'Unknown provider error');
    return {
      ok: false,
      status: 502,
      error: `Email delivery failed: ${errText}`,
    };
  }

  const data = await res.json().catch(() => ({}));
  return { ok: true, status: 200, data };
}

export function buildApplicationOrgEmail(data: {
  fullName: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  applicationType: string;
  programs: string[];
  motivation: string;
  skills: string;
  availability: string;
  additionalInfo: string;
  submittedAt: string;
  reference: string;
}): string {
  const programItems = data.programs
    .map(
      (p) =>
        `<li style="margin:4px 0;color:#183D2B;font-weight:600;">&#10003; ${escapeHtml(p)}</li>`
    )
    .join('');

  return `
  <div style="background:#F7F6F0;padding:32px 16px;font-family:Arial,sans-serif;color:#183D2B;">
    <div style="max-width:620px;margin:0 auto;background:#FFFFFF;border:1px solid #E2E1D8;padding:32px;">
      <p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#087344;font-weight:bold;">CLIMATE FOR HER</p>
      <h1 style="margin:8px 0 24px;font-size:24px;color:#183D2B;">New Application Received</h1>

      <h2 style="font-size:14px;text-transform:uppercase;letter-spacing:1px;color:#087344;border-bottom:1px solid #E2E1D8;padding-bottom:6px;">Applicant Information</h2>
      <p style="margin:8px 0;font-size:14px;"><strong>Full Name:</strong> ${escapeHtml(data.fullName)}</p>
      <p style="margin:8px 0;font-size:14px;"><strong>Email:</strong> ${escapeHtml(data.email)}</p>
      <p style="margin:8px 0;font-size:14px;"><strong>Phone:</strong> ${escapeHtml(data.phone || 'Not provided')}</p>
      <p style="margin:8px 0;font-size:14px;"><strong>Location:</strong> ${escapeHtml(data.city)}, ${escapeHtml(data.country)}</p>

      <h2 style="margin-top:24px;font-size:14px;text-transform:uppercase;letter-spacing:1px;color:#087344;border-bottom:1px solid #E2E1D8;padding-bottom:6px;">Application Information</h2>
      <p style="margin:8px 0;font-size:14px;"><strong>Application Type:</strong> ${escapeHtml(data.applicationType)}</p>
      <div style="margin:12px 0;padding:12px 16px;background:#EFEEE5;border-left:3px solid #48C93F;">
        <p style="margin:0 0 6px;font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#62665F;font-weight:bold;">Selected Programs</p>
        <ul style="margin:0;padding-left:18px;">${programItems}</ul>
      </div>

      <p style="margin:12px 0 4px;font-size:14px;"><strong>Motivation:</strong></p>
      <p style="margin:0 0 12px;font-size:14px;color:#62665F;">${escapeHtml(data.motivation)}</p>

      <p style="margin:12px 0 4px;font-size:14px;"><strong>Skills and Experience:</strong></p>
      <p style="margin:0 0 12px;font-size:14px;color:#62665F;">${escapeHtml(data.skills)}</p>

      <p style="margin:12px 0 4px;font-size:14px;"><strong>Availability:</strong></p>
      <p style="margin:0 0 12px;font-size:14px;color:#62665F;">${escapeHtml(data.availability)}</p>

      ${
        data.additionalInfo
          ? `<p style="margin:12px 0 4px;font-size:14px;"><strong>Additional Information:</strong></p>
             <p style="margin:0 0 12px;font-size:14px;color:#62665F;">${escapeHtml(data.additionalInfo)}</p>`
          : ''
      }

      <div style="margin-top:24px;padding-top:16px;border-top:1px solid #E2E1D8;font-size:12px;color:#62665F;">
        <p style="margin:4px 0;"><strong>Submission Date:</strong> ${escapeHtml(data.submittedAt)}</p>
        <p style="margin:4px 0;"><strong>Application Reference:</strong> ${escapeHtml(data.reference)}</p>
      </div>
    </div>
  </div>`;
}

export function buildApplicantConfirmationEmail(data: {
  fullName: string;
  applicationType: string;
  programs: string[];
  reference: string;
}): string {
  return `
  <div style="background:#F7F6F0;padding:32px 16px;font-family:Arial,sans-serif;color:#183D2B;">
    <div style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #E2E1D8;padding:32px;">
      <p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#087344;font-weight:bold;">CLIMATE FOR HER</p>
      <h1 style="margin:8px 0 16px;font-size:22px;color:#183D2B;">Thank you for wanting to be part of Climate For Her.</h1>
      <p style="font-size:14px;line-height:1.6;color:#62665F;">
        Dear ${escapeHtml(data.fullName)},<br/><br/>
        Your ${escapeHtml(data.applicationType.toLowerCase())} application has been received. Our team will review your submission and get in touch if there is a suitable opportunity.
      </p>
      <div style="margin:20px 0;padding:12px 16px;background:#EFEEE5;border-left:3px solid #48C93F;">
        <p style="margin:0 0 6px;font-size:12px;text-transform:uppercase;color:#62665F;font-weight:bold;">Selected Programs</p>
        <p style="margin:0;font-size:14px;color:#183D2B;">${data.programs.map(escapeHtml).join(', ')}</p>
      </div>
      <p style="font-size:12px;color:#62665F;">Reference: <strong>${escapeHtml(data.reference)}</strong></p>
    </div>
  </div>`;
}

export function buildContactOrgEmail(data: {
  fullName: string;
  email: string;
  subject: string;
  reason: string;
  message: string;
  submittedAt: string;
  reference: string;
}): string {
  return `
  <div style="background:#F7F6F0;padding:32px 16px;font-family:Arial,sans-serif;color:#183D2B;">
    <div style="max-width:620px;margin:0 auto;background:#FFFFFF;border:1px solid #E2E1D8;padding:32px;">
      <p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#087344;font-weight:bold;">CLIMATE FOR HER</p>
      <h1 style="margin:8px 0 24px;font-size:24px;color:#183D2B;">New Contact Inquiry</h1>

      <p style="margin:8px 0;font-size:14px;"><strong>Name:</strong> ${escapeHtml(data.fullName)}</p>
      <p style="margin:8px 0;font-size:14px;"><strong>Email:</strong> ${escapeHtml(data.email)}</p>
      <p style="margin:8px 0;font-size:14px;"><strong>Subject:</strong> ${escapeHtml(data.subject)}</p>
      <p style="margin:8px 0;font-size:14px;"><strong>Inquiry Category:</strong> <span style="background:#EFEEE5;padding:2px 8px;border-left:3px solid #48C93F;font-weight:bold;">${escapeHtml(data.reason)}</span></p>

      <h2 style="margin-top:24px;font-size:14px;text-transform:uppercase;letter-spacing:1px;color:#087344;border-bottom:1px solid #E2E1D8;padding-bottom:6px;">Message</h2>
      <p style="margin:12px 0;font-size:14px;line-height:1.6;color:#62665F;">${escapeHtml(data.message).replace(/\n/g, '<br/>')}</p>

      <div style="margin-top:24px;padding-top:16px;border-top:1px solid #E2E1D8;font-size:12px;color:#62665F;">
        <p style="margin:4px 0;"><strong>Submission Date:</strong> ${escapeHtml(data.submittedAt)}</p>
        <p style="margin:4px 0;"><strong>Contact Reference:</strong> ${escapeHtml(data.reference)}</p>
      </div>
    </div>
  </div>`;
}
