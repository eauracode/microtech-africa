import Link from "next/link";
import { CONTACT, NAV_LINKS, SOCIAL_LINKS } from "@/lib/site-data";

const linkStyle = { color: "#FFFFFF", textDecoration: "none", padding: "7px 0" } as const;

export function SiteFooter() {
  return (
    <footer style={{ background: "#101A4A", color: "#DCE1FF", padding: "clamp(48px, 5vw, 76px) clamp(20px, 2.2vw, 32px) 28px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(210px, 100%), 1fr))", gap: "36px 48px" }}>
        <div>
          <p style={{ margin: 0, color: "#FFFFFF", fontSize: "26px", fontWeight: 800, letterSpacing: "-0.02em" }}>MicroTech Africa</p>
          <p style={{ margin: "12px 0 0", fontSize: "17px" }}>
            Training young Africans in in-demand digital skills through affordable, hands-on bootcamps and scholarships.
          </p>
        </div>
        <nav aria-label="Footer" style={{ display: "flex", flexDirection: "column" }}>
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} style={linkStyle}>
              {l.label}
            </Link>
          ))}
        </nav>
        <nav aria-label="Social media" style={{ display: "flex", flexDirection: "column" }}>
          {SOCIAL_LINKS.map((s) => (
            <a key={s.platform} href={s.href} rel="noopener noreferrer" target="_blank" style={linkStyle}>
              {s.platform}
            </a>
          ))}
        </nav>
        <p style={{ margin: 0, fontSize: "17px", lineHeight: 1.9 }}>
          {CONTACT.office}
          {CONTACT.phones.map((p) => (
            <span key={p}>
              <br />
              {p}
            </span>
          ))}
          <br />
          <a href={`mailto:${CONTACT.email}`} style={{ color: "#FFFFFF" }}>
            {CONTACT.email}
          </a>
        </p>
      </div>
      <div style={{ marginTop: "48px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "8px 40px", fontSize: "16px" }}>
        <span>© {new Date().getFullYear()} MicroTech Hub Africa. All rights reserved.</span>
        <span>Endorsed by the Lagos State Ministry of Science and Technology.</span>
      </div>
    </footer>
  );
}
