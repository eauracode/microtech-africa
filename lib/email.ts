import { Resend } from "resend";

/*
 * Outgoing email through Resend. Plain-text messages only, so nothing a visitor types can
 * inject markup into an email.
 *
 * RESEND_API_KEY  API key from resend.com
 * CONTACT_FROM    verified sender, e.g. "MicroTech Africa <website@microtechafrica.com>".
 *                 Until the domain is verified in Resend, "onboarding@resend.dev" works but
 *                 only delivers to the Resend account owner's own address.
 */

export type SendResult = { ok: true } | { ok: false; reason: "not-configured" | "failed" };

let client: Resend | null = null;

export function emailConfigured() {
  return Boolean(process.env.RESEND_API_KEY);
}

export async function sendEmail(msg: { to: string | string[]; subject: string; text: string; replyTo?: string }): Promise<SendResult> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return { ok: false, reason: "not-configured" };
  client ??= new Resend(key);
  try {
    const { error } = await client.emails.send({
      from: process.env.CONTACT_FROM || "MicroTech Africa <onboarding@resend.dev>",
      to: msg.to,
      subject: msg.subject,
      text: msg.text,
      ...(msg.replyTo ? { replyTo: msg.replyTo } : {}),
    });
    if (error) {
      console.error("[email] Resend rejected the message:", error.name, error.message);
      return { ok: false, reason: "failed" };
    }
    return { ok: true };
  } catch (err) {
    console.error("[email] Resend request failed:", err);
    return { ok: false, reason: "failed" };
  }
}

/** Light email check: one @, a dot in the domain, no spaces. The real test is the email arriving. */
export function isEmail(v: string) {
  return v.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

/** Collapse whitespace and cap the length of a single-line field. */
export function clean(v: FormDataEntryValue | null, max: number) {
  return String(v ?? "")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

/** Keep line breaks (for messages), strip other control characters, cap the length. */
export function cleanMultiline(v: FormDataEntryValue | null, max: number) {
  return String(v ?? "")
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, "")
    .trim()
    .slice(0, max);
}
