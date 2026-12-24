"use client";

import { useEffect, useRef, useState } from "react";
import {
  FaArrowRight,
  FaCheck,
  FaFileInvoiceDollar,
  FaShoppingCart,
  FaWhatsapp,
} from "@/components/ui/Icons";
import { useLocale } from "../LocaleProvider";
import Button from "../ui/Button";
import styles from "./PlatformEcosystem.module.css";

type ScenarioKey = "ocr" | "whatsapp" | "qris";

const STEP_DURATION_MS = 3000;

const SCENARIOS: {
  id: ScenarioKey;
  code: string;
  label: string;
  labelId: string;
  sub: string;
  subId: string;
  icon: typeof FaFileInvoiceDollar;
  steps: { en: string; id: string }[];
}[] = [
  {
    id: "ocr",
    code: "01",
    label: "AI OCR Invoice",
    labelId: "AI OCR Faktur",
    sub: "PDF scan → PO check → Payout",
    subId: "Scan PDF → Cek PO → Payout",
    icon: FaFileInvoiceDollar,
    steps: [
      { en: "Scan PDF fields", id: "Pindai field PDF" },
      { en: "Match PO & VAT", id: "Cocokkan PO & PPN" },
      { en: "Approve & queue payout", id: "Setujui & antrean bayar" },
    ],
  },
  {
    id: "whatsapp",
    code: "02",
    label: "WhatsApp CRM",
    labelId: "WhatsApp CRM",
    sub: "Chat → Structured lead → Pipeline",
    subId: "Chat → Data prospek → Pipeline",
    icon: FaWhatsapp,
    steps: [
      { en: "Incoming buyer chat", id: "Pesan pembeli masuk" },
      { en: "Extract scope & details", id: "Ekstrak kebutuhan & detail" },
      { en: "Route to CRM & reply", id: "Masuk CRM & balas otomatis" },
    ],
  },
  {
    id: "qris",
    code: "03",
    label: "QRIS / Xendit",
    labelId: "QRIS / Xendit",
    sub: "Checkout → Webhook → Fulfillment",
    subId: "Checkout → Webhook → Kirim",
    icon: FaShoppingCart,
    steps: [
      { en: "Buyer scans QRIS", id: "Pembeli scan QRIS" },
      { en: "Verify payment webhook", id: "Verifikasi webhook bayar" },
      { en: "Lock stock & alert team", id: "Kunci stok & notif tim" },
    ],
  },
];

const OCR_FIELDS = [
  { key: "vendor", label: "Vendor", labelId: "Vendor", value: "PT Sinar Logistik" },
  { key: "invoice", label: "Invoice no.", labelId: "No. faktur", value: "INV-2027-084" },
  { key: "po", label: "PO reference", labelId: "Referensi PO", value: "PO #4492" },
  { key: "vat", label: "VAT (11%)", labelId: "PPN (11%)", value: "Rp 1.828.378" },
  { key: "total", label: "Total due", labelId: "Total tagihan", value: "Rp 18.450.000" },
];

/** Crossfades & slides smoothly between placeholder and resolved value (zero hard cut) */
function FlowValue({
  ready,
  pendingText,
  valueText,
  delayMs = 0,
}: {
  ready: boolean;
  pendingText: string;
  valueText: string;
  delayMs?: number;
}) {
  return (
    <span className={styles.flowValueSlot}>
      <span
        className={`${styles.flowValuePending} ${ready ? styles.flowValueOut : ""}`.trim()}
        style={{ transitionDelay: ready ? "0ms" : `${delayMs}ms` }}
        aria-hidden={ready}
      >
        {pendingText}
      </span>
      <span
        className={`${styles.flowValueResolved} ${ready ? styles.flowValueIn : ""}`.trim()}
        style={{ transitionDelay: ready ? `${delayMs}ms` : "0ms" }}
        aria-hidden={!ready}
      >
        {valueText}
      </span>
    </span>
  );
}

