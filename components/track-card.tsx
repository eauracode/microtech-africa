import { Check } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrackIcon } from "@/components/track-icon";
import type { Track } from "@/lib/site-data";

export function TrackCard({ track }: { track: Track }) {
  return (
    <Card className="group h-full rounded-2xl ring-border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5 hover:ring-primary/30">
      <CardHeader>
        <div className="flex size-11 items-center justify-center rounded-xl bg-accent text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
          <TrackIcon icon={track.icon} className="size-5.5" />
        </div>
        <CardTitle className="mt-3 font-display text-lg font-semibold">
          {track.name}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {track.blurb}
        </p>
        <ul className="mt-4 space-y-2 border-t border-border pt-4">
          {track.skills.map((skill) => (
            <li key={skill} className="flex items-start gap-2 text-sm text-foreground/80">
              <Check className="mt-0.5 size-3.5 shrink-0 text-primary" />
              {skill}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
