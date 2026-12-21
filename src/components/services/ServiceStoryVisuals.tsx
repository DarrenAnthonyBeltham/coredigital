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
              <span className={styles.barTitle}>AI OCR · Ekstraksi Dokumen</span>
              <span className={styles.pillGreen}>Akurat 99%</span>
            </div>
            <div className={styles.ocrGrid}>
              <div className={styles.ocrDoc}>
                <FaFilePdf size={22} className={styles.pdfIcon} aria-hidden="true" />
                <span className={styles.docName}>INV-2026-0842.pdf</span>
                <div className={styles.fakeLines}>
                  <i /> <i /> <i />
                </div>
                <span className={styles.scanTag}>Memindai otomatis…</span>
              </div>
              <FaArrowRight className={styles.midArrow} aria-hidden="true" />
              <div className={styles.ocrParsed}>
                <div>
                  <span>Vendor</span>
                  <strong>PT Sinar Logistik</strong>
                </div>
                <div>
                  <span>No. Faktur</span>
                  <strong>INV-2026-0842</strong>
                </div>
                <div>
                  <span>Nominal</span>
                  <strong className={styles.accentText}>Rp 18.450.000</strong>
                </div>
                <div>
                  <span>Jatuh Tempo</span>
                  <strong>30 Hari</strong>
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
              <span className={styles.barTitle}>Alur Approval Multi-Level</span>
              <span className={styles.pillBlue}>Otomatis</span>
            </div>
            <div className={styles.chain}>
              {[
                { lvl: "Level 1", role: "Supervisor Ops", status: "Disetujui", done: true },
                { lvl: "Level 2", role: "Manajer Keuangan", status: "Disetujui", done: true },
                { lvl: "Level 3", role: "Direktur", status: "Siap Cair", done: false },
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
              <span className={styles.barTitle}>Pencairan &amp; Sinkronisasi API</span>
              <span className={styles.pillGreen}>Terhubung</span>
            </div>
            <div className={styles.payoutBox}>
              <div className={styles.payoutTop}>
                <span>Total Pencairan Batch #14</span>
                <strong>Rp 64.200.000</strong>
              </div>
              <div className={styles.apiChips}>
                <span>Payment Gateway</span>
                <span>→</span>
                <span>Rekening Vendor</span>
                <span>→</span>
                <span>Jurnal Akuntansi</span>
              </div>
              <div className={styles.payoutRow}>
                <span>3 vendor terverifikasi</span>
                <span className={styles.okText}>Siap dieksekusi ✓</span>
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
            <span className={styles.barTitle}>Audit Trail &amp; Kontrol Akses</span>
            <FaShieldAlt className={styles.shieldIcon} aria-hidden="true" />
          </div>
          <div className={styles.auditList}>
            <div>
              <strong>09:14</strong>
              <span>Invoice diunggah &amp; dipindai AI OCR</span>
              <em>Staf AP</em>
            </div>
            <div>
              <strong>09:18</strong>
              <span>Nominal diverifikasi &amp; disetujui Level 1</span>
              <em>Manajer Ops</em>
            </div>
            <div>
              <strong>09:42</strong>
              <span>Pencairan dijadwalkan dengan log permanen</span>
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
              <span className={styles.barTitle}>Skor Performa &amp; Core Web Vitals</span>
              <span className={styles.pillGreen}>
                <FaBolt size={10} aria-hidden="true" /> Sangat Cepat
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
              <span className={styles.barTitle}>CMS Praktis Tim Marketing</span>
              <span className={styles.pillBlue}>Tanpa Coding</span>
            </div>
            <div className={styles.cmsMock}>
              <div className={styles.cmsRow}>
                <span>Judul Halaman</span>
                <strong>Solusi Enterprise untuk Bisnis Modern</strong>
              </div>
              <div className={styles.cmsRow}>
                <span>Meta SEO</span>
                <strong>Terisi otomatis + preview Google</strong>
              </div>
              <div className={styles.cmsFooter}>
                <span className={styles.pillGreen}>Draft siap terbit</span>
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
              <span className={styles.barTitle}>SEO Multi-Bahasa &amp; Regional</span>
              <FaGlobe className={styles.shieldIcon} aria-hidden="true" />
            </div>
            <div className={styles.localeGrid}>
              <div className={styles.localeCard}>
                <span className={styles.localeTag}>ID · Default</span>
                <strong>/layanan/website-custom</strong>
                <p>Target kata kunci lokal Jakarta &amp; Indonesia</p>
              </div>
              <div className={styles.localeCard}>
                <span className={styles.localeTag}>EN · Regional</span>
                <strong>/en/services/web-platforms</strong>
                <p>Siap menjangkau klien Singapura &amp; SEA</p>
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
            <span className={styles.barTitle}>Pelacakan Prospek &amp; WhatsApp</span>
            <span className={styles.pillGreen}>
              <FaWhatsapp size={11} aria-hidden="true" /> Live
            </span>
          </div>
          <div className={styles.leadGrid}>
            <div className={styles.leadBox}>
              <span>Sumber Organik (Google)</span>
              <strong>+62% prospek</strong>
            </div>
            <div className={styles.leadBox}>
              <span>Klik CTA WhatsApp</span>
              <strong>Terukur di GA4</strong>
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
            <span className={styles.barTitle}>Filter Katalog Instan</span>
            <FaSearch className={styles.shieldIcon} aria-hidden="true" />
          </div>
          <div className={styles.filterPills}>
            <span className={styles.fpActive}>Semua</span>
            <span>Terlaris</span>
            <span>Ready Stock</span>
            <span>Grosir B2B</span>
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
            <span className={styles.barTitle}>Portal B2B, Agen &amp; Multi-Seller</span>
            <span className={styles.pillBlue}>Multi-Peran</span>
          </div>
          <div className={styles.chain}>
            <div className={styles.chainRow}>
              <span className={styles.chainLvl}>Retail</span>
              <strong>Harga normal &amp; checkout cepat</strong>
            </div>
            <div className={styles.chainRow}>
              <span className={styles.chainLvl}>Agen</span>
              <strong>Harga grosir bertingkat &amp; invoice</strong>
            </div>
            <div className={styles.chainRow}>
              <span className={styles.chainLvl}>Admin</span>
              <strong>Kontrol stok &amp; laporan terpusat</strong>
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
              <span>Ringkasan Pesanan</span>
              <strong>1 Langkah Selesai</strong>
            </div>
            <div className={styles.apiChips}>
              <span>Keranjang</span>
              <span>→</span>
              <span>QRIS / VA / Kartu</span>
              <span>→</span>
              <span>Notif WA</span>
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
          <span className={styles.barTitle}>Analitik Funnel &amp; SEO Produk</span>
          <FaChartLine className={styles.shieldIcon} aria-hidden="true" />
        </div>
        <div className={styles.miniBars}>
          {[42, 58, 52, 74, 86, 95].map((h, i) => (
            <span key={i} style={{ height: `${h}%` }} />
          ))}
        </div>
        <p className={styles.miniNote}>Pantau produk terlaris &amp; titik drop-off pembeli secara live.</p>
      </div>
    </div>
  );
}
