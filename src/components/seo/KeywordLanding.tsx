import Link from "next/link";
import {
  FaWhatsapp,
  FaCheckCircle,
  FaCalendarAlt,
  FaArrowRight,
  FaShieldAlt,
} from "react-icons/fa";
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
          { name: "Beranda", path: "/" },
          { name: config.breadcrumbLabel, path: config.path },
        ]}
      />
      <Navigation />
      <main>
        <section className={styles.hero}>
          <div className={styles.gridBg} aria-hidden="true" />
          <Container>
            <div className={styles.heroGrid}>
              <Reveal eager>
                <span className="eyebrow eyebrow-dark">{config.eyebrow}</span>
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
                    <FaWhatsapp size={17} aria-hidden="true" />
                    Konsultasi via WhatsApp
                  </a>
                  <Button href="/contact" variant="dark-ghost">
                    Minta Penawaran Privat →
                  </Button>
                </div>

                <ul className={styles.badges}>
                  <li>
                    <FaShieldAlt size={12} aria-hidden="true" />
                    100% Kepemilikan Kode
                  </li>
                  <li>
                    <FaCheckCircle size={12} aria-hidden="true" />
                    Siap NDA &amp; Garansi Pasca-Rilis
                  </li>
                </ul>
              </Reveal>

              <Reveal eager delay={0.1} className={styles.metricsCard}>
                <div className={styles.metricsHead}>
                  <span>STANDAR PRODUKSI COREDIGITAL</span>
                  <span className={styles.liveDot}>
                    <i aria-hidden="true" /> Q1 2027
                  </span>
                </div>
                <div className={styles.metricsGrid}>
                  {config.highlights.map((item) => (
                    <div key={item.label} className={styles.metricBox}>
                      <strong>{item.value}</strong>
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>
                <Link href={config.relatedServiceHref} className={styles.relatedLink}>
                  {config.relatedServiceLabel}
                  <FaArrowRight size={11} aria-hidden="true" />
                </Link>
              </Reveal>
            </div>
          </Container>
        </section>

        <StoryDivider variant="horizon-light" from="#100931" to="#ffffff" glow="cyan" flip />
        <section className={styles.lightSection}>
          <Container>
            <div className={styles.centerHead}>
              <span className="eyebrow">Tantangan Umum</span>
              <h2 className={styles.h2}>{config.painTitle}</h2>
            </div>
            <div className={styles.cardGrid}>
              {config.pains.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.05} className={styles.painCard}>
                  <span className={styles.idx}>0{i + 1}</span>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        <section className={styles.softSection}>
          <Container>
            <div className={styles.centerHead}>
              <span className="eyebrow">Apa yang Anda Dapatkan</span>
              <h2 className={styles.h2}>{config.deliverablesTitle}</h2>
            </div>
            <div className={styles.delivGrid}>
              {config.deliverables.map((d, i) => (
                <Reveal key={d.title} delay={i * 0.05} className={styles.delivCard}>
                  <span className={styles.checkIcon}>
                    <FaCheckCircle size={15} aria-hidden="true" />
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

        <StoryDivider variant="beam-fade" from="#f5f8ff" glow="indigo" />
        <section className={styles.lightSection}>
          <Container>
            <div className={styles.centerHead}>
              <span className="eyebrow">Pertanyaan Umum</span>
              <h2 className={styles.h2}>Jawaban singkat sebelum memulai</h2>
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

        <StoryDivider variant="horizon-dark" from="#ffffff" to="#100931" glow="violet" />
        <section className={styles.ctaBand}>
          <Container>
            <div className={styles.ctaInner}>
              <div>
                <span className="eyebrow eyebrow-dark">
                  Menerima Proyek Q1 2027 · Penawaran Privat
                </span>
                <h2>Diskusikan kebutuhan Anda langsung bersama engineer senior.</h2>
              </div>
              <div className={styles.ctaBtns}>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-inverted"
                >
                  <FaWhatsapp size={17} aria-hidden="true" />
                  Chat WhatsApp
                </a>
                <a
                  href={site.bookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-dark-ghost"
                >
                  <FaCalendarAlt size={14} aria-hidden="true" />
                  Call 15 Menit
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
