import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import WorksGrid from "@/components/WorksGrid";
import Container from "@/components/ui/Container";
import { WorksCtaView, WorksHeroView } from "@/components/works/WorksHeroView";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";
import styles from "./works.module.css";

export const metadata = pageMetadata({
  title: "Work & Case Studies",
  description:
    "A collection of web systems, AI OCR automation, e-commerce platforms, and analytics dashboards designed and built around measurable business outcomes.",
  path: "/works",
  ogTitle: "Work & Case Studies | CoreDigital",
  ogDescription:
    "Selected systems and product builds with measurable operational outcomes.",
});

export default function WorksPage() {
  const sectors = new Set(projects.map((p) => p.sector)).size;

  return (
    <>
      <Navigation />
      <main id="main-content">
        <WorksHeroView count={projects.length} sectors={sectors} />
        <section className={styles.workSection}>
          <Container>
            <WorksGrid />
          </Container>
        </section>
        <WorksCtaView />
      </main>
      <Footer />
    </>
  );
}
