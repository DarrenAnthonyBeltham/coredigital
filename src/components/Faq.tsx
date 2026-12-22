"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { faqItems } from "@/data/faq";
import { getCopy } from "@/data/i18n";
import { useLocale } from "./LocaleProvider";
import HatchedDivider from "./ui/HatchedDivider";
import StadiumHeader from "./ui/StadiumHeader";
import styles from "./Faq.module.css";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Faq() {
  const { locale, isId } = useLocale();
  const t = getCopy(locale).faq;
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className={styles.section}>
      <HatchedDivider />
      <StadiumHeader
        eyebrow={t.eyebrow}
        index="05 / 06"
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
                  <span className={styles.num}>0{i + 1}</span>
                  <span className={styles.qText}>{isId ? item.qId : item.q}</span>
                  <motion.span
                    className={`${styles.plus} ${isOpen ? styles.plusOpen : ""}`.trim()}
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.25, ease: EASE }}
                    aria-hidden="true"
                  >
                    +
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: EASE }}
                      className={styles.answerWrap}
                    >
                      <div className={styles.answer}>
                        <p>{isId ? item.aId : item.a}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
