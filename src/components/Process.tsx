"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaArrowRight, FaCheckCircle, FaComments, FaDraftingCompass, FaRocket, FaKey } from "react-icons/fa";
import type { Locale } from "@/data/i18n";
import { scrollToSectionId } from "@/lib/scrollToSection";
import HatchedDivider from "./ui/HatchedDivider";
import StadiumHeader from "./ui/StadiumHeader";
import styles from "./Process.module.css";

const EASE = [0.22, 1, 0.36, 1] as const;

const STORY_STEPS = [
  {
    num: "01",
    icon: FaComments,
    chapterId: "BAB 01 · PEMETAAN MASALAH",
    chapterEn: "CHAPTER 01 · ALIGNMENT",
    titleId: "Discovery & Audit Kebutuhan",
    titleEn: "Discovery & Goal Alignment",
    shortId: "Pahami masalah",
    shortEn: "Understand goals",
    storyId:
      "Semuanya dimulai dari obrolan santai tapi terarah. Kami menggali hambatan operasional Anda, target bisnis, siapa pengguna utamanya, serta peluang SEO yang paling cepat memberi dampak.",
    storyEn:
      "Everything starts with a focused conversation. We map your operational bottleneck, commercial goals, target audience, and highest-leverage SEO opportunities before writing any code.",
    clientRoleId: "Cukup 1 sesi diskusi singkat (WhatsApp / Google Meet) untuk menjelaskan alur bisnis Anda saat ini.",
    clientRoleEn: "Just one short alignment call (WhatsApp / Google Meet) to share how your team operates today.",
    deliverablesId: [
      "Ringkasan ruang lingkup & prioritas fitur",
      "Rekomendasi arsitektur & struktur SEO",
      "Penawaran privat yang transparan",
    ],
    deliverablesEn: [
      "Clear scope & feature priority map",
      "Recommended architecture & SEO structure",
      "Transparent private proposal",
    ],
    resultId: "Semua pihak sepakat pada tujuan akhir sejak hari pertama.",
    resultEn: "Everyone aligns on the exact business outcome from day one.",
  },
  {
    num: "02",
    icon: FaDraftingCompass,
    chapterId: "BAB 02 · RANCANG BANGUN",
    chapterEn: "CHAPTER 02 · BLUEPRINT",
    titleId: "Arsitektur & Prototipe Interaktif",
    titleEn: "Architecture & Interactive Prototype",
    shortId: "Validasi desain",
    shortEn: "Validate blueprint",
    storyId:
      "Sebelum membangun sistem penuh, kami menyusun alur pengguna, struktur data, dan prototipe visual yang bisa Anda klik langsung. Revisi selesai cepat di tahap ini — bukan saat sistem sudah jadi.",
    storyEn:
      "Before full engineering begins, we design user journeys, data flows, and a clickable prototype you can experience firsthand — so feedback is resolved early, not during launch.",
    clientRoleId: "Coba alur prototipe bersama tim internal dan beri masukan langsung agar sesuai kebiasaan kerja.",
    clientRoleEn: "Walk through the interactive prototype with your team and confirm every flow feels natural.",
    deliverablesId: [
      "Alur sistem & hak akses peran (RBAC)",
      "Prototipe tampilan desktop & mobile",
      "Rencana halaman SEO & konversi",
    ],
    deliverablesEn: [
      "System flow & role-based access map",
      "Desktop & mobile UI prototype",
      "SEO page & conversion blueprint",
    ],
    resultId: "Anda melihat bentuk produk sebelum tahap pembangunan dimulai.",
    resultEn: "You see and approve the exact experience before engineering starts.",
  },
  {
    num: "03",
    icon: FaRocket,
    chapterId: "BAB 03 · EKSEKUSI & PROGRESS",
    chapterEn: "CHAPTER 03 · DELIVERY",
    titleId: "Pembangunan Bertahap & Demo Live",
    titleEn: "Iterative Build & Live Staging",
    shortId: "Pantau progres",
    shortEn: "Track live demos",
    storyId:
      "Sistem dibangun secara bertahap dan diunggah ke link staging aktif agar Anda bisa memantau perkembangan nyata secara berkala. Tidak ada 'kotak hitam' atau komunikasi berbelit lewat account manager.",
    storyEn:
      "We build in clean increments pushed to a live staging link so you review real progress continuously — talking directly with the senior engineer building your system.",
    clientRoleId: "Cek demo aktif sesuai kenyamanan Anda dan kirim masukan langsung lewat grup WhatsApp proyek.",
    clientRoleEn: "Test the live staging link anytime and share feedback directly in our project WhatsApp channel.",
    deliverablesId: [
      "Link staging aktif untuk uji coba",
      "Uji kecepatan Core Web Vitals & mobile",
      "Integrasi API, payment & otomasi",
    ],
    deliverablesEn: [
      "Live staging URL for hands-on testing",
      "Core Web Vitals & mobile optimization",
      "API, payment & automation integrations",
    ],
    resultId: "Progres nyata terlihat jelas tanpa risiko kejutan di akhir.",
    resultEn: "Real working software at every milestone — zero last-minute surprises.",
  },
  {
    num: "04",
    icon: FaKey,
    chapterId: "BAB 04 · PELUNCURAN & KEPEMILIKAN",
    chapterEn: "CHAPTER 04 · OWNERSHIP",
    titleId: "Go-Live, Analitik & 100% Milik Anda",
    titleEn: "Launch, Analytics & 100% Ownership",
    shortId: "Serah terima penuh",
    shortEn: "Own everything",
    storyId:
      "Setelah siap, kami meluncurkan sistem ke domain Anda, memasang pelacakan konversi (GA4, GTM, WhatsApp), menyerahkan dokumentasi lengkap, serta memindahkan seluruh akses kode ke perusahaan Anda.",
    storyEn:
      "We launch cleanly on your domain, configure conversion tracking (GA4, GTM, WhatsApp), deliver clear documentation, and transfer 100% of repository and cloud ownership to your team.",
    clientRoleId: "Sesi serah terima singkat bersama tim Anda untuk memastikan pengelolaan harian berjalan lancar.",
    clientRoleEn: "A brief walkthrough session so your team feels confident operating the platform independently.",
    deliverablesId: [
      "100% kepemilikan Git & akun cloud",
      "Setup SEO, sitemap & analitik live",
      "Dokumentasi & garansi pasca-rilis",
    ],
    deliverablesEn: [
      "100% Git repository & cloud ownership",
      "Live SEO, sitemap & analytics setup",
      "Handover docs & post-launch warranty",
    ],
    resultId: "Sistem siap bertumbuh jangka panjang — tanpa vendor lock-in.",
    resultEn: "Your team owns the system completely — zero vendor lock-in.",
  },
];

