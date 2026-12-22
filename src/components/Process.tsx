"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaArrowRight, FaCheckCircle, FaComments, FaDraftingCompass, FaRocket, FaKey } from "react-icons/fa";
import { scrollToSectionId } from "@/lib/scrollToSection";
import { useLocale } from "./LocaleProvider";
import HatchedDivider from "./ui/HatchedDivider";
import StadiumHeader from "./ui/StadiumHeader";
import styles from "./Process.module.css";

const EASE = [0.22, 1, 0.36, 1] as const;

const STORY_STEPS = [
  {
    num: "01",
    icon: FaComments,
    chapter: "CHAPTER 01 · ALIGNMENT",
    chapterId: "BAB 01 · PENYELARASAN",
    title: "Discovery & Goal Alignment",
    titleId: "Diskusi & Pemetaan Target",
    short: "Understand goals",
    shortId: "Pahami tujuan",
    story:
      "Everything starts with a focused conversation. We map your operational bottleneck, commercial goals, target audience, and highest-leverage SEO opportunities before writing any code.",
    storyId:
      "Semuanya dimulai dari diskusi yang fokus. Kami memetakan hambatan operasional, target bisnis, audiens utama, dan peluang SEO terbaik sebelum menulis satu baris kode.",
    clientRole: "Just one short alignment call (WhatsApp / Google Meet) to share how your team operates today.",
    clientRoleId: "Cukup satu sesi diskusi singkat (WhatsApp / Google Meet) untuk menjelaskan alur kerja tim Anda.",
    deliverables: [
      "Clear scope & feature priority map",
      "Recommended architecture & SEO structure",
      "Transparent private proposal",
    ],
    deliverablesId: [
      "Ruang lingkup & prioritas fitur yang jelas",
      "Rekomendasi arsitektur & struktur SEO",
      "Proposal privat yang transparan",
    ],
    result: "Everyone aligns on the exact business outcome from day one.",
    resultId: "Semua pihak selaras pada hasil bisnis yang ditargetkan sejak hari pertama.",
  },
  {
    num: "02",
    icon: FaDraftingCompass,
    chapter: "CHAPTER 02 · BLUEPRINT",
    chapterId: "BAB 02 · CETAK BIRU",
    title: "Architecture & Interactive Prototype",
    titleId: "Arsitektur & Prototipe Interaktif",
    short: "Validate blueprint",
    shortId: "Validasi alur",
    story:
      "Before full engineering begins, we design user journeys, data flows, and a clickable prototype you can experience firsthand — so feedback is resolved early, not during launch.",
    storyId:
      "Sebelum pembangunan penuh dimulai, kami merancang alur pengguna, skema data, dan prototipe interaktif agar masukan diselesaikan lebih awal.",
    clientRole: "Walk through the interactive prototype with your team and confirm every flow feels natural.",
    clientRoleId: "Tinjau prototipe bersama tim Anda dan pastikan setiap alur sudah sesuai kebutuhan harian.",
    deliverables: [
      "System flow & role-based access map",
      "Desktop & mobile UI prototype",
      "SEO page & conversion blueprint",
    ],
    deliverablesId: [
      "Peta alur sistem & hak akses peran (RBAC)",
      "Prototipe UI desktop & mobile",
      "Blueprint halaman SEO & konversi",
    ],
    result: "You see and approve the exact experience before engineering starts.",
    resultId: "Anda melihat dan menyetujui pengalaman produk sebelum eksekusi dimulai.",
  },
  {
    num: "03",
    icon: FaRocket,
    chapter: "CHAPTER 03 · DELIVERY",
    chapterId: "BAB 03 · PEMBANGUNAN",
    title: "Iterative Build & Live Staging",
    titleId: "Pengembangan Bertahap & Demo Live",
    short: "Track live demos",
    shortId: "Pantau progres",
    story:
      "We build in clean increments pushed to a live staging link so you review real progress continuously — talking directly with the senior engineer building your system.",
    storyId:
      "Sistem dibangun bertahap ke link staging aktif agar Anda memantau progres nyata secara berkala — berkomunikasi langsung dengan engineer senior.",
    clientRole: "Test the live staging link anytime and share feedback directly in our project WhatsApp channel.",
    clientRoleId: "Uji link staging kapan saja dan kirim masukan langsung lewat grup WhatsApp proyek.",
    deliverables: [
      "Live staging URL for hands-on testing",
      "Core Web Vitals & mobile optimization",
      "API, payment & automation integrations",
    ],
    deliverablesId: [
      "URL staging aktif untuk uji coba langsung",
      "Optimasi Core Web Vitals & mobile",
      "Integrasi API, payment & otomasi",
    ],
    result: "Real working software at every milestone — zero last-minute surprises.",
    resultId: "Progres nyata di setiap tahap tanpa kejutan di akhir proyek.",
  },
  {
    num: "04",
    icon: FaKey,
    chapter: "CHAPTER 04 · OWNERSHIP",
    chapterId: "BAB 04 · KEPEMILIKAN PENUH",
    title: "Launch, Analytics & 100% Ownership",
    titleId: "Peluncuran, Analitik & 100% Milik Anda",
    short: "Own everything",
    shortId: "Serah terima penuh",
    story:
      "We launch cleanly on your domain, configure conversion tracking (GA4, GTM, WhatsApp), deliver clear documentation, and transfer 100% of repository and cloud ownership to your team.",
    storyId:
      "Kami meluncurkan sistem ke domain Anda, memasang pelacakan konversi (GA4, GTM, WhatsApp), menyerahkan dokumentasi lengkap, dan memindahkan 100% akses kode ke perusahaan Anda.",
    clientRole: "A brief walkthrough session so your team feels confident operating the platform independently.",
    clientRoleId: "Sesi serah terima singkat agar tim Anda percaya diri mengelola sistem secara mandiri.",
    deliverables: [
      "100% Git repository & cloud ownership",
      "Live SEO, sitemap & analytics setup",
      "Handover docs & post-launch warranty",
    ],
    deliverablesId: [
      "100% kepemilikan Git & akun cloud",
      "Setup SEO, sitemap & analitik live",
      "Dokumentasi & garansi pasca-rilis",
    ],
    result: "Your team owns the system completely — zero vendor lock-in.",
    resultId: "Tim Anda memiliki sistem sepenuhnya — bebas vendor lock-in.",
  },
];

