export interface InsightSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface InsightArticle {
  slug: string;
  category: string;
  title: string;
  metaTitle: string;
  description: string;
  publishedAt: string;
  readTime: string;
  excerpt: string;
  relatedServiceSlug: string;
  relatedServiceLabel: string;
  sections: InsightSection[];
  keyTakeaway: string;
}

export const insightsArticles: InsightArticle[] = [
  {
    slug: "website-template-vs-custom-nextjs-b2b",
    category: "Strategi Web & SEO",
    title: "Website Template vs Custom Next.js: Mana yang Lebih Menguntungkan untuk Bisnis B2B?",
    metaTitle: "Website Template vs Custom Next.js untuk Bisnis B2B",
    description:
      "Perbandingan jujur website template penuh plugin vs platform custom Next.js dari sisi kecepatan, SEO Google Indonesia, keamanan, dan kepemilikan kode.",
    publishedAt: "2026-12-15",
    readTime: "6 mnt baca",
    excerpt:
      "Kapan template masih masuk akal, dan kapan perusahaan Anda mulai rugi diam-diam akibat halaman lambat, plugin rentan, serta biaya iklan yang bocor.",
    relatedServiceSlug: "web-platforms",
    relatedServiceLabel: "Platform Web & SEO Performa Tinggi",
    keyTakeaway:
      "Untuk bisnis B2B yang mengandalkan pencarian Google, iklan berbayar, atau integrasi internal, arsitektur custom Next.js memberikan kecepatan stabil, struktur SEO bersih, dan 100% kepemilikan tanpa biaya sewa template.",
    sections: [
      {
        heading: "1. Masalah tersembunyi di balik website template",
        paragraphs: [
          "Di awal berdiri, website berbasis template terlihat hemat dan cepat jadi. Namun begitu bisnis mulai menargetkan kata kunci kompetitif di Google atau memasang iklan berbayar, keterbatasan teknisnya langsung terasa.",
          "Plugin yang menumpuk menambah puluhan file JavaScript dan CSS yang tidak terpakai. Hasilnya, halaman utama lambat terbuka di jaringan seluler Indonesia — membuat calon klien menutup tab sebelum membaca penawaran Anda.",
        ],
        bullets: [
          "Waktu muat halaman (LCP) sering melewati 3–5 detik di perangkat mobile",
          "Pembaruan plugin berisiko merusak layout atau membuka celah keamanan",
          "Sulit menghubungkan form langsung ke alur approval, CRM, atau WhatsApp terstruktur",
        ],
      },
      {
        heading: "2. Mengapa arsitektur custom Next.js unggul untuk pertumbuhan jangka panjang",
        paragraphs: [
          "Next.js App Router memungkinkan halaman dikirim sebagai HTML statis atau hybrid super ringan langsung dari edge server. Pengunjung dan crawler Google menerima konten utama seketika tanpa menunggu browser mengeksekusi plugin berat.",
          "Selain kecepatan, tim Anda mendapatkan kontrol penuh atas metadata per halaman, schema JSON-LD, struktur multi-bahasa ID/EN, dan event tracking konversi WhatsApp maupun formulir.",
        ],
        bullets: [
          "Standar produksi <1.2s LCP dan skor Lighthouse 95+",
          "Struktur URL, heading, dan schema SEO terkontrol penuh",
          "Source code, domain, dan akun cloud 100% menjadi milik perusahaan Anda",
        ],
      },
      {
        heading: "3. Kapan saatnya perusahaan Anda beralih?",
        paragraphs: [
          "Jika website hanya berfungsi sebagai kartu nama statis tanpa target organik maupun iklan, template sederhana mungkin masih cukup. Namun bila Anda ingin website bekerja sebagai saluran prospek utama, redesign ke arsitektur custom jauh lebih efisien dalam jangka panjang.",
          "Mulailah dengan audit teknis halaman yang saat ini menghasilkan trafik paling banyak, lalu susun ulang alur konversi menuju WhatsApp atau formulir konsultasi yang ringkas.",
        ],
      },
    ],
  },
  {
    slug: "otomasi-input-invoice-approval-ai-ocr",
    category: "Otomasi AI & Operasional",
    title: "Cara Mengotomasi Input Invoice & Approval Pembelian dengan AI OCR",
    metaTitle: "Otomasi Input Invoice & Approval Pembelian dengan AI OCR",
    description:
      "Panduan praktis memangkas input manual faktur/PO menggunakan AI OCR, alur persetujuan berjenjang berbasis peran, dan integrasi pencairan vendor.",
    publishedAt: "2026-12-10",
    readTime: "7 mnt baca",
    excerpt:
      "Berhenti mengejar tanda tangan lewat grup chat dan mengetik ulang PDF faktur ke Excel. Begini alur otomasi invoice modern dari unggah hingga pencairan.",
    relatedServiceSlug: "ai-automation",
    relatedServiceLabel: "Aplikasi Internal & Otomasi AI",
    keyTakeaway:
      "Menggabungkan AI OCR dengan antrean approval berjenjang menghilangkan salah ketik nominal, mempercepat proses keuangan, dan menciptakan jejak audit otomatis bagi manajemen.",
    sections: [
      {
        heading: "1. Titik macet paling mahal di tim keuangan & procurement",
        paragraphs: [
          "Setiap kali perusahaan tumbuh, volume invoice vendor, nota operasional, dan purchase order meningkat tajam. Ketika semuanya masih diketik ulang dari foto atau PDF ke spreadsheet, risiko selisih angka dan pembayaran ganda ikut naik.",
          "Masalah kedua adalah visibilitas approval: manajer lupa membalas pesan di grup chat, sehingga vendor menunggu kepastian dan tim finance harus mengecek status satu per satu.",
        ],
      },
      {
        heading: "2. Empat tahap alur otomasi end-to-end",
        paragraphs: [
          "Sistem otomasi internal yang rapi tidak harus langsung mengganti seluruh ERP Anda. Fokuslah terlebih dahulu pada satu alur bervolume tinggi:",
        ],
        bullets: [
          "Ekstraksi Otomatis (AI OCR): Unggah PDF/foto invoice, sistem membaca nama vendor, nomor faktur, tanggal jatuh tempo, PPN, dan total secara otomatis.",
          "Validasi & Approval Berjenjang: Aturan nominal menentukan siapa yang harus menyetujui (Supervisor → Manajer Keuangan → Direktur) lengkap dengan notifikasi.",
          "Kontrol Akses (RBAC): Setiap divisi hanya melihat dokumen sesuai wewenang, bukan satu file Excel bersama yang bebas diubah.",
          "Pencairan & Log Audit: Setelah disetujui, instruksi pembayaran terhubung ke payment gateway atau ekspor akuntansi rapi beserta riwayat waktu.",
        ],
      },
      {
        heading: "3. Mulai kecil, ukur dampaknya, lalu perluas",
        paragraphs: [
          "Pendekatan terbaik adalah membangun modul inti yang langsung dipakai tim finance harian terlebih dahulu. Setelah input manual berkurang drastis dan status persetujuan transparan, Anda dapat memperluasnya ke manajemen kontrak, inventori, atau portal vendor mandiri.",
        ],
      },
    ],
  },
  {
    slug: "checklist-core-web-vitals-seo-teknis",
    category: "SEO Teknis & Performa",
    title: "Checklist Core Web Vitals & SEO Teknis Agar Website Cepat Muncul di Google",
    metaTitle: "Checklist Core Web Vitals & SEO Teknis Indonesia",
    description:
      "Checklist praktis optimasi LCP, INP, CLS, sitemap.xml, schema JSON-LD, dan struktur halaman multi-bahasa ID/EN untuk meningkatkan peringkat organik.",
    publishedAt: "2026-12-05",
    readTime: "5 mnt baca",
    excerpt:
      "Google menilai pengalaman halaman secara nyata. Gunakan daftar periksa ini untuk memastikan fondasi teknis website bisnis Anda tidak menghambat trafik organik.",
    relatedServiceSlug: "performance-seo",
    relatedServiceLabel: "Core Web Vitals & SEO",
    keyTakeaway:
      "SEO teknis yang bersih bukan trik rahasia — kombinasi kecepatan mobile, metadata akurat per halaman, schema terstruktur, dan tautan internal yang jelas adalah fondasi peringkat stabil.",
    sections: [
      {
        heading: "1. Performa & Core Web Vitals di perangkat seluler",
        paragraphs: [
          "Mayoritas pencari B2B maupun konsumen di Indonesia membuka hasil Google dari ponsel. Karena itu, optimasi kecepatan harus mengutamakan layar mobile, bukan hanya layar desktop berkecepatan tinggi.",
        ],
        bullets: [
          "LCP (Largest Contentful Paint) di bawah 1.2–2.0 detik dengan gambar terkompresi modern (WebP/AVIF)",
          "CLS (Cumulative Layout Shift) mendekati 0 — beri dimensi eksplisit pada gambar, ikon, dan slot embed",
          "Tunda skrip berat seperti widget 3D atau analitik agar tidak memblokir tampilan awal",
        ],
      },
      {
        heading: "2. Metadata, Canonical, dan Multi-Bahasa ID / EN",
        paragraphs: [
          "Setiap layanan dan solusi bisnis idealnya memiliki halaman khusus yang dapat dirayapi Google — bukan hanya bertumpuk dalam satu halaman panjang. Beri <title>, <meta description>, dan struktur heading H1–H3 yang menjawab niat pencarian secara spesifik.",
          "Jika Anda menyasar pasar Indonesia sekaligus Singapura/regional, gunakan tautan canonical yang tegas serta penanda hreflang id / en agar mesin pencari menampilkan bahasa yang tepat bagi tiap pengunjung.",
        ],
      },
      {
        heading: "3. Schema JSON-LD & Pengukuran Konversi",
        paragraphs: [
          "Lengkapi halaman dengan structured data Organization, LocalBusiness, Service, FAQPage, serta BreadcrumbList agar tampilan di hasil pencarian lebih informatif.",
          "Terakhir, pastikan setiap klik WhatsApp, booking meeting, dan pengiriman formulir tercatat rapi di GA4/GTM sehingga Anda tahu halaman mana yang benar-benar mendatangkan prospek.",
        ],
      },
    ],
  },
];

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return insightsArticles.find((a) => a.slug === slug);
}
