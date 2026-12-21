"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import Button from "./ui/Button";
import styles from "./Hero.module.css";

const ArchitectureCore3D = dynamic(() => import("./three/ArchitectureCore3D"), {
  ssr: false,
  loading: () => (
    <div className={styles.canvasPlaceholder} aria-hidden="true">
      <div className={styles.placeholderPulse} />
      <span>Initializing 3D Architecture Core…</span>
    </div>
  ),
});

const specs = [
  { label: "Availability", value: "Accepting 2026 projects" },
  { label: "Focus", value: "Full-Stack · Automation · SEO" },
  { label: "Markets", value: "ID · SG · MY · PH · TH" },
  { label: "Stack", value: "Next.js · Go · Laravel" },
];

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.rail}>
        <div className={styles.split}>
          {/* Left 50% Editorial Column */}
          <div className={styles.copyCol}>
            <div className={styles.copyTop}>
              <span className="eyebrow rise" style={{ animationDelay: "0.04s" }}>
                Software engineering studio — est. 2026
              </span>

              <h1 className={`${styles.title} rise`} style={{ animationDelay: "0.1s" }}>
                Systems built to
                <br />
                <span className={styles.accent}>outlast</span> the roadmap.
              </h1>

              <p className={`${styles.lead} rise`} style={{ animationDelay: "0.16s" }}>
                CoreDigital engineers full-stack web applications, enterprise
                automation tools, and high-performance headless platforms built
                to scale cleanly in production.
              </p>

              <div className={`${styles.actions} rise`} style={{ animationDelay: "0.22s" }}>
                <Button href="/contact">
                  Start a project
                  <span aria-hidden="true">→</span>
                </Button>
                <Button href="/works" variant="ghost">
                  See selected work
                </Button>
              </div>

              <div className={`${styles.status} rise`} style={{ animationDelay: "0.28s" }}>
                <span className={styles.pulse} aria-hidden="true" />
                Currently taking on two new engagements
              </div>
            </div>

            {/* Flush hairline system.overview strip */}
            <aside className={`${styles.specPanel} rise`} style={{ animationDelay: "0.32s" }}>
              <div className={styles.specHead}>
                <span className={styles.dots} aria-hidden="true">
                  <i /> <i /> <i />
                </span>
                <span>system.overview</span>
              </div>
              <dl className={styles.specGrid}>
                {specs.map((s) => (
                  <div key={s.label} className={styles.specCell}>
                    <dt>{s.label}</dt>
                    <dd>{s.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>

          {/* Right 50% Atmospheric 3D Interactive Stage */}
          <div className={styles.visualCol}>
            <div className={styles.stageWrap}>
              <ArchitectureCore3D variant="light" initialMode="stack" />
            </div>

            <div className={styles.visualFoot}>
              <span className={styles.visualNote}>
                Interactive WebGL asset · Switch modes or explode tiers
              </span>
              <Link href="/about" className={styles.briefLink}>
                Read the studio brief
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
