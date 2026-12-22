import { testimonials } from "@/data/testimonials";
import HatchedDivider from "./ui/HatchedDivider";
import StadiumHeader from "./ui/StadiumHeader";
import Reveal from "./ui/Reveal";
import styles from "./Testimonials.module.css";

export default function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <section id="partners" className={styles.section}>
      <HatchedDivider />
      <StadiumHeader
        eyebrow="Standards"
        index="05 / 06"
        titlePrimary="How we earn"
        titleSecondary="long-term trust."
        aside={
          <p>
            A direct, senior-led engineering model — clear architecture, proven
            web performance benchmarks, and zero fluff.
          </p>
        }
      />

      <div className={styles.rail}>
        <div className={styles.grid}>
          {testimonials.map((t, i) => (
            <Reveal
              key={t.name}
              delay={i * 0.08}
              className={`${styles.card} ${i === 0 ? styles.feature : ""}`.trim()}
            >
              <span className={styles.quoteMark} aria-hidden="true">
                “
              </span>
              <blockquote className={styles.quote}>{t.quote}</blockquote>
              <footer className={styles.author}>
                <span className={styles.name}>{t.name}</span>
                <span className={styles.role}>
                  {t.role}, {t.company}
                </span>
              </footer>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
