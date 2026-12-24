import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Container from "@/components/ui/Container";
import { BreadcrumbSchema } from "@/components/JsonLd";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import styles from "@/components/seo/LegalPage.module.css";

export const metadata = pageMetadata({
  title: "Data Processing Overview (DPA)",
  description:
    "How CoreDigital processes inquiry and project data in alignment with Indonesia's PDP Law and good-faith international privacy standards.",
  path: "/dpa",
});

export default function DpaPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Data Processing Overview (DPA)", path: "/dpa" },
        ]}
      />
      <Navigation />
      <main id="main-content">
        <section className={styles.hero}>
          <Container>
            <p className="eyebrow eyebrow-dark">Legal &amp; governance</p>
            <h1 className={styles.title}>Data Processing Overview (DPA)</h1>
            <p className={styles.updated}>Last updated: December 2026</p>
          </Container>
        </section>
        <section className={styles.body}>
          <Container>
            <div className={styles.content}>
              <section>
                <h2>1. Scope &amp; Purpose</h2>
                <p>
                  This overview describes how {site.name} handles personal or business data shared during project discovery, software development, and post-launch support. For regulated engagements, a formal mutual Data Processing Agreement can be executed before production data access.
                </p>
              </section>
              <section>
                <h2>2. Data Minimization</h2>
                <p>
                  During scoping and development, we ask clients to share anonymized or synthetic sample records whenever possible rather than live customer databases.
                </p>
              </section>
              <section>
                <h2>3. Sub-Processors &amp; Hosting</h2>
                <p>
                  Production systems are deployed to client-owned cloud accounts selected with the client. Form submissions on this site are processed only to respond to your inquiry (and optionally forwarded via configured email or webhook destinations).
                </p>
              </section>
              <section>
                <h2>4. Access &amp; Deletion Requests</h2>
                <p>
                  To request a copy of your inquiry data or ask for deletion, contact{" "}
                  <a href={`mailto:${site.email}`}>{site.email}</a>.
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
