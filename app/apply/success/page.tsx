import type { Metadata } from "next";
import Link from "next/link";
import { after } from "next/server";
import { AdireStrip } from "@/components/adire";
import { AutoRefresh } from "@/components/auto-refresh";
import { ButtonLink, DateList, H1, H2, PAD, SPLIT } from "@/components/blocks";
import { Img } from "@/components/img";
import { markPaid, refFrom } from "@/lib/applications";
import { getCheckout, type Checkout } from "@/lib/bachs";
import { APPLICATION_FEE_LABEL, APPLY_URL, COHORT, CONTACT, KEY_DATES, LIME, SOCIAL_LINKS, SUN } from "@/lib/site-data";

export const metadata: Metadata = { title: "Application received", robots: { index: false } };

type View = "received" | "confirming" | "stopped" | "unknown";

export default async function ApplySuccessPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const checkoutId = typeof sp.checkout_id === "string" && /^chk_[A-Za-z0-9_-]{4,64}$/.test(sp.checkout_id) ? sp.checkout_id : null;

  // Never trust the query string: ask Bachs what happened to this checkout.
  let checkout: Checkout | null = null;
  if (checkoutId) {
    try {
      checkout = await getCheckout(checkoutId);
    } catch (err) {
      console.error("[apply/success] could not look up checkout", checkoutId, err);
    }
  }

  const ref = checkout ? refFrom(checkout.metadata, checkout.reference) : null;
  const view: View = !checkout || !ref
    ? "unknown"
    : checkout.status === "completed"
      ? "received"
      : checkout.status === "open"
        ? "confirming"
        : "stopped";

  // The webhook is the main record of payment; this is a back-up in case it is slow or missing.
  // markPaid only acts once, so running it here as well is safe.
  if (view === "received" && checkout && ref) {
    const c = checkout;
    after(async () => {
      try {
        await markPaid(ref, {
          checkoutId: c.checkout_id,
          chargeId: c.charge?.id || c.charge?.payment_id,
          amount: c.amount ? `${c.amount} ${c.currency ?? ""}`.trim() : undefined,
          paidAt: c.completed_at || undefined,
        });
      } catch (err) {
        console.error("[apply/success] could not record payment for", ref, err);
      }
    });
  }

  const firstName = (checkout?.customer_details?.name || checkout?.customer?.name || "").split(" ")[0];
  const instagram = SOCIAL_LINKS.find((s) => s.platform === "Instagram")!.href;

  return (
    <>
      <section style={{ ...SPLIT, background: view === "received" ? LIME : SUN, color: "#101A4A" }}>
        <div
          role="status"
          style={{ padding: PAD, boxSizing: "border-box", minHeight: "520px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "36px" }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
            {view === "received" || view === "confirming" ? (
              <p
                style={{
                  margin: 0,
                  display: "inline-flex",
                  alignSelf: "flex-start",
                  alignItems: "center",
                  gap: "10px",
                  background: "#101A4A",
                  color: "#FFFFFF",
                  fontWeight: 700,
                  padding: "8px 14px",
                }}
              >
                {view === "received" ? (
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20">
                    <path d="M3 10.5l4.5 4.5L17 5.5" fill="none" stroke="#7BE04F" strokeWidth="3.5" />
                  </svg>
                ) : (
                  <svg className="spin" aria-hidden="true" width="20" height="20" viewBox="0 0 20 20">
                    <circle cx="10" cy="10" r="7.5" fill="none" stroke="#5F6795" strokeWidth="3" />
                    <path d="M10 2.5a7.5 7.5 0 0 1 7.5 7.5" fill="none" stroke="#FFC93C" strokeWidth="3" />
                  </svg>
                )}
                {view === "received" ? "Payment received" : "Confirming your payment"}
              </p>
            ) : null}

            {view === "received" && (
              <>
                <h1 style={H1}>You&apos;re in the running</h1>
                <p style={{ margin: 0, maxWidth: "46ch", fontSize: "20px", lineHeight: 1.45 }}>
                  Thanks{firstName ? `, ${firstName}` : ""}. Your {APPLICATION_FEE_LABEL} commitment fee is confirmed and your {COHORT} application is complete.
                  A receipt is on its way to your email.
                </p>
              </>
            )}
            {view === "confirming" && (
              <>
                <h1 style={H1}>Almost there</h1>
                <p style={{ margin: 0, maxWidth: "46ch", fontSize: "20px", lineHeight: 1.45 }}>
                  Your payment is being confirmed. This usually takes a minute for bank transfers. We&apos;ll email you the moment it clears, so you can safely
                  close this page.
                </p>
                <AutoRefresh />
              </>
            )}
            {view === "stopped" && (
              <>
                <h1 style={H1}>Payment not completed</h1>
                <p style={{ margin: 0, maxWidth: "46ch", fontSize: "20px", lineHeight: 1.45 }}>
                  This checkout closed before the payment went through. No money has been taken, and your application is saved.
                </p>
                <ButtonLink href={`/apply/cancelled?ref=${ref}`}>Try payment again</ButtonLink>
              </>
            )}
            {view === "unknown" && (
              <>
                <h1 style={H1}>We&apos;re checking your payment</h1>
                <p style={{ margin: 0, maxWidth: "46ch", fontSize: "20px", lineHeight: 1.45 }}>
                  We couldn&apos;t look up this payment just now. If you paid, you&apos;ll get a receipt by email. If nothing arrives within an hour, email{" "}
                  <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> and we&apos;ll sort it out.
                </p>
                <ButtonLink href={APPLY_URL}>Back to the application</ButtonLink>
              </>
            )}
          </div>
          {ref && view !== "stopped" ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", borderTop: "4px solid #101A4A", paddingTop: "16px" }}>
              <span style={{ fontSize: "17px" }}>Your application reference</span>
              <strong style={{ fontSize: "clamp(30px, 3.2vw, 46px)", lineHeight: 1, fontWeight: 800, letterSpacing: "-0.02em" }}>{ref}</strong>
              <span style={{ fontSize: "16px" }}>Keep it handy if you contact us about your application.</span>
            </div>
          ) : null}
        </div>
        <Img
          name="hero-fist"
          alt="A smiling young Nigerian man raising his fist in celebration"
          eager
          style={{ width: "100%", height: "100%", objectFit: "cover", minHeight: "380px", maxHeight: "680px" }}
        />
      </section>

      {view === "received" || view === "confirming" ? (
        <section style={{ padding: "clamp(64px, 7vw, 104px) clamp(20px, 2.2vw, 32px)" }}>
          <h2 style={H2}>What happens next</h2>
          <DateList
            animate={false}
            items={[{ date: "Today", what: "Check your inbox for your receipt", note: "Not there? Look in spam or promotions." }, ...KEY_DATES.slice(1)]}
          />
        </section>
      ) : null}

      <AdireStrip variant="b" height={72} drift={false} />

      <section
        style={{
          background: "#1B2472",
          color: "#FFFFFF",
          padding: "clamp(48px, 6vw, 88px) clamp(20px, 2.2vw, 32px)",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "28px 48px",
        }}
      >
        <div style={{ flex: "1 1 520px" }}>
          <h2 style={{ ...H2, fontSize: "clamp(32px, 4vw, 58px)", lineHeight: 1 }}>Meet your cohort before day one</h2>
          <p style={{ margin: "16px 0 0", maxWidth: "52ch", fontSize: "19px", color: "#DCE1FF" }}>
            Follow MicroTech Africa for cohort updates, tips from tutors and stories from past graduates.
          </p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
          <a
            className="b"
            href={instagram}
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: "inline-block", background: "#FFC93C", color: "#101A4A", fontWeight: 700, fontSize: "19px", textDecoration: "none", padding: "16px 26px" }}
          >
            Follow on Instagram
          </a>
          <Link
            className="b"
            href="/training-tracks"
            style={{ display: "inline-block", background: "#FFFFFF", color: "#101A4A", fontWeight: 700, fontSize: "19px", textDecoration: "none", padding: "16px 26px" }}
          >
            Explore your track
          </Link>
        </div>
      </section>
    </>
  );
}
