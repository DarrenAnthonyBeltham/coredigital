import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { BreadcrumbSchema, JsonLd } from "@/components/JsonLd";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import ProjectCard from "@/components/ProjectCard";
import styles from "./case.module.css";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) return { title: "Case Study Not Found" };

  return {
    title: `${project.client} — ${project.title}`,
    description: project.outcome,
    alternates: {
      canonical: `${site.url}/works/${project.slug}`,
    },
    openGraph: {
      title: `${project.client} — ${project.title}`,
      description: project.outcome,
      url: `${site.url}/works/${project.slug}`,
      type: "article",
    },
  };
}

export default async function CaseStudy({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const related = projects.filter((p) => p.slug !== project.slug).slice(0, 2);
  const index = projects.findIndex((p) => p.slug === project.slug);

  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${project.client} — ${project.title}`,
    description: project.outcome,
    url: `${site.url}/works/${project.slug}`,
    creator: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
    },
    keywords: project.stack.join(", "),
  };

  return (
    <>
      <JsonLd data={schema} />
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Selected Work", path: "/works" },
          { name: project.client, path: `/works/${project.slug}` },
        ]}
      />
      <Navigation />
      <main id="main-content">
        <section className={styles.hero}>
          <div className={styles.gridBg} aria-hidden="true" />
          <Container>
            <Reveal eager>
              <Link href="/works" className={styles.back}>
                <span aria-hidden="true">←</span> All work
              </Link>

              <div className={styles.meta}>
                <span className={styles.client}>{project.client}</span>
                {project.attributionLabel && (
                  <span
                    style={{
                      padding: "0.2rem 0.65rem",
                      borderRadius: "999px",
                      border: "1px solid rgba(88, 78, 218, 0.35)",
                      background: "var(--lavender-tint)",
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.66rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      color: "var(--accent)",
                    }}
                  >
                    {project.attributionLabel}
                  </span>
                )}
                <span className={styles.metaItem}>{project.sector}</span>
                <span className={styles.metaItem}>{project.year}</span>
                <span className={styles.metaIndex}>
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {String(projects.length).padStart(2, "0")}
                </span>
              </div>

              <h1 className={styles.title}>{project.title}</h1>
              <p className={styles.lead}>{project.summary}</p>
            </Reveal>
          </Container>
        </section>

        <section className={styles.metricsBand}>
          <Container>
            <Reveal className={styles.metrics}>
              {project.metrics.map((m) => (
                <div key={m.label} className={styles.metric}>
                  <span className={styles.metricValue}>{m.value}</span>
                  <span className={styles.metricLabel}>{m.label}</span>
                </div>
              ))}
            </Reveal>
          </Container>
        </section>

        <Section className={styles.storySection}>
          <div className={styles.story}>
            <Reveal className={styles.storyCol}>
              <span className="eyebrow">The problem</span>
              <p className={styles.storyText}>{project.challenge}</p>
            </Reveal>
            <Reveal className={styles.storyCol} delay={0.1}>
              <span className="eyebrow">Business outcome</span>
              <p className={`${styles.storyText} ${styles.outcome}`}>
                {project.outcome}
              </p>
            </Reveal>
          </div>

          <div className={styles.stackRow}>
            <span className="eyebrow">Implementation stack</span>
            <ul className={styles.stack}>
              {project.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </div>
        </Section>

        <Section className={styles.relatedSection}>
          <Reveal>
            <span className="eyebrow">More work</span>
            <h2 className={styles.relatedTitle}>Next case study</h2>
          </Reveal>
          <div className={styles.relatedGrid}>
            {related.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.08}>
                <ProjectCard project={p} index={i} />
              </Reveal>
            ))}
          </div>
        </Section>

        <section className={styles.cta}>
          <Container>
            <Reveal className={styles.ctaInner}>
              <div>
                <span className="eyebrow eyebrow-dark">Start a project</span>
                <h2 className={styles.ctaTitle}>
                  Facing a similar <em>bottleneck?</em>
                </h2>
              </div>
              <Button href="/contact" variant="inverted">
                Talk to an engineer →
              </Button>
            </Reveal>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
