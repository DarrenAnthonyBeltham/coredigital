import Reveal from "./ui/Reveal";
import styles from "./Stats.module.css";

export interface StatItem {
  value: string;
  label: string;
}

export const defaultStats: StatItem[] = [
  { value: "5", label: "SEA markets shipped to" },
  { value: "6+", label: "Full-stack production builds" },
  { value: "<1s", label: "Core Web Vitals LCP target" },
  { value: "100%", label: "Direct client code ownership" },
];

function StatIcon({ index }: { index: number }) {
  const gradId = `statGrad-${index}`;
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="2" y1="2" x2="26" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6dc2e1" />
          <stop offset="100%" stopColor="#584eda" />
        </linearGradient>
      </defs>
      {index === 0 && (
        <>
          <rect x="4" y="4" width="8" height="8" rx="2" stroke={`url(#${gradId})`} strokeWidth="1.75" />
          <rect x="16" y="4" width="8" height="8" rx="2" stroke={`url(#${gradId})`} strokeWidth="1.75" />
          <rect x="4" y="16" width="8" height="8" rx="2" stroke={`url(#${gradId})`} strokeWidth="1.75" />
          <path d="M16 20h8M20 16v8" stroke={`url(#${gradId})`} strokeWidth="1.75" strokeLinecap="round" />
        </>
      )}
      {index === 1 && (
        <>
          <circle cx="14" cy="14" r="9.5" stroke={`url(#${gradId})`} strokeWidth="1.75" />
          <path d="M10 14.3l2.8 2.8 5.4-6" stroke={`url(#${gradId})`} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {index === 2 && (
        <>
          <circle cx="14" cy="14" r="9.5" stroke={`url(#${gradId})`} strokeWidth="1.75" />
          <ellipse cx="14" cy="14" rx="4.5" ry="9.5" stroke={`url(#${gradId})`} strokeWidth="1.5" />
          <path d="M5 14h18" stroke={`url(#${gradId})`} strokeWidth="1.5" />
        </>
      )}
      {index === 3 && (
        <path
          d="M14 4.5l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L14 18.8 8.4 21.7l1.1-6.2L5 11.1l6.2-.9L14 4.5z"
          stroke={`url(#${gradId})`}
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

export default function Stats({ items = defaultStats }: { items?: StatItem[] }) {
  return (
    <section className={styles.wrap} aria-label="Key studio metrics">
      <div className={styles.rail}>
        <div className={styles.grid}>
          {items.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.06} className={styles.item}>
              <div className={styles.icon}>
                <StatIcon index={i % 4} />
              </div>
              <div className={styles.bottom}>
                <span className={styles.value}>{stat.value}</span>
                <span className={styles.label}>{stat.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
