import styles from "./HatchedDivider.module.css";

interface Props {
  dark?: boolean;
  height?: number;
}

export default function HatchedDivider({ dark = false, height = 56 }: Props) {
  return (
    <div
      className={`${styles.band} ${dark ? styles.dark : ""}`.trim()}
      style={{ height: `${height}px` }}
      aria-hidden="true"
    >
      <div className={styles.rail} />
    </div>
  );
}
