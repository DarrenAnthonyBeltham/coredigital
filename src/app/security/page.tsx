import Link from "next/link";
import { FaShieldAlt, FaLock, FaKey, FaServer, FaFileContract, FaWhatsapp } from "react-icons/fa";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import StoryDivider from "@/components/ui/StoryDivider";
import { BreadcrumbSchema } from "@/components/JsonLd";
import { getWhatsAppHref, site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import styles from "@/components/seo/HubPage.module.css";

export const metadata = pageMetadata({
  title: "Security & Governance",
  description:
    "How CoreDigital handles source code ownership, NDAs, role-based access control, backups, HTTPS security headers, and client data.",
  path: "/security",
});

const PRACTICES = [
  {
    icon: FaKey,
    title: "100% Client Code & Cloud Ownership",
    desc: "All repositories, cloud accounts, domains, and environment credentials are provisioned under your organization's accounts — never locked inside ours.",
  },
  {
    icon: FaFileContract,
    title: "NDA Available Before Deep-Dive",
    desc: "Happy to sign a mutual NDA before reviewing internal workflows, sample invoices, or proprietary architecture documents.",
  },
  {
    icon: FaLock,
    title: "Role-Based Access Control (RBAC)",
    desc: "Internal portals and admin panels are built with explicit role separation (e.g., Viewer, Staff, Finance, Admin) so users only see what they need.",
  },
  {
    icon: FaServer,
    title: "Transport & HTTP Security Hardening",
    desc: "Production deployments enforce HTTPS plus standard browser protections including X-Content-Type-Options, X-Frame-Options, Referrer-Policy, and minimal Permissions-Policy.",
  },
  {
    icon: FaShieldAlt,
    title: "Environment & Secret Hygiene",
    desc: "API keys, database URLs, and payment credentials stay strictly in server-side environment variables and are never committed to client repositories.",
  },
  {
    icon: FaShieldAlt,
    title: "Backups & Documented Handover",
    desc: "Every engagement concludes with deployment notes, environment variable inventories, and backup guidance matching your chosen cloud provider.",
  },
];

export default function SecurityPage() {
  const waHref = getWhatsAppHref("Hi CoreDigital, I'd like to discuss NDA and security requirements for our project.");

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Security & Governance", path: "/security" },
        ]}
      />
      <Navigation />
      <main id="main-content">
        <section className={styles.hero}>
          <Container>
            <Reveal eager>
              <span className="eyebrow eyebrow-dark">Security &amp; Governance</span>
              <h1 className={styles.title}>
                Built with <em>clean engineering discipline</em> from day one.
              </h1>
              <p className={styles.lead}>
                We don&apos;t publish fake compliance badges. Here are the concrete, verifiable engineering practices we apply on every client build.
              </p>
            </Reveal>
          </Container>
        </section>

        <StoryDivider variant="horizon-light" from="#070e26" to="#f8faff" glow="cyan" flip />
        <section className={styles.softSection}>
          <Container>
            <div className={styles.head}>
              <span className="eyebrow">How we protect your systems</span>
              <h2 className={styles.h2}>Practical safeguards, zero buzzwords.</h2>
            </div>
            <div className={styles.grid3}>
              {PRACTICES.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className={styles.card}>
                    <span className={styles.idx}>
                      <Icon size={14} aria-hidden="true" />
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </Container>
        </section>

        <StoryDivider variant="beam-fade" from="#f5f7ff" to="#ffffff" glow="indigo" />
        <section className={styles.lightSection}>
          <Container>
            <div className={styles.grid2}>
              <div className={styles.listCard}>
                <h3>Related Governance Docs</h3>
                <ul className={styles.checkList}>
                  <li><Link href="/dpa" className="btn-link">Data Processing Agreement Overview (DPA) →</Link></li>
                  <li><Link href="/privacy" className="btn-link">Privacy Policy →</Link></li>
                  <li><Link href="/warranty" className="btn-link">Warranty &amp; Post-Launch Support →</Link></li>
                  <li><Link href="/terms" className="btn-link">Terms of Service →</Link></li>
                </ul>
              </div>
              <div className={styles.listCard}>
                <h3>Need to report a security issue?</h3>
                <p style={{ fontSize: "0.9rem", lineHeight: 1.6, color: "var(--muted)", marginBottom: "1rem" }}>
                  Contact us directly by email at{" "}
                  <a href={`mailto:${site.email}`} style={{ color: "var(--accent)", fontWeight: 600 }}>
                    {site.email}
                  </a>{" "}
                  with details so we can investigate promptly.
                </p>
                <a href={waHref} target="_blank" rel="noreferrer" className="btn btn-primary">
                  <FaWhatsapp size={16} aria-hidden="true" />
                  Request NDA on WhatsApp
                </a>
              </div>
            </div>
          </Container>
        </section>

        <StoryDivider variant="horizon-dark" from="#ffffff" to="#070e26" glow="cyan" />
      </main>
      <Footer />
    </>
  );
}
