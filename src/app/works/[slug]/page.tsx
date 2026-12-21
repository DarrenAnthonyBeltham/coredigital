import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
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
    description: project.summary,
    openGraph: {
      title: `${project.client} — ${project.title}`,
      description: project.summary,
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

  return (
    <>
      <Navigation />
      <main>
        <section className={styles.hero}>
          <div className={styles.gridBg} aria-hidden="true" />
          <Container>
            <Reveal eager>
              <Link href="/works" className={styles.back}>
                <span aria-hidden="true">←</span> All work
              </Link>

              <div className={styles.meta}>
                <span className={styles.client}>{project.client}</span>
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
              <span className="eyebrow">The challenge</span>
              <p className={styles.storyText}>{project.challenge}</p>
            </Reveal>
            <Reveal className={styles.storyCol} delay={0.1}>
              <span className="eyebrow">The outcome</span>
              <p className={`${styles.storyText} ${styles.outcome}`}>
                {project.outcome}
              </p>
            </Reveal>
          </div>

          <div className={styles.stackRow}>
            <span className="eyebrow">Stack</span>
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
                  Facing a similar <em>constraint?</em>
                </h2>
              </div>
              <Button href="/contact" variant="inverted">Talk to the studio →</Button>
            </Reveal>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
