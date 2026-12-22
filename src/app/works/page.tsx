import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import WorksGrid from "@/components/WorksGrid";
import Container from "@/components/ui/Container";
import { WorksCtaView, WorksHeroView } from "@/components/works/WorksHeroView";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import styles from "./works.module.css";

export const metadata = {
  title: "Work & Case Studies",
  description:
    "A collection of web systems, AI OCR automation, e-commerce platforms, and analytics dashboards designed and built around measurable business outcomes.",
  alternates: {
    canonical: `${site.url}/works`,
  },
  openGraph: {
    title: "Work & Case Studies — CoreDigital",
    description:
      "Selected systems and product builds with measurable operational outcomes.",
    url: `${site.url}/works`,
    type: "website",
  },
};

export default function WorksPage() {
  const sectors = new Set(projects.map((p) => p.sector)).size;

  return (
    <>
      <Navigation />
      <main>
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
