import {
  FaChartBar,
  FaCheck,
  FaCrosshairs,
  FaDatabase,
  FaSearchDollar,
  FaSlidersH,
  FaWhatsapp,
} from "@/components/ui/Icons";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import StoryDivider from "@/components/ui/StoryDivider";
import AuditCTA from "@/components/AuditCTA";
import { getWhatsAppHref } from "@/data/site";
import styles from "./growth.module.css";

const capabilities = [
  "Technical SEO",
  "Next.js funnels",
  "Lead automation",
  "Core Web Vitals audits",
  "CRM & WhatsApp routing",
  "GA4 & GTM tracking",
];

const services = [
  {
    icon: <FaCrosshairs size={18} />,
    title: "Conversion landing pages",
    text: "Fast campaign pages with a clear message hierarchy, built to move visitors straight into WhatsApp or a concise project brief.",
    span: "wide",
  },
  {
    icon: <FaSearchDollar size={18} />,
    title: "Technical SEO & architecture",
    text: "URL structure, metadata, semantic headings, JSON-LD schema, and Core Web Vitals fixes so search engines index your site cleanly.",
    span: "accent",
  },
  {
    icon: <FaSlidersH size={18} />,
    title: "Lead routing automation",
    text: "Every inquiry from a form or landing page is formatted straight into WhatsApp, email, or a CRM webhook with zero manual re-entry.",
    span: "third",
  },
  {
    icon: <FaChartBar size={18} />,
    title: "Clean GA4 & GTM tracking",
    text: "Measure WhatsApp clicks, booked calls, and form submissions so ad spend and organic SEO rest on verifiable data.",
    span: "third",
  },
  {
    icon: <FaDatabase size={18} />,
    title: "CRM & API integration",
    text: "Connect your web funnel cleanly to spreadsheets, HubSpot, internal tools, or your sales pipeline.",
    span: "third",
  },
];

const advantage = [
  "<1.2s LCP target and 95+ Lighthouse engineering standard on Next.js",
  "Clean GA4/GTM event instrumentation on every WhatsApp click and form",
  "Direct integration into your sales workflow with 100% client code ownership",
];

const auditDeliverables = [
  { label: "Core Web Vitals", detail: "LCP, CLS & INP bottlenecks on mobile networks" },
  { label: "Indexation & Schema", detail: "Sitemap, canonicals, headings & JSON-LD gaps" },
  { label: "Conversion Flow", detail: "CTA hierarchy, form friction & WhatsApp routing" },
  { label: "Tracking Hygiene", detail: "GA4, GTM & lead attribution verification" },
];

export default function GrowthHome() {
  const waHref = getWhatsAppHref(
    "Hi CoreDigital, I'd like to discuss a technical SEO audit and conversion optimization for our website."
  );

  return (
    <>
      <Navigation />
      <main id="main-content" className={styles.page}>
        <section className={styles.hero}>
          <Container>
            <div className={styles.heroGrid}>
              <div>
                <p className="eyebrow">SEO &amp; conversion engineering</p>
                <h1 className={styles.heroTitle}>
                  Traffic matters.
                  <br />
                  <em>Qualified pipeline</em> matters more
                </h1>
              </div>
              <div className={styles.heroSide}>
                <p className={styles.heroLead}>
                  We pair Next.js performance engineering, technical SEO, and clean conversion tracking so your website produces measurable B2B inquiries—not just page views.
                </p>
                <div className={styles.heroActions}>
                  <AuditCTA variant="button" />
                  <a href={waHref} target="_blank" rel="noreferrer" className="btn btn-ghost">
                    <FaWhatsapp size={16} aria-hidden="true" />
                    Chat on WhatsApp
                  </a>
                </div>
                <dl className={styles.heroStats}>
                  <div>
                    <dt>LCP target</dt>
                    <dd>&lt;1.2s</dd>
                  </div>
                  <div>
                    <dt>Lighthouse</dt>
                    <dd>95+</dd>
                  </div>
                  <div>
                    <dt>Ownership</dt>
                    <dd>100%</dd>
                  </div>
                </dl>
              </div>
            </div>
          </Container>
        </section>

        <div className={styles.strip}>
          <Container>
            <ul className={styles.capList}>
              {capabilities.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </Container>
        </div>

        <Section id="services" className={styles.section}>
          <SectionHeading
            eyebrow="Capabilities"
            title={
              <>
                Growth you can <em>measure</em>
              </>
            }
            lead="No heavy templates or bloated plugins: fast mobile delivery, clean SEO structure, and conversion flows that make it easy for prospects to reach you."
          />

          <div className={styles.bento}>
            {services.map((s, i) => (
              <Reveal
                key={s.title}
                delay={i * 0.04}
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

        <StoryDivider />
        <section className={styles.advantage}>
          <Container>
            <div className={styles.advantageGrid}>
              <Reveal>
                <p className="eyebrow">Technical advantage</p>
                <h2 className={styles.advTitle}>
                  Not just audit slides.
                  <br />
                  We <em>ship the fixes</em>
                </h2>
                <ul className={styles.advList}>
                  {advantage.map((item, i) => (
                    <li key={item}>
                      <span className={styles.advNum}>{i + 1}</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={0.08}>
                <div className={styles.advPanel}>
                  <div className={styles.advPanelHead}>
                    <span>Manual audit scope</span>
                    <span>4 checkpoints</span>
                  </div>
                  <ul className={styles.deliverableList}>
                    {auditDeliverables.map((d) => (
                      <li key={d.label}>
                        <FaCheck size={14} aria-hidden="true" />
                        <div>
                          <strong>{d.label}</strong>
                          <span>{d.detail}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </Container>
        </section>

        <StoryDivider />
        <section id="audit" className={styles.audit}>
          <Container>
            <Reveal>
              <p className="eyebrow">Manual site audit</p>
              <h2 className={styles.auditTitle}>
                Inspect your website&apos;s <em>performance</em>
              </h2>
              <div className={styles.auditForm}>
                <AuditCTA variant="inline-form" />
              </div>
            </Reveal>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
