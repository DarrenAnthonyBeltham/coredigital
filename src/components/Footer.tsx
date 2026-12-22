"use client";

import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { getWhatsAppHref, site } from "@/data/site";
import { getCopy } from "@/data/i18n";
import { useLocale } from "./LocaleProvider";
import BrandMark from "./ui/BrandMark";
import BackToTop from "./ui/BackToTop";
import styles from "./Footer.module.css";

const COMPANY_LINKS_ID = [
  { label: "Layanan", href: "/services" },
  { label: "Portofolio pilihan", href: "/works" },
  { label: "Alur kerja kami", href: "/#process" },
  { label: "Model kerja sama", href: "/#pricing" },
  { label: "Tentang studio", href: "/about" },
  { label: "Audit SEO & konversi", href: "/growth" },
  { label: "Kontak", href: "/contact" },
];

export default function Footer() {
  const { locale, isId, setLocale } = useLocale();
  const year = new Date().getFullYear();
  const t = getCopy(locale).footer;
  const waHref = getWhatsAppHref(
    isId
      ? "Halo CoreDigital, saya ingin diskusi proyek website atau aplikasi web custom."
      : "Hi CoreDigital, I'd like to discuss a web platform or automation project."
  );

  const companyLinks = isId ? COMPANY_LINKS_ID : site.footer.company;

  return (
    <footer className={styles.footer}>
      <div className={styles.rail}>
        {/* Top Strip */}
        <div className={styles.topStrip}>
          <a href={waHref} target="_blank" rel="noreferrer" className={styles.helpLink}>
            <span className={styles.avatarDot} aria-hidden="true">
              <FaWhatsapp size={19} />
            </span>
            <span>
              <strong className={styles.helpTeal}>{t.questionsPrefix}</strong>{" "}
              {t.questionsBody}
            </span>
          </a>
          <BackToTop className={styles.backToTop} />
        </div>

        {/* Middle Architectural Directory Split */}
        <div className={styles.middle}>
          <div className={styles.brandCol}>
            <div>
              <Link
                href="/"
                className={styles.brand}
                aria-label="CoreDigital home"
              >
                <BrandMark size={30} idPrefix="cd-footer" />
                <span>
                  core<span className={styles.brandAccent}>digital</span>
                </span>
              </Link>
              <p className={styles.brandText}>{t.tagline}</p>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "0.35rem" }}>
                <a href={`mailto:${site.email}`} className={styles.email}>
                  {site.email}
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  style={{ fontSize: "0.875rem", color: "#e2e8f0", fontWeight: 500 }}
                >
                  WhatsApp: {site.whatsappDisplay}
                </a>
              </div>
            </div>

            <div className={styles.brandFoot}>
              <span>{t.basedNote}</span>
            </div>
          </div>

          <div className={styles.cols}>
            <div className={styles.col}>
              <h4 className={styles.colTitle}>Studio</h4>
              <ul className={styles.list}>
                {companyLinks.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={styles.link}>
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/insights" className={styles.link}>
                    {isId ? "Panduan & Insights" : "Guides & Insights"}
                  </Link>
                </li>
              </ul>
            </div>

            <div className={styles.col}>
              <h4 className={styles.colTitle}>
                {isId ? "Solusi Utama" : "Key Solutions"}
              </h4>
              <ul className={styles.list}>
                <li>
                  <Link href="/web-development-jakarta" className={styles.link}>
                    {isId ? "Website Custom Jakarta" : "Custom Web Jakarta"}
                  </Link>
                </li>
                <li>
                  <Link href="/web-app-development" className={styles.link}>
                    {isId ? "Aplikasi Web & Dashboard" : "Web Apps & Dashboards"}
                  </Link>
                </li>
                <li>
                  <Link href="/ai-automation-services" className={styles.link}>
                    {isId ? "Otomasi AI & OCR Invoice" : "AI OCR & Automation"}
                  </Link>
                </li>
                <li>
                  <Link href="/web-development-singapore" className={styles.link}>
                    {isId ? "Pengembangan Web Singapura" : "Web Dev Singapore & SEA"}
                  </Link>
                </li>
                <li>
                  <Link href="/glossary" className={styles.link}>
                    {isId ? "Glosarium Teknis" : "Glossary"}
                  </Link>
                </li>
                <li>
                  <Link href="/resources" className={styles.link}>
                    {isId ? "Pusat Sumber Daya" : "Resources Hub"}
                  </Link>
                </li>
                <li>
                  <Link href="/security" className={styles.link}>
                    {isId ? "Keamanan & Tata Kelola" : "Security & Governance"}
                  </Link>
                </li>
                <li>
                  <Link href="/dpa" className={styles.link}>
                    {isId ? "Ringkasan DPA" : "Data Processing (DPA)"}
                  </Link>
                </li>
                <li>
                  <Link href="/warranty" className={styles.link}>
                    {isId ? "Garansi & Dukungan" : "Warranty & Support"}
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className={styles.link}>
                    {isId ? "Kebijakan Privasi" : "Privacy Policy"}
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className={styles.link}>
                    {isId ? "Ketentuan Layanan" : "Terms of Service"}
                  </Link>
                </li>
              </ul>
            </div>

            <div className={styles.col}>
              <h4 className={styles.colTitle}>{isId ? "Hubungi" : "Connect"}</h4>
              <ul className={styles.list}>
                {site.socials.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className={styles.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => setLocale("en")}
                    className={styles.link}
                    style={{ background: "none", border: 0, padding: 0, cursor: "pointer" }}
                  >
                    English (EN)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLocale("id")}
                    className={styles.link}
                    style={{ background: "none", border: 0, padding: 0, cursor: "pointer" }}
                  >
                    Bahasa Indonesia (ID)
                  </button>
                </li>
              </ul>
              <p className={styles.location}>{site.location}</p>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Live Status Strip */}
        <div className={styles.bottom}>
          <span className={styles.systemStatus}>
            <i aria-hidden="true" />
            {isId ? "MENERIMA PROYEK Q1 2027" : site.availability.toUpperCase()}
          </span>
          <span className={styles.copy}>
            © {year} CoreDigital. All rights reserved.
          </span>
          <span className={styles.copy}>Jakarta, Indonesia.</span>
        </div>
      </div>
    </footer>
  );
}
