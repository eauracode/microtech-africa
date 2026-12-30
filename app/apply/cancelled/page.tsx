import type { Metadata } from "next";
import { AdireStrip } from "@/components/adire";
import { ButtonLink, H1, PAD, SPLIT } from "@/components/blocks";
import { Img } from "@/components/img";
import { RetryPayment } from "@/components/retry-payment";
import { isRef } from "@/lib/applications";
import { APPLICATION_FEE_LABEL, APPLY_URL, CONTACT, SUN } from "@/lib/site-data";

export const metadata: Metadata = { title: "Payment not completed", robots: { index: false } };

const REASONS = [
  { title: "The card was declined", text: "Try another card, or pay by bank transfer instead." },
  { title: "The checkout timed out", text: "Each checkout stays open for an hour. Starting again gives you a fresh one." },
  { title: "You closed the payment page", text: "That's fine. Use the button above whenever you're ready." },
];

export default async function ApplyCancelledPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const ref = isRef(sp.ref) ? sp.ref : null;

  return (
    <>
      <section style={{ ...SPLIT, background: SUN, color: "#101A4A" }}>
        <div style={{ padding: PAD, boxSizing: "border-box", minHeight: "520px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "36px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
            <h1 style={H1}>Payment not completed</h1>
            <p style={{ margin: 0, maxWidth: "46ch", fontSize: "20px", lineHeight: 1.45 }}>
              {ref
                ? `No money has been taken. Your application is saved, so you don't need to fill in the form again. Pay your ${APPLICATION_FEE_LABEL} commitment fee to finish applying.`
                : `No money has been taken. Start your application again to pay the ${APPLICATION_FEE_LABEL} commitment fee.`}
            </p>
          </div>
          {ref ? <RetryPayment appRef={ref} /> : <ButtonLink href={APPLY_URL}>Back to the application</ButtonLink>}
        </div>
        <Img
          name="student-hijab"
          alt="A student in a green hijab smiling with a pen in hand"
          eager
          style={{ width: "100%", height: "100%", objectFit: "cover", minHeight: "380px", maxHeight: "640px" }}
        />
      </section>

      <AdireStrip variant="a" height={96} drift={false} />

      <section
        style={{
          maxWidth: "1376px",
          margin: "0 auto",
          boxSizing: "border-box",
          padding: "clamp(64px, 7vw, 104px) clamp(20px, 2.2vw, 32px)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))",
          gap: "40px 64px",
        }}
      >
        <div>
          <h2 style={{ margin: 0, fontWeight: 800, fontSize: "clamp(34px, 4.2vw, 60px)", lineHeight: 1, letterSpacing: "-0.04em", textWrap: "balance" }}>
            Why payments usually stop
          </h2>
          <ul style={{ margin: "32px 0 0", padding: 0, listStyle: "none", fontSize: "19px", borderTop: "4px solid #101A4A" }}>
            {REASONS.map((r) => (
              <li key={r.title} style={{ padding: "18px 0", borderBottom: "4px solid #101A4A" }}>
                <strong style={{ display: "block", fontSize: "22px", fontWeight: 700 }}>{r.title}</strong>
                {r.text}
              </li>
            ))}
          </ul>
        </div>
        <div style={{ background: "#101A4A", color: "#FFFFFF", padding: "clamp(28px, 3vw, 44px)", alignSelf: "start", display: "flex", flexDirection: "column", gap: "14px" }}>
          <h2 style={{ margin: 0, fontSize: "clamp(26px, 2.6vw, 36px)", lineHeight: 1.05, fontWeight: 800, letterSpacing: "-0.03em" }}>Still stuck?</h2>
          <p style={{ margin: 0, fontSize: "18px", color: "#DCE1FF" }}>Send us your application reference and we&apos;ll sort it out with you.</p>
          <p style={{ margin: 0, fontSize: "18px", lineHeight: 1.8 }}>
            <a href={`mailto:${CONTACT.email}`} style={{ color: "#FFFFFF", fontWeight: 700, overflowWrap: "anywhere" }}>
              {CONTACT.email}
            </a>
            {CONTACT.phones.map((p) => (
              <span key={p}>
                <br />
                {p}
              </span>
            ))}
          </p>
        </div>
      </section>
    </>
  );
}
