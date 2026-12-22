import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import StoryDivider from "@/components/ui/StoryDivider";
import { BreadcrumbSchema } from "@/components/JsonLd";
import { comparisonsData } from "@/data/comparisons";
import { industriesData } from "@/data/industries";
import { site } from "@/data/site";
import styles from "@/components/seo/HubPage.module.css";

export const metadata = {
  title: "Resources Hub — Guides, Glossary & Comparisons",
  description:
    "Explore CoreDigital's technical guides, glossary, architecture comparisons, industry workflows, and interactive project brief builder.",
  alternates: { canonical: `${site.url}/resources` },
};

export default function ResourcesPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Resources Hub", path: "/resources" },
        ]}
      />
      <Navigation />
      <main id="main-content">
        <section className={styles.hero}>
          <Container>
            <Reveal eager>
              <span className="eyebrow eyebrow-dark">Resources Hub</span>
              <h1 className={styles.title}>
                Guides, comparisons &amp; <em>practical references.</em>
              </h1>
              <p className={styles.lead}>
                Everything you need to evaluate custom engineering, technical SEO, AI OCR workflows, and governance before starting a project.
              </p>
            </Reveal>
          </Container>
        </section>

        <StoryDivider variant="horizon-light" from="#070e26" to="#f8faff" glow="cyan" flip />
        <section className={styles.softSection}>
          <Container>
            <div className={styles.grid3}>
              <Link href="/insights" className={styles.card}>
                <span className={styles.idx}>Articles</span>
                <h3>Guides &amp; Insights</h3>
                <p>Deep dives on Next.js vs templates, AI OCR automation, and Core Web Vitals.</p>
                <span className={styles.cardLink}>Read guides →</span>
              </Link>
              <Link href="/glossary" className={styles.card}>
                <span className={styles.idx}>Reference</span>
                <h3>Technical Glossary</h3>
                <p>Plain-English explanations for LCP, RBAC, AI OCR, JSON-LD, and headless CMS.</p>
                <span className={styles.cardLink}>Browse glossary →</span>
              </Link>
              <Link href="/pricing#scope-builder" className={styles.card}>
                <span className={styles.idx}>Interactive Tool</span>
                <h3>3-Step Brief Builder</h3>
                <p>Select your solution type and target modules to generate a scoped project brief.</p>
                <span className={styles.cardLink}>Open brief builder →</span>
              </Link>
              <Link href="/growth" className={styles.card}>
                <span className={styles.idx}>Diagnostic</span>
                <h3>SEO &amp; Speed Audit</h3>
                <p>Request a manual review of Core Web Vitals, technical SEO, and lead conversion.</p>
                <span className={styles.cardLink}>Request audit →</span>
              </Link>
              <Link href="/security" className={styles.card}>
                <span className={styles.idx}>Governance</span>
                <h3>Security &amp; Ownership</h3>
                <p>Review our real engineering practices on NDAs, RBAC, headers, and code ownership.</p>
                <span className={styles.cardLink}>Read security page →</span>
              </Link>
              <Link href="/rss.xml" className={styles.card}>
                <span className={styles.idx}>Feed</span>
                <h3>RSS Feed</h3>
                <p>Subscribe to new technical guides and architecture notes via XML RSS 2.0.</p>
                <span className={styles.cardLink}>Open RSS feed →</span>
              </Link>
            </div>
          </Container>
        </section>

        <StoryDivider variant="beam-fade" from="#f5f7ff" to="#ffffff" glow="indigo" />
        <section className={styles.lightSection}>
          <Container>
            <div className={styles.head}>
              <span className="eyebrow">Architecture comparisons</span>
              <h2 className={styles.h2}>Evaluate your options honestly.</h2>
            </div>
            <div className={styles.grid3}>
              {comparisonsData.map((c) => (
                <Link key={c.slug} href={`/vs/${c.slug}`} className={styles.card}>
                  <span className={styles.idx}>Comparison</span>
                  <h3>{c.name}</h3>
                  <p>{c.lead}</p>
                  <span className={styles.cardLink}>Compare →</span>
                </Link>
              ))}
            </div>
          </Container>
        </section>

        <StoryDivider variant="beam-fade" from="#ffffff" to="#f8faff" glow="cyan" />
        <section className={styles.softSection}>
          <Container>
            <div className={styles.head}>
              <span className="eyebrow">By industry</span>
              <h2 className={styles.h2}>Workflows tailored to your sector.</h2>
            </div>
            <div className={styles.grid3}>
              {industriesData.map((ind) => (
                <Link key={ind.slug} href={`/industries/${ind.slug}`} className={styles.card}>
                  <span className={styles.idx}>Industry</span>
                  <h3>{ind.name}</h3>
                  <p>{ind.shortDesc}</p>
                  <span className={styles.cardLink}>Explore →</span>
                </Link>
              ))}
            </div>
          </Container>
        </section>

        <StoryDivider variant="horizon-dark" from="#f5f7ff" to="#070e26" glow="cyan" />
      </main>
      <Footer />
    </>
  );
}
