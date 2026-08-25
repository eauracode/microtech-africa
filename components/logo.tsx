import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("group flex items-center gap-2.5 shrink-0", className)}
      aria-label="MicroTech Hub Africa home"
    >
      <svg
        width="40"
        height="40"
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-500 group-hover:rotate-[30deg]"
      >
        <defs>
          <linearGradient id="mt-box" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4ade1a" />
            <stop offset="1" stopColor="#0c7a06" />
          </linearGradient>
        </defs>
        <g fill="none" strokeWidth="9">
          <path d="M 21.66 73.78 A 37 37 0 0 1 22.5 25.24" stroke="#0b4d04" />
          <path d="M 42.31 13.81 A 37 37 0 0 1 84.77 37.35" stroke="#3ecb14" />
          <path d="M 85.19 61.43 A 37 37 0 0 1 43.58 86.44" stroke="#15a706" />
        </g>
        <g>
          <path d="M 30.53 16.32 L 15.15 19.96 L 28.52 32.01 Z" fill="#0b4d04" />
          <path d="M 88.87 48.62 L 92.88 33.33 L 75.97 39.48 Z" fill="#3ecb14" />
          <path d="M 31.76 84.35 L 43 95.47 L 46.12 77.75 Z" fill="#15a706" />
        </g>
        <path
          fillRule="evenodd"
          fill="url(#mt-box)"
          d="M36 37 h28 a3 3 0 0 1 3 3 v22 a3 3 0 0 1 -3 3 h-28 a3 3 0 0 1 -3 -3 v-22 a3 3 0 0 1 3 -3 Z M45 37 h10 v8 h-10 Z"
        />
      </svg>
      <span className="flex items-center gap-2.5">
        <span className="h-8 w-0.5 bg-foreground" aria-hidden />
        <span className="flex flex-col leading-tight">
          <span className="font-sans font-extrabold text-lg tracking-tight text-foreground">
            MicroTech
          </span>
          <span className="text-[9px] font-bold uppercase tracking-[0.1em] text-foreground/70 -mt-0.5">
            Skill_up with a scholarship
          </span>
        </span>
      </span>
    </Link>
  );
}
