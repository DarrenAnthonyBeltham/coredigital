import Link from "next/link";
import { FaArrowRight } from "@/components/ui/Icons";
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
        <span className={styles.index}>{index + 1}</span>
        <span className={styles.meta}>
          {project.sector} · {project.year}
        </span>
      </div>

      <div className={styles.body}>
        <div className={styles.clientRow}>
          <span className={styles.client}>{project.client}</span>
          {project.attributionLabel && (
            <span className={styles.attribution}>{project.attributionLabel}</span>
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
          <FaArrowRight size={14} />
        </span>
      </div>
    </Link>
  );
}
