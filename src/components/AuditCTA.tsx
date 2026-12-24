"use client";

import { useEffect, useRef, useState, FormEvent } from "react";
import {
  FaArrowRight,
  FaChartLine,
  FaCheck,
  FaCrosshairs,
  FaSearch,
  FaTimes,
  FaWhatsapp,
} from "@/components/ui/Icons";
import { getWhatsAppHref } from "@/data/site";
import { createIdempotencyKey, submitLead } from "@/lib/leadClient";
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
  const [fallbackWaUrl, setFallbackWaUrl] = useState("");
  const submittingRef = useRef(false);
  const idempotencyKeyRef = useRef("");
  const lastFocusRef = useRef<HTMLElement | null>(null);
  const dialogCloseRef = useRef<HTMLButtonElement | null>(null);

  const handleOpen = (e?: FormEvent) => {
    if (e) e.preventDefault();
    lastFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setIsOpen(true);
    trackEvent("audit_modal_open", { variant });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submittingRef.current) return;

    if (!idempotencyKeyRef.current) {
      idempotencyKeyRef.current = createIdempotencyKey();
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    setErrorMsg("");
    setFallbackWaUrl("");

    try {
      const result = await submitLead(
        {
          source: "audit_form",
          name,
          email,
          whatsapp,
          websiteUrl: url,
          service: `Website & SEO Audit (${goal})`,
          utm: getUtmParams(),
          website_hp: honeypot,
          message: `Please audit speed, technical SEO, and conversion for ${url}. Main focus: ${goal}.`,
        },
        idempotencyKeyRef.current
      );
      if (!result.ok) {
        if (result.whatsappUrl) setFallbackWaUrl(result.whatsappUrl);
        if (result.timedOut) {
          setErrorMsg("Request timed out. Please try again or reach us directly on WhatsApp.");
        } else if (result.status === 0) {
          setErrorMsg("Connection issue. Please try reaching us directly on WhatsApp.");
        } else {
          setErrorMsg(result.error || "Failed to send audit request.");
        }
        return;
      }
      idempotencyKeyRef.current = "";
      setWaUrl(
        result.whatsappUrl ||
          getWhatsAppHref(`Hi CoreDigital, please audit my website ${url} (focus: ${goal}).`)
      );
      setIsSuccess(true);
      trackEvent("lead_submit", { source: "audit_form", goal });
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const closeModal = () => {
    setIsOpen(false);
    window.setTimeout(() => {
      idempotencyKeyRef.current = "";
      setIsSuccess(false);
      setErrorMsg("");
      setFallbackWaUrl("");
    }, 220);
  };

  useEffect(() => {
    if (!isOpen) return;
    dialogCloseRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      lastFocusRef.current?.focus({ preventScroll: true });
    };
  }, [isOpen]);

  return (
    <>
      {variant === "button" ? (
        <button type="button" onClick={() => handleOpen()} className="btn btn-primary">
          <span>Audit my website</span>
          <FaArrowRight size={14} aria-hidden="true" />
        </button>
      ) : (
        <form onSubmit={handleOpen} className={styles.inline}>
          <input
            type="text"
            inputMode="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className={styles.inlineInput}
            placeholder="yourcompany.com"
            aria-label="Website URL"
            required
          />
          <button type="submit" className="btn btn-primary">
            Request audit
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
            aria-label="Request a manual website & SEO audit"
          >
            <button
              ref={dialogCloseRef}
              type="button"
              className={styles.close}
              onClick={closeModal}
              aria-label="Close"
            >
              <FaTimes size={16} aria-hidden="true" />
            </button>

            <div className={styles.side}>
              <div className={styles.sideInner}>
                <FaSearch size={20} className={styles.sideIcon} aria-hidden="true" />
                <h3 className={styles.sideTitle}>
                  Manual SEO &amp; conversion review
                </h3>
                <p className={styles.sideText}>
                  No automated PDF. A senior engineer inspects your site directly for speed bottlenecks, technical SEO gaps, and lead-flow friction.
                </p>
                <ul className={styles.sideList}>
                  {[
                    { icon: <FaCrosshairs size={14} />, text: "Evaluate lead drop-off" },
                    { icon: <FaChartLine size={14} />, text: "Check technical SEO & headings" },
                    { icon: <FaCheck size={14} />, text: "Inspect Core Web Vitals" },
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
                    className={styles.honeypot}
                    aria-hidden="true"
                  />
                  <h4 className={styles.formTitle}>Request a site audit</h4>
                  <p className={styles.formText}>
                    Enter your website URL and contact details to receive a concise summary of recommendations.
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
                        placeholder="Your name"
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
                        placeholder="name@company.com"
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
                    <p className={styles.error}>
                      {errorMsg}{" "}
                      {fallbackWaUrl && (
                        <a
                          href={fallbackWaUrl}
                          target="_blank"
                          rel="noreferrer"
                          className={styles.errorLink}
                          onClick={() => trackEvent("whatsapp_click", { source: "audit_error_fallback" })}
                        >
                          Send via WhatsApp instead
                        </a>
                      )}
                    </p>
                  )}

                  <button type="submit" disabled={isSubmitting} className={`btn btn-primary ${styles.submit}`}>
                    {isSubmitting ? (
                      <span>Sending…</span>
                    ) : (
                      <>
                        <span>Send audit request</span>
                        <FaArrowRight size={14} aria-hidden="true" />
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <div className={styles.success}>
                  <span className={styles.successIcon}>
                    <FaCheck size={20} aria-hidden="true" />
                  </span>
                  <h4 className={styles.successTitle}>Request received</h4>
                  <p className={styles.successText}>
                    Our team will review{" "}
                    <span className={styles.successUrl}>{url || "your website"}</span>.
                    Continue to WhatsApp so we can send the notes directly.
                  </p>
                  <a
                    href={waUrl || getWhatsAppHref()}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                  >
                    <FaWhatsapp size={16} aria-hidden="true" />
                    <span>Continue on WhatsApp</span>
                    <FaArrowRight size={14} aria-hidden="true" />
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
