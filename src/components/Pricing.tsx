"use client";

import { FaWhatsapp, FaLock } from "react-icons/fa";
import { pricingTiers } from "@/data/pricing";
import { getWhatsAppHref } from "@/data/site";
import { getCopy } from "@/data/i18n";
import { useLocale } from "./LocaleProvider";
import HatchedDivider from "./ui/HatchedDivider";
import StadiumHeader from "./ui/StadiumHeader";
import Reveal from "./ui/Reveal";
import Button from "./ui/Button";
import styles from "./Pricing.module.css";

export default function Pricing() {
  const { locale, isId } = useLocale();
  const t = getCopy(locale).pricing;

  return (
    <section id="pricing" className={styles.section}>
      <HatchedDivider />
      <StadiumHeader
        eyebrow={t.eyebrow}
        index="04 / 06"
        titlePrimary={t.titlePrimary}
        titleSecondary={t.titleSecondary}
        aside={<p>{t.aside}</p>}
      />

      <div className={styles.rail}>
        <div className={styles.grid}>
          {pricingTiers.map((tier, i) => {
            const waHref = getWhatsAppHref(isId ? tier.whatsappMsgId : tier.whatsappMsg);
            const feats = isId ? tier.featuresId : tier.features;
            return (
              <Reveal
                key={tier.id}
                delay={i * 0.06}
                className={`${styles.card} ${tier.featured ? styles.featured : ""}`.trim()}
              >
                <div className={styles.top}>
                  <span className={`${styles.tag} ${tier.featured ? styles.tagFeatured : ""}`.trim()}>
                    {isId ? tier.tagId : tier.tag}
                  </span>
                </div>

                <h3 className={styles.name}>{isId ? tier.nameId : tier.name}</h3>
                <p className={styles.ideal}>{isId ? tier.idealForId : tier.idealFor}</p>

                <div className={styles.priceBox}>
                  <span className={styles.period}>
                    <FaLock size={10} aria-hidden="true" style={{ display: "inline", marginRight: "0.35rem" }} />
                    {t.privateBadge}
                  </span>
                  <span className={styles.priceAlt}>{t.privateSub}</span>
                </div>

                <ul className={styles.features}>
                  {feats.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>

                <div className={styles.actions}>
                  <Button
                    href="/contact"
                    variant={tier.featured ? "primary" : "ghost"}
                    className={styles.btnFull}
                  >
                    {isId ? tier.ctaLabelId : tier.ctaLabel} →
                  </Button>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.waLink}
                  >
                    <FaWhatsapp size={14} aria-hidden="true" />
                    {isId ? "Tanya via WhatsApp" : "Ask on WhatsApp"}
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>

        <p className={styles.note}>{t.note}</p>
      </div>
    </section>
  );
}
