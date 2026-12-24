export interface PricingTier {
  id: string;
  name: string;
  nameId: string;
  tag: string;
  tagId: string;
  idealFor: string;
  idealForId: string;
  features: string[];
  featuresId: string[];
  featured?: boolean;
  ctaLabel: string;
  ctaLabelId: string;
  whatsappMsg: string;
  whatsappMsgId: string;
}

export const pricingTiers: PricingTier[] = [
  {
    id: "sprint-platform",
    name: "Sprint / Landing Platform",
    nameId: "Sprint / Landing Platform",
    tag: "Fixed scope",
    tagId: "Ruang lingkup tetap",
    idealFor:
      "B2B companies launching a fast web presence, campaign funnel, or Core Web Vitals rebuild.",
    idealForId:
      "Perusahaan B2B yang meluncurkan website cepat, landing page kampanye, atau rebuild Core Web Vitals.",
    features: [
      "Custom Next.js design & build",
      "Technical SEO, sitemap & JSON-LD schema",
      "Bilingual EN / ID architecture",
      "GA4, GTM & WhatsApp lead capture setup",
      "100% repository & deployment ownership",
    ],
    featuresId: [
      "Desain & pengembangan custom berbasis Next.js",
      "SEO teknis, sitemap & schema JSON-LD",
      "Arsitektur siap multi-bahasa ID / EN",
      "Setup GA4, GTM & pelacakan prospek WhatsApp",
      "100% kepemilikan repositori & akun cloud",
    ],
    ctaLabel: "Request a quote",
    ctaLabelId: "Minta penawaran privat",
    whatsappMsg: "Hi CoreDigital, I'd like to request a private quote for a Sprint / Landing Platform.",
    whatsappMsgId: "Halo CoreDigital, saya ingin meminta penawaran privat untuk Sprint / Landing Platform.",
  },
  {
    id: "custom-web-app",
    name: "Custom Web App",
    nameId: "Aplikasi Web Custom",
    tag: "Core build",
    tagId: "Paket utama",
    idealFor:
      "Operations teams automating procurement, internal dashboards, AI OCR workflows, or launching a two-sided marketplace.",
    idealForId:
      "Tim operasional yang mengotomasi procurement, dashboard internal, alur AI OCR, atau meluncurkan marketplace dua sisi.",
    features: [
      "Full-stack architecture (Next.js / Vue + Go / Laravel)",
      "Database modeling, auth & role-based access (RBAC)",
      "Third-party API, AI OCR & Xendit payment integrations",
      "Staging demos & structured milestone sign-offs",
      "Full documentation, handover & post-launch warranty",
    ],
    featuresId: [
      "Arsitektur full-stack (Next.js / Vue + Go / Laravel)",
      "Pemodelan database, autentikasi & hak akses peran (RBAC)",
      "Integrasi API pihak ketiga, AI OCR & pembayaran Xendit",
      "Demo staging live & persetujuan per tahap",
      "Dokumentasi lengkap, handover & garansi pasca-rilis",
    ],
    featured: true,
    ctaLabel: "Request a quote",
    ctaLabelId: "Minta penawaran privat",
    whatsappMsg: "Hi CoreDigital, I'd like to request a private quote for a Custom Web App / Automation build.",
    whatsappMsgId: "Halo CoreDigital, saya ingin meminta penawaran privat untuk Aplikasi Web Custom / Otomasi AI.",
  },
  {
    id: "engineering-retainer",
    name: "Dedicated Engineering Retainer",
    nameId: "Retainer Engineering Khusus",
    tag: "Ongoing partner",
    tagId: "Partner berkelanjutan",
    idealFor:
      "Growing teams that need senior full-stack execution, performance tuning, and roadmap delivery without hiring lag.",
    idealForId:
      "Tim berkembang yang butuh eksekusi full-stack senior, optimasi performa, dan pengembangan fitur berkelanjutan.",
    features: [
      "Direct senior engineer execution on your backlog",
      "Async WhatsApp / Slack collaboration",
      "Core Web Vitals, SEO & conversion iteration",
      "Architecture reviews & technical debt paydown",
      "Flexible ongoing engagement terms",
    ],
    featuresId: [
      "Eksekusi langsung engineer senior pada backlog Anda",
      "Kolaborasi cepat via WhatsApp / Slack",
      "Iterasi Core Web Vitals, SEO & konversi",
      "Tinjauan arsitektur & perbaikan utang teknis",
      "Skema kerja sama fleksibel & berkelanjutan",
    ],
    ctaLabel: "Discuss retainer",
    ctaLabelId: "Diskusikan retainer",
    whatsappMsg: "Hi CoreDigital, I'd like to discuss a private quote for a Dedicated Engineering Retainer.",
    whatsappMsgId: "Halo CoreDigital, saya ingin diskusi penawaran privat untuk Retainer Engineering Khusus.",
  },
];
