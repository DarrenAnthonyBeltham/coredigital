"use client";

import { useRef, useState } from "react";
import {
  FaArrowLeft,
  FaArrowRight,
  FaCalendarAlt,
  FaCheck,
  FaWhatsapp,
} from "@/components/ui/Icons";
import Reveal from "./ui/Reveal";
import Button from "./ui/Button";
import { getWhatsAppHref, site } from "@/data/site";
import { getCopy } from "@/data/i18n";
import { createIdempotencyKey, submitLead } from "@/lib/leadClient";
import { trackEvent } from "@/lib/track";
import { useLocale } from "./LocaleProvider";
import styles from "./Contact.module.css";

const BRIEF_SERVICES = [
  { id: "Business Website & SEO", idLabel: "Website Bisnis & SEO" },
  { id: "Web App & AI Automation", idLabel: "Aplikasi Web & Otomasi AI" },
  { id: "E-Commerce & Catalog", idLabel: "E-Commerce & Katalog" },
];

const BRIEF_FEATURES = [
  { id: "Multi-market localization", idLabel: "Multi-bahasa ID/EN" },
  { id: "AI Document OCR", idLabel: "AI OCR Dokumen" },
  { id: "Multi-tier Approvals", idLabel: "Approval Berjenjang" },
  { id: "Payment Gateway", idLabel: "Payment Gateway" },
  { id: "KPI Dashboard", idLabel: "Dashboard KPI" },
  { id: "WhatsApp Integration", idLabel: "Integrasi WhatsApp" },
];

