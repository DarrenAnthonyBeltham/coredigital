"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  FaCheckCircle,
  FaGithub,
  FaCloud,
  FaGlobe,
  FaSearch,
  FaWhatsapp,
  FaArrowRight,
  FaTimes,
  FaLockOpen,
} from "react-icons/fa";
import styles from "./GrowthStoryVisual.module.css";

export type StoryChapterKey = "ownership" | "seo" | "direct" | "scale";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function GrowthStoryVisual({
  chapter,
}: {
  chapter: StoryChapterKey;
}) {
  return (
    <div className={styles.stage}>
      <div className={styles.gridBg} aria-hidden="true" />

      <AnimatePresence mode="wait" initial={false}>
        {chapter === "ownership" && (
          <motion.div
            key="ownership"
            className={styles.panel}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.32, ease: EASE }}
          >
            <div className={styles.head}>
              <span className={styles.headBadge}>
                <FaLockOpen size={11} aria-hidden="true" />
                FULL ASSET OWNERSHIP
              </span>
              <span className={styles.pillGreen}>0% Lock-in</span>
            </div>

            <div className={styles.transferList}>
              {[
                { icon: FaGithub, name: "Git Repository", sub: "Full source code & history" },
                { icon: FaCloud, name: "Cloud & Database", sub: "Under your company billing" },
                { icon: FaGlobe, name: "Domain & DNS", sub: "Full admin control" },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.name}
                    className={styles.transferRow}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.09, duration: 0.3, ease: EASE }}
                  >
                    <span className={styles.rowIcon}>
                      <Icon size={16} aria-hidden="true" />
                    </span>
                    <div className={styles.rowMeta}>
                      <strong>{item.name}</strong>
                      <small>{item.sub}</small>
                    </div>
                    <span className={styles.ownerArrow} aria-hidden="true">
                      <FaArrowRight size={10} />
                    </span>
                    <span className={styles.ownedBadge}>
                      <FaCheckCircle size={11} aria-hidden="true" />
                      Yours
                    </span>
                  </motion.div>
                );
              })}
            </div>

            <div className={styles.footerNote}>
              No recurring hostage fees to access your own source code.
            </div>
          </motion.div>
        )}

        {chapter === "seo" && (
          <motion.div
            key="seo"
            className={styles.panel}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.32, ease: EASE }}
          >
            <div className={styles.head}>
              <span className={styles.headBadge}>
                <FaSearch size={10} aria-hidden="true" />
                GOOGLE SEARCH PREVIEW
              </span>
              <span className={styles.pillGreen}>Top Rank Ready</span>
            </div>

            {/* Literal Google Search Snippet Mockup */}
            <div className={styles.serpCard}>
              <div className={styles.serpUrl}>
                <span className={styles.serpFav}>CD</span>
                <span>yourcompany.com › services › web-platforms</span>
              </div>
              <strong className={styles.serpTitle}>
                Custom Web Platforms & Automation Studio · Jakarta & SEA
              </strong>
              <p className={styles.serpDesc}>
                Fast, SEO-ready web platforms and custom automation without agency bloat. 100% code ownership.
              </p>
              <div className={styles.serpChips}>
                <span>Schema JSON-LD ✓</span>
                <span>Auto Sitemap ✓</span>
                <span>Mobile-First ✓</span>
              </div>
            </div>

            {/* Animated Core Web Vitals Bars */}
            <div className={styles.vitalsGrid}>
              {[
                { label: "Performance", val: "98", pct: "98%" },
                { label: "Technical SEO", val: "100", pct: "100%" },
                { label: "LCP Speed", val: "0.9s", pct: "94%" },
              ].map((m, i) => (
                <div key={m.label} className={styles.vitalItem}>
                  <div className={styles.vitalTop}>
                    <span>{m.label}</span>
                    <strong>{m.val}</strong>
                  </div>
                  <div className={styles.vitalTrack}>
                    <motion.div
                      className={styles.vitalFill}
                      initial={{ width: 0 }}
                      animate={{ width: m.pct }}
                      transition={{ delay: 0.1 + i * 0.08, duration: 0.55, ease: EASE }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {chapter === "direct" && (
          <motion.div
            key="direct"
            className={styles.panel}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.32, ease: EASE }}
          >
            <div className={styles.head}>
              <span className={styles.headBadge}>
                <FaWhatsapp size={12} aria-hidden="true" />
                DIRECT COMMUNICATION
              </span>
              <span className={styles.pillBlue}>0 Middlemen</span>
            </div>

            {/* Crossed-out slow agency relay */}
            <div className={styles.slowChain}>
              <span className={styles.chainTag}>
                <FaTimes size={9} aria-hidden="true" /> Typical Agency
              </span>
              <div className={styles.chainNodes}>
                <span>Client</span>
                <i>→</i>
                <span>Admin</span>
                <i>→</i>
                <span>PM</span>
                <i>→</i>
                <span>Dev</span>
              </div>
            </div>

            {/* Live Direct WhatsApp Chat Mockup */}
            <div className={styles.chatBox}>
              <motion.div
                className={styles.bubbleClient}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.12, duration: 0.28 }}
              >
                <small>You · 10:12</small>
                <p>
                  Can we add a 2-tier approval check before vendor payouts?
                </p>
              </motion.div>

              <motion.div
                className={styles.bubbleEngineer}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.28, duration: 0.28 }}
              >
                <small>Senior Engineer · 10:14</small>
                <p>
                  Yes — the RBAC flow is ready. Pushing the live staging preview today.
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}

        {chapter === "scale" && (
          <motion.div
            key="scale"
            className={styles.panel}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.32, ease: EASE }}
          >
            <div className={styles.head}>
              <span className={styles.headBadge}>
                <FaGlobe size={11} aria-hidden="true" />
                MULTI-MARKET READY
              </span>
              <span className={styles.pillGreen}>ID ↔ SG</span>
            </div>

            <div className={styles.marketGrid}>
              <motion.div
                className={styles.marketCard}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08, duration: 0.3 }}
              >
                <div className={styles.marketTop}>
                  <span className={styles.flagBadge}>EN</span>
                  <span className={styles.liveLabel}>LIVE</span>
                </div>
                <strong>Global · English</strong>
                <code>yourdomain.com/</code>
                <ul>
                  <li>✓ English-first copy</li>
                  <li>✓ Local SEO &amp; WhatsApp</li>
                  <li>✓ Multi-currency checkout</li>
                </ul>
              </motion.div>

              <motion.div
                className={styles.marketCard}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18, duration: 0.3 }}
              >
                <div className={styles.marketTop}>
                  <span className={styles.flagBadge}>SG</span>
                  <span className={styles.liveLabel}>READY</span>
                </div>
                <strong>Singapore &amp; SEA</strong>
                <code>yourdomain.com/sea</code>
                <ul>
                  <li>✓ Regional expansion</li>
                  <li>✓ Global SEO &amp; hreflang</li>
                  <li>✓ International USD/SGD</li>
                </ul>
              </motion.div>
            </div>

            <div className={styles.footerNote}>
              One flexible platform ready to expand across new markets.
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
