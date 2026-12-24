"use client";

import Link from "next/link";
import { useState } from "react";
import {
  FaArrowRight,
  FaCheck,
  FaFileInvoiceDollar,
  FaGlobeAsia,
  FaShoppingCart,
} from "@/components/ui/Icons";
import { useLocale } from "../LocaleProvider";
import styles from "./HeroServiceStage.module.css";

interface StageSlide {
  id: "ai" | "web" | "ecom";
  slug: string;
  tab: string;
  tabId: string;
  coord: string;
  title: string;
  titleId: string;
  metricLabel: string;
  metricLabelId: string;
  metricValue: string;
  icon: typeof FaFileInvoiceDollar;
}

const SLIDES: StageSlide[] = [
  {
    id: "ai",
    slug: "ai-automation",
    tab: "AI OCR Ledger",
    tabId: "Ledger AI OCR",
    coord: "INV-2027-084",
    title: "Invoice extraction & multi-tier approval",
    titleId: "Ekstraksi faktur & approval berjenjang",
    metricLabel: "Status",
    metricLabelId: "Status",
    metricValue: "PO #4492",
    icon: FaFileInvoiceDollar,
  },
  {
    id: "web",
    slug: "web-platforms",
    tab: "Web & SEO",
    tabId: "Web & SEO",
    coord: "Next.js App Router",
    title: "Edge-cached pages & structured metadata",
    titleId: "Halaman edge-cached & metadata terstruktur",
    metricLabel: "Target LCP",
    metricLabelId: "Target LCP",
    metricValue: "<1.2s",
    icon: FaGlobeAsia,
  },
  {
    id: "ecom",
    slug: "ecommerce-conversion",
    tab: "B2B Commerce",
    tabId: "Commerce B2B",
    coord: "ORD-9041",
    title: "Mobile catalog & direct WhatsApp sync",
    titleId: "Katalog mobile & sinkron order WhatsApp",
    metricLabel: "Order rail",
    metricLabelId: "Jalur order",
    metricValue: "QRIS / VA",
    icon: FaShoppingCart,
  },
];

