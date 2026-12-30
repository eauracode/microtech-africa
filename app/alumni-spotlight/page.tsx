import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { AdireStrip } from "@/components/adire";
import { CtaSplit, FaqList, H1, H2, PAD, SPLIT } from "@/components/blocks";
import { Img } from "@/components/img";
import { Motion } from "@/components/motion";
import { ALUMNI_PROJECTS, APPLY_URL, GREEN, LIME, NAVY, TESTIMONIALS, VISIBLE_FAQS, textOn } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Alumni Spotlight",
  description:
    "Real people, real transformation. Hear from MicroTech Africa graduates and see the portfolio projects they built in six weeks.",
};

function Quote({ t, bg, big, motion, minHeight }: { t: (typeof TESTIMONIALS)[number]; bg: string; big?: boolean; motion: string; minHeight: number }) {
  const quoteStyle: CSSProperties = {
    margin: 0,
    fontWeight: 700,
    fontSize: big ? "clamp(28px, 3.4vw, 50px)" : "clamp(26px, 2.5vw, 36px)",
    lineHeight: 1.08,
    letterSpacing: "-0.03em",
    textWrap: "pretty",
  };
  return (
    <figure
      data-m={motion}
      style={{
        margin: 0,
        background: bg,
        color: textOn(bg),
        padding: PAD,
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: "48px",
        minHeight: `${minHeight}px`,
      }}
    >
      <blockquote data-m="rise 250" style={quoteStyle}>
        “{t.quote}”
      </blockquote>
      <figcaption style={{ fontSize: "18px" }}>
        <strong style={{ display: "block", fontWeight: 700 }}>{t.name}</strong>
        {t.track}
      </figcaption>
    </figure>
  );
}

export default function AlumniPage() {
  const [first, second, third] = TESTIMONIALS;
  return (
    <Motion>
      <section style={{ background: "#FFC93C", padding: PAD, paddingBottom: "clamp(48px, 5vw, 76px)" }}>
        <h1 data-m="rise 250" style={H1}>
          Real people. Real transformation.
        </h1>
        <p style={{ margin: "32px 0 0", maxWidth: "58ch", fontSize: "20px" }}>
          Every cohort brings expert, hands-on mentorship and high-stakes teamwork. Here is what that builds, in the words of the alumni who lived it.
        </p>
      </section>

      <AdireStrip variant="a" height={96} />

      <section aria-label="Alumni stories">
        <Quote t={first} bg={GREEN} big motion="left 0" minHeight={480} />
        <div style={SPLIT}>
          <Quote t={second} bg={LIME} motion="up 0" minHeight={440} />
          <Quote t={third} bg={NAVY} motion="up 140" minHeight={440} />
        </div>
      </section>

      <section>
        <div style={{ padding: "clamp(64px, 7vw, 104px) clamp(20px, 2.2vw, 32px)", paddingBottom: "44px" }}>
          <h2 data-m="rise 0" style={H2}>
            What graduates build
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))" }}>
          {ALUMNI_PROJECTS.map((p, i) => (
            <article key={p.title} data-m={`up ${i * 130}`} style={{ display: "flex", flexDirection: "column" }}>
              <div className="zoom" style={{ aspectRatio: 1.35 }}>
                <Img
                  name={p.image}
                  alt={p.alt}
                  sizes="(max-width: 900px) 100vw, 34vw"
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: p.pos }}
                />
              </div>
              <div
                style={{
                  flex: 1,
                  background: p.bg,
                  color: textOn(p.bg),
                  padding: "26px clamp(24px, 2.2vw, 32px) 30px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "28px",
                }}
              >
                <div>
                  <h3 style={{ margin: 0, fontSize: "32px", lineHeight: 1.02, fontWeight: 800, letterSpacing: "-0.03em", textWrap: "balance" }}>{p.title}</h3>
                  <p style={{ margin: "12px 0 0" }}>{p.text}</p>
                </div>
                <p style={{ margin: 0, fontSize: "17px" }}>
                  <strong style={{ display: "block" }}>{p.who}</strong>
                  {p.track}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section style={SPLIT}>
        <div
          style={{
            padding: PAD,
            paddingTop: "clamp(64px, 7vw, 104px)",
            paddingBottom: "clamp(64px, 7vw, 104px)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: "24px",
          }}
        >
          <h2 data-m="rise 0" style={H2}>
            Join a community of 3,000+ graduates
          </h2>
          <p style={{ margin: 0, maxWidth: "48ch", fontSize: "19px" }}>
            Alumni get lifetime access to the MicroTech network: a place to find collaborators, referrals, and the kind of support that outlasts the
            six-week program.
          </p>
        </div>
        <Img
          data-m="right 0"
          name="four-friends"
          alt="Four Nigerian friends laughing around laptops"
          style={{ width: "100%", height: "100%", objectFit: "cover", minHeight: "380px", maxHeight: "640px", objectPosition: "35% 50%" }}
        />
      </section>

      <section style={{ maxWidth: "1376px", margin: "0 auto", boxSizing: "border-box", padding: "clamp(72px, 8vw, 112px) clamp(20px, 2.2vw, 32px)" }}>
        <h2 data-m="rise 0" style={{ ...H2, marginBottom: "40px" }}>
          Questions alumni get asked most
        </h2>
        <FaqList items={VISIBLE_FAQS.slice(0, 4)} />
      </section>

      <CtaSplit
        bg={LIME}
        image="student-hoodie"
        alt="A student in an orange hoodie raising his hand in class"
        title="Your story could be next"
        text="Six weeks from now, you could be the one telling this story. Apply today and start your MicroTech journey."
        cta="Apply Now"
        href={APPLY_URL}
      />
    </Motion>
  );
}
