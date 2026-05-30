import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { contactFormSchema } from '@/lib/validations';

// In-memory rate limiter — best-effort within a single serverless instance lifetime
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 3;
const RATE_WINDOW_MS = 60 * 60 * 1000; // 1 hour

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT) return false;
  entry.count++;
  return true;
}

function getClientIp(request: NextRequest): string {
  return request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function buildEmailHtml(data: {
  namaLengkap: string;
  namaPerusahaan: string;
  email: string;
  nomorWhatsApp: string;
  kebutuhanSingkat: string;
}): string {
  const e = (s: string) => escapeHtml(s);
  return `<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Permintaan Konsultasi Baru</title></head>
<body style="font-family:system-ui,sans-serif;max-width:600px;margin:0 auto;padding:24px;color:#374151;">
  <h2 style="color:#1E3A6F;border-bottom:2px solid #1E3A6F;padding-bottom:12px;margin-top:0;">
    Permintaan Konsultasi Baru
  </h2>
  <table style="width:100%;border-collapse:collapse;margin-top:16px;">
    <tr>
      <td style="padding:8px 0;font-weight:600;width:180px;color:#1E3A6F;vertical-align:top;">Nama Lengkap</td>
      <td style="padding:8px 0;">${e(data.namaLengkap)}</td>
    </tr>
    <tr>
      <td style="padding:8px 0;font-weight:600;color:#1E3A6F;vertical-align:top;">Nama Perusahaan</td>
      <td style="padding:8px 0;">${e(data.namaPerusahaan)}</td>
    </tr>
    <tr>
      <td style="padding:8px 0;font-weight:600;color:#1E3A6F;vertical-align:top;">Email</td>
      <td style="padding:8px 0;"><a href="mailto:${e(data.email)}" style="color:#3D5A8A;">${e(data.email)}</a></td>
    </tr>
    <tr>
      <td style="padding:8px 0;font-weight:600;color:#1E3A6F;vertical-align:top;">Nomor WhatsApp</td>
      <td style="padding:8px 0;">${e(data.nomorWhatsApp)}</td>
    </tr>
  </table>
  <div style="margin-top:20px;padding:16px;background:#F0F4FA;border-radius:8px;">
    <p style="font-weight:600;color:#1E3A6F;margin:0 0 8px 0;">Kebutuhan Singkat:</p>
    <p style="margin:0;white-space:pre-wrap;">${e(data.kebutuhanSingkat)}</p>
  </div>
  <p style="margin-top:24px;font-size:12px;color:#6B7280;">
    Dikirim melalui form konsultasi di website Langkah Maju Konsultan.
  </p>
</body>
</html>`;
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: 'Terlalu banyak permintaan. Coba lagi dalam 1 jam.' },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Request tidak valid.' }, { status: 400 });
  }

  const result = contactFormSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json(
      { error: 'Data tidak valid.', details: result.error.flatten() },
      { status: 422 }
    );
  }

  const data = result.data;

  if (!process.env.RESEND_API_KEY) {
    console.log('[contact] RESEND_API_KEY tidak diset — email tidak dikirim. Data:', data);
    return NextResponse.json({ success: true });
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  try {
    await resend.emails.send({
      from: process.env.CONTACT_EMAIL_FROM ?? 'noreply@langkahmajukonsultan.id',
      to: process.env.CONTACT_EMAIL_TO ?? 'halo@langkahmaju.id',
      replyTo: data.email,
      subject: `Konsultasi dari ${data.namaLengkap} — ${data.namaPerusahaan}`,
      html: buildEmailHtml(data),
    });
  } catch (err) {
    console.error('[contact] Resend error:', err);
    return NextResponse.json(
      { error: 'Gagal mengirim email. Coba lagi atau hubungi kami via WhatsApp.' },
      { status: 502 }
    );
  }

  return NextResponse.json({ success: true });
}
