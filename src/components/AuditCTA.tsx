"use client";

import { useEffect, useState, FormEvent } from "react";
import {
  FaTimes,
  FaArrowRight,
  FaBolt,
  FaCheckCircle,
  FaChartLine,
  FaCrosshairs,
} from "react-icons/fa";
import styles from "./AuditCTA.module.css";

interface Props {
  variant?: "button" | "inline-form";
}

export default function AuditCTA({ variant = "button" }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [url, setUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleOpen = (e?: FormEvent) => {
    if (e) e.preventDefault();
    setIsOpen(true);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  const closeModal = () => {
    setIsOpen(false);
    window.setTimeout(() => setIsSuccess(false), 300);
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
            Audit now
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
            aria-label="Request a growth audit"
          >
            <button type="button" className={styles.close} onClick={closeModal} aria-label="Close">
              <FaTimes />
            </button>

            <div className={styles.side}>
              <div className={styles.sideGlow} aria-hidden="true" />
              <div className={styles.sideInner}>
                <FaBolt className={styles.sideIcon} />
                <h3 className={styles.sideTitle}>
                  The growth
                  <br />
                  blueprint.
                </h3>
                <p className={styles.sideText}>
                  No automated PDF. You get a custom, engineered breakdown of
                  exactly why you&apos;re losing conversions and search volume.
                </p>
                <ul className={styles.sideList}>
                  {[
                    { icon: <FaCrosshairs />, text: "Funnel drop-off analysis" },
                    { icon: <FaChartLine />, text: "Competitor gap strategy" },
                    { icon: <FaCheckCircle />, text: "Core Web Vitals audit" },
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
                  <h4 className={styles.formTitle}>Request your audit</h4>
                  <p className={styles.formText}>
                    Enter your details to secure a spot this month.
                  </p>

                  <div className={styles.field}>
                    <label htmlFor="audit-url">Website URL</label>
                    <input
                      id="audit-url"
                      type="text"
                      inputMode="url"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      placeholder="yoursite.com"
                      required
                    />
                  </div>

                  <div className={styles.fieldRow}>
                    <div className={styles.field}>
                      <label htmlFor="audit-name">Full name</label>
                      <input id="audit-name" type="text" placeholder="Jane Doe" required />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="audit-email">Work email</label>
                      <input
                        id="audit-email"
                        type="email"
                        placeholder="jane@company.com"
                        required
                      />
                    </div>
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="audit-revenue">Current monthly revenue</label>
                    <select id="audit-revenue" required defaultValue="">
                      <option value="" disabled>
                        Select a range
                      </option>
                      <option value="under_10k">Under $10,000</option>
                      <option value="10k_50k">$10,000 – $50,000</option>
                      <option value="over_50k">$50,000+</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={styles.submit}
                  >
                    {isSubmitting ? (
                      <span className={styles.spinner} aria-hidden="true" />
                    ) : (
                      <>
                        Analyze core vitals <FaArrowRight />
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <div className={styles.success}>
                  <span className={styles.successIcon}>
                    <FaCheckCircle />
                  </span>
                  <h4 className={styles.successTitle}>Audit initiated</h4>
                  <p className={styles.successText}>
                    Our team is scanning{" "}
                    <span className={styles.successUrl}>{url || "your site"}</span>.
                    We&apos;ll reach out shortly with the execution plan.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
