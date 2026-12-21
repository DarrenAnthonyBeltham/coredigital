export interface SolutionBlueprint {
  id: string;
  href: string;
  categoryId: string;
  categoryEn: string;
  tabTitleId: string;
  tabTitleEn: string;
  titleId: string;
  titleEn: string;
  summaryId: string;
  summaryEn: string;
  problemId: string;
  problemEn: string;
  outcomeId: string;
  outcomeEn: string;
  highlightsId: { value: string; label: string }[];
  highlightsEn: { value: string; label: string }[];
  featuresId: string[];
  featuresEn: string[];
}

export const solutions: SolutionBlueprint[] = [
  {
    id: "procurement-automation",
    href: "/services/ai-automation",
    categoryId: "Otomasi B2B & Keuangan",
    categoryEn: "B2B Automation & Finance",
    tabTitleId: "Otomasi Operasional & AI",
    tabTitleEn: "Operations & AI Automation",
    titleId: "Sistem Procurement, Invoice AI OCR & Approval Berjenjang",
    titleEn: "Automated Procurement, AI OCR & Multi-Tier Approvals",
    summaryId:
      "Solusi web internal untuk perusahaan yang ingin memangkas input data manual, mempercepat persetujuan pembelian, dan memantau pengeluaran secara real-time.",
    summaryEn:
      "Custom internal web platforms for companies replacing manual spreadsheets with AI invoice capture, structured approvals, and real-time spend visibility.",
    problemId:
      "Input invoice manual di spreadsheet, approval tercecer di email/chat, dan pencairan vendor yang rawan salah hitung atau keterlambatan.",
    problemEn:
      "Manual invoice data entry, scattered approvals across chat and email, and slow vendor payouts prone to errors and audit gaps.",
    outcomeId:
      "Proses keuangan lebih cepat, jejak audit rapi untuk manajemen, dan tim operasional bebas dari pekerjaan administratif berulang.",
    outcomeEn:
      "Faster finance cycles, audit-ready approval logs for leadership, and operations teams freed from repetitive manual data entry.",
    highlightsId: [
      { value: "AI OCR", label: "Ekstraksi invoice otomatis" },
      { value: "Multi-tier", label: "Alur approval fleksibel" },
      { value: "Audit-ready", label: "Riwayat & laporan rapi" },
    ],
    highlightsEn: [
      { value: "AI OCR", label: "Automated invoice parsing" },
      { value: "Multi-tier", label: "Flexible approval routing" },
      { value: "Audit-ready", label: "Clean compliance trail" },
    ],
    featuresId: [
      "Scan Invoice & PO (AI OCR)",
      "Approval Berjenjang",
      "Integrasi Payment Gateway",
      "Hak Akses Peran (RBAC)",
      "Laporan Keuangan Live",
    ],
    featuresEn: [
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
    categoryId: "E-Commerce & Katalog",
    categoryEn: "E-Commerce & Marketplace",
    tabTitleId: "Website E-Commerce & Marketplace",
    tabTitleEn: "E-Commerce & Marketplace",
    titleId: "Platform E-Commerce Cepat, Katalog B2B & Checkout Mobile-First",
    titleEn: "High-Speed E-Commerce, B2B Catalogs & Mobile-First Checkout",
    summaryId:
      "Toko online custom, portal pemesanan distributor, maupun marketplace dua sisi yang dirancang agar produk mudah ditemukan di Google dan nyaman dibeli lewat ponsel.",
    summaryEn:
      "Custom storefronts, distributor ordering portals, and two-sided marketplaces engineered for search visibility and frictionless mobile conversion.",
    problemId:
      "Website katalog lambat di ponsel, pengunjung sulit memfilter produk, dan proses pemesanan yang membuat calon pembeli batal checkout.",
    problemEn:
      "Slow mobile catalogs, clunky product filtering, and checkout friction that quietly costs qualified orders.",
    outcomeId:
      "Pencarian produk lebih responsif, trafik organik dari SEO produk meningkat, dan jalur pembelian hingga WhatsApp/pembayaran jauh lebih singkat.",
    outcomeEn:
      "Faster product discovery, stronger organic SEO reach across catalog pages, and higher inquiry-to-order conversion on mobile.",
    highlightsId: [
      { value: "SEO-Ready", label: "Struktur halaman produk" },
      { value: "Mobile 1st", label: "UX cepat & responsif" },
      { value: "Multi-role", label: "Pembeli, penjual & admin" },
    ],
    highlightsEn: [
      { value: "SEO-Ready", label: "Indexable catalog pages" },
      { value: "Mobile 1st", label: "Fast responsive checkout" },
      { value: "Multi-role", label: "Buyer, seller & admin" },
    ],
    featuresId: [
      "Filter Katalog Instan",
      "Checkout & Payment Gateway",
      "SEO Halaman Produk",
      "Portal Agen / Reseller",
      "Notifikasi Order WhatsApp",
    ],
    featuresEn: [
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
    categoryId: "Website Bisnis & SEO",
    categoryEn: "Corporate Web & SEO",
    tabTitleId: "Website Bisnis & Dashboard",
    tabTitleEn: "Business Web & Dashboards",
    titleId: "Website Korporasi Multi-Bahasa & Dashboard Monitoring Bisnis",
    titleEn: "Multi-Language Corporate Websites & Live Operations Dashboards",
    summaryId:
      "Website perusahaan berkecepatan tinggi dengan SEO teknis ID/EN untuk mendatangkan prospek, terintegrasi dengan dashboard manajemen untuk memantau kinerja tim dan penjualan.",
    summaryEn:
      "Fast corporate websites engineered with technical ID/EN SEO to capture qualified leads, paired with tailored dashboards to track team and revenue KPIs.",
    problemId:
      "Website lama lambat dimuat, sulit diupdate tim marketing, dan data prospek maupun aktivitas tim masih tersebar di berbagai file terpisah.",
    problemEn:
      "Slow legacy sites bottleneck marketing updates while leads, project status, and KPIs stay trapped across disconnected spreadsheets.",
    outcomeId:
      "Peringkat pencarian Google lebih kuat, prospek masuk lebih terukur via GA4 & WhatsApp, serta manajemen mendapat visibilitas data dalam satu layar.",
    outcomeEn:
      "Stronger search visibility, measurable lead tracking via GA4 and WhatsApp, and clear executive visibility in one unified workspace.",
    highlightsId: [
      { value: "ID · EN", label: "SEO multi-bahasa siap pakai" },
      { value: "95+", label: "Standar skor Lighthouse" },
      { value: "Live KPI", label: "Dashboard terintegrasi" },
    ],
    highlightsEn: [
      { value: "ID · EN", label: "Multi-language SEO ready" },
      { value: "95+", label: "Lighthouse Perf standard" },
      { value: "Live KPI", label: "Unified exec dashboards" },
    ],
    featuresId: [
      "SEO Teknis & Schema JSON-LD",
      "CMS Praktis untuk Tim",
      "Dashboard KPI & Kanban",
      "Tracking GA4, GTM & WA",
      "100% Kepemilikan Kode",
    ],
    featuresEn: [
      "Technical SEO & JSON-LD",
      "Easy Marketing CMS",
      "KPI & Kanban Dashboards",
      "GA4, GTM & WA Tracking",
      "100% Code Ownership",
    ],
  },
];
