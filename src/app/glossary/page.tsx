import Link from "next/link";
import { FaArrowRight } from "@/components/ui/Icons";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { BreadcrumbSchema, JsonLd } from "@/components/JsonLd";
import { glossaryTerms } from "@/data/glossary";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import styles from "@/components/seo/HubPage.module.css";

export const metadata = pageMetadata({
  title: "Web, SEO & AI Automation Glossary",
  description:
    "Clear, plain-English definitions for Core Web Vitals, LCP, Technical SEO, AI OCR, RBAC, Headless CMS, and modern web engineering terms.",
  path: "/glossary",
});

export default function GlossaryPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    name: "CoreDigital Web, SEO & Automation Glossary",
    url: `${site.url}/glossary`,
    hasDefinedTerm: glossaryTerms.map((t) => ({
      "@type": "DefinedTerm",
      name: t.term,
      description: t.definition,
      url: `${site.url}/glossary#${t.slug}`,
    })),
  };

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Glossary", path: "/glossary" },
        ]}
      />
      <JsonLd data={schema} />
      <Navigation />
      <main id="main-content">
        <section className={styles.hero}>
          <Container>
            <Reveal eager>
              <p className="eyebrow eyebrow-dark">Technical glossary</p>
              <h1 className={styles.title}>
                Plain-English terms for <em>web &amp; automation</em>
              </h1>
              <p className={styles.lead}>
                No jargon walls. Quick reference definitions for decision-makers evaluating web platforms, SEO performance, and AI workflows.
              </p>
            </Reveal>
          </Container>
        </section>

        <section className={styles.softSection}>
          <Container>
            <div className={styles.grid2}>
              {glossaryTerms.map((item) => (
                <article key={item.slug} id={item.slug} className={styles.card}>
                  <span className={styles.idx}>{item.category}</span>
                  <h3>{item.term}</h3>
                  <p className={styles.leadStrong}>{item.short}</p>
                  <p>{item.definition}</p>
                  <Link href={item.relatedHref} className={styles.cardLink}>
                    <span>{item.relatedLabel}</span>
                    <FaArrowRight size={14} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
