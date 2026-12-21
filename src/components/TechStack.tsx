import { techCategories, techMarquee } from "@/data/tech";
import HatchedDivider from "./ui/HatchedDivider";
import StadiumHeader from "./ui/StadiumHeader";
import Reveal from "./ui/Reveal";
import Marquee from "./ui/Marquee";
import Button from "./ui/Button";
import styles from "./TechStack.module.css";

export default function TechStack() {
  return (
    <section id="stack" className={styles.section}>
      <HatchedDivider />
      <StadiumHeader
        tone="teal"
        eyebrow="Technology"
        index="04 / 06"
        titlePrimary="A stack chosen"
        titleSecondary="for longevity."
        aside={
          <div className={styles.aside}>
            <p>
              Boring where it counts, modern where it earns its keep. We optimise
              for the engineer who inherits the codebase in three years.
            </p>
            <Button href="/contact" variant="ice" className={styles.iceBtn}>
              Speak to an architect →
            </Button>
          </div>
        }
      />

      <div className={styles.rail}>
        <div className={styles.grid}>
          {techCategories.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <Reveal key={cat.title} delay={i * 0.05} className={styles.card}>
                {/* Stric signature pill-shaped toggle-track icon badge */}
                <div className={styles.toggleTrack} aria-hidden="true">
                  <span className={styles.iconCircle}>
                    <Icon />
                  </span>
                </div>

                <h3 className={styles.cardTitle}>{cat.title}</h3>
                <ul className={styles.chips}>
                  {cat.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>

        <div className={styles.strip}>
          <Marquee duration={38}>
            {techMarquee.map((Icon, i) => (
              <span key={i} className={styles.mark} aria-hidden="true">
                <Icon />
              </span>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
