import { processSteps } from "@/data/process";
import HatchedDivider from "./ui/HatchedDivider";
import StadiumHeader from "./ui/StadiumHeader";
import Reveal from "./ui/Reveal";
import styles from "./Process.module.css";

function DualOrbIcon({ index }: { index: number }) {
  return (
    <div className={styles.orbWrap} aria-hidden="true">
      <span className={styles.orbViolet} />
      <span className={styles.orbCyan} />
      <span className={styles.orbNum}>0{index + 1}</span>
    </div>
  );
}

export default function Process() {
  return (
    <section id="process" className={styles.section}>
      <HatchedDivider dark />
      <StadiumHeader
        tone="dark"
        eyebrow="How we work"
        index="03 / 06"
        titlePrimary="From hard constraint"
        titleSecondary="to shipped."
        aside={
          <p>
            A deliberate sequence, not a heroic sprint. Each stage exists to
            remove a specific class of risk before it gets expensive.
          </p>
        }
      />

      <div className={styles.rail}>
        <div className={styles.grid}>
          {processSteps.map((step, i) => (
            <Reveal key={step.number} delay={i * 0.08} className={styles.step}>
              <div className={styles.stepTop}>
                <DualOrbIcon index={i} />
                <span className={styles.stepTag}>Stage {step.number}</span>
              </div>

              <h3 className={styles.title}>{step.title}</h3>
              <p className={styles.desc}>{step.description}</p>

              <ul className={styles.deliverables}>
                {step.deliverables.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
