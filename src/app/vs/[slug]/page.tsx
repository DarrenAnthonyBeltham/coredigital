import Link from "next/link";
import { notFound } from "next/navigation";
import {
  FaArrowLeft,
  FaArrowRight,
  FaCheck,
  FaWhatsapp,
} from "@/components/ui/Icons";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import StoryDivider from "@/components/ui/StoryDivider";
import { BreadcrumbSchema } from "@/components/JsonLd";
import { comparisonsData } from "@/data/comparisons";
import { getWhatsAppHref } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import styles from "@/components/seo/HubPage.module.css";

export function generateStaticParams() {
  return comparisonsData.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = comparisonsData.find((c) => c.slug === slug);
  if (!item) return { title: "Comparison Not Found" };
  return pageMetadata({
    title: item.name,
    description: item.lead,
    path: `/vs/${item.slug}`,
  });
}

export default async function ComparisonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = comparisonsData.find((c) => c.slug === slug);
  if (!item) notFound();

  const waHref = getWhatsAppHref(`Hi CoreDigital, I'm comparing ${item.name} for our next project.`);

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: item.name, path: `/vs/${item.slug}` },
        ]}
      />
      <Navigation />
      <main id="main-content">
        <section className={styles.hero}>
          <Container>
            <Reveal eager>
              <Link href="/resources" className={styles.backLink}>
                <FaArrowLeft size={14} aria-hidden="true" />
                <span>Resources</span>
              </Link>
              <p className="eyebrow eyebrow-dark">{item.eyebrow}</p>
              <h1 className={styles.title}>{item.headline}</h1>
              <p className={styles.lead}>{item.lead}</p>
            </Reveal>
          </Container>
        </section>

        <section className={styles.softSection}>
          <Container>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th scope="col">Criteria</th>
                    <th scope="col" className={styles.highlightCol}>CoreDigital (custom build)</th>
                    <th scope="col">{item.alternativeLabel}</th>
                  </tr>
                </thead>
                <tbody>
                  {item.rows.map((r) => (
                    <tr key={r.aspect}>
                      <td><strong>{r.aspect}</strong></td>
                      <td className={styles.highlightCol}>{r.coredigital}</td>
                      <td>{r.alternative}</td>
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
                <h3>When CoreDigital makes more sense</h3>
                <ul className={styles.checkList}>
                  {item.whenChooseUs.map((pt) => (
                    <li key={pt}>
                      <FaCheck size={14} className={styles.iconPositive} aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={styles.listCard}>
                <h3>When {item.alternativeLabel} is enough</h3>
                <ul className={styles.checkList}>
                  {item.whenChooseAlt.map((pt) => (
                    <li key={pt}>
                      <FaCheck size={14} className={styles.iconNeutral} aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </section>

        <section className={styles.ctaBand}>
          <Container>
            <div className={styles.ctaInner}>
              <div>
                <p className="eyebrow eyebrow-dark">Honest architecture advice</p>
                <h2>Not sure which approach fits your stage?</h2>
              </div>
              <div className={styles.ctaBtns}>
                <a href={waHref} target="_blank" rel="noreferrer" className="btn btn-inverted">
                  <FaWhatsapp size={16} aria-hidden="true" />
                  Chat on WhatsApp
                </a>
                <Link href="/pricing" className="btn btn-dark-ghost">
                  <span>Compare engagement models</span>
                  <FaArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
