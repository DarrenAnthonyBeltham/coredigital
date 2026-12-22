export interface FaqItem {
  q: string;
  a: string;
  qId: string;
  aId: string;
}

export const faqItems: FaqItem[] = [
  {
    q: "Do we really own 100% of the source code and cloud accounts?",
    a: "Yes. Every repository, database, domain, and deployment account is created under your organization from day one. When the engagement ends, you have full ownership, runbooks, and zero vendor lock-in.",
    qId: "Apakah kami benar-benar memiliki 100% source code dan akun cloud?",
    aId: "Ya. Seluruh repositori Git, database, domain, dan akun cloud dibuat langsung atas nama perusahaan Anda sejak hari pertama. Setelah proyek selesai, Anda memegang kepemilikan penuh, dokumentasi, dan bebas dari vendor lock-in.",
  },
  {
    q: "How do I get a quote for my project?",
    a: "We prepare private, tailored proposals after a quick 15-minute alignment call or WhatsApp chat so pricing reflects your exact scope, integrations, and goals — with zero hidden fees or generic tier markups.",
    qId: "Bagaimana cara mendapatkan estimasi biaya proyek?",
    aId: "Kami menyiapkan proposal privat setelah diskusi singkat 15 menit atau chat WhatsApp agar estimasi sesuai ruang lingkup, integrasi, dan tujuan Anda — tanpa biaya tersembunyi.",
  },
  {
    q: "Do you build template websites?",
    a: "No. Cheap templates often break Core Web Vitals, lock businesses into fragile plugins, and require expensive rebuilds later. We focus on custom engineering, clean SEO foundations, and measurable business outcomes.",
    qId: "Apakah CoreDigital membuat website template?",
    aId: "Tidak. Template murah sering memperlambat Core Web Vitals dan mengunci bisnis pada plugin rentan. Kami fokus pada pengembangan custom, fondasi SEO bersih, dan hasil bisnis terukur.",
  },
  {
    q: "Can we communicate on WhatsApp and work across time zones?",
    a: "Absolutely. We are based in Jakarta and collaborate daily with teams across Southeast Asia and beyond — via WhatsApp, Slack, or quick Google Meet check-ins in both English and Bahasa Indonesia.",
    qId: "Apakah diskusi proyek bisa lewat WhatsApp?",
    aId: "Tentu saja. Kami berbasis di Jakarta dan terbiasa berkoordinasi cepat lewat WhatsApp, Slack, maupun Google Meet singkat dalam Bahasa Indonesia dan Inggris.",
  },
  {
    q: "What payment structure do you use?",
    a: "Fixed-scope engagements are split into clear milestones aligned with deliverables. Retainers are billed on a recurring cadence. We support IDR bank transfer and international USD invoicing.",
    qId: "Bagaimana skema pembayarannya?",
    aId: "Proyek fixed-scope dibagi per tahap sesuai deliverable nyata. Untuk retainer, penagihan dilakukan secara berkala. Kami mendukung transfer bank IDR dan invoice internasional USD.",
  },
  {
    q: "What happens after launch if we need updates or support?",
    a: "Custom builds include a post-launch warranty for bug fixes. After handover, you can manage the platform with your internal team using our documentation or continue on a flexible ongoing engineering retainer.",
    qId: "Bagaimana dukungan setelah website atau aplikasi rilis?",
    aId: "Setiap proyek dilengkapi garansi perbaikan bug pasca-rilis. Setelah serah terima, tim internal Anda dapat mengelolanya dengan dokumentasi kami atau lanjut bersama retainer engineering fleksibel.",
  },
];
