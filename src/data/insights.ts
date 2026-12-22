export interface InsightSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface InsightArticle {
  slug: string;
  category: string;
  title: string;
  metaTitle: string;
  description: string;
  publishedAt: string;
  readTime: string;
  excerpt: string;
  relatedServiceSlug: string;
  relatedServiceLabel: string;
  sections: InsightSection[];
  keyTakeaway: string;
}

export const insightsArticles: InsightArticle[] = [
  {
    slug: "website-template-vs-custom-nextjs-b2b",
    category: "Web & SEO Strategy",
    title: "Website Template vs Custom Next.js: Which Is More Profitable for B2B Businesses?",
    metaTitle: "Website Template vs Custom Next.js for B2B Businesses",
    description:
      "An honest comparison of plugin-heavy website templates vs a custom Next.js platform in terms of speed, Google SEO, security, and code ownership.",
    publishedAt: "2026-12-15",
    readTime: "6 min read",
    excerpt:
      "When a template still makes sense, and when your company starts losing money silently to slow pages, vulnerable plugins, and leaking ad spend.",
    relatedServiceSlug: "web-platforms",
    relatedServiceLabel: "High-Performance Web Platforms",
    keyTakeaway:
      "For B2B businesses that rely on Google search, paid ads, or internal integrations, a custom Next.js architecture delivers stable speed, clean SEO structure, and 100% ownership with no template rental fees.",
    sections: [
      {
        heading: "1. The hidden costs behind a template website",
        paragraphs: [
          "At first, a template-based website looks affordable and quick to launch. But as soon as a business starts targeting competitive keywords on Google or running paid ads, its technical limitations become obvious.",
          "Piling on plugins adds dozens of unused JavaScript and CSS files. As a result, the homepage loads slowly on mobile networks — leading prospective clients to close the tab before they even read your offer.",
        ],
        bullets: [
          "Page load time (LCP) often exceeds 3–5 seconds on mobile devices",
          "Plugin updates risk breaking layouts or opening security gaps",
          "It is hard to connect forms directly to approval workflows, CRMs, or structured WhatsApp handoffs",
        ],
      },
      {
        heading: "2. Why a custom Next.js architecture wins for long-term growth",
        paragraphs: [
          "Next.js App Router lets pages be delivered as static or hybrid HTML, ultra-lightweight, straight from edge servers. Visitors and Google crawlers receive the main content instantly without waiting for the browser to execute heavy plugins.",
          "Beyond speed, your team gets full control over per-page metadata, JSON-LD schema, clean URL structure, and conversion tracking events for WhatsApp and forms.",
        ],
        bullets: [
          "Production standard of <1.2s LCP and a Lighthouse score of 95+",
          "Fully controlled URL, heading, and SEO schema structure",
          "Source code, domain, and cloud accounts are 100% owned by your company",
        ],
      },
      {
        heading: "3. When should your company make the switch?",
        paragraphs: [
          "If your website only serves as a static business card with no organic or paid targets, a simple template may still be enough. But if you want your website to work as a primary lead-generation channel, redesigning on a custom architecture is far more efficient in the long run.",
          "Start with a technical audit of the pages that currently generate the most traffic, then rebuild the conversion flow toward WhatsApp or a concise consultation form.",
        ],
      },
    ],
  },
  {
    slug: "invoice-ocr-approval-automation",
    category: "AI & Operations Automation",
    title: "How to Automate Invoice Entry & Purchase Approvals with AI OCR",
    metaTitle: "AI OCR Invoice Automation & Purchase Approval Workflow",
    description:
      "A practical guide to cutting manual invoice/PO entry with AI OCR, role-based multi-level approval workflows, and vendor payout integrations.",
    publishedAt: "2026-12-10",
    readTime: "7 min read",
    excerpt:
      "Stop chasing signatures in group chats and retyping PDF invoices into Excel. Here is how a modern invoice automation workflow runs from upload to payout.",
    relatedServiceSlug: "ai-automation",
    relatedServiceLabel: "Custom Internal Tools & AI Automation",
    keyTakeaway:
      "Combining AI OCR with a multi-level approval queue eliminates amount entry errors, speeds up finance operations, and creates an automatic audit trail for management.",
    sections: [
      {
        heading: "1. The most expensive bottlenecks in finance & procurement teams",
        paragraphs: [
          "As a company grows, the volume of vendor invoices, operational receipts, and purchase orders rises sharply. When all of it is still retyped from photos or PDFs into spreadsheets, the risk of mismatched figures and duplicate payments climbs with it.",
          "The second problem is approval visibility: managers forget to reply in group chats, so vendors wait for certainty and finance teams have to check statuses one by one.",
        ],
      },
      {
        heading: "2. The four stages of an end-to-end automation workflow",
        paragraphs: [
          "A well-designed internal automation system does not have to replace your entire ERP right away. Start by focusing on a single high-volume workflow:",
        ],
        bullets: [
          "Automatic Extraction (AI OCR): Upload invoice PDFs or photos, and the system reads the vendor name, invoice number, due date, VAT, and total automatically.",
          "Validation & Multi-Level Approval: Amount rules determine who must approve (Supervisor → Finance Manager → Director), complete with notifications.",
          "Access Control (RBAC): Each division only sees documents within its authority, instead of one shared, freely editable Excel file.",
          "Payout & Audit Log: Once approved, payment instructions connect to a payment gateway or a clean accounting export with a complete timestamp history.",
        ],
      },
      {
        heading: "3. Start small, measure the impact, then scale",
        paragraphs: [
          "The best approach is to build a core module that the finance team uses daily right away. Once manual entry drops sharply and approval status is transparent, you can expand into contract management, inventory, or a self-service vendor portal.",
        ],
      },
    ],
  },
  {
    slug: "checklist-core-web-vitals-seo-teknis",
    category: "Technical SEO & Performance",
    title: "Core Web Vitals & Technical SEO Checklist to Get Your Website Ranking Fast on Google",
    metaTitle: "Core Web Vitals & Technical SEO Checklist",
    description:
      "A practical checklist for optimizing LCP, INP, CLS, sitemap.xml, JSON-LD schema, and site architecture to improve organic rankings.",
    publishedAt: "2026-12-05",
    readTime: "5 min read",
    excerpt:
      "Google evaluates real-world page experience. Use this checklist to make sure your business website's technical foundation isn't holding back organic traffic.",
    relatedServiceSlug: "performance-seo",
    relatedServiceLabel: "Core Web Vitals & SEO",
    keyTakeaway:
      "Clean technical SEO isn't a secret trick — a combination of mobile speed, accurate per-page metadata, structured schema, and clear internal links is the foundation for stable rankings.",
    sections: [
      {
        heading: "1. Performance & Core Web Vitals on mobile devices",
        paragraphs: [
          "Most B2B and consumer searchers open Google results on their phones. That's why speed optimization should prioritize mobile screens, not just high-speed desktop displays.",
        ],
        bullets: [
          "LCP (Largest Contentful Paint) under 1.2–2.0 seconds with modern compressed images (WebP/AVIF)",
          "CLS (Cumulative Layout Shift) close to 0 — give explicit dimensions to images, icons, and embed slots",
          "Defer heavy scripts like 3D widgets or analytics so they don't block the initial render",
        ],
      },
      {
        heading: "2. Metadata, Canonical Tags & International Targeting",
        paragraphs: [
          "Every service and business solution should ideally have its own crawlable page on Google — not just be stacked into one long page. Provide a <title>, <meta description>, and an H1–H3 heading structure that answers search intent specifically.",
          "If you target international or regional markets, use strict canonical links and hreflang tags so search engines show the right language to each visitor.",
        ],
      },
      {
        heading: "3. JSON-LD Schema & Conversion Measurement",
        paragraphs: [
          "Complete your pages with Organization, LocalBusiness, Service, FAQPage, and BreadcrumbList structured data so search results appear more informative.",
          "Finally, make sure every WhatsApp click, meeting booking, and form submission is cleanly tracked in GA4/GTM so you know which pages actually bring in leads.",
        ],
      },
    ],
  },
];

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return insightsArticles.find((a) => a.slug === slug);
}
