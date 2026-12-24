"use client";

import { FaArrowRight, FaCheck, FaLock, FaWhatsapp } from "@/components/ui/Icons";
import { pricingTiers } from "@/data/pricing";
import { getWhatsAppHref } from "@/data/site";
import { getCopy } from "@/data/i18n";
import { useLocale } from "./LocaleProvider";
import StadiumHeader from "./ui/StadiumHeader";
import Reveal from "./ui/Reveal";
import Button from "./ui/Button";
import styles from "./Pricing.module.css";

export default function Pricing() {
  const { locale, isId } = useLocale();
  const t = getCopy(locale).pricing;

  return (
    <section id="pricing" className={styles.section}>
      <StadiumHeader
        eyebrow={t.eyebrow}
        index="4 / 5"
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
                delay={i * 0.05}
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
                    <FaLock size={14} aria-hidden="true" />
                    <span>{t.privateBadge}</span>
                  </span>
                  <span className={styles.priceAlt}>{t.privateSub}</span>
                </div>

                <ul className={styles.features}>
                  {feats.map((f) => (
                    <li key={f}>
                      <FaCheck size={14} aria-hidden="true" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <div className={styles.actions}>
                  <Button
                    href="/contact"
                    variant={tier.featured ? "primary" : "ghost"}
                    className={styles.btnFull}
                  >
                    <span>{isId ? tier.ctaLabelId : tier.ctaLabel}</span>
                    <FaArrowRight size={14} aria-hidden="true" />
                  </Button>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.waLink}
                  >
                    <FaWhatsapp size={16} aria-hidden="true" />
                    <span>{isId ? "Tanya di WhatsApp" : "Ask on WhatsApp"}</span>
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