export default function HeroServiceStage() {
  const { isId } = useLocale();
  const [active, setActive] = useState(0);
  const current = SLIDES[active];

  return (
    <div className={styles.stage}>
      <div
        className={styles.tabs}
        role="tablist"
        aria-label={isId ? "Pratinjau kapabilitas" : "Capability previews"}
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
              <Icon size={16} aria-hidden="true" />
              <span>{isId ? s.tabId : s.tab}</span>
            </button>
          );
        })}
      </div>

      <div className={styles.viewport}>
        <div key={current.id} className={`${styles.slide} panelEnter`}>
            <div className={styles.slideHead}>
              <div>
                <span className={styles.slideCoord}>{current.coord}</span>
                <h2 className={styles.slideTitle}>
                  {isId ? current.titleId : current.title}
                </h2>
              </div>
              <div className={styles.metricReadout}>
                <strong>{current.metricValue}</strong>
                <span>{isId ? current.metricLabelId : current.metricLabel}</span>
              </div>
            </div>

            {current.id === "ai" && (
              <div className={styles.body}>
                <div className={styles.flowStrip} aria-hidden="true">
                  <span>1 · PDF Input</span>
                  <span className={styles.flowArrow}>→</span>
                  <span>2 · AI OCR</span>
                  <span className={styles.flowArrow}>→</span>
                  <span className={styles.flowOut}>{isId ? "3 · Siap bayar" : "3 · Payout queue"}</span>
                </div>
                <dl className={styles.ledger}>
                  <div className={styles.ledgerRow}>
                    <dt>{isId ? "Vendor" : "Vendor"}</dt>
                    <dd>PT Sinar Logistik</dd>
                  </div>
                  <div className={styles.ledgerRow}>
                    <dt>{isId ? "Subtotal" : "Subtotal"}</dt>
                    <dd>Rp 16.621.622</dd>
                  </div>
                  <div className={styles.ledgerRow}>
                    <dt>{isId ? "PPN (11%)" : "VAT (11%)"}</dt>
                    <dd>Rp 1.828.378</dd>
                  </div>
                  <div className={`${styles.ledgerRow} ${styles.ledgerTotal}`.trim()}>
                    <dt>{isId ? "Total tagihan" : "Total due"}</dt>
                    <dd>Rp 18.450.000</dd>
                  </div>
                </dl>

                <div className={styles.approvalRow}>
                  <span className={styles.stepDone}>
                    <FaCheck size={12} aria-hidden="true" />
                    Supervisor
                  </span>
                  <span className={styles.stepDone}>
                    <FaCheck size={12} aria-hidden="true" />
                    Finance
                  </span>
                  <span className={styles.stepNext}>
                    {isId ? "Antrean Xendit" : "Queued for Xendit"}
                  </span>
                </div>
              </div>
            )}

            {current.id === "web" && (
              <div className={styles.body}>
                <div className={styles.flowStrip} aria-hidden="true">
                  <span>1 · Next.js SSR</span>
                  <span className={styles.flowArrow}>→</span>
                  <span>2 · Schema</span>
                  <span className={styles.flowArrow}>→</span>
                  <span className={styles.flowOut}>{isId ? "3 · Indeks Google" : "3 · Search traffic"}</span>
                </div>
                <div className={styles.serpCard}>
                  <div className={styles.serpUrl}>
                    <span>{isId ? "bisnisanda.co.id / layanan" : "yourcompany.com / solutions"}</span>
                    <span className={styles.metaTag}>JSON-LD</span>
                  </div>
                  <strong>
                    {isId
                      ? "Platform Web B2B Cepat & Terstruktur"
                      : "Fast, Structured B2B Web Platform"}
                  </strong>
                  <p>
                    {isId
                      ? "Rendering SSR/ISR bersih dengan sitemap otomatis, metadata per halaman, dan pelacakan GA4."
                      : "Clean SSR/ISR delivery with automatic sitemap, per-route metadata, and GA4 event tracking."}
                  </p>
                </div>

                <dl className={styles.vitalsGrid}>
                  <div className={styles.vitalCell}>
                    <dt>LCP target</dt>
                    <dd>&lt;1.2s</dd>
                  </div>
                  <div className={styles.vitalCell}>
                    <dt>Lighthouse</dt>
                    <dd>95+</dd>
                  </div>
                  <div className={styles.vitalCell}>
                    <dt>Ownership</dt>
                    <dd>100% Git</dd>
                  </div>
                </dl>
              </div>
            )}

            {current.id === "ecom" && (
              <div className={styles.body}>
                <div className={styles.flowStrip} aria-hidden="true">
                  <span>1 · Mobile cart</span>
                  <span className={styles.flowArrow}>→</span>
                  <span>2 · QRIS / VA</span>
                  <span className={styles.flowArrow}>→</span>
                  <span className={styles.flowOut}>{isId ? "3 · Sync WA" : "3 · WhatsApp sync"}</span>
                </div>
                <dl className={styles.ledger}>
                  <div className={styles.ledgerRow}>
                    <dt>{isId ? "Pesanan" : "Order"}</dt>
                    <dd>ORD-9041 · Jakarta Selatan</dd>
                  </div>
                  <div className={styles.ledgerRow}>
                    <dt>{isId ? "Item" : "Items"}</dt>
                    <dd>{isId ? "Paket Grosir A × 4" : "Wholesale Pack A × 4"}</dd>
                  </div>
                  <div className={styles.ledgerRow}>
                    <dt>{isId ? "Pembayaran" : "Payment"}</dt>
                    <dd>QRIS · {isId ? "Terkonfirmasi" : "Confirmed"}</dd>
                  </div>
                  <div className={`${styles.ledgerRow} ${styles.ledgerTotal}`.trim()}>
                    <dt>{isId ? "Total dibayar" : "Total paid"}</dt>
                    <dd>Rp 3.720.000</dd>
                  </div>
                </dl>

                <div className={styles.approvalRow}>
                  <span className={styles.stepDone}>
                    <FaCheck size={12} aria-hidden="true" />
                    {isId ? "Stok dikunci" : "Stock reserved"}
                  </span>
                  <span className={styles.stepNext}>
                    {isId ? "Notifikasi WA ke tim sales" : "WhatsApp alert sent to sales"}
                  </span>
                </div>
              </div>
            )}
          </div>
      </div>

      <div className={styles.foot}>
        <span className={styles.footHint}>
          {active + 1} / {SLIDES.length} · {isId ? "Pilih tab untuk memeriksa" : "Select tab to inspect"}
        </span>
        <Link href={`/services/${current.slug}`} className={styles.footLink}>
          <span>{isId ? "Pelajari layanan" : "Explore service"}</span>
          <FaArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
