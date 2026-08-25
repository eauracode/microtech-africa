import { GradientBackdrop } from "@/components/gradient-backdrop";
import { Eyebrow } from "@/components/eyebrow";
import { RevealGroup, RevealItem } from "@/components/reveal";

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="relative overflow-hidden">
      <GradientBackdrop className="opacity-70" />
      <div className="container-page py-16 sm:py-24">
        <RevealGroup className="mx-auto max-w-2xl text-center">
          <RevealItem>
            <Eyebrow>{eyebrow}</Eyebrow>
          </RevealItem>
          <RevealItem>
            <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-balance text-foreground sm:text-5xl">
              {title}
            </h1>
          </RevealItem>
          <RevealItem>
            <p className="mx-auto mt-5 max-w-xl text-balance text-base leading-relaxed text-muted-foreground">
              {description}
            </p>
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  );
}
