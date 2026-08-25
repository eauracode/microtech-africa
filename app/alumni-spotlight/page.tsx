import type { Metadata } from "next";
import { Quote, Users } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Eyebrow } from "@/components/eyebrow";
import { FaqAccordion } from "@/components/faq-accordion";
import { CtaBand } from "@/components/cta-band";
import { Reveal, RevealGroup, RevealItem } from "@/components/reveal";
import { TESTIMONIALS, FAQS } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Alumni Spotlight | MicroTech Hub Africa",
  description:
    "Meet MicroTech Hub Africa graduates and see how six weeks of hands-on training turned into confidence, community and new careers.",
};

export default function AlumniSpotlightPage() {
  return (
    <>
      <PageHero
        eyebrow="Alumni Spotlight"
        title="Real people. Real transformation."
        description="Every cohort brings expert, hands-on mentorship and high-stakes teamwork. Here's what that experience actually builds — in the words of the alumni who lived it."
      />

      <section className="container-page py-16 sm:py-24">
        <RevealGroup className="grid gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((testimonial) => (
            <RevealItem key={testimonial.name + testimonial.track}>
              <figure className="flex h-full flex-col rounded-2xl border border-border bg-card p-8 transition-shadow duration-300 hover:shadow-lg hover:shadow-primary/5">
                <Quote className="size-7 text-secondary" />
                <blockquote className="mt-4 flex-1 font-display text-lg leading-snug text-foreground">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 border-t border-border pt-4">
                  <p className="text-sm font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.track}</p>
                </figcaption>
              </figure>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      <section className="bg-paper py-16 sm:py-24">
        <div className="container-page">
          <Reveal className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-accent text-primary">
              <Users className="size-6" />
            </div>
            <Eyebrow className="mt-6">Growing Every Cohort</Eyebrow>
            <h2 className="mt-5 font-display text-3xl font-semibold text-foreground sm:text-4xl">
              Join a community of 3,000+ graduates
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Alumni get lifetime access to the MicroTech network — a place to
              find collaborators, referrals, and the kind of support that
              outlasts the six-week program.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="container-page py-16 sm:py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>Frequently Asked</Eyebrow>
          <h2 className="mt-5 font-display text-3xl font-semibold text-foreground sm:text-4xl">
            Questions alumni get asked most
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="mx-auto mt-12 max-w-3xl rounded-2xl border border-border bg-card px-6 sm:px-10">
          <FaqAccordion items={FAQS.slice(0, 4)} />
        </Reveal>
      </section>

      <CtaBand
        title="Your story could be next"
        description="Six weeks from now, you could be the one telling this story. Apply today and start your MicroTech journey."
      />
    </>
  );
}
