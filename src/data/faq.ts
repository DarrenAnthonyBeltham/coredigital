export interface FaqItem {
  q: string;
  qId: string;
  a: string;
  aId: string;
}

export const faqItems: FaqItem[] = [
  {
    q: "Do we really own 100% of the source code and cloud accounts?",
    qId: "Apakah kami benar-benar memiliki 100% source code dan akun cloud?",
    a: "Yes. Every repository, database, domain, and deployment account is created under your organization from day one. When the engagement ends, you have full ownership, runbooks, and zero vendor lock-in.",
    aId: "Ya. Seluruh repositori Git, database, domain, dan akun deployment dibuat atas nama perusahaan Anda sejak hari pertama. Setelah proyek selesai, Anda memegang kendali penuh tanpa ketergantungan vendor.",
  },
  {
    q: "How do I get a quote for my project?",
    qId: "Bagaimana cara mendapatkan penawaran biaya untuk proyek saya?",
    a: "We prepare private, tailored proposals after a quick 15-minute alignment call or WhatsApp chat so pricing reflects your exact scope, integrations, and goals — with zero hidden fees or generic tier markups.",
    aId: "Kami menyusun penawaran privat sesuai kebutuhan setelah panggilan singkat 15 menit atau chat WhatsApp, agar estimasi benar-benar mencerminkan ruang lingkup dan integrasi proyek Anda — tanpa biaya tersembunyi.",
  },
  {
    q: "Do you build template websites?",
    qId: "Apakah Anda menerima pembuatan website template murah?",
    a: "No. Cheap templates often break Core Web Vitals, lock businesses into fragile plugins, and require expensive rebuilds later. We focus on custom engineering, clean SEO foundations, and measurable business outcomes.",
    aId: "Tidak. Template murah sering memperlambat performa, rentan masalah plugin, dan berujung rebuild. Kami fokus pada engineering custom, fondasi SEO yang bersih, dan hasil bisnis yang terukur.",
  },
  {
    q: "Can we communicate on WhatsApp and work in Bahasa Indonesia?",
    qId: "Apakah bisa berdiskusi lewat WhatsApp dan menggunakan Bahasa Indonesia?",
    a: "Absolutely. We are based in Jakarta and regularly collaborate in both Bahasa Indonesia and English — via WhatsApp, Slack, or quick Google Meet check-ins for local and regional SEA teams.",
    aId: "Tentu. Kami berbasis di Jakarta dan terbiasa berkolaborasi dalam Bahasa Indonesia maupun Inggris melalui WhatsApp, Slack, atau panggilan singkat untuk tim di Indonesia dan Asia Tenggara.",
  },
  {
    q: "What payment structure do you use?",
    qId: "Bagaimana skema pembayaran yang digunakan?",
    a: "Fixed-scope engagements are split into clear milestones aligned with deliverables. Retainers are billed on a recurring cadence. We support IDR bank transfer and international USD invoicing.",
    aId: "Proyek scope tetap dibagi ke dalam milestone yang jelas sesuai deliverable. Untuk retainer, penagihan dilakukan secara berkala. Kami mendukung transfer bank IDR maupun invoice USD internasional.",
  },
  {
    q: "What happens after launch if we need updates or support?",
    qId: "Bagaimana dukungan setelah website atau aplikasi diluncurkan?",
    a: "Custom builds include a post-launch warranty for bug fixes. After handover, you can manage the platform with your internal team using our documentation or continue on a flexible ongoing engineering retainer.",
    aId: "Setiap build custom dilengkapi garansi perbaikan bug pasca-rilis. Setelah serah terima, tim internal Anda dapat mengelolanya secara mandiri atau melanjutkan melalui retainer engineering yang fleksibel.",
  },
];
