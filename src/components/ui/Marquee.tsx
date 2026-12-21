import { CSSProperties, ReactNode } from "react";
import styles from "./Marquee.module.css";

interface Props {
  children: ReactNode;
  duration?: number;
  className?: string;
}

export default function Marquee({ children, duration = 30, className = "" }: Props) {
  return (
    <div
      className={`${styles.marquee} ${className}`.trim()}
      style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
    >
      <div className={styles.track}>
        <div className={styles.group}>{children}</div>
        <div className={styles.group} aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
