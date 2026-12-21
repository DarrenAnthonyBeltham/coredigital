import Link from "next/link";
import { notFound } from "next/navigation";
import { FaArrowLeft, FaArrowRight, FaWhatsapp } from "react-icons/fa";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Container from "@/components/ui/Container";
import { BreadcrumbSchema, JsonLd } from "@/components/JsonLd";
import { getInsightBySlug, insightsArticles } from "@/data/insights";
import { getWhatsAppHref, site } from "@/data/site";
import styles from "../insights.module.css";

export function generateStaticParams() {
  return insightsArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) return { title: "Artikel Tidak Ditemukan" };

  return {
    title: article.metaTitle,
    description: article.description,
    alternates: {
      canonical: `${site.url}/insights/${article.slug}`,
    },
    openGraph: {
      title: `${article.metaTitle} — CoreDigital`,
      description: article.description,
      url: `${site.url}/insights/${article.slug}`,
      type: "article",
      publishedTime: article.publishedAt,
    },
  };
}

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) notFound();

  const waHref = getWhatsAppHref(
    `Halo CoreDigital, saya membaca artikel "${article.title}" dan ingin diskusi penerapannya untuk bisnis kami.`
  );

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    inLanguage: "id-ID",
    author: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
    },
    publisher: {
      "@type": "Organization",
      name: site.name,
      logo: {
        "@type": "ImageObject",
        url: `${site.url}/icon.svg`,
      },
    },
    mainEntityOfPage: `${site.url}/insights/${article.slug}`,
  };

  return (
    <>
      <JsonLd data={articleSchema} />
      <BreadcrumbSchema
        items={[
          { name: "Beranda", path: "/" },
          { name: "Panduan & Insight", path: "/insights" },
          { name: article.metaTitle, path: `/insights/${article.slug}` },
        ]}
      />
      <Navigation />
      <main>
        <section className={styles.articleHero}>
          <Container>
            <Link href="/insights" className={styles.backLink}>
              <FaArrowLeft size={11} aria-hidden="true" />
              Semua Panduan
            </Link>
            <div>
              <span className="eyebrow eyebrow-dark">{article.category}</span>
            </div>
            <h1 className={styles.articleTitle}>{article.title}</h1>
            <div className={styles.articleMeta}>
              <span>CoreDigital Engineering</span>
              <span>·</span>
              <span>{article.readTime}</span>
              <span>·</span>
              <time dateTime={article.publishedAt}>{article.publishedAt}</time>
            </div>
          </Container>
        </section>

        <section className={styles.articleBody}>
          <Container>
            <div className={styles.articleLayout}>
              <article className={styles.prose}>
                <div className={styles.takeaway}>
                  <small>Ringkasan Utama</small>
                  <p>{article.keyTakeaway}</p>
                </div>

                {article.sections.map((section) => (
                  <section key={section.heading} className={styles.section}>
                    <h2>{section.heading}</h2>
                    {section.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                    {section.bullets && (
                      <ul>
                        {section.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </article>

              <aside className={styles.sidebarCard}>
                <small>Layanan Terkait</small>
                <h3>{article.relatedServiceLabel}</h3>
                <p>
                  Ingin menerapkan strategi ini di perusahaan Anda tanpa risiko
                  template lambat? Diskusikan langsung dengan engineer senior.
                </p>
                <div className={styles.sidebarBtns}>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-inverted"
                  >
                    <FaWhatsapp size={16} aria-hidden="true" />
                    Chat via WhatsApp
                  </a>
                  <Link
                    href={`/services/${article.relatedServiceSlug}`}
                    className="btn btn-dark-ghost"
                  >
                    Lihat solusi <FaArrowRight size={11} aria-hidden="true" />
                  </Link>
                </div>
              </aside>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
