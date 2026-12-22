"use client";

import { FaWhatsapp } from "react-icons/fa";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { getWhatsAppHref } from "@/data/site";
import styles from "@/app/works/works.module.css";

export function WorksHeroView({
  count,
  sectors,
}: {
  count: number;
  sectors: number;
}) {
  return (
    <section className={styles.hero}>
      <div className={styles.gridBg} aria-hidden="true" />
      <Container>
        <Reveal eager>
          <span className="eyebrow">
            Portfolio &amp; Case Studies
          </span>
          <h1 className={styles.title}>
            Real systems built for <em>measurable impact.</em>
          </h1>
        </Reveal>
        <Reveal eager delay={0.1}>
          <div className={styles.sub}>
            <p className={styles.lead}>
              Full-stack architectures focused on real business outcomes — from AI OCR procurement automation and two-sided marketplaces to collaborative workspaces and real-time analytics.
            </p>
            <dl className={styles.counts}>
              <div>
                <dt>Case Studies</dt>
                <dd>{count}</dd>
              </div>
              <div>
                <dt>Sectors</dt>
                <dd>{sectors}</dd>
              </div>
              <div>
                <dt>Ownership</dt>
                <dd>100%</dd>
              </div>
            </dl>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export function WorksCtaView() {
  const waHref = getWhatsAppHref(
    "Hi CoreDigital, I reviewed your portfolio and would like to discuss a similar build."
  );

  return (
    <section className={styles.cta}>
      <Container>
        <Reveal className={styles.ctaInner}>
          <div>
            <span className="eyebrow eyebrow-dark">
              Accepting Q1 2027 Projects
            </span>
            <h2 className={styles.ctaTitle}>
              Want to build something <em>similar?</em>
            </h2>
          </div>
          <div className={styles.ctaActions}>
            <Button href="/contact" variant="inverted">
              Free Consultation →
            </Button>
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="btn btn-dark-ghost"
            >
              <FaWhatsapp size={16} aria-hidden="true" />
              Chat WhatsApp
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
