"use client";

import Link from "next/link";
import { FaWhatsapp, FaArrowRight, FaCheckCircle } from "react-icons/fa";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { corePillars } from "@/data/services";
import { getWhatsAppHref } from "@/data/site";
import styles from "@/app/services/services.module.css";

export default function ServicesHeroView() {
  const waHref = getWhatsAppHref(
    "Hi CoreDigital, I'd like to discuss custom web platforms or automation services."
  );

  return (
    <section className={styles.hero}>
      <div className={styles.gridBg} aria-hidden="true" />
      <Container>
        <div className={styles.heroGrid}>
          {/* Left Copy */}
          <Reveal eager>
            <span className="eyebrow">
              CoreDigital Services &amp; Solutions
            </span>
            <h1 className={styles.title}>
              Digital systems built for <em>real business scale.</em>
            </h1>
            <p className={styles.lead}>
              Pick the pillar that fits your bottleneck — from SEO-ready high-speed web platforms and AI OCR automation to conversion-focused e-commerce.
            </p>

            <div className={styles.actions}>
              <Button href="/contact">
                Free Consultation →
              </Button>
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
              >
                <FaWhatsapp size={16} aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </div>

            <ul className={styles.checks}>
              <li>
                <FaCheckCircle size={12} aria-hidden="true" />
                100% code ownership
              </li>
              <li>
                <FaCheckCircle size={12} aria-hidden="true" />
                SEO &amp; Core Web Vitals
              </li>
              <li>
                <FaCheckCircle size={12} aria-hidden="true" />
                Private quote
              </li>
            </ul>
          </Reveal>

          {/* Right Visual Service Ecosystem Map */}
          <Reveal eager delay={0.1} className={styles.mapCard}>
            <div className={styles.mapHead}>
              <span>
                3-PILLAR ECOSYSTEM
              </span>
              <span className={styles.mapLive}>
                <i aria-hidden="true" /> Custom Build
              </span>
            </div>

            <div className={styles.mapList}>
              {corePillars.map((p, i) => (
                <Link
                  key={p.id}
                  href={`/services/${p.id}`}
                  className={styles.mapRow}
                >
                  <span className={styles.mapIcon}>{p.icon}</span>
                  <div className={styles.mapText}>
                    <small>{`PILLAR 0${i + 1}`}</small>
                    <strong>{p.title}</strong>
                  </div>
                  <FaArrowRight className={styles.mapArrow} size={12} aria-hidden="true" />
                </Link>
              ))}
            </div>

            <div className={styles.mapFoot}>
              <span>End result:</span>
              <strong>
                Fast on Google · Less Manual Ops · Higher Conversions
              </strong>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
