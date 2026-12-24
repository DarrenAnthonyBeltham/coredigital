import Link from "next/link";
import { FaArrowRight } from "@/components/ui/Icons";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import StoryDivider from "@/components/ui/StoryDivider";
import { BreadcrumbSchema } from "@/components/JsonLd";
import { comparisonsData } from "@/data/comparisons";
import { industriesData } from "@/data/industries";
import { pageMetadata } from "@/lib/seo";
import styles from "@/components/seo/HubPage.module.css";

export const metadata = pageMetadata({
  title: "Resources, Guides & Glossary",
  description:
    "Explore CoreDigital's technical guides, glossary, architecture comparisons, industry workflows, and interactive project brief builder.",
  path: "/resources",
});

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
              <p className="eyebrow eyebrow-dark">Resources hub</p>
              <h1 className={styles.title}>
                Guides, comparisons &amp; <em>practical references</em>
              </h1>
              <p className={styles.lead}>
                Everything you need to evaluate custom engineering, technical SEO, AI OCR workflows, and governance before starting a project.
              </p>
            </Reveal>
          </Container>
        </section>

        <section className={styles.softSection}>
          <Container>
            <div className={styles.grid3}>
              <Link href="/insights" className={styles.card}>
                <span className={styles.idx}>Articles</span>
                <h3>Guides &amp; Insights</h3>
                <p>Deep dives on Next.js vs templates, AI OCR automation, and Core Web Vitals.</p>
                <span className={styles.cardLink}>
                  <span>Read guides</span>
                  <FaArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
              <Link href="/glossary" className={styles.card}>
                <span className={styles.idx}>Reference</span>
                <h3>Technical Glossary</h3>
                <p>Plain-English explanations for LCP, RBAC, AI OCR, JSON-LD, and headless CMS.</p>
                <span className={styles.cardLink}>
                  <span>Browse glossary</span>
                  <FaArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
              <Link href="/pricing#scope-builder" className={styles.card}>
                <span className={styles.idx}>Scoping</span>
                <h3>Guided Brief Builder</h3>
                <p>Select your solution type and target modules to generate a scoped project brief.</p>
                <span className={styles.cardLink}>
                  <span>Open brief builder</span>
                  <FaArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
              <Link href="/growth" className={styles.card}>
                <span className={styles.idx}>Diagnostic</span>
                <h3>SEO &amp; Speed Audit</h3>
                <p>Request a manual review of Core Web Vitals, technical SEO, and lead conversion.</p>
                <span className={styles.cardLink}>
                  <span>Request audit</span>
                  <FaArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
              <Link href="/security" className={styles.card}>
                <span className={styles.idx}>Governance</span>
                <h3>Security &amp; Ownership</h3>
                <p>Review our real engineering practices on NDAs, RBAC, headers, and code ownership.</p>
                <span className={styles.cardLink}>
                  <span>Read security page</span>
                  <FaArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
              <Link href="/rss.xml" className={styles.card}>
                <span className={styles.idx}>Feed</span>
                <h3>RSS Feed</h3>
                <p>Subscribe to new technical guides and architecture notes via XML RSS 2.0.</p>
                <span className={styles.cardLink}>
                  <span>Open RSS feed</span>
                  <FaArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
            </div>
          </Container>
        </section>

        <StoryDivider />
        <section className={styles.lightSection}>
          <Container>
            <div className={styles.head}>
              <p className="eyebrow">Architecture comparisons</p>
              <h2 className={styles.h2}>Evaluate your options honestly</h2>
            </div>
            <div className={styles.directoryList}>
              {comparisonsData.map((c) => (
                <Link key={c.slug} href={`/vs/${c.slug}`} className={styles.directoryRow}>
                  <div>
                    <h3>{c.name}</h3>
                    <p>{c.lead}</p>
                  </div>
                  <span className={styles.cardLink}>
                    <span>Compare</span>
                    <FaArrowRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </Container>
        </section>

        <StoryDivider />
        <section className={styles.softSection}>
          <Container>
            <div className={styles.head}>
              <p className="eyebrow">By industry</p>
              <h2 className={styles.h2}>Workflows tailored to your sector</h2>
            </div>
            <div className={styles.grid2}>
              {industriesData.map((ind) => (
                <Link key={ind.slug} href={`/industries/${ind.slug}`} className={styles.card}>
                  <span className={styles.idx}>Industry</span>
                  <h3>{ind.name}</h3>
                  <p>{ind.shortDesc}</p>
                  <span className={styles.cardLink}>
                    <span>Explore sector</span>
                    <FaArrowRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
