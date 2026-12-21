import Link from "next/link";
import {
  FaBolt,
  FaSearchDollar,
  FaCrosshairs,
  FaCogs,
  FaChartBar,
  FaDatabase,
  FaWhatsapp,
} from "react-icons/fa";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Marquee from "@/components/ui/Marquee";
import BrandMark from "@/components/ui/BrandMark";
import AuditCTA from "@/components/AuditCTA";
import { getWhatsAppHref, site } from "@/data/site";
import styles from "./growth.module.css";

const capabilities = [
  "SEO Teknis",
  "Funnel Next.js",
  "Otomasi Prospek",
  "Audit Core Web Vitals",
  "Integrasi CRM & WA",
  "Tracking GA4 & GTM",
];

const services = [
  {
    icon: <FaCrosshairs />,
    title: "Landing page berkonversi tinggi",
    text: "Halaman kampanye super cepat dengan hierarki pesan tajam, dirancang agar pengunjung langsung menghubungi WhatsApp atau mengisi formulir.",
    span: "wide",
  },
  {
    icon: <FaSearchDollar />,
    title: "SEO teknis & arsitektur",
    text: "Perbaikan struktur URL, metadata, heading, schema JSON-LD, dan Core Web Vitals agar website mudah diindeks dan bersaing di Google Indonesia.",
    span: "accent",
  },
  {
    icon: <FaCogs />,
    title: "Otomasi routing prospek",
    text: "Setiap prospek dari form atau landing page otomatis terformat ke WhatsApp, email, atau webhook CRM tanpa input ulang manual.",
    span: "third",
  },
  {
    icon: <FaChartBar />,
    title: "Tracking GA4 & GTM rapi",
    text: "Ukur klik WhatsApp, booking call, dan pengiriman formulir agar anggaran iklan dan SEO Anda bertumpu pada data nyata.",
    span: "third",
  },
  {
    icon: <FaDatabase />,
    title: "Integrasi CRM & API",
    text: "Hubungkan funnel web Anda dengan spreadsheet, HubSpot, sistem internal, atau pipeline penjualan Anda secara aman.",
    span: "third",
  },
];

const advantage = [
  "Kecepatan <1.2s LCP & skor 95+ Lighthouse di Next.js",
  "Event tracking GA4/GTM rapi untuk setiap klik WhatsApp & form",
  "Integrasi langsung ke alur kerja sales & 100% milik perusahaan Anda",
];

export default function GrowthHome() {
  const waHref = getWhatsAppHref(
    "Halo CoreDigital, saya ingin diskusi audit SEO teknis & optimasi konversi website kami."
  );

  return (
    <main className={styles.page}>
      <header className={styles.nav}>
        <Container className={styles.navInner}>
          <Link href="/growth" className={styles.brand}>
            <BrandMark size={26} idPrefix="cd-growth-nav" />
            <span>SEO &amp; Conversion</span>
          </Link>
          <div style={{ display: "flex", alignItems: "center", gap: "1.25rem" }}>
            <Link href="/contact" className={styles.byline}>
              Kontak
            </Link>
            <Link href="/" className={styles.byline}>
              Oleh CoreDigital <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </Container>
      </header>

      <section className={styles.hero}>
        <div
          className={styles.heroGlow}
          data-parallax
          data-speed="0.12"
          aria-hidden="true"
        />
        <div className={styles.heroGridBg} aria-hidden="true" />
        <Container>
          <div className={styles.heroGrid}>
            <div>
              <p className="eyebrow">SEO &amp; Optimasi Konversi</p>
              <h1 className={styles.heroTitle}>
                Trafik itu penting.
                <br />
                <em>Prospek nyata</em> lebih utama.
              </h1>
            </div>
            <div className={styles.heroSide}>
              <p className={styles.heroLead}>
                Kami menggabungkan engineering web modern, SEO teknis, dan
                pelacakan konversi rapi agar website Anda bukan sekadar brosur
                online — melainkan mesin prospek bisnis.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "center" }}>
                <AuditCTA variant="button" />
                <a href={waHref} target="_blank" rel="noreferrer" className="btn btn-ghost">
                  <FaWhatsapp size={16} aria-hidden="true" />
                  Chat WhatsApp
                </a>
              </div>
              <dl className={styles.heroStats}>
                <div>
                  <dt>Standar LCP</dt>
                  <dd>&lt;1.2s</dd>
                </div>
                <div>
                  <dt>Lighthouse</dt>
                  <dd>95+</dd>
                </div>
                <div>
                  <dt>Tracking</dt>
                  <dd>100%</dd>
                </div>
              </dl>
            </div>
          </div>
        </Container>
      </section>

      <div className={styles.strip}>
        <Marquee duration={28}>
          {capabilities.map((c) => (
            <span key={c} className={styles.stripItem}>
              {c}
              <FaBolt className={styles.stripIcon} />
            </span>
          ))}
        </Marquee>
      </div>

      <Section id="services" className={styles.section}>
        <SectionHeading
          eyebrow="Kapabilitas"
          title={
            <>
              Pertumbuhan yang <em>terukur.</em>
            </>
          }
          lead="Tanpa template berat dan plugin berlebihan — fokus pada kecepatan, struktur SEO bersih, dan alur konversi yang memudahkan calon klien."
        />

        <div className={styles.bento}>
          {services.map((s, i) => (
            <Reveal
              key={s.title}
              delay={i * 0.05}
              className={`${styles.card} ${
                s.span === "wide"
                  ? styles.wide
                  : s.span === "accent"
                    ? styles.accent
                    : styles.third
              }`}
            >
              <span className={styles.cardIcon}>{s.icon}</span>
              <h3 className={styles.cardTitle}>{s.title}</h3>
              <p className={styles.cardText}>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <section className={styles.advantage}>
        <Container>
          <div className={styles.advantageGrid}>
            <Reveal>
              <span className="eyebrow">Keunggulan Teknis</span>
              <h2 className={styles.advTitle}>
                Bukan sekadar teori.
                <br />
                Kami <em>eksekusi.</em>
              </h2>
              <ul className={styles.advList}>
                {advantage.map((item, i) => (
                  <li key={item}>
                    <span className={styles.advNum}>0{i + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.12}>
              <div className={styles.advPanel}>
                <div className={styles.advGlow} aria-hidden="true" />
                <FaBolt className={styles.advBolt} />
                <span className={styles.advPanelTitle}>
                  Dibangun oleh
                  <br />
                  CoreDigital
                </span>
                <span className={styles.advPanelFoot}>
                  Kecepatan × Konversi × SEO
                </span>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section id="audit" className={styles.audit}>
        <Container>
          <Reveal>
            <span className="eyebrow">Audit Gratis</span>
            <h2 className={styles.auditTitle}>
              Cek performa <em>website Anda.</em>
            </h2>
            <div className={styles.auditForm}>
              <AuditCTA variant="inline-form" />
            </div>
          </Reveal>
        </Container>
      </section>

      <footer className={styles.footer}>
        <Container className={styles.footerInner}>
          <div className={styles.footerBrand}>
            <BrandMark size={24} idPrefix="cd-growth-footer" />
            <span>SEO &amp; Conversion</span>
          </div>
          <p className={styles.footerCopy}>
            © {new Date().getFullYear()} — bagian dari{" "}
            <Link href="/" className={styles.footerLink}>
              {site.name}
            </Link>
          </p>
        </Container>
      </footer>
    </main>
  );
}
