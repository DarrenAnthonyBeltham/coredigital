"use client";

import { FaArrowRight, FaWhatsapp } from "@/components/ui/Icons";
import { getWhatsAppHref } from "@/data/site";
import { useLocale } from "../LocaleProvider";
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
      <StadiumHeader
        eyebrow={isId ? "Pratinjau alur kerja" : "Interactive workflow"}
        titlePrimary={isId ? "Lihat bagaimana data mengalir," : "See how operational data flows,"}
        titleSecondary={isId ? "bukan sekadar slide" : "not just slides"}
        aside={
          <p>
            {isId
              ? "Simulasi alur bagaimana dokumen atau pesanan dari lapangan masuk ke dashboard keuangan dan persetujuan tanpa salin ulang."
              : "Inspect how an invoice capture, mobile order, or WhatsApp inquiry moves into structured finance and CRM views."}
          </p>
        }
      />

      <div className={styles.rail}>
        <div className={styles.block}>
          <div className={styles.blockHead}>
            <div>
              <span className={styles.blockTag}>
                {isId ? "Otomasi operasional" : "Operational workflow"}
              </span>
              <h3 className={styles.blockTitle}>
                {isId
                  ? "Dokumen & HP ke dashboard terstruktur"
                  : "Document & mobile input to structured dashboard"}
              </h3>
              <p className={styles.blockDesc}>
                {isId
                  ? "Pilih salah satu skenario di bawah untuk meninjau struktur data dan tahapan persetujuan tanpa entri spreadsheet berulang."
                  : "Switch scenarios below to inspect structured extraction, fulfillment state, and CRM routing without manual spreadsheet entry."}
              </p>
            </div>
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className={`btn btn-ghost ${styles.demoCta}`}
            >
              <FaWhatsapp size={16} aria-hidden="true" />
              <span>{isId ? "Diskusi otomasi" : "Discuss automation"}</span>
              <FaArrowRight size={14} aria-hidden="true" />
            </a>
          </div>

          <SyncedDeviceFlow />
        </div>
      </div>
    </section>
  );
}
