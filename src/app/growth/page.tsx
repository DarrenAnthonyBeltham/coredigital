import Link from "next/link";
import {
  FaBolt,
  FaSearchDollar,
  FaCrosshairs,
  FaCogs,
  FaChartBar,
  FaDatabase,
  FaWhatsapp,
} from "react-icons/fa";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Marquee from "@/components/ui/Marquee";
import BrandMark from "@/components/ui/BrandMark";
import AuditCTA from "@/components/AuditCTA";
import { getWhatsAppHref, site } from "@/data/site";
import styles from "./growth.module.css";

const capabilities = [
  "Technical SEO",
  "Next.js Funnels",
  "Lead Automation",
  "Core Web Vitals Audits",
  "CRM & WhatsApp Integration",
  "GA4 & GTM Tracking",
];

const services = [
  {
    icon: <FaCrosshairs />,
    title: "High-converting landing pages",
    text: "Sub-second campaign pages with a sharp message hierarchy, built to push visitors straight into WhatsApp or a short form.",
    span: "wide",
  },
  {
    icon: <FaSearchDollar />,
    title: "Technical SEO & architecture",
    text: "URL structure, metadata, headings, JSON-LD schema, and Core Web Vitals fixes so your site is easy to index and competitive in search.",
    span: "accent",
  },
  {
    icon: <FaCogs />,
    title: "Lead routing automation",
    text: "Every lead from a form or landing page is automatically formatted into WhatsApp, email, or a CRM webhook — no manual re-entry.",
    span: "third",
  },
  {
    icon: <FaChartBar />,
    title: "Clean GA4 & GTM tracking",
    text: "Measure WhatsApp clicks, booked calls, and form submissions so ad spend and SEO rest on real data.",
    span: "third",
  },
  {
    icon: <FaDatabase />,
    title: "CRM & API integration",
    text: "Connect your web funnel to spreadsheets, HubSpot, internal systems, or your sales pipeline securely.",
    span: "third",
  },
];

const advantage = [
  "Sub-1.2s LCP and 95+ Lighthouse scores on Next.js",
  "Clean GA4/GTM event tracking on every WhatsApp click and form",
  "Direct integration into your sales workflow — 100% owned by your company",
];

export default function GrowthHome() {
  const waHref = getWhatsAppHref(
    "Hi CoreDigital, I'd like to discuss a technical SEO audit and conversion optimization for our website."
  );

  return (
    <main id="main-content" className={styles.page}>
      <header className={styles.nav}>
        <Container className={styles.navInner}>
          <Link href="/growth" className={styles.brand}>
            <BrandMark size={26} idPrefix="cd-growth-nav" />
            <span>SEO &amp; Conversion</span>
          </Link>
          <div style={{ display: "flex", alignItems: "center", gap: "1.25rem" }}>
            <Link href="/contact" className={styles.byline}>
              Contact
            </Link>
            <Link href="/" className={styles.byline}>
              By CoreDigital <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </Container>
      </header>

      <section className={styles.hero}>
        <div
          className={styles.heroGlow}
          data-parallax
          data-speed="0.12"
          aria-hidden="true"
        />
        <div className={styles.heroGridBg} aria-hidden="true" />
        <Container>
          <div className={styles.heroGrid}>
            <div>
              <p className="eyebrow">SEO &amp; Conversion Optimization</p>
              <h1 className={styles.heroTitle}>
                Traffic matters.
                <br />
                <em>Real pipeline</em> matters more.
              </h1>
            </div>
            <div className={styles.heroSide}>
              <p className={styles.heroLead}>
                We combine modern web engineering, technical SEO, and clean
                conversion tracking so your website becomes a lead engine — not
                just an online brochure.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "center" }}>
                <AuditCTA variant="button" />
                <a href={waHref} target="_blank" rel="noreferrer" className="btn btn-ghost">
                  <FaWhatsapp size={16} aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              </div>
              <dl className={styles.heroStats}>
                <div>
                  <dt>LCP standard</dt>
                  <dd>&lt;1.2s</dd>
                </div>
                <div>
                  <dt>Lighthouse</dt>
                  <dd>95+</dd>
                </div>
                <div>
                  <dt>Tracking</dt>
                  <dd>100%</dd>
                </div>
              </dl>
            </div>
          </div>
        </Container>
      </section>

      <div className={styles.strip}>
        <Marquee duration={28}>
          {capabilities.map((c) => (
            <span key={c} className={styles.stripItem}>
              {c}
              <FaBolt className={styles.stripIcon} />
            </span>
          ))}
        </Marquee>
      </div>

      <Section id="services" className={styles.section}>
        <SectionHeading
          eyebrow="Capabilities"
          title={
            <>
              Growth you can <em>measure.</em>
            </>
          }
          lead="No heavy templates or bloated plugins — just speed, clean SEO structure, and conversion flows that make it easy for prospects to reach you."
        />

        <div className={styles.bento}>
          {services.map((s, i) => (
            <Reveal
              key={s.title}
              delay={i * 0.05}
              className={`${styles.card} ${
                s.span === "wide"
                  ? styles.wide
                  : s.span === "accent"
                    ? styles.accent
                    : styles.third
              }`}
            >
              <span className={styles.cardIcon}>{s.icon}</span>
              <h3 className={styles.cardTitle}>{s.title}</h3>
              <p className={styles.cardText}>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <section className={styles.advantage}>
        <Container>
          <div className={styles.advantageGrid}>
            <Reveal>
              <span className="eyebrow">Technical Advantage</span>
              <h2 className={styles.advTitle}>
                Not just theory.
                <br />
                We <em>execute.</em>
              </h2>
              <ul className={styles.advList}>
                {advantage.map((item, i) => (
                  <li key={item}>
                    <span className={styles.advNum}>0{i + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.12}>
              <div className={styles.advPanel}>
                <div className={styles.advGlow} aria-hidden="true" />
                <FaBolt className={styles.advBolt} />
                <span className={styles.advPanelTitle}>
                  Built by
                  <br />
                  CoreDigital
                </span>
                <span className={styles.advPanelFoot}>
                  Speed × Conversion × SEO
                </span>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section id="audit" className={styles.audit}>
        <Container>
          <Reveal>
            <span className="eyebrow">Free audit</span>
            <h2 className={styles.auditTitle}>
              Check your website&apos;s <em>performance.</em>
            </h2>
            <div className={styles.auditForm}>
              <AuditCTA variant="inline-form" />
            </div>
          </Reveal>
        </Container>
      </section>

      <footer className={styles.footer}>
        <Container className={styles.footerInner}>
          <div className={styles.footerBrand}>
            <BrandMark size={24} idPrefix="cd-growth-footer" />
            <span>SEO &amp; Conversion</span>
          </div>
          <p className={styles.footerCopy}>
            © {new Date().getFullYear()} — part of{" "}
            <Link href="/" className={styles.footerLink}>
              {site.name}
            </Link>
          </p>
        </Container>
      </footer>
    </main>
  );
}
