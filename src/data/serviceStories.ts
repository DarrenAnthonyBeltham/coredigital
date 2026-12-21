export interface PainPoint {
  title: string;
  desc: string;
}

export interface BeforeAfterRow {
  aspect: string;
  before: string;
  after: string;
}

export interface FeatureStory {
  title: string;
  benefit: string;
}

export interface PersonaCard {
  role: string;
  scenario: string;
}

export interface ServiceStory {
  eyebrow: string;
  painTitle: string;
  painSubtitle: string;
  pains: PainPoint[];
  compareTitle: string;
  compareRows: BeforeAfterRow[];
  featuresTitle: string;
  featureStories: FeatureStory[];
  personasTitle: string;
  personas: PersonaCard[];
  ctaHeadline: string;
  ctaSub: string;
}

const DEFAULT_STORY: ServiceStory = {
  eyebrow: "Enterprise Solution Blueprint",
  painTitle: "Tantangan yang sering menghambat pertumbuhan bisnis",
  painSubtitle:
    "Banyak perusahaan kehilangan waktu dan prospek bukan karena produknya kurang bagus, tetapi karena sistem digitalnya tidak lagi mendukung skala operasional.",
  pains: [
    {
      title: "Proses manual & tercecer",
      desc: "Tim harus memindahkan data berulang kali antar spreadsheet, email, dan chat sehingga rawan salah dan lambat ditindaklanjuti.",
    },
    {
      title: "Sulit dikembangkan & kaku",
      desc: "Template siap pakai terasa cepat di awal, namun langsung mentok saat bisnis membutuhkan alur persetujuan atau integrasi khusus.",
    },
    {
      title: "Performa lambat & minim hasil SEO",
      desc: "Halaman lambat di ponsel membuat calon pelanggan pergi sebelum sempat menghubungi tim sales Anda.",
    },
  ],
  compareTitle: "Perbandingan: Sistem Lama vs. Solusi Custom CoreDigital",
  compareRows: [
    {
      aspect: "Kecepatan & SEO",
      before: "Halaman berat, sulit masuk halaman pertama Google",
      after: "Arsitektur cepat (<1.2s LCP) & fondasi SEO teknis lengkap",
    },
    {
      aspect: "Alur Kerja Tim",
      before: "Banyak kerja manual & revisi berulang",
      after: "Otomatis, terpusat, dan mudah dipakai tim non-teknis",
    },
    {
      aspect: "Kepemilikan Sistem",
      before: "Terkunci vendor atau biaya sewa terus naik",
      after: "100% source code, domain & cloud milik perusahaan Anda",
    },
  ],
  featuresTitle: "Kapabilitas inti yang dirancang untuk hasil bisnis nyata",
  featureStories: [
    {
      title: "Arsitektur custom sesuai alur bisnis",
      benefit: "Tidak memaksa tim mengubah kebiasaan kerja hanya karena batasan template.",
    },
    {
      title: "Fondasi SEO & kecepatan optimal",
      benefit: "Struktur halaman bersih, schema JSON-LD, dan nyaman diakses dari ponsel.",
    },
    {
      title: "Keamanan & hak akses terstruktur",
      benefit: "Kontrol akses peran (RBAC) dan dokumentasi rapi untuk manajemen & tim IT.",
    },
    {
      title: "Serah terima penuh tanpa lock-in",
      benefit: "Seluruh repositori kode dan akun deployment diserahkan ke perusahaan Anda.",
    },
  ],
  personasTitle: "Siapa yang paling cocok menggunakan solusi ini?",
  personas: [
    {
      role: "Owner & Direktur",
      scenario: "Ingin visibilitas data cepat dan aset digital yang 100% dimiliki perusahaan.",
    },
    {
      role: "Manajer Operasional",
      scenario: "Perlu memangkas pekerjaan administratif manual dan mempercepat persetujuan.",
    },
    {
      role: "Tim Marketing & Growth",
      scenario: "Membutuhkan website cepat yang mudah diupdate dan siap bersaing di Google.",
    },
  ],
  ctaHeadline: "Siap mengubah hambatan operasional jadi keunggulan bisnis?",
  ctaSub: "Diskusikan kebutuhan Anda langsung via WhatsApp atau jadwalkan sesi alignment singkat bersama engineer senior kami.",
};

