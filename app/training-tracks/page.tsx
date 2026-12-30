import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink, CtaSplit, H2, LEAD, SplitHero, StepTiles } from "@/components/blocks";
import { Img } from "@/components/img";
import { Motion } from "@/components/motion";
import { APPLY_URL, GREEN, INK, LIME, ROADMAP, SIX_WEEKS, SUN, TRACKS, TUTORS, textOn } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Training Tracks",
  description:
    "Thirteen hands-on tracks, from Full Stack Web Dev and Data Analytics to Video Editing, CRM and Agentic AI. Six weeks of live classes, projects and job-ready support.",
};

const STEP_COLOURS = [SUN, LIME, GREEN, INK];

function ArrowDown() {
  return (
    <svg aria-hidden="true" width="14" height="16" viewBox="0 0 14 16" style={{ flex: "0 0 14px" }}>
      <path d="M7 0v14M1 8l6 6 6-6" fill="none" stroke="#101A4A" strokeWidth="2.5" />
    </svg>
  );
}

export default function TrainingTracksPage() {
  return (
    <Motion>
      <SplitHero
        bg="#1B2472"
        title="The roadmap to a career in tech"
        image="tracks-hero"
        alt="A young Nigerian woman with braids and headphones smiling at her laptop in an online class"
        imageStyle={{ objectPosition: "45% 50%" }}
      >
        <p style={LEAD}>In-demand skills, real-world practice and job-ready support, all in six weeks.</p>
        <ButtonLink href={APPLY_URL} bg={SUN}>
          Apply Now
        </ButtonLink>
      </SplitHero>

      <StepTiles label="Four steps" steps={ROADMAP.map((r, i) => ({ title: r.title, text: r.tracks, bg: STEP_COLOURS[i] }))} />

      <section>
        <div style={{ padding: "clamp(72px, 8vw, 120px) clamp(20px, 2.2vw, 32px) 48px" }}>
          <h2 data-m="rise 0" style={{ ...H2, fontSize: "clamp(38px, 5.6vw, 80px)" }}>
            Thirteen tracks, one goal: getting you hired
          </h2>
          <nav
            className="idx"
            aria-label="Jump to a track"
            style={{ marginTop: "40px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "0 32px" }}
          >
            {TRACKS.map((t) => (
              <a
                key={t.slug}
                href={`#${t.slug}`}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "12px",
                  borderBottom: "2px solid #101A4A",
                  padding: "13px 12px",
                  fontSize: "19px",
                  lineHeight: 1.2,
                  fontWeight: 700,
                  textDecoration: "none",
                  color: "#101A4A",
                }}
              >
                {t.name}
                <ArrowDown />
              </a>
            ))}
          </nav>
        </div>

        <div style={{ borderTop: "4px solid #101A4A" }}>
          {TRACKS.map((t, i) => {
            const imageRight = i % 2 === 1;
            return (
              <article
                key={t.slug}
                id={t.slug}
                className="top3"
                style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", borderBottom: "4px solid #101A4A", scrollMarginTop: "16px" }}
              >
                <div className="zoom" data-m={imageRight ? "right 0" : "left 0"} style={{ order: imageRight ? 2 : 0, position: "relative", minHeight: "316px" }}>
                  <Img
                    name={t.image}
                    alt={t.alt}
                    sizes="(max-width: 900px) 100vw, 34vw"
                    style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", inset: 0 }}
                  />
                </div>
                <div
                  data-m="up 120"
                  style={{
                    order: 1,
                    background: t.color,
                    color: textOn(t.color),
                    padding: "30px clamp(24px, 2.2vw, 32px)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: "28px",
                  }}
                >
                  <h3 style={{ margin: 0, fontWeight: 800, fontSize: "clamp(32px, 3.3vw, 48px)", lineHeight: 0.98, letterSpacing: "-0.035em" }}>{t.name}</h3>
                  <p style={{ margin: 0, fontSize: "18px" }}>{t.blurb}</p>
                </div>
                <div
                  style={{
                    order: imageRight ? 0 : 2,
                    padding: "16px clamp(24px, 2.2vw, 32px)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: "10px",
                  }}
                >
                  <ul data-m="rise 260" aria-label={`What you'll learn in ${t.name}`} style={{ margin: 0, padding: 0, listStyle: "none", fontSize: "19px", fontWeight: 500 }}>
                    {t.skills.map((s) => (
                      <li key={s} style={{ padding: "8px 0", borderBottom: "1px solid #A9B0D6" }}>
                        {s}
                      </li>
                    ))}
                  </ul>
                  <Link href={`${APPLY_URL}?track=${t.slug}`} style={{ alignSelf: "flex-start", fontWeight: 700, padding: "8px 0" }}>
                    Apply for {t.shortName ?? t.name}
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section style={{ background: "#1B2472", color: "#FFFFFF", padding: "clamp(64px, 7vw, 104px) clamp(20px, 2.2vw, 32px)" }}>
        <h2 data-m="rise 0" style={H2}>
          Your six weeks
        </h2>
        <ol
          style={{
            margin: "44px 0 0",
            padding: 0,
            listStyle: "none",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(380px, 100%), 1fr))",
            gap: "32px 40px",
          }}
        >
          {SIX_WEEKS.map((w, i) => (
            <li key={w.week} data-m={`rise ${i * 80}`} style={{ borderTop: "4px solid #FFC93C", paddingTop: "16px" }}>
              <strong style={{ display: "block", fontSize: "30px", lineHeight: 1.1, fontWeight: 800, letterSpacing: "-0.03em" }}>{w.week}</strong>
              <span style={{ fontSize: "19px" }}>{w.focus}</span>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <div style={{ padding: "clamp(64px, 7vw, 104px) clamp(20px, 2.2vw, 32px)", paddingBottom: "44px" }}>
          <h2 data-m="rise 0" style={H2}>
            Learn from people who do the work
          </h2>
        </div>
        <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))" }}>
          {TUTORS.map((p, i) => (
            <li key={p.name} data-m={`up ${i * 110}`} style={{ display: "flex", flexDirection: "column" }}>
              <div className="zoom" style={{ aspectRatio: 1.05 }}>
                <Img
                  name={p.image}
                  alt={p.alt}
                  sizes="(max-width: 900px) 100vw, 25vw"
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: p.pos }}
                />
              </div>
              <div style={{ background: p.bg, color: textOn(p.bg), padding: "22px 24px 26px", flex: 1 }}>
                <h3 style={{ margin: 0, fontSize: "28px", lineHeight: 1.05, fontWeight: 800, letterSpacing: "-0.03em" }}>{p.name}</h3>
                <p style={{ margin: "6px 0 0", fontSize: "18px" }}>{p.role}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <CtaSplit
        bg={SUN}
        image="two-students"
        alt="Two students laughing together in an online class"
        title="Not sure which track is right for you?"
        text="Apply now and our team will help you pick the track that matches your goals. No wrong choices, just a head start."
        cta="Apply Now"
        href={APPLY_URL}
      />
    </Motion>
  );
}
