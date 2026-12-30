import type { Metadata } from "next";
import { AdireStrip } from "@/components/adire";
import { H2, SplitHero, StepTiles } from "@/components/blocks";
import { ApplicationForm } from "@/components/application-form";
import { Motion } from "@/components/motion";
import { APPLICATION_FEE_LABEL, COHORT, CONTACT, GREEN, LIME, NAVY, SUN, trackBySlug } from "@/lib/site-data";

export const metadata: Metadata = {
  title: `Apply for ${COHORT}`,
  description: `Apply for MicroTech Africa ${COHORT}: six weeks of live classes, real projects and a portfolio. Pay the ${APPLICATION_FEE_LABEL} commitment fee and get your scholarship result by email.`,
};

export default async function ApplyPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const track = typeof sp.track === "string" && trackBySlug(sp.track) ? sp.track : undefined;

  return (
    <Motion>
      <SplitHero
        bg={NAVY}
        title={`Apply for ${COHORT}`}
        image="two-students"
        alt="Two students laughing together in an online class"
        minHeight={480}
        imageStyle={{ minHeight: "360px", maxHeight: "640px" }}
      >
        <p style={{ margin: 0, maxWidth: "46ch", fontSize: "20px", lineHeight: 1.45 }}>
          Six weeks of live classes, real projects and a portfolio. Fill in the form, pay your commitment fee, and your scholarship result lands in your inbox.
        </p>
        <p style={{ margin: 0, display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "4px 16px" }}>
          <strong style={{ fontSize: "clamp(40px, 4.4vw, 64px)", lineHeight: 1, fontWeight: 800, letterSpacing: "-0.045em", color: "#FFC93C" }}>
            {APPLICATION_FEE_LABEL}
          </strong>
          <span style={{ fontSize: "19px" }}>commitment fee, paid once when you apply</span>
        </p>
      </SplitHero>

      <StepTiles
        label="How applying works"
        minWidth={300}
        gap={32}
        steps={[
          { title: "Apply", text: "Tell us who you are and pick your track. It takes about three minutes.", bg: SUN },
          { title: `Pay ${APPLICATION_FEE_LABEL}`, text: "By card or bank transfer on a secure checkout. It confirms your commitment.", bg: LIME },
          { title: "Get your result", text: "Scholarship results arrive by email on 5 February. Classes begin 15 February.", bg: GREEN },
        ]}
      />

      <section
        id="form"
        className="two"
        style={{
          maxWidth: "1376px",
          margin: "0 auto",
          boxSizing: "border-box",
          padding: "clamp(64px, 7vw, 104px) clamp(20px, 2.2vw, 32px)",
          display: "grid",
          gridTemplateColumns: "minmax(0, 1.7fr) minmax(0, 1fr)",
          gap: "40px 56px",
          alignItems: "start",
        }}
      >
        <div>
          <h2 data-m="rise 0" style={H2}>
            Your application
          </h2>
          <p style={{ margin: "16px 0 0", fontSize: "18px" }}>Every field is required unless it says optional.</p>
          <ApplicationForm initialTrack={track} />
        </div>
        <aside data-m="rise 150" style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          <div style={{ background: "#FFC93C", padding: "30px clamp(22px, 2.2vw, 32px)" }}>
            <h2 style={{ margin: 0, fontSize: "30px", lineHeight: 1.05, fontWeight: 800, letterSpacing: "-0.03em" }}>What your {APPLICATION_FEE_LABEL} covers</h2>
            <ul style={{ margin: "20px 0 0", padding: 0, listStyle: "none", fontSize: "18px", fontWeight: 500 }}>
              {[
                "Your place in the scholarship review",
                "A seat for 500 special applicants at 90% off",
                "A chance to win a laptop or cash prizes",
                "Orientation on 13 February",
              ].map((item, i, all) => (
                <li key={item} style={{ padding: "10px 0", borderTop: "2px solid #101A4A", ...(i === all.length - 1 ? { borderBottom: "2px solid #101A4A" } : {}) }}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <AdireStrip variant="a" height={72} />
          <div style={{ background: "#101A4A", color: "#FFFFFF", padding: "26px clamp(22px, 2.2vw, 32px)" }}>
            <p style={{ margin: 0, fontSize: "22px", fontWeight: 700, lineHeight: 1.2 }}>Questions before you pay?</p>
            <p style={{ margin: "10px 0 0", fontSize: "17px", color: "#DCE1FF" }}>
              Email{" "}
              <a href={`mailto:${CONTACT.email}`} style={{ color: "#FFFFFF", overflowWrap: "anywhere" }}>
                {CONTACT.email}
              </a>{" "}
              or call {CONTACT.phones[0]}.
            </p>
          </div>
        </aside>
      </section>
    </Motion>
  );
}
