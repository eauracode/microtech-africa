import type { Metadata } from "next";
import { AdireStrip } from "@/components/adire";
import { CtaSplit, FaqList, LEAD, SplitHero } from "@/components/blocks";
import { Motion } from "@/components/motion";
import { APPLY_URL, CONTACT, GREEN, SUN, VISIBLE_FAQS } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Answers to the questions we get asked most before every cohort: experience needed, class schedules, the 13 tracks, certification and support after graduation.",
};

export default function FaqsPage() {
  return (
    <Motion>
      <SplitHero
        bg={GREEN}
        title="Everything you need to know"
        image="student-braids"
        alt="A student with braids and headphones writing notes in class"
        imageStyle={{ minHeight: "360px", maxHeight: "640px", objectPosition: "60% 40%" }}
      >
        <p style={LEAD}>Still unsure about something? These are the questions we get asked most before every cohort.</p>
      </SplitHero>

      <section style={{ maxWidth: "1376px", margin: "0 auto", boxSizing: "border-box", padding: "clamp(64px, 7vw, 104px) clamp(20px, 2.2vw, 32px)" }}>
        <h2 className="sr-only">Frequently asked questions</h2>
        <FaqList items={VISIBLE_FAQS} />
        <p
          style={{
            margin: "44px 0 0",
            fontSize: "clamp(22px, 2.2vw, 32px)",
            lineHeight: 1.25,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            textWrap: "balance",
          }}
        >
          Still have a question? Email{" "}
          <a href={`mailto:${CONTACT.email}`} style={{ overflowWrap: "anywhere" }}>
            {CONTACT.email}
          </a>{" "}
          and we&apos;ll respond within 48 hours.
        </p>
      </section>

      <AdireStrip variant="a" height={96} />

      <CtaSplit
        bg={SUN}
        image="student-hijab"
        alt="A student in a green hijab smiling with a pen in hand"
        title="Ready to see what you can build in six weeks?"
        text="Apply now and secure your seat in the next cohort. Scholarship slots go fast."
        cta="Apply Now"
        href={APPLY_URL}
      />
    </Motion>
  );
}
