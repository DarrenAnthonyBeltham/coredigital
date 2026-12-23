import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "SEO & Website Conversion Optimization",
  description:
    "Technical SEO audits, Core Web Vitals performance work (<1.2s LCP), and high-converting landing pages for businesses in Jakarta and Southeast Asia.",
  path: "/growth",
  ogTitle: "SEO & Website Conversion Optimization — CoreDigital",
  ogDescription:
    "Turn traffic into qualified leads with technical SEO and high-performance landing pages.",
});

export default function GrowthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
