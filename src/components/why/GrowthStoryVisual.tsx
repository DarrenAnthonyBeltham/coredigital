"use client";

import {
  FaArrowRight,
  FaCheck,
  FaCloud,
  FaGithub,
  FaGlobe,
  FaLockOpen,
  FaSearch,
  FaTimes,
  FaWhatsapp,
} from "@/components/ui/Icons";
import { useLocale } from "../LocaleProvider";
import styles from "./GrowthStoryVisual.module.css";

export type StoryChapterKey = "ownership" | "seo" | "direct" | "scale";

export default function GrowthStoryVisual({
  chapter,
}: {
  chapter: StoryChapterKey;
}) {
  const { isId } = useLocale();

  return (
    <div className={styles.stage}>
      {chapter === "ownership" && (
        <div key="ownership" className={`${styles.panel} panelEnter`}>
          <div className={styles.head}>
            <span className={styles.headLabel}>
              <FaLockOpen size={14} aria-hidden="true" />
              <span>{isId ? "Serah terima aset penuh" : "Full ownership handover"}</span>
            </span>
            <span className={styles.statusOk}>
              {isId ? "0% terkunci" : "0% lock-in"}
            </span>
          </div>

          <div className={styles.handoverBar}>
            <span>{isId ? "Studio build" : "Studio build"}</span>
            <div className={styles.handoverTrack} aria-hidden="true">
              <span className={styles.handoverPulse} />
            </div>
            <strong>{isId ? "Akun perusahaan Anda" : "Your company org"}</strong>
          </div>

          <div className={styles.transferList}>
            {[
              {
                icon: FaGithub,
                name: isId ? "Source code (GitHub)" : "Source code (GitHub)",
                sub: isId ? "Riwayat commit lengkap & bersih" : "Full repo, docs & commit history",
                delay: "0s",
              },
              {
                icon: FaCloud,
                name: isId ? "Cloud & database" : "Cloud & database",
                sub: isId ? "Tagihan langsung atas nama perusahaan" : "Direct billing under your company",
                delay: "0.35s",
              },
              {
                icon: FaGlobe,
                name: isId ? "Domain & DNS" : "Domain & DNS",
                sub: isId ? "Akses admin penuh sejak hari pertama" : "Full admin access from day one",
                delay: "0.7s",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.name}
                  className={styles.transferRow}
                  style={{ animationDelay: item.delay }}
                >
                  <span className={styles.rowIcon}>
                    <Icon size={16} aria-hidden="true" />
                  </span>
                  <div className={styles.rowMeta}>
                    <strong>{item.name}</strong>
                    <small>{item.sub}</small>
                  </div>
                  <span
                    className={styles.ownedTag}
                    style={{ animationDelay: item.delay }}
                  >
                    <FaCheck size={12} aria-hidden="true" />
                    <span>{isId ? "Milik Anda" : "Yours"}</span>
                  </span>
                </div>
              );
            })}
          </div>

          <div className={styles.footerNote}>
            {isId
              ? "Tim internal atau vendor baru bisa langsung melanjutkan tanpa biaya sewa rutin."
              : "Your in-house team can take over anytime — zero recurring hostage fees."}
          </div>
        </div>
      )}

      {chapter === "seo" && (
        <div key="seo" className={`${styles.panel} panelEnter`}>
          <div className={styles.head}>
            <span className={styles.headLabel}>
              <FaSearch size={14} aria-hidden="true" />
              <span>{isId ? "Kecepatan & visibilitas Google" : "Speed & Google visibility"}</span>
            </span>
            <span className={styles.statusNeutral}>Next.js</span>
          </div>

          {/* Animated Speed Race */}
          <div className={styles.raceBox}>
            <div className={styles.raceRow}>
              <div className={styles.raceMeta}>
                <strong>{isId ? "Website CoreDigital" : "CoreDigital build"}</strong>
                <span className={styles.raceFastTxt}>{isId ? "0,9 dtk · Cepat" : "0.9s · Opens fast"}</span>
              </div>
              <div className={styles.raceTrack}>
                <span className={styles.raceBarFast} />
              </div>
            </div>
            <div className={styles.raceRow}>
              <div className={styles.raceMeta}>
                <span>{isId ? "Template penuh plugin" : "Plugin-heavy template"}</span>
                <span className={styles.raceSlowTxt}>{isId ? "4,2 dtk · Lambat" : "4.2s · Slow load"}</span>
              </div>
              <div className={styles.raceTrack}>
                <span className={styles.raceBarSlow} />
              </div>
            </div>
          </div>

          {/* Search Snippet + Quiet Tech Badges */}
          <div className={styles.serpCard}>
            <span className={styles.serpUrl}>
              {isId ? "bisnisanda.co.id › layanan" : "yourcompany.com › solutions"}
            </span>
            <strong>
              {isId
                ? "Platform Web Cepat & Otomasi Bisnis"
                : "Fast Web Platforms & Business Automation"}
            </strong>
            <p>
              {isId
                ? "Halaman rapi yang mudah ditemukan di Google dan langsung nyaman dibuka dari HP."
                : "Clean pages built for search visibility and fast mobile browsing."}
            </p>
            <div className={styles.seoChips}>
              {["SSR HTML", "Sitemap", "Schema", "Mobile ready"].map((chip, i) => (
                <span key={chip} style={{ animationDelay: `${i * 0.25}s` }}>
                  <FaCheck size={10} aria-hidden="true" />
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {chapter === "direct" && (
        <div key="direct" className={`${styles.panel} panelEnter`}>
          <div className={styles.head}>
            <span className={styles.headLabel}>
              <FaWhatsapp size={14} aria-hidden="true" />
              <span>{isId ? "Akses langsung ke engineer" : "Direct engineer access"}</span>
            </span>
            <span className={styles.statusOk}>
              {isId ? "Tanpa perantara" : "Zero middlemen"}
            </span>
          </div>

          <div className={styles.slowChain}>
            <span className={styles.chainTag}>
              <FaTimes size={12} aria-hidden="true" />
              <span>{isId ? "Agensi biasa" : "Typical agency"}</span>
            </span>
            <span className={styles.chainNodes}>
              {isId ? "Anda → Admin → PM → Dev (berhari-hari)" : "You → Admin → PM → Dev (days lost)"}
            </span>
          </div>

          <div className={styles.chatBox}>
            <div className={styles.bubbleClient}>
              <small>{isId ? "Anda · 10:12" : "You · 10:12"}</small>
              <p>
                {isId
                  ? "Bisa tambah approval 2 tingkat sebelum bayar vendor?"
                  : "Can we add a 2-tier approval check before vendor payouts?"}
              </p>
            </div>

            <div className={styles.typingRow} aria-hidden="true">
              <span className={styles.typingDot} />
              <span className={styles.typingDot} />
              <span className={styles.typingDot} />
              <span>{isId ? "Senior engineer sedang membalas…" : "Senior engineer replying…"}</span>
            </div>

            <div className={styles.bubbleEngineer}>
              <small>{isId ? "Senior Engineer · 10:14" : "Senior Engineer · 10:14"}</small>
              <p>
                {isId
                  ? "Bisa. Alur sudah kami siapkan dan hari ini masuk link staging untuk Anda cek."
                  : "Yes — pushing the staging preview today so your team can test it directly."}
              </p>
              <span className={styles.stagingTag}>
                {isId ? "Link staging siap" : "Staging preview ready"}
                <FaArrowRight size={10} aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>
      )}

      {chapter === "scale" && (
        <div key="scale" className={`${styles.panel} panelEnter`}>
          <div className={styles.head}>
            <span className={styles.headLabel}>
              <FaGlobe size={14} aria-hidden="true" />
              <span>{isId ? "Satu codebase, multi-pasar" : "One codebase, multi-market"}</span>
            </span>
            <span className={styles.statusOk}>ID · SG</span>
          </div>

          <div className={styles.localePreview}>
            <div className={styles.localeTabs} aria-hidden="true">
              <span className={styles.localePillId}>ID · Indonesia</span>
              <span className={styles.localePillSg}>EN · Singapore &amp; SEA</span>
            </div>

            <div className={styles.localeWindow}>
              {/* Indonesia State */}
              <div className={styles.localeFaceId}>
                <div className={styles.localeTop}>
                  <code>bisnisanda.co.id</code>
                  <span className={styles.marketBadge}>IDR · QRIS / VA</span>
                </div>
                <strong>Solusi Web &amp; Otomasi Bisnis</strong>
                <div className={styles.localePriceRow}>
                  <span>Paket Utama</span>
                  <b>Rp 18.450.000</b>
                </div>
                <div className={styles.localeMeta}>
                  <span>Bahasa Indonesia</span>
                  <span>Faktur &amp; WhatsApp lokal</span>
                </div>
              </div>

              {/* Singapore / SEA State */}
              <div className={styles.localeFaceSg}>
                <div className={styles.localeTop}>
                  <code>yourcompany.com</code>
                  <span className={styles.marketBadge}>SGD / USD · Wire</span>
                </div>
                <strong>Web Platforms &amp; Automation</strong>
                <div className={styles.localePriceRow}>
                  <span>Core Build</span>
                  <b>SGD 1,560</b>
                </div>
                <div className={styles.localeMeta}>
                  <span>English (SEA)</span>
                  <span>Regional SEO &amp; invoicing</span>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.footerNote}>
            {isId
              ? "Perluas ke pasar Singapura & SEA tanpa membangun ulang website dari nol."
              : "Expand from Jakarta into Singapore and SEA without rebuilding your platform."}
          </div>
        </div>
      )}
    </div>
  );
}
