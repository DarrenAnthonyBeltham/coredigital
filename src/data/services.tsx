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
  titleEn: string;
  desc: string;
  descEn: string;
  outcome?: string;
  outcomeEn?: string;
  longDesc: string;
  features: string[];
  featuresEn: string[];
}

export const corePillars: ServiceItem[] = [
  {
    id: "web-platforms",
    pillar: true,
    icon: <FaGlobeAsia size={22} />,
    title: "Platform Web & SEO Performa Tinggi",
    titleEn: "High-Performance Web Platforms",
    desc: "Website korporasi Next.js, platform multi-bahasa ID/EN, dan headless CMS yang dirancang cepat di Google dan kuat menghasilkan prospek.",
    descEn:
      "SEO-ready marketing sites, multi-locale Next.js platforms, and headless CMS rebuilds engineered for speed and lead conversion.",
    outcome:
      "LCP produksi <1.2 detik, skor Lighthouse 95+, dan alur publikasi konten lebih cepat di pasar ID & EN.",
    outcomeEn:
      "Sub-1.2s production LCP, 95+ Lighthouse scores, and faster editorial publishing across ID / EN markets.",
    longDesc:
      "Website lambat yang penuh plugin diam-diam membakar anggaran iklan dan menurunkan peringkat organik. Kami merancang platform Next.js custom — termasuk website korporasi multi-pasar, headless CMS, dan SEO teknis ID/EN — agar tim marketing bergerak lebih cepat sementara Core Web Vitals tetap hijau di produksi.",
    features: [
      "Website B2B / storefront custom berbasis Next.js",
      "Headless CMS & alur publikasi konten yang rapi",
      "Arsitektur SEO multi-bahasa ID / EN & schema JSON-LD",
      "Pelacakan GA4, GTM & event konversi WhatsApp",
    ],
    featuresEn: [
      "Custom Next.js App Router storefront or B2B site",
      "Headless CMS & structured editorial workflows",
      "Multi-locale ID / EN SEO architecture & schema",
      "GA4, GTM & conversion event instrumentation",
    ],
  },
  {
    id: "ai-automation",
    pillar: true,
    icon: <FaRobot size={22} />,
    title: "Aplikasi Internal & Otomasi AI",
    titleEn: "Custom Internal Tools & AI Automation",
    desc: "Aplikasi web full-stack, portal procurement, ekstraksi dokumen AI OCR, approval berjenjang, dan integrasi pembayaran otomatis.",
    descEn:
      "Full-stack web apps, procurement portals, AI OCR document extraction, multi-tier approvals, and payment gateway workflows.",
    outcome:
      "Pangkas input spreadsheet berulang, percepat approval lintas divisi, dan otomatisasi pencairan vendor.",
    outcomeEn:
      "Eliminate repetitive spreadsheet entry, compress multi-tier approvals, and automate disbursements & internal ops.",
    longDesc:
      "Spreadsheet manual dan persetujuan lewat grup chat menghambat operasional saat volume transaksi meningkat. Kami membangun aplikasi web internal yang handal — mulai dari pemindaian invoice AI OCR, antrean approval berbasis peran, hingga integrasi pencairan dana payment gateway dan API internal.",
    features: [
      "Ekstraksi dokumen & invoice otomatis berbasis AI OCR",
      "Alur approval berjenjang & log audit lengkap",
      "Integrasi payment gateway & API pencairan dana",
      "Portal internal berbasis hak akses peran (RBAC)",
    ],
    featuresEn: [
      "AI-powered OCR & document parsing workflows",
      "Multi-tier approval queues & audit trails",
      "Payment gateway & Xendit disbursement APIs",
      "Role-based internal portals & clean REST APIs",
    ],
  },
  {
    id: "ecommerce-conversion",
    pillar: true,
    icon: <FaShoppingCart size={22} />,
    title: "E-Commerce & Redesign Konversi",
    titleEn: "E-Commerce & Conversion Redesign",
    desc: "Marketplace dua sisi, katalog produk B2B/agen, dan redesign landing page yang berfokus pada peningkatan pesanan & prospek nyata.",
    descEn:
      "Two-sided marketplaces, high-ticket catalogs, and landing-page redesigns focused on measurable revenue and inquiry lift.",
    outcome:
      "Checkout mobile lebih ringkas, rasio prospek berkualitas lebih tinggi, dan atribusi kampanye yang jelas.",
    outcomeEn:
      "Faster mobile checkout paths, higher qualified inquiry rates, and clear attribution on every campaign dollar.",
    longDesc:
      "Ketika pengunjung langsung menutup halaman di ponsel atau bingung mencari produk, redesign tidak cukup hanya ganti tampilan. Kami membangun ulang katalog, alur checkout, dan landing page kampanye berdasarkan hambatan konversi nyata — dipadukan dengan kecepatan frontend dan SEO teknis.",
    features: [
      "Arsitektur marketplace & katalog produk cepat",
      "Alur checkout & form prospek mobile-first",
      "Optimasi Core Web Vitals (LCP, CLS, INP)",
      "Tracking konversi & migrasi SEO yang aman",
    ],
    featuresEn: [
      "Two-sided marketplace & catalog architecture",
      "Mobile-first checkout & lead-capture flows",
      "Core Web Vitals (LCP, CLS, INP) optimization",
      "Conversion tracking & SEO migration safety",
    ],
  },
];

