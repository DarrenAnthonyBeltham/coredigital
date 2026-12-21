import Reveal from "./ui/Reveal";
import { copy, type Locale } from "@/data/i18n";
import styles from "./Stats.module.css";

export interface StatItem {
  value: string;
  label: string;
  tag?: string;
}

export const defaultStats: StatItem[] = [...copy.id.stats];

const TAGS_ID = [
  "ID · SG · MY · PH · TH",
  "Core Web Vitals",
  "Google Lighthouse",
  "Git & Cloud Penuh",
];

const TAGS_EN = [
  "ID · SG · MY · PH · TH",
  "Core Web Vitals",
  "Google Lighthouse",
  "Full Git & Cloud",
];

export default function Stats({
  items,
  locale = "id",
}: {
  items?: StatItem[];
  locale?: Locale;
}) {
  const isId = locale === "id";
  const baseList: readonly StatItem[] = items ?? copy[locale].stats;
  const tags = isId ? TAGS_ID : TAGS_EN;

  return (
    <section
      className={styles.wrap}
      aria-label={isId ? "Metrik utama studio" : "Key studio metrics"}
    >
      <div className={styles.glowLine} aria-hidden="true" />
      <div className={styles.rail}>
        <div className={styles.grid}>
          {baseList.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.06} className={styles.item}>
              <div className={styles.topRow}>
                <span className={styles.index}>0{i + 1}</span>
                <span className={styles.tag}>{stat.tag ?? tags[i % tags.length]}</span>
              </div>
              <span className={styles.value}>{stat.value}</span>
              <span className={styles.label}>{stat.label}</span>
              <div className={styles.accentBar} aria-hidden="true" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
