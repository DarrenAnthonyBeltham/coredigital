import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Container from "@/components/ui/Container";
import { BreadcrumbSchema } from "@/components/JsonLd";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import styles from "@/components/seo/LegalPage.module.css";

export const metadata = pageMetadata({
  title: "Warranty & Post-Launch Support",
  description:
    "Clear terms covering post-launch bug fixes, code ownership handover, and ongoing maintenance retainers at CoreDigital.",
  path: "/warranty",
});

export default function WarrantyPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Warranty & Support", path: "/warranty" },
        ]}
      />
      <Navigation />
      <main id="main-content">
        <section className={styles.hero}>
          <Container>
            <p className="eyebrow eyebrow-dark">Client protection</p>
            <h1 className={styles.title}>Warranty &amp; Post-Launch Support</h1>
            <p className={styles.updated}>Last updated: December 2026</p>
          </Container>
        </section>
        <section className={styles.body}>
          <Container>
            <div className={styles.content}>
              <section>
                <h2>1. Post-Launch Bug Warranty</h2>
                <p>
                  Every delivered project includes a defined post-launch bug-fix warranty period agreed in your signed Statement of Work (SOW). Defects in delivered features against agreed specifications are fixed at no extra charge.
                </p>
              </section>
              <section>
                <h2>2. What Is Not Covered</h2>
                <ul>
                  <li>New features, layout changes, or scope additions requested after acceptance</li>
                  <li>Issues caused by third-party API outages, credential changes, or unapproved edits outside our commits</li>
                  <li>Hosting, domain, or SaaS subscription fees billed directly by your providers</li>
                </ul>
              </section>
              <section>
                <h2>3. Ongoing Care &amp; Retainers</h2>
                <p>
                  After the warranty window, clients may manage the codebase internally (with 100% ownership and documentation) or opt into a scoped support retainer for ongoing improvements, security patches, and SEO updates.
                </p>
              </section>
              <section>
                <h2>4. Questions</h2>
                <p>
                  Reach us anytime at <a href={`mailto:${site.email}`}>{site.email}</a> or WhatsApp {site.whatsappDisplay}.
                </p>
              </section>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
