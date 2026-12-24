"use client";

import Link from "next/link";
import { FaArrowRight, FaWhatsapp } from "@/components/ui/Icons";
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
  { label: "Model kerja sama", href: "/pricing" },
  { label: "Tentang studio", href: "/about" },
  { label: "Audit SEO & konversi", href: "/growth" },
  { label: "Pusat referensi", href: "/resources" },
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
        <div className={styles.topStrip}>
          <a href={waHref} target="_blank" rel="noreferrer" className={styles.helpLink}>
            <span className={styles.avatarDot} aria-hidden="true">
              <FaWhatsapp size={18} />
            </span>
            <span className={styles.helpText}>
              <strong className={styles.helpAccent}>{t.questionsPrefix}</strong>{" "}
              {t.questionsBody}
            </span>
            <FaArrowRight size={15} aria-hidden="true" />
          </a>
          <BackToTop className={styles.backToTop} />
        </div>

        <div className={styles.middle}>
          <div className={styles.brandCol}>
            <div>
              <Link href="/" className={styles.brand} aria-label="CoreDigital home">
                <BrandMark size={28} />
                <span>
                  core<span className={styles.brandAccent}>digital</span>
                </span>
              </Link>
              <p className={styles.brandText}>{t.tagline}</p>
              <div className={styles.contactLinks}>
                <a href={`mailto:${site.email}`} className={styles.email}>
                  {site.email}
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.phone}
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
                    {isId ? "Panduan & insights" : "Guides & insights"}
                  </Link>
                </li>
              </ul>
            </div>

            <div className={styles.col}>
              <h4 className={styles.colTitle}>
                {isId ? "Solusi & tata kelola" : "Solutions & governance"}
              </h4>
              <ul className={styles.list}>
                <li>
                  <Link href="/web-development-jakarta" className={styles.link}>
                    {isId ? "Website custom Jakarta" : "Custom web Jakarta"}
                  </Link>
                </li>
                <li>
                  <Link href="/web-app-development" className={styles.link}>
                    {isId ? "Aplikasi web & dashboard" : "Web apps & dashboards"}
                  </Link>
                </li>
                <li>
                  <Link href="/ai-automation-services" className={styles.link}>
                    {isId ? "Otomasi AI & OCR invoice" : "AI OCR & automation"}
                  </Link>
                </li>
                <li>
                  <Link href="/web-development-singapore" className={styles.link}>
                    {isId ? "Pengembangan web Singapura" : "Web dev Singapore & SEA"}
                  </Link>
                </li>
                <li>
                  <Link href="/glossary" className={styles.link}>
                    {isId ? "Glosarium teknis" : "Glossary"}
                  </Link>
                </li>
                <li>
                  <Link href="/security" className={styles.link}>
                    {isId ? "Keamanan & tata kelola" : "Security & governance"}
                  </Link>
                </li>
                <li>
                  <Link href="/dpa" className={styles.link}>
                    {isId ? "Ringkasan DPA" : "Data processing (DPA)"}
                  </Link>
                </li>
                <li>
                  <Link href="/warranty" className={styles.link}>
                    {isId ? "Garansi & dukungan" : "Warranty & support"}
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className={styles.link}>
                    {isId ? "Kebijakan privasi" : "Privacy policy"}
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className={styles.link}>
                    {isId ? "Ketentuan layanan" : "Terms of service"}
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
                    className={styles.langBtn}
                  >
                    English (EN)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLocale("id")}
                    className={styles.langBtn}
                  >
                    Bahasa Indonesia (ID)
                  </button>
                </li>
              </ul>
              <p className={styles.location}>{site.location}</p>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <span className={styles.systemStatus}>
            {isId ? "Menerima proyek Q1 2027" : site.availability}
          </span>
          <span className={styles.copy}>
            © {year} CoreDigital. All rights reserved
          </span>
          <span className={styles.copy}>Jakarta, Indonesia</span>
        </div>
      </div>
    </footer>
  );
}
