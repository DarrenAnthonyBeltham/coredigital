import { ReactNode } from "react";
import Reveal from "./Reveal";
import styles from "./StadiumHeader.module.css";

interface Props {
  eyebrow?: string;
  index?: string;
  titlePrimary: ReactNode;
  titleSecondary?: ReactNode;
  aside?: ReactNode;
  tone?: "violet" | "teal" | "dark";
  centered?: boolean;
}

export default function StadiumHeader({
  eyebrow,
  index,
  titlePrimary,
  titleSecondary,
  aside,
  tone = "violet",
  centered = false,
}: Props) {
  return (
    <div className={`${styles.band} ${styles[tone]}`}>
      <div className={styles.rail}>
        <Reveal className={`${styles.stadium} ${centered ? styles.centered : ""}`.trim()}>
          <div className={styles.left}>
            {(eyebrow || index) && (
              <div className={styles.meta}>
                {eyebrow && (
                  <span
                    className={
                      tone === "dark"
                        ? "eyebrow eyebrow-dark"
                        : tone === "teal"
                          ? "eyebrow eyebrow-teal"
                          : "eyebrow"
                    }
                  >
                    {eyebrow}
                  </span>
                )}
                {index && <span className={styles.index}>{index}</span>}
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
