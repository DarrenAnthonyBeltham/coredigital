"use client";

import Link from "next/link";
import {
  FaArrowRight,
  FaBriefcase,
  FaBuilding,
  FaIndustry,
  FaLayerGroup,
  FaShoppingCart,
  FaTruck,
} from "@/components/ui/Icons";
import { industriesData } from "@/data/industries";
import { useLocale } from "./LocaleProvider";
import Reveal from "./ui/Reveal";
import styles from "./Industries.module.css";

const ICONS = [
  FaIndustry,
  FaTruck,
  FaShoppingCart,
  FaBuilding,
  FaBriefcase,
  FaLayerGroup,
];

export default function Industries() {
  const { isId } = useLocale();

  return (
    <section className={styles.section} aria-label="Industries served">
      <div className={styles.rail}>
        <div className={styles.head}>
          <span className="eyebrow">
            {isId ? "Solusi per industri" : "Industry solutions"}
          </span>
          <h2 className={styles.title}>
            {isId
              ? "Dirancang untuk operasional bisnis nyata"
              : "Built for real-world business operations"}
          </h2>
          <p className={styles.lead}>
            {isId
              ? "Dari otomasi keuangan hingga platform web multi-pasar, setiap sistem disesuaikan dengan alur kerja industri Anda."
              : "From finance automation to multi-market web platforms, every system is engineered around your industry's exact workflow."}
          </p>
        </div>

        <div className={styles.grid}>
          {industriesData.map((item, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <Reveal key={item.slug} delay={i * 0.04} className={styles.cell}>
                <Link href={`/industries/${item.slug}`} className={styles.card}>
                  <span className={styles.icon}>
                    <Icon size={16} aria-hidden="true" />
                  </span>
                  <h3 className={styles.cardTitle}>
                    {isId ? item.nameId : item.name}
                  </h3>
                  <p className={styles.cardDesc}>
                    {isId ? item.shortDescId : item.shortDesc}
                  </p>
                  <span className={styles.cardLink}>
                    <span>{isId ? "Lihat solusi" : "Explore sector"}</span>
                    <FaArrowRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
