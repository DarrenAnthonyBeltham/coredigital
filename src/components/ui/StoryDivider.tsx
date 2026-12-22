import styles from "./StoryDivider.module.css";

export type DividerVariant =
  | "horizon-dark"
  | "horizon-light"
  | "wave-tilt"
  | "beam-fade";

interface StoryDividerProps {
  variant: DividerVariant;
  /** Top background color to blend from */
  from?: string;
  /** Bottom background color to blend into */
  to?: string;
  /** Optional subtle glow accent */
  glow?: "cyan" | "violet" | "indigo" | "mixed";
  /** Flip horizontal curvature for visual variety across consecutive chapters */
  flip?: boolean;
}

export default function StoryDivider({
  variant,
  from = "transparent",
  to = "transparent",
  glow = "mixed",
  flip = false,
}: StoryDividerProps) {
  if (variant === "beam-fade") {
    const bg =
      to && to !== "transparent" && to !== from
        ? `linear-gradient(180deg, ${from} 0%, ${to} 100%)`
        : from;
    return (
      <div
        className={styles.beamWrap}
        style={{ background: bg }}
        aria-hidden="true"
      >
        <div
          className={`${styles.beamLine} ${styles[`glow_${glow}`]}`.trim()}
        />
        <span className={`${styles.beamNode} ${styles[`glow_${glow}`]}`.trim()} />
      </div>
    );
  }

  const d =
    variant === "horizon-dark"
      ? "M0,26 C320,96 640,98 960,54 C1180,24 1340,12 1440,32 L1440,100 L0,100 Z"
      : variant === "horizon-light"
        ? "M0,62 C260,10 620,6 980,58 C1180,86 1340,82 1440,56 L1440,100 L0,100 Z"
        : "M0,84 C380,68 720,18 1120,16 C1260,15 1370,22 1440,30 L1440,100 L0,100 Z";

  const rimD =
    variant === "horizon-dark"
      ? "M0,26 C320,96 640,98 960,54 C1180,24 1340,12 1440,32"
      : variant === "horizon-light"
        ? "M0,62 C260,10 620,6 980,58 C1180,86 1340,82 1440,56"
        : "M0,84 C380,68 720,18 1120,16 C1260,15 1370,22 1440,30";

  const gradStart =
    glow === "cyan"
      ? "#38bdf8"
      : glow === "violet"
        ? "#a855f7"
        : glow === "indigo"
          ? "#6366f1"
          : "#38bdf8";
  const gradEnd =
    glow === "cyan"
      ? "#6366f1"
      : glow === "violet"
        ? "#38bdf8"
        : glow === "indigo"
          ? "#7c3aed"
          : "#a855f7";

  const gradId = `sd-${variant}-${glow}-${flip ? "f" : "n"}`;

  return (
    <div
      className={`${styles.wrap} ${flip ? styles.flip : ""}`.trim()}
      style={{ background: from }}
      aria-hidden="true"
    >
      <svg
        className={styles.svg}
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        focusable="false"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={gradStart} stopOpacity="0" />
            <stop offset="28%" stopColor={gradStart} stopOpacity="0.58" />
            <stop offset="56%" stopColor="#818cf8" stopOpacity="0.72" />
            <stop offset="78%" stopColor={gradEnd} stopOpacity="0.55" />
            <stop offset="100%" stopColor={gradEnd} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={d} fill={to} />
        <path
          d={rimD}
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="2.2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
