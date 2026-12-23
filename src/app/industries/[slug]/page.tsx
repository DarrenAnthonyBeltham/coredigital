import Link from "next/link";
import { notFound } from "next/navigation";
import { FaArrowLeft, FaWhatsapp, FaCalendarAlt } from "react-icons/fa";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import StoryDivider from "@/components/ui/StoryDivider";
import { BreadcrumbSchema, JsonLd } from "@/components/JsonLd";
import { industriesData } from "@/data/industries";
import { getWhatsAppHref, site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import styles from "@/components/seo/HubPage.module.css";

export function generateStaticParams() {
  return industriesData.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = industriesData.find((i) => i.slug === slug);
  if (!item) return { title: "Industry Not Found" };
  return pageMetadata({
    title: `${item.name} Software & Web Solutions`,
    description: item.lead,
    path: `/industries/${item.slug}`,
  });
}

export default async function IndustryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = industriesData.find((i) => i.slug === slug);
  if (!item) notFound();

  const waHref = getWhatsAppHref(`Hi CoreDigital, I'd like to discuss web or automation solutions for ${item.name}.`);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${item.name} Web Platforms & Automation`,
    description: item.lead,
    url: `${site.url}/industries/${item.slug}`,
    provider: { "@type": "Organization", name: site.name, url: site.url },
    areaServed: ["ID", "SG", "MY", "PH", "TH"],
  };

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: item.name, path: `/industries/${item.slug}` },
        ]}
      />
      <JsonLd data={serviceSchema} />
      <Navigation />
      <main id="main-content">
        <section className={styles.hero}>
          <Container>
            <Reveal eager>
              <Link href="/resources" className={styles.backLink}>
                <FaArrowLeft size={10} aria-hidden="true" /> Resources
              </Link>
              <span className="eyebrow eyebrow-dark">{item.eyebrow}</span>
              <h1 className={styles.title}>{item.headline}</h1>
              <p className={styles.lead}>{item.lead}</p>
              <div className={styles.actions}>
                <a href={waHref} target="_blank" rel="noreferrer" className="btn btn-inverted">
                  <FaWhatsapp size={17} aria-hidden="true" />
                  Chat on WhatsApp
                </a>
                <Link href={`/services/${item.relatedServiceSlug}`} className="btn btn-dark-ghost">
                  Explore {item.relatedServiceLabel} →
                </Link>
              </div>
            </Reveal>
          </Container>
        </section>

        <StoryDivider variant="horizon-light" from="#070e26" to="#f8faff" glow="cyan" flip />
        <section className={styles.softSection}>
          <Container>
            <div className={styles.head}>
              <span className="eyebrow">Operational friction</span>
              <h2 className={styles.h2}>Common bottlenecks in {item.name}.</h2>
            </div>
            <div className={styles.grid3}>
              {item.challenges.map((c, idx) => (
                <div key={c.title} className={styles.card}>
                  <span className={styles.idx}>0{idx + 1}</span>
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        <StoryDivider variant="beam-fade" from="#f5f7ff" to="#ffffff" glow="indigo" />
        <section className={styles.lightSection}>
          <Container>
            <div className={styles.head}>
              <span className="eyebrow">What we build</span>
              <h2 className={styles.h2}>Solutions tailored to your workflow.</h2>
            </div>
            <div className={styles.grid3}>
              {item.solutions.map((s, idx) => (
                <div key={s.title} className={styles.card}>
                  <span className={styles.idx}>Solution 0{idx + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              ))}
            </div>
            {item.relatedWorkSlug && (
              <div style={{ marginTop: "2rem" }}>
                <Link href={`/works/${item.relatedWorkSlug}`} className="btn-link">
                  See related case study: {item.relatedWorkLabel} →
                </Link>
              </div>
            )}
          </Container>
        </section>

        <StoryDivider variant="horizon-dark" from="#ffffff" to="#070e26" glow="cyan" />
        <section className={styles.ctaBand}>
          <Container>
            <div className={styles.ctaInner}>
              <div>
                <span className="eyebrow eyebrow-dark">Accepting Q1 2027 projects · Private quote</span>
                <h2>Discuss your {item.name.toLowerCase()} workflow with a senior engineer.</h2>
              </div>
              <div className={styles.ctaBtns}>
                <a href={waHref} target="_blank" rel="noreferrer" className="btn btn-inverted">
                  <FaWhatsapp size={17} aria-hidden="true" />
                  Chat on WhatsApp
                </a>
                <a href={site.bookingUrl} target="_blank" rel="noreferrer" className="btn btn-dark-ghost">
                  <FaCalendarAlt size={14} aria-hidden="true" />
                  15-min call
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
