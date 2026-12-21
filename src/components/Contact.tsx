"use client";

import { useState } from "react";
import Reveal from "./ui/Reveal";
import Button from "./ui/Button";
import DotMatrixCanvas from "./ui/DotMatrixCanvas";
import { site } from "@/data/site";
import styles from "./Contact.module.css";

export default function Contact({ standalone = false }: { standalone?: boolean }) {
  const [submitted, setSubmitted] = useState(false);
  const Heading = standalone ? "h1" : "h2";

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) {
      e.currentTarget.reportValidity();
      return;
    }
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className={`${styles.section} ${standalone ? styles.standalone : ""}`.trim()}
    >
      <div className={styles.rail}>
        <div className={`${styles.banner} flutedGlass`}>
          <div className={styles.matrixBackdrop} aria-hidden="true">
            <DotMatrixCanvas spacing={16} />
          </div>

          <div className={styles.wrap}>
            <div className={styles.info}>
              <Reveal eager={standalone}>
                <span className="eyebrow eyebrow-dark">Start a project</span>
                <Heading className={styles.title}>
                  Let&apos;s build something that <em>holds.</em>
                </Heading>
                <p className={styles.lead}>
                  Tell us the constraint you&apos;re stuck against. We&apos;ll come
                  back with an honest read on whether we&apos;re the right studio —
                  and what it would take.
                </p>
              </Reveal>

              <Reveal eager={standalone} delay={0.1}>
                <ul className={styles.details}>
                  <li>
                    <span className={styles.detailLabel}>Email</span>
                    <a href={`mailto:${site.email}`} className={styles.detailValue}>
                      {site.email}
                    </a>
                  </li>
                  <li>
                    <span className={styles.detailLabel}>Based in</span>
                    <span className={styles.detailValue}>{site.location}</span>
                  </li>
                  <li>
                    <span className={styles.detailLabel}>Response time</span>
                    <span className={styles.detailValue}>Within one business day</span>
                  </li>
                </ul>
              </Reveal>
            </div>

            <Reveal eager={standalone} delay={0.15}>
              <div className={styles.formCard}>
                {submitted ? (
                  <div className={styles.success}>
                    <span className={styles.successIcon} aria-hidden="true">
                      ✓
                    </span>
                    <h3 className={styles.successTitle}>Message received.</h3>
                    <p className={styles.successText}>
                      Thanks for the detail. A member of the studio will reply
                      within one business day.
                    </p>
                    <button
                      type="button"
                      className="btn btn-ghost"
                      onClick={() => setSubmitted(false)}
                    >
                      Send another
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    <div className={styles.row}>
                      <div className={styles.field}>
                        <label htmlFor="name">Name</label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          placeholder="Jane Doe"
                          required
                        />
                      </div>
                      <div className={styles.field}>
                        <label htmlFor="email">Work email</label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          placeholder="jane@company.com"
                          required
                        />
                      </div>
                    </div>

                    <div className={styles.field}>
                      <label htmlFor="company">Company</label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        placeholder="Company name"
                      />
                    </div>

                    <div className={styles.field}>
                      <label htmlFor="budget">Project range</label>
                      <select id="budget" name="budget" defaultValue="">
                        <option value="" disabled>
                          Select a range
                        </option>
                        <option value="25-50">$25k — $50k</option>
                        <option value="50-100">$50k — $100k</option>
                        <option value="100+">$100k+</option>
                        <option value="retainer">Ongoing retainer</option>
                      </select>
                    </div>

                    <div className={styles.field}>
                      <label htmlFor="message">What are you building?</label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        placeholder="A sentence or two on the problem and the constraint."
                        required
                      />
                    </div>

                    <Button type="submit" className={styles.submit}>
                      Send the brief →
                    </Button>
                    <p className={styles.note}>
                      No newsletters, no drip sequences. Just a reply from a human.
                    </p>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
