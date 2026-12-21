import { ReactNode } from "react";
import Reveal from "./Reveal";
import styles from "./SectionHeading.module.css";

interface Props {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  tone?: "violet" | "teal" | "dark";
  className?: string;
  index?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  tone = "violet",
  className = "",
  index,
}: Props) {
  const eyebrowClass =
    tone === "dark"
      ? "eyebrow eyebrow-dark"
      : tone === "teal"
        ? "eyebrow eyebrow-teal"
        : "eyebrow";

  return (
    <Reveal
      className={`${styles.wrap} ${align === "center" ? styles.center : ""} ${styles[tone]} ${className}`.trim()}
    >
      {(eyebrow || index) && (
        <div className={styles.top}>
          {eyebrow && <span className={eyebrowClass}>{eyebrow}</span>}
          {index && <span className={styles.index}>{index}</span>}
        </div>
      )}
      <h2 className={styles.title}>{title}</h2>
      {lead && <p className={styles.lead}>{lead}</p>}
    </Reveal>
  );
}
