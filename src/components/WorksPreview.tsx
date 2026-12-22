"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaWhatsapp, FaRobot, FaShoppingCart, FaGlobeAsia, FaCheckCircle } from "react-icons/fa";
import { solutions } from "@/data/solutions";
import { getWhatsAppHref } from "@/data/site";
import { getCopy } from "@/data/i18n";
import { useLocale } from "./LocaleProvider";
import { FeatureMockupVisual } from "./services/ServiceStoryVisuals";
import StadiumHeader from "./ui/StadiumHeader";
import Button from "./ui/Button";
import styles from "./WorksPreview.module.css";

const CYCLE_MS = 7500;
const EASE = [0.22, 1, 0.36, 1] as const;

const TAB_ICONS = [FaRobot, FaShoppingCart, FaGlobeAsia];
const MOCK_KINDS = ["automation", "commerce", "web"] as const;

const SOLUTIONS_ID = [
  {
    category: "Otomasi B2B & Keuangan",
    tabTitle: "Otomasi & AI OCR",
    title: "Procurement Otomatis, AI OCR & Approval Berjenjang",
    summary:
      "Platform internal custom untuk bisnis yang ingin mengganti spreadsheet manual dengan pembacaan invoice AI, alur persetujuan rapi, dan visibilitas anggaran real-time.",
    problem:
      "Input invoice manual berulang, persetujuan tersebar di grup chat dan email, serta pencairan vendor lambat yang rawan salah hitung.",
    outcome:
      "Siklus keuangan lebih cepat, jejak persetujuan siap audit untuk manajemen, dan tim operasional bebas dari entri data manual.",
    features: [
      "Ekstraksi Invoice & PO AI OCR",
      "Approval Berjenjang (Multi-tier)",
      "Sinkronisasi Payment Gateway",
      "Hak Akses per Peran (RBAC)",
    ],
  },
  {
    category: "E-Commerce & Marketplace",
    tabTitle: "E-Commerce & Katalog",
    title: "E-Commerce Cepat, Katalog B2B & Checkout Mobile-First",
    summary:
      "Toko online custom, portal pemesanan distributor, dan marketplace dua sisi yang dirancang cepat di Google dan nyaman untuk pembeli mobile.",
    problem:
      "Katalog mobile lambat, filter produk kaku, dan alur checkout rumit yang diam-diam menurunkan jumlah pesanan.",
    outcome:
      "Pencarian produk lebih responsif, jangkauan SEO organik lebih luas di halaman katalog, dan konversi pesanan mobile meningkat.",
    features: [
      "Filter Katalog Instan",
      "Integrasi Checkout & Pembayaran",
      "Schema SEO Halaman Produk",
      "Notifikasi Order via WhatsApp",
    ],
  },
  {
    category: "Website Korporat & SEO",
    tabTitle: "Web Bisnis & Dashboard",
    title: "Website Korporat Berkecepatan Tinggi & Dashboard KPI Live",
    summary:
      "Website bisnis yang dioptimalkan untuk SEO teknis guna menarik prospek berkualitas, dipadukan dengan dashboard untuk memantau KPI tim dan penjualan.",
    problem:
      "Website lama lambat dan menyulitkan tim marketing, sementara data prospek dan KPI terjebak di berbagai file spreadsheet.",
    outcome:
      "Visibilitas Google lebih kuat, pelacakan prospek GA4 & WhatsApp terukur, serta pantauan operasional terpusat.",
    features: [
      "SEO Teknis & JSON-LD Schema",
      "CMS Mudah untuk Tim Marketing",
      "Dashboard KPI & Kanban Live",
      "100% Kepemilikan Source Code",
    ],
  },
];

export default function WorksPreview() {
  const { locale, isId } = useLocale();
  const t = getCopy(locale).work;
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

  const base = solutions[activeIdx];
  const idCopy = SOLUTIONS_ID[activeIdx];
  const category = isId ? idCopy.category : base.category;
  const title = isId ? idCopy.title : base.title;
  const summary = isId ? idCopy.summary : base.summary;
  const problem = isId ? idCopy.problem : base.problem;
  const outcome = isId ? idCopy.outcome : base.outcome;
  const features = isId ? idCopy.features : base.features;
  const tabTitle = isId ? idCopy.tabTitle : base.tabTitle;
  const mockKind = MOCK_KINDS[activeIdx] ?? "web";

  const waHref = getWhatsAppHref(
    isId
      ? `Halo CoreDigital, saya ingin diskusi solusi ${tabTitle} untuk bisnis kami.`
      : `Hi CoreDigital, I'd like to discuss a ${tabTitle} solution for our business.`
  );

  return (
    <section id="work" className={styles.section}>
      <StadiumHeader
        eyebrow={isId ? "Cetak Biru Solusi" : "Solution Blueprints"}
        index="01 / 05"
        titlePrimary={isId ? "Jenis sistem yang kami bangun" : "Systems we build"}
        titleSecondary={isId ? "untuk skala operasional Anda." : "to scale operations."}
        aside={
          <div className={styles.headerAside}>
            <p>
              {isId
                ? "Setiap sistem dirancang khusus mengikuti alur kerja nyata Anda — siap SEO, cepat di mobile, dan tanpa template kaku."
                : "Every system is custom-engineered around your real workflow — SEO-ready, fast on mobile, and never rigid templates."}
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
        <div className={styles.tabs} role="tablist" aria-label="Solution blueprints">
          {solutions.map((item, i) => {
            const isActive = i === activeIdx;
            const TabIcon = TAB_ICONS[i % TAB_ICONS.length];
            const itemCat = isId ? SOLUTIONS_ID[i].category : item.category;
            const itemTitle = isId ? SOLUTIONS_ID[i].tabTitle : item.tabTitle;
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
                      0{i + 1} · {itemCat}
                    </span>
                    <span className={styles.tabName}>{itemTitle}</span>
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

        <div className={styles.showcaseShell}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={base.id}
              className={styles.showcase}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: EASE }}
            >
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

              <div className={styles.copySide}>
                <span className="eyebrow">{category}</span>
                <h3 className={styles.projectTitle}>{title}</h3>
                <p className={styles.projectSummary}>{summary}</p>

                <div className={styles.detailGrid}>
                  <div className={styles.detailBox}>
                    <span className={styles.detailLabel}>{t.constraintLabel}</span>
                    <p>{problem}</p>
                  </div>
                  <div className={styles.detailBox}>
                    <span className={styles.detailLabel}>{t.outcomeLabel}</span>
                    <p>{outcome}</p>
                  </div>
                </div>

                <div className={styles.copyActions}>
                  <Button href={base.href} variant="primary">
                    {isId ? "Pelajari solusi →" : "Explore solution →"}
                  </Button>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-ghost"
                  >
                    <FaWhatsapp size={16} aria-hidden="true" />
                    {isId ? "Tanya via WhatsApp" : "Ask on WhatsApp"}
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
