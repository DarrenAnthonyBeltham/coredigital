import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import StoryDivider from "@/components/ui/StoryDivider";
import { BreadcrumbSchema } from "@/components/JsonLd";
import { insightsArticles } from "@/data/insights";
import { site } from "@/data/site";
import styles from "./insights.module.css";

export const metadata = {
  title: "Guides & Business Insights",
  description:
    "Practical guides on custom Next.js websites, AI OCR automation, technical SEO, and B2B conversion optimization — written by CoreDigital engineers.",
  alternates: {
    canonical: `${site.url}/insights`,
  },
  openGraph: {
    title: "Guides & Business Insights — CoreDigital",
    description:
      "Practical technical articles for business owners and operations teams across Southeast Asia.",
    url: `${site.url}/insights`,
    type: "website",
  },
};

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
      <main>
        <section className={styles.hero}>
          <Container>
            <Reveal eager>
              <span className="eyebrow eyebrow-dark">Guides &amp; Insights</span>
              <h1 className={styles.title}>
                Web &amp; automation strategy you can <em>put to work.</em>
              </h1>
              <p className={styles.lead}>
                Practical articles for business owners, operations managers, and
                marketing teams who want a site that ranks on Google and internal
                systems free from manual busywork.
              </p>
            </Reveal>
          </Container>
        </section>

        <StoryDivider variant="horizon-light" from="#162463" to="#f8faff" glow="cyan" flip />
        <section className={styles.gridSection}>
          <Container>
            <div className={styles.grid}>
              {insightsArticles.map((article, i) => (
                <Reveal key={article.slug} delay={i * 0.06}>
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
                      <FaArrowRight size={12} aria-hidden="true" />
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
