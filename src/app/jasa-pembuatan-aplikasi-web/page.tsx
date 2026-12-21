import KeywordLanding from "@/components/seo/KeywordLanding";
import { site } from "@/data/site";

export const metadata = {
  title: "Jasa Pembuatan Aplikasi Web & Dashboard Custom Indonesia",
  description:
    "Jasa pembuatan aplikasi web full-stack, portal internal, sistem approval, dan dashboard analitik KPI yang aman, cepat, dan 100% milik perusahaan Anda.",
  alternates: {
    canonical: `${site.url}/jasa-pembuatan-aplikasi-web`,
  },
  openGraph: {
    title: "Jasa Pembuatan Aplikasi Web & Dashboard Custom — CoreDigital",
    description:
      "Bangun aplikasi web operasional, portal B2B, dan dashboard KPI custom tanpa birokrasi agensi.",
    url: `${site.url}/jasa-pembuatan-aplikasi-web`,
    type: "website",
  },
};

export default function AplikasiWebPage() {
  return (
    <KeywordLanding
      config={{
        path: "/jasa-pembuatan-aplikasi-web",
        eyebrow: "Custom Web Applications · Jakarta & SEA",
        h1Main: "Jasa Pembuatan Aplikasi Web",
        h1Em: "& Dashboard Custom.",
        lead: "Gantikan spreadsheet rumit dan proses lintas grup chat dengan aplikasi web internal, portal pelanggan, atau dashboard KPI yang rapi, cepat, dan dirancang khusus sesuai alur kerja perusahaan Anda.",
        serviceName: "Jasa Pembuatan Aplikasi Web & Dashboard Custom",
        serviceDescription:
          "Pengembangan aplikasi web full-stack, portal B2B/agen, sistem approval berbasis peran (RBAC), dan dashboard analitik KPI di Indonesia.",
        waMessage:
          "Halo CoreDigital, saya ingin diskusi jasa pembuatan aplikasi web atau dashboard custom.",
        breadcrumbLabel: "Jasa Pembuatan Aplikasi Web",
        relatedServiceHref: "/services/full-stack-apps",
        relatedServiceLabel: "Lihat detail Aplikasi Web Full-Stack",
        highlights: [
          { value: "RBAC", label: "Hak akses per peran" },
          { value: "API", label: "Siap integrasi pihak ke-3" },
          { value: "KPI", label: "Dashboard real-time" },
          { value: "100%", label: "Source code milik Anda" },
        ],
        painTitle: "Tanda bisnis Anda butuh aplikasi web custom",
        pains: [
          {
            title: "Spreadsheet bersama sering selisih & terhapus",
            desc: "Ketika banyak staf mengedit file yang sama, versi data menjadi membingungkan dan sulit melacak siapa mengubah apa.",
          },
          {
            title: "Software siap pakai tidak cocok dengan SOP",
            desc: "Biaya langganan per user terus membengkak, namun fitur inti yang paling dibutuhkan tim justru harus dikerjakan manual.",
          },
          {
            title: "Laporan manajemen terlambat",
            desc: "Pemilik dan manajer harus menunggu rekap mingguan manual untuk melihat performa penjualan, proyek, atau arus kas.",
          },
        ],
        deliverablesTitle: "Arsitektur aplikasi yang siap dipakai tim harian",
        deliverables: [
          {
            title: "Hak akses peran (RBAC) & jejak audit",
            desc: "Pisahkan tampilan dan wewenang antara admin, supervisor, keuangan, dan direksi secara aman.",
          },
          {
            title: "Integrasi payment gateway, WhatsApp & ERP",
            desc: "Hubungkan aplikasi dengan layanan yang sudah dipakai perusahaan agar data mengalir otomatis tanpa input ganda.",
          },
          {
            title: "Antarmuka cepat di desktop & ponsel",
            desc: "Tim lapangan maupun kantor dapat memproses persetujuan, mengecek status, dan menginput data dengan mudah.",
          },
          {
            title: "Dokumentasi & serah terima penuh",
            desc: "Anda menerima repository bersih, dokumentasi arsitektur, serta dukungan garansi pasca-rilis.",
          },
        ],
        faqs: [
          {
            q: "Apakah bisa diintegrasikan dengan sistem atau database yang sudah ada?",
            a: "Ya. Kami dapat merancang REST API untuk menghubungkan aplikasi baru dengan database, akuntansi, payment gateway, atau layanan internal Anda.",
          },
          {
            q: "Apakah data perusahaan aman dan rahasia?",
            a: "Kami siap menandatangani NDA sebelum diskusi teknis mendalam, dan seluruh akun database maupun cloud berada atas nama perusahaan Anda.",
          },
          {
            q: "Bagaimana skema penawaran harganya?",
            a: "Semua penawaran diberikan secara privat sesuai kompleksitas modul setelah kami memahami alur kerja yang ingin didigitalisasi.",
          },
        ],
      }}
    />
  );
}
