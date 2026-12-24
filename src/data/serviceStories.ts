export interface PainPoint {
  title: string;
  desc: string;
}

export interface BeforeAfterRow {
  aspect: string;
  before: string;
  after: string;
}

export interface FeatureStory {
  title: string;
  benefit: string;
}

export interface PersonaCard {
  role: string;
  scenario: string;
}

export interface ServiceStory {
  eyebrow: string;
  painTitle: string;
  painSubtitle: string;
  pains: PainPoint[];
  compareTitle: string;
  beforeFlow: string[];
  afterFlow: string[];
  compareRows: BeforeAfterRow[];
  featuresTitle: string;
  featureStories: FeatureStory[];
  personasTitle: string;
  personas: PersonaCard[];
  ctaHeadline: string;
  ctaSub: string;
}

const DEFAULT_STORY: ServiceStory = {
  eyebrow: "Engineering specification",
  painTitle: "Where operational systems stall",
  painSubtitle:
    "Teams lose time and pipeline when legacy templates, scattered spreadsheets, and brittle scripts stop keeping up with daily volume.",
  pains: [
    {
      title: "Manual, scattered processes",
      desc: "Staff copy data repeatedly between spreadsheets, email, and chat, inviting typos and slow follow-up.",
    },
    {
      title: "Rigid templates that block workflows",
      desc: "Off-the-shelf themes feel fast on day one, then hit a wall when you need custom approvals or API integrations.",
    },
    {
      title: "Slow mobile pages and weak SEO",
      desc: "Heavy scripts delay first paint on mobile networks, causing prospects to drop before reaching your sales team.",
    },
  ],
  compareTitle: "Legacy systems vs. CoreDigital custom builds",
  beforeFlow: ["Legacy template", "Manual handoffs", "Plugin workarounds", "Vendor lock-in"],
  afterFlow: ["Typed Next.js & API", "Automated rules", "Audit trail", "100% client repo"],
  compareRows: [
    {
      aspect: "Speed & SEO",
      before: "Heavy pages that struggle on mobile search",
      after: "<1.2s LCP target and clean technical SEO foundation",
    },
    {
      aspect: "Team workflow",
      before: "Manual re-entry and repeated revisions",
      after: "Centralized, automated, and clear for non-technical staff",
    },
    {
      aspect: "System ownership",
      before: "Locked to a vendor or rising subscription fees",
      after: "100% source code, domain, and cloud owned by your company",
    },
  ],
  featuresTitle: "Capabilities built for daily production use",
  featureStories: [
    {
      title: "Custom architecture aligned to your workflow",
      benefit: "Your software adapts to how your team operates rather than forcing template workarounds.",
    },
    {
      title: "Technical SEO and mobile performance",
      benefit: "Clean HTML hierarchy, JSON-LD schema, and fast mobile rendering out of the box.",
    },
    {
      title: "Role-based security and clear boundaries",
      benefit: "Explicit RBAC permissions and maintainable documentation for management and IT teams.",
    },
    {
      title: "Full handover with zero lock-in",
      benefit: "Every repository, environment inventory, and deployment account stays under your company.",
    },
  ],
  personasTitle: "Who this build is designed for",
  personas: [
    {
      role: "Owner & Director",
      scenario: "Wants clear operational visibility and digital assets 100% owned by the company.",
    },
    {
      role: "Operations Manager",
      scenario: "Needs to cut manual admin work and standardize approvals.",
    },
    {
      role: "Marketing & Growth Team",
      scenario: "Needs a fast website that is easy to update and structured to compete on Google.",
    },
  ],
  ctaHeadline: "Scope your system directly with a senior engineer",
  ctaSub: "Share your current bottleneck on WhatsApp or book a 15-min alignment call.",
};

