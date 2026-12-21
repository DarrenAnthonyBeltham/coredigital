"use client";

import { useState } from "react";
import { FaWhatsapp, FaCalendarAlt, FaCheck, FaArrowLeft, FaArrowRight } from "react-icons/fa";
import Reveal from "./ui/Reveal";
import Button from "./ui/Button";
import DotMatrixCanvas from "./ui/DotMatrixCanvas";
import { getWhatsAppHref, site } from "@/data/site";
import { copy, type Locale } from "@/data/i18n";
import { trackEvent } from "@/lib/track";
import styles from "./Contact.module.css";

const BRIEF_SERVICES = [
  { id: "Website Bisnis & SEO", en: "Business Website & SEO" },
  { id: "Aplikasi Web & Otomasi AI", en: "Web App & AI Automation" },
  { id: "E-Commerce & Katalog", en: "E-Commerce & Catalog" },
];

const BRIEF_FEATURES = [
  { id: "Multi-bahasa ID/EN", en: "Multi-locale ID/EN" },
  { id: "AI OCR Dokumen", en: "AI Document OCR" },
  { id: "Approval Berjenjang", en: "Multi-tier Approvals" },
  { id: "Payment Gateway", en: "Payment Gateway" },
  { id: "Dashboard KPI", en: "KPI Dashboard" },
  { id: "Integrasi WhatsApp", en: "WhatsApp Integration" },
];

