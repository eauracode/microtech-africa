import { createHmac, timingSafeEqual } from "node:crypto";

/*
 * Minimal Bachs client (https://docs.bachs.io) using fetch, server-side only.
 *
 * BACHS_SECRET_KEY      sk_sandbox_… or sk_live_…
 * BACHS_API_BASE        https://sandbox-api.bachs.io (default) or https://api.bachs.io
 * BACHS_WEBHOOK_SECRET  signing secret of the webhook endpoint (Developer Portal > Webhooks)
 */

const base = () => (process.env.BACHS_API_BASE || "https://sandbox-api.bachs.io").replace(/\/+$/, "");

export function bachsConfigured() {
  return Boolean(process.env.BACHS_SECRET_KEY);
}

export class BachsError extends Error {
  constructor(
    message: string,
    public status: number,
    public code?: string,
  ) {
    super(message);
  }
}

async function call<T>(path: string, init: RequestInit & { idempotencyKey?: string } = {}): Promise<T> {
  const key = process.env.BACHS_SECRET_KEY;
  if (!key) throw new BachsError("BACHS_SECRET_KEY is not set", 0, "NOT_CONFIGURED");
  const { idempotencyKey, headers, ...rest } = init;
  const res = await fetch(`${base()}${path}`, {
    ...rest,
    cache: "no-store",
    signal: AbortSignal.timeout(20000),
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}),
      ...headers,
    },
  });
  const text = await res.text();
  let body: unknown = null;
  try {
    body = text ? JSON.parse(text) : null;
  } catch {
    /* non-JSON error page */
  }
  if (!res.ok) {
    const b = (body ?? {}) as { detail?: string; error_code?: string };
    throw new BachsError(b.detail || `Bachs responded ${res.status}`, res.status, b.error_code);
  }
  return body as T;
}

export type CheckoutStatus = "open" | "completed" | "expired" | "cancelled";

export type CreatedCheckout = {
  checkout_id: string;
  checkout_url: string;
  status: CheckoutStatus;
  expires_at: string;
  reference: string | null;
};

export type Checkout = {
  checkout_id: string;
  status: CheckoutStatus;
  payment_status?: string | null;
  amount?: string | null;
  currency?: string | null;
  reference?: string | null;
  charge?: { payment_id?: string; id?: string; status?: string; amount?: string; currency?: string } | null;
  customer?: { id?: string; email?: string; name?: string } | null;
  customer_details?: { email?: string; name?: string } | null;
  metadata?: Record<string, string> | null;
  completed_at?: string | null;
};

export function createCheckout(input: {
  amountNgn: number;
  reference: string;
  customer: { email: string; name: string; phone_number?: string };
  successUrl: string;
  cancelUrl: string;
  metadata: Record<string, string>;
}) {
  return call<CreatedCheckout>("/v1/checkout-sessions", {
    method: "POST",
    idempotencyKey: input.reference,
    body: JSON.stringify({
      pricing: { currency: "NGN", amount: input.amountNgn.toFixed(2) },
      customer: input.customer,
      reference: input.reference,
      metadata: input.metadata,
      success_url: input.successUrl,
      cancel_url: input.cancelUrl,
      payment_method_types: ["NGN_CARD", "NGN_BANK_TRANSFER"],
      expires_in_minutes: 60,
    }),
  });
}

export function getCheckout(checkoutId: string) {
  return call<Checkout>(`/v1/checkout-sessions/${encodeURIComponent(checkoutId)}`, { method: "GET" });
}

export type BachsEvent = {
  id: string;
  type: string;
  created_at: string;
  data: Record<string, unknown>;
};

/**
 * Verify X-Bachs-Signature-V2 ("t=<unix>,v1=<hex>[,v1=<hex>]"): HMAC-SHA256 of "<t>.<raw body>"
 * with the endpoint secret, within 300 seconds. Returns the parsed event, or null if invalid.
 */
export function verifyWebhook(rawBody: string, header: string | null, secret: string, toleranceSeconds = 300): BachsEvent | null {
  if (!header || !secret) return null;
  let t = "";
  const sigs: string[] = [];
  for (const part of header.split(",")) {
    const [k, v] = part.trim().split("=", 2);
    if (k === "t") t = v ?? "";
    else if (k === "v1" && v) sigs.push(v);
  }
  const ts = Number(t);
  if (!t || !Number.isFinite(ts) || !sigs.length) return null;
  if (Math.abs(Date.now() / 1000 - ts) > toleranceSeconds) return null;

  const expected = Buffer.from(createHmac("sha256", secret).update(`${t}.${rawBody}`).digest("hex"), "utf8");
  const ok = sigs.some((s) => {
    const got = Buffer.from(s, "utf8");
    return got.length === expected.length && timingSafeEqual(got, expected);
  });
  if (!ok) return null;
  try {
    const evt = JSON.parse(rawBody) as BachsEvent;
    return evt && typeof evt.id === "string" && typeof evt.type === "string" ? evt : null;
  } catch {
    return null;
  }
}
