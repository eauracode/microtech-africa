import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { FaqAccordion } from "@/components/faq-accordion";
import { CtaBand } from "@/components/cta-band";
import { Reveal } from "@/components/reveal";
import { CONTACT, FAQS } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "FAQs | MicroTech Hub Africa",
  description:
    "Answers to the most common questions about the MicroTech Hub Africa bootcamp — schedules, tracks, certification and post-graduation support.",
};

export default function FaqsPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQs"
        title="Everything you need to know"
        description="Still unsure about something? These are the questions we get asked most before every cohort."
      />

      <section className="container-page pb-16 sm:pb-24">
        <Reveal className="mx-auto max-w-3xl rounded-2xl border border-border bg-card px-6 sm:px-10">
          <FaqAccordion items={FAQS} />
        </Reveal>

        <Reveal delay={0.1} className="mx-auto mt-8 max-w-3xl rounded-2xl border border-dashed border-border bg-paper p-6 text-center text-sm text-muted-foreground">
          Still have a question? Email us at{" "}
          <a href={`mailto:${CONTACT.email}`} className="font-semibold text-primary hover:underline">
            {CONTACT.email}
          </a>{" "}
          and we&apos;ll respond within 48 hours.
        </Reveal>
      </section>

      <CtaBand
        title="Ready to see what you can build in six weeks?"
        description="Apply now and secure your seat in the next cohort — scholarship slots go fast."
      />
    </>
  );
}
