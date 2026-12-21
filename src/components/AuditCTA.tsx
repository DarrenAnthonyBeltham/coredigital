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
import { trackEvent } from "@/lib/track";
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
          service: `Audit Website & SEO (${goal})`,
          message: `Mohon audit kecepatan, SEO teknis, dan konversi untuk ${url}. Fokus utama: ${goal}.`,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string; whatsappUrl?: string };
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || "Gagal mengirim permintaan audit.");
        setIsSubmitting(false);
        return;
      }
      setWaUrl(
        data.whatsappUrl ||
          getWhatsAppHref(`Halo CoreDigital, mohon audit website ${url} (fokus: ${goal}).`)
      );
      setIsSuccess(true);
      trackEvent("lead_submit", { source: "audit_form", goal });
    } catch {
      setErrorMsg("Koneksi bermasalah. Silakan coba langsung via WhatsApp.");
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
          Audit website saya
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
            placeholder="Masukkan URL website Anda"
            aria-label="URL website"
            required
          />
          <button type="submit" className={styles.inlineBtn}>
            Audit gratis
          </button>
        </form>
      )}

      {isOpen && (
        <div className={styles.overlay} role="presentation">
          <button
            type="button"
            className={styles.backdrop}
            aria-label="Tutup dialog audit"
            onClick={closeModal}
          />

          <div
            className={styles.panel}
            role="dialog"
            aria-modal="true"
            aria-label="Minta audit website & SEO gratis"
          >
            <button type="button" className={styles.close} onClick={closeModal} aria-label="Tutup">
              <FaTimes />
            </button>

            <div className={styles.side}>
              <div className={styles.sideGlow} aria-hidden="true" />
              <div className={styles.sideInner}>
                <FaBolt className={styles.sideIcon} />
                <h3 className={styles.sideTitle}>
                  Audit cepat
                  <br />
                  SEO &amp; konversi.
                </h3>
                <p className={styles.sideText}>
                  Bukan PDF otomatis. Kami cek langsung hambatan kecepatan,
                  struktur SEO, dan alur prospek di website Anda.
                </p>
                <ul className={styles.sideList}>
                  {[
                    { icon: <FaCrosshairs />, text: "Evaluasi drop-off prospek" },
                    { icon: <FaChartLine />, text: "Cek SEO teknis & heading" },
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
                  <h4 className={styles.formTitle}>Minta audit gratis</h4>
                  <p className={styles.formText}>
                    Masukkan URL website dan kontak Anda untuk menerima ringkasan rekomendasi.
                  </p>

                  <div className={styles.field}>
                    <label htmlFor="audit-url">URL Website</label>
                    <input
                      id="audit-url"
                      type="text"
                      inputMode="url"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      placeholder="bisnisanda.co.id"
                      required
                    />
                  </div>

                  <div className={styles.fieldRow}>
                    <div className={styles.field}>
                      <label htmlFor="audit-name">Nama lengkap</label>
                      <input
                        id="audit-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Budi Santoso"
                        required
                      />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="audit-email">Email kerja</label>
                      <input
                        id="audit-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="budi@company.com"
                        required
                      />
                    </div>
                  </div>

                  <div className={styles.fieldRow}>
                    <div className={styles.field}>
                      <label htmlFor="audit-wa">No. WhatsApp</label>
                      <input
                        id="audit-wa"
                        type="tel"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        placeholder="0812-xxxx-xxxx"
                      />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="audit-goal">Fokus utama</label>
                      <select
                        id="audit-goal"
                        value={goal}
                        onChange={(e) => setGoal(e.target.value)}
                      >
                        <option value="seo">Ranking Google &amp; SEO</option>
                        <option value="speed">Kecepatan &amp; Mobile UX</option>
                        <option value="conversion">Lebih banyak prospek WA</option>
                        <option value="rebuild">Redesign / Rebuild total</option>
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
                        Kirim permintaan audit <FaArrowRight />
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <div className={styles.success}>
                  <span className={styles.successIcon}>
                    <FaCheckCircle />
                  </span>
                  <h4 className={styles.successTitle}>Permintaan diterima</h4>
                  <p className={styles.successText}>
                    Tim kami akan meninjau{" "}
                    <span className={styles.successUrl}>{url || "website Anda"}</span>.
                    Lanjutkan ke WhatsApp agar hasil audit bisa langsung kami kirimkan.
                  </p>
                  <a
                    href={waUrl || getWhatsAppHref()}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                    style={{ marginTop: "1rem" }}
                  >
                    <FaWhatsapp size={16} aria-hidden="true" />
                    Kirim via WhatsApp →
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
