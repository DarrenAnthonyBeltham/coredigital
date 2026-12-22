import { ReactNode } from "react";
import {
  FaLayerGroup,
  FaRobot,
  FaShoppingCart,
  FaGlobeAsia,
  FaChartLine,
  FaTachometerAlt,
  FaBolt,
  FaServer,
} from "react-icons/fa";

export interface ServiceItem {
  id: string;
  pillar?: boolean;
  icon: ReactNode;
  title: string;
  titleId: string;
  desc: string;
  descId: string;
  outcome?: string;
  outcomeId?: string;
  longDesc: string;
  features: string[];
  featuresId: string[];
}

export const corePillars: ServiceItem[] = [
  {
    id: "web-platforms",
    pillar: true,
    icon: <FaGlobeAsia size={22} />,
    title: "High-Performance Web Platforms",
    titleId: "Platform Web & SEO Performa Tinggi",
    desc: "SEO-ready marketing sites, multi-locale Next.js platforms, and headless CMS rebuilds engineered for speed and lead conversion.",
    descId:
      "Website korporasi Next.js, platform multi-bahasa ID/EN, dan headless CMS yang dirancang cepat di Google dan kuat menghasilkan prospek.",
    outcome:
      "Sub-1.2s production LCP, 95+ Lighthouse scores, and faster editorial publishing across regional markets.",
    outcomeId:
      "LCP produksi <1.2 detik, skor Lighthouse 95+, dan alur publikasi konten lebih cepat di pasar ID & EN.",
    longDesc:
      "Slow, plugin-heavy websites quietly burn ad budget and erode organic rankings. We architect custom Next.js platforms — including multi-market corporate sites, headless CMS rebuilds, and technical SEO — so marketing teams ship faster while Core Web Vitals stay green in production.",
    features: [
      "Custom Next.js App Router storefront or B2B site",
      "Headless CMS & structured editorial workflows",
      "Multi-locale SEO architecture & schema",
      "GA4, GTM & conversion event instrumentation",
    ],
    featuresId: [
      "Website B2B / storefront custom berbasis Next.js",
      "Headless CMS & alur publikasi konten rapi",
      "Arsitektur SEO multi-bahasa ID / EN & schema JSON-LD",
      "Pelacakan GA4, GTM & event konversi WhatsApp",
    ],
  },
  {
    id: "ai-automation",
    pillar: true,
    icon: <FaRobot size={22} />,
    title: "Custom Internal Tools & AI Automation",
    titleId: "Aplikasi Internal & Otomasi AI",
    desc: "Full-stack web apps, procurement portals, AI OCR document extraction, multi-tier approvals, and payment gateway workflows.",
    descId:
      "Aplikasi web full-stack, portal procurement, ekstraksi dokumen AI OCR, approval berjenjang, dan integrasi pembayaran otomatis.",
    outcome:
      "Eliminate repetitive spreadsheet entry, compress multi-tier approvals, and automate disbursements & internal ops.",
    outcomeId:
      "Pangkas input spreadsheet berulang, percepat approval lintas divisi, dan otomatisasi pencairan vendor.",
    longDesc:
      "Manual spreadsheets and approvals buried in group chats stall operations as transaction volume grows. We build dependable internal web applications — from AI OCR invoice scanning and role-based approval queues to payment-gateway disbursements and internal APIs.",
    features: [
      "AI-powered OCR & document parsing workflows",
      "Multi-tier approval queues & audit trails",
      "Payment gateway & Xendit disbursement APIs",
      "Role-based internal portals & clean REST APIs",
    ],
    featuresId: [
      "Ekstraksi dokumen & invoice otomatis berbasis AI OCR",
      "Alur approval berjenjang & log audit lengkap",
      "Integrasi payment gateway & API pencairan dana",
      "Portal internal berbasis hak akses peran (RBAC)",
    ],
  },
  {
    id: "ecommerce-conversion",
    pillar: true,
    icon: <FaShoppingCart size={22} />,
    title: "E-Commerce & Conversion Redesign",
    titleId: "E-Commerce & Redesign Konversi",
    desc: "Two-sided marketplaces, high-ticket catalogs, and landing-page redesigns focused on measurable revenue and inquiry lift.",
    descId:
      "Marketplace dua sisi, katalog produk B2B/agen, dan redesign landing page yang berfokus pada peningkatan pesanan & prospek nyata.",
    outcome:
      "Faster mobile checkout paths, higher qualified inquiry rates, and clear attribution on every campaign dollar.",
    outcomeId:
      "Checkout mobile lebih ringkas, rasio prospek berkualitas lebih tinggi, dan atribusi kampanye yang jelas.",
    longDesc:
      "When visitors abandon pages on mobile or can't find the right product, a visual refresh isn't enough. We rebuild catalogs, checkout flows, and campaign landing pages around real conversion friction — paired with frontend speed and technical SEO.",
    features: [
      "Two-sided marketplace & catalog architecture",
      "Mobile-first checkout & lead-capture flows",
      "Core Web Vitals (LCP, CLS, INP) optimization",
      "Conversion tracking & SEO migration safety",
    ],
    featuresId: [
      "Arsitektur marketplace & katalog produk cepat",
      "Alur checkout & form prospek mobile-first",
      "Optimasi Core Web Vitals (LCP, CLS, INP)",
      "Tracking konversi & migrasi SEO yang aman",
    ],
  },
];

