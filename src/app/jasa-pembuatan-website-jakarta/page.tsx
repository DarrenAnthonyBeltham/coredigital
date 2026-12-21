import KeywordLanding from "@/components/seo/KeywordLanding";
import { site } from "@/data/site";

export const metadata = {
  title: "Jasa Pembuatan Website Custom Jakarta — Cepat, SEO & 100% Milik Klien",
  description:
    "Jasa pembuatan website custom di Jakarta berbasis Next.js. LCP <1.2s, skor Lighthouse 95+, SEO teknis Indonesia & multi-bahasa ID/EN tanpa template lambat.",
  alternates: {
    canonical: `${site.url}/jasa-pembuatan-website-jakarta`,
  },
  openGraph: {
    title: "Jasa Pembuatan Website Custom Jakarta — CoreDigital",
    description:
      "Bangun website korporasi, landing page, dan platform multi-bahasa berkecepatan tinggi bersama engineer senior di Jakarta.",
    url: `${site.url}/jasa-pembuatan-website-jakarta`,
    type: "website",
  },
};

export default function WebsiteJakartaPage() {
  return (
    <KeywordLanding
      config={{
        path: "/jasa-pembuatan-website-jakarta",
        eyebrow: "Software Engineering Studio · Jakarta",
        h1Main: "Jasa Pembuatan Website Custom",
        h1Em: "Jakarta.",
        lead: "Kami membangun website korporasi, landing page konversi, dan platform Next.js cepat untuk perusahaan di Jakarta & Indonesia — tanpa plugin berat, siap bersaing di Google, dan 100% source code milik perusahaan Anda.",
        serviceName: "Jasa Pembuatan Website Custom Jakarta",
        serviceDescription:
          "Pengembangan website bisnis custom berbasis Next.js dengan optimasi kecepatan Core Web Vitals, SEO teknis Indonesia, dan multi-bahasa ID/EN.",
        waMessage:
          "Halo CoreDigital, saya mencari jasa pembuatan website custom di Jakarta untuk bisnis kami.",
        breadcrumbLabel: "Jasa Pembuatan Website Jakarta",
        relatedServiceHref: "/services/web-platforms",
        relatedServiceLabel: "Lihat detail Platform Web & SEO",
        highlights: [
          { value: "<1.2s", label: "Produksi LCP mobile" },
          { value: "95+", label: "Skor Lighthouse Perf" },
          { value: "ID·EN", label: "Siap multi-bahasa" },
          { value: "100%", label: "Kepemilikan kode klien" },
        ],
        painTitle: "Mengapa banyak website perusahaan di Jakarta gagal mendatangkan prospek?",
        pains: [
          {
            title: "Website template lambat di ponsel",
            desc: "Plugin berlebihan membuat pengunjung menutup halaman sebelum penawaran Anda tampil, membuang anggaran iklan dan trafik organik.",
          },
          {
            title: "Sulit bersaing di halaman pertama Google",
            desc: "Struktur URL, metadata, heading, dan schema yang berantakan membuat layanan inti perusahaan tidak terbaca optimal oleh mesin pencari.",
          },
          {
            title: "Ketergantungan penuh pada vendor",
            desc: "Banyak agensi menahan akses repository, hosting, atau domain sehingga perusahaan terjebak biaya sewa berkelanjutan.",
          },
        ],
        deliverablesTitle: "Fondasi teknis yang Anda terima dari hari pertama",
        deliverables: [
          {
            title: "Desain B2B profesional & responsif",
            desc: "Tampilan rapi di desktop maupun smartphone yang langsung membangun kredibilitas di mata pengambil keputusan.",
          },
          {
            title: "Arsitektur SEO teknis & schema JSON-LD",
            desc: "Halaman khusus per layanan, sitemap.xml otomatis, canonical akurat, serta structured data LocalBusiness & Service.",
          },
          {
            title: "Integrasi WhatsApp & formulir terukur",
            desc: "Setiap klik WhatsApp, booking meeting, dan pengiriman form tercatat rapi dengan event GA4/GTM.",
          },
          {
            title: "100% kepemilikan source code & cloud",
            desc: "Repository Git, domain, dan akun hosting dibuat langsung atas nama perusahaan Anda beserta dokumentasi handover.",
          },
        ],
        faqs: [
          {
            q: "Apakah biaya pembuatan website dipublikasikan?",
            a: "Seluruh estimasi kami bersifat privat dan disesuaikan dengan ruang lingkup kebutuhan bisnis Anda setelah sesi diskusi singkat via WhatsApp atau call 15 menit.",
          },
          {
            q: "Apakah website bisa mendukung Bahasa Indonesia dan Inggris sekaligus?",
            a: "Ya. Kami merancang struktur multi-bahasa ID/EN lengkap dengan penanda SEO hreflang agar kuat di pasar lokal maupun regional Singapura/SEA.",
          },
          {
            q: "Siapa yang memegang akses domain, hosting, dan source code?",
            a: "100% milik perusahaan Anda sejak hari pertama. Tidak ada sistem sewa terkunci atau biaya tersembunyi.",
          },
        ],
      }}
    />
  );
}
