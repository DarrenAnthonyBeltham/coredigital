import Link from "next/link";
import {
  FaArrowRight,
  FaCalendarAlt,
  FaCheck,
  FaShieldAlt,
  FaWhatsapp,
} from "@/components/ui/Icons";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import StoryDivider from "@/components/ui/StoryDivider";
import { BreadcrumbSchema, JsonLd } from "@/components/JsonLd";
import { getWhatsAppHref, site } from "@/data/site";
import styles from "./KeywordLanding.module.css";

export interface KeywordLandingConfig {
  path: string;
  eyebrow: string;
  h1Main: string;
  h1Em: string;
  lead: string;
  serviceName: string;
  serviceDescription: string;
  waMessage: string;
  breadcrumbLabel: string;
  relatedServiceHref: string;
  relatedServiceLabel: string;
  highlights: { label: string; value: string }[];
  painTitle: string;
  pains: { title: string; desc: string }[];
  deliverablesTitle: string;
  deliverables: { title: string; desc: string }[];
  faqs: { q: string; a: string }[];
}

export default function KeywordLanding({ config }: { config: KeywordLandingConfig }) {
  const waHref = getWhatsAppHref(config.waMessage);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: config.serviceName,
    description: config.serviceDescription,
    url: `${site.url}${config.path}`,
    areaServed: ["Jakarta", "Indonesia", "Singapore", "Southeast Asia"],
    provider: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: config.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: config.breadcrumbLabel, path: config.path },
        ]}
      />
      <Navigation />
      <main id="main-content">
        <section className={styles.hero}>
          <Container>
            <div className={styles.heroGrid}>
              <Reveal eager>
                <p className="eyebrow eyebrow-dark">{config.eyebrow}</p>
                <h1 className={styles.h1}>
                  {config.h1Main} <em>{config.h1Em}</em>
                </h1>
                <p className={styles.lead}>{config.lead}</p>

                <div className={styles.actions}>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-inverted"
                  >
                    <FaWhatsapp size={16} aria-hidden="true" />
                    Chat on WhatsApp
                  </a>
                  <Button href="/contact" variant="dark-ghost">
                    <span>Request a private quote</span>
                    <FaArrowRight size={14} aria-hidden="true" />
                  </Button>
                </div>

                <ul className={styles.badges}>
                  <li>
                    <FaShieldAlt size={14} aria-hidden="true" />
                    <span>100% code ownership</span>
                  </li>
                  <li>
                    <FaCheck size={14} aria-hidden="true" />
                    <span>NDA-ready &amp; post-launch warranty</span>
                  </li>
                </ul>
              </Reveal>

              <Reveal eager delay={0.08} className={styles.metricsCard}>
                <div className={styles.metricsHead}>
                  <span>Engineering specification</span>
                  <span className={styles.windowTag}>Q1 2027</span>
                </div>
                <dl className={styles.metricsGrid}>
                  {config.highlights.map((item) => (
                    <div key={item.label} className={styles.metricBox}>
                      <dd>{item.value}</dd>
                      <dt>{item.label}</dt>
                    </div>
                  ))}
                </dl>
                <Link href={config.relatedServiceHref} className={styles.relatedLink}>
                  <span>{config.relatedServiceLabel}</span>
                  <FaArrowRight size={14} aria-hidden="true" />
                </Link>
              </Reveal>
            </div>
          </Container>
        </section>

        <section className={styles.lightSection}>
          <Container>
            <div className={styles.sectionHead}>
              <p className="eyebrow">Common challenges</p>
              <h2 className={styles.h2}>{config.painTitle}</h2>
            </div>
            <div className={styles.cardGrid}>
              {config.pains.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.04} className={styles.painCard}>
                  <span className={styles.idx}>{i + 1}</span>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        <StoryDivider />
        <section className={styles.softSection}>
          <Container>
            <div className={styles.sectionHead}>
              <p className="eyebrow">What you receive</p>
              <h2 className={styles.h2}>{config.deliverablesTitle}</h2>
            </div>
            <div className={styles.delivGrid}>
              {config.deliverables.map((d, i) => (
                <Reveal key={d.title} delay={i * 0.04} className={styles.delivCard}>
                  <span className={styles.checkIcon}>
                    <FaCheck size={16} aria-hidden="true" />
                  </span>
                  <div>
                    <h3>{d.title}</h3>
                    <p>{d.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        <StoryDivider />
        <section className={styles.lightSection}>
          <Container>
            <div className={styles.sectionHead}>
              <p className="eyebrow">FAQ</p>
              <h2 className={styles.h2}>Quick answers before kickoff</h2>
            </div>
            <div className={styles.faqList}>
              {config.faqs.map((f) => (
                <div key={f.q} className={styles.faqItem}>
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        <section className={styles.ctaBand}>
          <Container>
            <div className={styles.ctaInner}>
              <div>
                <p className="eyebrow eyebrow-dark">
                  Accepting Q1 2027 projects · Private quote
                </p>
                <h2>Discuss your requirements directly with a senior engineer</h2>
              </div>
              <div className={styles.ctaBtns}>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-inverted"
                >
                  <FaWhatsapp size={16} aria-hidden="true" />
                  Chat on WhatsApp
                </a>
                <a
                  href={site.bookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-dark-ghost"
                >
                  <FaCalendarAlt size={16} aria-hidden="true" />
                  Book 15-min call
                </a>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
