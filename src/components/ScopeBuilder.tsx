"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaGlobeAsia,
  FaRobot,
  FaShoppingCart,
  FaWhatsapp,
  FaCheck,
  FaArrowRight,
  FaArrowLeft,
  FaLock,
} from "react-icons/fa";
import { getWhatsAppHref } from "@/data/site";
import type { Locale } from "@/data/i18n";
import { trackEvent } from "@/lib/track";
import styles from "./ScopeBuilder.module.css";

interface PillarOption {
  id: string;
  labelId: string;
  labelEn: string;
  descId: string;
  descEn: string;
  icon: typeof FaGlobeAsia;
}

const PILLARS: PillarOption[] = [
  {
    id: "Website Bisnis & SEO",
    labelId: "Website Bisnis & SEO",
    labelEn: "Business Website & SEO",
    descId: "Company profile Next.js cepat, multi-bahasa, & siap ranking Google.",
    descEn: "Fast Next.js corporate site, multi-locale, built to rank & convert.",
    icon: FaGlobeAsia,
  },
  {
    id: "Aplikasi Web & Otomasi AI",
    labelId: "Aplikasi Web & Otomasi AI",
    labelEn: "Web App & AI Automation",
    descId: "Portal internal, AI OCR invoice, approval berjenjang & dashboard KPI.",
    descEn: "Internal portals, AI OCR invoicing, multi-tier approvals & dashboards.",
    icon: FaRobot,
  },
  {
    id: "E-Commerce & Katalog",
    labelId: "E-Commerce & Katalog",
    labelEn: "E-Commerce & Catalog",
    descId: "Marketplace, katalog B2B/agen, checkout mobile cepat & tracking funnel.",
    descEn: "Marketplaces, B2B catalogs, mobile-first checkout & funnel tracking.",
    icon: FaShoppingCart,
  },
];

const FEATURES = [
  { id: "Multi-bahasa ID/EN", idLabel: "Multi-bahasa ID/EN", enLabel: "Multi-locale ID/EN" },
  { id: "AI OCR Dokumen", idLabel: "AI OCR Dokumen", enLabel: "AI Document OCR" },
  { id: "Approval Berjenjang", idLabel: "Approval Berjenjang", enLabel: "Multi-tier Approvals" },
  { id: "Payment Gateway", idLabel: "Payment Gateway", enLabel: "Payment Gateway" },
  { id: "Dashboard KPI", idLabel: "Dashboard KPI", enLabel: "KPI Dashboard" },
  { id: "Integrasi WhatsApp", idLabel: "Integrasi WhatsApp", enLabel: "WhatsApp Integration" },
];