export default function Contact({
  standalone = false,
  defaultMode = "quick",
  id = "contact",
}: {
  standalone?: boolean;
  defaultMode?: "quick" | "brief";
  id?: string;
}) {
  const { locale, isId } = useLocale();
  const [mode, setMode] = useState<"quick" | "brief">(defaultMode);
  const [briefStep, setBriefStep] = useState<1 | 2>(1);
  const [briefService, setBriefService] = useState(BRIEF_SERVICES[0].id);
  const [briefFeatures, setBriefFeatures] = useState<string[]>([
    "Multi-market localization",
    "WhatsApp Integration",
  ]);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [fallbackWaUrl, setFallbackWaUrl] = useState("");
  const [handoffWaUrl, setHandoffWaUrl] = useState("");
  const submittingRef = useRef(false);
  const idempotencyKeyRef = useRef("");

  const Heading = standalone ? "h1" : "h2";
  const t = getCopy(locale).contact;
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
    if (submittingRef.current) return;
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

    if (!idempotencyKeyRef.current) {
      idempotencyKeyRef.current = createIdempotencyKey();
    }

    submittingRef.current = true;
    setSubmitting(true);
    setErrorMsg("");
    setFallbackWaUrl("");

    try {
      const result = await submitLead(payload, idempotencyKeyRef.current);
      if (!result.ok) {
        if (result.whatsappUrl) setFallbackWaUrl(result.whatsappUrl);
        if (result.timedOut) {
          setErrorMsg(
            isId
              ? "Permintaan terlalu lama (timeout). Silakan coba lagi atau kirim lewat WhatsApp."
              : "Request timed out. Please try again or reach us directly on WhatsApp."
          );
        } else if (result.status === 0) {
          setErrorMsg(
            isId
              ? "Koneksi bermasalah. Anda dapat langsung menghubungi kami di WhatsApp."
              : "Network error. Feel free to message us directly on WhatsApp."
          );
        } else {
          setErrorMsg(
            result.error ||
              (isId
                ? "Gagal mengirim pesan. Silakan coba lewat WhatsApp."
                : "Failed to send message. Please reach out on WhatsApp.")
          );
        }
        return;
      }
      idempotencyKeyRef.current = "";
      setHandoffWaUrl(result.whatsappUrl || waHref);
      setSubmitted(true);
      trackEvent("lead_submit", { source: payload.source, locale });
      form.reset();
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  };

  return (
    <section
      id={id}
      className={`${styles.section} ${standalone ? styles.standalone : ""}`.trim()}
    >
      <div className={styles.rail}>
        <div className={`${styles.banner} flutedGlass`}>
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
                    <FaWhatsapp size={16} aria-hidden="true" />
                    {t.whatsappBtn}
                  </a>
                  <a
                    href={site.bookingUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-dark-ghost"
                    onClick={() => trackEvent("booking_click", { source: "contact_banner" })}
                  >
                    <FaCalendarAlt size={16} aria-hidden="true" />
                    {t.callBtn}
                  </a>
                </div>
              </Reveal>

              <Reveal eager={standalone} delay={0.08}>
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

            <Reveal eager={standalone} delay={0.12}>
              <div className={styles.formCard}>
                {submitted ? (
                  <div className={styles.success}>
                    <span className={styles.successIcon} aria-hidden="true">
                      <FaCheck size={20} />
                    </span>
                    <h3 className={styles.successTitle}>
                      {isId ? "Ringkasan proyek diterima" : "Brief received"}
                    </h3>
                    <p className={styles.successText}>
                      {isId
                        ? "Terima kasih. Untuk respons paling cepat, kirim ringkasan yang sudah terformat ini langsung ke WhatsApp kami."
                        : "For the fastest reply, continue in WhatsApp with your pre-formatted brief."}
                    </p>
                    <div className={styles.successActions}>
                      <a
                        href={handoffWaUrl || waHref}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-primary"
                        onClick={() => trackEvent("whatsapp_click", { source: "contact_handoff" })}
                      >
                        <FaWhatsapp size={16} aria-hidden="true" />
                        <span>{isId ? "Lanjutkan di WhatsApp" : "Continue on WhatsApp"}</span>
                        <FaArrowRight size={14} aria-hidden="true" />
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
                        {isId ? "Pesan cepat" : "Quick inquiry"}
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
                        {isId ? "Susun brief 2 langkah" : "Guided 2-step brief"}
                      </button>
                    </div>

                    <form onSubmit={handleSubmit} noValidate>
                      <input
                        type="text"
                        name="website_hp"
                        tabIndex={-1}
                        autoComplete="off"
                        className={styles.honeypot}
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
                                  {isId ? item.idLabel : item.id}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className={styles.field}>
                            <label>{isId ? "2. Pilih modul yang relevan" : "2. Select target modules"}</label>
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
                                    {act && <FaCheck size={12} aria-hidden="true" />}
                                    <span>{isId ? f.idLabel : f.id}</span>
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
                            <span>{isId ? "Lanjut ke detail kontak" : "Continue to contact"}</span>
                            <FaArrowRight size={14} aria-hidden="true" />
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
                                <FaArrowLeft size={12} aria-hidden="true" />
                                <span>{isId ? "Ubah" : "Edit"}</span>
                              </button>
                            </div>
                          )}

                          <div className={styles.row}>
                            <div className={styles.field}>
                              <label htmlFor={`${id}-name`}>{isId ? "Nama" : "Name"}</label>
                              <input
                                id={`${id}-name`}
                                name="name"
                                type="text"
                                autoComplete="name"
                                placeholder={isId ? "Nama Anda" : "Your name"}
                                required
                              />
                            </div>
                            <div className={styles.field}>
                              <label htmlFor={`${id}-email`}>{isId ? "Email kerja" : "Work email"}</label>
                              <input
                                id={`${id}-email`}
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
                              <label htmlFor={`${id}-whatsapp`}>
                                {isId ? "No. WhatsApp (opsional)" : "WhatsApp (optional)"}
                              </label>
                              <input
                                id={`${id}-whatsapp`}
                                name="whatsapp"
                                type="tel"
                                autoComplete="tel"
                                placeholder="+62 812-xxxx-xxxx"
                              />
                            </div>
                            <div className={styles.field}>
                              <label htmlFor={`${id}-company`}>{isId ? "Perusahaan" : "Company"}</label>
                              <input
                                id={`${id}-company`}
                                name="company"
                                type="text"
                                autoComplete="organization"
                                placeholder={isId ? "Nama perusahaan" : "Company name"}
                              />
                            </div>
                          </div>

                          {mode === "quick" && (
                            <div className={styles.field}>
                              <label htmlFor={`${id}-budget`}>
                                {isId ? "Jenis kebutuhan" : "Engagement type"}
                              </label>
                              <select id={`${id}-budget`} name="budget" defaultValue="">
                                <option value="" disabled>
                                  {isId ? "Pilih model kerja sama" : "Select engagement type"}
                                </option>
                                <option value="Sprint / Landing Platform">
                                  Sprint / Landing Platform
                                </option>
                                <option value="Custom Web App / AI Automation">
                                  {isId
                                    ? "Aplikasi Web Custom / Otomasi AI"
                                    : "Custom Web App / AI Automation"}
                                </option>
                                <option value="E-Commerce & Conversion Redesign">
                                  {isId
                                    ? "E-Commerce & Redesign Konversi"
                                    : "E-Commerce & Conversion Redesign"}
                                </option>
                                <option value="Dedicated Engineering Retainer">
                                  {isId
                                    ? "Retainer Engineering Khusus"
                                    : "Dedicated Engineering Retainer"}
                                </option>
                              </select>
                            </div>
                          )}

                          <div className={styles.field}>
                            <label htmlFor={`${id}-message`}>
                              {mode === "brief"
                                ? isId
                                  ? "Catatan tambahan (opsional)"
                                  : "Extra notes (optional)"
                                : isId
                                  ? "Apa yang ingin Anda bangun?"
                                  : "What are you building?"}
                            </label>
                            <textarea
                              id={`${id}-message`}
                              name="message"
                              rows={mode === "brief" ? 3 : 4}
                              placeholder={
                                isId
                                  ? "Ceritakan singkat masalah operasional atau target website Anda"
                                  : "A sentence or two on your operational bottleneck or project goal"
                              }
                              required={mode === "quick"}
                            />
                          </div>

                          {errorMsg && (
                            <p className={styles.error}>
                              {errorMsg}{" "}
                              {fallbackWaUrl && (
                                <a
                                  href={fallbackWaUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className={styles.errorLink}
                                  onClick={() => trackEvent("whatsapp_click", { source: "contact_error_fallback" })}
                                >
                                  {isId ? "Kirim lewat WhatsApp" : "Send on WhatsApp instead"}
                                </a>
                              )}
                            </p>
                          )}

                          <Button type="submit" className={styles.submit} disabled={submitting}>
                            <span>
                              {submitting
                                ? isId
                                  ? "Mengirim…"
                                  : "Sending…"
                                : mode === "brief"
                                  ? isId
                                    ? "Minta proposal privat"
                                    : "Request private proposal"
                                  : isId
                                    ? "Kirim ringkasan proyek"
                                    : "Send project brief"}
                            </span>
                            {!submitting && <FaArrowRight size={14} aria-hidden="true" />}
                          </Button>
                          <p className={styles.note}>
                            {isId
                              ? "Data Anda aman dan siap NDA. Dibalas langsung oleh engineer senior."
                              : "Confidential and NDA-ready. Direct reply from a senior engineer."}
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
