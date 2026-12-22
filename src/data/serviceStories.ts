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
  compareRows: BeforeAfterRow[];
  featuresTitle: string;
  featureStories: FeatureStory[];
  personasTitle: string;
  personas: PersonaCard[];
  ctaHeadline: string;
  ctaSub: string;
}

const DEFAULT_STORY: ServiceStory = {
  eyebrow: "Enterprise Solution Blueprint",
  painTitle: "Challenges that hold back business growth",
  painSubtitle:
    "Many companies lose time and leads not because their product is weak, but because their digital systems no longer support operational scale.",
  pains: [
    {
      title: "Manual, scattered processes",
      desc: "Teams move data repeatedly between spreadsheets, email, and chat, inviting errors and slow follow-up.",
    },
    {
      title: "Hard to extend & rigid",
      desc: "Off-the-shelf templates feel fast at first, then hit a wall when the business needs custom approval flows or integrations.",
    },
    {
      title: "Slow performance & weak SEO returns",
      desc: "Slow pages on mobile send prospects away before they ever contact your sales team.",
    },
  ],
  compareTitle: "Comparison: Legacy Systems vs. CoreDigital Custom Solutions",
  compareRows: [
    {
      aspect: "Speed & SEO",
      before: "Heavy pages that struggle to reach page one on Google",
      after: "Fast architecture (<1.2s LCP) & complete technical SEO foundation",
    },
    {
      aspect: "Team Workflow",
      before: "Lots of manual work & repeated revisions",
      after: "Automated, centralized, and easy for non-technical teams to use",
    },
    {
      aspect: "System Ownership",
      before: "Locked to a vendor or rising subscription fees",
      after: "100% source code, domain & cloud owned by your company",
    },
  ],
  featuresTitle: "Core capabilities engineered for real business outcomes",
  featureStories: [
    {
      title: "Custom architecture aligned to your business flow",
      benefit: "No forcing your team to change how they work because of template limits.",
    },
    {
      title: "SEO foundation & optimal speed",
      benefit: "Clean page structure, JSON-LD schema, and a smooth mobile experience.",
    },
    {
      title: "Security & structured access rights",
      benefit: "Role-based access control (RBAC) and clean documentation for management & IT teams.",
    },
    {
      title: "Full handover with no lock-in",
      benefit: "The entire code repository and deployment accounts are handed over to your company.",
    },
  ],
  personasTitle: "Who gets the most out of this solution?",
  personas: [
    {
      role: "Owner & Director",
      scenario: "Wants fast data visibility and digital assets 100% owned by the company.",
    },
    {
      role: "Operations Manager",
      scenario: "Needs to cut manual admin work and speed up approvals.",
    },
    {
      role: "Marketing & Growth Team",
      scenario: "Needs a fast website that is easy to update and ready to compete on Google.",
    },
  ],
  ctaHeadline: "Ready to turn operational friction into a business advantage?",
  ctaSub: "Discuss your needs directly on WhatsApp or book a short alignment session with our senior engineers.",
};

