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
  if (!article) return { title: "Article Not Found" };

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
          { name: "Home", path: "/" },
          { name: "Guides & Insights", path: "/insights" },
          { name: article.metaTitle, path: `/insights/${article.slug}` },
        ]}
      />
      <Navigation />
      <main>
        <section className={styles.articleHero}>
          <Container>
            <Link href="/insights" className={styles.backLink}>
              <FaArrowLeft size={11} aria-hidden="true" />
              All guides
            </Link>
            <div>
              <span className="eyebrow eyebrow-dark">{article.category}</span>
            </div>
            <h1 className={styles.articleTitle}>{article.title}</h1>
            <div className={styles.articleMeta}>
              <Link href="/about" style={{ textDecoration: "underline", color: "#bae6fd" }}>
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

                <nav
                  aria-label="Table of contents"
                  style={{
                    padding: "1rem 1.25rem",
                    borderRadius: "12px",
                    border: "1px solid var(--border)",
                    background: "#f8faff",
                  }}
                >
                  <small
                    style={{
                      display: "block",
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.66rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      color: "var(--accent)",
                      marginBottom: "0.5rem",
                    }}
                  >
                    In this guide
                  </small>
                  <ul style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                    {article.sections.map((section, idx) => (
                      <li key={section.heading}>
                        <a
                          href={`#sec-${idx + 1}`}
                          style={{ fontSize: "0.88rem", fontWeight: 500, color: "var(--text-ink)" }}
                        >
                          {section.heading}
                        </a>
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
                  <div style={{ marginTop: "1rem", paddingTop: "1.5rem", borderTop: "1px solid var(--border)" }}>
                    <h2 style={{ fontSize: "1.2rem", marginBottom: "0.85rem", color: "var(--indigo-deep)" }}>
                      Related guides
                    </h2>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1rem" }}>
                      {otherArticles.map((other) => (
                        <Link
                          key={other.slug}
                          href={`/insights/${other.slug}`}
                          style={{
                            display: "block",
                            padding: "1rem 1.15rem",
                            borderRadius: "12px",
                            border: "1px solid var(--border)",
                            background: "#f8faff",
                          }}
                        >
                          <small style={{ fontFamily: "var(--font-mono)", fontSize: "0.64rem", color: "var(--accent)", textTransform: "uppercase" }}>
                            {other.category}
                          </small>
                          <strong style={{ display: "block", marginTop: "0.3rem", fontSize: "0.95rem", color: "var(--text-ink)" }}>
                            {other.metaTitle}
                          </strong>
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
                  Want to apply this strategy at your company without the risk of
                  a slow template? Talk directly with a senior engineer.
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
                    View solution <FaArrowRight size={11} aria-hidden="true" />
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
