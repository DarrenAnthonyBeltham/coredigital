"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FaShieldAlt,
  FaSearch,
  FaWhatsapp,
  FaGlobeAsia,
  FaCheckCircle,
  FaTimesCircle,
  FaArrowRight,
} from "react-icons/fa";
import { getWhatsAppHref } from "@/data/site";
import { useLocale } from "./LocaleProvider";
import GrowthStoryVisual, { type StoryChapterKey } from "./why/GrowthStoryVisual";
import Button from "./ui/Button";
import styles from "./WhyChooseUs.module.css";

const EASE = [0.22, 1, 0.36, 1] as const;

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
    num: "01",
    icon: FaShieldAlt,
    title: "100% Code, Domain & Cloud Ownership",
    titleId: "100% Kepemilikan Kode, Domain & Cloud",
    body:
      "Unlike agencies that hold repos hostage or charge endless rental fees, every repository, database, and cloud account is provisioned directly under your organization.",
    bodyId:
      "Berbeda dari agensi yang menahan source code atau mengenakan biaya sewa selamanya — seluruh repositori Git, database, dan akun cloud dibuat langsung atas nama perusahaan Anda.",
    proof: "Zero vendor lock-in · Full documentation",
    proofId: "Zero vendor lock-in · Dokumentasi lengkap",
  },
  {
    key: "seo",
    num: "02",
    icon: FaSearch,
    title: "Rank-Ready SEO & Blazing Mobile Speed",
    titleId: "SEO Siap Ranking & Kecepatan Mobile",
    body:
      "Every page is built lightweight for mobile buyers and clean for Google — complete with JSON-LD schema, automatic sitemaps, and green Core Web Vitals.",
    bodyId:
      "Setiap halaman dibangun ringan untuk pengguna mobile dan bersih bagi Google — lengkap dengan schema JSON-LD, sitemap otomatis, dan Core Web Vitals hijau.",
    proof: "<1.2s Production LCP · 95+ Lighthouse",
    proofId: "<1.2s Production LCP · 95+ Lighthouse",
  },
  {
    key: "direct",
    num: "03",
    icon: FaWhatsapp,
    title: "Direct Senior Engineer Execution",
    titleId: "Eksekusi Langsung Engineer Senior",
    body:
      "Skip slow account-manager relays and ticket queues. Work directly with the senior engineer designing and shipping your platform via WhatsApp or quick calls.",
    bodyId:
      "Tanpa perantara account manager atau antrean tiket lambat. Bekerja langsung dengan engineer senior yang merancang dan membangun platform Anda lewat WhatsApp atau call singkat.",
    proof: "Fast replies · Clear technical direction",
    proofId: "Balasan cepat · Arah teknis yang jujur",
  },
  {
    key: "scale",
    num: "04",
    icon: FaGlobeAsia,
    title: "Flexible & Ready for Regional SEA Scale",
    titleId: "Fleksibel & Siap Ekspansi Regional SEA",
    body:
      "Stack-agnostic engineering tailored to your goals — ready to convert buyers in Jakarta & Indonesia and expand smoothly into Singapore and Southeast Asia.",
    bodyId:
      "Pendekatan bebas teknologi yang menyesuaikan kebutuhan Anda — siap mengonversi klien di Jakarta & Indonesia maupun ekspansi ke Singapura dan Asia Tenggara.",
    proof: "Global-ready · Built to scale",
    proofId: "Multi-bahasa ID · EN · Siap bertumbuh",
  },
];