/** Smooth horizontal/vertical dashed flow pipe */
function Pipe({ label, hot }: { label: string; hot: boolean }) {
  return (
    <div className={`${styles.pipeCol} ${hot ? styles.pipeColHot : ""}`.trim()} aria-hidden="true">
      <div className={styles.pipeLabel}>
        <span key={label} className={styles.textSwap}>
          {label}
        </span>
      </div>
      <svg viewBox="0 0 64 24" className={styles.pipeSvg} fill="none">
        <line
          x1="2"
          y1="12"
          x2="54"
          y2="12"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="5 4"
          className={styles.pipeDash}
        />
        <path
          d="M50 7L57 12L50 17"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export default function PlatformEcosystem() {
  const { isId } = useLocale();
  const [scenario, setScenario] = useState<ScenarioKey>("ocr");
  const [step, setStep] = useState(0);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      const id = window.requestAnimationFrame(() => setStep(2));
      return () => window.cancelAnimationFrame(id);
    }

    const io = new IntersectionObserver(
      (entries) => {
        setInView(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const timer = window.setInterval(() => {
      setStep((prev) => (prev + 1) % 3);
    }, STEP_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [inView, scenario, step]);

  const activeScenario = SCENARIOS.find((s) => s.id === scenario) ?? SCENARIOS[0];
  const progressScale = (step + 1) / 3;

  const handleSelectScenario = (id: ScenarioKey) => {
    if (id === scenario) return;
    setScenario(id);
    setStep(0);
  };

  return (
    <section
      ref={sectionRef}
      id="ecosystem"
      className={styles.section}
      aria-label={isId ? "Demo alur kerja otomatis" : "Live workflow visualization"}
    >
      <div className={styles.rail}>
        <div className={styles.header}>
          <div>
            <p className="eyebrow eyebrow-dark">
              {isId ? "Simulasi sistem nyata" : "Live product simulation"}
            </p>
            <h2 className={styles.title}>
              {isId ? "Lihat bagaimana AI OCR & otomasi " : "Watch AI OCR and automation "}
              <span className={styles.titleAccent}>
                {isId ? "bekerja langkah demi langkah" : "run step by step"}
              </span>
            </h2>
          </div>
          <p className={styles.lead}>
            {isId
              ? "Bukan diagram abstrak. Pilih skenario di bawah untuk melihat bagaimana dokumen faktur, pesan WhatsApp, dan pembayaran berubah menjadi data siap audit."
              : "No abstract boxes. Switch scenarios below to see how scanned invoices, WhatsApp inquiries, and QRIS payments turn directly into structured, audit-ready records."}
          </p>
        </div>

        {/* 3 Equal Scenario Tabs */}
        <div
          className={styles.scenarioTabs}
          role="tablist"
          aria-label={isId ? "Pilih alur kerja" : "Choose workflow scenario"}
        >
          {SCENARIOS.map((item) => {
            const Icon = item.icon;
            const isAct = item.id === scenario;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isAct}
                onClick={() => handleSelectScenario(item.id)}
                className={`${styles.scenarioTab} ${isAct ? styles.scenarioTabActive : ""}`.trim()}
              >
                <span className={styles.tabIcon}>
                  <Icon size={16} aria-hidden="true" />
                </span>
                <span className={styles.tabText}>
                  <span className={styles.tabTitle}>
                    <span className={styles.tabCode}>{item.code}</span>
                    {isId ? item.labelId : item.label}
                  </span>
                  <span className={styles.tabSub}>{isId ? item.subId : item.sub}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Main Live Stage */}
        <div className={styles.stageShell}>
          {/* Top Control Bar + smooth bottom progress track */}
          <div className={styles.controlBar}>
            <div className={styles.stepper} role="group" aria-label={isId ? "Tahap simulasi" : "Simulation steps"}>
              {activeScenario.steps.map((st, idx) => {
                const isDone = idx < step;
                const isCurrent = idx === step;
                return (
                  <button
                    key={st.en}
                    type="button"
                    onClick={() => setStep(idx)}
                    className={`${styles.stepBtn} ${isCurrent ? styles.stepBtnCurrent : ""} ${isDone ? styles.stepBtnDone : ""}`.trim()}
                  >
                    <span className={styles.stepDot}>
                      <span className={`${styles.stepDotIcon} ${isDone ? styles.stepDotIconOn : ""}`.trim()}>
                        <FaCheck size={10} aria-hidden="true" />
                      </span>
                      <span className={`${styles.stepDotNum} ${isDone ? styles.stepDotNumOff : ""}`.trim()}>
                        {idx + 1}
                      </span>
                    </span>
                    <span>{isId ? st.id : st.en}</span>
                  </button>
                );
              })}
            </div>

            <div className={styles.liveTag}>
              <span className={styles.liveDot} aria-hidden="true" />
              <span>{isId ? "Putar otomatis" : "Auto-playing"}</span>
            </div>

            <div className={styles.stepProgressTrack} aria-hidden="true">
              <div
                className={styles.stepProgressFill}
                style={{ transform: `scaleX(${progressScale})` }}
              />
            </div>
          </div>

          {/* Scenario 1: AI OCR Invoice Scanning */}
          {scenario === "ocr" && (
            <div key="ocr-view" className={`${styles.canvasGrid} panelEnter`}>
              <div className={styles.sourcePane}>
                <div className={styles.paneHead}>
                  <span className={styles.paneLabel}>
                    {isId ? "Input · Faktur PDF vendor" : "Input · Supplier PDF invoice"}
                  </span>
                  <span className={styles.fileChip}>INV-2027-084.pdf</span>
                </div>

                <div className={styles.invoicePaper}>
                  <div
                    className={`${styles.scanBeam} ${step === 0 ? styles.scanBeamActive : styles.scanBeamHidden}`.trim()}
                    aria-hidden="true"
                  />

                  <div className={styles.invHeader}>
                    <div>
                      <span className={styles.invBrand}>PT SINAR LOGISTIK</span>
                      <span className={styles.invMeta}>NPWP 02.418.902.1-012.000</span>
                    </div>
                    <span className={styles.invStamp}>TAX INVOICE</span>
                  </div>

                  <div className={styles.invBody}>
                    {OCR_FIELDS.map((field, idx) => {
                      const verified = step >= 1 && (field.key === "po" || field.key === "total");
                      return (
                        <div
                          key={field.key}
                          className={`${styles.invFieldRow} ${step >= 0 ? styles.invFieldScanned : ""} ${verified ? styles.invFieldVerified : ""} ${field.key === "total" ? styles.invFieldTotal : ""}`.trim()}
                          style={{ transitionDelay: `${idx * 65}ms` }}
                        >
                          <span className={styles.invFieldKey}>
                            {isId ? field.labelId : field.label}
                          </span>
                          <span className={styles.invFieldVal}>{field.value}</span>
                          <span
                            className={`${styles.bboxTag} ${step >= 1 ? styles.bboxTagVisible : ""}`.trim()}
                            style={{ transitionDelay: `${idx * 70}ms` }}
                            aria-hidden="true"
                          >
                            OCR ✓
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <Pipe
                label={step === 0 ? "OCR" : step === 1 ? "PO check" : "Approved"}
                hot={step >= 1}
              />

              <div className={styles.outputPane}>
                <div className={styles.paneHead}>
                  <span className={styles.paneLabel}>
                    {isId ? "Output · Data ledger & approval" : "Output · Structured ledger & approval"}
                  </span>
                  <span className={`${styles.stateBadge} ${step === 2 ? styles.stateOk : styles.stateRun}`.trim()}>
                    <span key={`ocr-b-${step}`} className={styles.textSwap}>
                      {step === 0
                        ? isId
                          ? "Membaca PDF…"
                          : "Extracting fields…"
                        : step === 1
                          ? isId
                            ? "PO #4492 cocok"
                            : "PO #4492 matched"
                          : isId
                            ? "Siap pencairan"
                            : "Queued for payout"}
                    </span>
                  </span>
                </div>

                <div className={styles.parsedCard}>
                  {OCR_FIELDS.map((field, idx) => {
                    const ready = step >= 1 || idx <= 1;
                    return (
                      <div
                        key={field.key}
                        className={`${styles.parsedRow} ${ready ? styles.parsedRowReady : styles.parsedRowPending}`.trim()}
                        style={{ transitionDelay: `${idx * 65}ms` }}
                      >
                        <span className={styles.parsedKey}>{isId ? field.labelId : field.label}</span>
                        <span className={styles.parsedVal}>
                          <FlowValue
                            ready={ready}
                            pendingText={isId ? "Memindai…" : "Scanning…"}
                            valueText={field.value}
                            delayMs={idx * 70}
                          />
                        </span>
                        <span className={`${styles.parsedStatus} ${ready ? styles.parsedStatusOn : ""}`.trim()}>
                          <FaCheck size={12} aria-hidden="true" />
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className={styles.validationStrip}>
                  <div className={`${styles.valCard} ${step >= 1 ? styles.valCardOk : ""}`.trim()}>
                    <span className={styles.valLabel}>{isId ? "Cek PO & PPN" : "PO & VAT check"}</span>
                    <strong className={styles.valValue}>
                      <FlowValue
                        ready={step >= 1}
                        pendingText={isId ? "Menunggu ekstrak" : "Waiting for scan"}
                        valueText={isId ? "Cocok · selisih Rp 0" : "Matched · Rp 0 delta"}
                      />
                    </strong>
                  </div>
                  <div className={`${styles.valCard} ${step >= 2 ? styles.valCardOk : ""}`.trim()}>
                    <span className={styles.valLabel}>{isId ? "Approval Finance" : "Finance approval"}</span>
                    <strong className={styles.valValue}>
                      <FlowValue
                        ready={step >= 2}
                        pendingText="Supervisor → Finance"
                        valueText={isId ? "Disetujui → Antrean Xendit" : "Approved → Xendit queue"}
                        delayMs={80}
                      />
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Scenario 2: WhatsApp CRM Auto-Capture */}
          {scenario === "whatsapp" && (
            <div key="wa-view" className={`${styles.canvasGrid} panelEnter`}>
              <div className={styles.sourcePane}>
                <div className={styles.paneHead}>
                  <span className={styles.paneLabel}>
                    {isId ? "Input · Pesan WhatsApp pembeli" : "Input · Incoming WhatsApp message"}
                  </span>
                  <span className={styles.fileChip}>09:41 WIB</span>
                </div>

                <div className={styles.chatStage}>
                  <div className={styles.chatBubbleIn}>
                    <p>
                      {isId ? (
                        <>
                          Halo CoreDigital, kami dari PT Maju Distribusi di{" "}
                          <mark className={`${styles.tokenMark} ${step >= 1 ? styles.tokenMarkOn : ""}`.trim()}>Jakarta</mark>. Butuh{" "}
                          <mark className={`${styles.tokenMark} ${step >= 1 ? styles.tokenMarkOn : ""}`.trim()}>portal order B2B</mark> &amp;{" "}
                          <mark className={`${styles.tokenMark} ${step >= 1 ? styles.tokenMarkOn : ""}`.trim()}>approval faktur</mark> untuk{" "}
                          <mark className={`${styles.tokenMark} ${step >= 1 ? styles.tokenMarkOn : ""}`.trim()}>14 staf</mark>.
                        </>
                      ) : (
                        <>
                          Hi CoreDigital, we&apos;re PT Maju Distribusi in{" "}
                          <mark className={`${styles.tokenMark} ${step >= 1 ? styles.tokenMarkOn : ""}`.trim()}>Jakarta</mark>. We need a{" "}
                          <mark className={`${styles.tokenMark} ${step >= 1 ? styles.tokenMarkOn : ""}`.trim()}>B2B ordering portal</mark> &amp;{" "}
                          <mark className={`${styles.tokenMark} ${step >= 1 ? styles.tokenMarkOn : ""}`.trim()}>invoice approval</mark> for{" "}
                          <mark className={`${styles.tokenMark} ${step >= 1 ? styles.tokenMarkOn : ""}`.trim()}>14 staff</mark>.
                        </>
                      )}
                    </p>
                  </div>

                  <div className={`${styles.chatBubbleOut} ${step >= 2 ? styles.chatBubbleVisible : ""}`.trim()}>
                    <p>
                      {isId
                        ? "Terima kasih! Kebutuhan Anda sudah tercatat di CRM. Engineer senior kami membalas dalam 15 menit."
                        : "Thanks! Logged automatically in our CRM. A senior engineer will reply shortly with next steps."}
                    </p>
                    <small>{isId ? "Balasan otomatis · 09:41" : "Auto-reply · 09:41"}</small>
                  </div>
                </div>
              </div>

              <Pipe
                label={step === 0 ? "Webhook" : step === 1 ? "Parse" : "Routed"}
                hot={step >= 1}
              />

              <div className={styles.outputPane}>
                <div className={styles.paneHead}>
                  <span className={styles.paneLabel}>
                    {isId ? "Output · Record CRM & pipeline" : "Output · CRM record & pipeline"}
                  </span>
                  <span className={`${styles.stateBadge} ${step === 2 ? styles.stateOk : styles.stateRun}`.trim()}>
                    <span key={`wa-b-${step}`} className={styles.textSwap}>
                      {step === 0 ? "Lead received" : step === 1 ? "Fields extracted" : "Assigned to Engineer"}
                    </span>
                  </span>
                </div>

                <div className={styles.parsedCard}>
                  {[
                    { k: isId ? "Perusahaan" : "Company", v: "PT Maju Distribusi" },
                    { k: isId ? "Lokasi" : "Location", v: "Jakarta" },
                    { k: isId ? "Lingkup" : "Scope", v: isId ? "Portal B2B + Approval" : "B2B Portal + Approval" },
                    { k: isId ? "Skala tim" : "Team size", v: isId ? "14 pengguna" : "14 users" },
                  ].map((row, idx) => (
                    <div
                      key={row.k}
                      className={`${styles.parsedRow} ${step >= 1 ? styles.parsedRowReady : styles.parsedRowPending}`.trim()}
                      style={{ transitionDelay: `${idx * 70}ms` }}
                    >
                      <span className={styles.parsedKey}>{row.k}</span>
                      <span className={styles.parsedVal}>
                        <FlowValue
                          ready={step >= 1}
                          pendingText="Parsing…"
                          valueText={row.v}
                          delayMs={idx * 75}
                        />
                      </span>
                      <span className={`${styles.parsedStatus} ${step >= 1 ? styles.parsedStatusOn : ""}`.trim()}>
                        <FaCheck size={12} aria-hidden="true" />
                      </span>
                    </div>
                  ))}
                </div>

                <div className={styles.pipelineBar}>
                  {["New", "Qualified", "Call booked"].map((stage, i) => (
                    <div
                      key={stage}
                      className={`${styles.pipeStage} ${step === i ? styles.pipeStageActive : step > i ? styles.pipeStageDone : ""}`.trim()}
                    >
                      {stage}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Scenario 3: QRIS / Xendit Payment Reconciliation */}
          {scenario === "qris" && (
            <div key="qris-view" className={`${styles.canvasGrid} panelEnter`}>
              <div className={styles.sourcePane}>
                <div className={styles.paneHead}>
                  <span className={styles.paneLabel}>
                    {isId ? "Input · Checkout QRIS mobile" : "Input · Mobile QRIS checkout"}
                  </span>
                  <span className={styles.fileChip}>ORD-9041</span>
                </div>

                <div className={styles.invoicePaper}>
                  <div className={styles.qrisBox}>
                    <div className={styles.qrisFrame}>
                      <div
                        className={`${styles.qrisScanLine} ${step === 0 ? styles.qrisScanLineActive : styles.scanBeamHidden}`.trim()}
                        aria-hidden="true"
                      />
                      <svg viewBox="0 0 64 64" className={styles.qrisSvg} aria-hidden="true">
                        <rect x="4" y="4" width="18" height="18" rx="2" fill="#0f172a" />
                        <rect x="8" y="8" width="10" height="10" fill="#ffffff" />
                        <rect x="11" y="11" width="4" height="4" fill="#0f172a" />
                        <rect x="42" y="4" width="18" height="18" rx="2" fill="#0f172a" />
                        <rect x="46" y="8" width="10" height="10" fill="#ffffff" />
                        <rect x="49" y="11" width="4" height="4" fill="#0f172a" />
                        <rect x="4" y="42" width="18" height="18" rx="2" fill="#0f172a" />
                        <rect x="8" y="46" width="10" height="10" fill="#ffffff" />
                        <rect x="11" y="49" width="4" height="4" fill="#0f172a" />
                        <rect x="28" y="8" width="4" height="4" fill="#0f172a" />
                        <rect x="34" y="14" width="4" height="10" fill="#0f172a" />
                        <rect
                          x="28"
                          y="28"
                          width="10"
                          height="10"
                          rx="1"
                          className={styles.qrisCenterDot}
                          fill={step >= 1 ? "#15803d" : "#2b44d8"}
                        />
                        <rect x="44" y="28" width="12" height="4" fill="#0f172a" />
                        <rect x="28" y="44" width="8" height="8" fill="#0f172a" />
                        <rect x="44" y="42" width="6" height="6" fill="#0f172a" />
                        <rect x="52" y="50" width="8" height="10" fill="#0f172a" />
                      </svg>
                    </div>

                    <div className={styles.qrisMeta}>
                      <strong>Rp 3.720.000</strong>
                      <span>{isId ? "Paket Grosir A × 4" : "Wholesale Pack A × 4"}</span>
                      <span className={`${styles.qrisState} ${step >= 1 ? styles.qrisStatePaid : ""}`.trim()}>
                        <span key={`qris-s-${step >= 1}`} className={styles.textSwap}>
                          {step >= 1 ? "PAID · QRIS" : "Awaiting scan…"}
                        </span>
                      </span>
                    </div>
                  </div>

                  <div className={styles.qrisReceiptMeta}>
                    <span>{isId ? "Metode" : "Method"}: QRIS · Xendit</span>
                    <span className={step >= 1 ? styles.qrisReceiptOk : undefined}>
                      {step >= 2 ? "Fulfilled" : step === 1 ? "Verified" : "Pending"}
                    </span>
                  </div>
                </div>
              </div>

              <Pipe
                label={step === 0 ? "Scan" : step === 1 ? "Webhook" : "Synced"}
                hot={step >= 1}
              />

              <div className={styles.outputPane}>
                <div className={styles.paneHead}>
                  <span className={styles.paneLabel}>
                    {isId ? "Output · Rekonsiliasi & gudang" : "Output · Reconciliation & fulfillment"}
                  </span>
                  <span className={`${styles.stateBadge} ${step === 2 ? styles.stateOk : styles.stateRun}`.trim()}>
                    <span key={`qris-b-${step}`} className={styles.textSwap}>
                      {step === 0 ? "Waiting payment" : step === 1 ? "Xendit PAID" : "Warehouse alerted"}
                    </span>
                  </span>
                </div>

                <div className={styles.parsedCard}>
                  {[
                    { k: "Xendit ref", v: "TX-88412-QRIS", min: 1 },
                    { k: isId ? "Status" : "Payment status", v: "PAID · Rp 3.720.000", min: 1 },
                    { k: isId ? "Stok gudang" : "Inventory", v: isId ? "-4 unit dikunci" : "-4 units reserved", min: 2 },
                    { k: isId ? "Notifikasi WA" : "WhatsApp alert", v: isId ? "Terkirim ke tim kirim" : "Sent to fulfillment", min: 2 },
                  ].map((row, idx) => {
                    const ready = step >= row.min;
                    return (
                      <div
                        key={row.k}
                        className={`${styles.parsedRow} ${ready ? styles.parsedRowReady : styles.parsedRowPending}`.trim()}
                        style={{ transitionDelay: `${(idx % 2) * 85}ms` }}
                      >
                        <span className={styles.parsedKey}>{row.k}</span>
                        <span className={styles.parsedVal}>
                          <FlowValue
                            ready={ready}
                            pendingText="Pending…"
                            valueText={row.v}
                            delayMs={(idx % 2) * 90}
                          />
                        </span>
                        <span className={`${styles.parsedStatus} ${ready ? styles.parsedStatusOn : ""}`.trim()}>
                          <FaCheck size={12} aria-hidden="true" />
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Footer CTA */}
          <div className={styles.stageFoot}>
            <span className={styles.footNote}>
              {isId
                ? "Semua alur berjalan di kode & cloud milik perusahaan Anda tanpa biaya sewa plugin."
                : "Every workflow runs inside your own codebase and cloud account — zero recurring lock-in."}
            </span>
            <Button href="/services/ai-automation" variant="dark-ghost" className={styles.footCta}>
              <span>{isId ? "Lihat layanan otomasi" : "Explore AI automation"}</span>
              <FaArrowRight size={14} aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
