"use client";

import Link from "next/link";
import { FaArrowRight, FaCheck, FaWhatsapp } from "@/components/ui/Icons";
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
      <Container>
        <div className={styles.heroGrid}>
          <Reveal eager>
            <p className="eyebrow">CoreDigital services &amp; solutions</p>
            <h1 className={styles.title}>
              Engineering scopes built for <em>production operations</em>
            </h1>
            <p className={styles.lead}>
              Pick the capability that matches your bottleneck—from SEO-ready Next.js platforms and AI OCR invoice workflows to B2B commerce.
            </p>

            <div className={styles.actions}>
              <Button href="/contact">
                <span>Book a discovery call</span>
                <FaArrowRight size={14} aria-hidden="true" />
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
                <FaCheck size={14} aria-hidden="true" />
                <span>100% code ownership</span>
              </li>
              <li>
                <FaCheck size={14} aria-hidden="true" />
                <span>SEO &amp; Core Web Vitals</span>
              </li>
              <li>
                <FaCheck size={14} aria-hidden="true" />
                <span>Private quote</span>
              </li>
            </ul>
          </Reveal>

          <Reveal eager delay={0.08} className={styles.mapCard}>
            <div className={styles.mapHead}>
              <span>Three engineering pillars</span>
              <span className={styles.mapTag}>Custom build</span>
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
                    <small>Pillar {i + 1}</small>
                    <strong>{p.title}</strong>
                  </div>
                  <FaArrowRight className={styles.mapArrow} size={14} aria-hidden="true" />
                </Link>
              ))}
            </div>

            <div className={styles.mapFoot}>
              <span>Engineering focus</span>
              <strong>Fast mobile loads · Less manual ops · Clear conversion</strong>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
