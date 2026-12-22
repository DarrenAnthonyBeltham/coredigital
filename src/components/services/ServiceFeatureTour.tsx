"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FaCheckCircle,
  FaArrowRight,
  FaWhatsapp,
  FaBolt,
  FaShieldAlt,
  FaSyncAlt,
  FaChartLine,
} from "react-icons/fa";
import type { FeatureStory } from "@/data/serviceStories";
import type { ServiceVisualKind } from "../three/ServiceHero3D";
import { FeatureMockupVisual } from "./ServiceStoryVisuals";
import styles from "./ServiceFeatureTour.module.css";

const EASE = [0.22, 1, 0.36, 1] as const;
const ICONS = [FaBolt, FaSyncAlt, FaShieldAlt, FaChartLine];

export default function ServiceFeatureTour({
  kind,
  features,
  deliverables,
  waHref,
}: {
  kind: ServiceVisualKind;
  features: FeatureStory[];
  deliverables: string[];
  waHref: string;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % features.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [paused, features.length]);

  const active = features[activeIdx];

  return (
    <div
      className={styles.wrap}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Left Interactive Module Selector */}
      <div className={styles.list} role="tablist" aria-label="Key features and modules">
        {features.map((f, i) => {
          const Icon = ICONS[i % ICONS.length];
          const isOpen = i === activeIdx;
          return (
            <button
              key={f.title}
              type="button"
              role="tab"
              aria-selected={isOpen}
              className={`${styles.item} ${isOpen ? styles.itemActive : ""}`.trim()}
              onClick={() => {
                setActiveIdx(i);
                setPaused(true);
              }}
            >
              <div className={styles.itemHead}>
                <span className={`${styles.itemIcon} ${isOpen ? styles.itemIconActive : ""}`.trim()}>
                  <Icon size={14} aria-hidden="true" />
                </span>
                <span className={styles.itemNum}>0{i + 1}</span>
                <strong className={styles.itemTitle}>{f.title}</strong>
              </div>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: EASE }}
                    className={styles.itemBodyWrap}
                  >
                    <p className={styles.itemBody}>{f.benefit}</p>
                    <div className={styles.itemMeta}>
                      <span className={styles.metaCheck}>
                        <FaCheckCircle size={11} aria-hidden="true" />
                        Adaptable to your business workflow
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {isOpen && (
                <motion.span
                  key={`${activeIdx}-${paused ? "p" : "r"}`}
                  className={styles.progress}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: paused ? 0.25 : 5.2, ease: "linear" }}
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}

        <a href={waHref} target="_blank" rel="noreferrer" className={styles.waBar}>
          <FaWhatsapp size={16} aria-hidden="true" />
          <span>Discuss modules for your business</span>
          <FaArrowRight size={11} aria-hidden="true" />
        </a>
      </div>

      {/* Right Live Preview Stage */}
      <div className={styles.stageShell}>
        <div className={styles.stageTop}>
          <div className={styles.dots} aria-hidden="true">
            <i /> <i /> <i />
          </div>
          <span className={styles.stageLabel}>
            MODULE 0{activeIdx + 1} · {active.title.toUpperCase()}
          </span>
          <span className={styles.liveTag}>
            <i /> Preview
          </span>
        </div>

        <div className={styles.stageCanvas}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${kind}-${activeIdx}`}
              initial={{ opacity: 0, y: 14, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.985 }}
              transition={{ duration: 0.32, ease: EASE }}
              className={styles.previewWrap}
            >
              <FeatureMockupVisual kind={kind} index={activeIdx} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Deliverable Strip inside the stage */}
        <div className={styles.stageFoot}>
          <span className={styles.footTag}>Included:</span>
          <div className={styles.footChips}>
            {deliverables.map((d) => (
              <span key={d}>
                <FaCheckCircle size={10} aria-hidden="true" />
                {d}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
