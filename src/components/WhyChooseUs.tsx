"use client";

import { useState } from "react";
import {
  FaArrowRight,
  FaCheck,
  FaGlobeAsia,
  FaSearch,
  FaShieldAlt,
  FaTimes,
  FaWhatsapp,
} from "@/components/ui/Icons";
import { getWhatsAppHref } from "@/data/site";
import { useLocale } from "./LocaleProvider";
import GrowthStoryVisual, { type StoryChapterKey } from "./why/GrowthStoryVisual";
import Button from "./ui/Button";
import styles from "./WhyChooseUs.module.css";

const CHAPTERS: {
  key: StoryChapterKey;
  num: string;
  icon: typeof FaShieldAlt;
  title: string;
  titleId: string;
  body: string;
  bodyId: string;
  proof: string;
  proofId: string;
}[] = [
  {
    key: "ownership",
    num: "1",
    icon: FaShieldAlt,
    title: "Full code, domain, and cloud ownership",
    titleId: "Kepemilikan penuh kode, domain, dan cloud",
    body:
      "Every repository, database, and cloud account is provisioned directly under your company organization with zero recurring hostage fees.",
    bodyId:
      "Seluruh repositori Git, database, dan akun cloud dibuat langsung atas nama perusahaan Anda tanpa biaya sewa rutin yang mengunci.",
    proof: "Zero vendor lock-in · Full handover docs",
    proofId: "Tanpa vendor lock-in · Dokumentasi lengkap",
  },
  {
    key: "seo",
    num: "2",
    icon: FaSearch,
    title: "Technical SEO and mobile performance",
    titleId: "SEO teknis dan kecepatan mobile",
    body:
      "Server-rendered pages, clean HTML hierarchy, structured JSON-LD schema, and automatic sitemaps built into the codebase from day one.",
    bodyId:
      "Halaman server-rendered, struktur HTML rapi, schema JSON-LD terstruktur, dan sitemap otomatis dibangun sejak hari pertama.",
    proof: "<1.2s LCP target · 95+ Lighthouse standard",
    proofId: "Target LCP <1,2 dtk · Standar Lighthouse 95+",
  },
  {
    key: "direct",
    num: "3",
    icon: FaWhatsapp,
    title: "Direct senior engineer collaboration",
    titleId: "Kolaborasi langsung dengan engineer senior",
    body:
      "Work directly with the engineer architecting and shipping your platform via WhatsApp or brief calls—without account-manager relays.",
    bodyId:
      "Bekerja langsung dengan engineer yang merancang dan membangun sistem Anda lewat WhatsApp atau diskusi singkat—tanpa perantara.",
    proof: "Direct replies · Honest scope trade-offs",
    proofId: "Balasan langsung · Arah teknis jujur",
  },
  {
    key: "scale",
    num: "4",
    icon: FaGlobeAsia,
    title: "Ready for Indonesia and regional SEA",
    titleId: "Siap untuk pasar Indonesia dan SEA",
    body:
      "Bilingual EN / ID architecture and IDR / USD invoicing built to serve Jakarta operations and expand cleanly into Singapore and regional SEA.",
    bodyId:
      "Arsitektur multi-bahasa ID / EN serta dukungan invoice IDR / USD untuk kebutuhan operasional Jakarta maupun ekspansi Singapura dan SEA.",
    proof: "EN / ID ready · IDR & USD invoicing",
    proofId: "Siap EN / ID · Invoice IDR & USD",
  },
];

