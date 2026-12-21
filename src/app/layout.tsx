import type { Metadata, Viewport } from "next";
import { Darker_Grotesque, DM_Sans, Roboto_Mono } from "next/font/google";
import MotionRoot from "@/components/MotionRoot";
import Analytics from "@/components/analytics/Analytics";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
import { GlobalStudioSchema } from "@/components/JsonLd";
import { site } from "@/data/site";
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

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "CoreDigital — Jasa Pembuatan Website Custom & Software House Jakarta",
    template: "%s — CoreDigital",
  },
  description:
    "CoreDigital adalah software house dan jasa pembuatan aplikasi web custom di Jakarta. Bangun platform Next.js cepat, otomasi AI OCR, dan redesign konversi tinggi dengan 100% kepemilikan source code.",
  keywords: [
    "jasa pembuatan website custom Jakarta",
    "software house Jakarta",
    "jasa pembuatan aplikasi web",
    "jasa otomasi AI bisnis Indonesia",
    "Next.js developer Jakarta",
  ],
  alternates: {
    canonical: site.url,
    languages: {
      id: site.url,
      en: `${site.url}/en`,
      "x-default": site.url,
    },
  },
  openGraph: {
    title: "CoreDigital — Jasa Pembuatan Website Custom & Software House Jakarta",
    description:
      "Aplikasi web custom, alur kerja AI, dan platform web berkecepatan tinggi tanpa birokrasi agensi. Menerima proyek Q1 2027.",
    url: site.url,
    siteName: site.name,
    type: "website",
    locale: "id_ID",
    alternateLocale: ["en_US"],
  },
  twitter: {
    card: "summary_large_image",
    title: "CoreDigital — Software House & Studio Engineering Jakarta",
    description:
      "Aplikasi web custom dan otomasi untuk menskalakan operasional bisnis. Menerima proyek Q1 2027.",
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
      lang="id"
      className={`${darkerGrotesque.variable} ${dmSans.variable} ${robotoMono.variable}`}
    >
      <body>
        <GlobalStudioSchema />
        <Analytics />
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <MotionRoot />
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