export default function Process() {
  const { isId } = useLocale();
  const [activeIdx, setActiveIdx] = useState(0);
  const current = STORY_STEPS[activeIdx];
  const Icon = current.icon;
  const isLast = activeIdx === STORY_STEPS.length - 1;

  return (
    <section id="process" className={styles.section}>
      <HatchedDivider dark />
      <StadiumHeader
        tone="dark"
        eyebrow={isId ? "Alur Kerja Kami" : "Our Storyline"}
        index="03 / 06"
        titlePrimary={isId ? "Dari ide awal hingga" : "From first idea to"}
        titleSecondary={isId ? "100% milik bisnis Anda." : "100% yours in production."}
        aside={
          <p>
            {isId
              ? "Ikuti empat bab proses yang jelas dan terukur — klik setiap tahap untuk melihat apa yang terjadi dan apa yang Anda terima."
              : "Follow our four-chapter delivery storyline — select any stage to see what happens and what your team receives."}
          </p>
        }
      />

      <div className={styles.rail}>
        <div className={styles.timeline} role="tablist" aria-label={isId ? "Tahapan proses" : "Process stages"}>
          <div className={styles.trackLine} aria-hidden="true">
            <motion.div
              className={styles.trackFill}
              animate={{ width: `${(activeIdx / (STORY_STEPS.length - 1)) * 100}%` }}
              transition={{ duration: 0.4, ease: EASE }}
            />
          </div>

          {STORY_STEPS.map((step, i) => {
            const StepIcon = step.icon;
            const isActive = i === activeIdx;
            const isDone = i < activeIdx;
            return (
              <button
                key={step.num}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`${styles.node} ${isActive ? styles.nodeActive : ""} ${isDone ? styles.nodeDone : ""}`.trim()}
                onClick={() => setActiveIdx(i)}
              >
                <span className={styles.nodeCircle}>
                  <StepIcon size={15} aria-hidden="true" />
                </span>
                <span className={styles.nodeNum}>
                  {isId ? `Tahap ${step.num}` : `Step ${step.num}`}
                </span>
                <span className={styles.nodeLabel}>
                  {isId ? step.shortId : step.short}
                </span>
              </button>
            );
          })}
        </div>

        <div className={styles.storyShell}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.num}
              className={styles.storyCard}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.34, ease: EASE }}
            >
              <div className={styles.storyLeft}>
                <div className={styles.chapterRow}>
                  <span className={styles.chapterBadge}>
                    <Icon size={12} aria-hidden="true" />
                    {isId ? current.chapterId : current.chapter}
                  </span>
                </div>

                <h3 className={styles.storyTitle}>
                  {isId ? current.titleId : current.title}
                </h3>
                <p className={styles.storyText}>
                  {isId ? current.storyId : current.story}
                </p>

                <div className={styles.clientBox}>
                  <span className={styles.clientLabel}>
                    {isId ? "Peran tim Anda" : "Your involvement"}
                  </span>
                  <p>{isId ? current.clientRoleId : current.clientRole}</p>
                </div>
              </div>

              <div className={styles.storyRight}>
                <div>
                  <span className={styles.deliverHead}>
                    {isId ? "Yang Anda terima" : "What you receive"}
                  </span>
                  <ul className={styles.deliverList}>
                    {(isId ? current.deliverablesId : current.deliverables).map((d) => (
                      <li key={d}>
                        <FaCheckCircle size={14} aria-hidden="true" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={styles.resultStrip}>
                  <span className={styles.resultTag}>
                    {isId ? "HASIL TAHAP INI" : "STAGE OUTCOME"}
                  </span>
                  <p>{isId ? current.resultId : current.result}</p>
                </div>

                <div className={styles.storyActions}>
                  {!isLast ? (
                    <button
                      type="button"
                      className={styles.nextBtn}
                      onClick={() => setActiveIdx((prev) => prev + 1)}
                    >
                      {isId
                        ? `Lanjut: Tahap 0${activeIdx + 2} — ${STORY_STEPS[activeIdx + 1].shortId}`
                        : `Next: Step 0${activeIdx + 2} — ${STORY_STEPS[activeIdx + 1].short}`}
                      <FaArrowRight size={12} aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      className={styles.nextBtn}
                      onClick={() => scrollToSectionId("contact")}
                    >
                      {isId ? "Mulai Bab 01 bersama kami" : "Start Chapter 01 with us"}
                      <FaArrowRight size={12} aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
