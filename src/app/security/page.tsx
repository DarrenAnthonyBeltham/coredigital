import Link from "next/link";
import {
  FaArrowRight,
  FaCodeBranch,
  FaFileContract,
  FaKey,
  FaLock,
  FaServer,
  FaShieldAlt,
  FaWhatsapp,
} from "@/components/ui/Icons";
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
    desc: "All repositories, cloud accounts, domains, and environment credentials are provisioned under your organization's accounts, never locked inside ours.",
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
    icon: FaCodeBranch,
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
              <p className="eyebrow eyebrow-dark">Security &amp; governance</p>
              <h1 className={styles.title}>
                Built with <em>clean engineering discipline</em> from day one
              </h1>
              <p className={styles.lead}>
                We do not publish fake compliance badges. Here are the concrete, verifiable engineering practices we apply on every client build.
              </p>
            </Reveal>
          </Container>
        </section>

        <section className={styles.softSection}>
          <Container>
            <div className={styles.head}>
              <p className="eyebrow">How we protect your systems</p>
              <h2 className={styles.h2}>Practical safeguards, zero buzzwords</h2>
            </div>
            <div className={styles.grid3}>
              {PRACTICES.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className={styles.card}>
                    <span className={styles.idx}>
                      <Icon size={16} aria-hidden="true" />
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </Container>
        </section>

        <StoryDivider />
        <section className={styles.lightSection}>
          <Container>
            <div className={styles.grid2}>
              <div className={styles.listCard}>
                <h3>Related governance docs</h3>
                <ul className={styles.checkList}>
                  <li>
                    <Link href="/dpa" className="btn-link">
                      <span>Data Processing Agreement Overview (DPA)</span>
                      <FaArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </li>
                  <li>
                    <Link href="/privacy" className="btn-link">
                      <span>Privacy Policy</span>
                      <FaArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </li>
                  <li>
                    <Link href="/warranty" className="btn-link">
                      <span>Warranty &amp; Post-Launch Support</span>
                      <FaArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </li>
                  <li>
                    <Link href="/terms" className="btn-link">
                      <span>Terms of Service</span>
                      <FaArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </li>
                </ul>
              </div>
              <div className={styles.listCard}>
                <h3>Need to report a security issue?</h3>
                <p className={styles.listCardText}>
                  Contact us directly by email at{" "}
                  <a href={`mailto:${site.email}`} className={styles.inlineLink}>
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
      </main>
      <Footer />
    </>
  );
}
