import { STATS } from "@/lib/site-data";
import { AnimatedCounter } from "@/components/animated-counter";

export function StatStrip() {
  return (
    <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-8">
      {STATS.map((stat) => (
        <div key={stat.label} className="text-center sm:text-left">
          <AnimatedCounter
            value={stat.value}
            className="font-display text-3xl font-bold text-foreground sm:text-4xl"
          />
          <p className="mt-1 text-xs font-medium uppercase tracking-wide text-muted-foreground sm:text-sm sm:normal-case sm:tracking-normal">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}
