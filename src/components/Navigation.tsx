"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { servicesData } from "@/data/services";
import { projects } from "@/data/projects";
import Button from "./ui/Button";
import styles from "./Navigation.module.css";

type MenuKey = "services" | "work" | null;

function Mark() {
  return (
    <svg
      className={styles.mark}
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="cdBrandGradA" x1="2" y1="2" x2="26" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6dc2e1" />
          <stop offset="100%" stopColor="#584eda" />
        </linearGradient>
        <linearGradient id="cdBrandGradB" x1="26" y1="4" x2="4" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9886f7" />
          <stop offset="100%" stopColor="#2b1d6f" />
        </linearGradient>
      </defs>
      <rect
        x="3"
        y="8"
        width="15"
        height="7"
        rx="3.5"
        transform="rotate(-28 3 8)"
        fill="url(#cdBrandGradA)"
      />
      <rect
        x="9"
        y="17"
        width="16"
        height="7"
        rx="3.5"
        transform="rotate(-28 9 17)"
        fill="url(#cdBrandGradB)"
      />
    </svg>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      className={`${styles.chevron} ${open ? styles.chevronOpen : ""}`.trim()}
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2.5 4.25L6 7.75L9.5 4.25"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);
  const [activeMenu, setActiveMenu] = useState<MenuKey>(null);
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const featuredWork = projects.slice(0, 3);

  const cancelCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openMenu = (menu: MenuKey) => {
    cancelCloseTimer();
    setActiveMenu(menu);
  };

  const scheduleClose = () => {
    cancelCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setActiveMenu(null);
    }, 150);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setActiveMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  // Close on Escape or outside pointer click
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveMenu(null);
        setMobileOpen(false);
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
      cancelCloseTimer();
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      ref={headerRef}
      className={`${styles.header} ${scrolled ? styles.scrolled : ""}`.trim()}
      onMouseLeave={scheduleClose}
    >
      <div className={styles.rail}>
        <div className={styles.leftZone}>
          <Link href="/" className={styles.brand} aria-label="CoreDigital home">
            <Mark />
            <span className={styles.wordmark}>
              core<span className={styles.wordmarkAccent}>digital</span>
            </span>
          </Link>

          <nav className={styles.nav} aria-label="Primary">
            {/* Services Mega-Menu Trigger */}
            <button
              type="button"
              className={`${styles.link} ${styles.dropdownTrigger} ${
                isActive("/services") || activeMenu === "services" ? styles.active : ""
              }`.trim()}
              aria-expanded={activeMenu === "services"}
              aria-haspopup="true"
              onMouseEnter={() => openMenu("services")}
              onClick={() =>
                setActiveMenu((prev) => (prev === "services" ? null : "services"))
              }
            >
              Services
              <Chevron open={activeMenu === "services"} />
            </button>

            {/* Work Dropdown Trigger */}
            <button
              type="button"
              className={`${styles.link} ${styles.dropdownTrigger} ${
                isActive("/works") || activeMenu === "work" ? styles.active : ""
              }`.trim()}
              aria-expanded={activeMenu === "work"}
              aria-haspopup="true"
              onMouseEnter={() => openMenu("work")}
              onClick={() =>
                setActiveMenu((prev) => (prev === "work" ? null : "work"))
              }
            >
              Work
              <Chevron open={activeMenu === "work"} />
            </button>

            <Link
              href="/about"
              className={`${styles.link} ${isActive("/about") ? styles.active : ""}`.trim()}
              onMouseEnter={() => setActiveMenu(null)}
            >
              Studio
            </Link>

            <Link
              href="/growth"
              className={`${styles.link} ${isActive("/growth") ? styles.active : ""}`.trim()}
              onMouseEnter={() => setActiveMenu(null)}
            >
              <span>Growth</span>
              <span className={styles.navBadge}>Engine</span>
            </Link>
          </nav>
        </div>

        <div className={styles.rightZone}>
          <Button href="/contact" className={styles.cta}>
            Start a project
            <span className={styles.ctaArrow} aria-hidden="true">
              →
            </span>
          </Button>
          <button
            type="button"
            className={`${styles.menuBtn} ${mobileOpen ? styles.menuBtnOpen : ""}`.trim()}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span className={styles.barLine} />
            <span className={styles.barLine} />
          </button>
        </div>
      </div>

      {/* Desktop Architectural Mega-Dropdown: Services */}
      {activeMenu === "services" && (
        <div
          className={styles.megaBackdrop}
          onMouseEnter={cancelCloseTimer}
          onMouseLeave={scheduleClose}
        >
          <div className={styles.megaRail}>
            <div className={styles.servicesMega}>
              {/* Left: All 7 Services in flush hairline architectural grid */}
              <div className={styles.servicesGridWrap}>
                <div className={styles.megaTopBar}>
                  <span className={styles.megaEyebrow}>Capabilities — 07 layers</span>
                  <Link
                    href="/services"
                    className={styles.megaAllLink}
                    onClick={() => setActiveMenu(null)}
                  >
                    View all services →
                  </Link>
                </div>

                <div className={styles.servicesGrid}>
                  {servicesData.map((service, i) => (
                    <Link
                      key={service.id}
                      href={`/services/${service.id}`}
                      className={styles.serviceItem}
                      onClick={() => setActiveMenu(null)}
                    >
                      <span className={styles.serviceIcon}>{service.icon}</span>
                      <div className={styles.serviceMeta}>
                        <div className={styles.serviceTitleRow}>
                          <span className={styles.serviceNum}>
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className={styles.serviceTitle}>{service.title}</span>
                          <span className={styles.serviceArrow} aria-hidden="true">
                            →
                          </span>
                        </div>
                        <p className={styles.serviceDesc}>{service.desc}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Right: Royal-indigo Fluted Glass Feature Card */}
              <div className={`${styles.megaAside} flutedGlass`}>
                <span className="eyebrow eyebrow-dark">Embedded Studio</span>
                <h3 className={styles.asideTitle}>
                  Every layer, <em>accounted for.</em>
                </h3>
                <p className={styles.asideText}>
                  From database schemas and distributed APIs to design systems and
                  sub-second conversion pages — pick the layer you need.
                </p>

                <div className={styles.asideLinks}>
                  <Link
                    href="/growth"
                    className={styles.asideQuickLink}
                    onClick={() => setActiveMenu(null)}
                  >
                    <span>Digital Engine (SEO & Funnels)</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                  <Link
                    href="/about"
                    className={styles.asideQuickLink}
                    onClick={() => setActiveMenu(null)}
                  >
                    <span>How the studio operates</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                </div>

                <div className={styles.asideCta}>
                  <Button
                    href="/contact"
                    variant="inverted"
                    className={styles.asideBtn}
                    onClick={() => setActiveMenu(null)}
                  >
                    Scope a project →
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Architectural Dropdown: Selected Work */}
      {activeMenu === "work" && (
        <div
          className={styles.megaBackdrop}
          onMouseEnter={cancelCloseTimer}
          onMouseLeave={scheduleClose}
        >
          <div className={styles.megaRail}>
            <div className={styles.workMega}>
              <div className={styles.megaTopBar}>
                <span className={styles.megaEyebrow}>Selected systems — 2025–2026</span>
                <Link
                  href="/works"
                  className={styles.megaAllLink}
                  onClick={() => setActiveMenu(null)}
                >
                  View all {projects.length} case studies →
                </Link>
              </div>
              <div className={styles.workGrid}>
                {featuredWork.map((project, i) => (
                  <Link
                    key={project.slug}
                    href={`/works/${project.slug}`}
                    className={styles.workItem}
                    onClick={() => setActiveMenu(null)}
                  >
                    <div className={styles.workTop}>
                      <span className={styles.serviceNum}>0{i + 1}</span>
                      <span className={styles.workSector}>
                        {project.sector} · {project.year}
                      </span>
                    </div>
                    <span className={styles.workClient}>{project.client}</span>
                    <span className={styles.workTitle}>{project.title}</span>
                    <div className={styles.workMetricRow}>
                      <strong className={styles.workMetricVal}>
                        {project.metrics[0]?.value}
                      </strong>
                      <span className={styles.workMetricLab}>
                        {project.metrics[0]?.label}
                      </span>
                      <span className={styles.serviceArrow} aria-hidden="true">
                        →
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer with Expandable Services */}
      <div className={`${styles.mobile} ${mobileOpen ? styles.mobileOpen : ""}`.trim()}>
        <nav className={styles.mobileNav} aria-label="Mobile">
          <div className={styles.mobileGroup}>
            <button
              type="button"
              className={styles.mobileAccordionBtn}
              aria-expanded={mobileServicesOpen}
              onClick={() => setMobileServicesOpen((v) => !v)}
            >
              <span className={styles.mobileLinkLeft}>
                <span className={styles.mobileNum}>01</span>
                <span>Services</span>
              </span>
              <Chevron open={mobileServicesOpen} />
            </button>

            {mobileServicesOpen && (
              <div className={styles.mobileServicesList}>
                {servicesData.map((service) => (
                  <Link
                    key={service.id}
                    href={`/services/${service.id}`}
                    className={styles.mobileServiceLink}
                    onClick={() => setMobileOpen(false)}
                  >
                    <span className={styles.mobileServiceIcon}>{service.icon}</span>
                    <span>{service.title}</span>
                  </Link>
                ))}
                <Link
                  href="/services"
                  className={styles.mobileServiceAll}
                  onClick={() => setMobileOpen(false)}
                >
                  Explore all services →
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/works"
            className={styles.mobileLink}
            onClick={() => setMobileOpen(false)}
          >
            <span className={styles.mobileNum}>02</span>
            Work
          </Link>

          <Link
            href="/about"
            className={styles.mobileLink}
            onClick={() => setMobileOpen(false)}
          >
            <span className={styles.mobileNum}>03</span>
            Studio
          </Link>

          <Link
            href="/growth"
            className={styles.mobileLink}
            onClick={() => setMobileOpen(false)}
          >
            <span className={styles.mobileNum}>04</span>
            Digital Engine
          </Link>

          <div onClick={() => setMobileOpen(false)} className={styles.mobileCtaWrap}>
            <Button href="/contact" variant="primary" className={styles.mobileCta}>
              Start a project →
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
