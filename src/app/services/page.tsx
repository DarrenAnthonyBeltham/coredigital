import Link from "next/link";
import { FaWhatsapp, FaArrowRight, FaCheckCircle } from "react-icons/fa";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import StoryDivider from "@/components/ui/StoryDivider";
import { corePillars } from "@/data/services";
import { getWhatsAppHref } from "@/data/site";
import styles from "./services.module.css";

export const metadata = {
  title: "Layanan & Solusi Web Custom",
  description:
    "Platform web berkecepatan tinggi, otomasi internal berbasis AI OCR, dan redesign e-commerce konversi tinggi — 100% kepemilikan source code.",
};

export default function ServicesPage() {
  const waHref = getWhatsAppHref(
    "Halo CoreDigital, saya ingin diskusi layanan pembuatan website atau sistem otomasi custom."
  );

  return (
    <>
      <Navigation />
      <main>
        <section className={styles.hero}>
          <div className={styles.gridBg} aria-hidden="true" />
          <Container>
            <div className={styles.heroGrid}>
              {/* Left Copy */}
              <Reveal eager>
                <span className="eyebrow">Layanan &amp; Solusi CoreDigital</span>
                <h1 className={styles.title}>
                  Solusi digital untuk <em>skala bisnis nyata.</em>
                </h1>
                <p className={styles.lead}>
                  Pilih pilar solusi sesuai hambatan bisnis Anda — mulai dari
                  platform web SEO cepat, otomasi internal berbasis AI, hingga
                  katalog &amp; e-commerce berkonversi tinggi.
                </p>

                <div className={styles.actions}>
                  <Button href="/contact">Konsultasi Gratis →</Button>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-ghost"
                  >
                    <FaWhatsapp size={16} aria-hidden="true" />
                    Chat via WhatsApp
                  </a>
                </div>

                <ul className={styles.checks}>
                  <li>
                    <FaCheckCircle size={12} aria-hidden="true" />
                    100% kepemilikan kode
                  </li>
                  <li>
                    <FaCheckCircle size={12} aria-hidden="true" />
                    SEO &amp; Core Web Vitals
                  </li>
                  <li>
                    <FaCheckCircle size={12} aria-hidden="true" />
                    Penawaran privat
                  </li>
                </ul>
              </Reveal>

              {/* Right Visual Service Ecosystem Map */}
              <Reveal eager delay={0.1} className={styles.mapCard}>
                <div className={styles.mapHead}>
                  <span>EKOSISTEM 3 PILAR UTAMA</span>
                  <span className={styles.mapLive}>
                    <i aria-hidden="true" /> Custom Build
                  </span>
                </div>

                <div className={styles.mapList}>
                  {corePillars.map((p, i) => (
                    <Link
                      key={p.id}
                      href={`/services/${p.id}`}
                      className={styles.mapRow}
                    >
                      <span className={styles.mapIcon}>{p.icon}</span>
                      <div className={styles.mapText}>
                        <small>PILAR 0{i + 1}</small>
                        <strong>{p.title}</strong>
                      </div>
                      <FaArrowRight className={styles.mapArrow} size={12} aria-hidden="true" />
                    </Link>
                  ))}
                </div>

                <div className={styles.mapFoot}>
                  <span>Hasil akhir:</span>
                  <strong>Cepat di Google · Hemat Waktu Ops · Konversi Naik</strong>
                </div>
              </Reveal>
            </div>
          </Container>
        </section>

        <StoryDivider variant="horizon-dark" from="#f5f7ff" to="#09112e" glow="mixed" />
        <Services showIntro={false} />
        <StoryDivider variant="beam-fade" from="#09112e" glow="indigo" />
        <Process />
        <StoryDivider variant="horizon-light" from="#0a1238" to="#ffffff" glow="cyan" flip />
        <Contact />
        <StoryDivider variant="horizon-dark" from="#ffffff" to="#070e26" glow="cyan" />
      </main>
      <Footer />
    </>
  );
}
