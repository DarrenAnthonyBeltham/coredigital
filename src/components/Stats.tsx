"use client";

import Reveal from "./ui/Reveal";
import { copy, getCopy } from "@/data/i18n";
import { useLocale } from "./LocaleProvider";
import styles from "./Stats.module.css";

export interface StatItem {
  value: string;
  label: string;
  tag?: string;
}

export const defaultStats: StatItem[] = [...copy.stats];

const TAGS_EN = [
  "Jakarta & SEA",
  "Core Web Vitals",
  "Google Lighthouse",
  "Full Git & Cloud",
];

const TAGS_ID = [
  "Jakarta & SEA",
  "Core Web Vitals",
  "Google Lighthouse",
  "Git & Cloud Penuh",
];

export default function Stats({ items }: { items?: StatItem[] }) {
  const { locale, isId } = useLocale();
  const baseList: readonly StatItem[] = items ?? getCopy(locale).stats;
  const tags = isId ? TAGS_ID : TAGS_EN;

  return (
    <section
      className={styles.wrap}
      aria-label={isId ? "Metrik utama studio" : "Key studio metrics"}
    >
      <div className={styles.rail}>
        <div className={styles.grid}>
          {baseList.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.05} className={styles.item}>
              <div className={styles.topRow}>
                <span className={styles.index}>{i + 1}</span>
                <span className={styles.tag}>{stat.tag ?? tags[i % tags.length]}</span>
              </div>
              <span className={styles.value}>{stat.value}</span>
              <span className={styles.label}>{stat.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
