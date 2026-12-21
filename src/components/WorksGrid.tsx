"use client";

import { useMemo, useState } from "react";
import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import Reveal from "./ui/Reveal";
import styles from "./WorksGrid.module.css";

export default function WorksGrid() {
  const sectors = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.sector)))],
    []
  );
  const [active, setActive] = useState("All");

  const list =
    active === "All"
      ? projects
      : projects.filter((p) => p.sector === active);

  return (
    <div>
      <div className={styles.filters} role="tablist" aria-label="Filter work by sector">
        {sectors.map((sector) => (
          <button
            key={sector}
            type="button"
            role="tab"
            aria-selected={active === sector}
            className={`${styles.filter} ${active === sector ? styles.active : ""}`.trim()}
            onClick={() => setActive(sector)}
          >
            {sector}
            <span className={styles.count}>
              {sector === "All"
                ? projects.length
                : projects.filter((p) => p.sector === sector).length}
            </span>
          </button>
        ))}
      </div>

      <div className={styles.grid} key={active}>
        {list.map((project, i) => (
          <div
            key={project.slug}
            className={i === 0 ? styles.full : ""}
          >
            <Reveal delay={i * 0.06}>
              <ProjectCard project={project} index={i} large={i === 0} />
            </Reveal>
          </div>
        ))}
      </div>
    </div>
  );
}
