import KeywordLanding from "@/components/seo/KeywordLanding";
import { site } from "@/data/site";

export const metadata = {
  title: "Jasa Otomasi AI Bisnis, OCR Invoice & Approval Berjenjang",
  description:
    "Otomatisasi input faktur PDF/foto dengan AI OCR, alur persetujuan pembelian berjenjang, dan integrasi pencairan vendor tanpa spreadsheet manual.",
  alternates: {
    canonical: `${site.url}/jasa-otomasi-ai-bisnis`,
  },
  openGraph: {
    title: "Jasa Otomasi AI Bisnis & OCR Invoice — CoreDigital",
    description:
      "Hemat jam kerja tim keuangan dan operasional dengan otomasi AI OCR, approval berjenjang, dan log audit rapi.",
    url: `${site.url}/jasa-otomasi-ai-bisnis`,
    type: "website",
  },
};

export default function OtomasiAiPage() {
  return (
    <KeywordLanding
      config={{
        path: "/jasa-otomasi-ai-bisnis",
        eyebrow: "AI Workflow Automation · Indonesia & SEA",
        h1Main: "Jasa Otomasi AI Bisnis",
        h1Em: "& OCR Invoice.",
        lead: "Berhenti mengetik ulang PDF faktur ke Excel dan mengejar persetujuan di grup chat. Kami merancang alur otomasi AI OCR, approval berjenjang, dan pencairan vendor terintegrasi yang langsung menghemat jam kerja tim Anda.",
        serviceName: "Jasa Otomasi AI Bisnis & OCR Invoice",
        serviceDescription:
          "Pengembangan sistem otomasi dokumen berbasis AI OCR, alur approval multi-level, notifikasi otomatis, dan integrasi payment gateway untuk perusahaan.",
        waMessage:
          "Halo CoreDigital, saya tertarik mengotomasi input invoice / approval dengan AI OCR.",
        breadcrumbLabel: "Jasa Otomasi AI Bisnis",
        relatedServiceHref: "/services/ai-automation",
        relatedServiceLabel: "Lihat studi alur Otomasi AI OCR",
        highlights: [
          { value: "OCR", label: "Ekstraksi faktur otomatis" },
          { value: "Multi", label: "Approval berjenjang" },
          { value: "Audit", label: "Jejak waktu lengkap" },
          { value: "100%", label: "Milik perusahaan Anda" },
        ],
        painTitle: "Hambatan operasional yang paling cepat teratasi dengan AI OCR",
        pains: [
          {
            title: "Input ulang faktur & PO menyita waktu tim",
            desc: "Menyalin nama vendor, nomor faktur, tanggal jatuh tempo, dan nominal satu per satu sangat rawan salah ketik.",
          },
          {
            title: "Approval tersendat di chat atau email",
            desc: "Dokumen penting mudah tenggelam sehingga pembayaran vendor terlambat dan statusnya sulit dilacak.",
          },
          {
            title: "Rekonsiliasi keuangan memakan waktu",
            desc: "Tanpa log audit terpusat, pencocokan bukti bayar dan persetujuan memakan waktu berhari-hari setiap akhir bulan.",
          },
        ],
        deliverablesTitle: "Modul otomasi praktis dari dokumen hingga pembayaran",
        deliverables: [
          {
            title: "Pemindaian dokumen otomatis (AI OCR)",
            desc: "Unggah PDF atau foto nota/invoice — data penting diekstrak menjadi field terstruktur yang siap diverifikasi.",
          },
          {
            title: "Aturan approval sesuai nominal & divisi",
            desc: "Teruskan pengajuan secara otomatis dari Supervisor hingga Direktur lengkap dengan notifikasi status.",
          },
          {
            title: "Integrasi payment gateway & ekspor akuntansi",
            desc: "Kurangi kesalahan transfer dengan data pembayaran terverifikasi dan ekspor laporan yang rapi.",
          },
          {
            title: "Kontrol akses & keamanan data",
            desc: "Dokumen keuangan tersimpan rapi dengan hak akses ketat dan siap mendukung kebutuhan audit internal.",
          },
        ],
        faqs: [
          {
            q: "Jenis dokumen apa saja yang bisa dibaca AI OCR?",
            a: "Umumnya invoice vendor, purchase order (PO), kuitansi/nota operasional, surat jalan, hingga formulir pengajuan standar berformat PDF atau gambar.",
          },
          {
            q: "Apakah sistem tetap punya tahap verifikasi manusia?",
            a: "Ya. Kami selalu menyertakan layar verifikasi cepat sebelum data masuk ke approval akhir atau pencairan dana agar akurasi tetap terjaga.",
          },
          {
            q: "Apakah kami harus langsung mengganti seluruh ERP?",
            a: "Tidak perlu. Banyak klien memulai dari satu alur paling padat (misalnya invoice & approval), lalu mengintegrasikannya dengan sistem yang sudah ada.",
          },
        ],
      }}
    />
  );
}
