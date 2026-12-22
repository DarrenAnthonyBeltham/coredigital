export interface SolutionBlueprint {
  id: string;
  href: string;
  category: string;
  tabTitle: string;
  title: string;
  summary: string;
  problem: string;
  outcome: string;
  highlights: { value: string; label: string }[];
  features: string[];
}

export const solutions: SolutionBlueprint[] = [
  {
    id: "procurement-automation",
    href: "/services/ai-automation",
    category: "B2B Automation & Finance",
    tabTitle: "Operations & AI Automation",
    title: "Automated Procurement, AI OCR & Multi-Tier Approvals",
    summary:
      "Custom internal web platforms for companies replacing manual spreadsheets with AI invoice capture, structured approvals, and real-time spend visibility.",
    problem:
      "Manual invoice data entry, scattered approvals across chat and email, and slow vendor payouts prone to errors and audit gaps.",
    outcome:
      "Faster finance cycles, audit-ready approval logs for leadership, and operations teams freed from repetitive manual data entry.",
    highlights: [
      { value: "AI OCR", label: "Automated invoice parsing" },
      { value: "Multi-tier", label: "Flexible approval routing" },
      { value: "Audit-ready", label: "Clean compliance trail" },
    ],
    features: [
      "AI OCR Invoice & PO Capture",
      "Multi-Tier Approvals",
      "Payment Gateway Sync",
      "Role-Based Access (RBAC)",
      "Live Finance Reporting",
    ],
  },
  {
    id: "ecommerce-marketplace",
    href: "/services/ecommerce-conversion",
    category: "E-Commerce & Marketplace",
    tabTitle: "E-Commerce & Marketplace",
    title: "High-Speed E-Commerce, B2B Catalogs & Mobile-First Checkout",
    summary:
      "Custom storefronts, distributor ordering portals, and two-sided marketplaces engineered for search visibility and frictionless mobile conversion.",
    problem:
      "Slow mobile catalogs, clunky product filtering, and checkout friction that quietly costs qualified orders.",
    outcome:
      "Faster product discovery, stronger organic SEO reach across catalog pages, and higher inquiry-to-order conversion on mobile.",
    highlights: [
      { value: "SEO-Ready", label: "Indexable catalog pages" },
      { value: "Mobile 1st", label: "Fast responsive checkout" },
      { value: "Multi-role", label: "Buyer, seller & admin" },
    ],
    features: [
      "Instant Catalog Filtering",
      "Checkout & Payment Sync",
      "Product Page SEO Schema",
      "Agent / Reseller Portal",
      "WhatsApp Order Alerts",
    ],
  },
  {
    id: "corporate-seo-platform",
    href: "/services/web-platforms",
    category: "Corporate Web & SEO",
    tabTitle: "Business Web & Dashboards",
    title: "High-Performance Corporate Websites & Live Operations Dashboards",
    summary:
      "Fast corporate websites engineered with technical SEO to capture qualified leads, paired with tailored dashboards to track team and revenue KPIs.",
    problem:
      "Slow legacy sites bottleneck marketing updates while leads, project status, and KPIs stay trapped across disconnected spreadsheets.",
    outcome:
      "Stronger search visibility, measurable lead tracking via GA4 and WhatsApp, and clear executive visibility in one unified workspace.",
    highlights: [
      { value: "SEO", label: "Technical foundations built in" },
      { value: "95+", label: "Lighthouse Perf standard" },
      { value: "Live KPI", label: "Unified exec dashboards" },
    ],
    features: [
      "Technical SEO & JSON-LD",
      "Easy Marketing CMS",
      "KPI & Kanban Dashboards",
      "GA4, GTM & WA Tracking",
      "100% Code Ownership",
    ],
  },
];
