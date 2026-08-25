import {
  BarChart3,
  Headset,
  Megaphone,
  Sparkles,
  Code2,
  Bot,
  BrainCircuit,
  KanbanSquare,
  type LucideIcon,
} from "lucide-react";
import type { Track } from "@/lib/site-data";

const ICONS: Record<Track["icon"], LucideIcon> = {
  chart: BarChart3,
  headset: Headset,
  megaphone: Megaphone,
  sparkles: Sparkles,
  code: Code2,
  bot: Bot,
  brain: BrainCircuit,
  kanban: KanbanSquare,
};

export function TrackIcon({
  icon,
  className,
}: {
  icon: Track["icon"];
  className?: string;
}) {
  const Icon = ICONS[icon];
  return <Icon className={className} />;
}
