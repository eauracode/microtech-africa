import { cn } from "@/lib/utils";

export function GradientBackdrop({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 overflow-hidden",
        className
      )}
    >
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,black_40%,transparent_100%)]" />
      <div className="absolute -top-32 left-1/2 -ml-64 h-[32rem] w-[32rem] animate-blob-drift-1 rounded-full bg-primary/20 blur-[100px]" />
      <div className="absolute top-10 -right-24 h-72 w-72 animate-blob-drift-2 rounded-full bg-secondary/30 blur-[90px]" />
      <div className="absolute top-40 -left-20 h-64 w-64 animate-blob-drift-3 rounded-full bg-accent blur-[90px]" />
    </div>
  );
}
