import { ReactNode } from "react";
import Reveal from "./Reveal";
import styles from "./SectionHeading.module.css";

interface Props {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark" | "violet" | "teal";
  className?: string;
  index?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  tone = "light",
  className = "",
  index,
}: Props) {
  const isDark = tone === "dark";

  return (
    <Reveal
      className={`${styles.wrap} ${align === "center" ? styles.center : ""} ${isDark ? styles.dark : ""} ${className}`.trim()}
    >
      {(eyebrow || index) && (
        <div className={styles.top}>
          {index && <span className={styles.index}>{index}</span>}
          {eyebrow && (
            <span className={isDark ? "eyebrow eyebrow-dark" : "eyebrow"}>
              {eyebrow}
            </span>
          )}
        </div>
      )}
      <h2 className={styles.title}>{title}</h2>
      {lead && <p className={styles.lead}>{lead}</p>}
    </Reveal>
  );
}
