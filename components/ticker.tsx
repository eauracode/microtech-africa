"use client";

import { useState } from "react";

function Diamond() {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22" style={{ flex: "0 0 22px" }}>
      <path d="M11 1 21 11 11 21 1 11Z" fill="none" stroke="#7BE04F" strokeWidth="3" />
    </svg>
  );
}

function Run({ items, hidden }: { items: string[]; hidden?: boolean }) {
  return (
    <div aria-hidden={hidden || undefined} style={{ display: "flex", alignItems: "center", gap: "28px", paddingRight: "28px" }}>
      {items.map((t) => (
        <span key={t} style={{ display: "contents" }}>
          <span style={{ whiteSpace: "nowrap" }}>{t}</span>
          <Diamond />
        </span>
      ))}
    </div>
  );
}

/** Scrolling list of every track, with a pause button (WCAG 2.2.2). */
export function Ticker({ items }: { items: string[] }) {
  const [still, setStill] = useState(false);
  return (
    <section aria-label="All tracks" style={{ background: "#101A4A", color: "#FFFFFF", display: "flex", alignItems: "center" }}>
      <div style={{ flex: "1 1 0", minWidth: 0, overflow: "hidden", padding: "22px 0" }}>
        <div
          className="tick"
          style={{
            display: "flex",
            width: "max-content",
            fontSize: "clamp(22px, 2.2vw, 32px)",
            lineHeight: 1.2,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            animationPlayState: still ? "paused" : "running",
          }}
        >
          <Run items={items} />
          <Run items={items} hidden />
        </div>
      </div>
      <button
        className="tickbtn"
        type="button"
        onClick={() => setStill((s) => !s)}
        aria-label={still ? "Play the moving track list" : "Pause the moving track list"}
        style={{
          flex: "0 0 72px",
          alignSelf: "stretch",
          border: 0,
          background: "#FFC93C",
          color: "#101A4A",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22">
          <path d={still ? "M4 1 20 11 4 21Z" : "M3 1h6v20H3ZM13 1h6v20h-6Z"} fill="#101A4A" />
        </svg>
      </button>
    </section>
  );
}