export const serviceStories: Record<string, ServiceStory> = {
  "web-platforms": {
    eyebrow: "Next.js web platforms",
    painTitle: "Why slow websites quietly drain your marketing budget",
    painSubtitle:
      "B2B buyers evaluate credibility within seconds. When pages load slowly or require developer tickets for basic updates, ads and SEO underperform.",
    pains: [
      {
        title: "Slow loading on mobile networks",
        desc: "Most visitors open links on a phone. Heavy themes push bounce rates up before your main message even renders.",
      },
      {
        title: "Marketing waits on engineering tickets",
        desc: "Updating a campaign page or publishing an SEO guide takes days in a technical queue.",
      },
      {
        title: "Messy markup weakens search visibility",
        desc: "Bloated builders and thin metadata confuse search crawlers and cap organic pipeline.",
      },
    ],
    compareTitle: "Plugin-heavy templates vs. a Next.js web platform",
    beforeFlow: ["Theme + 20 plugins", "Slow mobile LCP", "Dev ticket to edit", "Blind ad clicks"],
    afterFlow: ["Edge-cached Next.js", "<1.2s LCP target", "Headless CMS", "Tracked GA4 + WA"],
    compareRows: [
      {
        aspect: "Core Web Vitals & LCP",
        before: "Slow loading, plugin bloat, and failing scores",
        after: "<1.2s LCP target and 95+ Lighthouse standard",
      },
      {
        aspect: "Content management",
        before: "Editing pages requires a developer",
        after: "Structured CMS for independent marketing and SEO teams",
      },
      {
        aspect: "Technical SEO structure",
        before: "Duplicate metadata and cluttered templates",
        after: "Clean URLs, per-page metadata, sitemap, and JSON-LD schema",
      },
      {
        aspect: "Lead tracking",
        before: "No visibility into which campaigns drive WhatsApp leads",
        after: "Measured through GA4, GTM, and WhatsApp click events",
      },
    ],
    featuresTitle: "Engineered to rank cleanly and convert B2B inquiries",
    featureStories: [
      {
        title: "Fast, mobile-first page delivery",
        benefit: "Hold visitor attention from the first second and reduce wasted paid-search clicks.",
      },
      {
        title: "Structured CMS for content teams",
        benefit: "Publish landing pages, case studies, and SEO articles without breaking layout consistency.",
      },
      {
        title: "Technical SEO built into the architecture",
        benefit: "Automated sitemap, canonical tags, Open Graph cards, and clean semantic headings on every route.",
      },
      {
        title: "Analytics and direct WhatsApp routing",
        benefit: "Every lead from search or paid campaigns is logged cleanly and routed to sales.",
      },
    ],
    personasTitle: "Built for teams outgrowing brochure websites",
    personas: [
      {
        role: "B2B Companies & Enterprises",
        scenario: "Needs a credible web presence that holds up under executive and procurement scrutiny.",
      },
      {
        role: "Marketing & SEO Teams",
        scenario: "Needs a fast platform with independent content control to grow organic search.",
      },
      {
        role: "Regional Expansion Teams",
        scenario: "Needs a structured bilingual EN/ID site serving Jakarta, Singapore, and SEA buyers.",
      },
    ],
    ctaHeadline: "Turn your website into a measurable B2B lead channel",
    ctaSub: "Request a private proposal and a manual technical review of your current site on WhatsApp.",
  },
  "ai-automation": {
    eyebrow: "Internal tools & AI automation",
    painTitle: "How many hours go into manual invoice and approval entry each week?",
    painSubtitle:
      "As vendor and transaction counts grow, spreadsheets and chat-based sign-offs stop being safe for finance or fast enough for operations.",
    pains: [
      {
        title: "Re-typing invoices and POs by hand",
        desc: "Finance staff copy amounts, invoice numbers, and VAT line by line, increasing typo and duplicate-payout risk.",
      },
      {
        title: "Approvals buried in email and WhatsApp",
        desc: "Managers miss requests in group threads, documents stall, and audit trails stay incomplete.",
      },
      {
        title: "Vendor payouts disconnected from records",
        desc: "Teams reconcile transfer statuses manually between banking portals and internal sheets.",
      },
    ],
    compareTitle: "Manual spreadsheets vs. automated procurement workflows",
    beforeFlow: ["PDF / Chat", "Type into Excel", "Chase sign-offs", "Manual transfer"],
    afterFlow: ["AI OCR extract", "PO validation", "Role approval", "Xendit payout + log"],
    compareRows: [
      {
        aspect: "Invoice capture",
        before: "Manual re-typing from PDFs or photos",
        after: "Automated AI OCR field extraction with human review",
      },
      {
        aspect: "Approval flow",
        before: "Chasing signatures through group chats and email",
        after: "Multi-tier approval queues with clear status notifications",
      },
      {
        aspect: "Payout & recording",
        before: "Manual reconciliation prone to discrepancies",
        after: "Connected to payment gateways with timestamped audit logs",
      },
      {
        aspect: "Access control",
        before: "Shared spreadsheet files editable by anyone",
        after: "Explicit role-based access control (RBAC)",
      },
    ],
    featuresTitle: "Automation modules built for daily finance and ops volume",
    featureStories: [
      {
        title: "Automated document extraction (AI OCR)",
        benefit: "Convert invoice and PO PDFs or photos into structured fields ready for verification.",
      },
      {
        title: "Multi-level approval routing",
        benefit: "Enforce amount thresholds and supervisor-to-finance sign-off rules matching company policy.",
      },
      {
        title: "Payment and accounting API integrations",
        benefit: "Connect approved requests directly to Xendit disbursements or accounting exports.",
      },
      {
        title: "Audit trail and management console",
        benefit: "Track pending approvals, bottlenecks, and payout history on a single screen.",
      },
    ],
    personasTitle: "High impact for document-heavy operations",
    personas: [
      {
        role: "Finance & Procurement Teams",
        scenario: "Cuts invoice verification time and keeps vendor disbursements auditable.",
      },
      {
        role: "Manufacturing & Distribution",
        scenario: "Centralizes POs, warehouse requests, and multi-branch approvals in one portal.",
      },
      {
        role: "Services & Logistics Companies",
        scenario: "Removes repetitive document re-entry so ops staff focus on client fulfillment.",
      },
    ],
    ctaHeadline: "Replace spreadsheet approvals with an auditable internal system",
    ctaSub: "Tell us which manual flow eats the most team hours. We will map the architecture and quote privately.",
  },
  "ecommerce-conversion": {
    eyebrow: "E-Commerce & conversion redesign",
    painTitle: "Why mobile visitors browse your catalog without completing an order",
    painSubtitle:
      "Paid traffic and SEO effort stall when catalogs lag on mobile, filters are hard to use, and checkout asks for too many steps.",
    pains: [
      {
        title: "Slow catalog filtering and search",
        desc: "Ready buyers leave when category pages lag or variant specs are hard to compare.",
      },
      {
        title: "Clunky checkout on mobile screens",
        desc: "Long forms and cramped navigation drive unnecessary cart abandonment.",
      },
      {
        title: "Product pages invisible to organic search",
        desc: "Unstructured catalog URLs and missing product schema keep brands reliant on ad spend.",
      },
    ],
    compareTitle: "Slow storefront themes vs. conversion-focused commerce",
    beforeFlow: ["Slow category page", "Clunky filters", "5-step form", "Abandoned cart"],
    afterFlow: ["Fast SSR catalog", "Responsive filters", "Short checkout / WA", "Tracked order"],
    compareRows: [
      {
        aspect: "Catalog browsing",
        before: "Slow reloads when filtering variants and prices",
        after: "Responsive filters and clear product specs on mobile",
      },
      {
        aspect: "Purchase flow",
        before: "Too many steps before payment confirmation",
        after: "Streamlined checkout with direct WhatsApp order routing",
      },
      {
        aspect: "Product SEO",
        before: "Pages hard to index in organic search",
        after: "Clean URLs, structured metadata, and product JSON-LD schema",
      },
      {
        aspect: "Business model",
        before: "Locked to one rigid retail template",
        after: "Supports D2C, B2B distributor portals, or two-sided marketplaces",
      },
    ],
    featuresTitle: "Commerce architecture focused on completed orders",
    featureStories: [
      {
        title: "Fast catalog and specification filters",
        benefit: "Help buyers narrow down variants and pricing in a few taps.",
      },
      {
        title: "B2B, reseller, and two-sided portals",
        benefit: "Supports tiered pricing, seller listings, and structured order states.",
      },
      {
        title: "Mobile-first checkout and payment sync",
        benefit: "Integrates cleanly with local payment rails and real-time order alerts.",
      },
      {
        title: "Catalog SEO and funnel attribution",
        benefit: "Measure drop-off per step and grow compounding organic product traffic.",
      },
    ],
    personasTitle: "Built for brands, distributors, and marketplaces",
    personas: [
      {
        role: "Retail & D2C Brands",
        scenario: "Lifts mobile checkout completion and reduces dependence on third-party marketplaces.",
      },
      {
        role: "B2B Distributors & Wholesalers",
        scenario: "Gives agents a fast ordering portal sales teams can track cleanly.",
      },
      {
        role: "Marketplaces & Showrooms",
        scenario: "Presents high-ticket inventory with trustworthy listing states and specs.",
      },
    ],
    ctaHeadline: "Turn mobile catalog visits into completed orders",
    ctaSub: "Share your current store or catalog blockers directly with our senior engineers.",
  },
};

export function getServiceStory(slug: string): ServiceStory {
  return serviceStories[slug] ?? DEFAULT_STORY;
}
