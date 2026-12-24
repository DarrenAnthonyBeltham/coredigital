import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Container from "@/components/ui/Container";
import { BreadcrumbSchema } from "@/components/JsonLd";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import styles from "@/components/seo/LegalPage.module.css";

export const metadata = pageMetadata({
  title: "Terms of Service",
  description:
    "CoreDigital engagement terms, full ownership of source code (100% client IP), NDA confidentiality, and post-launch support.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Terms of Service", path: "/terms" },
        ]}
      />
      <Navigation />
      <main id="main-content">
        <section className={styles.hero}>
          <Container>
            <p className="eyebrow eyebrow-dark">Legal &amp; commitment</p>
            <h1 className={styles.title}>Terms of Service</h1>
            <p className={styles.updated}>Last updated: December 2026</p>
          </Container>
        </section>

        <section className={styles.body}>
          <Container>
            <div className={styles.content}>
              <section>
                <h2>1. Scope of Work &amp; Private Proposals</h2>
                <p>
                  All engagement estimates are prepared privately in a written
                  proposal or statement of work (SOW) based on the outcomes of
                  the requirements discussion. Any changes to the scope beyond
                  the initial agreement will be confirmed jointly beforehand
                  before work begins.
                </p>
              </section>

              <section>
                <h2>2. 100% Ownership of Code &amp; Client Assets</h2>
                <p>
                  Once the project is completed and all payment obligations
                  under the agreement have been fulfilled, all custom source
                  code, architecture configuration, documentation, domains, and
                  cloud accounts created for the project become the full
                  property of the client company, with no locked-in rental
                  fees (zero vendor lock-in).
                </p>
              </section>

              <section>
                <h2>3. Confidentiality (NDA) &amp; Security</h2>
                <p>
                  CoreDigital maintains the confidentiality of all client
                  credentials, internal data, and business processes. A
                  non-disclosure agreement (NDA) can be signed from the
                  exploration stage onward.
                </p>
              </section>

              <section>
                <h2>4. Post-Launch Warranty &amp; Support</h2>
                <p>
                  Every project includes a bug-fix warranty period as agreed in
                  the proposal to ensure the system runs reliably after launch.
                  Further development or retainer options are available flexibly
                  to suit your business needs.
                </p>
              </section>

              <section>
                <h2>5. Contact</h2>
                <p>
                  Questions regarding these engagement terms may be submitted by
                  email to{" "}
                  <a href={`mailto:${site.email}`}>{site.email}</a> or via the
                  official WhatsApp number at {site.whatsappDisplay}.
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
