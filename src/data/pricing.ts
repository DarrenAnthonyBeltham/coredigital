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
    tag: "Fixed Scope",
    tagId: "Scope Tetap",
    idealFor:
      "B2B companies launching a high-converting web presence, campaign funnel, or Core Web Vitals rebuild.",
    idealForId:
      "Perusahaan B2B yang membutuhkan website konversi tinggi, landing campaign, atau rebuild performa & SEO.",
    features: [
      "Custom Next.js design & build",
      "Technical SEO, sitemap & JSON-LD schema",
      "ID / EN bilingual readiness",
      "GA4, GTM & WhatsApp lead capture setup",
      "100% repository & deployment ownership",
    ],
    featuresId: [
      "Desain & build Next.js custom",
      "Technical SEO, sitemap & schema JSON-LD",
      "Siap dwibahasa ID / EN",
      "Integrasi GA4, GTM & tombol WhatsApp",
      "100% kepemilikan kode & deployment",
    ],
    ctaLabel: "Request a quote",
    ctaLabelId: "Minta penawaran",
    whatsappMsg: "Hi CoreDigital, I'd like to request a private quote for a Sprint / Landing Platform.",
    whatsappMsgId: "Halo CoreDigital, saya ingin meminta penawaran untuk paket Sprint / Landing Platform.",
  },
  {
    id: "custom-web-app",
    name: "Custom Web App",
    nameId: "Aplikasi Web Custom",
    tag: "Most Popular",
    tagId: "Paling Populer",
    idealFor:
      "Operations teams automating procurement, internal dashboards, AI OCR workflows, or launching an MVP marketplace.",
    idealForId:
      "Tim operasional yang ingin mengotomasi procurement, dashboard internal, AI OCR, atau meluncurkan marketplace MVP.",
    features: [
      "Full-stack architecture (Next.js / Vue + Go / Laravel)",
      "Database modeling, auth & role-based access (RBAC)",
      "Third-party API, AI OCR & Xendit payment integrations",
      "Staging demos & structured milestone sign-offs",
      "Full documentation, handover & post-launch warranty",
    ],
    featuresId: [
      "Arsitektur full-stack (Next.js / Vue + Go / Laravel)",
      "Desain database, autentikasi & akses RBAC",
      "Integrasi API, AI OCR & pembayaran Xendit",
      "Demo staging & persetujuan milestone jelas",
      "Dokumentasi lengkap, handover & garansi pasca-rilis",
    ],
    featured: true,
    ctaLabel: "Request a quote",
    ctaLabelId: "Minta penawaran",
    whatsappMsg: "Hi CoreDigital, I'd like to request a private quote for a Custom Web App / Automation build.",
    whatsappMsgId: "Halo CoreDigital, saya ingin meminta penawaran untuk pembuatan Aplikasi Web Custom / Otomasi.",
  },
  {
    id: "engineering-retainer",
    name: "Dedicated Engineering Retainer",
    nameId: "Retainer Engineering Dedikasi",
    tag: "Ongoing Partner",
    tagId: "Partner Berkelanjutan",
    idealFor:
      "Growing teams that need senior full-stack execution, performance tuning, and roadmap delivery without full-time hiring lag.",
    idealForId:
      "Tim yang berkembang dan membutuhkan engineer senior untuk pengembangan fitur, performa, dan integrasi berkelanjutan.",
    features: [
      "Direct senior engineer execution on your backlog",
      "Async WhatsApp / Slack collaboration",
      "Core Web Vitals, SEO & conversion iteration",
      "Architecture reviews & technical debt paydown",
      "Flexible ongoing engagement terms",
    ],
    featuresId: [
      "Eksekusi langsung engineer senior pada backlog Anda",
      "Kolaborasi langsung via WhatsApp / Slack",
      "Optimasi Core Web Vitals, SEO & konversi",
      "Review arsitektur & perawatan sistem",
      "Skema kerja sama fleksibel sesuai kebutuhan",
    ],
    ctaLabel: "Discuss retainer",
    ctaLabelId: "Diskusi retainer",
    whatsappMsg: "Hi CoreDigital, I'd like to discuss a private quote for a Dedicated Engineering Retainer.",
    whatsappMsgId: "Halo CoreDigital, saya ingin berdiskusi mengenai penawaran Retainer Engineering Dedikasi.",
  },
];
