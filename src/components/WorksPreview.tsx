"use client";

import { useState } from "react";
import {
  FaArrowRight,
  FaCheck,
  FaFileInvoiceDollar,
  FaGlobeAsia,
  FaShoppingCart,
  FaWhatsapp,
} from "@/components/ui/Icons";
import { solutions } from "@/data/solutions";
import { getWhatsAppHref } from "@/data/site";
import { getCopy } from "@/data/i18n";
import { useLocale } from "./LocaleProvider";
import StadiumHeader from "./ui/StadiumHeader";
import Button from "./ui/Button";
import styles from "./WorksPreview.module.css";

const TAB_ICONS = [FaFileInvoiceDollar, FaShoppingCart, FaGlobeAsia];

const SOLUTIONS_ID = [
  {
    category: "Otomasi B2B & Keuangan",
    tabTitle: "Otomasi & AI OCR",
    title: "Procurement otomatis, AI OCR, dan approval berjenjang",
    summary:
      "Platform internal custom untuk mengganti spreadsheet manual dengan ekstraksi invoice AI, alur persetujuan terstruktur, dan visibilitas anggaran real-time.",
    problem:
      "Input invoice manual berulang, persetujuan tersebar di grup chat dan email, serta pencairan vendor lambat yang rawan salah hitung.",
    outcome:
      "Siklus keuangan lebih cepat, jejak persetujuan siap audit untuk manajemen, dan tim operasional bebas dari entri data manual.",
    highlights: [
      { value: "AI OCR", label: "Ekstraksi faktur otomatis" },
      { value: "Berjenjang", label: "Routing persetujuan fleksibel" },
      { value: "Siap audit", label: "Jejak kepatuhan rapi" },
    ],
    features: [
      "Ekstraksi invoice & PO AI OCR",
      "Approval berjenjang (multi-tier)",
      "Sinkronisasi payment gateway",
      "Hak akses per peran (RBAC)",
      "Laporan keuangan real-time",
    ],
  },
  {
    category: "E-Commerce & Marketplace",
    tabTitle: "E-Commerce & Katalog",
    title: "E-commerce cepat, katalog B2B, dan checkout mobile-first",
    summary:
      "Toko online custom, portal pemesanan distributor, dan marketplace dua sisi yang dirancang cepat di Google dan ringkas untuk pembeli mobile.",
    problem:
      "Katalog mobile lambat, filter produk kaku, dan alur checkout rumit yang diam-diam menurunkan jumlah pesanan.",
    outcome:
      "Pencarian produk lebih responsif, jangkauan SEO organik lebih luas di halaman katalog, dan konversi pesanan mobile meningkat.",
    highlights: [
      { value: "Siap SEO", label: "Halaman katalog terindeks" },
      { value: "Mobile-first", label: "Checkout responsif cepat" },
      { value: "Multi-peran", label: "Pembeli, penjual & admin" },
    ],
    features: [
      "Filter katalog cepat",
      "Integrasi checkout & pembayaran",
      "Schema SEO halaman produk",
      "Portal agen & reseller",
      "Notifikasi order via WhatsApp",
    ],
  },
  {
    category: "Website Korporat & SEO",
    tabTitle: "Web Bisnis & Dashboard",
    title: "Website korporat cepat dan dashboard KPI operasional",
    summary:
      "Website bisnis yang dioptimalkan untuk SEO teknis guna menarik prospek berkualitas, dipadukan dengan dashboard untuk memantau KPI tim dan penjualan.",
    problem:
      "Website lama lambat dan menyulitkan tim marketing, sementara data prospek dan KPI terjebak di berbagai file spreadsheet.",
    outcome:
      "Visibilitas Google lebih kuat, pelacakan prospek GA4 & WhatsApp terukur, serta pantauan operasional terpusat.",
    highlights: [
      { value: "SEO teknis", label: "Fondasi built-in" },
      { value: "95+", label: "Standar Lighthouse" },
      { value: "KPI live", label: "Dashboard eksekutif terpadu" },
    ],
    features: [
      "SEO teknis & JSON-LD schema",
      "CMS praktis untuk tim marketing",
      "Dashboard KPI & Kanban",
      "Pelacakan GA4, GTM & WhatsApp",
      "100% kepemilikan source code",
    ],
  },
];

