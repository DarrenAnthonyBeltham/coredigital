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
  title: "Panduan & Insight Bisnis Digital",
  description:
    "Panduan praktis seputar website custom Next.js, otomasi AI OCR, SEO teknis Indonesia, dan optimasi konversi B2B dari engineer CoreDigital.",
  alternates: {
    canonical: `${site.url}/insights`,
  },
  openGraph: {
    title: "Panduan & Insight Bisnis Digital — CoreDigital",
    description:
      "Artikel teknis yang mudah dipahami untuk pemilik bisnis dan tim operasional di Indonesia & SEA.",
    url: `${site.url}/insights`,
    type: "website",
  },
};

export default function InsightsPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Beranda", path: "/" },
          { name: "Panduan & Insight", path: "/insights" },
        ]}
      />
      <Navigation />
      <main>
        <section className={styles.hero}>
          <Container>
            <Reveal eager>
              <span className="eyebrow eyebrow-dark">Panduan &amp; Insight</span>
              <h1 className={styles.title}>
                Strategi web &amp; otomasi yang <em>langsung terpakai.</em>
              </h1>
              <p className={styles.lead}>
                Artikel praktis bagi pemilik bisnis, manajer operasional, dan
                tim marketing yang ingin website cepat ditemukan di Google serta
                sistem internal yang bebas kerja manual.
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
                      <span>Baca panduan</span>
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
