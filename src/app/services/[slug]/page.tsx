import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { servicesData } from "@/data/services";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import styles from "./service.module.css";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.id === slug);

  if (!service) return { title: "Service Not Found" };

  return {
    title: service.title,
    description: service.desc,
  };
}

export function generateStaticParams() {
  return servicesData.map((service) => ({ slug: service.id }));
}

export default async function ServiceDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.id === slug);

  if (!service) {
    return (
      <>
        <Navigation />
        <main className={styles.notFound}>
          <Container>
            <span className="eyebrow">Error 404</span>
            <h1 className={styles.title}>Service not found.</h1>
            <p className={styles.lead} style={{ marginTop: "1rem" }}>
              That capability isn&apos;t in our catalogue. Browse the full list
              instead.
            </p>
            <div style={{ marginTop: "2rem" }}>
              <Button href="/services">View all services</Button>
            </div>
          </Container>
        </main>
        <Footer />
      </>
    );
  }

  const related = servicesData.filter((s) => s.id !== service.id).slice(0, 3);

  return (
    <>
      <Navigation />
      <main>
        <section className={styles.hero}>
          <div className={styles.gridBg} aria-hidden="true" />
          <Container>
            <Reveal eager>
              <Link href="/services" className={styles.back}>
                <span aria-hidden="true">←</span> All services
              </Link>
              <div className={styles.heroGrid}>
                <div>
                  <span className={styles.tag}>Capability</span>
                  <h1 className={styles.title}>{service.title}</h1>
                  <p className={styles.lead}>{service.longDesc}</p>
                  <div className={styles.actions}>
                    <Button href="/contact">Book this service</Button>
                    <Button href="/works" variant="ghost">
                      See the work
                    </Button>
                  </div>
                </div>
                <div className={styles.iconPanel}>
                  <span className={styles.icon}>{service.icon}</span>
                  <span className={styles.iconLabel}>core_digital / service</span>
                </div>
              </div>
            </Reveal>
          </Container>
        </section>

        <Section className={styles.deliverSection}>
          <div className={styles.deliver}>
            <Reveal>
              <span className="eyebrow">What we deliver</span>
              <h2 className={styles.deliverTitle}>
                Scope, made <em>concrete.</em>
              </h2>
            </Reveal>
            <div className={styles.features}>
              {service.features.map((feature, i) => (
                <Reveal key={feature} delay={i * 0.06} className={styles.feature}>
                  <span className={styles.featureNum}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.featureText}>{feature}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </Section>

        <Section className={styles.engineSection}>
          <Reveal className={styles.engine}>
            <div>
              <span className="eyebrow">Engagement model</span>
              <h2 className={styles.engineTitle}>
                Fixed scope, or an <em>embedded team.</em>
              </h2>
              <p className={styles.engineText}>
                Most projects start with a two-week discovery to size the work
                honestly. From there we either run a fixed-scope build or embed
                with your team on a monthly cadence. Either way, you get written
                architecture decisions and a working system — never a black box.
              </p>
            </div>
            <ul className={styles.engineList}>
              <li>
                <span>Discovery</span>
                <span>2 weeks</span>
              </li>
              <li>
                <span>Fixed-scope build</span>
                <span>6–12 weeks</span>
              </li>
              <li>
                <span>Embedded retainer</span>
                <span>Monthly</span>
              </li>
            </ul>
          </Reveal>
        </Section>

        <Section className={styles.relatedSection}>
          <Reveal>
            <span className="eyebrow">Adjacent capabilities</span>
            <h2 className={styles.relatedTitle}>Often paired with</h2>
          </Reveal>
          <div className={styles.relatedGrid}>
            {related.map((r, i) => (
              <Reveal key={r.id} delay={i * 0.06}>
                <Link href={`/services/${r.id}`} className={styles.relatedCard}>
                  <span className={styles.relatedIcon}>{r.icon}</span>
                  <h3 className={styles.relatedName}>{r.title}</h3>
                  <p className={styles.relatedDesc}>{r.desc}</p>
                  <span className={styles.relatedArrow} aria-hidden="true">
                    ↗
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Section>

        <section className={styles.cta}>
          <Container>
            <Reveal className={styles.ctaInner}>
              <div>
                <span className="eyebrow eyebrow-dark">Get started</span>
                <h2 className={styles.ctaTitle}>
                  Have a constraint worth <em>solving?</em>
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
