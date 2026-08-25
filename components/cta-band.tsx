import { ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { APPLY_FORM_URL } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/reveal";

export function CtaBand({
  title,
  description,
  buttonLabel = "Apply Now",
}: {
  title: string;
  description: string;
  buttonLabel?: string;
}) {
  return (
    <section className="container-page py-16 sm:py-24">
      <Reveal className="relative overflow-hidden rounded-3xl bg-primary px-6 py-14 text-center sm:px-16 sm:py-20">
        <div
          aria-hidden
          className="absolute inset-0 animate-blob-drift-2 bg-[radial-gradient(circle_at_20%_20%,color-mix(in_oklch,var(--secondary)_35%,transparent),transparent_55%),radial-gradient(circle_at_85%_75%,color-mix(in_oklch,white_15%,transparent),transparent_55%)]"
        />
        <div className="relative mx-auto max-w-2xl">
          <h2 className="font-display text-3xl font-semibold text-primary-foreground sm:text-4xl text-balance">
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-primary-foreground/80">
            {description}
          </p>
          <a
            href={APPLY_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ size: "lg" }),
              "group mt-8 h-12 rounded-full bg-secondary px-7 text-base font-semibold text-secondary-foreground transition-transform hover:scale-105 hover:bg-secondary/90"
            )}
          >
            {buttonLabel}
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </Reveal>
    </section>
  );
}
