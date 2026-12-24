import Link from "next/link";
import { FaArrowRight } from "@/components/ui/Icons";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { BreadcrumbSchema } from "@/components/JsonLd";
import { insightsArticles } from "@/data/insights";
import { pageMetadata } from "@/lib/seo";
import styles from "./insights.module.css";

export const metadata = pageMetadata({
  title: "Guides & Business Insights",
  description:
    "Practical guides on custom Next.js websites, AI OCR automation, technical SEO, and B2B conversion optimization written by CoreDigital engineers.",
  path: "/insights",
  ogTitle: "Guides & Business Insights | CoreDigital",
  ogDescription:
    "Practical technical articles for business owners and operations teams across Southeast Asia.",
});

export default function InsightsPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Guides & Insights", path: "/insights" },
        ]}
      />
      <Navigation />
      <main id="main-content">
        <section className={styles.hero}>
          <Container>
            <Reveal eager>
              <p className="eyebrow eyebrow-dark">Guides &amp; insights</p>
              <h1 className={styles.title}>
                Web &amp; automation strategy you can <em>put to work</em>
              </h1>
              <p className={styles.lead}>
                Practical articles for business owners, operations managers, and marketing teams who want a site that ranks cleanly and internal systems free from manual busywork.
              </p>
            </Reveal>
          </Container>
        </section>

        <section className={styles.gridSection}>
          <Container>
            <div className={styles.grid}>
              {insightsArticles.map((article, i) => (
                <Reveal key={article.slug} delay={i * 0.05} className={styles.cell}>
                  <Link href={`/insights/${article.slug}`} className={styles.card}>
                    <div>
                      <div className={styles.metaRow}>
                        <span className={styles.cat}>{article.category}</span>
                        <span className={styles.readTime}>{article.readTime}</span>
                      </div>
                      <h2 className={styles.cardTitle}>{article.title}</h2>
                      <p className={styles.cardExcerpt}>{article.excerpt}</p>
                    </div>
                    <div className={styles.cardFoot}>
                      <span>Read the guide</span>
                      <FaArrowRight size={14} aria-hidden="true" />
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
