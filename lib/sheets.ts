/*
 * Applications Google Sheet, written through the Apps Script web app in scripts/apps-script/Code.gs.
 *
 * SHEET_WEBHOOK_URL     the web app's /exec URL
 * SHEET_WEBHOOK_SECRET  same value as the script property SHARED_SECRET
 */

export type ApplicationRow = Partial<
  Record<
    | "Submitted at"
    | "Ref"
    | "Full name"
    | "Email"
    | "Phone"
    | "Location"
    | "Age"
    | "Track"
    | "Laptop"
    | "Experience"
    | "Terms agreed"
    | "Payment status"
    | "Checkout ID"
    | "Charge ID"
    | "Amount"
    | "Paid at"
    | "Last event ID"
    | "Updated at",
    string
  >
>;

export type PaymentStatus = "Pending payment" | "Paid" | "Failed" | "Underpaid" | "Expired";

export function sheetConfigured() {
  return Boolean(process.env.SHEET_WEBHOOK_URL && process.env.SHEET_WEBHOOK_SECRET);
}

async function post<T extends { ok: boolean; error?: string }>(payload: Record<string, unknown>): Promise<T> {
  const url = process.env.SHEET_WEBHOOK_URL;
  const secret = process.env.SHEET_WEBHOOK_SECRET;
  if (!url || !secret) throw new Error("The applications Sheet is not configured (SHEET_WEBHOOK_URL / SHEET_WEBHOOK_SECRET).");
  // Apps Script answers POST with a redirect to the result; fetch follows it.
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ ...payload, secret }),
    cache: "no-store",
    redirect: "follow",
    signal: AbortSignal.timeout(25000),
  });
  if (!res.ok) throw new Error(`Sheet web app responded ${res.status}`);
  const body = (await res.json()) as T;
  if (!body.ok && body.error !== "not-found") throw new Error(`Sheet web app error: ${body.error}`);
  return body;
}

export async function appendApplication(row: ApplicationRow) {
  await post({ action: "append", row });
}

/** Update a row by Ref. With unlessStatus, the update is skipped (atomically) if the row already has that status. */
export async function updateApplication(ref: string, fields: ApplicationRow, unlessStatus?: PaymentStatus) {
  const r = await post<{ ok: boolean; error?: string; updated?: boolean }>({ action: "update", ref, fields, unlessStatus });
  return { found: r.ok, updated: Boolean(r.updated) };
}

export async function getApplication(ref: string): Promise<ApplicationRow | null> {
  const r = await post<{ ok: boolean; error?: string; row?: ApplicationRow }>({ action: "get", ref });
  return r.ok && r.row ? r.row : null;
}
