import { ReactNode } from "react";
import {
  FaLayerGroup,
  FaRobot,
  FaGlobeAsia,
  FaChartLine,
  FaTachometerAlt,
  FaBolt,
  FaServer,
} from "react-icons/fa";

export interface ServiceItem {
  id: string;
  icon: ReactNode;
  title: string;
  desc: string;
  longDesc: string;
  features: string[];
}

export const servicesData: ServiceItem[] = [
  {
    id: "full-stack-apps",
    icon: <FaLayerGroup size={22} />,
    title: "Full-stack web apps",
    desc: "Data-intensive SaaS workspaces and e-commerce marketplaces built with React, Next.js, Vue.js, Go, and Laravel.",
    longDesc:
      "We architect and ship complete web applications from database schema to responsive UI — pairing React, Next.js, or Vue.js frontends with structured Go or Laravel APIs. Built for real workflows like multi-user marketplaces, Kanban collaboration tools, and role-based platforms that stay clean as features grow.",
    features: [
      "React, Next.js & Vue.js frontends",
      "Go (Golang) & Laravel RESTful APIs",
      "MySQL & MongoDB data modeling",
      "Authentication & role-based access control",
    ],
  },
  {
    id: "process-automation",
    icon: <FaRobot size={22} />,
    title: "Enterprise automation & OCR",
    desc: "Internal operations tools, procurement flows, AI invoice scanning, multi-tier approvals, and payment integrations.",
    longDesc:
      "Manual spreadsheets and email approvals break down fast under real transaction volume. We build custom internal tools — like end-to-end procurement platforms with Mindee AI OCR invoice extraction, multi-tier approval chains, and automated payment disbursements via Xendit.",
    features: [
      "AI-powered OCR & document extraction",
      "Multi-tier approval & audit workflows",
      "Payment gateway & disbursement APIs (Xendit)",
      "ERP & internal operations portals",
    ],
  },
  {
    id: "headless-cms",
    icon: <FaGlobeAsia size={22} />,
    title: "Headless CMS & revamps",
    desc: "Decoupled Next.js + Headless WordPress architectures with custom PHP APIs and multi-market localization.",
    longDesc:
      "When legacy sites slow down marketing and SEO teams, we rebuild the frontend on Next.js App Router while keeping editorial publishing effortless through Headless WordPress and custom PHP REST endpoints — engineered cleanly for multi-locale international markets.",
    features: [
      "Next.js App Router + Headless WordPress",
      "Custom PHP REST API endpoints",
      "Multi-locale i18n across regional markets",
      "Editorial & SEO team workflow tooling",
    ],
  },
  {
    id: "dashboards-ui",
    icon: <FaChartLine size={22} />,
    title: "Interactive dashboards & UI",
    desc: "Responsive analytics consoles, live charts, Kanban boards, and semantic component systems built in TypeScript.",
    longDesc:
      "Complex data deserves clear interfaces. We engineer interactive dashboards, real-time tracking views, custom watchlists, and drag-and-drop workspaces in React, TypeScript, and Tailwind CSS — prioritizing visual hierarchy, responsiveness, and maintainable UI primitives.",
    features: [
      "Live data visualization & chart views",
      "Dynamic Kanban & collaborative workspaces",
      "Responsive TypeScript & Tailwind systems",
      "Reusable component & token architecture",
    ],
  },
  {
    id: "performance-seo",
    icon: <FaTachometerAlt size={22} />,
    title: "Core Web Vitals & SEO",
    desc: "LCP and CLS optimization, modern SSR/ISR rendering, asset compression, and GTM attribution tracking.",
    longDesc:
      "Speed directly moves search visibility and conversion. We audit high-traffic pages, fix layout shifts and slow LCP bottlenecks, implement aggressive asset compression and rendering strategies, and wire clean Google Tag Manager attribution so growth decisions rest on real data.",
    features: [
      "Core Web Vitals (LCP, CLS, INP) tuning",
      "SSR, ISR & modern asset compression",
      "Technical SEO & structured metadata",
      "GTM & marketing attribution tracking",
    ],
  },
  {
    id: "landing-pages",
    icon: <FaBolt size={22} />,
    title: "High-conversion pages",
    desc: "Performance-focused landing pages engineered for fast load times, clear hierarchy, and measurable lead capture.",
    longDesc:
      "Every campaign page has one job: load fast, explain the offer clearly, and convert the right visitor. We redesign and engineer focused landing pages on Next.js with semantic markup, crisp mobile layouts, and full event tracking wired in from day one.",
    features: [
      "Conversion-focused page redesigns",
      "Sub-second static & edge delivery",
      "Event tracking & analytics instrumentation",
      "Mobile-first responsive implementation",
    ],
  },
  {
    id: "backend-apis",
    icon: <FaServer size={22} />,
    title: "Backend & API systems",
    desc: "Clean RESTful APIs in Go and Laravel/PHP backed by MySQL or MongoDB — built for clarity and longevity.",
    longDesc:
      "Reliable products start with clear backend contracts. We design and build modular REST APIs in Go and Laravel/PHP, structure relational MySQL or document MongoDB schemas, and cleanly separate business logic from presentation layers so your team can iterate without regressions.",
    features: [
      "Go (Golang) & Laravel REST APIs",
      "MySQL & MongoDB query optimization",
      "Third-party payment & AI API integration",
      "Clean Git & CI/CD deployment workflows",
    ],
  },
];
