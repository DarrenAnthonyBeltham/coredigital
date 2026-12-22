import { site } from "@/data/site";

export const metadata = {
  title: "SEO & Website Conversion Optimization",
  description:
    "Technical SEO audits, Core Web Vitals performance work (<1.2s LCP), and high-converting landing pages for businesses in Jakarta and Southeast Asia.",
  alternates: {
    canonical: `${site.url}/growth`,
  },
  openGraph: {
    title: "SEO & Website Conversion Optimization — CoreDigital",
    description:
      "Turn traffic into qualified leads with technical SEO and high-performance landing pages.",
    url: `${site.url}/growth`,
    type: "website",
  },
};

export default function GrowthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
