"use client";

import { useState } from "react";
import {
  FaArrowRight,
  FaCheck,
  FaCodeBranch,
  FaComments,
  FaDraftingCompass,
  FaKey,
} from "@/components/ui/Icons";
import { scrollToSectionId } from "@/lib/scrollToSection";
import { getCopy } from "@/data/i18n";
import { useLocale } from "./LocaleProvider";
import StadiumHeader from "./ui/StadiumHeader";
import styles from "./Process.module.css";

const STORY_STEPS = [
  {
    num: "1",
    icon: FaComments,
    chapter: "Stage 1 · Alignment",
    chapterId: "Tahap 1 · Penyelarasan",
    title: "Discovery & goal alignment",
    titleId: "Diskusi & pemetaan target",
    short: "Understand goals",
    shortId: "Pahami tujuan",
    story:
      "Everything starts with a focused conversation. We map your operational bottleneck, commercial goals, target audience, and highest-leverage SEO opportunities before writing any code.",
    storyId:
      "Semuanya dimulai dari diskusi yang fokus. Kami memetakan hambatan operasional, target bisnis, audiens utama, dan peluang SEO terbaik sebelum menulis satu baris kode.",
    clientRole: "One short alignment call (WhatsApp or Google Meet) to share how your team operates today.",
    clientRoleId: "Satu sesi diskusi singkat (WhatsApp atau Google Meet) untuk menjelaskan alur kerja tim Anda.",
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
    num: "2",
    icon: FaDraftingCompass,
    chapter: "Stage 2 · Blueprint",
    chapterId: "Tahap 2 · Cetak biru",
    title: "Architecture & interactive prototype",
    titleId: "Arsitektur & prototipe interaktif",
    short: "Validate blueprint",
    shortId: "Validasi alur",
    story:
      "Before full engineering begins, we design user journeys, data flows, and a clickable prototype you can test firsthand so feedback is resolved early, not during launch.",
    storyId:
      "Sebelum pembangunan penuh dimulai, kami merancang alur pengguna, skema data, dan prototipe interaktif agar masukan diselesaikan lebih awal.",
    clientRole: "Walk through the interactive prototype with your team and confirm every flow feels natural.",
    clientRoleId: "Tinjau prototipe bersama tim Anda dan pastikan setiap alur sesuai kebutuhan harian.",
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
    result: "You inspect and approve the exact experience before engineering starts.",
    resultId: "Anda melihat dan menyetujui pengalaman produk sebelum eksekusi dimulai.",
  },
  {
    num: "3",
    icon: FaCodeBranch,
    chapter: "Stage 3 · Delivery",
    chapterId: "Tahap 3 · Pembangunan",
    title: "Iterative build & live staging",
    titleId: "Pengembangan bertahap & demo staging",
    short: "Track staging",
    shortId: "Pantau staging",
    story:
      "We build in clean increments pushed to a live staging link so you review real progress continuously, talking directly with the senior engineer building your system.",
    storyId:
      "Sistem dibangun bertahap ke link staging aktif agar Anda memantau progres nyata secara berkala, berkomunikasi langsung dengan engineer senior.",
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
    result: "Working software at every milestone, with zero last-minute surprises.",
    resultId: "Perangkat lunak berfungsi di setiap tahap tanpa kejutan di akhir proyek.",
  },
  {
    num: "4",
    icon: FaKey,
    chapter: "Stage 4 · Ownership",
    chapterId: "Tahap 4 · Kepemilikan penuh",
    title: "Launch, analytics & full ownership",
    titleId: "Peluncuran, analitik & kepemilikan penuh",
    short: "Own everything",
    shortId: "Serah terima penuh",
    story:
      "We launch cleanly on your domain, configure conversion tracking (GA4, GTM, WhatsApp), deliver clear documentation, and transfer 100% of repository and cloud ownership to your team.",
    storyId:
      "Kami meluncurkan sistem ke domain Anda, memasang pelacakan konversi (GA4, GTM, WhatsApp), menyerahkan dokumentasi lengkap, dan memindahkan 100% akses kode ke perusahaan Anda.",
    clientRole: "A brief walkthrough session so your team operates the platform independently.",
    clientRoleId: "Sesi serah terima singkat agar tim Anda mengelola sistem secara mandiri.",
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
    result: "Your team owns the system completely, with zero vendor lock-in.",
    resultId: "Tim Anda memiliki sistem sepenuhnya, bebas vendor lock-in.",
  },
];

export default function Process() {
  const { locale, isId } = useLocale();
  const t = getCopy(locale).process;
  const [activeIdx, setActiveIdx] = useState(0);
  const current = STORY_STEPS[activeIdx];
  const Icon = current.icon;
  const isLast = activeIdx === STORY_STEPS.length - 1;
  const progressScale = activeIdx / (STORY_STEPS.length - 1);

  return (
    <section id="process" className={styles.section}>
      <StadiumHeader
        tone="dark"
        eyebrow={t.eyebrow}
        index="3 / 5"
        titlePrimary={t.titlePrimary}
        titleSecondary={t.titleSecondary}
        aside={<p>{t.aside}</p>}
      />

      <div className={styles.rail}>
        <div className={styles.timeline} role="tablist" aria-label={isId ? "Tahapan proses" : "Process stages"}>
          <div className={styles.trackLine} aria-hidden="true">
            <div
              className={styles.trackFill}
              style={{ transform: `scaleX(${progressScale})` }}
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
                  <StepIcon size={16} aria-hidden="true" />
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
          <div key={current.num} className={`${styles.storyCard} panelEnter`}>
              <div className={styles.storyLeft}>
                <div className={styles.chapterRow}>
                  <span className={styles.chapterBadge}>
                    <Icon size={14} aria-hidden="true" />
                    <span>{isId ? current.chapterId : current.chapter}</span>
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
                        <FaCheck size={14} aria-hidden="true" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={styles.resultStrip}>
                  <span className={styles.resultTag}>
                    {isId ? "Hasil tahap ini" : "Stage outcome"}
                  </span>
                  <p>{isId ? current.resultId : current.result}</p>
                </div>

                <div className={styles.storyActions}>
                  {!isLast ? (
                    <button
                      type="button"
                      className="btn btn-inverted"
                      onClick={() => setActiveIdx((prev) => prev + 1)}
                    >
                      <span>
                        {isId
                          ? `Lanjut: Tahap ${activeIdx + 2} — ${STORY_STEPS[activeIdx + 1].shortId}`
                          : `Next: Step ${activeIdx + 2} — ${STORY_STEPS[activeIdx + 1].short}`}
                      </span>
                      <FaArrowRight size={14} aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-inverted"
                      onClick={() => scrollToSectionId("contact")}
                    >
                      <span>{isId ? "Mulai tahap 1 bersama kami" : "Start stage 1 with us"}</span>
                      <FaArrowRight size={14} aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </div>
        </div>
      </div>
    </section>
  );
}
