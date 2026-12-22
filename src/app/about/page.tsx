import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Stats from "@/components/Stats";
import WhyChooseUs from "@/components/WhyChooseUs";
import Contact from "@/components/Contact";
import Reveal from "@/components/ui/Reveal";
import HatchedDivider from "@/components/ui/HatchedDivider";
import StadiumHeader from "@/components/ui/StadiumHeader";
import DotMatrixCanvas from "@/components/ui/DotMatrixCanvas";
import StoryDivider from "@/components/ui/StoryDivider";
import StudioSnapshotCard from "@/components/about/StudioSnapshotCard";
import { site } from "@/data/site";
import styles from "./about.module.css";

export const metadata = {
  title: "About the Studio",
  description:
    "CoreDigital is a senior-led software engineering studio in Jakarta building custom web platforms, AI automation, and high-performance Next.js sites for teams across Southeast Asia.",
  alternates: {
    canonical: `${site.url}/about`,
  },
  openGraph: {
    title: "About CoreDigital — Software Engineering Studio · Jakarta",
    description:
      "A senior-led studio building custom web platforms, AI automation, and high-performance Next.js sites across Southeast Asia.",
    url: `${site.url}/about`,
    type: "website",
  },
};

const meta = [
  { label: "Location", value: "Jakarta, Indonesia & SEA" },
  { label: "Structure", value: "Senior-led engineering studio" },
  { label: "Focus", value: "Web Platforms · AI Automation · SEO" },
  { label: "Ownership", value: "100% client Git & cloud" },
];

const principles = [
  {
    number: "01",
    title: "Architecture is cheaper early",
    text: "A decision costs ten times more after it ships. We spend the time up front so the expensive version never happens.",
  },
  {
    number: "02",
    title: "Boring where it counts",
    text: "We reach for modern tools when they earn it, and proven ones when reliability matters more than novelty.",
  },
  {
    number: "03",
    title: "Honest over agreeable",
    text: "If a request will hurt the system, we say so — with the trade-off written down. You hired judgement, not a ticket queue.",
  },
  {
    number: "04",
    title: "Hand over, not handcuff",
    text: "You should own your code, your infrastructure, and your decisions. Every engagement ends with a team that can run it.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navigation />
      <main>
        {/* Fluted Violet Glass Architectural Subpage Hero (Stric /build inspired) */}
        <section className={`${styles.hero} flutedGlass`}>
          <div className={styles.heroMatrix} aria-hidden="true">
            <DotMatrixCanvas spacing={18} />
          </div>
          <div className={styles.heroRail}>
            <div className={styles.heroGrid}>
              <div className={styles.heroCopy}>
                <Reveal eager>
                  <span className="eyebrow eyebrow-dark">Software engineering studio · Jakarta &amp; SEA</span>
                  <h1 className={styles.title}>
                    We take the problems that <em>don&apos;t fit a template.</em>
                  </h1>
                  <p className={styles.lead}>
                    CoreDigital is a senior-led software engineering studio based
                    in Jakarta. We build custom web applications, AI automation
                    systems, and high-performance Next.js platforms built to hold
                    up in production.
                  </p>
                </Reveal>

                <Reveal eager delay={0.1}>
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

              <Reveal eager delay={0.14} className={styles.heroVisual}>
                <StudioSnapshotCard />
              </Reveal>
            </div>
          </div>
        </section>

        <Stats />
        <StoryDivider variant="horizon-light" from="#070e26" to="#ffffff" glow="cyan" flip />

        {/* Manifesto Section */}
        <section className={styles.manifestoSection}>
          <HatchedDivider />
          <StadiumHeader
            eyebrow="Manifesto"
            titlePrimary="Software is a liability"
            titleSecondary="until it earns its keep."
            aside={
              <p>
                Our work is judged by how little it costs to operate in year two,
                not how impressive it looks in a week-one demo.
              </p>
            }
          />

          <div className={styles.rail}>
            <div className={styles.manifesto}>
              <Reveal className={styles.manifestoLeadPanel}>
                <span className={styles.quoteBadge}>01 / SECOND-YEAR PRINCIPLE</span>
                <p className={styles.big}>
                  Anyone can ship a prototype. The hard part is the second year —
                  when traffic doubles, the team changes, and the shortcuts you
                  took start sending invoices.
                </p>
              </Reveal>

              <Reveal className={styles.manifestoBody} delay={0.08}>
                <p>
                  We exist for that second year. Our work is judged by how little
                  it costs to operate, not how impressive it looks in a demo. We
                  design for the engineer who inherits the codebase, the operator
                  who pages at 3am, and the customer who just wants it to work.
                </p>
                <p>
                  That means fewer dependencies, clearer boundaries, and
                  documentation that tells the truth. It also means pushing back.
                  The most valuable thing we do is often the thing we convince you
                  not to build.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Dark Royal-Indigo Principles Architectural Grid */}
        <StoryDivider variant="horizon-dark" from="#ffffff" to="#0b1536" glow="violet" />
        <section className={styles.principlesSection}>
          <HatchedDivider dark />
          <StadiumHeader
            tone="dark"
            eyebrow="Principles"
            index="Operational"
            titlePrimary="Four rules we"
            titleSecondary="don't negotiate."
            aside={
              <p>
                These are the defaults we return to when a project gets hard —
                which, honestly, is the only time they matter.
              </p>
            }
          />

          <div className={styles.darkRail}>
            <div className={styles.principles}>
              {principles.map((p, i) => (
                <Reveal key={p.number} delay={i * 0.07} className={styles.principle}>
                  <div className={styles.pHead}>
                    <div className={styles.orbWrap} aria-hidden="true">
                      <span className={styles.orbViolet} />
                      <span className={styles.orbCyan} />
                      <span className={styles.orbNum}>{p.number}</span>
                    </div>
                    <span className={styles.pNumber}>RULE {p.number}</span>
                  </div>
                  <h3 className={styles.pTitle}>{p.title}</h3>
                  <p className={styles.pText}>{p.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <StoryDivider variant="horizon-light" from="#0b1536" to="#f8faff" glow="indigo" flip />
        <WhyChooseUs />
        <StoryDivider variant="beam-fade" from="#f3f6ff" to="#ffffff" glow="violet" />
        <Contact />
        <StoryDivider variant="horizon-dark" from="#ffffff" to="#070e26" glow="cyan" />
      </main>
      <Footer />
    </>
  );
}
