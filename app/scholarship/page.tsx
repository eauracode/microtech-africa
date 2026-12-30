import type { Metadata } from "next";
import Link from "next/link";
import { AdireStrip } from "@/components/adire";
import { ButtonLink, CtaSplit, DateList, H2, LEAD, PAD, SPLIT, SplitHero } from "@/components/blocks";
import { Img } from "@/components/img";
import { Motion } from "@/components/motion";
import { APPLY_URL, COHORT, KEY_DATES, LIME, SCHOLARSHIP_BENEFITS, SCHOLARSHIP_PRIZES, SUN, TRACKS, textOn } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "90% Scholarship",
  description: `${COHORT} scholarships are open: 90% off for 500 special applicants, a chance to win a free laptop, and cash prizes for top performers.`,
};

function Tick() {
  return (
    <svg aria-hidden="true" width="28" height="28" viewBox="0 0 28 28" style={{ flex: "0 0 28px" }}>
      <rect width="28" height="28" fill="#7BE04F" />
      <path data-m="draw 200" strokeDasharray="24" d="M7 14.5l5 5L21.5 9" fill="none" stroke="#101A4A" strokeWidth="3.5" />
    </svg>
  );
}

export default function ScholarshipPage() {
  return (
    <Motion>
      <SplitHero
        bg={LIME}
        title="90% scholarships. Real skills. A real shot."
        image="scholarship-hero"
        alt="A student with earphones attending an online class on her laptop from a balcony"
        imageStyle={{ maxHeight: "760px", objectPosition: "88% 50%" }}
      >
        <p style={LEAD}>
          {COHORT} scholarships are open, and this time it&apos;s bigger. You don&apos;t have to break the bank to start your tech journey.
        </p>
        <ButtonLink href={APPLY_URL}>Claim your spot</ButtonLink>
      </SplitHero>

      <section aria-label="What you could win" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))" }}>
        {SCHOLARSHIP_PRIZES.map((p, i) => (
          <div key={p.title} data-m={`left ${i * 130}`} style={{ background: p.bg, color: textOn(p.bg), padding: "36px clamp(24px, 2.2vw, 32px) 40px" }}>
            <h2 style={{ margin: 0, fontWeight: 800, fontSize: "clamp(38px, 4vw, 58px)", lineHeight: 0.98, letterSpacing: "-0.04em" }}>{p.title}</h2>
            <p style={{ margin: "10px 0 0", fontSize: "20px" }}>{p.text}</p>
          </div>
        ))}
      </section>

      <section style={SPLIT}>
        <div style={{ padding: PAD, paddingTop: "clamp(64px, 8vw, 116px)", paddingBottom: "clamp(64px, 8vw, 116px)" }}>
          <h2 data-m="rise 0" style={H2}>
            What&apos;s included
          </h2>
          <ul style={{ margin: "36px 0 0", padding: 0, listStyle: "none", fontSize: "20px", fontWeight: 500 }}>
            {SCHOLARSHIP_BENEFITS.map((b) => (
              <li key={b} style={{ display: "flex", gap: "16px", alignItems: "flex-start", padding: "13px 0" }}>
                <Tick />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
        <Img
          data-m="left 0"
          name="instructor"
          alt="A Nigerian instructor in a white kaftan teaching a live online class"
          style={{ width: "100%", height: "100%", objectFit: "cover", minHeight: "380px", maxHeight: "860px", objectPosition: "48% 50%" }}
        />
      </section>

      <section style={{ background: "#1B2472", color: "#FFFFFF", padding: PAD }}>
        <h2 data-m="rise 0" style={H2}>
          Courses you can choose from
        </h2>
        <ul
          style={{
            margin: "40px 0 0",
            padding: 0,
            listStyle: "none",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))",
            gap: "0 40px",
            fontSize: "clamp(22px, 2vw, 28px)",
            fontWeight: 700,
            letterSpacing: "-0.015em",
          }}
        >
          {TRACKS.map((t) => (
            <li key={t.slug} style={{ borderTop: "2px solid #6C78CF" }}>
              <Link
                href={`/training-tracks#${t.slug}`}
                style={{ display: "block", lineHeight: 1.15, padding: "18px 0", color: "#FFFFFF", textDecoration: "none" }}
              >
                {t.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section style={{ padding: "clamp(64px, 7vw, 104px) clamp(20px, 2.2vw, 32px)" }}>
        <h2 data-m="rise 0" style={H2}>
          {COHORT} key dates
        </h2>
        <DateList items={KEY_DATES} />
      </section>

      <AdireStrip variant="b" height={72} />

      <CtaSplit
        bg={SUN}
        image="hero-fist"
        alt="A smiling young Nigerian man raising his fist in celebration"
        title="You snooze, you lose"
        text="Check your email once you apply and confirm your spot fast. Scholarship seats are given on a first-come, first-served basis."
        cta="Claim your spot"
        href={APPLY_URL}
        minHeight={360}
        maxHeight={600}
      />
    </Motion>
  );
}
