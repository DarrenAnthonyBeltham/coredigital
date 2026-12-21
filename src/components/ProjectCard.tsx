import Link from "next/link";
import { Project } from "@/data/projects";
import styles from "./ProjectCard.module.css";

interface Props {
  project: Project;
  index: number;
  large?: boolean;
}

export default function ProjectCard({ project, index, large = false }: Props) {
  return (
    <Link
      href={`/works/${project.slug}`}
      className={`${styles.card} ${large ? styles.large : ""}`.trim()}
    >
      <div className={styles.top}>
        <span className={styles.index}>{String(index + 1).padStart(2, "0")}</span>
        <span className={styles.meta}>
          {project.sector} <span aria-hidden="true">·</span> {project.year}
        </span>
      </div>

      <div className={styles.body}>
        <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "0.5rem" }}>
          <span className={styles.client}>{project.client}</span>
          {project.attributionLabel && (
            <span
              style={{
                padding: "0.18rem 0.55rem",
                borderRadius: "999px",
                border: "1px solid rgba(88, 78, 218, 0.28)",
                background: "var(--lavender-tint)",
                fontFamily: "var(--font-mono)",
                fontSize: "0.62rem",
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                color: "var(--accent)",
              }}
            >
              {project.attributionLabel}
            </span>
          )}
        </div>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.summary}>{project.outcome}</p>
      </div>

      <div className={styles.metrics}>
        {project.metrics.map((m) => (
          <div key={m.label} className={styles.metric}>
            <span className={styles.metricValue}>{m.value}</span>
            <span className={styles.metricLabel}>{m.label}</span>
          </div>
        ))}
      </div>

      <div className={styles.foot}>
        <ul className={styles.stack}>
          {project.stack.slice(0, 4).map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <span className={styles.arrow} aria-hidden="true">
          →
        </span>
      </div>
    </Link>
  );
}