export const specializedServices: ServiceItem[] = [
  {
    id: "full-stack-apps",
    icon: <FaLayerGroup size={22} />,
    title: "Aplikasi web full-stack",
    titleEn: "Full-stack web apps",
    desc: "Workspace SaaS dan marketplace intensif data dengan arsitektur frontend & backend modern yang rapi.",
    descEn:
      "Data-intensive SaaS workspaces and marketplaces built with modern frontend and backend architecture.",
    longDesc:
      "Kami merancang dan mengirim aplikasi web lengkap dari skema database hingga antarmuka responsif — ideal untuk marketplace multi-pengguna, sistem kolaborasi tim, maupun platform berbasis peran yang mudah dikembangkan.",
    features: [
      "Antarmuka web responsif & cepat",
      "RESTful API terstruktur & terdokumentasi",
      "Pemodelan database relasional & dokumen",
      "Autentikasi & kontrol akses berbasis peran",
    ],
    featuresEn: [
      "Responsive, high-speed web frontends",
      "Structured & documented RESTful APIs",
      "Relational & document data modeling",
      "Authentication & role-based access control",
    ],
  },
  {
    id: "process-automation",
    icon: <FaRobot size={22} />,
    title: "Otomasi bisnis & AI OCR",
    titleEn: "Enterprise automation & OCR",
    desc: "Sistem operasional internal, alur procurement, pemindaian invoice AI, approval berjenjang, dan integrasi pembayaran.",
    descEn:
      "Internal operations tools, procurement flows, AI invoice scanning, multi-tier approvals, and payment integrations.",
    longDesc:
      "Input manual dan approval lewat email rawan selisih saat volume meningkat. Kami membangun sistem otomasi internal lengkap dengan ekstraksi dokumen AI OCR, rantai persetujuan berjenjang, dan integrasi pencairan dana otomatis.",
    features: [
      "Ekstraksi dokumen & invoice berbasis AI OCR",
      "Alur approval & jejak audit otomatis",
      "Integrasi payment gateway & API pencairan",
      "Portal operasional & ERP ringan",
    ],
    featuresEn: [
      "AI-powered OCR & document extraction",
      "Multi-tier approval & audit workflows",
      "Payment gateway & disbursement APIs",
      "ERP & internal operations portals",
    ],
  },
  {
    id: "headless-cms",
    icon: <FaGlobeAsia size={22} />,
    title: "Headless CMS & revamp",
    titleEn: "Headless CMS & revamps",
    desc: "Migrasi website lama ke arsitektur modern yang super cepat namun tetap mudah diedit oleh tim marketing.",
    descEn:
      "Decoupled Next.js + Headless CMS architectures with custom APIs and multi-market localization.",
    longDesc:
      "Saat website lama memperlambat tim marketing dan SEO, kami membangun ulang frontend agar super cepat sementara tim konten tetap mengelola artikel dengan nyaman — siap untuk pasar lokal maupun regional.",
    features: [
      "Frontend modern terpisah dari CMS",
      "Integrasi endpoint API custom",
      "Dukungan multi-bahasa lintas negara",
      "Alur kerja editorial ramah tim SEO",
    ],
    featuresEn: [
      "Decoupled high-speed frontend + CMS",
      "Custom REST API endpoints",
      "Multi-locale i18n across regional markets",
      "Editorial & SEO team workflow tooling",
    ],
  },
  {
    id: "dashboards-ui",
    icon: <FaChartLine size={22} />,
    title: "Dashboard interaktif & UI",
    titleEn: "Interactive dashboards & UI",
    desc: "Konsol analitik real-time, grafik performa, papan kerja tim, dan sistem komponen yang konsisten.",
    descEn:
      "Responsive analytics consoles, live charts, Kanban boards, and semantic component systems.",
    longDesc:
      "Data bisnis kompleks butuh tampilan yang jernih. Kami merancang dashboard interaktif, pelaporan real-time, dan sistem UI reusable agar keputusan operasional lebih cepat dan akurat.",
    features: [
      "Visualisasi data & grafik interaktif",
      "Workspace kolaboratif & filter cepat",
      "Sistem desain responsif di desktop & mobile",
      "Komponen UI modular yang mudah dirawat",
    ],
    featuresEn: [
      "Live data visualization & chart views",
      "Collaborative workspaces & fast filtering",
      "Responsive desktop & mobile design system",
      "Reusable component & token architecture",
    ],
  },
  {
    id: "performance-seo",
    icon: <FaTachometerAlt size={22} />,
    title: "Core Web Vitals & SEO",
    titleEn: "Core Web Vitals & SEO",
    desc: "Optimasi kecepatan LCP & CLS, rendering SSR/ISR modern, kompresi aset, dan tracking atribusi GA4/GTM.",
    descEn:
      "LCP and CLS optimization, modern SSR/ISR rendering, asset compression, and GTM attribution tracking.",
    longDesc:
      "Kecepatan berpengaruh langsung pada peringkat Google dan rasio konversi. Kami mengaudit halaman utama, memangkas beban skrip & gambar, dan memasang tracking konversi rapi agar keputusan marketing berbasis data.",
    features: [
      "Optimasi Core Web Vitals (LCP, CLS, INP)",
      "Strategi SSR, ISR & kompresi aset modern",
      "SEO teknis, sitemap & metadata terstruktur",
      "Instrumentasi GA4, GTM & event WhatsApp",
    ],
    featuresEn: [
      "Core Web Vitals (LCP, CLS, INP) tuning",
      "SSR, ISR & modern asset compression",
      "Technical SEO & structured metadata",
      "GA4, GTM & marketing attribution tracking",
    ],
  },
  {
    id: "landing-pages",
    icon: <FaBolt size={22} />,
    title: "Landing page konversi",
    titleEn: "High-conversion pages",
    desc: "Halaman kampanye berfokus performa tinggi, hierarki pesan tajam, dan penangkapan prospek terukur.",
    descEn:
      "Performance-focused landing pages engineered for fast load times, clear hierarchy, and measurable lead capture.",
    longDesc:
      "Setiap halaman iklan punya satu tugas: terbuka cepat, menjelaskan nilai bisnis dengan jernih, dan mendorong pengunjung menghubungi tim Anda. Kami membangun landing page responsif lengkap dengan tracking event sejak hari pertama.",
    features: [
      "Redesign halaman kampanye fokus konversi",
      "Pengiriman halaman statis & edge super cepat",
      "Pelacakan klik WhatsApp & pengiriman form",
      "Tampilan rapi & cepat di layar smartphone",
    ],
    featuresEn: [
      "Conversion-focused page redesigns",
      "Sub-second static & edge delivery",
      "Event tracking & analytics instrumentation",
      "Mobile-first responsive implementation",
    ],
  },
  {
    id: "backend-apis",
    icon: <FaServer size={22} />,
    title: "Sistem backend & API",
    titleEn: "Backend & API systems",
    desc: "RESTful API yang bersih, aman, dan mudah dikembangkan untuk menghubungkan web, aplikasi mobile, dan pihak ketiga.",
    descEn:
      "Clean, scalable RESTful APIs built for clarity, integrations, and long-term maintainability.",
    longDesc:
      "Produk digital yang stabil berawal dari kontrak API yang rapi. Kami merancang layanan backend modular, mengoptimalkan kueri database, dan mengintegrasikan layanan pembayaran maupun AI dengan aman.",
    features: [
      "Desain & pengembangan REST API modular",
      "Optimasi performa kueri database",
      "Integrasi payment gateway, WA & API AI",
      "Alur deployment Git & CI/CD rapi",
    ],
    featuresEn: [
      "Modular REST API architecture",
      "Database query & schema optimization",
      "Third-party payment & AI API integration",
      "Clean Git & CI/CD deployment workflows",
    ],
  },
];

export const servicesData: ServiceItem[] = [...corePillars, ...specializedServices];
