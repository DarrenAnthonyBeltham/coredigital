export interface Metric {
  value: string;
  label: string;
}

export interface Project {
  slug: string;
  shortSlug: string;
  title: string;
  client: string;
  sector: string;
  year: string;
  attributionLabel?: string;
  summary: string;
  challenge: string;
  outcome: string;
  metrics: Metric[];
  stack: string[];
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: "boxq-procurement",
    shortSlug: "boxq",
    title: "End-to-end automated procurement with AI OCR",
    client: "BoxQ",
    sector: "Enterprise Automation",
    year: "2025",
    summary:
      "An automated procurement platform that replaces manual invoice spreadsheets with AI-powered invoice scanning, multi-tier approval chains, and direct vendor payouts.",
    challenge:
      "Manual invoice data entry, scattered email sign-offs, and disconnected payout tools slowed down finance operations and introduced compliance gaps.",
    outcome:
      "Eliminated manual invoice data entry, compressed multi-tier finance sign-offs into one auditable queue, and automated direct vendor payouts via Xendit.",
    metrics: [
      { value: "AI OCR", label: "Automated invoice parsing" },
      { value: "Multi-tier", label: "Audit-ready approvals" },
      { value: "Xendit", label: "Direct vendor payouts" },
    ],
    stack: ["Vue.js", "TypeScript", "Laravel", "MongoDB", "Mindee AI", "Xendit"],
    featured: true,
  },
  {
    slug: "grailify-marketplace",
    shortSlug: "grailify",
    title: "High-value marketplace engineered for fast discovery",
    client: "Grailify",
    sector: "E-Commerce & Marketplace",
    year: "2025",
    summary:
      "A two-sided e-commerce marketplace enabling buyers and sellers to trade curated high-value items with fast catalog discovery and trustworthy order states.",
    challenge:
      "Peer-to-peer marketplaces for high-value items need snappy catalog filtering, verified listing states, and a backend built to handle concurrent transactions cleanly.",
    outcome:
      "Accelerated buyer discovery across curated inventory, streamlined seller listing-to-payout workflows, and established a clean two-sided order lifecycle ready for scale.",
    metrics: [
      { value: "2-sided", label: "Buyer & seller lifecycle" },
      { value: "Fast", label: "Filtered catalog search" },
      { value: "Concurrent", label: "High-reliability orders" },
    ],
    stack: ["Next.js", "TypeScript", "Go", "REST API", "Tailwind CSS"],
    featured: true,
  },
  {
    slug: "planify-workspace",
    shortSlug: "planify",
    title: "Real-time Kanban & team project workspace",
    client: "Planify",
    sector: "SaaS & Productivity",
    year: "2025",
    summary:
      "A modern project management workspace designed for product teams who need dynamic Kanban boards, live status visibility, and granular role-based permissions.",
    challenge:
      "Product teams needed clear task visibility and structured access levels without the friction, clutter, or lag of bloated legacy project trackers.",
    outcome:
      "Replaced fragmented task spreadsheets with instant Kanban visibility, reduced status-sync overhead across teams, and enforced clean role-based access for project leads.",
    metrics: [
      { value: "Live", label: "Real-time board sync" },
      { value: "RBAC", label: "Role-based permissions" },
      { value: "Zero-lag", label: "Fast daily workflow" },
    ],
    stack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "REST API"],
    featured: true,
  },
  {
    slug: "carshroom-dealership",
    shortSlug: "carshroom",
    title: "Luxury dealership showroom & inventory platform",
    client: "CarShroom",
    sector: "Automotive & Retail",
    year: "2025",
    summary:
      "A high-end car dealership web application pairing a fast showroom browsing experience with structured vehicle inventory management.",
    challenge:
      "Showcasing high-ticket vehicle inventory required fast filtering, clean specification comparisons, and maintainable backend inventory control.",
    outcome:
      "Cut showroom browsing friction for high-ticket buyers, standardized vehicle specification pages, and decoupled inventory updates so staff can manage listings safely.",
    metrics: [
      { value: "Fast", label: "Vehicle spec filtering" },
      { value: "Catalog", label: "Structured inventory" },
      { value: "Decoupled", label: "Clean admin boundary" },
    ],
    stack: ["Go", "MySQL", "PHP", "JavaScript", "REST API"],
  },
  {
    slug: "coinlens-tracker",
    shortSlug: "coinlens",
    title: "Real-time crypto dashboard & personal watchlist",
    client: "CoinLens",
    sector: "Analytics & Dashboards",
    year: "2025",
    summary:
      "A cryptocurrency tracking application delivering interactive trend charts, clear market telemetry, and persistent personal watchlists.",
    challenge:
      "Real-time financial dashboards frequently become cluttered or sluggish when visualizing live market data across multiple assets.",
    outcome:
      "Clarified multi-asset market monitoring in one uncluttered console, enabling faster trend checks and persistent personal watchlists across desktop and mobile.",
    metrics: [
      { value: "Live", label: "Market trend charts" },
      { value: "Custom", label: "Personal watchlists" },
      { value: "Mobile", label: "Responsive console" },
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "REST API"],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