export default function Process({ locale = "id" }: { locale?: Locale }) {
  const isId = locale === "id";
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
        {/* Connected Interactive Journey Timeline */}
        <div className={styles.timeline} role="tablist" aria-label={isId ? "Tahapan kerja" : "Process stages"}>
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
                  {isId ? "Bab" : "Step"} {step.num}
                </span>
                <span className={styles.nodeLabel}>
                  {isId ? step.shortId : step.shortEn}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Chapter Story Card */}
        <div className={styles.storyShell}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${current.num}-${locale}`}
              className={styles.storyCard}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.34, ease: EASE }}
            >
              {/* Left Narrative */}
              <div className={styles.storyLeft}>
                <div className={styles.chapterRow}>
                  <span className={styles.chapterBadge}>
                    <Icon size={12} aria-hidden="true" />
                    {isId ? current.chapterId : current.chapterEn}
                  </span>
                </div>

                <h3 className={styles.storyTitle}>
                  {isId ? current.titleId : current.titleEn}
                </h3>
                <p className={styles.storyText}>
                  {isId ? current.storyId : current.storyEn}
                </p>

                <div className={styles.clientBox}>
                  <span className={styles.clientLabel}>
                    {isId ? "Peran Anda di tahap ini" : "Your involvement"}
                  </span>
                  <p>{isId ? current.clientRoleId : current.clientRoleEn}</p>
                </div>
              </div>

              {/* Right Outcomes & Deliverables */}
              <div className={styles.storyRight}>
                <div>
                  <span className={styles.deliverHead}>
                    {isId ? "Yang Anda terima" : "What you receive"}
                  </span>
                  <ul className={styles.deliverList}>
                    {(isId ? current.deliverablesId : current.deliverablesEn).map((d) => (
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
                  <p>{isId ? current.resultId : current.resultEn}</p>
                </div>

                <div className={styles.storyActions}>
                  {!isLast ? (
                    <button
                      type="button"
                      className={styles.nextBtn}
                      onClick={() => setActiveIdx((prev) => prev + 1)}
                    >
                      {isId
                        ? `Lanjut ke Bab 0${activeIdx + 2}: ${STORY_STEPS[activeIdx + 1].shortId}`
                        : `Next: Step 0${activeIdx + 2} — ${STORY_STEPS[activeIdx + 1].shortEn}`}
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
