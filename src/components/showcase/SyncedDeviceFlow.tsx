"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FaCheckCircle,
  FaFileInvoiceDollar,
  FaShoppingBag,
  FaWhatsapp,
  FaBolt,
  FaPause,
  FaPlay,
  FaHome,
  FaChartBar,
  FaCog,
  FaBell,
  FaShieldAlt,
  FaArrowUp,
} from "react-icons/fa";
import type { Locale } from "@/data/i18n";
import styles from "./SyncedDeviceFlow.module.css";

type FlowMode = "invoice" | "order" | "lead";

interface FeedRow {
  uid: number;
  id: string;
  entity: string;
  meta: string;
  amount: string;
  statusId: string;
  statusEn: string;
  tone: "green" | "blue";
}

const SCENARIOS: Record<
  FlowMode,
  {
    tabId: string;
    tabEn: string;
    appTitle: string;
    dashTitleId: string;
    dashTitleEn: string;
    kpi1LabId: string;
    kpi1LabEn: string;
    kpi2LabId: string;
    kpi2LabEn: string;
    kpi3LabId: string;
    kpi3LabEn: string;
    baseTotal: number;
    baseCount: number;
    events: {
      id: string;
      entity: string;
      metaId: string;
      metaEn: string;
      amount: string;
      num: number;
      statusId: string;
      statusEn: string;
    }[];
  }
> = {
  invoice: {
    tabId: "Scan Invoice → Finance",
    tabEn: "Invoice OCR → Finance",
    appTitle: "AI OCR Scanner",
    dashTitleId: "Keuangan & Persetujuan",
    dashTitleEn: "Finance & Approvals",
    kpi1LabId: "Total Terverifikasi",
    kpi1LabEn: "Total Verified",
    kpi2LabId: "Invoice Otomatis",
    kpi2LabEn: "Auto-Processed",
    kpi3LabId: "Akurasi OCR",
    kpi3LabEn: "OCR Accuracy",
    baseTotal: 184.6,
    baseCount: 38,
    events: [
      { id: "INV-2081", entity: "PT Sinar Logistik", metaId: "Jatuh tempo 30 hari", metaEn: "Net 30 days", amount: "Rp 18,4 jt", num: 18.4, statusId: "Disetujui otomatis", statusEn: "Auto-approved" },
      { id: "INV-2082", entity: "CV Karya Mandiri", metaId: "PO #4492 cocok", metaEn: "PO #4492 matched", amount: "Rp 9,2 jt", num: 9.2, statusId: "Siap cair", statusEn: "Ready to pay" },
      { id: "INV-2083", entity: "PT Nusantara Tech", metaId: "Pajak terverifikasi", metaEn: "Tax verified", amount: "Rp 24,0 jt", num: 24.0, statusId: "Disetujui otomatis", statusEn: "Auto-approved" },
      { id: "INV-2084", entity: "PT Bintang Packaging", metaId: "Faktur valid", metaEn: "Invoice valid", amount: "Rp 12,8 jt", num: 12.8, statusId: "Tercatat jurnal", statusEn: "Synced to ledger" },
    ],
  },
  order: {
    tabId: "Order HP → Dashboard",
    tabEn: "Mobile Order → Dashboard",
    appTitle: "Commerce Mobile",
    dashTitleId: "Penjualan & Fulfillment",
    dashTitleEn: "Revenue & Fulfillment",
    kpi1LabId: "Omzet Hari Ini",
    kpi1LabEn: "Today's Revenue",
    kpi2LabId: "Order Masuk",
    kpi2LabEn: "Orders Synced",
    kpi3LabId: "Status Pembayaran",
    kpi3LabEn: "Payment Success",
    baseTotal: 92.4,
    baseCount: 64,
    events: [
      { id: "ORD-9041", entity: "Jakarta Selatan", metaId: "QRIS Terbayar", metaEn: "QRIS Paid", amount: "Rp 4,8 jt", num: 4.8, statusId: "Siap kirim", statusEn: "Ready to ship" },
      { id: "ORD-9042", entity: "Surabaya Barat", metaId: "Virtual Account", metaEn: "Virtual Account", amount: "Rp 6,5 jt", num: 6.5, statusId: "Masuk dashboard", statusEn: "Order synced" },
      { id: "ORD-9043", entity: "Bandung Kota", metaId: "B2B Distributor", metaEn: "B2B Distributor", amount: "Rp 11,2 jt", num: 11.2, statusId: "Invoice terkirim", statusEn: "Invoice sent" },
      { id: "ORD-9044", entity: "Tangerang BSD", metaId: "Transfer Bank", metaEn: "Bank Transfer", amount: "Rp 3,9 jt", num: 3.9, statusId: "Siap kirim", statusEn: "Ready to ship" },
    ],
  },
  lead: {
    tabId: "Lead WA → CRM Sales",
    tabEn: "WhatsApp Lead → CRM",
    appTitle: "WhatsApp Business",
    dashTitleId: "Pipeline Prospek & CRM",
    dashTitleEn: "Lead Pipeline & CRM",
    kpi1LabId: "Nilai Pipeline",
    kpi1LabEn: "Pipeline Value",
    kpi2LabId: "Prospek Baru",
    kpi2LabEn: "Qualified Leads",
    kpi3LabId: "Waktu Respons",
    kpi3LabEn: "Avg. Response",
    baseTotal: 215.0,
    baseCount: 29,
    events: [
      { id: "LD-418", entity: "PT Mitra Abadi", metaId: "Website Custom", metaEn: "Custom Platform", amount: "Rp 45,0 jt", num: 45.0, statusId: "Assigned sales", statusEn: "Assigned" },
      { id: "LD-419", entity: "Klinik Sehat Plus", metaId: "Otomasi Booking", metaEn: "Booking Automation", amount: "Rp 30,0 jt", num: 30.0, statusId: "Follow-up WA", statusEn: "WA Follow-up" },
      { id: "LD-420", entity: "Graha Properti", metaId: "Landing Page SEO", metaEn: "SEO Landing Page", amount: "Rp 28,0 jt", num: 28.0, statusId: "Jadwal demo", statusEn: "Demo booked" },
      { id: "LD-421", entity: "Logistik Prima", metaId: "Portal Internal", metaEn: "Internal Portal", amount: "Rp 55,0 jt", num: 55.0, statusId: "Proposal siap", statusEn: "Proposal sent" },
    ],
  },
};

