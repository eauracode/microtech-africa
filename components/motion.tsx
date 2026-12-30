"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

/*
 * Port of the design's motion() script. Any element inside with data-m="kind delay" animates
 * when its box scrolls into view:
 *   left | right | up | down  clip-path wipe from that side
 *   rise                      fade and lift
 *   draw                      stroke draw (tick marks)
 *   driftA | driftB           adire pattern drift
 *   count                     count up to the number in the text
 * Nothing runs under prefers-reduced-motion, and everything finishes before printing.
 */

const wipe = (from: string): Keyframe[] => [{ clipPath: from }, { clipPath: "inset(0 0 0 0)" }];
const KINDS: Record<string, [Keyframe[], number]> = {
  left: [wipe("inset(0 100% 0 0)"), 750],
  right: [wipe("inset(0 0 0 100%)"), 750],
  up: [wipe("inset(100% 0 0 0)"), 700],
  down: [wipe("inset(0 0 100% 0)"), 800],
  rise: [[{ opacity: 0, transform: "translateY(34px)" }, { opacity: 1, transform: "none" }], 650],
  draw: [[{ strokeDashoffset: 24 }, { strokeDashoffset: 0 }], 420],
  driftA: [[{ transform: "translateX(-96px)" }, { transform: "none" }], 3600],
  driftB: [[{ transform: "translateX(-72px)" }, { transform: "none" }], 3600],
};

function countUp(n: Element) {
  const end = n.textContent ?? "";
  const m = end.match(/[\d,.]+/);
  if (!m) return;
  const to = parseFloat(m[0].replace(/,/g, ""));
  const dec = (m[0].split(".")[1] || "").length;
  const t0 = performance.now();
  const step = (t: number) => {
    const p = Math.min(1, Math.max(0, (t - t0) / 1300));
    const v = to * (1 - Math.pow(1 - p, 3));
    n.textContent =
      p < 1 ? end.replace(m[0], v.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec })) : end;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export function Motion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window) || !el.animate) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // On a slow first load the page may already have been on screen for a while before
    // hydration. Don't hide and replay what the visitor has already seen.
    const late = performance.now() > 1500 && !sessionStorage.getItem("mta-nav");
    sessionStorage.setItem("mta-nav", "1");
    const vh = window.innerHeight;

    const all: Animation[] = [];
    const run = new Map<Element, (() => void)[]>();
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          io.unobserve(e.target);
          (run.get(e.target) || []).forEach((go) => go());
        }),
      { rootMargin: "0px 0px -7% 0px" },
    );

    el.querySelectorAll<HTMLElement | SVGElement>("[data-m]").forEach((n) => {
      const [kind, wait] = (n.dataset.m || "").split(" ");
      const box = n.closest("svg") || (n.tagName === "SECTION" ? n : n.parentElement);
      if (!box) return;
      if (late && box.getBoundingClientRect().top < vh) return;
      let go: () => void;
      if (kind === "count") {
        go = () => countUp(n);
      } else {
        const spec = KINDS[kind];
        if (!spec) return;
        const a = n.animate(spec[0], {
          duration: spec[1],
          delay: Number(wait) || 0,
          easing: "cubic-bezier(.2,.7,.2,1)",
          fill: "backwards",
        });
        a.pause();
        all.push(a);
        go = () => a.play();
      }
      run.set(box, (run.get(box) || []).concat(go));
      io.observe(box);
    });

    const finish = () => all.forEach((a) => a.finish());
    window.addEventListener("beforeprint", finish);
    return () => {
      io.disconnect();
      window.removeEventListener("beforeprint", finish);
      all.forEach((a) => a.cancel());
    };
  }, []);

  return <div ref={ref}>{children}</div>;
}
