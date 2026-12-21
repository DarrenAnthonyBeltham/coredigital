import Link from "next/link";
import { servicesData } from "@/data/services";
import StadiumHeader from "./ui/StadiumHeader";
import Reveal from "./ui/Reveal";
import {
  TelemetryChartVisual,
  RadarSweepVisual,
  IsometricPlanesVisual,
  PipelineStackVisual,
  CodeTypewriterVisual,
} from "./ui/TelemetryVisuals";
import styles from "./Services.module.css";

export default function Services({ showIntro = true }: { showIntro?: boolean }) {
  const [s0, s1, s2, s3, s4, s5, s6] = servicesData;

  return (
    <section id="services" className={styles.section}>
      {showIntro && (
        <StadiumHeader
          tone="dark"
          eyebrow="Capabilities"
          index="02 / 06"
          titlePrimary="Every layer,"
          titleSecondary="accounted for."
          aside={
            <p>
              We work across the whole stack — from the schema nobody sees to
              the interface everybody judges. Pick the layer you need; we&apos;ll
              tell you honestly what it takes.
            </p>
          }
        />
      )}

      <div className={styles.rail}>
        {/* Row 1: 50% | 25% | 25% (Stric Dark Mirrored Bento) */}
        <div className={styles.rowOne}>
          <Reveal className={styles.cellWide}>
            <Link href={`/services/${s0.id}`} className={styles.card}>
              <div className={styles.visualArea}>
                <TelemetryChartVisual />
              </div>
              <div className={styles.cardBody}>
                <div className={styles.cardTop}>
                  <span className={styles.num}>01</span>
                  <span className={styles.icon}>{s0.icon}</span>
                  <span className={styles.arrow} aria-hidden="true">↗</span>
                </div>
                <h3 className={styles.title}>{s0.title}</h3>
                <p className={styles.desc}>{s0.desc}</p>
              </div>
            </Link>
          </Reveal>

          <Reveal delay={0.06} className={styles.cellQuarter}>
            <Link href={`/services/${s1.id}`} className={styles.card}>
              <div className={styles.visualArea}>
                <RadarSweepVisual />
              </div>
              <div className={styles.cardBody}>
                <div className={styles.cardTop}>
                  <span className={styles.num}>02</span>
                  <span className={styles.icon}>{s1.icon}</span>
                  <span className={styles.arrow} aria-hidden="true">↗</span>
                </div>
                <h3 className={styles.title}>{s1.title}</h3>
                <p className={styles.desc}>{s1.desc}</p>
              </div>
            </Link>
          </Reveal>

          <Reveal delay={0.12} className={styles.cellQuarter}>
            <Link href={`/services/${s2.id}`} className={styles.card}>
              <div className={styles.visualArea}>
                <IsometricPlanesVisual />
              </div>
              <div className={styles.cardBody}>
                <div className={styles.cardTop}>
                  <span className={styles.num}>03</span>
                  <span className={styles.icon}>{s2.icon}</span>
                  <span className={styles.arrow} aria-hidden="true">↗</span>
                </div>
                <h3 className={styles.title}>{s2.title}</h3>
                <p className={styles.desc}>{s2.desc}</p>
              </div>
            </Link>
          </Reveal>
        </div>

        {/* Row 2: 25% | 25% | 50% (Mirrored Asymmetric Bento) */}
        <div className={styles.rowTwo}>
          <Reveal className={styles.cellQuarter}>
            <Link href={`/services/${s3.id}`} className={styles.card}>
              <div className={styles.visualArea}>
                <PipelineStackVisual />
              </div>
              <div className={styles.cardBody}>
                <div className={styles.cardTop}>
                  <span className={styles.num}>04</span>
                  <span className={styles.icon}>{s3.icon}</span>
                  <span className={styles.arrow} aria-hidden="true">↗</span>
                </div>
                <h3 className={styles.title}>{s3.title}</h3>
                <p className={styles.desc}>{s3.desc}</p>
              </div>
            </Link>
          </Reveal>

          <Reveal delay={0.06} className={styles.cellQuarter}>
            <Link href={`/services/${s4.id}`} className={styles.card}>
              <div className={styles.visualArea}>
                <div className={styles.dialWrap} aria-hidden="true">
                  <div className={styles.dialOuter} />
                  <div className={styles.dialInner}>
                    <span className={styles.dialValue}>&lt;1s</span>
                    <span className={styles.dialSub}>TTFB</span>
                  </div>
                </div>
              </div>
              <div className={styles.cardBody}>
                <div className={styles.cardTop}>
                  <span className={styles.num}>05</span>
                  <span className={styles.icon}>{s4.icon}</span>
                  <span className={styles.arrow} aria-hidden="true">↗</span>
                </div>
                <h3 className={styles.title}>{s4.title}</h3>
                <p className={styles.desc}>{s4.desc}</p>
              </div>
            </Link>
          </Reveal>

          <Reveal delay={0.12} className={styles.cellWide}>
            <Link href={`/services/${s5.id}`} className={styles.card}>
              <div className={styles.visualArea}>
                <CodeTypewriterVisual />
              </div>
              <div className={styles.cardBody}>
                <div className={styles.cardTop}>
                  <span className={styles.num}>06</span>
                  <span className={styles.icon}>{s5.icon}</span>
                  <span className={styles.arrow} aria-hidden="true">↗</span>
                </div>
                <h3 className={styles.title}>{s5.title}</h3>
                <p className={styles.desc}>{s5.desc}</p>
              </div>
            </Link>
          </Reveal>
        </div>

        {/* Row 3: Full-width Design Systems Bar (07) */}
        {s6 && (
          <Reveal className={styles.rowFull}>
            <Link href={`/services/${s6.id}`} className={styles.fullCard}>
              <div className={styles.fullLeft}>
                <span className={styles.num}>07</span>
                <span className={styles.icon}>{s6.icon}</span>
                <div>
                  <h3 className={styles.title}>{s6.title}</h3>
                  <p className={styles.desc}>{s6.desc}</p>
                </div>
              </div>
              <ul className={styles.fullTags}>
                {s6.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <span className={styles.arrow} aria-hidden="true">↗</span>
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}
