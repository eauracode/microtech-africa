"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import logo from "@/public/images/logo.png";
import { APPLY_URL, NAV_LINKS } from "@/lib/site-data";

export function SiteHeader() {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);

  // The header stays mounted across client navigations, so close the phone menu on each one.
  useEffect(() => {
    if (menu.current) menu.current.open = false;
  }, [pathname]);

  const isCurrent = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      id="top"
      style={{
        position: "relative",
        padding: "18px clamp(14px, 2.2vw, 32px)",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "12px",
      }}
    >
      <Link href="/" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none", color: "#101A4A" }}>
        <Image src={logo} alt="" width={44} height={45} preload />
        <span style={{ fontSize: "clamp(18px, 1.6vw, 23px)", fontWeight: 800, letterSpacing: "-0.02em" }}>MicroTech Africa</span>
      </Link>
      <nav className="nav" aria-label="Main" style={{ display: "flex", gap: "30px", fontWeight: 500, fontSize: "17px" }}>
        {NAV_LINKS.map((l) => {
          const current = isCurrent(l.href);
          return (
            <Link
              key={l.href}
              href={l.href}
              aria-current={current ? "page" : undefined}
              style={{ padding: "10px 0", textDecoration: "none", ...(current ? { boxShadow: "inset 0 -4px 0 #FFC93C" } : {}) }}
            >
              {l.label}
            </Link>
          );
        })}
      </nav>
      <div style={{ display: "flex", alignItems: "stretch", gap: "8px" }}>
        <Link
          href={APPLY_URL}
          aria-current={pathname === APPLY_URL ? "page" : undefined}
          style={{ background: "#1B2472", color: "#FFFFFF", fontWeight: 700, textDecoration: "none", padding: "13px clamp(14px, 1.7vw, 24px)" }}
        >
          Apply<span className="nav">&nbsp;Now</span>
        </Link>
        <details className="menu" ref={menu}>
          <summary
            aria-label="Menu"
            style={{ boxSizing: "border-box", height: "100%", padding: "13px 14px", border: "2px solid #101A4A", display: "flex", alignItems: "center" }}
          >
            <svg aria-hidden="true" width="22" height="16" viewBox="0 0 22 16">
              <path d="M0 2h22M0 8h22M0 14h22" stroke="#101A4A" strokeWidth="3" />
            </svg>
          </summary>
          <nav
            aria-label="Mobile"
            style={{
              position: "absolute",
              zIndex: 5,
              left: 0,
              right: 0,
              top: "100%",
              background: "#1B2472",
              padding: "12px 20px 24px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isCurrent(l.href) ? "page" : undefined}
                style={{ color: "#FFFFFF", fontSize: "26px", fontWeight: 700, textDecoration: "none", padding: "12px 0" }}
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