export const serviceStories: Record<string, ServiceStory> = {
  "web-platforms": {
    eyebrow: "High-Performance Web Platform",
    painTitle: "Why is a slow website quietly burning your marketing budget?",
    painSubtitle:
      "B2B buyers judge a company's credibility in seconds. If pages are slow or hard to manage, ads and SEO efforts never reach their full potential.",
    pains: [
      {
        title: "Slow loading on mobile devices",
        desc: "Most visitors open websites on a phone. Heavy pages send bounce rates soaring before your key message is even read.",
      },
      {
        title: "Marketing team depends on developers",
        desc: "Changing promo page copy or adding an SEO article means waiting days in a technical queue.",
      },
      {
        title: "Inconsistent structure confuses Google",
        desc: "Bloated templates and thin metadata cause Google to misread pages, costing you organic visibility and qualified leads.",
      },
    ],
    compareTitle: "From heavy template sites to a web platform built to compete",
    compareRows: [
      {
        aspect: "Core Web Vitals & LCP",
        before: "Slow loading, plugin bloat & failing scores",
        after: "<1.2s LCP standard & Lighthouse score of 95+",
      },
      {
        aspect: "Content Management",
        before: "Editing text & pages requires a programmer",
        after: "Practical CMS for independent marketing & SEO teams",
      },
      {
        aspect: "Technical SEO Structure",
        before: "Duplicate content & uniform meta tags",
        after: "Clean URLs, accurate metadata & complete schema",
      },
      {
        aspect: "Lead Tracking",
        before: "No idea which campaigns drive WhatsApp chats",
        after: "Measured through GA4, GTM & WhatsApp click events",
      },
    ],
    featuresTitle: "Designed to do more than look good, built to generate leads",
    featureStories: [
      {
        title: "Blazing-fast, mobile-friendly pages",
        benefit: "Capture attention from the first second and cut wasted ad spend.",
      },
      {
        title: "Structured CMS for content teams",
        benefit: "Internal teams publish landing pages, news, and SEO articles without breaking the design.",
      },
      {
        title: "Technical SEO ready out of the box",
        benefit: "Automated sitemap, canonical tags, Open Graph, and clean metadata across every page.",
      },
      {
        title: "Analytics & direct WhatsApp integration",
        benefit: "Every lead from Google or ads is logged cleanly and routed straight to sales.",
      },
    ],
    personasTitle: "Ideal for companies that are scaling up",
    personas: [
      {
        role: "B2B Companies & Enterprises",
        scenario: "Wants a professional presence on par with enterprise brands that decision-makers trust.",
      },
      {
        role: "Marketing & SEO Teams",
        scenario: "Needs a fast platform with full content control to chase organic rankings.",
      },
      {
        role: "Regional Expansion Businesses",
        scenario: "Needs a fast, credible English website to serve clients in Jakarta and Singapore.",
      },
    ],
    ctaHeadline: "Time to own a website that works as your lead engine.",
    ctaSub: "Get a private proposal and a quick audit of your current website directly on WhatsApp.",
  },
  "ai-automation": {
    eyebrow: "Custom Internal Tools & AI Automation",
    painTitle: "How many team hours go into manual data entry every week?",
    painSubtitle:
      "As transactions and vendor counts grow, spreadsheets and chat-based approvals stop being safe for finance or fast enough for operations.",
    pains: [
      {
        title: "Re-entering invoices & documents over and over",
        desc: "Finance staff copy amounts, invoice numbers, and taxes one by one, making typos and errors likely.",
      },
      {
        title: "Approvals scattered across email & WhatsApp",
        desc: "Hard to track who approved a purchase, documents sit idle, and audit trails stay messy.",
      },
      {
        title: "Vendor payments disconnected from internal systems",
        desc: "Teams re-check transfer status manually between banking apps and records.",
      },
    ],
    compareTitle: "Operational transformation: Manual vs. End-to-End Automation",
    compareRows: [
      {
        aspect: "Invoice Reading",
        before: "Typing each one manually from PDFs or photos",
        after: "Automated AI OCR scanning in seconds",
      },
      {
        aspect: "Approval Flow",
        before: "Chasing signatures through group chats & email",
        after: "Automated multi-level approvals with clear notifications",
      },
      {
        aspect: "Payout & Recording",
        before: "Manual reconciliation prone to discrepancies",
        after: "Connected to payment gateways & clean audit logs",
      },
      {
        aspect: "Access Control",
        before: "Anyone can edit the spreadsheet file",
        after: "Strict, secure role-based access control (RBAC)",
      },
    ],
    featuresTitle: "Automation that makes an immediate impact on daily operations",
    featureStories: [
      {
        title: "Automated document extraction (AI OCR)",
        benefit: "Turn invoice and PO photos or PDFs into structured data ready for verification.",
      },
      {
        title: "Multi-level approval workflows",
        benefit: "Set amount thresholds and approval hierarchies to match internal company policy.",
      },
      {
        title: "Payment & external API integrations",
        benefit: "Connect internal processes directly to payment gateways like Xendit or accounting systems.",
      },
      {
        title: "Audit trail & real-time dashboard",
        benefit: "Management monitors spend status, bottlenecks, and action history on a single screen.",
      },
    ],
    personasTitle: "High impact for teams with heavy document volume",
    personas: [
      {
        role: "Finance & Procurement Teams",
        scenario: "Wants to cut invoice verification time and keep vendor payouts accurate.",
      },
      {
        role: "Manufacturing & Distribution",
        scenario: "Needs a synchronized PO, inventory, and approval portal across branches.",
      },
      {
        role: "Services & Logistics Companies",
        scenario: "Needs operational document automation so staff can focus on customer service.",
      },
    ],
    ctaHeadline: "Free your team from repetitive admin work.",
    ctaSub: "Tell us which manual flow eats the most time — we'll help design the right automation prototype.",
  },
  "ecommerce-conversion": {
    eyebrow: "E-Commerce & Conversion Redesign",
    painTitle: "Visitors are already on your site, so why do so few buy?",
    painSubtitle:
      "Expensive traffic goes to waste when the catalog feels slow on mobile, product search is confusing, and checkout takes too many steps.",
    pains: [
      {
        title: "Slow search & product filters",
        desc: "Shoppers ready to buy often leave when category pages load slowly or products are hard to compare.",
      },
      {
        title: "Clunky checkout on mobile screens",
        desc: "Long forms and unresponsive navigation drive high abandoned-cart rates.",
      },
      {
        title: "Product pages missing SEO optimization",
        desc: "Flagship products struggle to appear in Google results, keeping the brand dependent on ad spend.",
      },
    ],
    compareTitle: "From an ordinary online store to a digital sales engine",
    compareRows: [
      {
        aspect: "Catalog Experience",
        before: "Heavy loading when filtering variants & prices",
        after: "Instant filters & sharp product views on mobile",
      },
      {
        aspect: "Purchase Flow",
        before: "Too many confusing steps before payment",
        after: "Streamlined checkout & a direct order option via WhatsApp",
      },
      {
        aspect: "Product SEO",
        before: "Pages hard to find through organic search",
        after: "Clean URLs, structured data & complete product schema",
      },
      {
        aspect: "Business Scalability",
        before: "Limited to a single sales model",
        after: "Supports B2C, B2B agent portals, or two-sided marketplaces",
      },
    ],
    featuresTitle: "Sales features engineered to lift conversion",
    featureStories: [
      {
        title: "Fast catalog & spec filters",
        benefit: "Help buyers find the right product in a few taps.",
      },
      {
        title: "B2B, agent & multi-seller portals",
        benefit: "Supports tiered pricing, reseller management, and two-sided transactions.",
      },
      {
        title: "Mobile-first checkout & payment sync",
        benefit: "Integrates smoothly with local payment gateways and real-time order notifications.",
      },
      {
        title: "Catalog SEO & funnel analytics",
        benefit: "Track where buyers drop off and build sustainable organic traffic.",
      },
    ],
    personasTitle: "Built for brands and distributors focused on revenue",
    personas: [
      {
        role: "Retail & D2C Brands",
        scenario: "Wants to raise mobile conversion rates and reduce dependence on third-party marketplaces.",
      },
      {
        role: "B2B Distributors & Wholesalers",
        scenario: "Needs a clean, fast agent ordering portal that sales teams can easily monitor.",
      },
      {
        role: "Marketplaces & Showrooms",
        scenario: "Sells high-value products that demand a trustworthy browsing experience.",
      },
    ],
    ctaHeadline: "Turn your website visitors into real orders.",
    ctaSub: "Discuss your store or catalog conversion blockers directly with our team.",
  },
};

export function getServiceStory(slug: string): ServiceStory {
  return serviceStories[slug] ?? DEFAULT_STORY;
}
