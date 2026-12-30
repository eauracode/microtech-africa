import { markPaid, markUnpaid, refFrom } from "@/lib/applications";
import { verifyWebhook } from "@/lib/bachs";
import { getApplication } from "@/lib/sheets";

/*
 * Bachs webhook endpoint: register https://<site>/api/bachs/webhook in the Bachs Developer Portal
 * for checkout.completed, checkout.expired, collection.succeeded, collection.failed and
 * collection.underpaid. Delivery is at least once and unordered; every handler below is safe to
 * repeat, and a paid application is never moved back to another status.
 */

const PAID_COLLECTION = new Set(["SUCCEEDED", "ACCEPTED", "OVERPAID"]);

const str = (v: unknown) => (typeof v === "string" && v ? v : undefined);

export async function POST(req: Request) {
  const secret = process.env.BACHS_WEBHOOK_SECRET;
  if (!secret) {
    console.error("[bachs webhook] BACHS_WEBHOOK_SECRET is not set");
    return new Response("Not configured", { status: 503 });
  }

  const raw = await req.text();
  const event = verifyWebhook(raw, req.headers.get("x-bachs-signature-v2"), secret);
  if (!event) return new Response("Invalid signature", { status: 400 });

  const d = event.data ?? {};
  const ref = refFrom(d.metadata, d.reference);
  if (!ref) return Response.json({ received: true, ignored: "not an application payment" });

  try {
    switch (event.type) {
      case "collection.succeeded": {
        if (!PAID_COLLECTION.has(String(d.status ?? "").toUpperCase())) break;
        await markPaid(ref, {
          checkoutId: str(d.checkout_id),
          chargeId: str(d.charge_id),
          amount: d.amount ? `${d.amount} ${d.currency ?? ""}`.trim() : undefined,
          eventId: event.id,
          paidAt: event.created_at,
        });
        break;
      }
      case "checkout.completed": {
        if (d.payment_status !== "paid") break;
        const charge = (d.charge ?? {}) as Record<string, unknown>;
        await markPaid(ref, {
          checkoutId: str(d.checkout_id),
          chargeId: str(charge.id),
          amount: d.amount ? `${d.amount} ${d.currency ?? ""}`.trim() : undefined,
          eventId: event.id,
          paidAt: str(d.completed_at) || event.created_at,
        });
        break;
      }
      case "collection.failed":
        await markUnpaid(ref, "Failed", event.id);
        break;
      case "collection.underpaid":
        await markUnpaid(ref, "Underpaid", event.id);
        break;
      case "checkout.expired": {
        // Only the latest checkout counts: an old one expiring after a retry changes nothing.
        const row = await getApplication(ref);
        if (row && row["Checkout ID"] === d.checkout_id) await markUnpaid(ref, "Expired", event.id);
        break;
      }
      default:
        break;
    }
  } catch (err) {
    // A 5xx makes Bachs retry the delivery later.
    console.error("[bachs webhook] failed to process", event.type, event.id, err);
    return new Response("Temporary failure", { status: 500 });
  }

  return Response.json({ received: true });
}