export default function Contact({
  standalone = false,
  locale = "id",
}: {
  standalone?: boolean;
  locale?: Locale;
}) {
  const [mode, setMode] = useState<"quick" | "brief">("quick");
  const [briefStep, setBriefStep] = useState<1 | 2>(1);
  const [briefService, setBriefService] = useState(BRIEF_SERVICES[0].id);
  const [briefFeatures, setBriefFeatures] = useState<string[]>([
    "Multi-bahasa ID/EN",
    "Integrasi WhatsApp",
  ]);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [handoffWaUrl, setHandoffWaUrl] = useState("");

  const Heading = standalone ? "h1" : "h2";
  const t = copy[locale].contact;
  const isId = locale === "id";
  const waHref = getWhatsAppHref(
    isId
      ? "Halo CoreDigital, saya ingin diskusi proyek website atau aplikasi web custom."
      : "Hi CoreDigital, I'd like to discuss a custom web platform or automation project."
  );

  const toggleFeature = (feat: string) => {
    setBriefFeatures((prev) =>
      prev.includes(feat) ? prev.filter((item) => item !== feat) : [...prev, feat]
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const fd = new FormData(form);
    const isBrief = mode === "brief";
    const featText =
      briefFeatures.length > 0 ? briefFeatures.join(", ") : isId ? "Belum ditentukan" : "TBD";

    const payload = {
      source: (isBrief ? "scope_builder" : "contact_form") as
        | "scope_builder"
        | "contact_form",
      name: String(fd.get("name") || ""),
      email: String(fd.get("email") || ""),
      whatsapp: String(fd.get("whatsapp") || ""),
      company: String(fd.get("company") || ""),
      service: isBrief ? briefService : String(fd.get("budget") || ""),
      message: isBrief
        ? `${isId ? "Kebutuhan" : "Scope"}: ${briefService}\n${isId ? "Fitur utama" : "Modules"}: ${featText}\n${String(fd.get("message") || "")}`
        : String(fd.get("message") || ""),
      website_hp: String(fd.get("website_hp") || ""),
    };

    setSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        whatsappUrl?: string;
      };
      if (!res.ok || !data.ok) {
        setErrorMsg(
          data.error ||
            (isId
              ? "Gagal mengirim pesan. Silakan coba via WhatsApp."
              : "Failed to send message. Please reach out on WhatsApp.")
        );
        setSubmitting(false);
        return;
      }
      setHandoffWaUrl(data.whatsappUrl || waHref);
      setSubmitted(true);
      trackEvent("lead_submit", { source: payload.source, locale });
      form.reset();
    } catch {
      setErrorMsg(
        isId
          ? "Koneksi bermasalah. Anda dapat langsung menghubungi kami via WhatsApp."
          : "Network error. Feel free to message us directly on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className={`${styles.section} ${standalone ? styles.standalone : ""}`.trim()}
    >
      <div className={styles.rail}>
        <div className={`${styles.banner} flutedGlass`}>
          <div className={styles.matrixBackdrop} aria-hidden="true">
            <DotMatrixCanvas spacing={16} />
          </div>

          <div className={styles.wrap}>
            <div className={styles.info}>
              <Reveal eager={standalone}>
                <span className="eyebrow eyebrow-dark">{t.eyebrow}</span>
                <Heading className={styles.title}>
                  {t.titlePrimary} <em>{t.titleEm}</em>
                </Heading>
                <p className={styles.lead}>{t.lead}</p>

                <div className={styles.quickActions}>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-inverted"
                    onClick={() => trackEvent("whatsapp_click", { source: "contact_banner" })}
                  >
                    <FaWhatsapp size={17} aria-hidden="true" />
                    {t.whatsappBtn}
                  </a>
                  <a
                    href={site.bookingUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-dark-ghost"
                    onClick={() => trackEvent("booking_click", { source: "contact_banner" })}
                  >
                    <FaCalendarAlt size={14} aria-hidden="true" />
                    {t.callBtn}
                  </a>
                </div>
              </Reveal>

              <Reveal eager={standalone} delay={0.1}>
                <ul className={styles.details}>
                  <li>
                    <span className={styles.detailLabel}>{t.whatsappLabel}</span>
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noreferrer"
                      className={styles.detailValue}
                      onClick={() => trackEvent("whatsapp_click", { source: "contact_list" })}
                    >
                      {site.whatsappDisplay}
                    </a>
                  </li>
                  <li>
                    <span className={styles.detailLabel}>{t.emailLabel}</span>
                    <a href={`mailto:${site.email}`} className={styles.detailValue}>
                      {site.email}
                    </a>
                  </li>
                  <li>
                    <span className={styles.detailLabel}>{t.locationLabel}</span>
                    <span className={styles.detailValue}>{site.location}</span>
                  </li>
                  <li>
                    <span className={styles.detailLabel}>{t.responseLabel}</span>
                    <span className={styles.detailValue}>{t.responseVal}</span>
                  </li>
                </ul>
              </Reveal>
            </div>

            <Reveal eager={standalone} delay={0.15}>
              <div className={styles.formCard}>
                {submitted ? (
                  <div className={styles.success}>
                    <span className={styles.successIcon} aria-hidden="true">
                      ✓
                    </span>
                    <h3 className={styles.successTitle}>
                      {isId ? "Ringkasan proyek diterima." : "Brief received."}
                    </h3>
                    <p className={styles.successText}>
                      {isId
                        ? "Terima kasih! Untuk respons paling cepat, kirim ringkasan yang sudah terformat ini langsung ke WhatsApp kami."
                        : "Thanks! For the fastest reply, continue in WhatsApp with your pre-formatted brief."}
                    </p>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.65rem",
                        width: "100%",
                        maxWidth: "20rem",
                      }}
                    >
                      <a
                        href={handoffWaUrl || waHref}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-primary"
                        onClick={() => trackEvent("whatsapp_click", { source: "contact_handoff" })}
                      >
                        <FaWhatsapp size={16} aria-hidden="true" />
                        {isId ? "Lanjutkan di WhatsApp →" : "Continue on WhatsApp →"}
                      </a>
                      <button
                        type="button"
                        className="btn btn-ghost"
                        onClick={() => {
                          setSubmitted(false);
                          setBriefStep(1);
                        }}
                      >
                        {isId ? "Kirim pesan lain" : "Send another"}
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    {/* Unified Dual-Mode Switcher (eliminates back-to-back forms) */}
                    <div className={styles.modeTabs} role="tablist">
                      <button
                        type="button"
                        role="tab"
                        aria-selected={mode === "quick"}
                        className={`${styles.modeTab} ${mode === "quick" ? styles.modeTabActive : ""}`.trim()}
                        onClick={() => {
                          setMode("quick");
                          setErrorMsg("");
                        }}
                      >
                        {isId ? "Pesan Cepat" : "Quick Inquiry"}
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={mode === "brief"}
                        className={`${styles.modeTab} ${mode === "brief" ? styles.modeTabActive : ""}`.trim()}
                        onClick={() => {
                          setMode("brief");
                          setBriefStep(1);
                          setErrorMsg("");
                        }}
                      >
                        {isId ? "Susun Brief 2 Langkah" : "Guided 2-Step Brief"}
                      </button>
                    </div>

                    <form onSubmit={handleSubmit} noValidate>
                      {/* Honeypot field against bots */}
                      <input
                        type="text"
                        name="website_hp"
                        tabIndex={-1}
                        autoComplete="off"
                        style={{ position: "absolute", left: "-9999px", width: 1, height: 1 }}
                        aria-hidden="true"
                      />

                      {mode === "brief" && briefStep === 1 ? (
                        <div className={styles.briefStepBox}>
                          <div className={styles.field}>
                            <label>{isId ? "1. Pilih kebutuhan utama" : "1. Pick primary focus"}</label>
                            <div className={styles.briefOptions}>
                              {BRIEF_SERVICES.map((item) => (
                                <button
                                  key={item.id}
                                  type="button"
                                  onClick={() => setBriefService(item.id)}
                                  className={`${styles.briefOpt} ${
                                    briefService === item.id ? styles.briefOptActive : ""
                                  }`.trim()}
                                >
                                  {isId ? item.id : item.en}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className={styles.field}>
                            <label>{isId ? "2. Pilih fitur yang relevan" : "2. Select target modules"}</label>
                            <div className={styles.briefChips}>
                              {BRIEF_FEATURES.map((f) => {
                                const act = briefFeatures.includes(f.id);
                                return (
                                  <button
                                    key={f.id}
                                    type="button"
                                    onClick={() => toggleFeature(f.id)}
                                    className={`${styles.briefChip} ${
                                      act ? styles.briefChipActive : ""
                                    }`.trim()}
                                  >
                                    {act && <FaCheck size={9} aria-hidden="true" />}
                                    {isId ? f.id : f.en}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          <Button
                            type="button"
                            className={styles.submit}
                            onClick={() => setBriefStep(2)}
                          >
                            {isId ? "Lanjut ke detail kontak" : "Continue to contact"}
                            <FaArrowRight size={12} aria-hidden="true" />
                          </Button>
                        </div>
                      ) : (
                        <>
                          {mode === "brief" && (
                            <div className={styles.briefSummaryBar}>
                              <div>
                                <strong>{briefService}</strong>
                                <span>{briefFeatures.join(" · ") || (isId ? "Kustom" : "Custom")}</span>
                              </div>
                              <button
                                type="button"
                                onClick={() => setBriefStep(1)}
                                className={styles.briefEditBtn}
                              >
                                <FaArrowLeft size={10} aria-hidden="true" />
                                {isId ? "Ubah" : "Edit"}
                              </button>
                            </div>
                          )}

                          <div className={styles.row}>
                            <div className={styles.field}>
                              <label htmlFor="name">{isId ? "Nama" : "Name"}</label>
                              <input
                                id="name"
                                name="name"
                                type="text"
                                autoComplete="name"
                                placeholder={isId ? "Budi Santoso" : "Jane Doe"}
                                required
                              />
                            </div>
                            <div className={styles.field}>
                              <label htmlFor="email">{isId ? "Email kerja" : "Work email"}</label>
                              <input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                placeholder="name@company.com"
                                required
                              />
                            </div>
                          </div>

                          <div className={styles.row}>
                            <div className={styles.field}>
                              <label htmlFor="whatsapp">
                                {isId ? "No. WhatsApp (opsional)" : "WhatsApp (optional)"}
                              </label>
                              <input
                                id="whatsapp"
                                name="whatsapp"
                                type="tel"
                                autoComplete="tel"
                                placeholder="0812-xxxx-xxxx"
                              />
                            </div>
                            <div className={styles.field}>
                              <label htmlFor="company">{isId ? "Perusahaan" : "Company"}</label>
                              <input
                                id="company"
                                name="company"
                                type="text"
                                autoComplete="organization"
                                placeholder={isId ? "Nama perusahaan" : "Company name"}
                              />
                            </div>
                          </div>

                          {mode === "quick" && (
                            <div className={styles.field}>
                              <label htmlFor="budget">
                                {isId ? "Jenis kebutuhan" : "Engagement type"}
                              </label>
                              <select id="budget" name="budget" defaultValue="">
                                <option value="" disabled>
                                  {isId ? "Pilih model kerja sama" : "Select engagement type"}
                                </option>
                                <option value="Sprint / Landing Platform">
                                  Sprint / Landing Platform
                                </option>
                                <option value="Aplikasi Web Custom / Otomasi AI">
                                  {isId
                                    ? "Aplikasi Web Custom / Otomasi AI"
                                    : "Custom Web App / AI Automation"}
                                </option>
                                <option value="E-Commerce & Redesign Konversi">
                                  {isId
                                    ? "E-Commerce & Redesign Konversi"
                                    : "E-Commerce & Conversion Redesign"}
                                </option>
                                <option value="Retainer Engineering Dedikasi">
                                  {isId
                                    ? "Retainer Engineering Dedikasi"
                                    : "Dedicated Engineering Retainer"}
                                </option>
                              </select>
                            </div>
                          )}

                          <div className={styles.field}>
                            <label htmlFor="message">
                              {mode === "brief"
                                ? isId
                                  ? "Catatan tambahan (opsional)"
                                  : "Extra notes (optional)"
                                : isId
                                  ? "Apa yang ingin Anda bangun?"
                                  : "What are you building?"}
                            </label>
                            <textarea
                              id="message"
                              name="message"
                              rows={mode === "brief" ? 3 : 4}
                              placeholder={
                                isId
                                  ? "Ceritakan singkat masalah operasional atau target website Anda."
                                  : "A sentence or two on your operational bottleneck or project goal."
                              }
                              required={mode === "quick"}
                            />
                          </div>

                          {errorMsg && (
                            <p style={{ color: "#dc2626", fontSize: "0.82rem", marginBottom: "0.75rem" }}>
                              {errorMsg}
                            </p>
                          )}

                          <Button type="submit" className={styles.submit} disabled={submitting}>
                            {submitting
                              ? isId
                                ? "Mengirim…"
                                : "Sending…"
                              : mode === "brief"
                                ? isId
                                  ? "Minta Proposal Privat →"
                                  : "Request Private Proposal →"
                                : isId
                                  ? "Kirim ringkasan proyek →"
                                  : "Send the brief →"}
                          </Button>
                          <p className={styles.note}>
                            {isId
                              ? "Data Anda aman & rahasia (siap NDA). Dibalas langsung oleh engineer senior."
                              : "Confidential & NDA-ready. Direct reply from a senior engineer."}
                          </p>
                        </>
                      )}
                    </form>
                  </>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