export default function WorksPreview() {
  const { locale, isId } = useLocale();
  const t = getCopy(locale).work;
  const [activeIdx, setActiveIdx] = useState(0);

  const base = solutions[activeIdx];
  const idCopy = SOLUTIONS_ID[activeIdx];
  const category = isId ? idCopy.category : base.category;
  const title = isId ? idCopy.title : base.title;
  const summary = isId ? idCopy.summary : base.summary;
  const problem = isId ? idCopy.problem : base.problem;
  const outcome = isId ? idCopy.outcome : base.outcome;
  const highlights = isId ? idCopy.highlights : base.highlights;
  const features = isId ? idCopy.features : base.features;
  const tabTitle = isId ? idCopy.tabTitle : base.tabTitle;

  const waHref = getWhatsAppHref(
    isId
      ? `Halo CoreDigital, saya ingin diskusi solusi ${tabTitle} untuk bisnis kami.`
      : `Hi CoreDigital, I'd like to discuss a ${tabTitle} solution for our business.`
  );

  return (
    <section id="work" className={styles.section}>
      <StadiumHeader
        eyebrow={isId ? "Cetak biru solusi" : "Solution blueprints"}
        index="1 / 5"
        titlePrimary={t.titlePrimary}
        titleSecondary={t.titleSecondary}
        aside={
          <div className={styles.headerAside}>
            <p>{t.aside}</p>
            <Button href="/works" variant="ghost" className={styles.allBtn}>
              <span>{t.allBtn}</span>
              <FaArrowRight size={14} aria-hidden="true" />
            </Button>
          </div>
        }
      />

      <div className={styles.rail}>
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
                className={`${styles.tab} ${isActive ? styles.tabActive : ""}`.trim()}
                onClick={() => setActiveIdx(i)}
              >
                <span className={`${styles.tabIcon} ${isActive ? styles.tabIconActive : ""}`.trim()}>
                  <TabIcon size={16} aria-hidden="true" />
                </span>
                <div className={styles.tabText}>
                  <span className={styles.tabSector}>
                    {i + 1} · {itemCat}
                  </span>
                  <span className={styles.tabName}>{itemTitle}</span>
                </div>
              </button>
            );
          })}
        </div>

        <div className={styles.showcaseShell}>
          <div key={base.id} className={`${styles.showcase} panelEnter`}>
              {/* Left: Architectural Specification Sheet */}
              <div className={styles.specSide}>
                <div className={styles.specHead}>
                  <span className={styles.specCoord}>
                    {isId ? `Spesifikasi ${activeIdx + 1}` : `Specification ${activeIdx + 1}`}
                  </span>
                  <span className={styles.specTag}>{category}</span>
                </div>

                <dl className={styles.highlightsGrid}>
                  {highlights.map((h) => (
                    <div key={h.label} className={styles.highlightCell}>
                      <dd>{h.value}</dd>
                      <dt>{h.label}</dt>
                    </div>
                  ))}
                </dl>

                <div className={styles.modulesBlock}>
                  <span className={styles.modulesLabel}>
                    {isId ? "Modul inti" : "Core modules"}
                  </span>
                  <ul className={styles.featureList}>
                    {features.map((f) => (
                      <li key={f}>
                        <FaCheck size={14} aria-hidden="true" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right: Editorial Problem -> Outcome Breakdown */}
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
                    <span>{isId ? "Pelajari solusi" : "Explore solution"}</span>
                    <FaArrowRight size={14} aria-hidden="true" />
                  </Button>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-ghost"
                  >
                    <FaWhatsapp size={16} aria-hidden="true" />
                    {isId ? "Tanya di WhatsApp" : "Ask on WhatsApp"}
                  </a>
                </div>
              </div>
            </div>
        </div>
      </div>
    </section>
  );
}
