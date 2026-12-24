"use client";

import Link from "next/link";
import { FaArrowRight, FaCheck } from "@/components/ui/Icons";
import { corePillars, specializedServices } from "@/data/services";
import { getCopy } from "@/data/i18n";
import { useLocale } from "./LocaleProvider";
import StadiumHeader from "./ui/StadiumHeader";
import Reveal from "./ui/Reveal";
import styles from "./Services.module.css";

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
          index="2 / 5"
          titlePrimary={t.titlePrimary}
          titleSecondary={t.titleSecondary}
          aside={<p>{t.aside}</p>}
        />
      )}

      <div className={styles.rail}>
        <div className={styles.pillarsGrid}>
          {corePillars.map((pillar, i) => {
            const title = isId ? pillar.titleId : pillar.title;
            const desc = isId ? pillar.descId : pillar.desc;
            const outcome = isId ? pillar.outcomeId : pillar.outcome;
            const features = isId ? pillar.featuresId : pillar.features;

            return (
              <Reveal key={pillar.id} delay={i * 0.05} className={styles.pillarCell}>
                <Link href={`/services/${pillar.id}`} className={styles.pillarCard}>
                  <div className={styles.pillarTop}>
                    <span className={styles.num}>{i + 1}</span>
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
                        <li key={f}>
                          <FaCheck size={14} aria-hidden="true" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={styles.pillarFoot}>
                    <span className={styles.pillarCta}>
                      <span>{t.exploreLabel}</span>
                      <FaArrowRight size={14} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <div className={styles.specializedWrap}>
          <div className={styles.specializedHead}>
            <span className={styles.specializedLabel}>{t.moreLabel}</span>
            <Link href="/growth" className={styles.specializedAuditLink}>
              <span>{isId ? "Audit SEO & konversi" : "SEO & conversion audits"}</span>
              <FaArrowRight size={14} aria-hidden="true" />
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
                <FaArrowRight size={14} className={styles.specCardMeta} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
