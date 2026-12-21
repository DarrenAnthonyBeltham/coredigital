import Link from "next/link";
import {
  FaBolt,
  FaSearchDollar,
  FaCrosshairs,
  FaCogs,
  FaChartBar,
  FaDatabase,
} from "react-icons/fa";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Marquee from "@/components/ui/Marquee";
import AuditCTA from "@/components/AuditCTA";
import { site } from "@/data/site";
import styles from "./growth.module.css";

export const metadata = {
  title: "Digital Engine",
  description:
    "Turn traffic into revenue. High-conversion landing pages, technical SEO, and automated lead generation engineered by CoreDigital.",
};

const capabilities = [
  "Technical SEO",
  "Next.js funnels",
  "Lead automation",
  "A/B testing",
  "CRM integration",
  "Core Web Vitals",
];

const services = [
  {
    icon: <FaCrosshairs />,
    title: "High-conversion funnels",
    text: "Lightning-fast, psychologically designed landing pages, heavily A/B tested to turn visitors into qualified leads.",
    span: "wide",
  },
  {
    icon: <FaSearchDollar />,
    title: "Technical SEO",
    text: "We engineer architecture, audit Core Web Vitals, and build programmatic structures that hold their rankings.",
    span: "accent",
  },
  {
    icon: <FaCogs />,
    title: "Lead automation",
    text: "Python and n8n workflows that route leads, trigger sequences, and notify sales in real time.",
    span: "third",
  },
  {
    icon: <FaChartBar />,
    title: "Data & tracking",
    text: "Server-side tracking and Meta API integrations that give you an honest read on ROI.",
    span: "third",
  },
  {
    icon: <FaDatabase />,
    title: "CRM integration",
    text: "Clean connections between your funnels and Salesforce, HubSpot, or a custom backend.",
    span: "third",
  },
];

const advantage = [
  "Sub-second load speeds on Next.js",
  "Custom data pipelines and server-side tracking",
  "Direct CRM and API integrations",
];

export default function GrowthHome() {
  return (
    <main className={styles.page}>
      <header className={styles.nav}>
        <Container className={styles.navInner}>
          <Link href="/growth" className={styles.brand}>
            <FaBolt className={styles.brandIcon} />
            <span>Digital Engine</span>
          </Link>
          <Link href="/" className={styles.byline}>
            By CoreDigital <span aria-hidden="true">↗</span>
          </Link>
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
              <p className="eyebrow">Data-driven growth</p>
              <h1 className={styles.heroTitle}>
                Traffic is good.
                <br />
                <em>Revenue</em> is better.
              </h1>
            </div>
            <div className={styles.heroSide}>
              <p className={styles.heroLead}>
                We combine elite software engineering with technical SEO and
                lead automation to build digital engines that scale on their
                own.
              </p>
              <AuditCTA variant="button" />
              <dl className={styles.heroStats}>
                <div>
                  <dt>Avg. lift</dt>
                  <dd>+38%</dd>
                </div>
                <div>
                  <dt>Load time</dt>
                  <dd>&lt;1s</dd>
                </div>
                <div>
                  <dt>Tracked</dt>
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
              Engineered <em>dominance.</em>
            </>
          }
          lead="The architecture of growth. No bloated templates — just speed, precise tracking, and conversion design that respects the visitor."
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
              <span className="eyebrow">The unfair advantage</span>
              <h2 className={styles.advTitle}>
                Marketers guess.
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
                  Built on
                  <br />
                  CoreDigital
                </span>
                <span className={styles.advPanelFoot}>
                  Scalability × Performance
                </span>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section id="audit" className={styles.audit}>
        <Container>
          <Reveal>
            <span className="eyebrow">Get audited</span>
            <h2 className={styles.auditTitle}>
              Dominate your <em>market.</em>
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
            <FaBolt className={styles.brandIcon} />
            <span>Digital Engine</span>
          </div>
          <p className={styles.footerCopy}>
            © {new Date().getFullYear()} — powered by{" "}
            <Link href="/" className={styles.footerLink}>
              {site.name}
            </Link>
          </p>
        </Container>
      </footer>
    </main>
  );
}
