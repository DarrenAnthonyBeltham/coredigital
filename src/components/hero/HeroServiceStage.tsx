"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FaGlobeAsia,
  FaRobot,
  FaShoppingCart,
  FaCheckCircle,
  FaArrowRight,
  FaFileInvoiceDollar,
  FaWhatsapp,
  FaSearch,
} from "react-icons/fa";
import { useLocale } from "../LocaleProvider";
import styles from "./HeroServiceStage.module.css";

interface StageSlide {
  id: string;
  slug: string;
  tab: string;
  tabId: string;
  tag: string;
  tagId: string;
  title: string;
  titleId: string;
  metricLabel: string;
  metricLabelId: string;
  metricValue: string;
  metricValueId: string;
  icon: typeof FaGlobeAsia;
}

const SLIDES: StageSlide[] = [
  {
    id: "web",
    slug: "web-platforms",
    tab: "Web & SEO",
    tabId: "Web & SEO",
    tag: "NEXT.JS WEB PLATFORM",
    tagId: "PLATFORM WEB NEXT.JS",
    title: "Fast on Google, built to rank & convert",
    titleId: "Cepat di Google, siap konversi ID · EN",
    metricLabel: "Lighthouse Perf",
    metricLabelId: "Lighthouse Perf",
    metricValue: "98",
    metricValueId: "98",
    icon: FaGlobeAsia,
  },
  {
    id: "ai",
    slug: "ai-automation",
    tab: "AI Automation",
    tabId: "Otomasi AI",
    tag: "AI OCR & APPROVALS",
    tagId: "OCR INVOICE & APPROVAL",
    title: "Scan invoices & approve without Excel",
    titleId: "Scan faktur & approval tanpa input manual",
    metricLabel: "Extraction",
    metricLabelId: "Ekstraksi Data",
    metricValue: "Auto",
    metricValueId: "Otomatis",
    icon: FaRobot,
  },
  {
    id: "ecom",
    slug: "ecommerce-conversion",
    tab: "E-Commerce",
    tabId: "E-Commerce",
    tag: "CATALOG & CHECKOUT",
    tagId: "KATALOG & KONVERSI",
    title: "Fast mobile checkout & WA orders",
    titleId: "Checkout mobile ringkas & order ke WA",
    metricLabel: "Mobile LCP",
    metricLabelId: "LCP Mobile",
    metricValue: "0.9s",
    metricValueId: "0.9s",
    icon: FaShoppingCart,
  },
];

