export interface Metric {
  value: string;
  label: string;
}

export interface Project {
  slug: string;
  title: string;
  client: string;
  sector: string;
  year: string;
  summary: string;
  challenge: string;
  outcome: string;
  metrics: Metric[];
  stack: string[];
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: "scaleocean-platform",
    title: "Multi-market ERP web platform, rebuilt headless",
    client: "ScaleOcean",
    sector: "Enterprise ERP & Web",
    year: "2026",
    summary:
      "A from-scratch revamp of a regional ERP web presence using Next.js 16, React 19, and a decoupled Headless WordPress CMS with custom PHP REST APIs.",
    challenge:
      "High-traffic ERP pages across five Southeast Asian markets struggled with Core Web Vitals bottlenecks (LCP/CLS) and fragmented publishing workflows for content and SEO teams.",
    outcome:
      "Delivered a decoupled Next.js App Router frontend backed by custom PHP REST APIs, multi-locale i18n routing, and faster editorial workflows across Indonesia, Singapore, Malaysia, the Philippines, and Thailand.",
    metrics: [
      { value: "5", label: "SEA markets served" },
      { value: "i18n", label: "Multi-locale routing" },
      { value: "CWV", label: "LCP & CLS optimized" },
    ],
    stack: ["Next.js", "React 19", "TypeScript", "Headless WordPress", "PHP"],
    featured: true,
  },
  {
    slug: "boxq-procurement",
    title: "End-to-end automated procurement with AI OCR",
    client: "BoxQ",
    sector: "Enterprise Automation",
    year: "2025",
    summary:
      "An automated procurement platform featuring AI-powered OCR for invoice scanning, multi-tier approval chains, and automated payment disbursements.",
    challenge:
      "Manual invoice data entry, scattered approval sign-offs, and disconnected payout tools slowed down finance operations and introduced compliance gaps.",
    outcome:
      "Built a Vue.js and TypeScript workspace backed by Laravel and MongoDB, integrating Mindee AI OCR for automated invoice parsing and Xendit for direct vendor disbursements.",
    metrics: [
      { value: "AI OCR", label: "Mindee invoice scan" },
      { value: "Multi-tier", label: "Approval routing" },
      { value: "Xendit", label: "Auto disbursement" },
    ],
    stack: ["Vue.js", "TypeScript", "Laravel", "MongoDB", "Mindee AI", "Xendit"],
    featured: true,
  },
  {
    slug: "grailify-marketplace",
    title: "High-value marketplace engineered on Go & Next.js",
    client: "Grailify",
    sector: "E-Commerce & Marketplace",
    year: "2025",
    summary:
      "A full-featured e-commerce platform enabling buyers and sellers to trade curated high-value items with fast discovery and clean transaction flows.",
    challenge:
      "Peer-to-peer marketplaces for high-value items need snappy catalog filtering, trustworthy listing states, and a backend engineered for clean concurrency.",
    outcome:
      "Engineered a modular Go REST backend paired with a responsive Next.js and TypeScript storefront handling catalog search, seller listings, and structured order flows.",
    metrics: [
      { value: "Go", label: "Concurrent REST API" },
      { value: "Next.js", label: "Responsive storefront" },
      { value: "2-sided", label: "Buyer & seller flows" },
    ],
    stack: ["Next.js", "TypeScript", "Go", "REST API", "Tailwind CSS"],
    featured: true,
  },
  {
    slug: "planify-workspace",
    title: "Real-time Kanban & team project workspace",
    client: "Planify",
    sector: "SaaS & Productivity",
    year: "2025",
    summary:
      "A modern full-stack project management application designed for team collaboration with dynamic Kanban boards, live updates, and role-based permissions.",
    challenge:
      "Product teams needed clear task visibility and structured access levels without the friction or lag of bloated legacy project trackers.",
    outcome:
      "Built a full-stack Kanban application with dynamic board management, real-time state updates, and granular role-based access control for streamlined team workflows.",
    metrics: [
      { value: "Kanban", label: "Dynamic task boards" },
      { value: "RBAC", label: "Role-based access" },
      { value: "Live", label: "Real-time updates" },
    ],
    stack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "REST API"],
  },
  {
    slug: "carshroom-dealership",
    title: "Luxury dealership showroom on Go & MySQL",
    client: "CarShroom",
    sector: "Automotive & Retail",
    year: "2025",
    summary:
      "A high-end car dealership web application pairing a custom PHP/JavaScript showroom frontend with a dedicated Go and MySQL RESTful API backend.",
    challenge:
      "Showcasing high-ticket vehicle inventory required fast filtering, clean specification layouts, and decoupled backend management.",
    outcome:
      "Architected a RESTful API in Go backed by MySQL serving structured vehicle inventory to a clean, responsive PHP/HTML/CSS/JS showroom experience.",
    metrics: [
      { value: "Go + SQL", label: "Dedicated REST API" },
      { value: "Catalog", label: "Structured inventory" },
      { value: "Decoupled", label: "Clean API boundary" },
    ],
    stack: ["Go", "MySQL", "PHP", "JavaScript", "REST API"],
  },
  {
    slug: "coinlens-tracker",
    title: "Real-time crypto dashboard & personal watchlist",
    client: "CoinLens",
    sector: "Analytics & Dashboards",
    year: "2025",
    summary:
      "A cryptocurrency tracking application featuring an interactive dashboard, live market trend charts, and a custom personal watchlist.",
    challenge:
      "Real-time financial dashboards can easily become cluttered or sluggish when visualizing live market data across multiple assets.",
    outcome:
      "Designed and built a fast, responsive React and TypeScript interface with interactive trend charts, clear market telemetry, and persistent user watchlists.",
    metrics: [
      { value: "Live", label: "Interactive charts" },
      { value: "Custom", label: "Personal watchlist" },
      { value: "UI", label: "Responsive console" },
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "REST API"],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
