"use client";

import { FaWhatsapp, FaCalendarAlt } from "react-icons/fa";
import { getWhatsAppHref, site } from "@/data/site";
import { copy, type Locale } from "@/data/i18n";
import { scrollToSectionId } from "@/lib/scrollToSection";
import HeroServiceStage from "./hero/HeroServiceStage";
import Button from "./ui/Button";
import styles from "./Hero.module.css";

export default function Hero({ locale = "id" }: { locale?: Locale }) {
  const t = copy[locale].hero;
  const waHref = getWhatsAppHref(
    locale === "id"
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
              <span className="eyebrow rise" style={{ animationDelay: "0.04s" }}>
                {t.eyebrow}
              </span>

              <h1 className={`${styles.title} rise`} style={{ animationDelay: "0.1s" }}>
                {t.headlineLine1}{" "}
                <span className={styles.accent}>{t.headlineAccent}</span>{" "}
                {t.headlineLine2}
              </h1>

              <p className={`${styles.lead} rise`} style={{ animationDelay: "0.16s" }}>
                {t.lead}
              </p>

              <div className={`${styles.actions} rise`} style={{ animationDelay: "0.22s" }}>
                <Button href="/contact">
                  {t.primaryCta}
                  <span aria-hidden="true">→</span>
                </Button>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost"
                >
                  <FaWhatsapp size={17} aria-hidden="true" />
                  {t.whatsappCta}
                </a>
              </div>

              <div className={`${styles.subActions} rise`} style={{ animationDelay: "0.26s" }}>
                <a
                  href={site.bookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.callLink}
                >
                  <FaCalendarAlt size={12} aria-hidden="true" />
                  {t.callCta} →
                </a>
                <span className={styles.status}>
                  <span className={styles.pulse} aria-hidden="true" />
                  {t.status}
                </span>
              </div>
            </div>

            {/* Flush hairline system.overview strip */}
            <aside className={`${styles.specPanel} rise`} style={{ animationDelay: "0.32s" }}>
              <div className={styles.specHead}>
                <span className={styles.dots} aria-hidden="true">
                  <i /> <i /> <i />
                </span>
                <span>system.overview</span>
              </div>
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

          {/* Right: Live Animated Service Capabilities Stage */}
          <div className={styles.visualCol}>
            <div className={styles.stageWrap}>
              <HeroServiceStage locale={locale} />
            </div>

            <div className={styles.visualFoot}>
              <span className={styles.visualNote}>
                {locale === "id"
                  ? "Web & SEO · Otomasi AI · E-Commerce Konversi"
                  : "Web & SEO · AI Automation · Conversion E-Commerce"}
              </span>
              <button
                type="button"
                className={styles.briefLink}
                style={{ border: 0, background: "transparent", padding: 0 }}
                onClick={() => scrollToSectionId("showcase")}
              >
                {locale === "id" ? "Lihat demo interaktif" : "See live demos"}
                <span aria-hidden="true">↓</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
