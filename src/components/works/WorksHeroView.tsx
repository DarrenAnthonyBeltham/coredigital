"use client";

import { FaArrowRight, FaWhatsapp } from "@/components/ui/Icons";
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
      <Container>
        <Reveal eager>
          <p className="eyebrow">Portfolio &amp; case studies</p>
          <h1 className={styles.title}>
            Production systems built for <em>operational clarity</em>
          </h1>
        </Reveal>
        <Reveal eager delay={0.08}>
          <div className={styles.sub}>
            <p className={styles.lead}>
              Full-stack architectures focused on real operational outcomes—from AI OCR procurement automation and two-sided marketplaces to collaborative workspaces and market telemetry.
            </p>
            <dl className={styles.counts}>
              <div>
                <dt>Case studies</dt>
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
            <p className="eyebrow eyebrow-dark">Accepting Q1 2027 projects</p>
            <h2 className={styles.ctaTitle}>
              Want to scope something <em>similar?</em>
            </h2>
          </div>
          <div className={styles.ctaActions}>
            <Button href="/contact" variant="inverted">
              <span>Book a discovery call</span>
              <FaArrowRight size={14} aria-hidden="true" />
            </Button>
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="btn btn-dark-ghost"
            >
              <FaWhatsapp size={16} aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
