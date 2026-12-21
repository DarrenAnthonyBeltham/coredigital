import {
  FaWhatsapp,
  FaMapMarkerAlt,
  FaShieldAlt,
  FaComments,
  FaCalendarAlt,
  FaLinkedin,
  FaLock,
  FaCheckCircle,
} from "react-icons/fa";
import { getWhatsAppHref, site } from "@/data/site";
import BrandMark from "../ui/BrandMark";
import styles from "./StudioSnapshotCard.module.css";

export default function StudioSnapshotCard() {
  const waHref = getWhatsAppHref(
    "Hi CoreDigital, I read about the studio and would like to discuss a project."
  );

  return (
    <div className={styles.card}>
      {/* Studio Identity Header */}
      <div className={styles.head}>
        <div className={styles.identity}>
          <BrandMark size={40} idPrefix="cd-about" />
          <div>
            <strong className={styles.name}>CoreDigital Studio</strong>
            <span className={styles.role}>Senior-led Engineering · Jakarta</span>
          </div>
        </div>
        <span className={styles.status}>
          <i aria-hidden="true" />
          Q1 2027 Open
        </span>
      </div>

      {/* Founder / Lead Engineer Verification Block */}
      <div className={styles.founderBox}>
        <div>
          <small className={styles.founderLabel}>FOUNDER &amp; LEAD ENGINEER</small>
          <strong className={styles.founderName}>Darren Anthony Beltham</strong>
          <span className={styles.founderMeta}>
            Full-Stack Web &amp; Automation · Jakarta, Indonesia
          </span>
        </div>
        <a
          href="https://www.linkedin.com/in/darrenanthonybeltham"
          target="_blank"
          rel="noreferrer"
          className={styles.linkedinBtn}
          aria-label="Verify on LinkedIn"
        >
          <FaLinkedin size={15} aria-hidden="true" />
          LinkedIn
        </a>
      </div>

      {/* How the Studio Actually Works */}
      <div className={styles.pillars}>
        <div className={styles.pillar}>
          <span className={styles.icon}>
            <FaComments size={14} aria-hidden="true" />
          </span>
          <div>
            <strong>Direct Senior Access</strong>
            <p>Work directly with the engineer architecting your platform — no account-manager layers.</p>
          </div>
        </div>

        <div className={styles.pillar}>
          <span className={styles.icon}>
            <FaMapMarkerAlt size={14} aria-hidden="true" />
          </span>
          <div>
            <strong>Jakarta HQ · ID &amp; SEA Reach</strong>
            <p>Fluent in Bahasa Indonesia &amp; English for local enterprises and regional Singapore teams.</p>
          </div>
        </div>

        <div className={styles.pillar}>
          <span className={styles.icon}>
            <FaShieldAlt size={14} aria-hidden="true" />
          </span>
          <div>
            <strong>100% Client IP Ownership</strong>
            <p>Repositories, cloud billing, domains, and docs stay under your company from day one.</p>
          </div>
        </div>
      </div>

      {/* Procurement & Trust Badges */}
      <div className={styles.trustRow}>
        <span className={styles.trustPill}>
          <FaLock size={10} aria-hidden="true" />
          NDA-Ready
        </span>
        <span className={styles.trustPill}>
          <FaCheckCircle size={10} aria-hidden="true" />
          Post-Launch Warranty
        </span>
      </div>

      {/* Low-Friction Actions */}
      <div className={styles.actions}>
        <a href={waHref} target="_blank" rel="noreferrer" className={styles.waBtn}>
          <FaWhatsapp size={15} aria-hidden="true" />
          Chat on WhatsApp
        </a>
        <a href={site.bookingUrl} target="_blank" rel="noreferrer" className={styles.callBtn}>
          <FaCalendarAlt size={12} aria-hidden="true" />
          15-min call
        </a>
      </div>
    </div>
  );
}
