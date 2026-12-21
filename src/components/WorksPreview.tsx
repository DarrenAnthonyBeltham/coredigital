"use client";

import { useEffect, useState } from "react";
import { projects } from "@/data/projects";
import StadiumHeader from "./ui/StadiumHeader";
import HatchedDivider from "./ui/HatchedDivider";
import Button from "./ui/Button";
import styles from "./WorksPreview.module.css";

const CYCLE_MS = 7000;

export default function WorksPreview() {
  const list = projects.slice(0, 3);
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % list.length);
    }, CYCLE_MS);

    return () => window.clearInterval(timer);
  }, [paused, list.length]);

  const active = list[activeIdx];

  return (
    <section id="work" className={styles.section}>
      <HatchedDivider />
      <StadiumHeader
        eyebrow="Selected work"
        index="01 / 06"
        titlePrimary="Evidence,"
        titleSecondary="not claims."
        aside={
          <div className={styles.headerAside}>
            <p>
              A few systems we have designed, built, and handed over. Each one
              started with a hard constraint and ended with a measurable result.
            </p>
            <Button href="/works" variant="ghost" className={styles.allBtn}>
              View all work →
            </Button>
          </div>
        }
      />

      <div
        className={styles.rail}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Auto-cycling Stric-inspired Product/Project Tab Bar */}
        <div className={styles.tabs} role="tablist" aria-label="Featured systems">
          {list.map((project, i) => {
            const isActive = i === activeIdx;
            return (
              <button
                key={project.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`${styles.tab} ${isActive ? styles.tabActive : ""}`}
                onClick={() => {
                  setActiveIdx(i);
                  setPaused(true);
                }}
              >
                <div className={styles.tabTop}>
                  <span className={styles.tabNum}>0{i + 1}</span>
                  <span className={styles.tabSector}>{project.sector}</span>
                </div>
                <span className={styles.tabName}>{project.client}</span>
                {isActive && (
                  <span
                    key={`${activeIdx}-${paused ? "p" : "r"}`}
                    className={`${styles.progress} ${paused ? styles.progressPaused : ""}`}
                    style={{ animationDuration: `${CYCLE_MS}ms` }}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* 50/50 Split Showcase Panel */}
        <div className={styles.showcase} key={active.slug}>
          {/* Left Atmospheric Gradient Telemetry Card */}
          <div className={styles.visualSide}>
            <div className={styles.floatingCard}>
              <div className={styles.cardBar}>
                <span className={styles.cardBadge}>
                  {active.client} · {active.year}
                </span>
                <span className={styles.cardStatus}>
                  <i aria-hidden="true" /> Shipped
                </span>
              </div>

              <div className={styles.metricsStack}>
                {active.metrics.map((m) => (
                  <div key={m.label} className={styles.metricRow}>
                    <span className={styles.metricVal}>{m.value}</span>
                    <span className={styles.metricLab}>{m.label}</span>
                  </div>
                ))}
              </div>

              <div className={styles.stackFooter}>
                <span className={styles.stackLabel}>Architecture stack</span>
                <ul className={styles.stackChips}>
                  {active.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Editorial Details */}
          <div className={styles.copySide}>
            <span className="eyebrow">
              {active.sector} — {active.year}
            </span>
            <h3 className={styles.projectTitle}>{active.title}</h3>
            <p className={styles.projectSummary}>{active.summary}</p>

            <div className={styles.detailGrid}>
              <div className={styles.detailBox}>
                <span className={styles.detailLabel}>Constraint</span>
                <p>{active.challenge}</p>
              </div>
              <div className={styles.detailBox}>
                <span className={styles.detailLabel}>Outcome</span>
                <p>{active.outcome}</p>
              </div>
            </div>

            <div className={styles.copyActions}>
              <Button href={`/works/${active.slug}`} variant="ghost">
                Inspect case study →
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
