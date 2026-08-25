import type { Metadata } from "next";
import { CheckCircle2, FileCheck2, Rocket, UserCheck } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { TrackCard } from "@/components/track-card";
import { CtaBand } from "@/components/cta-band";
import { Eyebrow } from "@/components/eyebrow";
import { Reveal, RevealGroup, RevealItem } from "@/components/reveal";
import { TRACKS } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Training Tracks | MicroTech Hub Africa",
  description:
    "Eight hands-on training tracks: Data Analytics, Virtual Assistant, Digital Marketing, AI Content Creation, AI Web Design/Dev, AI Automation, Agentic AI and Project Management.",
};

const ROADMAP = [
  {
    icon: UserCheck,
    title: "Learn the skill",
    description: "Live, structured lessons that take you from zero to job-ready basics.",
  },
  {
    icon: Rocket,
    title: "Build your portfolio",
    description: "Hands-on projects and a capstone you can show real clients and employers.",
  },
  {
    icon: FileCheck2,
    title: "Craft a professional CV",
    description: "We help you translate your new skills into a CV that stands out.",
  },
  {
    icon: CheckCircle2,
    title: "Land the role",
    description: "Step confidently into the digital workforce with placement support.",
  },
];

export default function TrainingTracksPage() {
  return (
    <>
      <PageHero
        eyebrow="Training Tracks"
        title="The roadmap to a career in tech"
        description="At MicroTech Hub Africa, we guide you step by step toward a successful tech career — in-demand skills, real-world practice, and job-ready support, all in six weeks."
      />

      <section className="container-page pb-8">
        <RevealGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ROADMAP.map((step, index) => (
            <RevealItem key={step.title} className="relative rounded-2xl border border-border bg-card p-6 transition-shadow duration-300 hover:shadow-lg hover:shadow-primary/5">
              <span className="font-display text-xs font-semibold text-secondary">
                STEP 0{index + 1}
              </span>
              <div className="mt-3 flex size-10 items-center justify-center rounded-xl bg-accent text-primary">
                <step.icon className="size-5" />
              </div>
              <h3 className="mt-4 font-display text-base font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      <section className="container-page py-16 sm:py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>Choose Your Track</Eyebrow>
          <h2 className="mt-5 font-display text-3xl font-semibold text-foreground sm:text-4xl">
            Eight tracks, one goal: getting you hired
          </h2>
        </Reveal>

        <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TRACKS.map((track) => (
            <RevealItem key={track.slug}>
              <TrackCard track={track} />
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      <CtaBand
        title="Not sure which track is right for you?"
        description="Apply now and our team will help you pick the track that matches your goals — no wrong choices, just a head start."
      />
    </>
  );
}
