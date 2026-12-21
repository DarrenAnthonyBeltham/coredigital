import type { Metadata, Viewport } from "next";
import { Darker_Grotesque, DM_Sans, Roboto_Mono } from "next/font/google";
import MotionRoot from "@/components/MotionRoot";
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
  metadataBase: new URL("https://coredigital.com"),
  title: {
    default: "CoreDigital — Software Engineering Studio",
    template: "%s — CoreDigital",
  },
  description:
    "CoreDigital is a software engineering studio established in 2026. We build full-stack web applications, enterprise automation tools, and high-performance headless platforms.",
  openGraph: {
    title: "CoreDigital — Software Engineering Studio",
    description:
      "Full-stack web applications, enterprise process automation, and Core Web Vitals–tuned headless platforms.",
    type: "website",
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
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <MotionRoot />
        {children}
      </body>
    </html>
  );
}
