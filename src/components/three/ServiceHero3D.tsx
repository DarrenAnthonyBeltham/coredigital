"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaCheck, FaLock, FaSearch } from "react-icons/fa";
import { useLocale } from "@/components/LocaleProvider";
import styles from "./ServiceHero3D.module.css";

export type ServiceVisualKind = "web" | "automation" | "commerce";

export function getServiceVisualKind(slug: string): ServiceVisualKind {
  if (slug === "ai-automation" || slug === "process-automation") return "automation";
  if (
    slug === "ecommerce-conversion" ||
    slug === "dashboards-ui" ||
    slug === "full-stack-apps" ||
    slug === "backend-apis"
  ) {
    return "commerce";
  }
  return "web";
}

export default function ServiceHero3D({ kind = "web" }: { kind?: ServiceVisualKind }) {
  const { isId } = useLocale();
  const [activeStep, setActiveStep] = useState(2);

  useEffect(() => {
    if (kind !== "automation") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setActiveStep((s) => (s + 1) % 3);
    }, 2600);
    return () => window.clearInterval(id);
  }, [kind]);

  if (kind === "automation") {
    const steps = isId
      ? ["Faktur dipindai", "Cocok PO #4492", "Siap dicairkan"]
      : ["Invoice captured", "Matched PO #4492", "Ready for payout"];

    return (
      <div className={styles.frame} aria-label="Invoice approval automation preview">
        <div className={styles.window}>
          <div className={styles.winHeader}>
            <div>
              <span className={styles.winEyebrow}>INV-2027-084</span>
              <h3 className={styles.winTitle}>PT Sinar Logistik</h3>
            </div>
            <span className={styles.statusPill}>
              {activeStep === 2
                ? isId
                  ? "Disetujui"
                  : "Approved"
                : isId
                  ? "Diproses"
                  : "Processing"}
            </span>
          </div>

          <div className={styles.divider} />

          <dl className={styles.ledger}>
            <div className={styles.ledgerRow}>
              <dt>{isId ? "Nomor Faktur" : "Reference"}</dt>
              <dd>INV-2027-084 · PO #4492</dd>
            </div>
            <div className={styles.ledgerRow}>
              <dt>{isId ? "Subtotal" : "Subtotal"}</dt>
              <dd>Rp 16.621.622</dd>
            </div>
            <div className={styles.ledgerRow}>
              <dt>{isId ? "PPN (11%)" : "Tax (11%)"}</dt>
              <dd>Rp 1.828.378</dd>
            </div>
            <div className={`${styles.ledgerRow} ${styles.ledgerTotal}`}>
              <dt>{isId ? "Total Tagihan" : "Total Due"}</dt>
              <dd>Rp 18.450.000</dd>
            </div>
          </dl>

          <div className={styles.divider} />

          {/* Calm 3-Step Approval Timeline */}
          <div className={styles.stepper}>
            <div className={styles.stepTrack} aria-hidden="true">
              <motion.div
                className={styles.stepFill}
                animate={{ scaleX: activeStep === 0 ? 0.12 : activeStep === 1 ? 0.52 : 1 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            <div className={styles.stepLabels}>
              {steps.map((label, i) => {
                const done = i <= activeStep;
                return (
                  <div
                    key={label}
                    className={`${styles.stepItem} ${done ? styles.stepDone : ""}`.trim()}
                  >
                    <span className={styles.stepDot}>
                      {done && <FaCheck size={8} aria-hidden="true" />}
                    </span>
                    <span>{label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "commerce") {
    const funnel = [
      { label: isId ? "Kunjungan katalog" : "Catalog views", count: "4,820", pct: 100 },
      { label: isId ? "Mulai checkout" : "Checkout started", count: "1,190", pct: 64 },
      { label: isId ? "Order & chat WhatsApp" : "Paid & WA orders", count: "486", pct: 38 },
    ];

    return (
      <div className={styles.frame} aria-label="E-commerce checkout and conversion preview">
        <div className={styles.window}>
          <div className={styles.winHeader}>
            <div>
              <span className={styles.winEyebrow}>
                {isId ? "RINGKASAN KONVERSI" : "CONVERSION OVERVIEW"}
              </span>
              <h3 className={styles.winTitle}>
                {isId ? "Alur Pesanan Mobile" : "Mobile Order Flow"}
              </h3>
            </div>
            <span className={styles.statusPill}>Live</span>
          </div>

          <div className={styles.divider} />

          <div className={styles.productRow}>
            <div className={styles.productThumb} aria-hidden="true" />
            <div className={styles.productInfo}>
              <strong>
                {isId ? "Katalog B2B & Checkout Cepat" : "B2B Catalog & Express Checkout"}
              </strong>
              <span>{isId ? "Mobile-first · 0.9s LCP" : "Mobile-first · 0.9s LCP"}</span>
            </div>
            <span className={styles.productPrice}>+42%</span>
          </div>

          <div className={styles.divider} />

          <div className={styles.funnelList}>
            {funnel.map((row) => (
              <div key={row.label} className={styles.funnelRow}>
                <div className={styles.funnelHead}>
                  <span>{row.label}</span>
                  <strong>{row.count}</strong>
                </div>
                <div className={styles.barTrack}>
                  <motion.span
                    className={styles.barFill}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: row.pct / 100 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.frame} aria-label="High-performance web platform and SEO preview">
      <div className={styles.window}>
        <div className={styles.browserTop}>
          <div className={styles.winDots} aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <div className={styles.addressBar}>
            <FaLock size={9} aria-hidden="true" />
            <span>{isId ? "bisnisanda.co.id" : "yourcompany.com"}</span>
          </div>
        </div>

        <div className={styles.serpBody}>
          <div className={styles.serpSource}>
            <FaSearch size={10} aria-hidden="true" />
            <span>{isId ? "Pratinjau Hasil Pencarian Google" : "Google Search Preview"}</span>
          </div>
          <h3 className={styles.serpLink}>
            {isId
              ? "Solusi Web Custom & Otomasi Bisnis — Cepat di Mobile"
              : "Custom Web Platforms & Automation — Built for Speed"}
          </h3>
          <p className={styles.serpDesc}>
            {isId
              ? "Arsitektur Next.js bersih dengan metadata SEO terstruktur, sitemap otomatis, dan skor performa hijau di produksi."
              : "Clean Next.js architecture with structured SEO metadata, automatic sitemaps, and green production Core Web Vitals."}
          </p>
        </div>

        <div className={styles.divider} />

        <dl className={styles.metricsStrip}>
          <div>
            <dt>LCP</dt>
            <dd>0.9s</dd>
          </div>
          <div>
            <dt>{isId ? "Performa" : "Perf"}</dt>
            <dd>98</dd>
          </div>
          <div>
            <dt>SEO</dt>
            <dd>100</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
