export interface IndustryPageData {
  slug: string;
  name: string;
  nameId: string;
  shortDesc: string;
  shortDescId: string;
  eyebrow: string;
  headline: string;
  lead: string;
  challenges: { title: string; desc: string }[];
  solutions: { title: string; desc: string }[];
  relatedServiceSlug: string;
  relatedServiceLabel: string;
  relatedWorkSlug?: string;
  relatedWorkLabel?: string;
}

export const industriesData: IndustryPageData[] = [
  {
    slug: "manufacturing",
    name: "Manufacturing & Distribution",
    nameId: "Manufaktur & Distribusi",
    shortDesc: "Operations portals, multi-warehouse inventory, and approval automation.",
    shortDescId: "Portal operasional, inventaris multi-gudang, dan otomasi approval.",
    eyebrow: "Industry Solutions · Manufacturing",
    headline: "Replace plant spreadsheets with reliable internal web systems.",
    lead: "We design custom operations portals, supplier workflows, and approval queues tailored to factories and distributors managing complex multi-branch processes.",
    challenges: [
      {
        title: "Disconnected warehouse & finance sheets",
        desc: "Stock movements, purchase orders, and vendor invoices live in separate spreadsheets that drift out of sync every week.",
      },
      {
        title: "Slow manual sign-offs",
        desc: "Multi-tier purchase approvals buried in WhatsApp groups or email threads delay raw material procurement.",
      },
      {
        title: "No audit trail",
        desc: "Management lacks real-time visibility into who approved what, when orders shipped, and where bottlenecks sit.",
      },
    ],
    solutions: [
      {
        title: "Role-based operations portals",
        desc: "Clean internal web consoles separating warehouse staff, purchasing managers, finance, and directors with proper permissions.",
      },
      {
        title: "Automated approval queues",
        desc: "Multi-level approval routing with full history, notifications, and direct status tracking.",
      },
      {
        title: "API & ERP integrations",
        desc: "Connect existing accounting tools, payment gateways, and internal databases without ripping out working infrastructure.",
      },
    ],
    relatedServiceSlug: "ai-automation",
    relatedServiceLabel: "Custom Internal Tools & AI Automation",
    relatedWorkSlug: "boxq-procurement",
    relatedWorkLabel: "BoxQ — Automated Procurement & AI OCR",
  },
  {
    slug: "logistics",
    name: "Procurement & Logistics",
    nameId: "Procurement & Logistik",
    shortDesc: "AI OCR invoice capture, PO workflows, and automated vendor payouts.",
    shortDescId: "Scan invoice AI OCR, alur PO, dan pembayaran vendor otomatis.",
    eyebrow: "Industry Solutions · Procurement & Logistics",
    headline: "Cut manual invoice entry and compress vendor approval cycles.",
    lead: "For procurement and logistics teams handling high invoice volume, we engineer AI OCR capture, structured verification queues, and direct payout integrations.",
    challenges: [
      {
        title: "High-volume PDF re-keying",
        desc: "Finance admins manually copy vendor names, tax amounts, and line items from PDFs and photos into spreadsheets.",
      },
      {
        title: "Delayed vendor payments",
        desc: "Slow reconciliation and disconnected payout tools strain relationships with key carriers and suppliers.",
      },
      {
        title: "Inconsistent document records",
        desc: "PO numbers, invoices, and delivery receipts sit scattered across chat apps and local folders.",
      },
    ],
    solutions: [
      {
        title: "AI OCR document extraction",
        desc: "Automatically extract structured invoice data so admins review and verify instead of re-typing from scratch.",
      },
      {
        title: "Centralized approval history",
        desc: "One auditable queue routing requests from supervisor review to finance disbursement.",
      },
      {
        title: "Payment gateway payout hooks",
        desc: "Integrate providers such as Xendit for controlled, trackable vendor disbursements.",
      },
    ],
    relatedServiceSlug: "ai-automation",
    relatedServiceLabel: "AI OCR & Workflow Automation",
    relatedWorkSlug: "boxq-procurement",
    relatedWorkLabel: "BoxQ — End-to-End Automated Procurement",
  },
  {
    slug: "ecommerce",
    name: "Retail & E-Commerce",
    nameId: "Ritel & E-Commerce",
    shortDesc: "Two-sided marketplaces, fast catalogs, and mobile-first checkout.",
    shortDescId: "Marketplace dua sisi, katalog cepat, dan checkout mobile-first.",
    eyebrow: "Industry Solutions · Retail & E-Commerce",
    headline: "Fast storefronts and marketplaces built to convert mobile buyers.",
    lead: "We build custom e-commerce platforms, curated catalogs, and two-sided marketplaces engineered for snappy filtering, technical SEO, and clean order states.",
    challenges: [
      {
        title: "Sluggish mobile catalogs",
        desc: "Heavy plugin themes slow down mobile browsing and drop buyers before they reach checkout.",
      },
      {
        title: "Unindexable product filters",
        desc: "Client-only catalog pages hide inventory from Google search and miss high-intent organic traffic.",
      },
      {
        title: "Fragile multi-step order states",
        desc: "Peer-to-peer or high-ticket commerce needs trustworthy listing, payment, and fulfillment tracking.",
      },
    ],
    solutions: [
      {
        title: "Sub-second catalog discovery",
        desc: "Server-rendered product pages and structured filtering built for mobile speed and search visibility.",
      },
      {
        title: "Two-sided order lifecycles",
        desc: "Clean buyer/seller state machines handling listings, verification, checkout, and fulfillment reliably.",
      },
      {
        title: "Conversion & funnel instrumentation",
        desc: "Track catalog views, cart drops, WhatsApp inquiries, and completed orders cleanly.",
      },
    ],
    relatedServiceSlug: "ecommerce-conversion",
    relatedServiceLabel: "E-Commerce & Conversion Redesign",
    relatedWorkSlug: "grailify-marketplace",
    relatedWorkLabel: "Grailify — Curated Two-Sided Marketplace",
  },
  {
    slug: "property",
    name: "Property & Developers",
    nameId: "Properti & Developer",
    shortDesc: "High-speed project sites, local SEO, and interactive showcases.",
    shortDescId: "Website proyek berkecepatan tinggi, SEO lokal, dan katalog interaktif.",
    eyebrow: "Industry Solutions · Property & Developers",
    headline: "Showcase listings fast, capture local search, and qualify leads.",
    lead: "Property buyers browse on mobile and message on WhatsApp. We build fast project microsites, structured unit catalogs, and SEO-ready developer platforms.",
    challenges: [
      {
        title: "Heavy brochure websites",
        desc: "Oversized image dumps make mobile listing pages painful to load on cellular networks.",
      },
      {
        title: "Poor local search structure",
        desc: "Missing structured metadata and clean URL hierarchies bury development pages on Google.",
      },
      {
        title: "Cold inquiry forms",
        desc: "Long forms lose high-intent buyers who prefer a direct WhatsApp message with unit context.",
      },
    ],
    solutions: [
      {
        title: "Optimized visual galleries",
        desc: "Fast responsive image pipelines and lightweight interactive viewers that protect Core Web Vitals.",
      },
      {
        title: "Structured unit & cluster pages",
        desc: "Crawlable unit specifications, neighborhood pages, and localized metadata for search intent.",
      },
      {
        title: "Context-aware WhatsApp CTAs",
        desc: "One-tap WhatsApp inquiries pre-filled with the exact project or unit the buyer is viewing.",
      },
    ],
    relatedServiceSlug: "web-platforms",
    relatedServiceLabel: "High-Performance Web Platforms",
    relatedWorkSlug: "carshroom-dealership",
    relatedWorkLabel: "CarShroom — Showroom & Inventory Catalog",
  },
  {
    slug: "b2b-services",
    name: "Professional B2B Services",
    nameId: "Jasa & B2B",
    shortDesc: "Corporate platforms built for technical SEO and qualified lead flow.",
    shortDescId: "Platform korporat yang siap SEO teknis dan aliran prospek berkualitas.",
    eyebrow: "Industry Solutions · Professional B2B",
    headline: "Credible web platforms that turn search intent into booked calls.",
    lead: "Consultancies, law firms, agencies, and B2B vendors need websites that earn executive trust quickly, rank for service queries, and route inquiries cleanly.",
    challenges: [
      {
        title: "Generic template credibility gap",
        desc: "Cookie-cutter themes blur your firm into every competitor and undersell senior expertise.",
      },
      {
        title: "Invisible service pages",
        desc: "Single-page brochures fail to rank for specific service, industry, and location searches.",
      },
      {
        title: "Friction-heavy inquiry flows",
        desc: "Buyers abandon vague contact pages without clear next steps or direct contact paths.",
      },
    ],
    solutions: [
      {
        title: "Multi-page SEO architecture",
        desc: "Dedicated crawlable pages for each service, sector, and guide — backed by JSON-LD schema.",
      },
      {
        title: "Bilingual EN / ID readiness",
        desc: "Clean multi-market copy structure serving Indonesian decision-makers and regional SEA buyers.",
      },
      {
        title: "Direct inquiry & audit flows",
        desc: "Pair structured project briefs with direct WhatsApp and discovery-call options.",
      },
    ],
    relatedServiceSlug: "web-platforms",
    relatedServiceLabel: "High-Performance Web Platforms",
  },
  {
    slug: "saas-startups",
    name: "SaaS & Startups",
    nameId: "SaaS & Startup",
    shortDesc: "Full-stack MVP builds, analytics dashboards, and clean API systems.",
    shortDescId: "Pengembangan MVP full-stack, dashboard analitik, dan arsitektur API rapi.",
    eyebrow: "Industry Solutions · SaaS & Startups",
    headline: "Ship production MVPs and workspaces without technical debt traps.",
    lead: "We partner directly with founders to architect clean full-stack web apps, real-time dashboards, and role-based SaaS workspaces you can keep scaling in-house.",
    challenges: [
      {
        title: "Prototype code that won't scale",
        desc: "Rushed demo builds collapse under real users, roles, and concurrent API requests.",
      },
      {
        title: "Agency handoff friction",
        desc: "Opaque repositories and missing documentation slow down your first internal hires.",
      },
      {
        title: "Slow, cluttered dashboards",
        desc: "Data-heavy interfaces lag on real datasets and confuse daily product users.",
      },
    ],
    solutions: [
      {
        title: "Clean full-stack foundations",
        desc: "Typed API contracts, modular React/Next.js frontends, and structured RBAC from day one.",
      },
      {
        title: "Responsive live dashboards",
        desc: "Uncluttered monitoring consoles and Kanban workflows built for daily speed.",
      },
      {
        title: "100% repo ownership & handover",
        desc: "Built directly in your Git org with clear documentation so your future team moves fast.",
      },
    ],
    relatedServiceSlug: "web-platforms",
    relatedServiceLabel: "Full-Stack Web Applications",
    relatedWorkSlug: "planify-workspace",
    relatedWorkLabel: "Planify — Real-Time Kanban Workspace",
  },
];
