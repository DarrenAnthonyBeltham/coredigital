import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Stats from "@/components/Stats";
import WhyChooseUs from "@/components/WhyChooseUs";
import Contact from "@/components/Contact";
import Reveal from "@/components/ui/Reveal";
import StadiumHeader from "@/components/ui/StadiumHeader";
import StoryDivider from "@/components/ui/StoryDivider";
import StudioSnapshotCard from "@/components/about/StudioSnapshotCard";
import { pageMetadata } from "@/lib/seo";
import styles from "./about.module.css";

export const metadata = pageMetadata({
  title: "About the Studio",
  description:
    "CoreDigital is a senior-led software engineering studio in Jakarta building custom web platforms, AI automation, and fast Next.js sites for teams across Southeast Asia.",
  path: "/about",
  ogTitle: "About CoreDigital | Software Engineering Studio · Jakarta",
  ogDescription:
    "A senior-led studio building custom web platforms, AI automation, and fast Next.js sites across Southeast Asia.",
});

const meta = [
  { label: "Location", value: "Jakarta, Indonesia & SEA" },
  { label: "Structure", value: "Senior-led engineering studio" },
  { label: "Focus", value: "Web Platforms · AI OCR · Commerce" },
  { label: "Ownership", value: "100% client Git & cloud" },
];

const principles = [
  {
    number: "1",
    title: "Architecture is cheaper early",
    text: "A decision costs ten times more after it ships. We spend the time up front so the expensive version never happens.",
  },
  {
    number: "2",
    title: "Boring where it counts",
    text: "We reach for modern tools when they earn it, and proven ones when reliability matters more than novelty.",
  },
  {
    number: "3",
    title: "Honest over agreeable",
    text: "If a request will hurt the system, we say so and write down the trade-off. You hired judgement, not a ticket queue.",
  },
  {
    number: "4",
    title: "Hand over, not handcuff",
    text: "You should own your code, your infrastructure, and your decisions. Every engagement ends with a team that can run it.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navigation />
      <main id="main-content">
        <section className={`${styles.hero} flutedGlass`}>
          <div className={styles.heroRail}>
            <div className={styles.heroGrid}>
              <div className={styles.heroCopy}>
                <Reveal eager>
                  <p className="eyebrow eyebrow-dark">Software engineering studio · Jakarta &amp; SEA</p>
                  <h1 className={styles.title}>
                    We take the problems that <em>don&apos;t fit a template</em>
                  </h1>
                  <p className={styles.lead}>
                    CoreDigital is a senior-led software engineering studio based in Jakarta. We build custom web applications, AI automation systems, and fast Next.js platforms built to hold up in production.
                  </p>
                </Reveal>

                <Reveal eager delay={0.08}>
                  <dl className={styles.meta}>
                    {meta.map((m) => (
                      <div key={m.label} className={styles.metaRow}>
                        <dt>{m.label}</dt>
                        <dd>{m.value}</dd>
                      </div>
                    ))}
                  </dl>
                </Reveal>
              </div>

              <Reveal eager delay={0.12} className={styles.heroVisual}>
                <StudioSnapshotCard />
              </Reveal>
            </div>
          </div>
        </section>

        <StoryDivider dark />
        <Stats />

        <section className={styles.manifestoSection}>
          <StadiumHeader
            eyebrow="Manifesto"
            titlePrimary="Software is a liability"
            titleSecondary="until it earns its keep"
            aside={
              <p>
                Our work is judged by how little it costs to operate in year two, not how impressive it looks in a week-one demo.
              </p>
            }
          />

          <div className={styles.rail}>
            <div className={styles.manifesto}>
              <Reveal className={styles.manifestoLeadPanel}>
                <span className={styles.quoteBadge}>1 / Second-year principle</span>
                <p className={styles.big}>
                  Anyone can ship a prototype. The hard part is the second year — when traffic doubles, the team changes, and the shortcuts you took start sending invoices.
                </p>
              </Reveal>

              <Reveal className={styles.manifestoBody} delay={0.06}>
                <p>
                  We exist for that second year. Our work is judged by how little it costs to operate, not how impressive it looks in a demo. We design for the engineer who inherits the codebase, the operator who pages at 3am, and the customer who just wants it to work.
                </p>
                <p>
                  That means fewer dependencies, clearer boundaries, and documentation that tells the truth. It also means pushing back. The most valuable thing we do is often the thing we convince you not to build.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        <section className={styles.principlesSection}>
          <StadiumHeader
            tone="dark"
            eyebrow="Principles"
            index="4 rules"
            titlePrimary="Four rules we"
            titleSecondary="don't negotiate"
            aside={
              <p>
                These are the defaults we return to when a project gets hard — which, honestly, is the only time they matter.
              </p>
            }
          />

          <div className={styles.darkRail}>
            <div className={styles.principles}>
              {principles.map((p, i) => (
                <Reveal key={p.number} delay={i * 0.05} className={styles.principle}>
                  <div className={styles.pHead}>
                    <span className={styles.pBadge}>{p.number}</span>
                    <span className={styles.pNumber}>Rule {p.number}</span>
                  </div>
                  <h3 className={styles.pTitle}>{p.title}</h3>
                  <p className={styles.pText}>{p.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <WhyChooseUs />
        <StoryDivider />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
