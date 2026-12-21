import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { getWhatsAppHref, site } from "@/data/site";
import { copy, type Locale } from "@/data/i18n";
import BrandMark from "./ui/BrandMark";
import BackToTop from "./ui/BackToTop";
import styles from "./Footer.module.css";

export default function Footer({ locale = "id" }: { locale?: Locale }) {
  const year = new Date().getFullYear();
  const t = copy[locale].footer;
  const waHref = getWhatsAppHref();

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
                href={locale === "en" ? "/en" : "/"}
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
                {site.footer.company.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={styles.link}>
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/insights" className={styles.link}>
                    {locale === "id" ? "Panduan / Insights" : "Guides & Insights"}
                  </Link>
                </li>
              </ul>
            </div>

            <div className={styles.col}>
              <h4 className={styles.colTitle}>
                {locale === "id" ? "Layanan Utama" : "Key Solutions"}
              </h4>
              <ul className={styles.list}>
                <li>
                  <Link href="/jasa-pembuatan-website-jakarta" className={styles.link}>
                    {locale === "id" ? "Website Custom Jakarta" : "Custom Web Jakarta"}
                  </Link>
                </li>
                <li>
                  <Link href="/jasa-pembuatan-aplikasi-web" className={styles.link}>
                    {locale === "id" ? "Aplikasi Web & Dashboard" : "Web Apps & Dashboards"}
                  </Link>
                </li>
                <li>
                  <Link href="/jasa-otomasi-ai-bisnis" className={styles.link}>
                    {locale === "id" ? "Otomasi AI & OCR Invoice" : "AI OCR & Automation"}
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className={styles.link}>
                    {locale === "id" ? "Kebijakan Privasi" : "Privacy Policy"}
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className={styles.link}>
                    {locale === "id" ? "Ketentuan Layanan" : "Terms of Service"}
                  </Link>
                </li>
              </ul>
            </div>

            <div className={styles.col}>
              <h4 className={styles.colTitle}>Connect</h4>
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
                  <Link href="/" className={styles.link}>
                    Bahasa Indonesia (ID)
                  </Link>
                </li>
                <li>
                  <Link href="/en" className={styles.link}>
                    English (EN)
                  </Link>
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
            {locale === "id" ? site.availabilityId.toUpperCase() : site.availability.toUpperCase()}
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
