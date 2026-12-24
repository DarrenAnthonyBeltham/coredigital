import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import MotionRoot from "@/components/MotionRoot";
import Analytics from "@/components/analytics/Analytics";
import CookieConsent from "@/components/analytics/CookieConsent";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
import { LocaleProvider } from "@/components/LocaleProvider";
import { GlobalStudioSchema } from "@/components/JsonLd";
import { site } from "@/data/site";
import { OG_IMAGE } from "@/lib/seo";
import "./globals.css";

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-sans",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

const googleVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "CoreDigital | Web Platforms & AI Automation Studio",
    template: "%s | CoreDigital",
  },
  description:
    "CoreDigital is a senior-led software engineering studio in Jakarta building Next.js web platforms, AI invoice automation, and B2B commerce systems with full client code ownership.",
  keywords: [
    "custom web development Jakarta",
    "software engineering studio Jakarta",
    "custom web app development",
    "AI automation services Indonesia",
    "Next.js development agency",
    "SEO web development Southeast Asia",
  ],
  alternates: {
    types: {
      "application/rss+xml": "/rss.xml",
    },
  },
  ...(googleVerification
    ? { verification: { google: googleVerification } }
    : {}),
  openGraph: {
    title: "CoreDigital | Web Platforms & Automation Studio · Jakarta & SEA",
    description:
      "Production Next.js platforms, AI invoice workflows, and B2B commerce systems engineered directly by senior developers.",
    url: site.url,
    siteName: site.name,
    type: "website",
    locale: "en_US",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "CoreDigital | Software Engineering Studio · Jakarta & SEA",
    description:
      "Production Next.js platforms, AI invoice workflows, and B2B commerce systems with full client code ownership.",
    images: [OG_IMAGE.url],
  },
};

export const viewport: Viewport = {
  themeColor: "#fafafa",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${plexSans.variable} ${plexMono.variable}`}
    >
      <body>
        <a
          href="#main-content"
          className="sr-only skip-link"
        >
          Skip to main content
        </a>
        <LocaleProvider>
          <GlobalStudioSchema />
          <Analytics />
          <noscript>
            <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
          </noscript>
          <MotionRoot />
          {children}
          <FloatingWhatsApp />
          <CookieConsent />
        </LocaleProvider>
      </body>
    </html>
  );
}
