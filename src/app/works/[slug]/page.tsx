import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaArrowLeft, FaArrowRight } from "@/components/ui/Icons";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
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

  return pageMetadata({
    title: `${project.client}: ${project.title}`,
    description: project.outcome,
    path: `/works/${project.slug}`,
    type: "article",
    ogTitle: `${project.client}: ${project.title}`,
  });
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
    name: `${project.client}: ${project.title}`,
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
          <Container>
            <Reveal eager>
              <Link href="/works" className={styles.back}>
                <FaArrowLeft size={14} aria-hidden="true" />
                <span>All work</span>
              </Link>

              <div className={styles.meta}>
                <span className={styles.client}>{project.client}</span>
                {project.attributionLabel && (
                  <span className={styles.attribution}>{project.attributionLabel}</span>
                )}
                <span className={styles.metaItem}>{project.sector}</span>
                <span className={styles.metaItem}>{project.year}</span>
                <span className={styles.metaIndex}>
                  {index + 1} / {projects.length}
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
              <p className="eyebrow">The constraint</p>
              <p className={styles.storyText}>{project.challenge}</p>
            </Reveal>
            <Reveal className={styles.storyCol} delay={0.08}>
              <p className="eyebrow">Operational outcome</p>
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
            <p className="eyebrow">More work</p>
            <h2 className={styles.relatedTitle}>Next case studies</h2>
          </Reveal>
          <div className={styles.relatedGrid}>
            {related.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.06}>
                <ProjectCard project={p} index={i} />
              </Reveal>
            ))}
          </div>
        </Section>

        <section className={styles.cta}>
          <Container>
            <Reveal className={styles.ctaInner}>
              <div>
                <p className="eyebrow eyebrow-dark">Start a project</p>
                <h2 className={styles.ctaTitle}>
                  Facing a similar <em>bottleneck?</em>
                </h2>
              </div>
              <Button href="/contact" variant="inverted">
                <span>Talk to an engineer</span>
                <FaArrowRight size={14} aria-hidden="true" />
              </Button>
            </Reveal>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
