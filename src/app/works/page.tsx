import { FaWhatsapp } from "react-icons/fa";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import WorksGrid from "@/components/WorksGrid";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { projects } from "@/data/projects";
import { getWhatsAppHref } from "@/data/site";
import styles from "./works.module.css";

export const metadata = {
  title: "Portofolio & Studi Kasus",
  description:
    "Kumpulan sistem web, otomasi AI OCR, e-commerce, dan dashboard analitik yang telah dirancang dan dibangun dengan fokus pada hasil bisnis.",
};

export default function WorksPage() {
  const sectors = new Set(projects.map((p) => p.sector)).size;
  const waHref = getWhatsAppHref(
    "Halo CoreDigital, saya melihat portofolio Anda dan ingin diskusi proyek serupa."
  );

  return (
    <>
      <Navigation />
      <main>
        <section className={styles.hero}>
          <div className={styles.gridBg} aria-hidden="true" />
          <Container>
            <Reveal eager>
              <span className="eyebrow">Portofolio &amp; Studi Kasus</span>
              <h1 className={styles.title}>
                Sistem nyata yang <em>berdampak.</em>
              </h1>
            </Reveal>
            <Reveal eager delay={0.1}>
              <div className={styles.sub}>
                <p className={styles.lead}>
                  Menampilkan arsitektur full-stack yang berfokus pada hasil
                  bisnis — mulai dari otomasi procurement AI OCR, marketplace dua
                  sisi, workspace kolaborasi, hingga dashboard analitik real-time.
                </p>
                <dl className={styles.counts}>
                  <div>
                    <dt>Studi Kasus</dt>
                    <dd>{projects.length}</dd>
                  </div>
                  <div>
                    <dt>Sektor</dt>
                    <dd>{sectors}</dd>
                  </div>
                  <div>
                    <dt>Kepemilikan</dt>
                    <dd>100%</dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          </Container>
        </section>

        <section className={styles.workSection}>
          <Container>
            <WorksGrid />
          </Container>
        </section>

        <section className={styles.cta}>
          <Container>
            <Reveal className={styles.ctaInner}>
              <div>
                <span className="eyebrow eyebrow-dark">
                  Menerima Proyek Q1 2027
                </span>
                <h2 className={styles.ctaTitle}>
                  Ingin membangun sistem <em>serupa?</em>
                </h2>
              </div>
              <div className={styles.ctaActions}>
                <Button href="/contact" variant="inverted">
                  Konsultasi Gratis →
                </Button>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-dark-ghost"
                >
                  <FaWhatsapp size={16} aria-hidden="true" />
                  Chat WhatsApp
                </a>
              </div>
            </Reveal>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
