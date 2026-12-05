import { NextResponse } from 'next/server';
import { z } from 'zod';
import { antiSpamSchema, contactSchema, MIN_FILL_MS } from '@/lib/contact-schema';
import { rateLimit } from '@/lib/rate-limit';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const typeLabels: Record<string, string> = {
  web: 'Web Application',
  erp: 'ERP System',
  pos: 'POS System',
  ecommerce: 'E-commerce',
  mobile: 'Mobile Application',
  automation: 'Automation',
  custom: 'Custom Software',
  other: 'Other',
};

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

function clientIp(req: Request) {
  return req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || req.headers.get('x-real-ip') || 'unknown';
}

/**
 * POST /api/contact
 * 400 invalid payload (with field errors) · 429 rate limited · 503 email service not configured
 * 502 provider rejected the message · 200 only after Resend returns 2xx.
 */
export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid_json' }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'validation', fields: z.flattenError(parsed.error).fieldErrors }, { status: 400 });
  }

  const spam = antiSpamSchema.safeParse(body);
  if (!spam.success) {
    // Honeypot filled or missing timing data. Do not tell bots which check failed.
    return NextResponse.json({ ok: false, error: 'rejected' }, { status: 400 });
  }
  if (Date.now() - spam.data.startedAt < MIN_FILL_MS) {
    return NextResponse.json({ ok: false, error: 'too_fast' }, { status: 400 });
  }

  const limit = rateLimit(clientIp(req));
  if (!limit.ok) {
    return NextResponse.json({ ok: false, error: 'rate_limited' }, { status: 429, headers: { 'Retry-After': String(limit.retryAfter) } });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    // Honest failure: the UI tells the visitor the message was not sent and offers mailto.
    return NextResponse.json({ ok: false, error: 'email_not_configured' }, { status: 503 });
  }

  const { name, email, projectType, budget, details } = parsed.data;
  const locale = typeof (body as { locale?: unknown }).locale === 'string' ? (body as { locale: string }).locale.slice(0, 5) : 'en';
  const rows: [string, string][] = [
    ['Name', name],
    ['Email', email],
    ['Project type', typeLabels[projectType] ?? projectType],
    ['Budget', budget || 'Not specified'],
    ['Site language', locale],
  ];
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\n${details}`;
  const html = `<table style="font-family:system-ui,sans-serif;font-size:14px;border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="padding:4px 16px 4px 0;color:#666">${k}</td><td style="padding:4px 0">${escapeHtml(v)}</td></tr>`)
    .join('')}</table><p style="font-family:system-ui,sans-serif;font-size:14px;white-space:pre-wrap;line-height:1.6">${escapeHtml(details)}</p>`;

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: to.split(',').map((s) => s.trim()),
        reply_to: email,
        subject: `New project inquiry: ${typeLabels[projectType] ?? projectType} from ${name}`,
        text,
        html,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error('[contact] Resend error', res.status, await res.text().catch(() => ''));
      return NextResponse.json({ ok: false, error: 'provider_error' }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[contact] Resend request failed', err);
    return NextResponse.json({ ok: false, error: 'provider_unreachable' }, { status: 502 });
  }
}

export function GET() {
  return NextResponse.json({ ok: false, error: 'method_not_allowed' }, { status: 405, headers: { Allow: 'POST' } });
}
