"use client";

import { useEffect, useState } from "react";
import DotMatrixCanvas from "./DotMatrixCanvas";
import styles from "./TelemetryVisuals.module.css";

const CODE_SNIPPET = `POST /v1/platform/deploy
{
  "stack": "Next.js + Go + Laravel",
  "locales": ["id", "sg", "my", "ph", "th"],
  "production_lcp": "< 1.2s",
  "ownership": "100% client"
}`;

export function TelemetryChartVisual() {
  return (
    <div className={styles.chartWrap} aria-hidden="true">
      <div className={styles.tooltip}>
        <span className={styles.tooltipDate}>Production Telemetry</span>
        <div className={styles.tooltipRow}>
          <span className={styles.dotViolet} />
          <span>Latency</span>
          <strong>12ms</strong>
        </div>
        <div className={styles.tooltipRow}>
          <span className={styles.dotCyan} />
          <span>Throughput</span>
          <strong>99.99%</strong>
        </div>
      </div>

      <svg className={styles.chartSvg} viewBox="0 0 460 175" fill="none">
        <defs>
          <linearGradient id="chartVioletGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7565f5" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#7565f5" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="chartCyanGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#85d8f8" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#85d8f8" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Subtle horizontal guide lines */}
        <line x1="0" y1="35" x2="460" y2="35" stroke="rgba(152,134,247,0.16)" strokeDasharray="3 4" />
        <line x1="0" y1="85" x2="460" y2="85" stroke="rgba(152,134,247,0.16)" strokeDasharray="3 4" />
        <line x1="0" y1="135" x2="460" y2="135" stroke="rgba(152,134,247,0.16)" strokeDasharray="3 4" />

        {/* Area fills */}
        <path
          d="M0 132 C 60 120, 110 78, 175 88 C 235 97, 270 46, 330 56 C 385 65, 420 28, 460 22 L460 175 L0 175 Z"
          fill="url(#chartVioletGrad)"
        />
        <path
          d="M0 148 C 75 138, 125 110, 185 118 C 245 126, 290 74, 348 82 C 398 89, 430 58, 460 48 L460 175 L0 175 Z"
          fill="url(#chartCyanGrad)"
        />

        {/* Animated curve paths */}
        <path
          className={styles.curveViolet}
          d="M0 132 C 60 120, 110 78, 175 88 C 235 97, 270 46, 330 56 C 385 65, 420 28, 460 22"
          stroke="#9886f7"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          className={styles.curveCyan}
          d="M0 148 C 75 138, 125 110, 185 118 C 245 126, 290 74, 348 82 C 398 89, 430 58, 460 48"
          stroke="#6dc2e1"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Scanline crosshair */}
        <line
          className={styles.scanline}
          x1="286"
          y1="14"
          x2="286"
          y2="165"
          stroke="rgba(133,216,248,0.55)"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <circle cx="286" cy="54" r="10" fill="rgba(152,134,247,0.25)" className={styles.nodePulse} />
        <circle cx="286" cy="54" r="4" fill="#ffffff" stroke="#7565f5" strokeWidth="2" />
        <circle cx="286" cy="84" r="4" fill="#85d8f8" />
      </svg>
    </div>
  );
}

export function RadarSweepVisual() {
  return (
    <div className={styles.radarWrap} aria-hidden="true">
      <div className={styles.radarRingOuter} />
      <div className={styles.radarRingMid} />
      <div className={styles.radarRingInner} />
      <div className={styles.radarSweep} />
      <div className={styles.radarCore} />
      <span className={`${styles.radarBlip} ${styles.blip1}`} />
      <span className={`${styles.radarBlip} ${styles.blip2}`} />
      <span className={`${styles.radarBlip} ${styles.blip3}`} />
    </div>
  );
}

export function IsometricPlanesVisual() {
  return (
    <div className={styles.isoWrap} aria-hidden="true">
      <div className={styles.isoDots}>
        <DotMatrixCanvas spacing={14} />
      </div>
      <div className={styles.isoStack}>
        <div className={`${styles.isoPlane} ${styles.isoPlane1}`} />
        <div className={`${styles.isoPlane} ${styles.isoPlane2}`} />
        <div className={`${styles.isoPlane} ${styles.isoPlane3}`} />
      </div>
    </div>
  );
}

export function PipelineStackVisual() {
  const stages = ["Audit", "Schema", "Build", "Observe"];
  return (
    <div className={styles.pipeWrap} aria-hidden="true">
      {stages.map((stage, i) => (
        <div
          key={stage}
          className={styles.pipeRow}
          style={{ animationDelay: `${i * 0.65}s` }}
        >
          <span className={styles.pipeIndex}>0{i + 1}</span>
          <span className={styles.pipeLabel}>{stage}</span>
          <span className={styles.pipeCheck}>✓</span>
        </div>
      ))}
    </div>
  );
}

export function CodeTypewriterVisual() {
  const [charCount, setCharCount] = useState(CODE_SNIPPET.length);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let current = 0;
    let pauseTicks = 0;
    const id = window.setInterval(() => {
      if (current < CODE_SNIPPET.length) {
        current += 2;
        setCharCount(Math.min(current, CODE_SNIPPET.length));
      } else {
        pauseTicks += 1;
        if (pauseTicks > 55) {
          current = 0;
          pauseTicks = 0;
          setCharCount(0);
        }
      }
    }, 45);

    return () => window.clearInterval(id);
  }, []);

  return (
    <div className={styles.codeWrap} aria-hidden="true">
      <pre className={styles.codeBlock}>
        <code>
          {CODE_SNIPPET.slice(0, charCount)}
          <span className={styles.cursor} />
        </code>
      </pre>
      <div className={styles.codeConnector}>
        <span className={styles.codeDash} />
        <span className={styles.statusPill}>
          <span className={styles.statusDot} />
          STATUS: VERIFIED ✓
        </span>
      </div>
    </div>
  );
}
