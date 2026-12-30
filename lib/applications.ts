import { randomBytes } from "node:crypto";
import { headers } from "next/headers";
import { createCheckout } from "@/lib/bachs";
import { sendEmail } from "@/lib/email";
import { getApplication, updateApplication, type PaymentStatus } from "@/lib/sheets";
import { APPLICATION_FEE_LABEL, APPLICATION_FEE_NGN, CONTACT, COHORT, KEY_DATES } from "@/lib/site-data";

// Crockford-style alphabet: no I, L, O, U, so references read clearly over the phone.
const ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
const PREFIX = "MTA-C7-";
const REF_RE = /^MTA-C7-[0-9A-HJKMNP-TV-Z]{6}$/;

export function newRef() {
  const bytes = randomBytes(6);
  let s = "";
  for (const b of bytes) s += ALPHABET[b % 32];
  return PREFIX + s;
}

export const isRef = (v: unknown): v is string => typeof v === "string" && REF_RE.test(v);

/** Application ref from a checkout's metadata or reference (retries use "<ref>-<suffix>" references). */
export function refFrom(metadata: unknown, reference: unknown): string | null {
  const m = metadata && typeof metadata === "object" ? (metadata as Record<string, unknown>).application_ref : undefined;
  if (isRef(m)) return m;
  if (typeof reference === "string" && isRef(reference.slice(0, PREFIX.length + 6))) return reference.slice(0, PREFIX.length + 6);
  return null;
}

/** Public origin for Bachs redirects: NEXT_PUBLIC_SITE_URL, else the host of this request. */
export async function siteOrigin() {
  const env = process.env.NEXT_PUBLIC_SITE_URL;
  if (env) return env.replace(/\/+$/, "");
  const h = await headers();
  const host = h.get("x-forwarded-host") || h.get("host") || "localhost:3000";
  const proto = h.get("x-forwarded-proto") || (host.startsWith("localhost") ? "http" : "https");
  return `${proto}://${host}`;
}

/** Create a Bachs checkout for an application and record its id on the row. */
export async function startCheckout(app: { ref: string; email: string; name: string; phone?: string; track: string }, retry = false) {
  const origin = await siteOrigin();
  // References must be unique per Bachs account, so retries get a suffix; metadata keeps the real ref.
  const reference = retry ? `${app.ref}-${randomBytes(3).toString("hex").toUpperCase()}` : app.ref;
  const checkout = await createCheckout({
    amountNgn: APPLICATION_FEE_NGN,
    reference,
    customer: { email: app.email, name: app.name, ...(app.phone ? { phone_number: app.phone } : {}) },
    successUrl: `${origin}/apply/success`,
    cancelUrl: `${origin}/apply/cancelled?ref=${encodeURIComponent(app.ref)}`,
    metadata: { application_ref: app.ref, track: app.track, cohort: COHORT },
  });
  await updateApplication(app.ref, { "Checkout ID": checkout.checkout_id, "Payment status": "Pending payment" }, "Paid");
  return checkout;
}

/**
 * Record a confirmed payment. Safe to call more than once and from several places (webhook,
 * success page): only the first call changes the row and sends the emails.
 */
export async function markPaid(ref: string, info: { checkoutId?: string; chargeId?: string; amount?: string; eventId?: string; paidAt?: string }) {
  const { found, updated } = await updateApplication(
    ref,
    {
      "Payment status": "Paid",
      ...(info.checkoutId ? { "Checkout ID": info.checkoutId } : {}),
      ...(info.chargeId ? { "Charge ID": info.chargeId } : {}),
      ...(info.amount ? { Amount: info.amount } : {}),
      ...(info.eventId ? { "Last event ID": info.eventId } : {}),
      "Paid at": info.paidAt || new Date().toISOString(),
    },
    "Paid",
  );
  if (!found || !updated) return { found, updated };

  const row = await getApplication(ref);
  if (row?.Email) {
    const first = (row["Full name"] || "").split(" ")[0] || "there";
    const dates = KEY_DATES.slice(1)
      .map((d) => `- ${d.date}: ${d.what}`)
      .join("\n");
    await sendEmail({
      to: row.Email,
      replyTo: CONTACT.email,
      subject: `You're in the running: ${COHORT} application ${ref}`,
      text: `Hi ${first},

Thanks for applying to MicroTech Africa ${COHORT}. Your ${APPLICATION_FEE_LABEL} commitment fee is confirmed and your application is complete.

Application reference: ${ref}
Track: ${row.Track || "-"}

What happens next:
${dates}

Questions? Reply to this email or call ${CONTACT.phones[0]}.

MicroTech Africa`,
    });
  }
  await sendEmail({
    to: CONTACT.email,
    subject: `Payment received: ${ref} (${row?.["Full name"] || "applicant"})`,
    text: `${row?.["Full name"] || "An applicant"} paid the ${APPLICATION_FEE_LABEL} commitment fee.

Ref: ${ref}
Track: ${row?.Track || "-"}
Email: ${row?.Email || "-"}
Phone: ${row?.Phone || "-"}
Amount: ${info.amount || "-"}
Checkout: ${info.checkoutId || "-"}`,
  });
  return { found, updated };
}

/** Record a failed, underpaid or expired payment, unless the application is already paid. */
export async function markUnpaid(ref: string, status: Exclude<PaymentStatus, "Paid" | "Pending payment">, eventId?: string) {
  return updateApplication(ref, { "Payment status": status, ...(eventId ? { "Last event ID": eventId } : {}) }, "Paid");
}
