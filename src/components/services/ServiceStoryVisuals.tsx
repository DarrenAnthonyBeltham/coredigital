import {
  FaCheckCircle,
  FaFilePdf,
  FaArrowRight,
  FaShieldAlt,
  FaGlobe,
  FaWhatsapp,
  FaBolt,
  FaSearch,
  FaShoppingBag,
  FaChartLine,
} from "react-icons/fa";
import type { ServiceVisualKind } from "../three/ServiceHero3D";
import styles from "./ServiceStoryVisuals.module.css";

export function FeatureMockupVisual({
  kind,
  index,
}: {
  kind: ServiceVisualKind;
  index: number;
}) {
  // ===================================================
  // AUTOMATION / AI OCR UI MOCKUPS
  // ===================================================
  if (kind === "automation") {
    if (index === 0) {
      return (
        <div className={styles.stage}>
          <div className={styles.card}>
            <div className={styles.bar}>
              <span className={styles.barTitle}>AI OCR · Document Extraction</span>
              <span className={styles.pillGreen}>99% Accurate</span>
            </div>
            <div className={styles.ocrGrid}>
              <div className={styles.ocrDoc}>
                <FaFilePdf size={22} className={styles.pdfIcon} aria-hidden="true" />
                <span className={styles.docName}>INV-2026-0842.pdf</span>
                <div className={styles.fakeLines}>
                  <i /> <i /> <i />
                </div>
                <span className={styles.scanTag}>Scanning automatically…</span>
              </div>
              <FaArrowRight className={styles.midArrow} aria-hidden="true" />
              <div className={styles.ocrParsed}>
                <div>
                  <span>Vendor</span>
                  <strong>Sinar Logistics</strong>
                </div>
                <div>
                  <span>Invoice No.</span>
                  <strong>INV-2026-0842</strong>
                </div>
                <div>
                  <span>Amount</span>
                  <strong className={styles.accentText}>IDR 18,450,000</strong>
                </div>
                <div>
                  <span>Due Date</span>
                  <strong>30 Days</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }
    if (index === 1) {
      return (
        <div className={styles.stage}>
          <div className={styles.card}>
            <div className={styles.bar}>
              <span className={styles.barTitle}>Multi-Level Approval Flow</span>
              <span className={styles.pillBlue}>Automated</span>
            </div>
            <div className={styles.chain}>
              {[
                { lvl: "Level 1", role: "Ops Supervisor", status: "Approved", done: true },
                { lvl: "Level 2", role: "Finance Manager", status: "Approved", done: true },
                { lvl: "Level 3", role: "Director", status: "Ready to Disburse", done: false },
              ].map((s) => (
                <div key={s.lvl} className={`${styles.chainRow} ${s.done ? styles.chainDone : ""}`}>
                  <span className={styles.chainLvl}>{s.lvl}</span>
                  <strong>{s.role}</strong>
                  <span className={s.done ? styles.pillGreen : styles.pillAmber}>
                    {s.done && <FaCheckCircle size={10} aria-hidden="true" />} {s.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }
    if (index === 2) {
      return (
        <div className={styles.stage}>
          <div className={styles.card}>
            <div className={styles.bar}>
              <span className={styles.barTitle}>Disbursement &amp; API Sync</span>
              <span className={styles.pillGreen}>Connected</span>
            </div>
            <div className={styles.payoutBox}>
              <div className={styles.payoutTop}>
                <span>Total Disbursement Batch #14</span>
                <strong>IDR 64,200,000</strong>
              </div>
              <div className={styles.apiChips}>
                <span>Payment Gateway</span>
                <span>→</span>
                <span>Vendor Account</span>
                <span>→</span>
                <span>Accounting Ledger</span>
              </div>
              <div className={styles.payoutRow}>
                <span>3 verified vendors</span>
                <span className={styles.okText}>Ready to execute ✓</span>
              </div>
            </div>
          </div>
        </div>
      );
    }
    return (
      <div className={styles.stage}>
        <div className={styles.card}>
          <div className={styles.bar}>
            <span className={styles.barTitle}>Audit Trail &amp; Access Control</span>
            <FaShieldAlt className={styles.shieldIcon} aria-hidden="true" />
          </div>
          <div className={styles.auditList}>
            <div>
              <strong>09:14</strong>
              <span>Invoice uploaded &amp; scanned by AI OCR</span>
              <em>AP Staff</em>
            </div>
            <div>
              <strong>09:18</strong>
              <span>Amount verified &amp; approved at Level 1</span>
              <em>Ops Manager</em>
            </div>
            <div>
              <strong>09:42</strong>
              <span>Disbursement scheduled with permanent log</span>
              <em>Finance Head</em>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ===================================================
  // HIGH-PERFORMANCE WEB PLATFORM UI MOCKUPS
  // ===================================================
  if (kind === "web") {
    if (index === 0) {
      return (
        <div className={styles.stage}>
          <div className={styles.card}>
            <div className={styles.bar}>
              <span className={styles.barTitle}>Performance Score &amp; Core Web Vitals</span>
              <span className={styles.pillGreen}>
                <FaBolt size={10} aria-hidden="true" /> Blazing Fast
              </span>
            </div>
            <div className={styles.scoreGrid}>
              {[
                { label: "Performance", val: "98" },
                { label: "SEO", val: "100" },
                { label: "Mobile UX", val: "97" },
                { label: "LCP", val: "0.9s" },
              ].map((m) => (
                <div key={m.label} className={styles.scoreCard}>
                  <strong>{m.val}</strong>
                  <span>{m.label}</span>
                </div>
              ))}
            </div>
            <div className={styles.speedBar}>
              <span style={{ width: "96%" }} />
            </div>
          </div>
        </div>
      );
    }
    if (index === 1) {
      return (
        <div className={styles.stage}>
          <div className={styles.card}>
            <div className={styles.bar}>
              <span className={styles.barTitle}>Marketer-Friendly CMS</span>
              <span className={styles.pillBlue}>No-Code</span>
            </div>
            <div className={styles.cmsMock}>
              <div className={styles.cmsRow}>
                <span>Page Title</span>
                <strong>Enterprise Solutions for Modern Business</strong>
              </div>
              <div className={styles.cmsRow}>
                <span>Meta SEO</span>
                <strong>Auto-filled + Google preview</strong>
              </div>
              <div className={styles.cmsFooter}>
                <span className={styles.pillGreen}>Draft ready to publish</span>
                <span className={styles.fakeBtn}>Publish Live →</span>
              </div>
            </div>
          </div>
        </div>
      );
    }
    if (index === 2) {
      return (
        <div className={styles.stage}>
          <div className={styles.card}>
            <div className={styles.bar}>
              <span className={styles.barTitle}>Global Technical SEO &amp; Regional Reach</span>
              <FaGlobe className={styles.shieldIcon} aria-hidden="true" />
            </div>
            <div className={styles.localeGrid}>
              <div className={styles.localeCard}>
                <span className={styles.localeTag}>English · Global</span>
                <strong>/services/web-platforms</strong>
                <p>Targeting local and regional search intent</p>
              </div>
              <div className={styles.localeCard}>
                <span className={styles.localeTag}>Technical SEO</span>
                <strong>JSON-LD · Sitemaps · Core Web Vitals</strong>
                <p>Ready to reach Singapore &amp; SEA clients</p>
              </div>
            </div>
          </div>
        </div>
      );
    }
    return (
      <div className={styles.stage}>
        <div className={styles.card}>
          <div className={styles.bar}>
            <span className={styles.barTitle}>Lead Tracking &amp; WhatsApp</span>
            <span className={styles.pillGreen}>
              <FaWhatsapp size={11} aria-hidden="true" /> Live
            </span>
          </div>
          <div className={styles.leadGrid}>
            <div className={styles.leadBox}>
              <span>Organic Source (Google)</span>
              <strong>+62% leads</strong>
            </div>
            <div className={styles.leadBox}>
              <span>WhatsApp CTA Clicks</span>
              <strong>Tracked in GA4</strong>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ===================================================
  // E-COMMERCE & CONVERSION UI MOCKUPS
  // ===================================================
  if (index === 0) {
    return (
      <div className={styles.stage}>
        <div className={styles.card}>
          <div className={styles.bar}>
            <span className={styles.barTitle}>Instant Catalog Filters</span>
            <FaSearch className={styles.shieldIcon} aria-hidden="true" />
          </div>
          <div className={styles.filterPills}>
            <span className={styles.fpActive}>All</span>
            <span>Best Sellers</span>
            <span>Ready Stock</span>
            <span>B2B Wholesale</span>
          </div>
          <div className={styles.prodRow}>
            {[1, 2, 3].map((n) => (
              <div key={n} className={styles.prodTile}>
                <div className={styles.prodThumb} />
                <strong />
                <span />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }
  if (index === 1) {
    return (
      <div className={styles.stage}>
        <div className={styles.card}>
          <div className={styles.bar}>
            <span className={styles.barTitle}>B2B, Agent &amp; Multi-Seller Portal</span>
            <span className={styles.pillBlue}>Multi-Role</span>
          </div>
          <div className={styles.chain}>
            <div className={styles.chainRow}>
              <span className={styles.chainLvl}>Retail</span>
              <strong>Standard pricing &amp; fast checkout</strong>
            </div>
            <div className={styles.chainRow}>
              <span className={styles.chainLvl}>Agent</span>
              <strong>Tiered wholesale pricing &amp; invoicing</strong>
            </div>
            <div className={styles.chainRow}>
              <span className={styles.chainLvl}>Admin</span>
              <strong>Centralized stock control &amp; reporting</strong>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (index === 2) {
    return (
      <div className={styles.stage}>
        <div className={styles.card}>
          <div className={styles.bar}>
            <span className={styles.barTitle}>Checkout Mobile-First</span>
            <FaShoppingBag className={styles.shieldIcon} aria-hidden="true" />
          </div>
          <div className={styles.payoutBox}>
            <div className={styles.payoutTop}>
              <span>Order Summary</span>
              <strong>One-Step Checkout</strong>
            </div>
            <div className={styles.apiChips}>
              <span>Cart</span>
              <span>→</span>
              <span>QRIS / VA / Card</span>
              <span>→</span>
              <span>WA Notification</span>
            </div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className={styles.stage}>
      <div className={styles.card}>
        <div className={styles.bar}>
          <span className={styles.barTitle}>Funnel Analytics &amp; Product SEO</span>
          <FaChartLine className={styles.shieldIcon} aria-hidden="true" />
        </div>
        <div className={styles.miniBars}>
          {[42, 58, 52, 74, 86, 95].map((h, i) => (
            <span key={i} style={{ height: `${h}%` }} />
          ))}
        </div>
        <p className={styles.miniNote}>Track best-selling products &amp; buyer drop-off points live.</p>
      </div>
    </div>
  );
}
