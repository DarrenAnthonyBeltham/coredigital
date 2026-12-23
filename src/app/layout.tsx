import type { Metadata, Viewport } from "next";
import { Darker_Grotesque, DM_Sans, Roboto_Mono } from "next/font/google";
import MotionRoot from "@/components/MotionRoot";
import Analytics from "@/components/analytics/Analytics";
import CookieConsent from "@/components/analytics/CookieConsent";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
import { LocaleProvider } from "@/components/LocaleProvider";
import { GlobalStudioSchema } from "@/components/JsonLd";
import { site } from "@/data/site";
import { OG_IMAGE } from "@/lib/seo";
import "./globals.css";

const darkerGrotesque = Darker_Grotesque({
  subsets: ["latin"],
  variable: "--font-darker-grotesque",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  variable: "--font-roboto-mono",
  display: "swap",
});

const googleVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "CoreDigital — Web Platforms & AI Automation Studio",
    template: "%s — CoreDigital",
  },
  description:
    "CoreDigital is a software engineering studio in Jakarta building high-performance Next.js platforms, AI automation workflows, and conversion-focused websites — with 100% client code ownership.",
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
    title: "CoreDigital — Custom Web Apps & Automation Studio · Jakarta & SEA",
    description:
      "Production web platforms, AI workflows, and conversion-focused builds — without agency bloat. Accepting Q1 2027 projects.",
    url: site.url,
    siteName: site.name,
    type: "website",
    locale: "en_US",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "CoreDigital — Software Engineering Studio · Jakarta & SEA",
    description:
      "Custom web apps and automation built to scale operations. Accepting Q1 2027 projects.",
    images: [OG_IMAGE.url],
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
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
      className={`${darkerGrotesque.variable} ${dmSans.variable} ${robotoMono.variable}`}
    >
      <body>
        <a
          href="#main-content"
          className="sr-only"
          style={{
            position: "fixed",
            top: "0.75rem",
            left: "0.75rem",
            zIndex: 200,
          }}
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
