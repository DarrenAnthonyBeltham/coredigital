"use client";

import { useEffect, useState, FormEvent } from "react";
import {
  FaTimes,
  FaArrowRight,
  FaBolt,
  FaCheckCircle,
  FaChartLine,
  FaCrosshairs,
  FaWhatsapp,
} from "react-icons/fa";
import { getWhatsAppHref } from "@/data/site";
import { getUtmParams, trackEvent } from "@/lib/track";
import styles from "./AuditCTA.module.css";

interface Props {
  variant?: "button" | "inline-form";
}

export default function AuditCTA({ variant = "button" }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [url, setUrl] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [goal, setGoal] = useState("seo");
  const [honeypot, setHoneypot] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [waUrl, setWaUrl] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleOpen = (e?: FormEvent) => {
    if (e) e.preventDefault();
    setIsOpen(true);
    trackEvent("audit_modal_open", { variant });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "audit_form",
          name,
          email,
          whatsapp,
          websiteUrl: url,
          service: `Website & SEO Audit (${goal})`,
          utm: getUtmParams(),
          website_hp: honeypot,
          message: `Please audit speed, technical SEO, and conversion for ${url}. Main focus: ${goal}.`,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string; whatsappUrl?: string };
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || "Failed to send audit request.");
        setIsSubmitting(false);
        return;
      }
      setWaUrl(
        data.whatsappUrl ||
          getWhatsAppHref(`Hi CoreDigital, please audit my website ${url} (focus: ${goal}).`)
      );
      setIsSuccess(true);
      trackEvent("lead_submit", { source: "audit_form", goal });
    } catch {
      setErrorMsg("Connection issue. Please try reaching us directly on WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const closeModal = () => {
    setIsOpen(false);
    window.setTimeout(() => {
      setIsSuccess(false);
      setErrorMsg("");
    }, 300);
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      {variant === "button" ? (
        <button type="button" onClick={() => handleOpen()} className={styles.trigger}>
          Audit my website
          <FaArrowRight className={styles.triggerIcon} />
        </button>
      ) : (
        <form onSubmit={handleOpen} className={styles.inline}>
          <input
            type="text"
            inputMode="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className={styles.inlineInput}
            placeholder="Enter your website URL"
            aria-label="Website URL"
            required
          />
          <button type="submit" className={styles.inlineBtn}>
            Free audit
          </button>
        </form>
      )}

      {isOpen && (
        <div className={styles.overlay} role="presentation">
          <button
            type="button"
            className={styles.backdrop}
            aria-label="Close audit dialog"
            onClick={closeModal}
          />

          <div
            className={styles.panel}
            role="dialog"
            aria-modal="true"
            aria-label="Request a free website & SEO audit"
          >
            <button type="button" className={styles.close} onClick={closeModal} aria-label="Close">
              <FaTimes />
            </button>

            <div className={styles.side}>
              <div className={styles.sideGlow} aria-hidden="true" />
              <div className={styles.sideInner}>
                <FaBolt className={styles.sideIcon} />
                <h3 className={styles.sideTitle}>
                  Quick audit
                  <br />
                  SEO &amp; conversion.
                </h3>
                <p className={styles.sideText}>
                  No automated PDF. We inspect your site directly for speed
                  bottlenecks, SEO structure, and lead-flow gaps.
                </p>
                <ul className={styles.sideList}>
                  {[
                    { icon: <FaCrosshairs />, text: "Evaluate lead drop-off" },
                    { icon: <FaChartLine />, text: "Check technical SEO & headings" },
                    { icon: <FaCheckCircle />, text: "Audit Core Web Vitals" },
                  ].map((item) => (
                    <li key={item.text}>
                      <span className={styles.sideListIcon}>{item.icon}</span>
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className={styles.formSide}>
              {!isSuccess ? (
                <form onSubmit={handleSubmit} className={styles.form}>
                  <input
                    type="text"
                    name="website_hp"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    style={{ position: "absolute", left: "-9999px", width: 1, height: 1 }}
                    aria-hidden="true"
                  />
                  <h4 className={styles.formTitle}>Request a free audit</h4>
                  <p className={styles.formText}>
                    Enter your website URL and contact details to receive a summary of recommendations.
                  </p>

                  <div className={styles.field}>
                    <label htmlFor="audit-url">Website URL</label>
                    <input
                      id="audit-url"
                      type="text"
                      inputMode="url"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      placeholder="yourcompany.com"
                      required
                    />
                  </div>

                  <div className={styles.fieldRow}>
                    <div className={styles.field}>
                      <label htmlFor="audit-name">Full name</label>
                      <input
                        id="audit-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jane Smith"
                        required
                      />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="audit-email">Work email</label>
                      <input
                        id="audit-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jane@company.com"
                        required
                      />
                    </div>
                  </div>

                  <div className={styles.fieldRow}>
                    <div className={styles.field}>
                      <label htmlFor="audit-wa">WhatsApp number</label>
                      <input
                        id="audit-wa"
                        type="tel"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        placeholder="+62 812-xxxx-xxxx"
                      />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="audit-goal">Main focus</label>
                      <select
                        id="audit-goal"
                        value={goal}
                        onChange={(e) => setGoal(e.target.value)}
                      >
                        <option value="seo">Google ranking &amp; SEO</option>
                        <option value="speed">Speed &amp; mobile UX</option>
                        <option value="conversion">More WhatsApp leads</option>
                        <option value="rebuild">Full redesign / rebuild</option>
                      </select>
                    </div>
                  </div>

                  {errorMsg && (
                    <p style={{ color: "#dc2626", fontSize: "0.8rem" }}>{errorMsg}</p>
                  )}

                  <button type="submit" disabled={isSubmitting} className={styles.submit}>
                    {isSubmitting ? (
                      <span className={styles.spinner} aria-hidden="true" />
                    ) : (
                      <>
                        Send audit request <FaArrowRight />
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <div className={styles.success}>
                  <span className={styles.successIcon}>
                    <FaCheckCircle />
                  </span>
                  <h4 className={styles.successTitle}>Request received</h4>
                  <p className={styles.successText}>
                    Our team will review{" "}
                    <span className={styles.successUrl}>{url || "your website"}</span>.
                    Continue to WhatsApp so we can send you the audit results directly.
                  </p>
                  <a
                    href={waUrl || getWhatsAppHref()}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                    style={{ marginTop: "1rem" }}
                  >
                    <FaWhatsapp size={16} aria-hidden="true" />
                    Send via WhatsApp →
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
