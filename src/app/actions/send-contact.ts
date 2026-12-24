// /app/actions/send-contact.ts
'use server';

import type { ContactFormValues } from '@/lib/contact-schema';
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';
import { headers } from 'next/headers';
import { Resend } from 'resend';
import { contactFormSchema } from '@/lib/contact-schema';

const FALLBACK = 'Please email work.idarshan18@gmail.com directly.';

// 1 request every 10 minutes. Null when Upstash is not configured.
const ratelimit = process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
  ? new Ratelimit({
      redis: new Redis({
        url: process.env.UPSTASH_REDIS_REST_URL,
        token: process.env.UPSTASH_REDIS_REST_TOKEN,
      }),
      limiter: Ratelimit.fixedWindow(1, '600 s'),
    })
  : null;

export async function sendContact(values: ContactFormValues) {
  const parsed = contactFormSchema.safeParse(values);
  if (!parsed.success) {
    return { success: false, rateLimited: false, message: parsed.error.issues[0]?.message ?? 'Invalid form data.' };
  }
  const { name, email, message, reason } = parsed.data;

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('[SendContactError] RESEND_API_KEY is not set.');
    return { success: false, rateLimited: false, message: `The contact form is not configured. ${FALLBACK}` };
  }

  // Set by Vercel; never trust an IP sent by the client.
  const identifier = (await headers()).get('x-forwarded-for')?.split(',')[0]?.trim() || email;

  // Fails open: a broken or archived Upstash database must not take the contact form down.
  try {
    if (!ratelimit) {
      console.warn('[SendContact] Upstash is not configured; rate limiting is off.');
    } else if (!(await ratelimit.limit(identifier)).success) {
      return {
        success: false,
        rateLimited: true,
        message: 'Rate limit exceeded. Please wait 10 minutes before trying again.',
      };
    }
  } catch (err) {
    console.error('[SendContact] Rate limit check failed:', err);
  }

  try {
    // The Resend SDK reports API failures in `error` instead of throwing.
    const { error } = await new Resend(apiKey).emails.send({
      from: 'Darshan Patel <mail@idarshan18.com>',
      to: ['work.idarshan18@gmail.com'],
      subject: `📬 New Contact Message from ${name}`,
      replyTo: email,
      html: generateContactHtml({ name, email, message, reason }),
    });
    if (error) {
      throw new Error(`${error.name}: ${error.message}`);
    }

    return { success: true, rateLimited: false };
  } catch (err) {
    console.error('[SendContactError]', err);
    // A failed send should not use up the visitor's one attempt.
    await ratelimit?.resetUsedTokens(identifier).catch(() => {});
    return {
      success: false,
      rateLimited: false,
      message: `Something went wrong while sending your message. ${FALLBACK}`,
    };
  }
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
}

function generateContactHtml({
  name,
  email,
  message,
  reason,
}: {
  name: string;
  email: string;
  message: string;
  reason?: string;
}) {
  const [safeName, safeEmail, safeReason, safeMessage] = [name, email, reason || 'Not specified', message].map(escapeHtml);

  return `
    <div style="font-family: sans-serif; line-height: 1.5; padding: 16px;">
      <h2>📬 New Contact Message</h2>
      <p><strong>Name:</strong> ${safeName}</p>
      <p><strong>Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
      <p><strong>Reason:</strong> ${safeReason}</p>
      <hr />
      <p><strong>Message:</strong></p>
      <p style="white-space: pre-line; background: #f9f9f9; padding: 12px; border-left: 4px solid #ccc;">
        ${safeMessage}
      </p>
    </div>
  `;
}
