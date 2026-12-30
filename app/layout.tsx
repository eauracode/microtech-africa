import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import { AdireDefs } from "@/components/adire";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://microtechafrica.com"),
  title: {
    default: "MicroTech Hub Africa | Become tech-skilled in six weeks",
    template: "%s | MicroTech Hub Africa",
  },
  description:
    "Live classes, real projects and a portfolio in six weeks. Choose from 13 in-demand tracks, from Data Analytics to Agentic AI, with scholarships covering up to 90% of tuition.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NG" className={bricolage.variable}>
      <body>
        <AdireDefs />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