export const serviceStories: Record<string, ServiceStory> = {
  "web-platforms": {
    eyebrow: "High-Performance Web Platform",
    painTitle: "Mengapa website lambat diam-diam membakar anggaran marketing Anda?",
    painSubtitle:
      "Calon pembeli B2B menilai kredibilitas perusahaan dalam hitungan detik. Jika halaman lambat atau sulit dikelola, iklan dan upaya SEO tidak akan maksimal.",
    pains: [
      {
        title: "Loading lambat di perangkat mobile",
        desc: "Mayoritas pengunjung di Indonesia membuka website lewat ponsel. Halaman berat membuat rasio bounce melonjak sebelum pesan utama terbaca.",
      },
      {
        title: "Tim marketing bergantung pada developer",
        desc: "Sekadar mengubah copy halaman promo atau menambah artikel SEO harus menunggu antrean teknis berhari-hari.",
      },
      {
        title: "Sulit menjangkau pasar ID & EN sekaligus",
        desc: "Struktur multi-bahasa yang berantakan membuat Google salah mengindeks halaman dan kehilangan peluang klien regional.",
      },
    ],
    compareTitle: "Dari website template berat menuju platform web siap bersaing",
    compareRows: [
      {
        aspect: "Core Web Vitals & LCP",
        before: "Lambat dimuat, plugin menumpuk & skor merah",
        after: "Standar <1.2s LCP & skor Lighthouse 95+",
      },
      {
        aspect: "Pengelolaan Konten",
        before: "Edit teks & halaman butuh bantuan programmer",
        after: "CMS praktis untuk tim marketing & SEO mandiri",
      },
      {
        aspect: "Struktur SEO Multi-Bahasa",
        before: "Duplikat konten & meta tag seragam",
        after: "Routing ID / EN bersih, hreflang & schema lengkap",
      },
      {
        aspect: "Pelacakan Prospek",
        before: "Tidak tahu kampanye mana yang menghasilkan chat WA",
        after: "Terukur lewat GA4, GTM & event klik WhatsApp",
      },
    ],
    featuresTitle: "Dirancang bukan sekadar tampil bagus, tetapi menghasilkan prospek",
    featureStories: [
      {
        title: "Halaman super cepat & ramah mobile",
        benefit: "Menjaga perhatian pengunjung sejak detik pertama dan menekan biaya iklan yang terbuang.",
      },
      {
        title: "CMS terstruktur untuk tim konten",
        benefit: "Tim internal dapat menerbitkan landing page, berita, dan artikel SEO tanpa merusak desain.",
      },
      {
        title: "SEO teknis & multi-locale siap pakai",
        benefit: "Sitemap otomatis, canonical tag, Open Graph, serta dukungan Bahasa Indonesia & Inggris.",
      },
      {
        title: "Integrasi analitik & WhatsApp langsung",
        benefit: "Setiap prospek dari Google maupun iklan tercatat rapi dan langsung terhubung ke sales.",
      },
    ],
    personasTitle: "Ideal untuk perusahaan yang sedang bertumbuh",
    personas: [
      {
        role: "Perusahaan B2B & Korporasi",
        scenario: "Ingin tampilan profesional setara brand enterprise yang dipercaya pengambil keputusan.",
      },
      {
        role: "Tim Marketing & SEO",
        scenario: "Butuh platform cepat dengan kontrol konten penuh untuk mengejar ranking organik.",
      },
      {
        role: "Bisnis Ekspansi Regional",
        scenario: "Membutuhkan website dwibahasa ID/EN untuk melayani klien Jakarta dan Singapura.",
      },
    ],
    ctaHeadline: "Saatnya memiliki website yang bekerja sebagai mesin prospek Anda.",
    ctaSub: "Dapatkan penawaran privat dan audit singkat website lama Anda langsung lewat WhatsApp.",
  },
  "ai-automation": {
    eyebrow: "Custom Internal Tools & AI Automation",
    painTitle: "Berapa jam kerja tim Anda habis untuk input data manual setiap minggu?",
    painSubtitle:
      "Saat transaksi dan jumlah vendor meningkat, spreadsheet dan persetujuan lewat chat tidak lagi aman untuk keuangan maupun kecepatan operasional.",
    pains: [
      {
        title: "Input ulang invoice & dokumen berulang kali",
        desc: "Staf keuangan harus menyalin nominal, nomor faktur, dan pajak satu per satu sehingga rentan salah ketik.",
      },
      {
        title: "Persetujuan (approval) tercecer di email & WhatsApp",
        desc: "Sulit melacak siapa yang sudah menyetujui pembelian, dokumen tertahan lama, dan jejak audit tidak rapi.",
      },
      {
        title: "Pembayaran vendor terpisah dari sistem internal",
        desc: "Tim harus mengecek ulang status transfer secara manual antar aplikasi perbankan dan pencatatan.",
      },
    ],
    compareTitle: "Transformasi operasional: Manual vs. Otomasi End-to-End",
    compareRows: [
      {
        aspect: "Pembacaan Invoice",
        before: "Ketik manual satu per satu dari PDF/foto",
        after: "Scan otomatis berbasis AI OCR dalam hitungan detik",
      },
      {
        aspect: "Alur Approval",
        before: "Kejar tanda tangan lewat grup chat & email",
        after: "Approval berjenjang otomatis dengan notifikasi jelas",
      },
      {
        aspect: "Pencairan & Pencatatan",
        before: "Rekonsiliasi manual rawan selisih",
        after: "Terhubung ke payment gateway & log audit rapi",
      },
      {
        aspect: "Kontrol Akses",
        before: "Semua orang bisa edit file spreadsheet",
        after: "Hak akses peran (RBAC) ketat & aman",
      },
    ],
    featuresTitle: "Otomasi yang langsung terasa di operasional harian",
    featureStories: [
      {
        title: "Ekstraksi dokumen otomatis (AI OCR)",
        benefit: "Ubah foto atau PDF invoice dan PO menjadi data terstruktur siap verifikasi.",
      },
      {
        title: "Workflow persetujuan multi-level",
        benefit: "Atur batas nominal dan hierarki approval sesuai kebijakan internal perusahaan.",
      },
      {
        title: "Integrasi pembayaran & API eksternal",
        benefit: "Hubungkan proses internal langsung ke payment gateway seperti Xendit atau sistem akuntansi.",
      },
      {
        title: "Audit trail & dashboard real-time",
        benefit: "Manajemen memantau status pengeluaran, bottleneck, dan riwayat aksi dalam satu layar.",
      },
    ],
    personasTitle: "Dampak besar untuk tim dengan volume dokumen tinggi",
    personas: [
      {
        role: "Tim Finance & Procurement",
        scenario: "Ingin memangkas waktu verifikasi invoice dan menjaga akurasi pencairan vendor.",
      },
      {
        role: "Manufaktur & Distribusi",
        scenario: "Membutuhkan portal PO, stok, dan persetujuan lintas cabang yang sinkron.",
      },
      {
        role: "Perusahaan Jasa & Logistik",
        scenario: "Perlu otomasi dokumen operasional agar staf fokus pada layanan pelanggan.",
      },
    ],
    ctaHeadline: "Bebaskan tim Anda dari pekerjaan administratif yang berulang.",
    ctaSub: "Ceritakan alur manual yang paling menyita waktu — kami bantu rancang prototipe otomasi yang pas.",
  },
  "ecommerce-conversion": {
    eyebrow: "E-Commerce & Conversion Redesign",
    painTitle: "Pengunjung sudah masuk, tapi kenapa sedikit yang lanjut membeli?",
    painSubtitle:
      "Trafik yang mahal jadi sia-sia ketika katalog terasa lambat di ponsel, pencarian produk membingungkan, dan alur checkout terlalu panjang.",
    pains: [
      {
        title: "Pencarian & filter produk lambat",
        desc: "Pembeli yang sudah berniat membeli sering pergi saat halaman kategori lambat dimuat atau sulit dibandingkan.",
      },
      {
        title: "Checkout berbelit di layar ponsel",
        desc: "Form panjang dan navigasi yang tidak responsif menyebabkan tingginya keranjang belanja yang ditinggalkan.",
      },
      {
        title: "Halaman produk tidak teroptimasi SEO",
        desc: "Produk unggulan sulit muncul di hasil pencarian Google sehingga brand terus bergantung pada biaya iklan.",
      },
    ],
    compareTitle: "Dari toko online biasa menuju mesin penjualan digital",
    compareRows: [
      {
        aspect: "Pengalaman Katalog",
        before: "Loading berat saat memfilter varian & harga",
        after: "Filter instan & tampilan produk tajam di ponsel",
      },
      {
        aspect: "Alur Pembelian",
        before: "Banyak langkah membingungkan sebelum bayar",
        after: "Checkout ringkas & opsi langsung order via WhatsApp",
      },
      {
        aspect: "SEO Produk",
        before: "Halaman sulit ditemukan secara organik",
        after: "URL bersih, structured data & schema produk lengkap",
      },
      {
        aspect: "Skalabilitas Bisnis",
        before: "Terbatas satu model penjualan",
        after: "Mendukung B2C, portal agen B2B, atau marketplace dua sisi",
      },
    ],
    featuresTitle: "Fitur penjualan yang dirancang untuk meningkatkan konversi",
    featureStories: [
      {
        title: "Katalog cepat & filter spesifikasi",
        benefit: "Membantu pembeli menemukan produk yang tepat dalam beberapa ketukan.",
      },
      {
        title: "Portal B2B, agen & multi-penjual",
        benefit: "Mendukung harga bertingkat, manajemen reseller, hingga transaksi dua sisi.",
      },
      {
        title: "Checkout mobile-first & payment sync",
        benefit: "Terintegrasi mulus dengan payment gateway lokal dan notifikasi order real-time.",
      },
      {
        title: "SEO katalog & analitik funnel",
        benefit: "Pantau titik drop-off pembeli dan datangkan trafik organik berkelanjutan.",
      },
    ],
    personasTitle: "Cocok untuk brand dan distributor yang fokus pada omzet",
    personas: [
      {
        role: "Brand Ritel & D2C",
        scenario: "Ingin meningkatkan rasio konversi mobile dan mengurangi ketergantungan pada marketplace pihak ketiga.",
      },
      {
        role: "Distributor & Grosir B2B",
        scenario: "Membutuhkan portal pemesanan agen yang rapi, cepat, dan mudah dipantau tim sales.",
      },
      {
        role: "Marketplace & Showroom",
        scenario: "Menjual produk bernilai tinggi yang menuntut pengalaman browsing terpercaya.",
      },
    ],
    ctaHeadline: "Ubah pengunjung website Anda menjadi pesanan nyata.",
    ctaSub: "Diskusikan kendala konversi toko online atau katalog Anda langsung bersama tim kami.",
  },
};

export function getServiceStory(slug: string): ServiceStory {
  return serviceStories[slug] ?? DEFAULT_STORY;
}
