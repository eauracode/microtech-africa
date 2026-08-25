import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  HandCoins,
  Target,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Eyebrow } from "@/components/eyebrow";
import { GradientBackdrop } from "@/components/gradient-backdrop";
import { StatStrip } from "@/components/stat-strip";
import { TrackCard } from "@/components/track-card";
import { CtaBand } from "@/components/cta-band";
import { ContactForm } from "@/components/contact-form";
import { Reveal, RevealGroup, RevealItem } from "@/components/reveal";
import { CONTACT, GAINS, TRACKS, APPLY_FORM_URL, TESTIMONIALS } from "@/lib/site-data";

export default function HomePage() {
  const featuredTracks = TRACKS.slice(0, 6);
  const testimonial = TESTIMONIALS[0];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <GradientBackdrop />
        <div className="container-page py-20 sm:py-28">
          <RevealGroup className="mx-auto max-w-3xl text-center">
            <RevealItem>
              <Eyebrow>Anyone can be a tech pro with MicroTech Africa</Eyebrow>
            </RevealItem>
            <RevealItem>
              <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight text-balance text-foreground sm:text-6xl">
                Become tech-skilled in just{" "}
                <span className="text-primary">six weeks</span>
              </h1>
            </RevealItem>
            <RevealItem>
              <p className="mx-auto mt-6 max-w-xl text-balance text-base leading-relaxed text-muted-foreground sm:text-lg">
                From clueless to confident — MicroTech helps beginners master
                in-demand digital skills through hands-on training and real
                projects. Choose your path, build a portfolio, get job-ready.
                No prior experience needed.
              </p>
            </RevealItem>
            <RevealItem>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href={APPLY_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ size: "lg" }), "h-12 w-full rounded-full px-7 text-base transition-transform hover:scale-105 sm:w-auto")}
                >
                  Apply Now
                  <ArrowUpRight className="size-4" />
                </a>
                <Link
                  href="/training-tracks"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "h-12 w-full rounded-full px-7 text-base transition-transform hover:scale-105 sm:w-auto"
                  )}
                >
                  Explore Training Tracks
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </RevealItem>
          </RevealGroup>

          <Reveal delay={0.15} className="mx-auto mt-20 max-w-4xl rounded-3xl border border-border bg-card/70 p-8 shadow-sm backdrop-blur sm:p-10">
            <StatStrip />
          </Reveal>
        </div>
      </section>

      {/* About */}
      <section id="about" className="container-page py-20 sm:py-28">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>About Us</Eyebrow>
          <h2 className="mt-5 font-display text-3xl font-semibold text-foreground sm:text-4xl">
            Making tech skills accessible to every young African
          </h2>
        </Reveal>

        <RevealGroup className="mt-14 grid gap-6 lg:grid-cols-3">
          <RevealItem className="rounded-2xl border border-border bg-card p-8 transition-shadow duration-300 hover:shadow-lg hover:shadow-primary/5">
            <div className="flex size-11 items-center justify-center rounded-xl bg-accent text-primary">
              <Compass className="size-5.5" />
            </div>
            <h3 className="mt-5 font-display text-xl font-semibold text-foreground">
              Mission
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              To make tech skills easily accessible and affordable for
              everyone by bridging the gap through practical training,
              power-packed live classes and, above all, scholarships — giving
              Africans the confidence, guidance and skills to thrive in a
              digital world.
            </p>
          </RevealItem>

          <RevealItem className="rounded-2xl border border-border bg-card p-8 transition-shadow duration-300 hover:shadow-lg hover:shadow-primary/5">
            <div className="flex size-11 items-center justify-center rounded-xl bg-accent text-primary">
              <HandCoins className="size-5.5" />
            </div>
            <h3 className="mt-5 font-display text-xl font-semibold text-foreground">
              Values
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Accessibility, affordability and community empowerment. We
              break barriers by providing scholarships and support, fostering
              a culture of learning, earning, consistency and collaboration
              that transforms lives.
            </p>
          </RevealItem>

          <RevealItem className="rounded-2xl border border-border bg-card p-8 transition-shadow duration-300 hover:shadow-lg hover:shadow-primary/5">
            <div className="flex size-11 items-center justify-center rounded-xl bg-accent text-primary">
              <Target className="size-5.5" />
            </div>
            <h3 className="mt-5 font-display text-xl font-semibold text-foreground">
              Goal
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              To train and inspire over 10,000 young Africans in the next
              five years — equipping them to become visible, valuable and
              globally competitive, without financial limitations standing in
              the way of their dreams.
            </p>
          </RevealItem>
        </RevealGroup>
      </section>

      {/* What you'll gain */}
      <section className="bg-primary py-20 sm:py-28">
        <div className="container-page">
          <Reveal className="mx-auto max-w-2xl text-center">
            <Eyebrow className="border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground">
              What You&apos;ll Gain
            </Eyebrow>
            <h2 className="mt-5 font-display text-3xl font-semibold text-primary-foreground sm:text-4xl">
              A program built to get you hired, not just certified
            </h2>
          </Reveal>

          <RevealGroup className="mt-14 grid gap-6 lg:grid-cols-3">
            {GAINS.map((gain, index) => (
              <RevealItem
                key={gain.title}
                className="rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 p-8 transition-colors duration-300 hover:bg-primary-foreground/10"
              >
                <span className="font-display text-sm font-semibold text-secondary">
                  0{index + 1}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-primary-foreground">
                  {gain.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-primary-foreground/75">
                  {gain.description}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Training tracks preview */}
      <section className="container-page py-20 sm:py-28">
        <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <Eyebrow>Training Tracks</Eyebrow>
            <h2 className="mt-5 font-display text-3xl font-semibold text-foreground sm:text-4xl">
              Eight in-demand tracks. Pick one and go deep.
            </h2>
          </div>
          <Link
            href="/training-tracks"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }), "group rounded-full")}
          >
            View all tracks
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <RevealGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredTracks.map((track) => (
            <RevealItem key={track.slug}>
              <TrackCard track={track} />
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* Testimonial teaser */}
      <section className="container-page pb-20 sm:pb-28">
        <Reveal className="rounded-3xl border border-border bg-paper px-8 py-14 text-center sm:px-16">
          <p className="font-display text-2xl leading-snug text-balance text-foreground sm:text-3xl">
            &ldquo;{testimonial.quote}&rdquo;
          </p>
          <p className="mt-6 text-sm font-semibold text-foreground">
            {testimonial.name}
          </p>
          <p className="text-sm text-muted-foreground">{testimonial.track}</p>
          <Link
            href="/alumni-spotlight"
            className="group mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            Read more alumni stories
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </section>

      {/* Contact */}
      <section className="container-page pb-20 sm:pb-28">
        <Reveal className="grid gap-10 rounded-3xl border border-border bg-card p-8 sm:p-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <Eyebrow>Get in Touch</Eyebrow>
            <h2 className="mt-5 font-display text-3xl font-semibold text-foreground">
              Questions about a track, a cohort, or a partnership?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              To speak with us regarding requests, inquiries, collaboration
              or partnerships, reach out below and we&apos;ll get back to you
              shortly.
            </p>
            <ul className="mt-8 space-y-4 text-sm text-foreground/80">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                {CONTACT.office}
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-primary" />
                {CONTACT.phones.join(" · ")}
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-primary" />
                {CONTACT.email}
              </li>
            </ul>
          </div>
          <ContactForm />
        </Reveal>
      </section>

      <CtaBand
        title="Your six weeks to a tech career start now"
        description="Slots are limited every cohort and scholarships won't last. Apply today and take charge of your future."
      />
    </>
  );
}