export default function WhyChooseUs() {
  const { isId } = useLocale();
  const [activeIdx, setActiveIdx] = useState(0);

  const active = CHAPTERS[activeIdx];
  const waHref = getWhatsAppHref(
    isId
      ? "Halo CoreDigital, saya ingin diskusi mengenai website atau sistem custom untuk bisnis kami."
      : "Hi CoreDigital, I'd like to discuss a custom web platform or automation system."
  );

  return (
    <section id="why-us" className={styles.section}>
      <div className={styles.rail}>
        <div className={styles.head}>
          <div>
            <span className="eyebrow">
              {isId ? "Mengapa CoreDigital" : "Why CoreDigital"}
            </span>
            <h2 className={styles.title}>
              {isId ? "Dirancang agar tetap rapi " : "Engineered to stay maintainable "}
              <span className={styles.accent}>
                {isId ? "hingga tahun kedua" : "in year two"}
              </span>
            </h2>
          </div>
          <div className={styles.headRight}>
            <p className={styles.lead}>
              {isId
                ? "Pilih setiap poin di bawah untuk melihat standar kepemilikan aset, SEO teknis, komunikasi langsung, dan kesiapan regional kami."
                : "Select any principle below to inspect how asset ownership, technical SEO, direct engineering access, and regional scale work."}
            </p>
            <Button href="/contact" variant="primary" className={styles.cta}>
              <span>{isId ? "Jadwalkan diskusi" : "Book a discovery call"}</span>
              <FaArrowRight size={14} aria-hidden="true" />
            </Button>
          </div>
        </div>

        <div className={styles.storyGrid}>
          <div
            className={styles.chapterList}
            role="tablist"
            aria-label={isId ? "Keunggulan CoreDigital" : "Why CoreDigital chapters"}
          >
            {CHAPTERS.map((ch, i) => {
              const Icon = ch.icon;
              const isOpen = i === activeIdx;
              return (
                <button
                  key={ch.key}
                  type="button"
                  role="tab"
                  aria-selected={isOpen}
                  className={`${styles.chapterItem} ${isOpen ? styles.chapterActive : ""}`.trim()}
                  onClick={() => setActiveIdx(i)}
                >
                  <div className={styles.chTop}>
                    <span className={`${styles.chIcon} ${isOpen ? styles.chIconActive : ""}`.trim()}>
                      <Icon size={16} aria-hidden="true" />
                    </span>
                    <span className={styles.chNum}>{ch.num}</span>
                    <strong className={styles.chTitle}>
                      {isId ? ch.titleId : ch.title}
                    </strong>
                  </div>

                  <div
                    className={`${styles.chBodyCollapse} ${isOpen ? styles.chBodyOpen : ""}`.trim()}
                    aria-hidden={!isOpen}
                  >
                    <div className={styles.chBodyInner}>
                      <div className={styles.chBodyWrap}>
                        <p className={styles.chBody}>{isId ? ch.bodyId : ch.body}</p>
                        <span className={styles.chProof}>
                          <FaCheck size={12} aria-hidden="true" />
                          <span>{isId ? ch.proofId : ch.proof}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className={styles.visualCol}>
            <GrowthStoryVisual chapter={active.key} />
          </div>
        </div>

        <div className={styles.compareStage}>
          <div className={styles.cmpOld}>
            <span className={styles.cmpOldTag}>
              {isId ? "Agensi template biasa" : "Typical template agency"}
            </span>
            <ul>
              <li>
                <FaTimes size={14} aria-hidden="true" />
                <span>
                  {isId
                    ? "Kode sering terkunci atau dikenai biaya sewa rutin"
                    : "Code often locked or subject to recurring rental fees"}
                </span>
              </li>
              <li>
                <FaTimes size={14} aria-hidden="true" />
                <span>
                  {isId
                    ? "Antrean tiket lambat lewat account manager"
                    : "Slow ticket queues behind account managers"}
                </span>
              </li>
              <li>
                <FaTimes size={14} aria-hidden="true" />
                <span>
                  {isId
                    ? "Template berat dengan SEO seadanya"
                    : "Plugin-heavy templates with bolt-on SEO"}
                </span>
              </li>
            </ul>
          </div>

          <div className={styles.cmpNew}>
            <div className={styles.cmpNewHead}>
              <span className={styles.cmpNewTag}>CoreDigital</span>
              <a href={waHref} target="_blank" rel="noreferrer" className={styles.cmpWa}>
                <FaWhatsapp size={15} aria-hidden="true" />
                <span>{isId ? "Diskusi langsung" : "Talk to us"}</span>
                <FaArrowRight size={13} aria-hidden="true" />
              </a>
            </div>
            <ul>
              <li>
                <FaCheck size={14} aria-hidden="true" />
                <span>
                  {isId
                    ? "100% source code, domain & cloud milik perusahaan Anda"
                    : "100% source code, domain & cloud owned by you"}
                </span>
              </li>
              <li>
                <FaCheck size={14} aria-hidden="true" />
                <span>
                  {isId
                    ? "Komunikasi langsung dengan engineer senior"
                    : "Direct collaboration with senior engineers"}
                </span>
              </li>
              <li>
                <FaCheck size={14} aria-hidden="true" />
                <span>
                  {isId
                    ? "Arsitektur Next.js cepat dengan SEO teknis & schema JSON-LD"
                    : "Fast Next.js builds with technical SEO & JSON-LD schema"}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