function buildSparkPath(values: number[]): { line: string; area: string; lastX: number; lastY: number } {
  const w = 312;
  const h = 76;
  const min = Math.min(...values) - 8;
  const max = Math.max(...values) + 8;
  const pts = values.map((v, i) => ({
    x: 6 + (i / (values.length - 1)) * (w - 14),
    y: h - ((v - min) / (max - min)) * (h - 14) - 7,
  }));
  const line = pts
    .map((p, i) => {
      if (i === 0) return `M ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
      const prev = pts[i - 1];
      const cx = (prev.x + p.x) / 2;
      return `C ${cx.toFixed(1)} ${prev.y.toFixed(1)}, ${cx.toFixed(1)} ${p.y.toFixed(1)}, ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
    })
    .join(" ");
  const last = pts[pts.length - 1];
  const area = `${line} L ${last.x.toFixed(1)} ${h} L ${pts[0].x.toFixed(1)} ${h} Z`;
  return { line, area, lastX: last.x, lastY: last.y };
}

export default function SyncedDeviceFlow({ locale = "id" }: { locale?: Locale }) {
  const isId = locale === "id";
  const [mode, setMode] = useState<FlowMode>("invoice");
  const [eventIdx, setEventIdx] = useState(0);
  const [phase, setPhase] = useState<"idle" | "scan" | "pulse" | "synced">("synced");
  const [autoPlay, setAutoPlay] = useState(true);
  const [totalVal, setTotalVal] = useState(SCENARIOS.invoice.baseTotal);
  const [count, setCount] = useState(SCENARIOS.invoice.baseCount);
  const [series, setSeries] = useState([34, 48, 44, 62, 58, 76, 84]);
  const uidRef = useRef(10);
  const timersRef = useRef<number[]>([]);
  const [feed, setFeed] = useState<FeedRow[]>([
    {
      uid: 1,
      id: "INV-2080",
      entity: "PT Mega Distribusi",
      meta: isId ? "PO #4489 cocok" : "PO #4489 matched",
      amount: "Rp 21,5 jt",
      statusId: "Disetujui otomatis",
      statusEn: "Auto-approved",
      tone: "green",
    },
    {
      uid: 2,
      id: "INV-2079",
      entity: "CV Prima Jaya",
      meta: isId ? "Jatuh tempo 14 hari" : "Net 14 days",
      amount: "Rp 11,8 jt",
      statusId: "Tercatat jurnal",
      statusEn: "Synced",
      tone: "blue",
    },
    {
      uid: 3,
      id: "INV-2078",
      entity: "PT Delta Sarana",
      meta: isId ? "Faktur valid" : "Invoice valid",
      amount: "Rp 16,2 jt",
      statusId: "Siap cair",
      statusEn: "Ready to pay",
      tone: "green",
    },
  ]);

  const clearPendingTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearPendingTimers();
  }, [clearPendingTimers]);

  const fireEvent = useCallback(
    (targetMode?: FlowMode) => {
      clearPendingTimers();
      const m = targetMode ?? mode;
      const sc = SCENARIOS[m];
      const nextIdx = targetMode ? 0 : (eventIdx + 1) % sc.events.length;
      const ev = sc.events[nextIdx];

      setEventIdx(nextIdx);
      setPhase("scan");

      const t1 = window.setTimeout(() => setPhase("pulse"), 340);
      const t2 = window.setTimeout(() => {
        setPhase("synced");
        setCount((c) => (targetMode ? sc.baseCount + 1 : c + 1));
        setTotalVal((v) =>
          Number(((targetMode ? sc.baseTotal : v) + ev.num).toFixed(1))
        );
        setSeries((prev) => [
          ...prev.slice(1),
          Math.min(98, Math.max(52, prev[prev.length - 1] + (Math.random() > 0.3 ? 6 : -4))),
        ]);
        const nextUid = () => {
          uidRef.current += 1;
          return uidRef.current;
        };
        setFeed((prev) => {
          const newRow: FeedRow = {
            uid: nextUid(),
            id: ev.id,
            entity: ev.entity,
            meta: isId ? ev.metaId : ev.metaEn,
            amount: ev.amount,
            statusId: ev.statusId,
            statusEn: ev.statusEn,
            tone: "green",
          };
          return targetMode
            ? [
                newRow,
                ...sc.events.slice(1, 3).map((item) => ({
                  uid: nextUid(),
                  id: item.id,
                  entity: item.entity,
                  meta: isId ? item.metaId : item.metaEn,
                  amount: item.amount,
                  statusId: item.statusId,
                  statusEn: item.statusEn,
                  tone: "blue" as const,
                })),
              ]
            : [newRow, ...prev.slice(0, 2)];
        });
      }, 920);
      timersRef.current = [t1, t2];
    },
    [mode, eventIdx, isId, clearPendingTimers]
  );

  useEffect(() => {
    if (!autoPlay) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    const t = window.setInterval(() => fireEvent(), 4200);
    return () => window.clearInterval(t);
  }, [autoPlay, fireEvent]);

  const selectMode = (m: FlowMode) => {
    setMode(m);
    fireEvent(m);
  };

  const sc = SCENARIOS[mode];
  const current = sc.events[eventIdx] ?? sc.events[0];
  const spark = buildSparkPath(series);

  return (
    <div className={styles.wrap}>
      {/* Refined Top Control Bar */}
      <div className={styles.toolbar}>
        <div className={styles.modeTabs} role="tablist" aria-label="Automation scenarios">
          {(
            [
              { id: "invoice", icon: FaFileInvoiceDollar, label: isId ? sc.tabId : sc.tabEn },
              { id: "order", icon: FaShoppingBag, label: isId ? SCENARIOS.order.tabId : SCENARIOS.order.tabEn },
              { id: "lead", icon: FaWhatsapp, label: isId ? SCENARIOS.lead.tabId : SCENARIOS.lead.tabEn },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`${styles.tab} ${active ? styles.tabActive : ""}`.trim()}
                onClick={() => selectMode(item.id)}
              >
                <Icon size={13} aria-hidden="true" />
                {item.id === "invoice" ? (isId ? SCENARIOS.invoice.tabId : SCENARIOS.invoice.tabEn) : item.label}
              </button>
            );
          })}
        </div>

        <div className={styles.controlsRight}>
          <button
            type="button"
            className={styles.iconCtrl}
            onClick={() => setAutoPlay((v) => !v)}
            aria-label={autoPlay ? "Pause simulation" : "Play simulation"}
            title={autoPlay ? "Pause auto-sync" : "Resume auto-sync"}
          >
            {autoPlay ? <FaPause size={10} /> : <FaPlay size={10} />}
          </button>
          <button
            type="button"
            className={styles.triggerBtn}
            onClick={() => fireEvent()}
          >
            <FaBolt size={11} aria-hidden="true" />
            {isId ? "Kirim Event Live" : "Trigger Event"}
          </button>
        </div>
      </div>

      {/* Rich Dark Midnight-Indigo Studio Showcase Stage */}
      <div className={styles.stage}>
        <div className={styles.gridMesh} aria-hidden="true" />

        {/* Left: Realistic Titanium iPhone Mockup */}
        <button
          type="button"
          className={styles.phoneFrame}
          onClick={() => fireEvent()}
          aria-label={isId ? "Klik untuk kirim event dari HP" : "Click to send event from phone"}
        >
          <div className={styles.phoneBezel}>
            <div className={styles.phoneTopBar}>
              <span>09:41</span>
              <div className={styles.dynamicIsland} aria-hidden="true" />
              <span className={styles.signalDots} aria-hidden="true">•••</span>
            </div>

            <div className={styles.phoneScreen}>
              <div className={styles.appHeader}>
                <span className={styles.appName}>{sc.appTitle}</span>
                <span className={`${styles.liveDot} ${phase === "scan" ? styles.dotScanning : ""}`.trim()} />
              </div>

              <div className={styles.captureCard}>
                <div className={`${styles.laser} ${phase === "scan" ? styles.laserOn : ""}`.trim()} />
                <div className={styles.captureTop}>
                  <span className={styles.captureId}>{current.id}</span>
                  <span className={styles.captureBadge}>
                    {mode === "invoice" ? "AI OCR" : mode === "order" ? "PAID" : "NEW"}
                  </span>
                </div>
                <strong className={styles.captureAmt}>{current.amount}</strong>
                <span className={styles.captureEntity}>{current.entity}</span>
                <span className={styles.captureMeta}>{isId ? current.metaId : current.metaEn}</span>
              </div>

              {/* Mini workflow steps inside phone */}
              <div className={styles.miniSteps}>
                <span className={phase === "scan" || phase === "pulse" || phase === "synced" ? styles.stepLit : ""}>
                  Capture
                </span>
                <span className={phase === "pulse" || phase === "synced" ? styles.stepLit : ""}>
                  Verify
                </span>
                <span className={phase === "synced" ? styles.stepLitGreen : ""}>
                  Synced
                </span>
              </div>

              <div className={`${styles.sendBtn} ${phase === "scan" || phase === "pulse" ? styles.sendBtnBusy : ""}`.trim()}>
                {phase === "scan"
                  ? isId
                    ? "Memindai data…"
                    : "Scanning…"
                  : phase === "pulse"
                    ? isId
                      ? "Mengirim…"
                      : "Sending…"
                    : isId
                      ? "Ketuk untuk simulasi →"
                      : "Tap to simulate →"}
              </div>
            </div>
          </div>
        </button>

        {/* Center: Glowing Connection Pipeline (Phone -> MacBook) */}
        <div className={styles.pipeline} aria-hidden="true">
          <svg className={styles.bridgeSvg} viewBox="0 0 180 64" fill="none">
            <path
              d="M2 32 C 56 8, 124 8, 178 32"
              stroke="rgba(148, 163, 184, 0.28)"
              strokeWidth="1.8"
              strokeDasharray="5 5"
            />
            <path
              d="M2 32 C 56 8, 124 8, 178 32"
              stroke="url(#bridgeGlowGrad)"
              strokeWidth="3"
              strokeLinecap="round"
              className={`${styles.beam} ${phase === "pulse" ? styles.beamActive : ""}`.trim()}
            />
            <defs>
              <linearGradient id="bridgeGlowGrad" x1="0" y1="0" x2="180" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="55%" stopColor="#818cf8" />
                <stop offset="100%" stopColor="#34d399" />
              </linearGradient>
            </defs>
          </svg>
          <span className={`${styles.pipePill} ${phase === "pulse" ? styles.pipePillHot : ""}`.trim()}>
            <i />
            {phase === "pulse"
              ? isId
                ? "Mengirim…"
                : "Syncing…"
              : isId
                ? "Live Sync"
                : "Live Sync"}
          </span>
        </div>

        {/* Right: Sleek MacBook-Grade Live Operations Dashboard */}
        <div className={styles.laptop}>
          <div className={styles.laptopScreen}>
            {/* Mini App Sidebar */}
            <aside className={styles.sidebar} aria-hidden="true">
              <div className={styles.sideBrand}>CD</div>
              <span className={styles.sideItemActive}><FaHome size={12} /></span>
              <span className={styles.sideItem}><FaChartBar size={12} /></span>
              <span className={styles.sideItem}><FaShieldAlt size={12} /></span>
              <span className={styles.sideItem}><FaBell size={12} /></span>
              <span className={styles.sideItemBottom}><FaCog size={12} /></span>
            </aside>

            {/* Main Dashboard Area */}
            <div className={styles.dashMain}>
              <header className={styles.dashHeader}>
                <div>
                  <span className={styles.dashCrumb}>CoreDigital Workspace</span>
                  <h4 className={styles.dashTitle}>{isId ? sc.dashTitleId : sc.dashTitleEn}</h4>
                </div>
                <span className={`${styles.statusChip} ${phase === "synced" ? styles.statusChipOk : ""}`.trim()}>
                  <FaCheckCircle size={10} aria-hidden="true" />
                  {phase === "pulse"
                    ? isId
                      ? "Memperbarui…"
                      : "Updating…"
                    : isId
                      ? "Live · Tersinkron"
                      : "Live · Synced"}
                </span>
              </header>

              {/* 3 Executive KPI Tiles */}
              <div className={styles.kpiRow}>
                <div className={styles.kpiCard}>
                  <span className={styles.kpiLab}>{isId ? sc.kpi1LabId : sc.kpi1LabEn}</span>
                  <strong className={styles.kpiVal}>Rp {totalVal.toFixed(1)} jt</strong>
                  <span className={styles.kpiDelta}>
                    <FaArrowUp size={9} aria-hidden="true" /> +18.4%
                  </span>
                </div>
                <div className={styles.kpiCard}>
                  <span className={styles.kpiLab}>{isId ? sc.kpi2LabId : sc.kpi2LabEn}</span>
                  <strong className={styles.kpiVal}>{count}</strong>
                  <span className={styles.kpiDelta}>
                    <FaArrowUp size={9} aria-hidden="true" /> {isId ? "Hari ini" : "Today"}
                  </span>
                </div>
                <div className={styles.kpiCard}>
                  <span className={styles.kpiLab}>{isId ? sc.kpi3LabId : sc.kpi3LabEn}</span>
                  <strong className={styles.kpiValAccent}>
                    {mode === "invoice" ? "99.4%" : mode === "order" ? "99.1%" : "<2 min"}
                  </strong>
                  <span className={styles.kpiMeta}>{isId ? "Otomatis" : "Automated"}</span>
                </div>
              </div>

              {/* Smooth Animated SVG Area Trend Chart */}
              <div className={styles.chartCard}>
                <div className={styles.chartHead}>
                  <span>{isId ? "Tren Pemrosesan Real-time" : "Real-time Throughput Trend"}</span>
                  <span className={styles.chartBadge}>{isId ? "Otomatisasi aktif" : "Active sync"}</span>
                </div>
                <svg className={styles.sparkSvg} viewBox="0 0 320 76" preserveAspectRatio="none" aria-hidden="true">
                  <defs>
                    <linearGradient id="dashAreaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3547e8" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="#3547e8" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="dashLineGrad" x1="0" y1="0" x2="320" y2="0" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#3547e8" />
                      <stop offset="60%" stopColor="#6366f1" />
                      <stop offset="100%" stopColor="#0ea5e9" />
                    </linearGradient>
                  </defs>
                  {/* Subtle gridlines */}
                  <line x1="0" y1="20" x2="320" y2="20" stroke="#e2e8f0" strokeDasharray="3 3" strokeWidth="1" />
                  <line x1="0" y1="48" x2="320" y2="48" stroke="#e2e8f0" strokeDasharray="3 3" strokeWidth="1" />
                  <path d={spark.area} fill="url(#dashAreaGrad)" />
                  <path d={spark.line} fill="none" stroke="url(#dashLineGrad)" strokeWidth="2.5" strokeLinecap="round" />
                  <circle cx={spark.lastX} cy={spark.lastY} r="4.5" fill="#0ea5e9" stroke="#ffffff" strokeWidth="2" />
                </svg>
              </div>

              {/* Animated Live Feed Table */}
              <div className={styles.feedWrap}>
                <AnimatePresence initial={false} mode="popLayout">
                  {feed.map((row, idx) => (
                    <motion.div
                      key={row.uid}
                      layout
                      initial={{ opacity: 0, y: -12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className={`${styles.feedRow} ${idx === 0 ? styles.feedLatest : ""}`.trim()}
                    >
                      <span className={styles.feedId}>{row.id}</span>
                      <div className={styles.feedInfo}>
                        <strong>{row.entity}</strong>
                        <small>{row.meta}</small>
                      </div>
                      <span className={styles.feedAmt}>{row.amount}</span>
                      <span className={`${styles.feedPill} ${row.tone === "green" ? styles.pillGreen : styles.pillBlue}`.trim()}>
                        {isId ? row.statusId : row.statusEn}
                      </span>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>
          <div className={styles.laptopLip} aria-hidden="true">
            <span className={styles.laptopNotch} />
          </div>
        </div>
      </div>
    </div>
  );
}
