import {
  FaCalendarAlt,
  FaCheck,
  FaComments,
  FaLinkedin,
  FaLock,
  FaMapMarkerAlt,
  FaShieldAlt,
  FaWhatsapp,
} from "@/components/ui/Icons";
import { getWhatsAppHref, site } from "@/data/site";
import BrandMark from "../ui/BrandMark";
import styles from "./StudioSnapshotCard.module.css";

export default function StudioSnapshotCard() {
  const waHref = getWhatsAppHref(
    "Hi CoreDigital, I read about the studio and would like to discuss a project."
  );

  return (
    <div className={styles.card}>
      <div className={styles.head}>
        <div className={styles.identity}>
          <BrandMark size={36} />
          <div>
            <strong className={styles.name}>CoreDigital Studio</strong>
            <span className={styles.role}>Senior-led engineering · Jakarta</span>
          </div>
        </div>
        <span className={styles.status}>Q1 2027</span>
      </div>

      <div className={styles.founderBox}>
        <div>
          <small className={styles.founderLabel}>Founder &amp; principal engineer</small>
          <strong className={styles.founderName}>{site.founder.name}</strong>
          <span className={styles.founderMeta}>
            Full-stack web &amp; automation · Jakarta, Indonesia
          </span>
        </div>
        <a
          href={site.founder.linkedin}
          target="_blank"
          rel="noreferrer"
          className={styles.linkedinBtn}
          aria-label="Verify on LinkedIn"
        >
          <FaLinkedin size={16} aria-hidden="true" />
          <span>LinkedIn</span>
        </a>
      </div>

      <div className={styles.pillars}>
        <div className={styles.pillar}>
          <span className={styles.icon}>
            <FaComments size={16} aria-hidden="true" />
          </span>
          <div>
            <strong>Direct senior access</strong>
            <p>Work directly with the engineer architecting your platform, with no account-manager layers.</p>
          </div>
        </div>

        <div className={styles.pillar}>
          <span className={styles.icon}>
            <FaMapMarkerAlt size={16} aria-hidden="true" />
          </span>
          <div>
            <strong>Jakarta HQ · SEA reach</strong>
            <p>Bilingual EN/ID delivery for Indonesian operations and regional Singapore teams.</p>
          </div>
        </div>

        <div className={styles.pillar}>
          <span className={styles.icon}>
            <FaShieldAlt size={16} aria-hidden="true" />
          </span>
          <div>
            <strong>100% client IP ownership</strong>
            <p>Repositories, cloud billing, domains, and docs stay under your company from day one.</p>
          </div>
        </div>
      </div>

      <div className={styles.trustRow}>
        <span className={styles.trustTag}>
          <FaLock size={12} aria-hidden="true" />
          <span>NDA-ready</span>
        </span>
        <span className={styles.trustTag}>
          <FaCheck size={12} aria-hidden="true" />
          <span>Post-launch warranty</span>
        </span>
      </div>

      <div className={styles.actions}>
        <a href={waHref} target="_blank" rel="noreferrer" className="btn btn-inverted">
          <FaWhatsapp size={16} aria-hidden="true" />
          <span>Chat on WhatsApp</span>
        </a>
        <a href={site.bookingUrl} target="_blank" rel="noreferrer" className="btn btn-dark-ghost">
          <FaCalendarAlt size={16} aria-hidden="true" />
          <span>15-min call</span>
        </a>
      </div>
    </div>
  );
}
