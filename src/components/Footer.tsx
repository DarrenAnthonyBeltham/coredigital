import Link from "next/link";
import { site } from "@/data/site";
import BackToTop from "./ui/BackToTop";
import styles from "./Footer.module.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.rail}>
        {/* Top Strip */}
        <div className={styles.topStrip}>
          <Link href="/contact" className={styles.helpLink}>
            <span className={styles.avatarDot} aria-hidden="true">
              CD
            </span>
            <span>
              <strong className={styles.helpTeal}>Questions?</strong> Click here
              to speak with a studio architect →
            </span>
          </Link>
          <BackToTop className={styles.backToTop} />
        </div>

        {/* Middle Architectural Directory Split (Streamlined — Services live in Navbar) */}
        <div className={styles.middle}>
          <div className={styles.brandCol}>
            <div>
              <Link href="/" className={styles.brand} aria-label="CoreDigital home">
                <span className={styles.mark} aria-hidden="true" />
                <span>
                  core<span className={styles.brandAccent}>digital</span>
                </span>
              </Link>
              <p className={styles.brandText}>
                A founder-led software engineering studio building full-stack web
                applications, enterprise automation tools, and high-performance
                headless platforms.
              </p>
              <a href={`mailto:${site.email}`} className={styles.email}>
                {site.email}
              </a>
            </div>

            <div className={styles.brandFoot}>
              <span>
                Est. {site.founded} — {site.location}
              </span>
            </div>
          </div>

          <div className={styles.cols}>
            <div className={styles.col}>
              <h4 className={styles.colTitle}>Studio</h4>
              <ul className={styles.list}>
                {site.footer.company.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={styles.link}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.col}>
              <h4 className={styles.colTitle}>Connect</h4>
              <ul className={styles.list}>
                {site.socials.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className={styles.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <p className={styles.location}>{site.location}</p>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Live Status Strip */}
        <div className={styles.bottom}>
          <span className={styles.systemStatus}>
            <i aria-hidden="true" />
            ALL SYSTEMS OPERATIONAL
          </span>
          <span className={styles.copy}>
            © {year} CoreDigital. All rights reserved.
          </span>
          <span className={styles.copy}>Built with intent in Jakarta.</span>
        </div>
      </div>
    </footer>
  );
}