export default function ScopeBuilder({ locale = "id" }: { locale?: Locale }) {
  const isId = locale === "id";
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedPillar, setSelectedPillar] = useState<string>(PILLARS[0].id);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    "Multi-bahasa ID/EN",
    "Integrasi WhatsApp",
  ]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [company, setCompany] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [handoffUrl, setHandoffUrl] = useState("");

  const toggleFeature = (id: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const buildSummaryText = () => {
    const featText =
      selectedFeatures.length > 0 ? selectedFeatures.join(", ") : isId ? "Belum ditentukan" : "TBD";
    if (isId) {
      return [
        "Halo CoreDigital, saya ingin minta proposal privat untuk:",
        `• Kebutuhan: ${selectedPillar}`,
        `• Fitur utama: ${featText}`,
        name ? `• Nama: ${name}` : null,
        company ? `• Perusahaan: ${company}` : null,
      ]
        .filter(Boolean)
        .join("\n");
    }
    return [
      "Hi CoreDigital, I'd like a private proposal for:",
      `• Focus: ${selectedPillar}`,
      `• Key features: ${featText}`,
      name ? `• Name: ${name}` : null,
      company ? `• Company: ${company}` : null,
    ]
      .filter(Boolean)
      .join("\n");
  };

  const quickWaUrl = getWhatsAppHref(buildSummaryText());

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "scope_builder",
          name,
          email,
          whatsapp,
          company,
          service: selectedPillar,
          message: buildSummaryText(),
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string; whatsappUrl?: string };
      if (!res.ok || !data.ok) {
        setErrorMsg(
          data.error ||
            (isId ? "Gagal mengirim brief. Coba kirim via WhatsApp." : "Could not send brief. Try WhatsApp directly.")
        );
        setSubmitting(false);
        return;
      }
      setHandoffUrl(data.whatsappUrl || quickWaUrl);
      setSubmitted(true);
      trackEvent("lead_submit", {
        source: "scope_builder",
        pillar: selectedPillar,
        feature_count: selectedFeatures.length,
        locale,
      });
    } catch {
      setErrorMsg(
        isId
          ? "Koneksi bermasalah. Anda dapat mengirim ringkasan ini langsung via WhatsApp."
          : "Network error. You can send this summary straight on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => {
    setSubmitted(false);
    setStep(1);
    setName("");
    setEmail("");
    setWhatsapp("");
    setCompany("");
    setErrorMsg("");
  };

  return (
    <section id="scope-builder" className={styles.section}>
      <div className={styles.rail}>
        <div className={styles.head}>
          <span className="eyebrow">
            {isId ? "Simulasi Kebutuhan · 30 Detik" : "Interactive Brief · 30 Seconds"}
          </span>
          <h2 className={styles.title}>
            {isId ? (
              <>
                Susun ringkasan proyek <em>tanpa ribet.</em>
              </>
            ) : (
              <>
                Build your project brief <em>in 3 steps.</em>
              </>
            )}
          </h2>
          <p className={styles.sub}>
            {isId
              ? "Pilih jenis solusi dan fitur yang Anda butuhkan. Estimasi & arsitektur kami kirim secara privat tanpa publikasi harga massal."
              : "Pick your solution type and target modules. We reply with an honest architecture read and private quote."}
          </p>
        </div>

        <div className={styles.card}>
          {/* Top Progress Header */}
          <div className={styles.cardTop}>
            <div className={styles.steps}>
              {[
                { n: 1, idLabel: "01. Jenis Solusi", enLabel: "01. Solution" },
                { n: 2, idLabel: "02. Fitur Utama", enLabel: "02. Features" },
                { n: 3, idLabel: "03. Kirim Brief", enLabel: "03. Send Brief" },
              ].map((item) => (
                <button
                  key={item.n}
                  type="button"
                  onClick={() => {
                    if (!submitted) setStep(item.n as 1 | 2 | 3);
                  }}
                  className={`${styles.stepTab} ${step === item.n ? styles.stepTabActive : ""} ${
                    step > item.n ? styles.stepTabDone : ""
                  }`.trim()}
                >
                  {step > item.n && <FaCheck size={10} aria-hidden="true" />}
                  {isId ? item.idLabel : item.enLabel}
                </button>
              ))}
            </div>
            <span className={styles.privateBadge}>
              <FaLock size={10} aria-hidden="true" />
              {isId ? "Penawaran Privat · Siap NDA" : "Private Quote · NDA-Ready"}
            </span>
          </div>

          {/* Animated Body */}
          <div className={styles.cardBody}>
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                  className={styles.successBox}
                >
                  <span className={styles.successIcon}>
                    <FaCheck size={20} aria-hidden="true" />
                  </span>
                  <h3>
                    {isId ? "Ringkasan kebutuhan siap!" : "Your brief is ready!"}
                  </h3>
                  <p>
                    {isId
                      ? "Kami sudah menerima data Anda. Klik tombol di bawah untuk langsung melanjutkan diskusi dengan engineer senior di WhatsApp."
                      : "We've logged your brief. Continue in WhatsApp for the fastest direct reply from a senior engineer."}
                  </p>
                  <div className={styles.successActions}>
                    <a
                      href={handoffUrl || quickWaUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-primary"
                      onClick={() => trackEvent("whatsapp_click", { source: "scope_builder_handoff" })}
                    >
                      <FaWhatsapp size={16} aria-hidden="true" />
                      {isId ? "Buka Ringkasan di WhatsApp →" : "Open Summary in WhatsApp →"}
                    </a>
                    <button type="button" onClick={reset} className="btn btn-ghost">
                      {isId ? "Buat brief baru" : "Start another"}
                    </button>
                  </div>
                </motion.div>
              ) : step === 1 ? (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className={styles.pillarGrid}>
                    {PILLARS.map((p) => {
                      const Icon = p.icon;
                      const active = selectedPillar === p.id;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setSelectedPillar(p.id)}
                          className={`${styles.pillarOpt} ${active ? styles.pillarOptActive : ""}`.trim()}
                        >
                          <span className={styles.pillarIcon}>
                            <Icon size={18} aria-hidden="true" />
                          </span>
                          <strong>{isId ? p.labelId : p.labelEn}</strong>
                          <p>{isId ? p.descId : p.descEn}</p>
                        </button>
                      );
                    })}
                  </div>
                  <div className={styles.navRow}>
                    <span className={styles.hint}>
                      {isId ? "Langkah 1 dari 3" : "Step 1 of 3"}
                    </span>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => setStep(2)}
                    >
                      {isId ? "Pilih fitur utama" : "Select features"}
                      <FaArrowRight size={12} aria-hidden="true" />
                    </button>
                  </div>
                </motion.div>
              ) : step === 2 ? (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.2 }}
                >
                  <p className={styles.stepPrompt}>
                    {isId
                      ? `Pilih modul yang relevan untuk ${selectedPillar}:`
                      : `Toggle the modules relevant to ${selectedPillar}:`}
                  </p>
                  <div className={styles.chipGrid}>
                    {FEATURES.map((f) => {
                      const active = selectedFeatures.includes(f.id);
                      return (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => toggleFeature(f.id)}
                          className={`${styles.chip} ${active ? styles.chipActive : ""}`.trim()}
                        >
                          <span className={styles.chipCheck}>
                            {active && <FaCheck size={9} aria-hidden="true" />}
                          </span>
                          {isId ? f.idLabel : f.enLabel}
                        </button>
                      );
                    })}
                  </div>
                  <div className={styles.navRow}>
                    <button
                      type="button"
                      className={styles.backBtn}
                      onClick={() => setStep(1)}
                    >
                      <FaArrowLeft size={11} aria-hidden="true" />
                      {isId ? "Kembali" : "Back"}
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => setStep(3)}
                    >
                      {isId ? "Lanjut kirim brief" : "Continue to send"}
                      <FaArrowRight size={12} aria-hidden="true" />
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="step3"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={handleSubmit}
                >
                  <div className={styles.summaryStrip}>
                    <div>
                      <small>{isId ? "PILIHAN ANDA" : "YOUR SCOPE"}</small>
                      <strong>{selectedPillar}</strong>
                    </div>
                    <p>
                      {selectedFeatures.length > 0
                        ? selectedFeatures.join(" · ")
                        : isId
                          ? "Fitur disesuaikan saat diskusi"
                          : "Features scoped during discovery"}
                    </p>
                  </div>

                  <div className={styles.inputGrid}>
                    <div className={styles.field}>
                      <label htmlFor="sb-name">{isId ? "Nama" : "Name"}</label>
                      <input
                        id="sb-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={isId ? "Budi Santoso" : "Jane Doe"}
                      />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="sb-email">{isId ? "Email kerja" : "Work email"}</label>
                      <input
                        id="sb-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                      />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="sb-wa">{isId ? "No. WhatsApp" : "WhatsApp"}</label>
                      <input
                        id="sb-wa"
                        type="tel"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        placeholder="0812-xxxx-xxxx"
                      />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="sb-company">{isId ? "Perusahaan" : "Company"}</label>
                      <input
                        id="sb-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder={isId ? "PT / Brand Anda" : "Company / Brand"}
                      />
                    </div>
                  </div>

                  {errorMsg && <p className={styles.error}>{errorMsg}</p>}

                  <div className={styles.navRow}>
                    <button
                      type="button"
                      className={styles.backBtn}
                      onClick={() => setStep(2)}
                    >
                      <FaArrowLeft size={11} aria-hidden="true" />
                      {isId ? "Ubah fitur" : "Edit features"}
                    </button>
                    <div className={styles.finalBtns}>
                      <a
                        href={quickWaUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-ghost"
                        onClick={() =>
                          trackEvent("whatsapp_click", { source: "scope_builder_direct" })
                        }
                      >
                        <FaWhatsapp size={15} aria-hidden="true" />
                        {isId ? "Kirim via WA" : "Send on WA"}
                      </a>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="btn btn-primary"
                      >
                        {submitting
                          ? isId
                            ? "Mengirim…"
                            : "Sending…"
                          : isId
                            ? "Minta Proposal Privat →"
                            : "Request Private Quote →"}
                      </button>
                    </div>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
