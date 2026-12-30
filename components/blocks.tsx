import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Img } from "@/components/img";
import type { ImageName } from "@/lib/images";
import { INK, textOn, type Faq } from "@/lib/site-data";

export const H1: CSSProperties = {
  margin: 0,
  fontWeight: 800,
  fontSize: "clamp(44px, 6.9vw, 100px)",
  lineHeight: 0.94,
  letterSpacing: "-0.045em",
  textWrap: "balance",
};

export const H2: CSSProperties = {
  margin: 0,
  fontWeight: 800,
  fontSize: "clamp(36px, 4.8vw, 70px)",
  lineHeight: 0.98,
  letterSpacing: "-0.04em",
  textWrap: "balance",
};

export const SPLIT: CSSProperties = { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(440px, 100%), 1fr))" };
export const PAD = "clamp(32px, 4.6vw, 68px) clamp(24px, 3.6vw, 52px)";

export function ButtonLink({ href, bg = INK, children, style }: { href: string; bg?: string; children: ReactNode; style?: CSSProperties }) {
  return (
    <Link
      className="b"
      href={href}
      style={{
        display: "inline-block",
        alignSelf: "flex-start",
        background: bg,
        color: textOn(bg),
        fontWeight: 700,
        fontSize: "20px",
        textDecoration: "none",
        padding: "17px 30px",
        ...style,
      }}
    >
      {children}
    </Link>
  );
}

/** Colour block with the page title on the left, photo on the right (Tracks, Scholarship, FAQs, Apply). */
export function SplitHero({
  bg,
  title,
  children,
  image,
  alt,
  imageStyle,
  minHeight = 520,
}: {
  bg: string;
  title: ReactNode;
  children: ReactNode;
  image: ImageName;
  alt: string;
  imageStyle?: CSSProperties;
  minHeight?: number;
}) {
  return (
    <section data-m="left 0" style={{ ...SPLIT, background: bg, color: textOn(bg) }}>
      <div
        style={{
          padding: PAD,
          boxSizing: "border-box",
          minHeight: `${minHeight}px`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: "36px",
        }}
      >
        <h1 data-m="rise 250" style={H1}>
          {title}
        </h1>
        <div data-m="rise 400" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          {children}
        </div>
      </div>
      <Img
        data-m="down 200"
        name={image}
        alt={alt}
        eager
        style={{ width: "100%", height: "100%", objectFit: "cover", minHeight: "380px", maxHeight: "720px", ...imageStyle }}
      />
    </section>
  );
}

export const LEAD: CSSProperties = { margin: 0, maxWidth: "50ch", fontSize: "20px", lineHeight: 1.45 };

/** Photo on the left, colour block with a call to action on the right. Closes most pages. */
export function CtaSplit({
  bg,
  image,
  alt,
  title,
  text,
  cta,
  href,
  minHeight = 340,
  maxHeight = 560,
}: {
  bg: string;
  image: ImageName;
  alt: string;
  title: string;
  text: string;
  cta: string;
  href: string;
  minHeight?: number;
  maxHeight?: number;
}) {
  return (
    <section style={{ ...SPLIT, background: bg, color: textOn(bg) }}>
      <Img
        data-m="up 0"
        name={image}
        alt={alt}
        style={{ width: "100%", height: "100%", objectFit: "cover", minHeight: `${minHeight}px`, maxHeight: `${maxHeight}px` }}
      />
      <div style={{ padding: PAD, display: "flex", flexDirection: "column", justifyContent: "center", gap: "24px" }}>
        <h2 data-m="rise 0" style={H2}>
          {title}
        </h2>
        <p style={{ margin: 0, maxWidth: "46ch", fontSize: "19px" }}>{text}</p>
        <ButtonLink href={href}>{cta}</ButtonLink>
      </div>
    </section>
  );
}

function Plus() {
  return (
    <svg className="plus" aria-hidden="true" width="28" height="28" viewBox="0 0 28 28" style={{ flex: "0 0 28px" }}>
      <path d="M14 2v24M2 14h24" stroke="#101A4A" strokeWidth="5" />
    </svg>
  );
}

/** Native details/summary accordion: works without JavaScript and with the keyboard. First item open. */
export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div style={{ borderTop: "4px solid #101A4A" }}>
      {items.map((f, i) => (
        <details key={f.question} className="qa" open={i === 0} style={{ borderBottom: "4px solid #101A4A" }}>
          <summary
            style={{
              padding: "26px clamp(16px, 2vw, 28px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "24px",
              fontWeight: 700,
              fontSize: "clamp(21px, 2.1vw, 30px)",
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
            }}
          >
            <span>{f.question}</span>
            <Plus />
          </summary>
          <p style={{ margin: 0, padding: "0 clamp(16px, 2vw, 28px) 32px", maxWidth: "68ch", fontSize: "19px" }}>{f.answer}</p>
        </details>
      ))}
    </div>
  );
}

/** Big date, what happens, small note: Cohort key dates and "What happens next". */
export function DateList({ items, animate = true }: { items: { date: string; what: string; note: string }[]; animate?: boolean }) {
  return (
    <ol style={{ margin: "40px 0 0", padding: 0, listStyle: "none", borderTop: "4px solid #101A4A" }}>
      {items.map((d, i) => (
        <li
          key={d.date}
          {...(animate ? { "data-m": `rise ${i * 90}` } : {})}
          style={{ borderBottom: "4px solid #101A4A", padding: "22px 0", display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "4px 40px" }}
        >
          <strong
            style={{
              flex: "0 0 clamp(150px, 20vw, 290px)",
              fontSize: "clamp(38px, 4.4vw, 64px)",
              lineHeight: 1,
              fontWeight: 800,
              letterSpacing: "-0.045em",
            }}
          >
            {d.date}
          </strong>
          <span style={{ flex: "1 1 260px", fontSize: "clamp(21px, 2vw, 28px)", fontWeight: 700, letterSpacing: "-0.015em" }}>{d.what}</span>
          <span>{d.note}</span>
        </li>
      ))}
    </ol>
  );
}

/** Numbered colour tiles in a row (Tracks roadmap, Apply steps). */
export function StepTiles({
  label,
  steps,
  minWidth = 280,
  gap = 40,
}: {
  label: string;
  steps: { title: string; text: string; bg: string }[];
  minWidth?: number;
  gap?: number;
}) {
  return (
    <section aria-label={label} style={{ display: "grid", gridTemplateColumns: `repeat(auto-fit, minmax(min(${minWidth}px, 100%), 1fr))` }}>
      {steps.map((s, i) => (
        <div
          key={s.title}
          data-m={`up ${i * 110}`}
          style={{
            background: s.bg,
            color: textOn(s.bg),
            padding: "28px clamp(24px, 2.2vw, 32px) 32px",
            display: "flex",
            flexDirection: "column",
            gap: `${gap}px`,
          }}
        >
          <span style={{ fontSize: "84px", lineHeight: 0.8, fontWeight: 800, letterSpacing: "-0.05em" }}>{i + 1}</span>
          <div>
            <h2 style={{ margin: "0 0 6px", fontSize: "25px", lineHeight: 1.1, fontWeight: 700, letterSpacing: "-0.015em" }}>{s.title}</h2>
            <p style={{ margin: 0, fontSize: "17px" }}>{s.text}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
