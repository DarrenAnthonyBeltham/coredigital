import Link from "next/link";
import {
  FaArrowRight,
  FaCalendarAlt,
  FaCheck,
  FaWhatsapp,
} from "@/components/ui/Icons";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { getWhatsAppHref, site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import styles from "@/components/seo/HubPage.module.css";

export const metadata = pageMetadata({
  title: "Thank You | Brief Received",
  description: "We received your inquiry and will reply within one business day.",
  path: "/thank-you",
  noindex: true,
});

export default function ThankYouPage() {
  const waHref = getWhatsAppHref("Hi CoreDigital, I just submitted my project brief on the website.");

  return (
    <>
      <Navigation />
      <main id="main-content">
        <section className={styles.hero}>
          <Container>
            <Reveal eager>
              <p className="eyebrow eyebrow-dark">
                <FaCheck size={14} aria-hidden="true" />
                <span>Inquiry received</span>
              </p>
              <h1 className={styles.title}>
                Thank you, we&apos;ve got your <em>project brief</em>
              </h1>
              <p className={styles.lead}>
                Expect a direct reply from {site.founder.name} within one business day. For the fastest turnaround, continue on WhatsApp or grab a 15-min discovery call.
              </p>
              <div className={styles.actions}>
                <a href={waHref} target="_blank" rel="noreferrer" className="btn btn-inverted">
                  <FaWhatsapp size={16} aria-hidden="true" />
                  Chat on WhatsApp
                </a>
                <a href={site.bookingUrl} target="_blank" rel="noreferrer" className="btn btn-dark-ghost">
                  <FaCalendarAlt size={16} aria-hidden="true" />
                  Book 15-min call
                </a>
                <Link href="/" className={styles.quietHeroLink}>
                  Back to home
                </Link>
              </div>
            </Reveal>
          </Container>
        </section>

        <section className={styles.lightSection}>
          <Container>
            <div className={styles.grid3}>
              <Link href="/works" className={styles.card}>
                <span className={styles.idx}>Next step</span>
                <h3>Browse Selected Work</h3>
                <p>Explore how BoxQ, Grailify, and Planify were architected for production.</p>
                <span className={styles.cardLink}>
                  <span>View case studies</span>
                  <FaArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
              <Link href="/security" className={styles.card}>
                <span className={styles.idx}>Governance</span>
                <h3>Security &amp; Code Ownership</h3>
                <p>Review our NDA process, RBAC practices, and 100% client ownership standard.</p>
                <span className={styles.cardLink}>
                  <span>Read security overview</span>
                  <FaArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
              <Link href="/insights" className={styles.card}>
                <span className={styles.idx}>Resources</span>
                <h3>Practical Guides</h3>
                <p>Read our checklists on Core Web Vitals, custom Next.js, and AI OCR workflows.</p>
                <span className={styles.cardLink}>
                  <span>Read guides</span>
                  <FaArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
