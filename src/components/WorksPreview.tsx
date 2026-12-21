"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaWhatsapp, FaRobot, FaShoppingCart, FaGlobeAsia, FaCheckCircle } from "react-icons/fa";
import { solutions } from "@/data/solutions";
import { getWhatsAppHref } from "@/data/site";
import { copy, type Locale } from "@/data/i18n";
import { FeatureMockupVisual } from "./services/ServiceStoryVisuals";
import StadiumHeader from "./ui/StadiumHeader";
import HatchedDivider from "./ui/HatchedDivider";
import Button from "./ui/Button";
import styles from "./WorksPreview.module.css";

const CYCLE_MS = 7500;
const EASE = [0.22, 1, 0.36, 1] as const;

const TAB_ICONS = [FaRobot, FaShoppingCart, FaGlobeAsia];
const MOCK_KINDS = ["automation", "commerce", "web"] as const;

export default function WorksPreview({ locale = "id" }: { locale?: Locale }) {
  const isId = locale === "id";
  const t = copy[locale].work;
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % solutions.length);
    }, CYCLE_MS);

    return () => window.clearInterval(timer);
  }, [paused]);

  const active = solutions[activeIdx];
  const features = isId ? active.featuresId : active.featuresEn;
  const mockKind = MOCK_KINDS[activeIdx] ?? "web";
  const waHref = getWhatsAppHref(
    isId
      ? `Halo CoreDigital, saya tertarik dengan solusi ${active.tabTitleId}.`
      : `Hi CoreDigital, I'd like to discuss a ${active.tabTitleEn} solution.`
  );

  return (
    <section id="work" className={styles.section}>
      <HatchedDivider />
      <StadiumHeader
        eyebrow={isId ? "Jenis Solusi & Sistem" : "Solution Blueprints"}
        index="01 / 06"
        titlePrimary={isId ? "Sistem yang kami bangun" : "Systems we build"}
        titleSecondary={isId ? "untuk mendorong bisnis." : "to scale your business."}
        aside={
          <div className={styles.headerAside}>
            <p>
              {isId
                ? "Setiap solusi dirancang custom, SEO-ready, dan disesuaikan dengan alur operasional perusahaan Anda — bukan template kaku."
                : "Every solution is custom-engineered, SEO-ready, and mapped to your real operations — never rigid templates."}
            </p>
            <Button href="/services" variant="ghost" className={styles.allBtn}>
              {isId ? "Lihat semua layanan →" : "Explore all services →"}
            </Button>
          </div>
        }
      />

      <div
        className={styles.rail}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Polished Icon Tab Bar */}
        <div className={styles.tabs} role="tablist" aria-label={isId ? "Jenis solusi" : "Solution types"}>
          {solutions.map((item, i) => {
            const isActive = i === activeIdx;
            const TabIcon = TAB_ICONS[i % TAB_ICONS.length];
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`${styles.tab} ${isActive ? styles.tabActive : ""}`}
                onClick={() => {
                  setActiveIdx(i);
                  setPaused(true);
                }}
              >
                <div className={styles.tabRow}>
                  <span className={`${styles.tabIcon} ${isActive ? styles.tabIconActive : ""}`.trim()}>
                    <TabIcon size={16} aria-hidden="true" />
                  </span>
                  <div className={styles.tabText}>
                    <span className={styles.tabSector}>
                      0{i + 1} · {isId ? item.categoryId : item.categoryEn}
                    </span>
                    <span className={styles.tabName}>
                      {isId ? item.tabTitleId : item.tabTitleEn}
                    </span>
                  </div>
                </div>
                {isActive && (
                  <motion.span
                    key={`${activeIdx}-${paused ? "p" : "r"}`}
                    className={styles.progress}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: paused ? 0.25 : CYCLE_MS / 1000,
                      ease: "linear",
                    }}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Silky Smooth Animated Solution Showcase */}
        <div className={styles.showcaseShell}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${active.id}-${locale}`}
              className={styles.showcase}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.34, ease: EASE }}
            >
              {/* Left: Bespoke Product UI Mockup Preview */}
              <div className={styles.visualSide}>
                <div className={styles.mockupHolder}>
                  <FeatureMockupVisual kind={mockKind} index={0} />
                </div>
                <ul className={styles.featureStrip}>
                  {features.slice(0, 4).map((f) => (
                    <li key={f}>
                      <FaCheckCircle size={11} aria-hidden="true" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right: Copy & Business Outcome */}
              <div className={styles.copySide}>
                <span className="eyebrow">
                  {isId ? active.categoryId : active.categoryEn}
                </span>
                <h3 className={styles.projectTitle}>
                  {isId ? active.titleId : active.titleEn}
                </h3>
                <p className={styles.projectSummary}>
                  {isId ? active.summaryId : active.summaryEn}
                </p>

                <div className={styles.detailGrid}>
                  <div className={styles.detailBox}>
                    <span className={styles.detailLabel}>{t.constraintLabel}</span>
                    <p>{isId ? active.problemId : active.problemEn}</p>
                  </div>
                  <div className={styles.detailBox}>
                    <span className={styles.detailLabel}>{t.outcomeLabel}</span>
                    <p>{isId ? active.outcomeId : active.outcomeEn}</p>
                  </div>
                </div>

                <div className={styles.copyActions}>
                  <Button href={active.href} variant="primary">
                    {isId ? "Lihat detail solusi →" : "Explore solution →"}
                  </Button>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-ghost"
                  >
                    <FaWhatsapp size={16} aria-hidden="true" />
                    {isId ? "Konsultasi WhatsApp" : "Ask on WhatsApp"}
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
