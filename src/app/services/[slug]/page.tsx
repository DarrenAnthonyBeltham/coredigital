import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import {
  FaArrowLeft,
  FaArrowRight,
  FaCalendarAlt,
  FaCheck,
  FaChartLine,
  FaExclamationTriangle,
  FaSlidersH,
  FaTimes,
  FaUserTie,
  FaWhatsapp,
} from "@/components/ui/Icons";
import { servicesData } from "@/data/services";
import { getServiceStory } from "@/data/serviceStories";
import { getWhatsAppHref, site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { BreadcrumbSchema, JsonLd } from "@/components/JsonLd";
import ServiceHero3D from "@/components/three/ServiceHero3D";
import ServiceFeatureTour from "@/components/services/ServiceFeatureTour";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import StoryDivider from "@/components/ui/StoryDivider";
import styles from "./service.module.css";

const PERSONA_ICONS = [FaUserTie, FaSlidersH, FaChartLine];

const RELATED_COPY: Record<string, { title: string; desc: string }> = {
  "web-platforms": {
    title: "Next.js Web Platforms & SEO",
    desc: "Fast corporate sites with clean SEO architecture, practical CMS workflows, and WhatsApp & GA4 lead tracking.",
  },
  "ai-automation": {
    title: "Internal Tools & AI Automation",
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

  return pageMetadata({
    title: service.title,
    description: service.desc,
    path: `/services/${service.id}`,
    ogTitle: `${service.title} | CoreDigital`,
  });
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
        <main id="main-content" className={styles.notFound}>
          <Container>
            <p className="eyebrow">Error 404</p>
            <h1 className={styles.title}>Service not found</h1>
            <p className={styles.lead}>
              The service page you are looking for is not available. Explore our full list of engineering scopes below.
            </p>
            <div className={styles.actions}>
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
      ? "See BoxQ procurement automation case study"
      : visualKind === "commerce"
        ? "See Grailify marketplace case study"
        : "See Planify web workspace case study";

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
        {/* 1. Service Specification Hero */}
        <section className={styles.hero}>
          <Container>
            <Reveal eager>
              <Link href="/services" className={styles.back}>
                <FaArrowLeft size={14} aria-hidden="true" />
                <span>All services</span>
              </Link>
              <div className={styles.heroGrid}>
                <div>
                  <p className="eyebrow">{story.eyebrow}</p>
                  <h1 className={styles.title}>{service.title}</h1>
                  <p className={styles.lead}>{service.longDesc}</p>

                  {service.outcome && (
                    <div className={styles.outcomeBanner}>
                      <strong>Primary outcome:</strong> {service.outcome}
                    </div>
                  )}

                  <div className={styles.actions}>
                    <Button href="/contact">
                      <span>Book a discovery call</span>
                      <FaArrowRight size={14} aria-hidden="true" />
                    </Button>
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
                      <FaCheck size={14} aria-hidden="true" />
                      <span>100% code ownership</span>
                    </li>
                    <li>
                      <FaCheck size={14} aria-hidden="true" />
                      <span>SEO &amp; mobile-first</span>
                    </li>
                    <li>
                      <FaCheck size={14} aria-hidden="true" />
                      <span>Private quote</span>
                    </li>
                  </ul>
                </div>

                <ServiceHero3D kind={visualKind} />
              </div>
            </Reveal>
          </Container>
        </section>

        {/* 2. Chapter 1: Problem */}
        <StoryDivider />
        <section className={styles.painSection}>
          <Container>
            <div className={styles.sectionHead}>
              <p className="eyebrow">1 / Operational bottleneck</p>
              <h2 className={styles.sectionTitle}>{story.painTitle}</h2>
              <p className={styles.sectionSub}>{story.painSubtitle}</p>
            </div>

            <div className={styles.painGrid}>
              {story.pains.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.05} className={styles.painCard}>
                  <div className={styles.painTop}>
                    <span className={styles.painIcon}>
                      <FaExclamationTriangle size={16} aria-hidden="true" />
                    </span>
                    <span className={styles.painIdx}>{i + 1}</span>
                  </div>
                  <h3 className={styles.painTitle}>{p.title}</h3>
                  <p className={styles.painDesc}>{p.desc}</p>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        {/* 3. Chapter 2: Side-by-Side Comparison */}
        <section className={styles.compareSection}>
          <Container>
            <div className={styles.sectionHead}>
              <p className="eyebrow eyebrow-dark">2 / Before &amp; after</p>
              <h2 className={styles.sectionTitleLight}>{story.compareTitle}</h2>
            </div>

            <div className={styles.transformStage}>
              <Reveal className={styles.beforeCard}>
                <div className={styles.stageCardHead}>
                  <span className={styles.beforeTag}>Legacy workflow</span>
                  <span className={styles.stageSub}>Manual &amp; fragmented</span>
                </div>
                <div className={styles.flowStripBad} aria-hidden="true">
                  {story.beforeFlow.map((step, i) => (
                    <span key={step} className={styles.flowItem}>
                      <span>{step}</span>
                      {i < story.beforeFlow.length - 1 && (
                        <FaArrowRight size={12} className={styles.flowSep} />
                      )}
                    </span>
                  ))}
                </div>
                <ul className={styles.stageList}>
                  {story.compareRows.map((row) => (
                    <li key={row.aspect}>
                      <FaTimes size={14} aria-hidden="true" />
                      <div>
                        <strong>{row.aspect}</strong>
                        <p>{row.before}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={0.08} className={styles.afterCard}>
                <div className={styles.stageCardHead}>
                  <span className={styles.afterTag}>With CoreDigital</span>
                  <span className={styles.stageSubLight}>Structured &amp; auditable</span>
                </div>
                <div className={styles.flowStripGood} aria-hidden="true">
                  {story.afterFlow.map((step, i) => (
                    <span key={step} className={styles.flowItem}>
                      <span>{step}</span>
                      {i < story.afterFlow.length - 1 && (
                        <FaArrowRight size={12} className={styles.flowSep} />
                      )}
                    </span>
                  ))}
                </div>
                <ul className={styles.stageList}>
                  {story.compareRows.map((row) => (
                    <li key={row.aspect}>
                      <FaCheck size={14} aria-hidden="true" />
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

        {/* 4. Chapter 3: Interactive Feature Tour */}
        <section className={styles.featuresSection}>
          <Container>
            <div className={styles.sectionHead}>
              <p className="eyebrow">3 / Modules &amp; deliverables</p>
              <h2 className={styles.sectionTitle}>{story.featuresTitle}</h2>
              <p className={styles.sectionSub}>
                Select any module below to inspect how it fits into your day-to-day operational workflow.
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

        {/* 5. Chapter 4: Buyer Personas */}
        <StoryDivider />
        <section className={styles.personaSection}>
          <Container>
            <div className={styles.sectionHead}>
              <p className="eyebrow">4 / Who this fits</p>
              <h2 className={styles.sectionTitle}>{story.personasTitle}</h2>
            </div>

            <div className={styles.personaMatrix}>
              {story.personas.map((p, i) => {
                const Icon = PERSONA_ICONS[i % PERSONA_ICONS.length];
                return (
                  <Reveal
                    key={p.role}
                    delay={i * 0.05}
                    className={`${styles.personaRow} ${i === 0 ? styles.personaRowLead : ""}`.trim()}
                  >
                    <div className={styles.personaLeadCol}>
                      <span className={styles.personaNum}>0{i + 1}</span>
                      <span className={styles.personaIcon}>
                        <Icon size={16} aria-hidden="true" />
                      </span>
                      <h3 className={styles.personaRole}>{p.role}</h3>
                    </div>
                    <p className={styles.personaText}>{p.scenario}</p>
                    <span className={styles.personaFitTag}>
                      <FaCheck size={12} aria-hidden="true" />
                      <span>{i === 0 ? "Primary fit" : i === 1 ? "High leverage" : "Scale ready"}</span>
                    </span>
                  </Reveal>
                );
              })}
            </div>
          </Container>
        </section>

        {/* 6. Related Solutions */}
        {related.length > 0 && (
          <>
            <StoryDivider />
            <section className={styles.relatedSection}>
              <Container>
                <div className={styles.sectionHead}>
                  <p className="eyebrow">Related scopes</p>
                  <h2 className={styles.sectionTitle}>Adjacent engineering pillars</h2>
                </div>
                <div className={styles.relatedGrid}>
                  {related.map((r, i) => {
                    const loc = RELATED_COPY[r.id];
                    const isDark = i === 0;
                    return (
                      <Reveal key={r.id} delay={i * 0.05}>
                        <Link
                          href={`/services/${r.id}`}
                          className={`${styles.relatedCard} ${isDark ? styles.relatedCardDark : ""}`.trim()}
                        >
                          <div className={styles.relatedTop}>
                            <span className={styles.relatedIdx}>0{i + 1} / Pillar</span>
                            <span className={styles.relatedIcon}>{r.icon}</span>
                          </div>
                          <div>
                            <h3 className={styles.relatedName}>{loc?.title ?? r.title}</h3>
                            <p className={styles.relatedDesc}>{loc?.desc ?? r.desc}</p>
                          </div>
                          <div className={styles.relatedChips}>
                            {r.features.slice(0, 3).map((feat) => (
                              <span key={feat}>{feat}</span>
                            ))}
                          </div>
                          <span className={styles.relatedArrow}>
                            <span>Explore solution</span>
                            <FaArrowRight size={14} aria-hidden="true" />
                          </span>
                        </Link>
                      </Reveal>
                    );
                  })}
                </div>
                <div className={styles.relatedWorkWrap}>
                  <Link href={relatedWorkHref} className="btn-link">
                    <span>{relatedWorkLabel}</span>
                    <FaArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </Container>
            </section>
          </>
        )}

        {/* 7. Bottom CTA */}
        <section className={styles.cta}>
          <Container>
            <Reveal className={styles.ctaInner}>
              <div className={styles.ctaCopy}>
                <p className="eyebrow eyebrow-dark">Accepting Q1 2027 projects · Private quote</p>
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
            </Reveal>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
