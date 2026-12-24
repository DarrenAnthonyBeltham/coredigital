"use client";

import { useState } from "react";
import {
  FaCheck,
  FaFileInvoiceDollar,
  FaFilePdf,
  FaShoppingBag,
  FaWhatsapp,
} from "@/components/ui/Icons";
import { useLocale } from "../LocaleProvider";
import styles from "./SyncedDeviceFlow.module.css";

type FlowMode = "invoice" | "order" | "lead";

function FlowConnector() {
  return (
    <div className={styles.connector} aria-hidden="true">
      <svg viewBox="0 0 48 24" className={styles.connectorSvg} fill="none">
        <line
          x1="2"
          y1="12"
          x2="40"
          y2="12"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          className={styles.connectorDash}
        />
        <path
          d="M36 7L42 12L36 17"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export default function SyncedDeviceFlow() {
  const { isId } = useLocale();
  const [mode, setMode] = useState<FlowMode>("invoice");
  const [stepCount, setStepCount] = useState(0);

  const replay = () => setStepCount((c) => c + 1);

  return (
    <div className={styles.wrap}>
      <div className={styles.toolbar}>
        <div className={styles.tabs} role="tablist" aria-label="Interactive automation workflows">
          {(
            [
              {
                id: "invoice",
                icon: FaFileInvoiceDollar,
                label: isId ? "Scan invoice → Finance" : "Invoice OCR → Finance",
              },
              {
                id: "order",
                icon: FaShoppingBag,
                label: isId ? "Order mobile → Dashboard" : "Mobile order → Dashboard",
              },
              {
                id: "lead",
                icon: FaWhatsapp,
                label: isId ? "Lead WA → CRM" : "WhatsApp lead → CRM",
              },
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
                onClick={() => {
                  setMode(item.id);
                  replay();
                }}
              >
                <Icon size={16} aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <button type="button" className={styles.replayBtn} onClick={replay}>
          {isId ? "Putar ulang transisi" : "Replay transition"}
        </button>
      </div>

      <div className={styles.stage}>
        {mode === "invoice" && (
          <div key={`invoice-${stepCount}`} className={`${styles.flowGrid} panelEnter`}>
              <div className={styles.docCard}>
                <div className={styles.docHead}>
                  <span className={styles.docBadge}>
                    <FaFilePdf size={14} aria-hidden="true" />
                    INV-2027-084.pdf
                  </span>
                  <span className={styles.docStatus}>
                    {isId ? "AI OCR" : "AI OCR"}
                  </span>
                </div>
                <div className={styles.docPaper}>
                  <div className={styles.paperRow}>
                    <span className={styles.paperMuted}>Vendor</span>
                    <strong>PT Sinar Logistik</strong>
                  </div>
                  <div className={styles.paperRow}>
                    <span className={styles.paperMuted}>PO reference</span>
                    <strong>PO #4492</strong>
                  </div>
                  <div className={styles.paperRow}>
                    <span className={styles.paperMuted}>{isId ? "PPN 11%" : "VAT 11%"}</span>
                    <strong>Rp 1.828.378</strong>
                  </div>
                  <div className={`${styles.paperRow} ${styles.paperTotal}`.trim()}>
                    <span>{isId ? "Total tagihan" : "Total due"}</span>
                    <strong>Rp 18.450.000</strong>
                  </div>
                </div>
              </div>

              <FlowConnector />

              <div className={styles.panelCard}>
                <div className={styles.panelHead}>
                  <span className={styles.panelEyebrow}>
                    {isId ? "Data terekstrak & antrean approval" : "Extracted fields & approval queue"}
                  </span>
                  <span className={styles.statusOk}>
                    <FaCheck size={12} aria-hidden="true" />
                    {isId ? "Cocok PO" : "PO matched"}
                  </span>
                </div>

                <div className={styles.kvGrid}>
                  <div>
                    <small>Vendor</small>
                    <strong>PT Sinar Logistik</strong>
                  </div>
                  <div>
                    <small>{isId ? "Nomor faktur" : "Invoice no."}</small>
                    <strong>INV-2027-084</strong>
                  </div>
                  <div>
                    <small>{isId ? "Referensi PO" : "PO reference"}</small>
                    <strong>#4492</strong>
                  </div>
                  <div>
                    <small>{isId ? "Nominal" : "Amount"}</small>
                    <strong>Rp 18.450.000</strong>
                  </div>
                </div>

                <div className={styles.railSteps}>
                  <div className={styles.railDone}>
                    <span>1</span>
                    <div>
                      <strong>{isId ? "Dokumen terbaca" : "Invoice captured"}</strong>
                      <small>{isId ? "Tanpa ketik ulang" : "Zero manual entry"}</small>
                    </div>
                  </div>
                  <div className={styles.railDone}>
                    <span>2</span>
                    <div>
                      <strong>{isId ? "Validasi Finance" : "Finance verified"}</strong>
                      <small>Supervisor → Finance</small>
                    </div>
                  </div>
                  <div className={styles.railCurrent}>
                    <span>3</span>
                    <div>
                      <strong>{isId ? "Siap pencairan" : "Ready for payout"}</strong>
                      <small>{isId ? "Antrean Xendit" : "Queued for Xendit"}</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
        )}

        {mode === "order" && (
          <div key={`order-${stepCount}`} className={`${styles.flowGrid} panelEnter`}>
              <div className={styles.docCard}>
                <div className={styles.docHead}>
                  <span className={styles.docBadge}>
                    {isId ? "Checkout mobile" : "Mobile checkout"}
                  </span>
                  <span className={styles.docStatus}>QRIS paid</span>
                </div>
                <strong className={styles.orderCode}>ORD-9041</strong>
                <div className={styles.orderItems}>
                  <div>
                    <span>{isId ? "Paket Grosir A × 4" : "Wholesale Pack A × 4"}</span>
                    <span>Rp 3.600.000</span>
                  </div>
                  <div>
                    <span>{isId ? "Pengiriman Jakarta Selatan" : "Jakarta Courier"}</span>
                    <span>Rp 120.000</span>
                  </div>
                </div>
                <div className={styles.orderTotal}>
                  <span>{isId ? "Total dibayar" : "Total paid"}</span>
                  <strong>Rp 3.720.000</strong>
                </div>
              </div>

              <FlowConnector />

              <div className={styles.panelCard}>
                <div className={styles.panelHead}>
                  <span className={styles.panelEyebrow}>
                    {isId ? "Antrean order & fulfillment" : "Fulfillment queue"}
                  </span>
                  <span className={styles.statusOk}>
                    <FaCheck size={12} aria-hidden="true" />
                    {isId ? "Tersinkron" : "Synced"}
                  </span>
                </div>

                <div className={styles.orderList}>
                  <div className={`${styles.orderRow} ${styles.orderRowActive}`.trim()}>
                    <div>
                      <strong>ORD-9041 · Jakarta Selatan</strong>
                      <small>{isId ? "QRIS lunas · Baru masuk" : "QRIS paid · Newly received"}</small>
                    </div>
                    <span className={styles.rowTagOk}>{isId ? "Siap kirim" : "Ready to ship"}</span>
                  </div>
                  <div className={styles.orderRow}>
                    <div>
                      <strong>ORD-9040 · Surabaya Barat</strong>
                      <small>Virtual Account</small>
                    </div>
                    <span className={styles.rowTagNeutral}>Packing</span>
                  </div>
                  <div className={styles.orderRow}>
                    <div>
                      <strong>ORD-9039 · Bandung Kota</strong>
                      <small>{isId ? "Distributor B2B" : "B2B distributor"}</small>
                    </div>
                    <span className={styles.rowTagNeutral}>{isId ? "Invoice terkirim" : "Invoice sent"}</span>
                  </div>
                </div>
              </div>
            </div>
        )}

        {mode === "lead" && (
          <div key={`lead-${stepCount}`} className={`${styles.flowGrid} panelEnter`}>
              <div className={styles.waCard}>
                <div className={styles.waHead}>
                  <FaWhatsapp size={16} aria-hidden="true" />
                  <span>{isId ? "Pesan WhatsApp masuk" : "Incoming WhatsApp lead"}</span>
                </div>
                <div className={styles.waBody}>
                  <div className={styles.waBubbleIn}>
                    <p>
                      {isId
                        ? "Halo CoreDigital, tim kami butuh web portal B2B & otomasi approval invoice."
                        : "Hi CoreDigital, our team needs a B2B web portal and invoice approval automation."}
                    </p>
                    <small>09:41</small>
                  </div>
                  <div className={styles.waBubbleOut}>
                    <p>
                      {isId
                        ? "Tercatat otomatis di CRM. Engineer senior kami segera membalas."
                        : "Logged into CRM automatically. A senior engineer is replying shortly."}
                    </p>
                    <small>09:41</small>
                  </div>
                </div>
              </div>

              <FlowConnector />

              <div className={styles.panelCard}>
                <div className={styles.panelHead}>
                  <span className={styles.panelEyebrow}>
                    {isId ? "Pipeline CRM otomatis" : "CRM Kanban pipeline"}
                  </span>
                  <span className={styles.statusOk}>
                    <FaCheck size={12} aria-hidden="true" />
                    {isId ? "Otomatis" : "Auto-routed"}
                  </span>
                </div>

                <div className={styles.kanban}>
                  <div className={styles.kanbanCol}>
                    <span className={styles.colHead}>{isId ? "Lead baru" : "New lead"}</span>
                    <div className={`${styles.kanbanCard} ${styles.kanbanNew}`.trim()}>
                      <strong>{isId ? "Portal B2B & OCR" : "B2B portal & OCR"}</strong>
                      <small>{isId ? "Sumber: WhatsApp" : "Source: WhatsApp"}</small>
                    </div>
                  </div>
                  <div className={styles.kanbanCol}>
                    <span className={styles.colHead}>{isId ? "Terverifikasi" : "Qualified"}</span>
                    <div className={styles.kanbanCard}>
                      <strong>{isId ? "Web korporat SEO" : "Corporate SEO site"}</strong>
                      <small>Assigned: Engineer</small>
                    </div>
                  </div>
                  <div className={styles.kanbanCol}>
                    <span className={styles.colHead}>{isId ? "Call terjadwal" : "Call booked"}</span>
                    <div className={styles.kanbanCard}>
                      <strong>{isId ? "Redesign e-commerce" : "Commerce redesign"}</strong>
                      <small>15-min discovery</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
        )}
      </div>
    </div>
  );
}
