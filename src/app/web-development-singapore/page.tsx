import KeywordLanding, { type KeywordLandingConfig } from "@/components/seo/KeywordLanding";
import { pageMetadata } from "@/lib/seo";

const config: KeywordLandingConfig = {
  path: "/web-development-singapore",
  eyebrow: "Serving Singapore & SEA · USD Invoicing",
  h1Main: "Custom web platforms",
  h1Em: "for Singapore & SEA",
  lead: "Direct access to a senior full-stack engineer in the same timezone (WIB/SGT +1h), shipping high-speed Next.js sites, internal portals, and AI OCR automation without agency overhead.",
  serviceName: "Custom Web Development Studio Serving Singapore & SEA",
  serviceDescription:
    "Senior-led software engineering studio building fast Next.js platforms, custom web apps, and AI automation for Singapore and Southeast Asia teams, with USD invoicing and 100% code ownership.",
  waMessage: "Hi CoreDigital, our Singapore team would like to discuss a custom web platform or automation build.",
  breadcrumbLabel: "Web Development Singapore",
  relatedServiceHref: "/services/web-platforms",
  relatedServiceLabel: "Explore High-Performance Web Platforms",
  highlights: [
    { value: "WIB / SGT", label: "1-hour timezone overlap" },
    { value: "<1.2s", label: "LCP performance target" },
    { value: "USD", label: "International invoicing" },
    { value: "100%", label: "Client Git & cloud ownership" },
  ],
  painTitle: "Why regional teams look beyond bloated retainers",
  pains: [
    {
      title: "High overhead for routine iteration",
      desc: "Large agencies layer account managers and change orders onto every straightforward feature update.",
    },
    {
      title: "Slow mobile experiences hurting paid campaigns",
      desc: "Heavy CMS themes waste regional Google and LinkedIn ad spend before visitors engage.",
    },
    {
      title: "Locked repositories & opaque handoffs",
      desc: "Vendors hosting code inside proprietary accounts block your future internal engineering hires.",
    },
  ],
  deliverablesTitle: "Built directly inside your infrastructure",
  deliverables: [
    {
      title: "Senior-led Next.js & TypeScript delivery",
      desc: "Clean modular frontend and typed API architecture engineered for fast Core Web Vitals.",
    },
    {
      title: "Technical SEO & bilingual readiness",
      desc: "Structured metadata, JSON-LD schema, automatic sitemaps, and clean EN/ID localization support.",
    },
    {
      title: "Custom portals & AI workflows",
      desc: "Internal operations consoles, RBAC dashboards, AI OCR extraction, and payment API integrations.",
    },
    {
      title: "Clean ownership handover",
      desc: "Repositories, cloud accounts, and deployment docs created directly under your organization.",
    },
  ],
  faqs: [
    {
      q: "Do you issue USD invoices for Singapore companies?",
      a: "Yes. We support international USD invoicing for Singapore and regional SEA clients alongside IDR transfers for Indonesian entities.",
    },
    {
      q: "How do we collaborate across Jakarta and Singapore?",
      a: "With only a 1-hour timezone difference (WIB vs SGT), we run async updates, live staging previews, and scheduled calls smoothly during overlapping business hours.",
    },
    {
      q: "Can you sign our mutual NDA before discovery?",
      a: "Yes. We are happy to sign a mutual NDA before reviewing internal workflows or architecture details.",
    },
  ],
};

export const metadata = pageMetadata({
  title: "Custom Web Development Singapore & SEA",
  description: config.serviceDescription,
  path: config.path,
  ogTitle: "Custom Web Development Singapore & SEA | CoreDigital",
});

export default function WebDevSingaporePage() {
  return <KeywordLanding config={config} />;
}
