"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

function parseStat(value: string) {
  const match = value.match(/^([\d,.]+)(.*)$/);
  if (!match) return { number: null, prefix: "", suffix: value };
  const [, digits, suffix] = match;
  const decimals = digits.includes(".") ? digits.split(".")[1].length : 0;
  const number = Number(digits.replace(/,/g, ""));
  return { number, decimals, suffix };
}

export function AnimatedCounter({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const shouldReduceMotion = useReducedMotion();
  const { number, decimals = 0, suffix } = parseStat(value);
  const [display, setDisplay] = useState(number === null ? value : `0${suffix}`);

  useEffect(() => {
    if (number === null || !inView) return;
    const controls = animate(0, number, {
      duration: shouldReduceMotion ? 0 : 1.4,
      ease: [0.21, 0.47, 0.32, 0.98],
      onUpdate: (latest) => {
        setDisplay(`${latest.toLocaleString(undefined, {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })}${suffix}`);
      },
    });
    return () => controls.stop();
  }, [inView, number, decimals, suffix, shouldReduceMotion]);

  return (
    <p ref={ref} className={className}>
      {display}
    </p>
  );
}
