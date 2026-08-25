import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/logo";
import { FacebookIcon, InstagramIcon, LinkedinIcon, TiktokIcon, XIcon } from "@/components/social-icons";
import { NAV_LINKS, CONTACT, SOCIAL_LINKS } from "@/lib/site-data";

const SOCIAL_ICONS = {
  Instagram: InstagramIcon,
  LinkedIn: LinkedinIcon,
  X: XIcon,
  Facebook: FacebookIcon,
  TikTok: TiktokIcon,
} as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-paper">
      <div className="container-page py-14 grid gap-10 lg:grid-cols-[1.3fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            MicroTech Hub Africa trains young Africans in in-demand digital
            skills through affordable, hands-on bootcamps and scholarships —
            so financial limitations never stand between you and a career in
            tech.
          </p>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-foreground">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2.5">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-foreground">
            Contact Us
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
              <span>{CONTACT.office}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone className="mt-0.5 size-4 shrink-0 text-primary" />
              <span>{CONTACT.phones.join(" · ")}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="mt-0.5 size-4 shrink-0 text-primary" />
              <a
                href={`mailto:${CONTACT.email}`}
                className="transition-colors hover:text-primary"
              >
                {CONTACT.email}
              </a>
            </li>
          </ul>
          <div className="mt-5 flex items-center gap-3">
            {SOCIAL_LINKS.map((social) => {
              const Icon = SOCIAL_ICONS[social.platform];
              return (
                <a
                  key={social.platform}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`MicroTech Hub Africa on ${social.platform}`}
                  className="flex size-9 items-center justify-center rounded-full border border-border text-foreground/70 transition-all hover:-translate-y-0.5 hover:border-primary hover:bg-accent hover:text-primary"
                >
                  <Icon className="size-4" />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-6 text-xs text-muted-foreground sm:flex-row">
          <p>&copy; {new Date().getFullYear()} MicroTech Hub Africa. All rights reserved.</p>
          <p>Endorsed by the Lagos State Ministry of Science and Technology.</p>
        </div>
      </div>
    </footer>
  );
}