export const specializedServices: ServiceItem[] = [
  {
    id: "full-stack-apps",
    icon: <FaLayerGroup size={22} />,
    title: "Full-stack web apps",
    titleId: "Aplikasi web full-stack",
    desc: "Data-intensive SaaS workspaces and marketplaces built with modern frontend and backend architecture.",
    descId: "Workspace SaaS dan marketplace intensif data dengan arsitektur frontend & backend modern yang rapi.",
    longDesc:
      "We design and ship complete web applications from database schema to responsive interface — ideal for multi-user marketplaces, team collaboration systems, and role-based platforms built to evolve.",
    features: [
      "Responsive, high-speed web frontends",
      "Structured & documented RESTful APIs",
      "Relational & document data modeling",
      "Authentication & role-based access control",
    ],
    featuresId: [
      "Antarmuka web responsif & cepat",
      "RESTful API terstruktur & terdokumentasi",
      "Pemodelan database relasional & dokumen",
      "Autentikasi & kontrol akses berbasis peran",
    ],
  },
  {
    id: "process-automation",
    icon: <FaRobot size={22} />,
    title: "Enterprise automation & OCR",
    titleId: "Otomasi bisnis & AI OCR",
    desc: "Internal operations tools, procurement flows, AI invoice scanning, multi-tier approvals, and payment integrations.",
    descId: "Sistem operasional internal, alur procurement, pemindaian invoice AI, approval berjenjang, dan integrasi pembayaran.",
    longDesc:
      "Manual entry and email-based approvals invite errors as volume climbs. We build end-to-end internal automation with AI OCR document extraction, multi-tier approval chains, and automated disbursement integrations.",
    features: [
      "AI-powered OCR & document extraction",
      "Multi-tier approval & audit workflows",
      "Payment gateway & disbursement APIs",
      "ERP & internal operations portals",
    ],
    featuresId: [
      "Ekstraksi dokumen & invoice berbasis AI OCR",
      "Alur approval & jejak audit otomatis",
      "Integrasi payment gateway & API pencairan",
      "Portal operasional & ERP ringan",
    ],
  },
  {
    id: "headless-cms",
    icon: <FaGlobeAsia size={22} />,
    title: "Headless CMS & revamps",
    titleId: "Headless CMS & revamp",
    desc: "Decoupled Next.js + Headless CMS architectures with custom APIs and multi-market localization.",
    descId: "Migrasi website lama ke arsitektur modern yang super cepat namun tetap mudah diedit oleh tim marketing.",
    longDesc:
      "When a legacy site slows down marketing and SEO, we rebuild the frontend for speed while content teams keep publishing comfortably — ready for local and regional markets.",
    features: [
      "Decoupled high-speed frontend + CMS",
      "Custom REST API endpoints",
      "Multi-locale i18n across regional markets",
      "Editorial & SEO team workflow tooling",
    ],
    featuresId: [
      "Frontend modern terpisah dari CMS",
      "Integrasi endpoint API custom",
      "Dukungan multi-bahasa lintas negara",
      "Alur kerja editorial ramah tim SEO",
    ],
  },
  {
    id: "dashboards-ui",
    icon: <FaChartLine size={22} />,
    title: "Interactive dashboards & UI",
    titleId: "Dashboard interaktif & UI",
    desc: "Responsive analytics consoles, live charts, Kanban boards, and semantic component systems.",
    descId: "Konsol analitik real-time, grafik performa, papan kerja tim, dan sistem komponen yang konsisten.",
    longDesc:
      "Complex business data needs a clear surface. We design interactive dashboards, real-time reporting, and reusable UI systems so operational decisions are faster and more accurate.",
    features: [
      "Live data visualization & chart views",
      "Collaborative workspaces & fast filtering",
      "Responsive desktop & mobile design system",
      "Reusable component & token architecture",
    ],
    featuresId: [
      "Visualisasi data & grafik interaktif",
      "Workspace kolaboratif & filter cepat",
      "Sistem desain responsif di desktop & mobile",
      "Komponen UI modular yang mudah dirawat",
    ],
  },
  {
    id: "performance-seo",
    icon: <FaTachometerAlt size={22} />,
    title: "Core Web Vitals & SEO",
    titleId: "Core Web Vitals & SEO",
    desc: "LCP and CLS optimization, modern SSR/ISR rendering, asset compression, and GTM attribution tracking.",
    descId: "Optimasi kecepatan LCP & CLS, rendering SSR/ISR modern, kompresi aset, dan tracking atribusi GA4/GTM.",
    longDesc:
      "Speed directly affects Google rankings and conversion rates. We audit key pages, cut script and image weight, and wire clean conversion tracking so marketing decisions are data-driven.",
    features: [
      "Core Web Vitals (LCP, CLS, INP) tuning",
      "SSR, ISR & modern asset compression",
      "Technical SEO & structured metadata",
      "GA4, GTM & marketing attribution tracking",
    ],
    featuresId: [
      "Optimasi Core Web Vitals (LCP, CLS, INP)",
      "Strategi SSR, ISR & kompresi aset modern",
      "SEO teknis, sitemap & metadata terstruktur",
      "Instrumentasi GA4, GTM & event WhatsApp",
    ],
  },
  {
    id: "landing-pages",
    icon: <FaBolt size={22} />,
    title: "High-conversion pages",
    titleId: "Landing page konversi",
    desc: "Performance-focused landing pages engineered for fast load times, clear hierarchy, and measurable lead capture.",
    descId: "Halaman kampanye berfokus performa tinggi, hierarki pesan tajam, dan penangkapan prospek terukur.",
    longDesc:
      "Every campaign page has one job: load fast, explain business value clearly, and drive visitors to contact your team. We build responsive landing pages with event tracking from day one.",
    features: [
      "Conversion-focused page redesigns",
      "Sub-second static & edge delivery",
      "Event tracking & analytics instrumentation",
      "Mobile-first responsive implementation",
    ],
    featuresId: [
      "Redesign halaman kampanye fokus konversi",
      "Pengiriman halaman statis & edge super cepat",
      "Pelacakan klik WhatsApp & pengiriman form",
      "Tampilan rapi & cepat di layar smartphone",
    ],
  },
  {
    id: "backend-apis",
    icon: <FaServer size={22} />,
    title: "Backend & API systems",
    titleId: "Sistem backend & API",
    desc: "Clean, scalable RESTful APIs built for clarity, integrations, and long-term maintainability.",
    descId: "RESTful API yang bersih, aman, dan mudah dikembangkan untuk menghubungkan web, aplikasi mobile, dan pihak ketiga.",
    longDesc:
      "Stable digital products start with clean API contracts. We design modular backend services, optimize database queries, and integrate payment and AI services securely.",
    features: [
      "Modular REST API architecture",
      "Database query & schema optimization",
      "Third-party payment & AI API integration",
      "Clean Git & CI/CD deployment workflows",
    ],
    featuresId: [
      "Desain & pengembangan REST API modular",
      "Optimasi performa kueri database",
      "Integrasi payment gateway, WA & API AI",
      "Alur deployment Git & CI/CD rapi",
    ],
  },
];

export const servicesData: ServiceItem[] = [...corePillars, ...specializedServices];
