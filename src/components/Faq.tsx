"use client";

import { useState } from "react";
import { faqItems } from "@/data/faq";
import { getCopy } from "@/data/i18n";
import { useLocale } from "./LocaleProvider";
import StadiumHeader from "./ui/StadiumHeader";
import styles from "./Faq.module.css";

export default function Faq() {
  const { locale, isId } = useLocale();
  const t = getCopy(locale).faq;
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className={styles.section}>
      <StadiumHeader
        eyebrow={t.eyebrow}
        index="5 / 5"
        titlePrimary={t.titlePrimary}
        titleSecondary={t.titleSecondary}
        aside={<p>{t.aside}</p>}
      />

      <div className={styles.rail}>
        <div className={styles.list}>
          {faqItems.map((item, i) => {
            const isOpen = openIdx === i;
            const panelId = `faq-panel-${i}`;
            const btnId = `faq-btn-${i}`;

            return (
              <div
                key={item.q}
                className={`${styles.item} ${isOpen ? styles.itemOpen : ""}`.trim()}
              >
                <button
                  id={btnId}
                  type="button"
                  className={styles.question}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIdx(isOpen ? null : i)}
                >
                  <span className={styles.num}>{i + 1}</span>
                  <span className={styles.qText}>{isId ? item.qId : item.q}</span>
                  <span
                    className={`${styles.plus} ${isOpen ? styles.plusOpen : ""}`.trim()}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  aria-hidden={!isOpen}
                  className={`${styles.answerWrap} ${isOpen ? styles.answerOpen : ""}`.trim()}
                >
                  <div className={styles.answerInner}>
                    <div className={styles.answer}>
                      <p>{isId ? item.aId : item.a}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
