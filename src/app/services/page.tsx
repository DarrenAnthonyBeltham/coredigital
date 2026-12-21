import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { servicesData } from "@/data/services";
import styles from "./services.module.css";

export const metadata = {
  title: "Services",
  description:
    "Full-stack web applications, enterprise process automation & AI OCR, Headless CMS revamps, interactive dashboards, Core Web Vitals & SEO, and Go/Laravel APIs.",
};

export default function ServicesPage() {
  return (
    <>
      <Navigation />
      <main>
        <section className={styles.hero}>
          <div className={styles.gridBg} aria-hidden="true" />
          <Container>
            <Reveal eager>
              <span className="eyebrow">What we do</span>
              <h1 className={styles.title}>
                Every layer, <em>accounted for.</em>
              </h1>
            </Reveal>
            <Reveal eager delay={0.1}>
              <div className={styles.sub}>
                <p className={styles.lead}>
                  From the data model nobody sees to the interface everybody
                  judges. Pick the layer you need — we&apos;ll tell you honestly
                  what it takes.
                </p>
                <dl className={styles.counts}>
                  <div>
                    <dt>Capabilities</dt>
                    <dd>{servicesData.length}</dd>
                  </div>
                  <div>
                    <dt>Stack</dt>
                    <dd>Full</dd>
                  </div>
                  <div>
                    <dt>Model</dt>
                    <dd>Fixed / embedded</dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          </Container>
        </section>

        <Services showIntro={false} />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
