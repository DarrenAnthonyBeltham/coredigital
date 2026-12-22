"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FaFileInvoiceDollar,
  FaShoppingBag,
  FaWhatsapp,
  FaCheckCircle,
  FaArrowRight,
  FaFilePdf,
  FaBolt,
} from "react-icons/fa";
import { useLocale } from "../LocaleProvider";
import styles from "./SyncedDeviceFlow.module.css";

type FlowMode = "invoice" | "order" | "lead";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function SyncedDeviceFlow() {
  const { isId } = useLocale();
  const [mode, setMode] = useState<FlowMode>("invoice");
  const [pulseCount, setPulseCount] = useState(0);

  const trigger = () => setPulseCount((c) => c + 1);

  return (
    <div className={styles.wrap}>
      <div className={styles.toolbar}>
        <div className={styles.tabs} role="tablist" aria-label="Interactive automation workflows">
          {(
            [
              {
                id: "invoice",
                icon: FaFileInvoiceDollar,
                label: isId ? "Scan Invoice → Finance" : "Invoice OCR → Finance",
              },
              {
                id: "order",
                icon: FaShoppingBag,
                label: isId ? "Order HP → Dashboard" : "Mobile Order → Dashboard",
              },
              {
                id: "lead",
                icon: FaWhatsapp,
                label: isId ? "Lead WA → CRM Sales" : "WhatsApp Lead → CRM",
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
                  trigger();
                }}
              >
                <Icon size={13} aria-hidden="true" />
                {item.label}
              </button>
            );
          })}
        </div>

        <button type="button" className={styles.replayBtn} onClick={trigger}>
          <FaBolt size={11} aria-hidden="true" />
          {isId ? "Uji alur live" : "Simulate flow"}
        </button>
      </div>

      <div className={styles.stage}>
        <AnimatePresence mode="wait" initial={false}>
          {mode === "invoice" && (
            <motion.div
              key={`invoice-${pulseCount}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: EASE }}
              className={styles.ocrGrid}
            >
              {/* Left: Scanned Document Sheet */}
              <div className={styles.docCard}>
                <div className={styles.docHead}>
                  <span className={styles.docBadge}>
                    <FaFilePdf size={11} aria-hidden="true" />
                    INV-2027-084.pdf
                  </span>
                  <span className={styles.liveLabel}>
                    {isId ? "Memindai AI OCR" : "AI OCR scanning"}
                  </span>
                </div>
                <div className={styles.docPaper}>
                  <div className={styles.laserLine} aria-hidden="true" />
                  <div className={styles.paperRow}>
                    <span className={styles.paperMuted}>{isId ? "VENDOR" : "VENDOR"}</span>
                    <strong>PT Sinar Logistik</strong>
                  </div>
                  <div className={styles.paperRow}>
                    <span className={styles.paperMuted}>PO REF</span>
                    <strong>PO #4492</strong>
                  </div>
                  <div className={styles.paperRow}>
                    <span className={styles.paperMuted}>{isId ? "PPN 11%" : "TAX 11%"}</span>
                    <strong>Rp 1.828.000</strong>
                  </div>
                  <div className={`${styles.paperRow} ${styles.paperTotal}`.trim()}>
                    <span>{isId ? "TOTAL TAGIHAN" : "TOTAL DUE"}</span>
                    <strong>Rp 18.450.000</strong>
                  </div>
                </div>
              </div>

              <div className={styles.connector} aria-hidden="true">
                <FaArrowRight size={14} />
              </div>

              {/* Right: Extracted Structured Fields + Approval Queue */}
              <div className={styles.panelCard}>
                <div className={styles.panelHead}>
                  <span className={styles.panelEyebrow}>
                    {isId ? "DATA TEREKSTRAK & PERSETUJUAN" : "EXTRACTED FIELDS & APPROVAL QUEUE"}
                  </span>
                  <span className={styles.statusOk}>
                    <FaCheckCircle size={10} aria-hidden="true" />
                    {isId ? "Cocok PO" : "PO Matched"}
                  </span>
                </div>

                <div className={styles.kvGrid}>
                  <div>
                    <small>{isId ? "Vendor" : "Vendor"}</small>
                    <strong>PT Sinar Logistik</strong>
                  </div>
                  <div>
                    <small>{isId ? "Nomor Faktur" : "Invoice No."}</small>
                    <strong>INV-2027-084</strong>
                  </div>
                  <div>
                    <small>{isId ? "Referensi PO" : "PO Reference"}</small>
                    <strong>#4492 ✓</strong>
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
                      <small>{isId ? "Otomatis tanpa ketik ulang" : "Zero manual re-keying"}</small>
                    </div>
                  </div>
                  <div className={styles.railDone}>
                    <span>2</span>
                    <div>
                      <strong>{isId ? "Validasi Finance" : "Finance verified"}</strong>
                      <small>{isId ? "Supervisor → Finance" : "Supervisor → Finance"}</small>
                    </div>
                  </div>
                  <div className={styles.railCurrent}>
                    <span>3</span>
                    <div>
                      <strong>{isId ? "Siap pencairan" : "Ready for payout"}</strong>
                      <small>{isId ? "Terhubung ke gateway bank" : "Queued for payment API"}</small>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {mode === "order" && (
            <motion.div
              key={`order-${pulseCount}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: EASE }}
              className={styles.orderGrid}
            >
              {/* Left: Mobile Checkout Card */}
              <div className={styles.mobileCard}>
                <div className={styles.mobileTop}>
                  <span>{isId ? "CHECKOUT MOBILE" : "MOBILE CHECKOUT"}</span>
                  <span className={styles.paidChip}>QRIS PAID</span>
                </div>
                <strong className={styles.orderCode}>ORD-9041</strong>
                <div className={styles.orderItems}>
                  <div>
                    <span>{isId ? "Paket Grosir A × 4" : "Wholesale Pack A × 4"}</span>
                    <span>Rp 3.600.000</span>
                  </div>
                  <div>
                    <span>{isId ? "Ongkir Jakarta Selatan" : "Jakarta Courier"}</span>
                    <span>Rp 120.000</span>
                  </div>
                </div>
                <div className={styles.orderTotal}>
                  <span>{isId ? "Total Dibayar" : "Total Paid"}</span>
                  <strong>Rp 3.720.000</strong>
                </div>
              </div>

              <div className={styles.connector} aria-hidden="true">
                <FaArrowRight size={14} />
              </div>

              {/* Right: Fulfillment Console */}
              <div className={styles.panelCard}>
                <div className={styles.panelHead}>
                  <span className={styles.panelEyebrow}>
                    {isId ? "ANTREAN ORDER & FULFILLMENT" : "LIVE FULFILLMENT QUEUE"}
                  </span>
                  <span className={styles.statusOk}>
                    <FaCheckCircle size={10} aria-hidden="true" />
                    {isId ? "Tersinkron" : "Synced"}
                  </span>
                </div>

                <div className={styles.orderList}>
                  <div className={`${styles.orderRow} ${styles.orderRowActive}`.trim()}>
                    <div>
                      <strong>ORD-9041 · Jakarta Selatan</strong>
                      <small>{isId ? "QRIS lunas · Baru masuk" : "QRIS paid · Just arrived"}</small>
                    </div>
                    <span className={styles.rowTagGreen}>{isId ? "Siap kirim" : "Ready to ship"}</span>
                  </div>
                  <div className={styles.orderRow}>
                    <div>
                      <strong>ORD-9040 · Surabaya Barat</strong>
                      <small>{isId ? "Virtual Account" : "Virtual Account"}</small>
                    </div>
                    <span className={styles.rowTagBlue}>{isId ? "Packing" : "Packing"}</span>
                  </div>
                  <div className={styles.orderRow}>
                    <div>
                      <strong>ORD-9039 · Bandung Kota</strong>
                      <small>{isId ? "Distributor B2B" : "B2B Distributor"}</small>
                    </div>
                    <span className={styles.rowTagBlue}>{isId ? "Invoice terkirim" : "Invoice sent"}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {mode === "lead" && (
            <motion.div
              key={`lead-${pulseCount}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: EASE }}
              className={styles.leadGrid}
            >
              {/* Left: WhatsApp Chat Preview */}
              <div className={styles.waCard}>
                <div className={styles.waHead}>
                  <FaWhatsapp size={15} aria-hidden="true" />
                  <span>{isId ? "Pesan WhatsApp Masuk" : "Incoming WhatsApp Lead"}</span>
                </div>
                <div className={styles.waBody}>
                  <div className={styles.waBubbleIn}>
                    <p>
                      {isId
                        ? "Halo CoreDigital, tim kami butuh web portal B2B & otomasi approval invoice."
                        : "Hi CoreDigital, our team needs a B2B web portal & invoice approval automation."}
                    </p>
                    <small>09:41</small>
                  </div>
                  <div className={styles.waBubbleOut}>
                    <p>
                      {isId
                        ? "Siap! Pesan langsung tercatat di CRM & tim engineer kami segera membalas."
                        : "Logged automatically into CRM — a senior engineer is replying shortly."}
                    </p>
                    <small>09:41 ✓✓</small>
                  </div>
                </div>
              </div>

              <div className={styles.connector} aria-hidden="true">
                <FaArrowRight size={14} />
              </div>

              {/* Right: 3-Column CRM Kanban Pipeline */}
              <div className={styles.panelCard}>
                <div className={styles.panelHead}>
                  <span className={styles.panelEyebrow}>
                    {isId ? "PIPELINE CRM OTOMATIS" : "AUTOMATED CRM KANBAN PIPELINE"}
                  </span>
                  <span className={styles.statusOk}>
                    <FaCheckCircle size={10} aria-hidden="true" />
                    {isId ? "Otomatis" : "Auto-routed"}
                  </span>
                </div>

                <div className={styles.kanban}>
                  <div className={styles.kanbanCol}>
                    <span className={styles.colHead}>{isId ? "Lead Baru" : "New Lead"}</span>
                    <div className={`${styles.kanbanCard} ${styles.kanbanNew}`.trim()}>
                      <strong>{isId ? "Portal B2B & OCR" : "B2B Portal & OCR"}</strong>
                      <small>{isId ? "Sumber: WhatsApp" : "Source: WhatsApp"}</small>
                    </div>
                  </div>
                  <div className={styles.kanbanCol}>
                    <span className={styles.colHead}>{isId ? "Terverifikasi" : "Qualified"}</span>
                    <div className={styles.kanbanCard}>
                      <strong>{isId ? "Web Korporat SEO" : "SEO Corp Platform"}</strong>
                      <small>{isId ? "Assigned: Engineer" : "Assigned: Engineer"}</small>
                    </div>
                  </div>
                  <div className={styles.kanbanCol}>
                    <span className={styles.colHead}>{isId ? "Call Terjadwal" : "Call Booked"}</span>
                    <div className={styles.kanbanCard}>
                      <strong>{isId ? "Redesign E-Commerce" : "E-Commerce Redesign"}</strong>
                      <small>{isId ? "15-min discovery" : "15-min discovery"}</small>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
