import Link from "next/link";
import {
  FaArrowRight,
  FaCalendarAlt,
  FaCheck,
  FaTimes,
  FaWhatsapp,
} from "@/components/ui/Icons";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Pricing from "@/components/Pricing";
import Contact from "@/components/Contact";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import StoryDivider from "@/components/ui/StoryDivider";
import { BreadcrumbSchema, JsonLd } from "@/components/JsonLd";
import { getWhatsAppHref, site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import styles from "@/components/seo/HubPage.module.css";

export const metadata = pageMetadata({
  title: "Engagement Models & Private Quotes",
  description:
    "How CoreDigital structures custom web platform, AI automation, and retainer engagements: comparison matrix, ownership terms, and interactive project brief builder.",
  path: "/pricing",
});

const COMPARE_ROWS = [
  {
    axis: "Who you talk to",
    cd: "Directly with the senior engineer designing & shipping your system",
    template: "No custom architect",
    agency: "Account managers & junior handoffs",
    marketplace: "Varies; risk of unannounced subcontracting",
  },
  {
    axis: "Code & cloud ownership",
    cd: "100% client Git & cloud ownership",
    template: "Builder / theme lock-in",
    agency: "Often retained or licensed",
    marketplace: "Often undocumented repo",
  },
  {
    axis: "Core Web Vitals & SEO",
    cd: "Built into architecture (schema, sitemap, mobile speed)",
    template: "Slowed by plugin bloat",
    agency: "Often billed as separate retainer",
    marketplace: "Rarely included by default",
  },
  {
    axis: "Custom workflows & APIs",
    cd: "Purpose-built RBAC, AI OCR, Xendit & ERP hooks",
    template: "Fragile plugin workarounds",
    agency: "High overhead & change orders",
    marketplace: "Risky for business-critical ops",
  },
  {
    axis: "Pricing & quoting",
    cd: "Private fixed-scope or retainer quote after discovery (IDR / USD)",
    template: "Low upfront, high rebuild cost later",
    agency: "Heavy agency retainer minimums",
    marketplace: "Lowest bid, unpredictable total cost",
  },
];

const PRICING_FAQS = [
  {
    q: "Why are exact prices quoted privately?",
    a: "Every business has different workflows, integrations, and SEO scope. Sharing a private quote after a short discovery call ensures you only pay for what matters, never inflated padding.",
  },
  {
    q: "Do you support both IDR and USD invoicing?",
    a: "Yes. We support local Indonesian bank transfers (IDR) for Jakarta and Indonesia clients, plus international USD invoicing for Singapore and regional SEA teams.",
  },
  {
    q: "Are there hidden monthly platform fees?",
    a: "No. Cloud hosting, domain, and third-party APIs are billed directly to your organization's accounts. Ongoing maintenance retainers are optional.",
  },
  {
    q: "How are milestones structured?",
    a: "Fixed-scope builds are divided into clear milestone deliverables agreed in the Statement of Work before development begins.",
  },
];

export default function PricingPage() {
  const waHref = getWhatsAppHref("Hi CoreDigital, I'd like to request a private quote for my project.");

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: PRICING_FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Engagement Models", path: "/pricing" },
        ]}
      />
      <JsonLd data={faqSchema} />
      <Navigation />
      <main id="main-content">
        <section className={styles.hero}>
          <Container>
            <Reveal eager>
              <p className="eyebrow eyebrow-dark">Engagement &amp; scoping · IDR / USD</p>
              <h1 className={styles.title}>
                Transparent structure, <em>private quotes</em> matched to your scope
              </h1>
              <p className={styles.lead}>
                No agency bloat and no vendor lock-in. Pick an engagement model, compare how we stack up, or send a guided brief below to receive a private quote.
              </p>
              <div className={styles.actions}>
                <a href={waHref} target="_blank" rel="noreferrer" className="btn btn-inverted">
                  <FaWhatsapp size={16} aria-hidden="true" />
                  Request quote on WhatsApp
                </a>
                <a href={site.bookingUrl} target="_blank" rel="noreferrer" className="btn btn-dark-ghost">
                  <FaCalendarAlt size={16} aria-hidden="true" />
                  Book 15-min call
                </a>
              </div>
            </Reveal>
          </Container>
        </section>

        <Pricing />

        <StoryDivider />
        <section className={styles.softSection}>
          <Container>
            <div className={styles.head}>
              <p className="eyebrow">How we compare</p>
              <h2 className={styles.h2}>CoreDigital vs your other options</h2>
              <p className={styles.sub}>
                An honest side-by-side breakdown so you pick the right fit before reaching out.
              </p>
            </div>

            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th scope="col">Criteria</th>
                    <th scope="col" className={styles.highlightCol}>CoreDigital</th>
                    <th scope="col">Template site</th>
                    <th scope="col">Big agency</th>
                    <th scope="col">Marketplace gig</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARE_ROWS.map((row) => (
                    <tr key={row.axis}>
                      <td><strong>{row.axis}</strong></td>
                      <td className={styles.highlightCol}>{row.cd}</td>
                      <td>{row.template}</td>
                      <td>{row.agency}</td>
                      <td>{row.marketplace}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Container>
        </section>

        <StoryDivider />
        <section className={styles.lightSection}>
          <Container>
            <div className={styles.grid2}>
              <div className={styles.listCard}>
                <h3>Good fit for CoreDigital</h3>
                <ul className={styles.checkList}>
                  <li>
                    <FaCheck size={14} className={styles.iconPositive} aria-hidden="true" />
                    <span>B2B teams replacing slow sites, spreadsheets, or manual approvals.</span>
                  </li>
                  <li>
                    <FaCheck size={14} className={styles.iconPositive} aria-hidden="true" />
                    <span>Companies needing SEO-ready platforms, dashboards, or API integrations.</span>
                  </li>
                  <li>
                    <FaCheck size={14} className={styles.iconPositive} aria-hidden="true" />
                    <span>Founders who value direct senior engineering and 100% repo ownership.</span>
                  </li>
                </ul>
              </div>
              <div className={styles.listCard}>
                <h3>Who this is not for</h3>
                <ul className={styles.checkList}>
                  <li>
                    <FaTimes size={14} className={styles.iconNegative} aria-hidden="true" />
                    <span>Ultra-low-budget instant template installs with zero custom requirements.</span>
                  </li>
                  <li>
                    <FaTimes size={14} className={styles.iconNegative} aria-hidden="true" />
                    <span>Projects expecting undocumented overnight hacks without proper testing.</span>
                  </li>
                  <li>
                    <FaTimes size={14} className={styles.iconNegative} aria-hidden="true" />
                    <span>Teams looking for free speculative design or code mockups before engagement.</span>
                  </li>
                </ul>
              </div>
            </div>
          </Container>
        </section>

        <StoryDivider />
        <Contact id="scope-builder" defaultMode="brief" />

        <StoryDivider />
        <section className={styles.softSection}>
          <Container>
            <div className={styles.head}>
              <p className="eyebrow">Engagement FAQ</p>
              <h2 className={styles.h2}>Common scoping questions</h2>
            </div>
            <div className={styles.grid2}>
              {PRICING_FAQS.map((item) => (
                <div key={item.q} className={styles.card}>
                  <h3>{item.q}</h3>
                  <p>{item.a}</p>
                </div>
              ))}
            </div>
            <div className={styles.footLinkWrap}>
              <Link href="/warranty" className="btn-link">
                <span>Read warranty &amp; post-launch support terms</span>
                <FaArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