export default function WhyChooseUs() {
  const { isId } = useLocale();
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setActiveIdx((i) => (i + 1) % CHAPTERS.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const active = CHAPTERS[activeIdx];
  const waHref = getWhatsAppHref(
    isId
      ? "Halo CoreDigital, saya ingin konsultasi gratis mengenai website atau sistem custom untuk bisnis kami."
      : "Hi CoreDigital, I'd like a free consultation on a custom web platform or automation system."
  );

  return (
    <section
      id="why-us"
      className={styles.section}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className={styles.rail}>
        <div className={styles.head}>
          <div>
            <span className="eyebrow">
              {isId ? "Mengapa CoreDigital" : "Why CoreDigital"}
            </span>
            <h2 className={styles.title}>
              {isId ? "Dirancang untuk " : "Engineered for "}
              <span className={styles.gradText}>
                {isId ? "pertumbuhan bisnis terukur." : "measurable business growth."}
              </span>
            </h2>
          </div>
          <div className={styles.headRight}>
            <p className={styles.lead}>
              {isId
                ? "Pilih setiap bab di bawah untuk melihat cara kerja kepemilikan aset, SEO Google, komunikasi langsung, dan skalabilitas regional."
                : "Select each chapter below to see directly how asset ownership, Google SEO, senior collaboration, and multi-market expansion work."}
            </p>
            <Button href="/contact" variant="primary" className={styles.cta}>
              {isId ? "Jadwalkan konsultasi gratis →" : "Book free consultation →"}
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
                  onClick={() => {
                    setActiveIdx(i);
                    setPaused(true);
                  }}
                >
                  <div className={styles.chTop}>
                    <span className={`${styles.chIcon} ${isOpen ? styles.chIconActive : ""}`.trim()}>
                      <Icon size={15} aria-hidden="true" />
                    </span>
                    <span className={styles.chNum}>{ch.num}</span>
                    <strong className={styles.chTitle}>
                      {isId ? ch.titleId : ch.title}
                    </strong>
                  </div>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        className={styles.chBodyWrap}
                      >
                        <p className={styles.chBody}>{isId ? ch.bodyId : ch.body}</p>
                        <span className={styles.chProof}>
                          <FaCheckCircle size={11} aria-hidden="true" />
                          {isId ? ch.proofId : ch.proof}
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {isOpen && (
                    <motion.span
                      key={`${activeIdx}-${paused ? "p" : "r"}`}
                      className={styles.chBar}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: paused ? 0.25 : 5.5,
                        ease: "linear",
                      }}
                      aria-hidden="true"
                    />
                  )}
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
            <span className={styles.cmpOldPill}>
              {isId ? "Agensi Template Biasa" : "Typical Template Agency"}
            </span>
            <ul>
              <li>
                <FaTimesCircle size={14} aria-hidden="true" />
                <span>
                  {isId
                    ? "Kode sering terkunci atau dikenai biaya sewa rutin"
                    : "Code often locked or subject to recurring rental fees"}
                </span>
              </li>
              <li>
                <FaTimesCircle size={14} aria-hidden="true" />
                <span>
                  {isId
                    ? "Antrean tiket lambat lewat account manager"
                    : "Slow ticket queues behind account managers"}
                </span>
              </li>
              <li>
                <FaTimesCircle size={14} aria-hidden="true" />
                <span>
                  {isId
                    ? "Template berat dengan SEO seadanya"
                    : "Bloated templates with bolt-on SEO"}
                </span>
              </li>
            </ul>
          </div>

          <div className={styles.cmpArrow} aria-hidden="true">
            <FaArrowRight size={15} />
          </div>

          <div className={styles.cmpNew}>
            <div className={styles.cmpNewHead}>
              <span className={styles.cmpNewPill}>CoreDigital</span>
              <a href={waHref} target="_blank" rel="noreferrer" className={styles.cmpWa}>
                <FaWhatsapp size={14} aria-hidden="true" />
                {isId ? "Diskusi langsung →" : "Talk to us →"}
              </a>
            </div>
            <ul>
              <li>
                <FaCheckCircle size={14} aria-hidden="true" />
                <span>
                  {isId
                    ? "100% source code, domain & cloud milik perusahaan Anda"
                    : "100% source code, domain & cloud owned by you"}
                </span>
              </li>
              <li>
                <FaCheckCircle size={14} aria-hidden="true" />
                <span>
                  {isId
                    ? "Komunikasi langsung dengan engineer senior"
                    : "Direct collaboration with senior engineers"}
                </span>
              </li>
              <li>
                <FaCheckCircle size={14} aria-hidden="true" />
                <span>
                  {isId
                    ? "Custom cepat dengan SEO teknis & schema JSON-LD"
                    : "Fast custom builds with technical SEO & schema"}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
