export interface GlossaryTerm {
  slug: string;
  term: string;
  short: string;
  definition: string;
  category: "Web & SEO" | "Automation & AI" | "Architecture";
  relatedHref: string;
  relatedLabel: string;
}

export const glossaryTerms: GlossaryTerm[] = [
  {
    slug: "core-web-vitals",
    term: "Core Web Vitals",
    short: "Google's real-world speed and visual stability metrics.",
    definition:
      "A set of three Google metrics measuring loading speed (LCP), responsiveness (INP), and visual layout stability (CLS). Strong Core Web Vitals improve mobile conversion and organic search competitiveness.",
    category: "Web & SEO",
    relatedHref: "/insights/checklist-core-web-vitals-seo-teknis",
    relatedLabel: "Read the Core Web Vitals checklist",
  },
  {
    slug: "lcp",
    term: "LCP (Largest Contentful Paint)",
    short: "How fast the main hero content finishes rendering.",
    definition:
      "Measures the time from navigation start until the largest visible text block or image in the viewport renders. Keeping LCP fast prevents mobile visitors from bouncing before seeing your value proposition.",
    category: "Web & SEO",
    relatedHref: "/services/web-platforms",
    relatedLabel: "High-Performance Web Platforms",
  },
  {
    slug: "technical-seo",
    term: "Technical SEO",
    short: "Code-level foundations helping search engines crawl and index.",
    definition:
      "Clean HTML heading hierarchy, crawlable server-rendered routes, canonical URLs, XML sitemaps, robots rules, fast performance, and structured JSON-LD schema so Google understands your pages accurately.",
    category: "Web & SEO",
    relatedHref: "/growth",
    relatedLabel: "SEO & Conversion Audits",
  },
  {
    slug: "json-ld-schema",
    term: "JSON-LD Structured Data",
    short: "Machine-readable metadata describing your business and pages.",
    definition:
      "A structured script format recommended by Google that explicitly defines entities such as Organization, Service, FAQPage, BreadcrumbList, and Article to support clearer search understanding.",
    category: "Web & SEO",
    relatedHref: "/services/web-platforms",
    relatedLabel: "Explore SEO-Ready Platforms",
  },
  {
    slug: "ai-ocr",
    term: "AI OCR (Optical Character Recognition)",
    short: "Automated extraction of structured fields from invoices and PDFs.",
    definition:
      "Combines document reading with AI parsing to extract vendor names, totals, taxes, dates, and line items from scanned PDFs or images — reducing manual data entry before human review and approval.",
    category: "Automation & AI",
    relatedHref: "/services/ai-automation",
    relatedLabel: "AI OCR & Workflow Automation",
  },
  {
    slug: "multi-tier-approval",
    term: "Multi-Tier Approval Workflow",
    short: "Structured sequential sign-offs with an audit trail.",
    definition:
      "Routes procurement requests, vendor invoices, or internal documents across defined approval levels (for example supervisor → finance → director) while logging timestamps and reviewer decisions.",
    category: "Automation & AI",
    relatedHref: "/works/boxq-procurement",
    relatedLabel: "See BoxQ procurement case study",
  },
  {
    slug: "rbac",
    term: "RBAC (Role-Based Access Control)",
    short: "Permissions assigned by job role rather than individual hacks.",
    definition:
      "An authorization model restricting dashboard views, edits, approvals, and sensitive data based on a user's assigned role (such as Admin, Finance, Operations, or Viewer) for safer team collaboration.",
    category: "Architecture",
    relatedHref: "/works/planify-workspace",
    relatedLabel: "See Planify workspace case study",
  },
  {
    slug: "headless-cms",
    term: "Headless CMS",
    short: "Decoupled content backend feeding a fast custom frontend.",
    definition:
      "Stores structured content (articles, pages, catalogs) separately from the presentation layer so editors can publish freely while engineers keep a blazing-fast custom Next.js website.",
    category: "Architecture",
    relatedHref: "/services/headless-cms",
    relatedLabel: "Headless CMS Services",
  },
  {
    slug: "rest-api",
    term: "REST API",
    short: "Standard HTTP interface connecting web apps, mobile apps, and ERPs.",
    definition:
      "Allows your frontend web platform, internal dashboards, payment gateways (like Xendit), and third-party services to exchange structured JSON data reliably.",
    category: "Architecture",
    relatedHref: "/services/web-platforms",
    relatedLabel: "Full-Stack Web Engineering",
  },
  {
    slug: "payment-gateway",
    term: "Payment Gateway Integration",
    short: "Automated online collection and vendor payout APIs.",
    definition:
      "Connects your app to regional payment rails (such as Virtual Accounts, QRIS, cards, or automated disbursements via Xendit) with webhook verification for trustworthy order states.",
    category: "Automation & AI",
    relatedHref: "/services/ecommerce-conversion",
    relatedLabel: "E-Commerce & Checkout Services",
  },
];
