export interface ComparisonRow {
  aspect: string;
  coredigital: string;
  alternative: string;
}

export interface ComparisonPageData {
  slug: string;
  eyebrow: string;
  name: string;
  headline: string;
  lead: string;
  alternativeLabel: string;
  rows: ComparisonRow[];
  whenChooseAlt: string[];
  whenChooseUs: string[];
}

export const comparisonsData: ComparisonPageData[] = [
  {
    slug: "wordpress",
    eyebrow: "Comparison · Architecture",
    name: "Custom Next.js vs WordPress",
    headline: "When to outgrow WordPress plugins for custom engineering.",
    lead: "WordPress is great for quick editorial blogs — until plugin bloat drags down mobile speed, breaks updates, or blocks custom operational workflows.",
    alternativeLabel: "Typical WordPress Plugin Stack",
    rows: [
      {
        aspect: "Page speed & Core Web Vitals",
        coredigital: "Server-rendered Next.js, minimal JS payload, optimized image pipeline.",
        alternative: "Often slowed by overlapping page builders, theme scripts, and plugins.",
      },
      {
        aspect: "Custom workflows & portals",
        coredigital: "Built directly for your roles, approvals, AI OCR, and API integrations.",
        alternative: "Workarounds fragile across dozens of third-party plugins.",
      },
      {
        aspect: "Security & maintenance",
        coredigital: "Small attack surface, static/edge delivery, zero plugin-update roulette.",
        alternative: "Requires ongoing patching for core, theme, and third-party plugins.",
      },
      {
        aspect: "Technical SEO control",
        coredigital: "Exact HTML hierarchy, structured JSON-LD schema, automatic sitemap control.",
        alternative: "Depends heavily on SEO plugins and theme markup quality.",
      },
      {
        aspect: "Content editing",
        coredigital: "Can pair with headless CMS or structured Markdown when teams edit often.",
        alternative: "Familiar built-in editor for non-technical marketers out of the box.",
      },
    ],
    whenChooseAlt: [
      "You only need a simple blog or brochure edited daily by marketing staff with zero custom workflows.",
      "Your budget is strictly under entry-level custom engineering scope.",
      "Your team already maintains WordPress infrastructure cleanly in-house.",
    ],
    whenChooseUs: [
      "Mobile speed, Core Web Vitals, and technical SEO directly drive your revenue.",
      "You need custom internal tools, approval queues, dashboards, or payment APIs.",
      "You are tired of plugin conflicts and want a clean codebase your team owns 100%.",
    ],
  },
  {
    slug: "templates",
    eyebrow: "Comparison · Build Strategy",
    name: "Custom Build vs Pre-Made Templates",
    headline: "Why serious B2B teams outgrow off-the-shelf site templates.",
    lead: "Templates lower day-one cost — and raise long-term friction when your messaging, workflows, and search strategy diverge from the preset layout.",
    alternativeLabel: "Off-the-Shelf Template",
    rows: [
      {
        aspect: "Brand differentiation",
        coredigital: "Layouts, visual demos, and copy structured around how your buyers decide.",
        alternative: "Looks similar to dozens of other businesses using the same theme.",
      },
      {
        aspect: "Conversion flow",
        coredigital: "Purpose-built CTAs, interactive briefs, and WhatsApp context per page.",
        alternative: "Generic contact forms bolted onto rigid section blocks.",
      },
      {
        aspect: "Code quality & ownership",
        coredigital: "Clean TypeScript repository built under your Git organization.",
        alternative: "Locked inside vendor builders or bloated multi-purpose theme code.",
      },
      {
        aspect: "Extensibility",
        coredigital: "Easy to add new service routes, dashboards, APIs, or bilingual content.",
        alternative: "Every non-standard feature requires awkward hacks or a rebuild.",
      },
    ],
    whenChooseAlt: [
      "You need a temporary landing page to validate an early idea quickly.",
      "Custom workflows, search rankings, and differentiation aren't priorities yet.",
    ],
    whenChooseUs: [
      "Your website is a core B2B trust asset reviewed by executives and procurement teams.",
      "You plan to scale into multiple service pages, SEO guides, or internal web apps.",
      "You want full ownership with zero builder lock-in.",
    ],
  },
  {
    slug: "freelance-marketplace",
    eyebrow: "Comparison · Working Model",
    name: "CoreDigital vs Marketplace Freelancers",
    headline: "Senior studio execution vs rolling the dice on lowest bids.",
    lead: "Marketplaces work well for isolated micro-tasks. Multi-page platforms and business-critical web systems need architectural accountability and clean handover.",
    alternativeLabel: "Low-Bid Marketplace Gig",
    rows: [
      {
        aspect: "Who designs & builds",
        coredigital: "Direct access to the principal full-stack engineer owning end-to-end delivery.",
        alternative: "Varies wildly; complex jobs are often subcontracted without notice.",
      },
      {
        aspect: "Architecture & documentation",
        coredigital: "Scoped cleanly with documented repos, env setup, and handover walkthrough.",
        alternative: "Frequently focused on closing the ticket quickly rather than maintainability.",
      },
      {
        aspect: "SEO, speed & security basics",
        coredigital: "Built in by default: metadata, schema, security headers, mobile optimization.",
        alternative: "Usually billed as extras or skipped entirely.",
      },
      {
        aspect: "Communication & NDA",
        coredigital: "Structured updates, direct WhatsApp/call access, NDA-ready before deep dives.",
        alternative: "Fragmented platform chat and limited ongoing accountability.",
      },
    ],
    whenChooseAlt: [
      "You need a small, self-contained tweak (like fixing one CSS bug or editing a banner).",
      "You already have an internal tech lead who reviews every PR and manages architecture.",
    ],
    whenChooseUs: [
      "You are launching a business-critical site, marketplace, or internal operations app.",
      "You want one accountable senior engineer from discovery through handover.",
      "You care about long-term maintainability, security basics, and 100% repo ownership.",
    ],
  },
];
