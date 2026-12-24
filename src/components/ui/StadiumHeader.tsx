import { ReactNode } from "react";
import Reveal from "./Reveal";
import styles from "./StadiumHeader.module.css";

interface Props {
  eyebrow?: string;
  index?: string;
  titlePrimary: ReactNode;
  titleSecondary?: ReactNode;
  aside?: ReactNode;
  tone?: "light" | "dark" | "violet" | "teal";
  centered?: boolean;
}

export default function StadiumHeader({
  eyebrow,
  index,
  titlePrimary,
  titleSecondary,
  aside,
  tone = "light",
  centered = false,
}: Props) {
  const isDark = tone === "dark";

  return (
    <div className={`${styles.band} ${isDark ? styles.dark : styles.light}`}>
      <div className={styles.rail}>
        <Reveal className={`${styles.stadium} ${centered ? styles.centered : ""}`.trim()}>
          <div className={styles.left}>
            {(eyebrow || index) && (
              <div className={styles.meta}>
                {index && <span className={styles.index}>{index}</span>}
                {index && eyebrow && <span className={styles.sep} aria-hidden="true">/</span>}
                {eyebrow && (
                  <span className={isDark ? "eyebrow eyebrow-dark" : "eyebrow"}>
                    {eyebrow}
                  </span>
                )}
              </div>
            )}
            <h2 className={styles.title}>
              <span className={styles.primaryLine}>{titlePrimary}</span>
              {titleSecondary && (
                <>
                  {" "}
                  <span className={styles.secondaryLine}>{titleSecondary}</span>
                </>
              )}
            </h2>
          </div>
          {aside && <div className={styles.aside}>{aside}</div>}
        </Reveal>
      </div>
    </div>
  );
}