export default function HeroServiceStage() {
  const { isId } = useLocale();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
    }, 4800);
    return () => window.clearInterval(id);
  }, [paused]);

  const current = SLIDES[active];

  return (
    <div
      className={styles.stage}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className={styles.ambient} aria-hidden="true" />

      {/* Top Interactive Service Switcher */}
      <div
        className={styles.tabs}
        role="tablist"
        aria-label={isId ? "Layanan utama" : "Core services"}
      >
        {SLIDES.map((s, i) => {
          const Icon = s.icon;
          const isAct = i === active;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={isAct}
              onClick={() => setActive(i)}
              className={`${styles.tab} ${isAct ? styles.tabActive : ""}`.trim()}
            >
              <Icon size={12} aria-hidden="true" />
              <span>{isId ? s.tabId : s.tab}</span>
              {isAct && (
                <motion.span
                  key={`${s.id}-${paused ? "p" : "r"}`}
                  className={styles.progress}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: paused ? 0.45 : 1 }}
                  transition={{ duration: paused ? 0.25 : 4.8, ease: "linear" }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Animated Service Preview Body */}
      <div className={styles.viewport}>
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            className={styles.slide}
            initial={{ opacity: 0, y: 14, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.985 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.slideHead}>
              <div>
                <span className={styles.slideTag}>
                  {isId ? current.tagId : current.tag}
                </span>
                <h3 className={styles.slideTitle}>
                  {isId ? current.titleId : current.title}
                </h3>
              </div>
              <div className={styles.metricBadge}>
                <strong>{isId ? current.metricValueId : current.metricValue}</strong>
                <span>{isId ? current.metricLabelId : current.metricLabel}</span>
              </div>
            </div>

            {current.id === "web" && (
              <div className={styles.mockup}>
                <div className={styles.serpCard}>
                  <div className={styles.serpUrl}>
                    <FaSearch size={10} aria-hidden="true" />
                    <span>{isId ? "bisnisanda.co.id › layanan" : "yourcompany.com › solutions"}</span>
                    <em className={styles.rankChip}>#1 SEO</em>
                  </div>
                  <strong>
                    {isId
                      ? "Solusi B2B Terpercaya — Platform Cepat & Profesional"
                      : "Trusted B2B Partner — Fast, Modern Web Platform"}
                  </strong>
                  <p>
                    {isId
                      ? "Halaman terbuka seketika di ponsel dengan struktur schema JSON-LD & multi-bahasa."
                      : "Instant mobile rendering with clean JSON-LD schema & localized SEO."}
                  </p>
                </div>

                <div className={styles.vitalsRow}>
                  {[
                    { k: "LCP", v: "0.9s", pct: 92 },
                    { k: "SEO", v: "100", pct: 100 },
                    { k: "Perf", v: "98", pct: 98 },
                  ].map((m) => (
                    <div key={m.k} className={styles.vitalItem}>
                      <div className={styles.vitalTop}>
                        <span>{m.k}</span>
                        <strong>{m.v}</strong>
                      </div>
                      <div className={styles.barTrack}>
                        <motion.span
                          className={styles.barFill}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: m.pct / 100 }}
                          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {current.id === "ai" && (
              <div className={styles.mockup}>
                <div className={styles.ocrGrid}>
                  <div className={styles.pdfBox}>
                    <FaFileInvoiceDollar size={22} aria-hidden="true" />
                    <span>INV-2027-084.pdf</span>
                    <span className={styles.scanLine} aria-hidden="true" />
                  </div>
                  <div className={styles.ocrFields}>
                    <div>
                      <small>Vendor</small>
                      <strong>PT Sinar Logistik</strong>
                    </div>
                    <div>
                      <small>Total</small>
                      <strong className={styles.cyanText}>Rp 18.450.000</strong>
                    </div>
                    <div>
                      <small>Status</small>
                      <strong className={styles.greenText}>
                        {isId ? "✓ Data Valid" : "✓ Verified"}
                      </strong>
                    </div>
                  </div>
                </div>

                <div className={styles.approvalStrip}>
                  <span className={styles.appDone}>
                    <FaCheckCircle size={11} aria-hidden="true" /> Supervisor
                  </span>
                  <i aria-hidden="true">→</i>
                  <span className={styles.appDone}>
                    <FaCheckCircle size={11} aria-hidden="true" /> Finance
                  </span>
                  <i aria-hidden="true">→</i>
                  <span className={styles.appReady}>
                    {isId ? "Siap Cair" : "Approved"}
                  </span>
                </div>
              </div>
            )}

            {current.id === "ecom" && (
              <div className={styles.mockup}>
                <div className={styles.shopCard}>
                  <div className={styles.prodRow}>
                    <div className={styles.prodThumb} aria-hidden="true" />
                    <div className={styles.prodMeta}>
                      <small>{isId ? "KATALOG MOBILE-FIRST" : "MOBILE-FIRST CATALOG"}</small>
                      <strong>
                        {isId ? "Paket Produk Enterprise B2B" : "Enterprise Product Bundle"}
                      </strong>
                      <div className={styles.prodTags}>
                        <span>{isId ? "Filter Cepat" : "Fast Filter"}</span>
                        <span>{isId ? "Multi-varian" : "Variants"}</span>
                      </div>
                    </div>
                  </div>

                  <div className={styles.waOrderBar}>
                    <div className={styles.waOrderLeft}>
                      <FaWhatsapp size={15} aria-hidden="true" />
                      <span>
                        {isId
                          ? "Checkout 1-klik langsung terhubung ke tim sales"
                          : "1-click checkout synced straight to sales"}
                      </span>
                    </div>
                    <strong className={styles.orderBadge}>Live ✓</strong>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Action Footer */}
      <div className={styles.foot}>
        <span className={styles.footHint}>
          {isId
            ? "01–03 · Klik tab untuk melihat kapabilitas"
            : "01–03 · Click tabs to inspect capabilities"}
        </span>
        <Link href={`/services/${current.slug}`} className={styles.footLink}>
          {isId ? "Pelajari layanan" : "Explore service"}
          <FaArrowRight size={11} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
