"use client";

import Link from "next/link";
import {
  FaIndustry,
  FaTruck,
  FaShoppingCart,
  FaBuilding,
  FaBriefcase,
  FaRocket,
} from "react-icons/fa";
import { corePillars, specializedServices } from "@/data/services";
import { getCopy } from "@/data/i18n";
import { useLocale } from "./LocaleProvider";
import StadiumHeader from "./ui/StadiumHeader";
import Reveal from "./ui/Reveal";
import styles from "./Services.module.css";

const SECTORS = [
  { icon: FaIndustry, label: "Manufacturing & Distribution", labelId: "Manufaktur & Distribusi" },
  { icon: FaTruck, label: "Procurement & Logistics", labelId: "Procurement & Logistik" },
  { icon: FaShoppingCart, label: "Retail & E-Commerce", labelId: "Ritel & E-Commerce" },
  { icon: FaBuilding, label: "Property & Developers", labelId: "Properti & Developer" },
  { icon: FaBriefcase, label: "Professional B2B", labelId: "Jasa & B2B" },
  { icon: FaRocket, label: "SaaS & Startups", labelId: "SaaS & Startup" },
];

export default function Services({ showIntro = true }: { showIntro?: boolean }) {
  const { locale, isId } = useLocale();
  const t = getCopy(locale).services;

  return (
    <section
      id="services"
      className={`${styles.section} ${!showIntro ? styles.noIntro : ""}`.trim()}
    >
      {showIntro && (
        <StadiumHeader
          tone="dark"
          eyebrow={t.eyebrow}
          index="02 / 06"
          titlePrimary={t.titlePrimary}
          titleSecondary={t.titleSecondary}
          aside={<p>{t.aside}</p>}
        />
      )}

      <div className={styles.rail}>
        {/* Clear 3-Pillar Offers with Outcomes & Deliverables */}
        <div className={styles.pillarsGrid}>
          {corePillars.map((pillar, i) => {
            const title = isId ? pillar.titleId : pillar.title;
            const desc = isId ? pillar.descId : pillar.desc;
            const outcome = isId ? pillar.outcomeId : pillar.outcome;
            const features = isId ? pillar.featuresId : pillar.features;

            return (
              <Reveal key={pillar.id} delay={i * 0.06} className={styles.pillarCell}>
                <Link href={`/services/${pillar.id}`} className={styles.pillarCard}>
                  <div className={styles.pillarTop}>
                    <span className={styles.num}>0{i + 1}</span>
                    <span className={styles.icon}>{pillar.icon}</span>
                  </div>

                  <div className={styles.pillarBody}>
                    <h3 className={styles.pillarTitle}>{title}</h3>
                    <p className={styles.desc}>{desc}</p>
                    {outcome && (
                      <p className={styles.pillarOutcome}>
                        <strong>{isId ? "Hasil:" : "Outcome:"}</strong> {outcome}
                      </p>
                    )}
                  </div>

                  <div className={styles.pillarDeliverables}>
                    <span className={styles.deliverLabel}>{t.deliverablesLabel}</span>
                    <ul className={styles.deliverList}>
                      {features.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                  </div>

                  <div className={styles.pillarFoot}>
                    <span className={styles.pillarCta}>{t.exploreLabel}</span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>

        {/* Specialized Capabilities Directory */}
        <div className={styles.specializedWrap}>
          <div className={styles.specializedHead}>
            <span className={styles.specializedLabel}>{t.moreLabel}</span>
            <Link href="/growth" className={styles.specializedAuditLink}>
              {isId ? "Audit SEO & Konversi →" : "SEO & Conversion Audits →"}
            </Link>
          </div>
          <div className={styles.specializedGrid}>
            {specializedServices.map((s) => (
              <Link
                key={s.id}
                href={`/services/${s.id}`}
                className={styles.specLinkCard}
              >
                <span className={styles.specCardTitle}>
                  {isId ? s.titleId : s.title}
                </span>
                <span className={styles.specCardMeta} aria-hidden="true">
                  ↗
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Compact Cross-Industry Strip */}
        <div className={styles.sectorsStrip}>
          <span className={styles.sectorsLabel}>
            {isId ? "Lintas industri:" : "Industries served:"}
          </span>
          <ul className={styles.sectorsList}>
            {SECTORS.map((sec) => {
              const Icon = sec.icon;
              return (
                <li key={sec.label} className={styles.sectorPill}>
                  <Icon size={11} aria-hidden="true" />
                  <span>{isId ? sec.labelId : sec.label}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
