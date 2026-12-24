"use client";

import { FaArrowDown, FaArrowRight, FaWhatsapp } from "@/components/ui/Icons";
import { getWhatsAppHref } from "@/data/site";
import { getCopy } from "@/data/i18n";
import { scrollToSectionId } from "@/lib/scrollToSection";
import { useLocale } from "./LocaleProvider";
import HeroServiceStage from "./hero/HeroServiceStage";
import Button from "./ui/Button";
import styles from "./Hero.module.css";

export default function Hero() {
  const { locale, isId } = useLocale();
  const t = getCopy(locale).hero;
  const waHref = getWhatsAppHref(
    isId
      ? "Halo CoreDigital, saya ingin diskusi proyek website atau otomasi untuk Q1 2027."
      : "Hi CoreDigital, I'd like to discuss a Q1 2027 web platform or automation project."
  );

  return (
    <section className={styles.hero}>
      <div className={styles.rail}>
        <div className={styles.split}>
          {/* Left Editorial Column */}
          <div className={styles.copyCol}>
            <div className={styles.copyTop}>
              <p className="eyebrow">{t.eyebrow}</p>

              <h1 className={styles.title}>
                {t.headlineLine1}{" "}
                <span className={styles.accent}>{t.headlineAccent}</span>{" "}
                {t.headlineLine2}
              </h1>

              <p className={styles.lead}>{t.lead}</p>

              <div className={styles.actions}>
                <Button href="/contact">
                  {t.primaryCta}
                  <FaArrowRight size={15} aria-hidden="true" />
                </Button>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost"
                >
                  <FaWhatsapp size={16} aria-hidden="true" />
                  {t.whatsappCta}
                </a>
              </div>
            </div>

            {/* Flush Hairline Spec Strip */}
            <aside className={styles.specPanel}>
              <dl className={styles.specGrid}>
                {t.specs.map((s) => (
                  <div key={s.label} className={styles.specCell}>
                    <dt>{s.label}</dt>
                    <dd>{s.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>

          {/* Right: Interactive Capability Workbench */}
          <div className={styles.visualCol}>
            <div className={styles.stageWrap}>
              <HeroServiceStage />
            </div>

            <div className={styles.visualFoot}>
              <span className={styles.visualNote}>{t.visualNote}</span>
              <button
                type="button"
                className={styles.briefLink}
                onClick={() => scrollToSectionId("showcase")}
              >
                <span>{t.briefLink}</span>
                <FaArrowDown size={14} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
