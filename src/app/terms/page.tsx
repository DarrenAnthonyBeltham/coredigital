import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Container from "@/components/ui/Container";
import { site } from "@/data/site";
import styles from "@/components/seo/LegalPage.module.css";

export const metadata = {
  title: "Ketentuan Layanan",
  description:
    "Ketentuan kerja sama, hak kepemilikan penuh source code (100% IP klien), kerahasiaan NDA, dan dukungan pasca-rilis CoreDigital.",
  alternates: {
    canonical: `${site.url}/terms`,
  },
};

export default function TermsPage() {
  return (
    <>
      <Navigation />
      <main>
        <section className={styles.hero}>
          <Container>
            <span className="eyebrow eyebrow-dark">Legal &amp; Komitmen</span>
            <h1 className={styles.title}>Ketentuan Layanan</h1>
            <p className={styles.updated}>Terakhir diperbarui: Desember 2026</p>
          </Container>
        </section>

        <section className={styles.body}>
          <Container>
            <div className={styles.content}>
              <section>
                <h2>1. Ruang Lingkup &amp; Penawaran Privat</h2>
                <p>
                  Seluruh estimasi kerja sama disusun secara privat dalam
                  proposal atau pernyataan kerja (SOW) tertulis berdasarkan hasil
                  diskusi kebutuhan. Perubahan ruang lingkup di luar kesepakatan
                  awal akan dikonfirmasi bersama terlebih dahulu sebelum
                  dikerjakan.
                </p>
              </section>

              <section>
                <h2>2. 100% Kepemilikan Kode &amp; Aset Klien</h2>
                <p>
                  Setelah penyelesaian proyek dan kewajiban pembayaran sesuai
                  kesepakatan terpenuhi, seluruh source code custom, konfigurasi
                  arsitektur, dokumentasi, domain, dan akun cloud yang dibuat
                  untuk proyek tersebut menjadi milik penuh perusahaan klien —
                  tanpa biaya sewa terkunci (zero vendor lock-in).
                </p>
              </section>

              <section>
                <h2>3. Kerahasiaan (NDA) &amp; Keamanan</h2>
                <p>
                  CoreDigital menjaga kerahasiaan seluruh kredensial, data
                  internal, dan proses bisnis klien. Perjanjian kerahasiaan
                  (NDA) dapat ditandatangani sejak tahap eksplorasi.
                </p>
              </section>

              <section>
                <h2>4. Garansi Pasca-Rilis &amp; Dukungan</h2>
                <p>
                  Setiap proyek dilengkapi masa garansi perbaikan bug sesuai
                  kesepakatan pada proposal untuk memastikan sistem berjalan
                  stabil setelah peluncuran. Opsi pengembangan lanjutan atau
                  retainer tersedia secara fleksibel sesuai kebutuhan bisnis.
                </p>
              </section>

              <section>
                <h2>5. Kontak</h2>
                <p>
                  Pertanyaan terkait ketentuan kerja sama dapat disampaikan
                  melalui email ke{" "}
                  <a href={`mailto:${site.email}`}>{site.email}</a> atau
                  WhatsApp resmi di {site.whatsappDisplay}.
                </p>
              </section>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
