import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Container from "@/components/ui/Container";
import { BreadcrumbSchema } from "@/components/JsonLd";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import styles from "@/components/seo/LegalPage.module.css";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy policy and handling of personal data on the CoreDigital website and consultation forms.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy" },
        ]}
      />
      <Navigation />
      <main id="main-content">
        <section className={styles.hero}>
          <Container>
            <p className="eyebrow eyebrow-dark">Legal &amp; security</p>
            <h1 className={styles.title}>Privacy Policy</h1>
            <p className={styles.updated}>Last updated: December 2026</p>
          </Container>
        </section>

        <section className={styles.body}>
          <Container>
            <div className={styles.content}>
              <section>
                <h2>1. Information We Collect</h2>
                <p>
                  When you contact CoreDigital through the contact form, a
                  website audit request, or a project needs assessment, we only
                  collect information that you knowingly provide:
                </p>
                <ul>
                  <li>Full name and company name</li>
                  <li>Work email address and/or WhatsApp number</li>
                  <li>
                    Website URL (if requesting a technical audit) and a summary
                    of project requirements
                  </li>
                </ul>
              </section>

              <section>
                <h2>2. Use of Information</h2>
                <p>
                  All data is used solely to review your project requirements,
                  respond to inquiries, prepare private proposals, and carry out
                  project-related communication. We never sell, rent, or share
                  your contact data with third parties for marketing purposes.
                </p>
              </section>

              <section>
                <h2>3. Confidentiality &amp; NDA Readiness</h2>
                <p>
                  Any business details, operational workflows, or documents you
                  share are treated as confidential. For corporate or
                  procurement requirements, CoreDigital is prepared to sign a
                  non-disclosure agreement (NDA) before in-depth technical
                  discussions.
                </p>
              </section>

              <section>
                <h2>4. Analytics &amp; Cookies</h2>
                <p>
                  This website may use aggregate analytics (such as Google
                  Analytics / Google Tag Manager, where enabled) to understand
                  page performance and consultation button clicks without
                  collecting sensitive personal information.
                </p>
              </section>

              <section>
                <h2>5. Data Deletion Requests</h2>
                <p>
                  You may request access to or deletion of your contact data at
                  any time by sending an email to{" "}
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
