"use client";

import { FaWhatsapp } from "react-icons/fa";
import { getWhatsAppHref } from "@/data/site";
import { useLocale } from "../LocaleProvider";
import HatchedDivider from "../ui/HatchedDivider";
import StadiumHeader from "../ui/StadiumHeader";
import SyncedDeviceFlow from "./SyncedDeviceFlow";
import styles from "./InteractiveShowcase.module.css";

export default function InteractiveShowcase() {
  const { isId } = useLocale();
  const waHref = getWhatsAppHref(
    isId
      ? "Halo CoreDigital, saya tertarik membangun alur kerja otomasi HP ke dashboard untuk bisnis kami."
      : "Hi CoreDigital, I'm interested in building an automated mobile-to-dashboard workflow for our business."
  );

  return (
    <section id="showcase" className={styles.section}>
      <HatchedDivider />
      <StadiumHeader
        eyebrow={isId ? "Demo Interaktif" : "Interactive Showcase"}
        index="Live"
        titlePrimary={isId ? "Lihat cara kerjanya," : "See it work,"}
        titleSecondary={isId ? "bukan sekadar slide." : "not just slides."}
        aside={
          <p>
            {isId
              ? "Simulasi langsung bagaimana aksi dari tim atau pelanggan di HP langsung masuk ke dashboard manajemen secara real-time."
              : "A live preview of how field or team actions sync straight into an automated management dashboard in real time."}
          </p>
        }
      />

      <div className={styles.rail}>
        <div className={styles.block}>
          <div className={styles.blockHead}>
            <div>
              <span className={styles.blockTag}>
                {isId ? "OTOMASI END-TO-END" : "END-TO-END AUTOMATION"}
              </span>
              <h3 className={styles.blockTitle}>
                {isId
                  ? "HP → Dashboard Otomatis (Real-time)"
                  : "Phone → Automated Dashboard (Real-time)"}
              </h3>
              <p className={styles.blockDesc}>
                {isId
                  ? "Invoice discan atau pesanan masuk dari HP langsung terkirim ke dashboard keuangan dan persetujuan — tanpa salin ulang di spreadsheet."
                  : "An invoice scan or customer order on mobile pulses directly into your finance and approval dashboard — zero manual spreadsheet entry."}
              </p>
            </div>
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className={`btn btn-ghost ${styles.demoCta}`}
            >
              <FaWhatsapp size={15} aria-hidden="true" />
              {isId ? "Diskusi otomasi →" : "Discuss automation →"}
            </a>
          </div>

          <SyncedDeviceFlow />
        </div>
      </div>
    </section>
  );
}
