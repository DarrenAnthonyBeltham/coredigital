import Link from "next/link";
import { FaCheckCircle, FaWhatsapp, FaCalendarAlt } from "react-icons/fa";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Container from "@/components/ui/Container";
import StoryDivider from "@/components/ui/StoryDivider";
import { getWhatsAppHref, site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import styles from "@/components/seo/HubPage.module.css";

export const metadata = pageMetadata({
  title: "Thank You — Brief Received",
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
            <span className="eyebrow eyebrow-dark">
              <FaCheckCircle size={12} aria-hidden="true" /> Inquiry received
            </span>
            <h1 className={styles.title}>
              Thank you — we&apos;ve got your <em>project brief.</em>
            </h1>
            <p className={styles.lead}>
              Expect a direct reply from {site.founder.name} within one business day. For the fastest turnaround, continue on WhatsApp or grab a 15-minute discovery call.
            </p>
            <div className={styles.actions}>
              <a href={waHref} target="_blank" rel="noreferrer" className="btn btn-inverted">
                <FaWhatsapp size={17} aria-hidden="true" />
                Chat on WhatsApp
              </a>
              <a href={site.bookingUrl} target="_blank" rel="noreferrer" className="btn btn-dark-ghost">
                <FaCalendarAlt size={14} aria-hidden="true" />
                Book 15-min call
              </a>
              <Link href="/" className="btn btn-dark-ghost">
                Back to home
              </Link>
            </div>
          </Container>
        </section>
        <StoryDivider variant="horizon-light" from="#070e26" to="#ffffff" glow="cyan" flip />
        <section className={styles.lightSection}>
          <Container>
            <div className={styles.grid3}>
              <Link href="/works" className={styles.card}>
                <span className={styles.idx}>Next step</span>
                <h3>Browse Selected Work</h3>
                <p>Explore how BoxQ, Grailify, and Planify were architected for production.</p>
                <span className={styles.cardLink}>View case studies →</span>
              </Link>
              <Link href="/security" className={styles.card}>
                <span className={styles.idx}>Governance</span>
                <h3>Security &amp; Code Ownership</h3>
                <p>Review our NDA process, RBAC practices, and 100% client ownership standard.</p>
                <span className={styles.cardLink}>Read security overview →</span>
              </Link>
              <Link href="/insights" className={styles.card}>
                <span className={styles.idx}>Resources</span>
                <h3>Practical Guides</h3>
                <p>Read our checklists on Core Web Vitals, custom Next.js, and AI OCR workflows.</p>
                <span className={styles.cardLink}>Read guides →</span>
              </Link>
            </div>
          </Container>
        </section>
        <StoryDivider variant="horizon-dark" from="#ffffff" to="#070e26" glow="cyan" />
      </main>
      <Footer />
    </>
  );
}
