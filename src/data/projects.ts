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
    title: "Automated procurement platform with AI OCR and approvals",
    client: "BoxQ",
    sector: "Enterprise Automation",
    year: "2025",
    summary:
      "An internal procurement platform that replaces manual invoice spreadsheets with AI OCR capture, multi-tier approval queues, and direct vendor payouts.",
    challenge:
      "Manual invoice data entry, scattered email sign-offs, and disconnected payout tools slowed finance operations and introduced compliance gaps.",
    outcome:
      "Replaced manual invoice re-entry, consolidated multi-tier finance sign-offs into one auditable queue, and integrated direct vendor payouts via Xendit.",
    metrics: [
      { value: "AI OCR", label: "Automated invoice parsing" },
      { value: "Multi-tier", label: "Auditable approval queue" },
      { value: "Xendit", label: "Direct vendor payouts" },
    ],
    stack: ["Vue.js", "TypeScript", "Laravel", "MongoDB", "Mindee AI", "Xendit"],
    featured: true,
  },
  {
    slug: "grailify-marketplace",
    shortSlug: "grailify",
    title: "Two-sided marketplace built for fast catalog discovery",
    client: "Grailify",
    sector: "E-Commerce & Marketplace",
    year: "2025",
    summary:
      "A two-sided e-commerce marketplace enabling buyers and sellers to trade curated high-value items with responsive catalog filtering and clear order states.",
    challenge:
      "Peer-to-peer marketplaces for high-value items require responsive catalog filtering, verified listing states, and a backend engineered for concurrent transactions.",
    outcome:
      "Streamlined buyer discovery across curated inventory, structured seller listing-to-payout workflows, and established a reliable two-sided order lifecycle.",
    metrics: [
      { value: "Two-sided", label: "Buyer & seller lifecycle" },
      { value: "Indexed", label: "Filtered catalog search" },
      { value: "Go API", label: "Concurrent order handling" },
    ],
    stack: ["Next.js", "TypeScript", "Go", "REST API", "Tailwind CSS"],
    featured: true,
  },
  {
    slug: "planify-workspace",
    shortSlug: "planify",
    title: "Real-time Kanban and team project workspace",
    client: "Planify",
    sector: "SaaS & Productivity",
    year: "2025",
    summary:
      "A project management workspace for product teams needing responsive Kanban boards, clear status visibility, and granular role-based permissions.",
    challenge:
      "Product teams needed clear task visibility and structured access levels without the clutter or lag of bloated legacy project trackers.",
    outcome:
      "Replaced fragmented task spreadsheets with real-time Kanban visibility, cut status-sync overhead, and enforced clean role-based permissions for project leads.",
    metrics: [
      { value: "Real-time", label: "Board state sync" },
      { value: "RBAC", label: "Role-based permissions" },
      { value: "Next.js", label: "Responsive daily UI" },
    ],
    stack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "REST API"],
    featured: true,
  },
  {
    slug: "carshroom-dealership",
    shortSlug: "carshroom",
    title: "Vehicle dealership showroom and inventory platform",
    client: "CarShroom",
    sector: "Automotive & Retail",
    year: "2025",
    summary:
      "A car dealership web application pairing a responsive showroom browsing experience with structured vehicle inventory management.",
    challenge:
      "Showcasing high-ticket vehicle inventory required clear filtering, consistent specification comparisons, and maintainable backend inventory control.",
    outcome:
      "Reduced showroom browsing friction for high-ticket buyers, standardized vehicle specification pages, and decoupled inventory updates so staff manage listings safely.",
    metrics: [
      { value: "Filtered", label: "Vehicle spec comparison" },
      { value: "Catalog", label: "Structured inventory" },
      { value: "Decoupled", label: "Clean admin boundary" },
    ],
    stack: ["Go", "MySQL", "PHP", "JavaScript", "REST API"],
  },
  {
    slug: "coinlens-tracker",
    shortSlug: "coinlens",
    title: "Market telemetry dashboard and personal watchlist",
    client: "CoinLens",
    sector: "Analytics & Dashboards",
    year: "2025",
    summary:
      "A cryptocurrency tracking console delivering interactive trend charts, clear market telemetry, and persistent personal watchlists.",
    challenge:
      "Real-time financial dashboards frequently grow cluttered or sluggish when visualizing live market data across multiple assets.",
    outcome:
      "Clarified multi-asset market monitoring in one uncluttered console, enabling faster trend checks and persistent personal watchlists across desktop and mobile.",
    metrics: [
      { value: "Charts", label: "Multi-asset telemetry" },
      { value: "Watchlist", label: "Persistent user lists" },
      { value: "Responsive", label: "Desktop & mobile UI" },
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "REST API"],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
