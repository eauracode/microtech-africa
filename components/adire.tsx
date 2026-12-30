/** The two adire patterns, defined once in the layout and filled into strips and tiles. */
export function AdireDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
      <defs>
        <pattern id="adireA" width="96" height="96" patternUnits="userSpaceOnUse">
          <rect width="96" height="96" fill="#1B2472" />
          <g fill="none" stroke="#C9D2FF" strokeWidth="4" strokeDasharray="7 5">
            <circle cx="48" cy="48" r="38" />
            <circle cx="48" cy="48" r="26" />
            <circle cx="48" cy="48" r="14" />
          </g>
          <circle cx="48" cy="48" r="5" fill="#C9D2FF" />
          <g fill="#C9D2FF">
            <circle cx="0" cy="0" r="7" />
            <circle cx="96" cy="0" r="7" />
            <circle cx="0" cy="96" r="7" />
            <circle cx="96" cy="96" r="7" />
          </g>
        </pattern>
        <pattern id="adireB" width="72" height="72" patternUnits="userSpaceOnUse">
          <rect width="72" height="72" fill="#0C5A06" />
          <g fill="none" stroke="#7BE04F" strokeWidth="4">
            <path d="M36 6 66 36 36 66 6 36Z" />
            <path d="M36 21 51 36 36 51 21 36Z" />
          </g>
          <g fill="#7BE04F">
            <circle cx="0" cy="0" r="6" />
            <circle cx="72" cy="0" r="6" />
            <circle cx="0" cy="72" r="6" />
            <circle cx="72" cy="72" r="6" />
          </g>
        </pattern>
      </defs>
    </svg>
  );
}

/** A full-width band of pattern A (navy circles) or B (green diamonds). */
export function AdireStrip({ variant, height, drift = true }: { variant: "a" | "b"; height: number; drift?: boolean }) {
  return (
    <svg aria-hidden="true" width="100%" height={height} style={{ display: "block", overflow: "hidden" }}>
      <rect
        {...(drift ? { "data-m": variant === "a" ? "driftA 0" : "driftB 0" } : {})}
        width="110%"
        height="100%"
        fill={variant === "a" ? "url(#adireA)" : "url(#adireB)"}
      />
    </svg>
  );
}
