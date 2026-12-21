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
import { copy, type Locale } from "@/data/i18n";
import StadiumHeader from "./ui/StadiumHeader";
import Reveal from "./ui/Reveal";
import styles from "./Services.module.css";

const SECTORS = [
  { icon: FaIndustry, id: "Manufaktur & Distribusi", en: "Manufacturing & Distribution" },
  { icon: FaTruck, id: "Procurement & Logistik", en: "Procurement & Logistics" },
  { icon: FaShoppingCart, id: "Ritel & E-Commerce", en: "Retail & E-Commerce" },
  { icon: FaBuilding, id: "Properti & Developer", en: "Property & Developers" },
  { icon: FaBriefcase, id: "Jasa & B2B", en: "Professional B2B" },
  { icon: FaRocket, id: "SaaS & Startup", en: "SaaS & Startups" },
];

export default function Services({
  showIntro = true,
  locale = "id",
}: {
  showIntro?: boolean;
  locale?: Locale;
}) {
  const t = copy[locale].services;
  const isEn = locale === "en";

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
            const title = isEn ? pillar.titleEn : pillar.title;
            const desc = isEn ? pillar.descEn : pillar.desc;
            const outcome = isEn ? pillar.outcomeEn : pillar.outcome;
            const features = isEn ? pillar.featuresEn : pillar.features;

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
                        <strong>{isEn ? "Outcome:" : "Hasil:"}</strong> {outcome}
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
              {isEn ? "SEO & Conversion Audits →" : "Audit SEO & Konversi →"}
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
                  {isEn ? s.titleEn : s.title}
                </span>
                <span className={styles.specCardMeta} aria-hidden="true">
                  ↗
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Compact Cross-Industry Strip (replaces standalone 6-card Industries grid) */}
        <div className={styles.sectorsStrip}>
          <span className={styles.sectorsLabel}>
            {isEn ? "Industries served:" : "Lintas industri:"}
          </span>
          <ul className={styles.sectorsList}>
            {SECTORS.map((sec) => {
              const Icon = sec.icon;
              return (
                <li key={sec.en} className={styles.sectorPill}>
                  <Icon size={11} aria-hidden="true" />
                  <span>{isEn ? sec.en : sec.id}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
