import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import {
  FaWhatsapp,
  FaCheckCircle,
  FaTimesCircle,
  FaExclamationTriangle,
  FaArrowRight,
  FaCalendarAlt,
  FaUserTie,
  FaCogs,
  FaBullhorn,
} from "react-icons/fa";
import { servicesData } from "@/data/services";
import { getServiceStory } from "@/data/serviceStories";
import { getWhatsAppHref, site } from "@/data/site";
import { BreadcrumbSchema, JsonLd } from "@/components/JsonLd";
import ServiceHero3DClient from "@/components/three/ServiceHero3DClient";
import ServiceFeatureTour from "@/components/services/ServiceFeatureTour";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import StoryDivider from "@/components/ui/StoryDivider";
import styles from "./service.module.css";

const PERSONA_ICONS = [FaUserTie, FaCogs, FaBullhorn];

const RELATED_COPY: Record<string, { title: string; desc: string }> = {
  "web-platforms": {
    title: "Multi-Market Web Platforms & SEO",
    desc: "High-speed corporate sites with clean SEO architecture, practical CMS workflows, and WhatsApp & GA4 lead tracking.",
  },
  "ai-automation": {
    title: "Internal Automation & AI OCR",
    desc: "Procurement portals, AI OCR invoice extraction, multi-tier approvals, and integrated vendor payouts.",
  },
  "ecommerce-conversion": {
    title: "E-Commerce & Conversion Redesign",
    desc: "Fast SEO-ready catalogs, B2B and reseller portals, and mobile-first checkout built to lift real orders.",
  },
};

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
    alternates: {
      canonical: `${site.url}/services/${service.id}`,
    },
    openGraph: {
      title: `${service.title} — CoreDigital`,
      description: service.desc,
      url: `${site.url}/services/${service.id}`,
      type: "website",
    },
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
              The service page you are looking for isn&apos;t available yet.
              Explore our full list of solutions below.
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

  const story = getServiceStory(service.id);
  const related = servicesData.filter((s) => s.id !== service.id && s.pillar).slice(0, 2);
  const visualKind =
    service.id === "ai-automation" || service.id === "process-automation"
      ? "automation"
      : service.id === "ecommerce-conversion" ||
          service.id === "dashboards-ui" ||
          service.id === "full-stack-apps" ||
          service.id === "backend-apis"
        ? "commerce"
        : "web";

  const waHref = getWhatsAppHref(
    `Hi CoreDigital, I'd like to discuss the ${service.title} solution.`
  );

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.longDesc,
    url: `${site.url}/services/${service.id}`,
    areaServed: ["Indonesia", "Singapore", "Malaysia", "Philippines", "Thailand"],
    provider: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
    },
  };

  const relatedWorkHref =
    visualKind === "automation"
      ? "/works/boxq-procurement"
      : visualKind === "commerce"
        ? "/works/grailify-marketplace"
        : "/works/planify-workspace";
  const relatedWorkLabel =
    visualKind === "automation"
      ? "See BoxQ procurement automation in production →"
      : visualKind === "commerce"
        ? "See Grailify marketplace in production →"
        : "See Planify web workspace in production →";

  return (
    <>
      <JsonLd data={schema} />
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.id}` },
        ]}
      />
      <Navigation />
      <main id="main-content">
        {/* 1. STORY HERO + BESPOKE THREE.JS VISUAL */}
        <section className={styles.hero}>
          <div className={styles.gridBg} aria-hidden="true" />
          <Container>
            <Reveal eager>
              <Link href="/services" className={styles.back}>
                <span aria-hidden="true">←</span> All services
              </Link>
              <div className={styles.heroGrid}>
                <div>
                  <span className="eyebrow">{story.eyebrow}</span>
                  <h1 className={styles.title}>{service.title}</h1>
                  <p className={styles.lead}>{service.longDesc}</p>

                  {service.outcome && (
                    <div className={styles.outcomeBanner}>
                      <strong>Primary business outcome:</strong> {service.outcome}
                    </div>
                  )}

                  <div className={styles.actions}>
                    <Button href="/contact">Book a free consultation →</Button>
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-ghost"
                    >
                      <FaWhatsapp size={16} aria-hidden="true" />
                      Chat on WhatsApp
                    </a>
                  </div>

                  <ul className={styles.trustChecks}>
                    <li>
                      <FaCheckCircle size={12} aria-hidden="true" />
                      100% code ownership
                    </li>
                    <li>
                      <FaCheckCircle size={12} aria-hidden="true" />
                      SEO &amp; mobile-first
                    </li>
                    <li>
                      <FaCheckCircle size={12} aria-hidden="true" />
                      Private quote
                    </li>
                  </ul>
                </div>

                <ServiceHero3DClient kind={visualKind} />
              </div>
            </Reveal>
          </Container>
        </section>

        {/* 2. CHAPTER 1: THE PROBLEM */}
        <StoryDivider variant="wave-tilt" from="#f5f7ff" to="#ffffff" glow="cyan" />
        <section className={styles.painSection}>
          <Container>
            <div className={styles.centerHead}>
              <span className="eyebrow">01 · The Business Challenge</span>
              <h2 className={styles.sectionTitle}>{story.painTitle}</h2>
              <p className={styles.sectionSub}>{story.painSubtitle}</p>
            </div>

            <div className={styles.painGrid}>
              {story.pains.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.06} className={styles.painCard}>
                  <div className={styles.painTop}>
                    <span className={styles.painIcon}>
                      <FaExclamationTriangle size={16} aria-hidden="true" />
                    </span>
                    <span className={styles.painIdx}>0{i + 1}</span>
                  </div>
                  <h3 className={styles.painTitle}>{p.title}</h3>
                  <p className={styles.painDesc}>{p.desc}</p>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        {/* 3. CHAPTER 2: DRAMATIC SIDE-BY-SIDE TRANSFORMATION STAGE */}
        <StoryDivider variant="horizon-dark" from="#ffffff" to="#09112e" glow="violet" />
        <section className={styles.compareSection}>
          <Container>
            <div className={styles.centerHead}>
              <span className="eyebrow eyebrow-dark">02 · Transformation</span>
              <h2 className={styles.sectionTitleLight}>{story.compareTitle}</h2>
            </div>

            <div className={styles.transformStage}>
              {/* Left Card: Cara Lama */}
              <Reveal className={styles.beforeCard}>
                <div className={styles.stageCardHead}>
                  <span className={styles.beforePill}>The old way · Manual</span>
                  <span className={styles.stageSub}>Error-prone by design</span>
                </div>
                <div className={styles.flowStripBad} aria-hidden="true">
                  <span>PDF / Chat</span>
                  <i>→</i>
                  <span>Type into Excel</span>
                  <i>→</i>
                  <span>Chase sign-offs</span>
                  <i>→</i>
                  <span>Delayed</span>
                </div>
                <ul className={styles.stageList}>
                  {story.compareRows.map((row) => (
                    <li key={row.aspect}>
                      <FaTimesCircle size={16} aria-hidden="true" />
                      <div>
                        <strong>{row.aspect}</strong>
                        <p>{row.before}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Reveal>

              {/* Center Arrow Divider */}
              <div className={styles.arrowBridge} aria-hidden="true">
                <FaArrowRight size={18} />
              </div>

              {/* Right Card: Solusi CoreDigital */}
              <Reveal delay={0.1} className={styles.afterCard}>
                <div className={styles.stageCardHead}>
                  <span className={styles.afterPill}>With CoreDigital</span>
                  <span className={styles.stageSubLight}>Automated &amp; auditable</span>
                </div>
                <div className={styles.flowStripGood} aria-hidden="true">
                  <span>Input / Scan</span>
                  <i>→</i>
                  <span>Automated</span>
                  <i>→</i>
                  <span>Verified</span>
                  <i>→</i>
                  <span>Live ✓</span>
                </div>
                <ul className={styles.stageList}>
                  {story.compareRows.map((row) => (
                    <li key={row.aspect}>
                      <FaCheckCircle size={16} aria-hidden="true" />
                      <div>
                        <strong>{row.aspect}</strong>
                        <p>{row.after}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </Container>
        </section>

        {/* 4. CHAPTER 3: INTERACTIVE PRODUCT FEATURE TOUR */}
        <StoryDivider variant="horizon-light" from="#09112e" to="#f8faff" glow="cyan" flip />
        <section className={styles.featuresSection}>
          <Container>
            <div className={styles.centerHead}>
              <span className="eyebrow">03 · Features &amp; Benefits</span>
              <h2 className={styles.sectionTitle}>{story.featuresTitle}</h2>
              <p className={styles.sectionSub}>
                Click any module below to preview how it works inside your
                day-to-day operational flow.
              </p>
            </div>

            <ServiceFeatureTour
              kind={visualKind}
              features={story.featureStories}
              deliverables={service.features}
              waHref={waHref}
            />
          </Container>
        </section>

        {/* 5. CHAPTER 4: BUYER PERSONAS */}
        <section className={styles.personaSection}>
          <Container>
            <div className={styles.centerHead}>
              <span className="eyebrow">04 · Use Cases</span>
              <h2 className={styles.sectionTitle}>{story.personasTitle}</h2>
            </div>

            <div className={styles.personaGrid}>
              {story.personas.map((p, i) => {
                const Icon = PERSONA_ICONS[i % PERSONA_ICONS.length];
                return (
                  <Reveal key={p.role} delay={i * 0.06} className={styles.personaCard}>
                    <span className={styles.personaIcon}>
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <h3 className={styles.personaRole}>{p.role}</h3>
                    <p className={styles.personaText}>{p.scenario}</p>
                  </Reveal>
                );
              })}
            </div>
          </Container>
        </section>

        {/* 6. RELATED SOLUTIONS (Balanced 2-Column Grid) */}
        {related.length > 0 && (
          <section className={styles.relatedSection}>
            <Container>
              <div className={styles.centerHead}>
                <span className="eyebrow">Related solutions</span>
                <h2 className={styles.sectionTitle}>Complete your digital stack</h2>
              </div>
              <div className={styles.relatedGrid}>
                {related.map((r, i) => {
                  const loc = RELATED_COPY[r.id];
                  return (
                    <Reveal key={r.id} delay={i * 0.06}>
                      <Link href={`/services/${r.id}`} className={styles.relatedCard}>
                        <span className={styles.relatedIcon}>{r.icon}</span>
                        <div>
                          <h3 className={styles.relatedName}>{loc?.title ?? r.title}</h3>
                          <p className={styles.relatedDesc}>{loc?.desc ?? r.desc}</p>
                        </div>
                        <span className={styles.relatedArrow}>
                          Explore solution <FaArrowRight size={11} aria-hidden="true" />
                        </span>
                      </Link>
                    </Reveal>
                  );
                })}
              </div>
              <div style={{ textAlign: "center", marginTop: "2rem" }}>
                <Link href={relatedWorkHref} className="btn-link">
                  {relatedWorkLabel}
                </Link>
              </div>
            </Container>
          </section>
        )}

        {/* 7. EXECUTIVE CTA BANNER */}
        <StoryDivider variant="horizon-dark" from="#ffffff" to="#070e26" glow="indigo" />
        <section className={styles.cta}>
          <Container>
            <Reveal className={styles.ctaInner}>
              <div className={styles.ctaCopy}>
                <span className="eyebrow eyebrow-dark">
                  Accepting Q1 2027 projects · Private quote
                </span>
                <h2 className={styles.ctaTitle}>{story.ctaHeadline}</h2>
                <p className={styles.ctaSub}>{story.ctaSub}</p>
              </div>
              <div className={styles.ctaBtns}>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-inverted"
                >
                  <FaWhatsapp size={17} aria-hidden="true" />
                  Chat on WhatsApp
                </a>
                <a
                  href={site.bookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-dark-ghost"
                >
                  <FaCalendarAlt size={14} aria-hidden="true" />
                  15-min call
                </a>
              </div>
            </Reveal>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
