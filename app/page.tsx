import Link from "next/link";
import { AdireStrip } from "@/components/adire";
import { ButtonLink, H2, SPLIT } from "@/components/blocks";
import { ContactForm } from "@/components/contact-form";
import { Img } from "@/components/img";
import { Motion } from "@/components/motion";
import { Ticker } from "@/components/ticker";
import { ABOUT, APPLY_URL, CONTACT, HOME_TRACKS, ROADMAP, STATS, TESTIMONIALS, TRACKS, textOn, trackBySlug } from "@/lib/site-data";

const STAT = { fontSize: "clamp(40px, 4.6vw, 66px)", lineHeight: 1, letterSpacing: "-0.04em", fontWeight: 800 } as const;
const BIG_H2 = { ...H2, fontSize: "clamp(38px, 5.6vw, 80px)" };

export default function HomePage() {
  const quote = TESTIMONIALS[2];
  return (
    <Motion>
      {/* Hero mosaic */}
      <section className="q" style={{ display: "grid", gridTemplateColumns: "repeat(6, minmax(0, 1fr))", gridAutoRows: "244px" }}>
        <div
          data-m="left 0"
          className="full"
          style={{
            gridColumn: "span 4",
            gridRow: "span 2",
            background: "#FFC93C",
            padding: "clamp(28px, 3.4vw, 52px)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: "28px",
          }}
        >
          <h1 data-m="rise 300" style={{ margin: 0, fontWeight: 800, fontSize: "clamp(48px, 8vw, 116px)", lineHeight: 0.92, letterSpacing: "-0.045em" }}>
            Become <span style={{ whiteSpace: "nowrap" }}>tech-skilled</span>{" "}in just six{"\u00a0"}weeks
          </h1>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "18px 32px" }}>
            <ButtonLink href={APPLY_URL} style={{ alignSelf: "auto" }}>
              Apply Now
            </ButtonLink>
            <p style={{ margin: 0, flex: "1 1 320px", maxWidth: "480px", fontWeight: 500 }}>
              Live classes, real projects and a portfolio. No prior experience needed.
            </p>
          </div>
        </div>
        <div data-m="down 250" className="full" style={{ gridColumn: "span 2", gridRow: "span 2", overflow: "hidden" }}>
          <Img
            name="hero-fist"
            alt="A smiling young Nigerian man raising his fist against a yellow wall"
            eager
            sizes="(max-width: 900px) 100vw, 34vw"
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "40% 50%" }}
          />
        </div>
        <div
          className="st"
          data-m="up 350"
          style={{ background: "#0C5A06", color: "#FFFFFF", padding: "26px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}
        >
          <strong className="stat" style={STAT} data-m="count 0">
            {STATS[0].value}
          </strong>
          <span>{STATS[0].label}</span>
        </div>
        <div data-m="up 430" style={{ overflow: "hidden" }}>
          <Img
            name="student-afro"
            alt="A student with a natural afro laughing on a video call"
            sizes="(max-width: 900px) 50vw, 17vw"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
        <svg aria-hidden="true" width="100%" height="100%" style={{ display: "block", minHeight: "190px", overflow: "hidden" }}>
          <rect data-m="driftA 0" width="150%" height="100%" fill="url(#adireA)" />
        </svg>
        <div data-m="up 590" style={{ overflow: "hidden" }}>
          <Img
            name="student-hijab"
            alt="A student in a green hijab taking notes in class"
            sizes="(max-width: 900px) 50vw, 17vw"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
        <div className="st" data-m="up 670" style={{ background: "#7BE04F", padding: "26px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <strong className="stat" style={STAT} data-m="count 0">
            {STATS[1].value}
          </strong>
          <span>{STATS[1].label}</span>
        </div>
        <div data-m="up 750" style={{ overflow: "hidden" }}>
          <Img
            name="student-hoodie"
            alt="A student in an orange hoodie raising his hand in class"
            sizes="(max-width: 900px) 50vw, 17vw"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
      </section>

      <Ticker items={TRACKS.map((t) => t.name)} />

      {/* About */}
      <section id="about" style={{ maxWidth: "1376px", margin: "0 auto", padding: "120px 32px", boxSizing: "border-box" }}>
        <h2 data-m="rise 0" style={{ ...BIG_H2, maxWidth: "1080px" }}>
          Making tech skills accessible to every young African
        </h2>
        <div style={{ marginTop: "44px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))", gap: "28px 48px" }}>
          {ABOUT.map((a) => (
            <p key={a.title} style={{ margin: 0 }}>
              <strong style={{ display: "block", fontSize: "24px", fontWeight: 700 }}>{a.title}</strong>
              {a.text}
            </p>
          ))}
        </div>
      </section>

      {/* Roadmap */}
      <section style={{ background: "#1B2472", color: "#FFFFFF" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(440px, 100%), 1fr))" }}>
          <Img
            data-m="left 0"
            name="online-class"
            alt="A student taking notes beside a laptop with classmates on a video call"
            style={{ width: "100%", height: "100%", minHeight: "340px", objectFit: "cover" }}
          />
          <div style={{ padding: "clamp(32px, 5vw, 76px)" }}>
            <h2 data-m="rise 0" style={{ ...H2, fontSize: "clamp(36px, 4.6vw, 66px)" }}>
              The roadmap to a career in tech
            </h2>
            <ol style={{ margin: "40px 0 0", padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: "24px" }}>
              {ROADMAP.map((r, i) => (
                <li key={r.title} data-m={`rise ${(i + 1) * 100}`} style={{ display: "flex", gap: "24px" }}>
                  <span style={{ flex: "0 0 48px", fontSize: "48px", lineHeight: 0.95, fontWeight: 800, color: "#FFC93C" }}>{i + 1}</span>
                  <span>
                    <strong style={{ display: "block", fontSize: "23px", fontWeight: 700 }}>{r.title}</strong>
                    {r.home}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Featured tracks */}
      <section id="tracks" style={{ padding: "120px 0 0" }}>
        <h2 data-m="rise 0" style={{ ...BIG_H2, textWrap: "wrap", margin: "0 auto", maxWidth: "1376px", padding: "0 32px 48px", boxSizing: "border-box" }}>
          Thirteen in-demand tracks.
          <br />
          Pick one and go deep.
        </h2>
        <Link
          href="/training-tracks"
          style={{ display: "block", maxWidth: "1376px", boxSizing: "border-box", margin: "-20px auto 0", padding: "0 32px 40px", fontWeight: 700, fontSize: "20px" }}
        >
          See all 13 tracks
        </Link>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(520px, 100%), 1fr))" }}>
          {HOME_TRACKS.map((h) => {
            const t = trackBySlug(h.slug)!;
            return (
              <article key={t.slug} className="tile" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", minHeight: "340px" }}>
                <div
                  data-m="up 100"
                  style={{
                    background: h.bg,
                    color: textOn(h.bg),
                    padding: "28px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: "20px",
                    order: h.imageFirst ? 2 : 0,
                  }}
                >
                  <h3 style={{ margin: 0, fontWeight: 800, fontSize: "clamp(28px, 2.7vw, 38px)", lineHeight: 1, letterSpacing: "-0.03em" }}>
                    <Link href={`/training-tracks#${t.slug}`} style={{ color: "inherit", textDecoration: "none" }}>
                      {t.name}
                    </Link>
                  </h3>
                  <p style={{ margin: 0, fontSize: "17px", lineHeight: 1.42 }}>{t.short}</p>
                </div>
                <div className="zoom" data-m={h.imageFirst ? "right 0" : "left 0"} style={{ minHeight: "260px", maxHeight: "380px" }}>
                  <Img
                    name={t.image}
                    alt={t.alt}
                    sizes="(max-width: 900px) 100vw, 25vw"
                    style={{ width: "100%", height: "100%", maxHeight: "380px", minHeight: "260px", objectFit: "cover", objectPosition: h.pos }}
                  />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Scholarship */}
      <section id="scholarship" style={{ ...SPLIT, background: "#7BE04F" }}>
        <div style={{ padding: "clamp(36px, 5.4vw, 84px) clamp(28px, 4vw, 60px)" }}>
          <p data-m="count 0" style={{ margin: 0, fontWeight: 800, fontSize: "clamp(110px, 17vw, 250px)", lineHeight: 0.8, letterSpacing: "-0.06em" }}>
            90%
          </p>
          <h2 data-m="rise 0" style={{ margin: "28px 0 0", fontWeight: 800, fontSize: "clamp(30px, 3.6vw, 50px)", lineHeight: 1, letterSpacing: "-0.035em" }}>
            off for 500 special applicants
          </h2>
          <p style={{ margin: "20px 0 0", maxWidth: "46ch", fontSize: "19px" }}>Plus a chance to win a free laptop, and cash prizes for top performers.</p>
          <ButtonLink href={APPLY_URL} style={{ marginTop: "32px" }}>
            Claim your spot
          </ButtonLink>
        </div>
        <Img
          data-m="right 0"
          name="four-friends"
          alt="Four Nigerian friends laughing around laptops"
          style={{ width: "100%", height: "100%", minHeight: "380px", maxHeight: "720px", objectFit: "cover", objectPosition: "30% 50%" }}
        />
      </section>

      <AdireStrip variant="b" height={72} />

      {/* Alumni quote */}
      <section id="alumni" style={{ maxWidth: "1240px", margin: "0 auto", padding: "128px 32px", boxSizing: "border-box" }}>
        <blockquote
          data-m="rise 0"
          style={{ margin: 0, fontWeight: 700, fontSize: "clamp(32px, 4.6vw, 66px)", lineHeight: 1.04, letterSpacing: "-0.035em", textWrap: "balance" }}
        >
          “{quote.quote}”
        </blockquote>
        <p style={{ margin: "28px 0 0" }}>
          {quote.name}, {quote.track}
        </p>
        <Link href="/alumni-spotlight" style={{ display: "inline-block", padding: "10px 0", fontWeight: 700 }}>
          Read more alumni stories
        </Link>
      </section>

      {/* Contact */}
      <section id="contact" style={{ ...SPLIT, background: "#FFC93C" }}>
        <div style={{ padding: "clamp(32px, 5vw, 76px) clamp(28px, 4vw, 60px)" }}>
          <h2 data-m="rise 0" style={{ ...H2, fontSize: "clamp(34px, 4.2vw, 60px)", lineHeight: 1 }}>
            Questions about a track, a cohort, or a partnership?
          </h2>
          <p style={{ margin: "28px 0 0", fontWeight: 500 }}>
            {CONTACT.office}
            <br />
            {CONTACT.phones.join(" · ")}
            <br />
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </p>
        </div>
        <ContactForm />
      </section>
    </Motion>
  );
}
