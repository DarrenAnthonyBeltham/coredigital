import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Container from "@/components/ui/Container";
import { site } from "@/data/site";
import styles from "@/components/seo/LegalPage.module.css";

export const metadata = {
  title: "Kebijakan Privasi",
  description:
    "Kebijakan privasi dan pengelolaan data pribadi pada situs serta formulir konsultasi CoreDigital.",
  alternates: {
    canonical: `${site.url}/privacy`,
  },
};

export default function PrivacyPage() {
  return (
    <>
      <Navigation />
      <main>
        <section className={styles.hero}>
          <Container>
            <span className="eyebrow eyebrow-dark">Legal &amp; Keamanan</span>
            <h1 className={styles.title}>Kebijakan Privasi</h1>
            <p className={styles.updated}>Terakhir diperbarui: Desember 2026</p>
          </Container>
        </section>

        <section className={styles.body}>
          <Container>
            <div className={styles.content}>
              <section>
                <h2>1. Informasi yang Kami Kumpulkan</h2>
                <p>
                  Saat Anda menghubungi CoreDigital melalui formulir kontak,
                  pemintaan audit website, atau simulasi kebutuhan proyek, kami
                  hanya mengumpulkan informasi yang Anda berikan secara sadar:
                </p>
                <ul>
                  <li>Nama lengkap dan nama perusahaan</li>
                  <li>Alamat email kerja dan/atau nomor WhatsApp</li>
                  <li>URL website (jika meminta audit teknis) dan ringkasan kebutuhan proyek</li>
                </ul>
              </section>

              <section>
                <h2>2. Penggunaan Informasi</h2>
                <p>
                  Seluruh data hanya digunakan untuk meninjau kebutuhan proyek
                  Anda, membalas pertanyaan, menyusun proposal privat, dan
                  melakukan komunikasi terkait proyek. Kami tidak pernah menjual,
                  menyewakan, atau membagikan data kontak Anda kepada pihak ketiga
                  untuk keperluan pemasaran.
                </p>
              </section>

              <section>
                <h2>3. Kerahasiaan &amp; Kesiapan NDA</h2>
                <p>
                  Setiap detail bisnis, alur operasional, maupun dokumen yang
                  Anda bagikan diperlakukan secara rahasia. Untuk kebutuhan
                  perusahaan atau procurement, CoreDigital siap menandatangani
                  perjanjian kerahasiaan (NDA) sebelum diskusi teknis mendalam.
                </p>
              </section>

              <section>
                <h2>4. Analitik &amp; Cookie</h2>
                <p>
                  Situs ini dapat menggunakan analitik agregat (seperti Google
                  Analytics / Google Tag Manager apabila diaktifkan) untuk
                  memahami performa halaman dan klik tombol konsultasi tanpa
                  mengumpulkan informasi sensitif pribadi.
                </p>
              </section>

              <section>
                <h2>5. Permintaan Penghapusan Data</h2>
                <p>
                  Anda dapat meminta akses atau penghapusan data kontak Anda
                  kapan saja dengan mengirim email ke{" "}
                  <a href={`mailto:${site.email}`}>{site.email}</a>.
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
