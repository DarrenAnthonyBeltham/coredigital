import Link from "next/link";
import { notFound } from "next/navigation";
import { FaArrowLeft, FaArrowRight, FaWhatsapp } from "@/components/ui/Icons";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Container from "@/components/ui/Container";
import { BreadcrumbSchema, JsonLd } from "@/components/JsonLd";
import { getInsightBySlug, insightsArticles } from "@/data/insights";
import { getWhatsAppHref, site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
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
  if (!article) return { title: "Article Not Found" };

  return pageMetadata({
    title: article.metaTitle,
    description: article.description,
    path: `/insights/${article.slug}`,
    type: "article",
    publishedTime: article.publishedAt,
    ogTitle: `${article.metaTitle} | CoreDigital`,
  });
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
    `Hi CoreDigital, I read "${article.title}" and would like to discuss applying it to our business.`
  );

  const otherArticles = insightsArticles.filter((a) => a.slug !== article.slug);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    inLanguage: "en",
    author: {
      "@type": "Person",
      name: site.founder.name,
      url: `${site.url}/about`,
      sameAs: [site.founder.linkedin, site.founder.portfolio],
    },
    publisher: {
      "@type": "Organization",
      name: site.name,
      logo: {
        "@type": "ImageObject",
        url: `${site.url}/logo-512.png`,
      },
    },
    mainEntityOfPage: `${site.url}/insights/${article.slug}`,
  };

  return (
    <>
      <JsonLd data={articleSchema} />
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Guides & Insights", path: "/insights" },
          { name: article.metaTitle, path: `/insights/${article.slug}` },
        ]}
      />
      <Navigation />
      <main id="main-content">
        <section className={styles.articleHero}>
          <Container>
            <Link href="/insights" className={styles.backLink}>
              <FaArrowLeft size={14} aria-hidden="true" />
              <span>All guides</span>
            </Link>
            <div>
              <p className="eyebrow eyebrow-dark">{article.category}</p>
            </div>
            <h1 className={styles.articleTitle}>{article.title}</h1>
            <div className={styles.articleMeta}>
              <Link href="/about" className={styles.authorLink}>
                {site.founder.name}
              </Link>
              <span>·</span>
              <span>{article.readTime}</span>
              <span>·</span>
              <span>
                Last updated: <time dateTime={article.publishedAt}>{article.publishedAt}</time>
              </span>
            </div>
          </Container>
        </section>

        <section className={styles.articleBody}>
          <Container>
            <div className={styles.articleLayout}>
              <article className={styles.prose}>
                <div className={styles.takeaway}>
                  <small>Key takeaway</small>
                  <p>{article.keyTakeaway}</p>
                </div>

                <nav aria-label="Table of contents" className={styles.toc}>
                  <small>In this guide</small>
                  <ul>
                    {article.sections.map((section, idx) => (
                      <li key={section.heading}>
                        <a href={`#sec-${idx + 1}`}>{section.heading}</a>
                      </li>
                    ))}
                  </ul>
                </nav>

                {article.sections.map((section, idx) => (
                  <section key={section.heading} id={`sec-${idx + 1}`} className={styles.section}>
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

                {otherArticles.length > 0 && (
                  <div className={styles.relatedWrap}>
                    <h2 className={styles.relatedHeading}>Related guides</h2>
                    <div className={styles.relatedGrid}>
                      {otherArticles.map((other) => (
                        <Link
                          key={other.slug}
                          href={`/insights/${other.slug}`}
                          className={styles.relatedCard}
                        >
                          <small>{other.category}</small>
                          <strong>{other.metaTitle}</strong>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </article>

              <aside className={styles.sidebarCard}>
                <small>Related service</small>
                <h3>{article.relatedServiceLabel}</h3>
                <p>
                  Want to apply this architecture at your company without template trade-offs? Talk directly with a senior engineer.
                </p>
                <div className={styles.sidebarBtns}>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-inverted"
                  >
                    <FaWhatsapp size={16} aria-hidden="true" />
                    Chat on WhatsApp
                  </a>
                  <Link
                    href={`/services/${article.relatedServiceSlug}`}
                    className="btn btn-dark-ghost"
                  >
                    <span>View solution</span>
                    <FaArrowRight size={14} aria-hidden="true" />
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
