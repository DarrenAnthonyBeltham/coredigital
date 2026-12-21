import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import WorksGrid from "@/components/WorksGrid";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { projects } from "@/data/projects";
import styles from "./works.module.css";

export const metadata = {
  title: "Selected Work",
  description:
    "A selection of systems CoreDigital has architected, built, and handed over — with the constraints and outcomes behind each one.",
};

export default function WorksPage() {
  const sectors = new Set(projects.map((p) => p.sector)).size;

  return (
    <>
      <Navigation />
      <main>
        <section className={styles.hero}>
          <div className={styles.gridBg} aria-hidden="true" />
          <Container>
            <Reveal eager>
              <span className="eyebrow">Selected work — 2025–2026</span>
              <h1 className={styles.title}>
                Work that had to <em>hold.</em>
              </h1>
            </Reveal>
            <Reveal eager delay={0.1}>
              <div className={styles.sub}>
                <p className={styles.lead}>
                  Six real full-stack systems spanning enterprise ERP revamps,
                  AI-assisted procurement automation, marketplaces, SaaS
                  workspaces, and live analytics dashboards.
                </p>
                <dl className={styles.counts}>
                  <div>
                    <dt>Projects</dt>
                    <dd>{projects.length}</dd>
                  </div>
                  <div>
                    <dt>Sectors</dt>
                    <dd>{sectors}</dd>
                  </div>
                  <div>
                    <dt>Since</dt>
                    <dd>2026</dd>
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
                <span className="eyebrow eyebrow-dark">Next</span>
                <h2 className={styles.ctaTitle}>
                  Your project could be <em>the next one.</em>
                </h2>
              </div>
              <Button href="/contact" variant="inverted">Start a project →</Button>
            </Reveal>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
