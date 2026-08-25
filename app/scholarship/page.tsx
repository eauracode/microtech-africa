import type { Metadata } from "next";
import { ArrowUpRight, CheckCircle2, GraduationCap, Laptop, PartyPopper } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CtaBand } from "@/components/cta-band";
import { Reveal, RevealGroup, RevealItem } from "@/components/reveal";
import { APPLY_FORM_URL, SCHOLARSHIP_BENEFITS, SCHOLARSHIP_COURSES } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Scholarship | MicroTech Hub Africa",
  description:
    "90% scholarship slots available for the next MicroTech Hub Africa cohort, plus a chance to win a laptop and cash prizes. Choose from 8 in-demand tech courses.",
};

export default function ScholarshipPage() {
  return (
    <>
      <PageHero
        eyebrow="Cohort 7 · Scholarships Open"
        title="90% scholarships. Real skills. A real shot at leveling up."
        description="We're opening doors for the next cohort — and this time, it's bigger. With 90% scholarship slots available and a chance to win a laptop and other cash prizes, you don't have to break the bank to start your tech journey."
      />

      <section className="container-page pb-20 sm:pb-28">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Reveal>
              <h2 className="font-display text-2xl font-semibold text-foreground">
                Courses you can choose from
              </h2>
            </Reveal>
            <RevealGroup className="mt-5 flex flex-wrap gap-2.5">
              {SCHOLARSHIP_COURSES.map((course) => (
                <RevealItem key={course} y={10}>
                  <Badge
                    variant="secondary"
                    className="rounded-full border border-border bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-transform hover:scale-105"
                  >
                    {course}
                  </Badge>
                </RevealItem>
              ))}
            </RevealGroup>

            <Reveal>
              <h2 className="mt-12 font-display text-2xl font-semibold text-foreground">
                What&apos;s included
              </h2>
            </Reveal>
            <RevealGroup className="mt-5 grid gap-3.5 sm:grid-cols-2">
              {SCHOLARSHIP_BENEFITS.map((benefit) => (
                <RevealItem key={benefit} y={10} className="flex items-start gap-2.5 text-sm text-foreground/85">
                  <CheckCircle2 className="mt-0.5 size-4.5 shrink-0 text-primary" />
                  {benefit}
                </RevealItem>
              ))}
            </RevealGroup>

            <Reveal className="mt-12 rounded-2xl border border-border bg-paper p-6 sm:p-8">
              <p className="text-sm leading-relaxed text-muted-foreground">
                This isn&apos;t just another program, it&apos;s a real shot at
                leveling up your life. If you&apos;ve been waiting for a
                sign, this is it.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-foreground">
                You&apos;re one step away from transforming your tech career
                courtesy of <span className="font-semibold">MicroTech Hub Africa</span>.
                To officially claim your scholarship spot and secure your
                place, keep an eye on your email — spots are limited.
              </p>
            </Reveal>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <Reveal delay={0.15} className="relative overflow-hidden rounded-3xl bg-primary p-8 text-primary-foreground">
              <div
                aria-hidden
                className="absolute inset-0 animate-blob-drift-3 bg-[radial-gradient(circle_at_15%_10%,color-mix(in_oklch,var(--secondary)_40%,transparent),transparent_55%)]"
              />
              <div className="relative">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground">
                  <GraduationCap className="size-6" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold">
                  500 special applicants get 90% off
                </h3>
                <ul className="mt-6 space-y-3 text-sm text-primary-foreground/85">
                  <li className="flex items-center gap-2.5">
                    <Laptop className="size-4.5 shrink-0 text-secondary" />
                    Chance to win a free laptop
                  </li>
                  <li className="flex items-center gap-2.5">
                    <PartyPopper className="size-4.5 shrink-0 text-secondary" />
                    Cash prizes for top performers
                  </li>
                  <li className="flex items-center gap-2.5">
                    <GraduationCap className="size-4.5 shrink-0 text-secondary" />
                    Endorsed by Lagos State Ministry of Science &amp; Technology
                  </li>
                </ul>
                <a
                  href={APPLY_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "mt-8 h-12 w-full rounded-full bg-secondary text-base font-semibold text-secondary-foreground transition-transform hover:scale-105 hover:bg-secondary/90"
                  )}
                >
                  Start Now
                  <ArrowUpRight className="size-4" />
                </a>
                <p className="mt-3 text-center text-xs text-primary-foreground/70">
                  Cohort 7 · Limited scholarship slots
                </p>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      <CtaBand
        title="You snooze, you lose"
        description="Check your email once you apply and confirm your spot fast — scholarship seats are given on a first-come, first-served basis."
        buttonLabel="Claim Your Spot"
      />
    </>
  );
}
