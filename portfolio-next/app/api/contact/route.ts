import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { checkRateLimit } from '@/lib/rateLimit';
import { sanitizeLine, sanitizeText, validate } from '@/lib/sanitize';

const MAX_BODY_BYTES = 8 * 1024; // 8 KB
const MIN_FILL_MS    = 4_000;    // 4 seconds — humans can't fill a form faster

const resend       = new Resend(process.env.RESEND_API_KEY);
const CONTACT_EMAIL = process.env.CONTACT_EMAIL!;

function getIP(req: NextRequest): string {
  return (
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    req.headers.get('x-real-ip') ??
    'unknown'
  );
}

export async function POST(req: NextRequest) {
  // 1. Content-type guard
  if (!req.headers.get('content-type')?.includes('application/json')) {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  // 2. Body size limit
  const contentLength = Number(req.headers.get('content-length') ?? 0);
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: 'Request too large.' }, { status: 413 });
  }

  // 3. IP rate limit — 3 submissions per IP per 15 minutes
  const ip = getIP(req);
  const { allowed, retryAfterSeconds } = checkRateLimit(ip);
  if (!allowed) {
    return NextResponse.json(
      { error: `Too many requests. Please try again in ${Math.ceil(retryAfterSeconds / 60)} minute(s).` },
      { status: 429, headers: { 'Retry-After': String(retryAfterSeconds) } }
    );
  }

  // 4. Parse body
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  // 5. Honeypot — must be empty string; bots fill it, humans don't see it
  if (typeof body.website !== 'string' || body.website !== '') {
    return NextResponse.json({ success: true }); // silent 200 to confuse bots
  }

  // 6. Minimum fill-time — reject instant bot submissions
  const loadedAt = Number(body.loadedAt ?? 0);
  if (!loadedAt || Date.now() - loadedAt < MIN_FILL_MS) {
    return NextResponse.json({ error: 'Submission too fast. Please try again.' }, { status: 400 });
  }

  // 7. Sanitize — single-line fields strip newlines; message preserves them
  const fields = {
    name:    sanitizeLine(String(body.name    ?? '')),
    email:   sanitizeLine(String(body.email   ?? '')),
    subject: sanitizeLine(String(body.subject ?? '')),
    message: sanitizeText(String(body.message ?? '')),
  };

  // 8. Server-side validation
  const { valid, error } = validate(fields);
  if (!valid) {
    return NextResponse.json({ error }, { status: 422 });
  }

  // 9. Build and send email via Resend
  //    from:    onboarding@resend.dev  — works on free tier, no custom domain needed
  //    to:      your personal Gmail    — set via CONTACT_EMAIL env var (never exposed to client)
  //    replyTo: visitor's email        — clicking Reply in Gmail goes directly to the sender
  const submittedAt = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
  const userAgent   = req.headers.get('user-agent') ?? 'Unknown';

  // Escape message for safe HTML rendering
  const safeMessage = fields.message
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\n/g, '<br>');

  const { error: sendError } = await resend.emails.send({
    from:    'Portfolio Contact <onboarding@resend.dev>',
    to:      CONTACT_EMAIL,
    replyTo: `${fields.name} <${fields.email}>`,
    subject: `[Portfolio] ${fields.subject} — from ${fields.name}`,
    html: `
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f1f5f9;font-family:Arial,Helvetica,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f1f5f9;padding:32px 16px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">

        <!-- Header -->
        <tr>
          <td style="background:linear-gradient(135deg,#0066CC,#6B48FF);padding:28px 32px;">
            <p style="margin:0;color:rgba(255,255,255,0.75);font-size:12px;letter-spacing:1px;text-transform:uppercase;">Portfolio Contact Form</p>
            <h1 style="margin:6px 0 0;color:#ffffff;font-size:22px;font-weight:700;">New Message Received</h1>
          </td>
        </tr>

        <!-- Body -->
        <tr>
          <td style="background:#ffffff;padding:32px;">

            <!-- Sender info -->
            <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;border:1px solid #e2e8f0;border-radius:8px;overflow:hidden;">
              <tr style="background:#f8fafc;">
                <td style="padding:12px 16px;color:#64748b;font-size:12px;font-weight:700;letter-spacing:0.5px;text-transform:uppercase;width:110px;">From</td>
                <td style="padding:12px 16px;color:#0f172a;font-size:14px;font-weight:600;">${fields.name}</td>
              </tr>
              <tr style="border-top:1px solid #e2e8f0;">
                <td style="padding:12px 16px;color:#64748b;font-size:12px;font-weight:700;letter-spacing:0.5px;text-transform:uppercase;">Reply To</td>
                <td style="padding:12px 16px;font-size:14px;">
                  <a href="mailto:${fields.email}" style="color:#0066CC;text-decoration:none;">${fields.email}</a>
                </td>
              </tr>
              <tr style="border-top:1px solid #e2e8f0;">
                <td style="padding:12px 16px;color:#64748b;font-size:12px;font-weight:700;letter-spacing:0.5px;text-transform:uppercase;">Subject</td>
                <td style="padding:12px 16px;color:#0f172a;font-size:14px;">${fields.subject}</td>
              </tr>
            </table>

            <!-- Message -->
            <p style="margin:0 0 8px;color:#64748b;font-size:12px;font-weight:700;letter-spacing:0.5px;text-transform:uppercase;">Message</p>
            <div style="background:#f8fafc;border:1px solid #e2e8f0;border-left:4px solid #0066CC;border-radius:0 8px 8px 0;padding:20px 24px;color:#0f172a;font-size:14px;line-height:1.8;">
              ${safeMessage}
            </div>

            <!-- Reply CTA -->
            <div style="margin-top:28px;text-align:center;">
              <a href="mailto:${fields.email}?subject=Re: ${encodeURIComponent(fields.subject)}"
                 style="display:inline-block;background:linear-gradient(135deg,#0066CC,#6B48FF);color:#ffffff;text-decoration:none;padding:12px 32px;border-radius:8px;font-size:14px;font-weight:700;">
                Reply to ${fields.name}
              </a>
            </div>

          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td style="background:#f8fafc;padding:20px 32px;border-top:1px solid #e2e8f0;">
            <p style="margin:0 0 4px;color:#94a3b8;font-size:11px;">Submitted: ${submittedAt} IST</p>
            <p style="margin:0 0 4px;color:#94a3b8;font-size:11px;">IP: ${ip}</p>
            <p style="margin:0;color:#94a3b8;font-size:11px;word-break:break-all;">UA: ${userAgent}</p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`,
  });

  if (sendError) {
    console.error('[contact/route] Resend error:', sendError);
    return NextResponse.json(
      { error: 'Failed to send message. Please try again later.' },
      { status: 500 }
    );
  }

  return NextResponse.json({ success: true });
}

export function GET()    { return NextResponse.json({ error: 'Method not allowed.' }, { status: 405 }); }
export function PUT()    { return NextResponse.json({ error: 'Method not allowed.' }, { status: 405 }); }
export function DELETE() { return NextResponse.json({ error: 'Method not allowed.' }, { status: 405 }); }
