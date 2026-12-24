import { ReactNode } from "react";
import {
  FaLayerGroup,
  FaFileInvoiceDollar,
  FaShoppingCart,
  FaGlobeAsia,
  FaChartLine,
  FaTachometerAlt,
  FaBullseye,
  FaServer,
  FaSlidersH,
  FaCodeBranch,
} from "@/components/ui/Icons";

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
    icon: <FaGlobeAsia size={18} />,
    title: "Next.js Web Platforms & SEO",
    titleId: "Platform Web Next.js & SEO",
    desc: "SEO-ready marketing sites, multi-locale Next.js platforms, and headless CMS rebuilds engineered for speed and lead conversion.",
    descId:
      "Website korporasi Next.js, platform multi-bahasa ID/EN, dan headless CMS yang dirancang cepat di Google dan kuat menghasilkan prospek.",
    outcome:
      "<1.2s LCP target, 95+ Lighthouse standard, and faster editorial publishing across regional markets.",
    outcomeId:
      "Target LCP <1,2 detik, standar Lighthouse 95+, dan alur publikasi konten lebih cepat di pasar ID & EN.",
    longDesc:
      "Slow, plugin-heavy websites quietly waste ad spend and erode organic rankings. We architect custom Next.js platforms (including multi-market corporate sites, headless CMS rebuilds, and technical SEO) so marketing teams ship independently while Core Web Vitals stay green in production.",
    features: [
      "Custom Next.js App Router storefront or B2B site",
      "Headless CMS & structured editorial workflows",
      "Multi-locale SEO architecture & JSON-LD schema",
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
    icon: <FaFileInvoiceDollar size={18} />,
    title: "Internal Tools & AI Automation",
    titleId: "Aplikasi Internal & Otomasi AI",
    desc: "Full-stack web apps, procurement portals, AI OCR document extraction, multi-tier approvals, and payment gateway workflows.",
    descId:
      "Aplikasi web full-stack, portal procurement, ekstraksi dokumen AI OCR, approval berjenjang, dan integrasi pembayaran otomatis.",
    outcome:
      "Eliminate repetitive spreadsheet entry, compress multi-tier approvals, and automate vendor disbursements.",
    outcomeId:
      "Pangkas input spreadsheet berulang, percepat approval lintas divisi, dan otomatisasi pencairan vendor.",
    longDesc:
      "Manual spreadsheets and approvals buried in group chats stall operations as transaction volume grows. We build dependable internal web applications, from AI OCR invoice scanning and role-based approval queues to payment-gateway disbursements and internal APIs.",
    features: [
      "Automated OCR & document parsing workflows",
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
    icon: <FaShoppingCart size={18} />,
    title: "E-Commerce & Conversion Redesign",
    titleId: "E-Commerce & Redesign Konversi",
    desc: "Two-sided marketplaces, B2B catalogs, and landing-page redesigns focused on measurable order and inquiry lift.",
    descId:
      "Marketplace dua sisi, katalog produk B2B/agen, dan redesign landing page yang berfokus pada peningkatan pesanan & prospek nyata.",
    outcome:
      "Shorter mobile checkout paths, higher qualified inquiry rates, and clear attribution across campaigns.",
    outcomeId:
      "Checkout mobile lebih ringkas, rasio prospek berkualitas lebih tinggi, dan atribusi kampanye yang jelas.",
    longDesc:
      "When visitors abandon pages on mobile or struggle to filter a catalog, a visual refresh is not enough. We rebuild catalogs, checkout flows, and campaign landing pages around real conversion blockers, paired with frontend speed and technical SEO.",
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
    icon: <FaLayerGroup size={18} />,
    title: "Full-stack web apps",
    titleId: "Aplikasi web full-stack",
    desc: "Data-intensive SaaS workspaces and marketplaces built with typed frontend and backend architecture.",
    descId: "Workspace SaaS dan marketplace intensif data dengan arsitektur frontend & backend terstruktur.",
    longDesc:
      "We design and ship complete web applications from database schema to responsive interface. Ideal for multi-user marketplaces, team collaboration systems, and role-based platforms built to evolve.",
    features: [
      "Responsive web frontends in React & Next.js",
      "Structured & documented RESTful APIs",
      "Relational & document data modeling",
      "Authentication & role-based access control",
    ],
    featuresId: [
      "Antarmuka web responsif berbasis React & Next.js",
      "RESTful API terstruktur & terdokumentasi",
      "Pemodelan database relasional & dokumen",
      "Autentikasi & kontrol akses berbasis peran",
    ],
  },
  {
    id: "process-automation",
    icon: <FaSlidersH size={18} />,
    title: "Operations automation & OCR",
    titleId: "Otomasi operasional & AI OCR",
    desc: "Internal operations tools, procurement flows, AI invoice scanning, multi-tier approvals, and payment integrations.",
    descId: "Sistem operasional internal, alur procurement, pemindaian invoice AI, approval berjenjang, dan integrasi pembayaran.",
    longDesc:
      "Manual entry and email-based approvals invite errors as volume climbs. We build internal automation systems with AI OCR document extraction, multi-tier approval chains, and automated disbursement integrations.",
    features: [
      "Automated OCR & document extraction",
      "Multi-tier approval & audit workflows",
      "Payment gateway & disbursement APIs",
      "ERP & internal operations portals",
    ],
    featuresId: [
      "Ekstraksi dokumen & invoice berbasis AI OCR",
      "Alur approval & jejak audit otomatis",
      "Integrasi payment gateway & API pencairan",
      "Portal operasional & integrasi ERP",
    ],
  },
  {
    id: "headless-cms",
    icon: <FaCodeBranch size={18} />,
    title: "Headless CMS & rebuilds",
    titleId: "Headless CMS & migrasi",
    desc: "Decoupled Next.js + Headless CMS architectures with custom APIs and multi-market localization.",
    descId: "Arsitektur Next.js + Headless CMS terpisah dengan API custom dan dukungan multi-bahasa untuk tim konten.",
    longDesc:
      "When a legacy site slows down marketing and SEO, we rebuild the frontend for speed while content teams keep publishing comfortably across local and regional markets.",
    features: [
      "Decoupled Next.js frontend + CMS",
      "Custom REST API endpoints",
      "Multi-locale i18n across regional markets",
      "Editorial & SEO team workflow tooling",
    ],
    featuresId: [
      "Frontend Next.js terpisah dari CMS",
      "Integrasi endpoint API custom",
      "Dukungan multi-bahasa lintas negara",
      "Alur kerja editorial ramah tim SEO",
    ],
  },
  {
    id: "dashboards-ui",
    icon: <FaChartLine size={18} />,
    title: "Interactive dashboards & UI",
    titleId: "Dashboard interaktif & UI",
    desc: "Responsive analytics consoles, live charts, Kanban boards, and semantic component systems.",
    descId: "Konsol analitik real-time, grafik performa, papan kerja tim, dan sistem komponen yang konsisten.",
    longDesc:
      "Complex business data needs a clear surface. We design interactive dashboards, real-time reporting, and reusable UI systems so operational decisions are faster and more accurate.",
    features: [
      "Data visualization & reporting views",
      "Collaborative workspaces & fast filtering",
      "Responsive desktop & mobile design system",
      "Reusable component & token architecture",
    ],
    featuresId: [
      "Visualisasi data & laporan operasional",
      "Workspace kolaboratif & filter cepat",
      "Sistem desain responsif di desktop & mobile",
      "Komponen UI modular yang mudah dirawat",
    ],
  },
  {
    id: "performance-seo",
    icon: <FaTachometerAlt size={18} />,
    title: "Core Web Vitals & SEO",
    titleId: "Core Web Vitals & SEO",
    desc: "LCP and CLS optimization, SSR/ISR rendering, asset compression, and GTM attribution tracking.",
    descId: "Optimasi kecepatan LCP & CLS, rendering SSR/ISR, kompresi aset, dan tracking atribusi GA4/GTM.",
    longDesc:
      "Speed directly affects Google rankings and conversion rates. We audit key pages, cut script and image weight, and wire clean conversion tracking so marketing decisions rest on real data.",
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
    icon: <FaBullseye size={18} />,
    title: "Conversion landing pages",
    titleId: "Landing page konversi",
    desc: "Campaign landing pages engineered for fast mobile loads, clear message hierarchy, and measurable lead capture.",
    descId: "Halaman kampanye berfokus kecepatan mobile, hierarki pesan jelas, dan pencatatan prospek terukur.",
    longDesc:
      "Every campaign page has one job: load quickly, explain business value clearly, and drive visitors to contact your team. We build responsive landing pages with event tracking from day one.",
    features: [
      "Conversion-focused page redesigns",
      "Static & edge-cached page delivery",
      "Event tracking & analytics instrumentation",
      "Mobile-first responsive implementation",
    ],
    featuresId: [
      "Redesign halaman kampanye fokus konversi",
      "Pengiriman halaman statis & edge cepat",
      "Pelacakan klik WhatsApp & pengiriman form",
      "Tampilan rapi & cepat di layar smartphone",
    ],
  },
  {
    id: "backend-apis",
    icon: <FaServer size={18} />,
    title: "Backend & API systems",
    titleId: "Sistem backend & API",
    desc: "Structured RESTful APIs built for clarity, third-party integrations, and long-term maintainability.",
    descId: "RESTful API terstruktur untuk menghubungkan web, aplikasi mobile, pembayaran, dan sistem internal.",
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
