"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FaArrowRight, FaWhatsapp } from "@/components/ui/Icons";
import { corePillars, specializedServices } from "@/data/services";
import { getWhatsAppHref } from "@/data/site";
import { getCopy } from "@/data/i18n";
import { queueCrossPageScroll, scrollToSectionId } from "@/lib/scrollToSection";
import { useLocale } from "./LocaleProvider";
import BrandMark from "./ui/BrandMark";
import Button from "./ui/Button";
import styles from "./Navigation.module.css";

type MenuKey = "services" | "work" | null;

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
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Navigation() {
  const { locale, isId, setLocale } = useLocale();
  const t = getCopy(locale).nav;
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);
  const [activeMenu, setActiveMenu] = useState<MenuKey>(null);
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const headerRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setActiveMenu(null);
    setMobileOpen(false);
  }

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
    let rafId: number | null = null;
    const update = () => {
      rafId = null;
      const next = window.scrollY > 12;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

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

  const handleSectionLink = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    setActiveMenu(null);
    setMobileOpen(false);
    const isOnHome = pathname === "/";
    if (isOnHome) {
      e.preventDefault();
      scrollToSectionId(sectionId);
      return;
    }
    queueCrossPageScroll(sectionId);
  };

  const waHref = getWhatsAppHref(
    "Hi CoreDigital, I'd like to discuss a custom web platform or automation project."
  );

  const isLightHeroRoute =
    pathname === "/" ||
    pathname === "/services" ||
    pathname.startsWith("/services/") ||
    pathname === "/works" ||
    pathname === "/growth" ||
    pathname === "/contact";

  return (
    <header
      ref={headerRef}
      className={`${styles.header} ${
        !scrolled && !activeMenu && !mobileOpen && isLightHeroRoute
          ? styles.heroBlend
          : ""
      } ${scrolled ? styles.scrolled : ""}`.trim()}
      onMouseLeave={scheduleClose}
    >
      <div className={styles.rail}>
        <div className={styles.leftZone}>
          <Link href="/" className={styles.brand} aria-label="CoreDigital home">
            <BrandMark size={28} />
            <span className={styles.wordmark}>
              core<span className={styles.wordmarkAccent}>digital</span>
            </span>
          </Link>

          <nav className={styles.nav} aria-label="Primary">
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
              {t.services}
              <Chevron open={activeMenu === "services"} />
            </button>

            <button
              type="button"
              className={`${styles.link} ${styles.dropdownTrigger} ${
                isActive("/resources") ||
                isActive("/insights") ||
                isActive("/glossary") ||
                isActive("/security") ||
                isActive("/vs") ||
                activeMenu === "work"
                  ? styles.active
                  : ""
              }`.trim()}
              aria-expanded={activeMenu === "work"}
              aria-haspopup="true"
              onMouseEnter={() => openMenu("work")}
              onClick={() =>
                setActiveMenu((prev) => (prev === "work" ? null : "work"))
              }
            >
              {t.work}
              <Chevron open={activeMenu === "work"} />
            </button>

            <Link
              href="/"
              className={styles.link}
              onMouseEnter={() => setActiveMenu(null)}
              onClick={(e) => handleSectionLink(e, "process")}
            >
              {t.process}
            </Link>

            <Link
              href="/"
              className={styles.link}
              onMouseEnter={() => setActiveMenu(null)}
              onClick={(e) => handleSectionLink(e, "pricing")}
            >
              {t.pricing}
            </Link>
          </nav>
        </div>

        <div className={styles.rightZone}>
          <div className={styles.localeSwitch} role="group" aria-label="Language switcher">
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`${styles.localeBtn} ${locale === "en" ? styles.localeActive : ""}`.trim()}
              aria-pressed={locale === "en"}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale("id")}
              className={`${styles.localeBtn} ${locale === "id" ? styles.localeActive : ""}`.trim()}
              aria-pressed={locale === "id"}
            >
              ID
            </button>
          </div>

          <Button href="/contact" className={styles.cta}>
            {t.cta}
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

      {/* Desktop Services Dropdown */}
      {activeMenu === "services" && (
        <div
          className={styles.megaBackdrop}
          onMouseEnter={cancelCloseTimer}
          onMouseLeave={scheduleClose}
        >
          <div className={styles.megaRail}>
            <div className={styles.servicesMega}>
              <div className={styles.servicesGridWrap}>
                <div className={styles.megaTopBar}>
                  <span className={styles.megaEyebrow}>{t.servicesEyebrow}</span>
                  <Link
                    href="/services"
                    className={styles.megaAllLink}
                    onClick={() => setActiveMenu(null)}
                  >
                    <span>{t.allServices}</span>
                    <FaArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>

                <div className={styles.servicesGrid}>
                  {corePillars.map((service, i) => (
                    <Link
                      key={service.id}
                      href={`/services/${service.id}`}
                      className={styles.serviceItem}
                      onClick={() => setActiveMenu(null)}
                    >
                      <span className={styles.serviceIcon}>{service.icon}</span>
                      <div className={styles.serviceMeta}>
                        <div className={styles.serviceTitleRow}>
                          <span className={styles.serviceNum}>{i + 1}</span>
                          <span className={styles.serviceTitle}>
                            {isId ? service.titleId : service.title}
                          </span>
                          <FaArrowRight size={14} className={styles.serviceArrow} aria-hidden="true" />
                        </div>
                        <p className={styles.serviceDesc}>
                          {isId ? service.descId : service.desc}
                        </p>
                      </div>
                    </Link>
                  ))}

                  <Link
                    href="/growth"
                    className={styles.serviceItem}
                    onClick={() => setActiveMenu(null)}
                  >
                    <span className={styles.serviceIcon}>
                      <FaArrowRight size={16} aria-hidden="true" />
                    </span>
                    <div className={styles.serviceMeta}>
                      <div className={styles.serviceTitleRow}>
                        <span className={styles.serviceNum}>4</span>
                        <span className={styles.serviceTitle}>
                          {isId ? "Audit SEO & Konversi" : "SEO & Conversion Audits"}
                        </span>
                        <FaArrowRight size={14} className={styles.serviceArrow} aria-hidden="true" />
                      </div>
                      <p className={styles.serviceDesc}>
                        {isId
                          ? "Audit SEO teknis, optimasi kecepatan Core Web Vitals, dan perbaikan alur konversi."
                          : "Technical SEO, Core Web Vitals speed tuning, and funnel conversion audits."}
                      </p>
                    </div>
                  </Link>
                </div>

                <div className={styles.specializedRow}>
                  {specializedServices.slice(0, 4).map((s) => (
                    <Link
                      key={s.id}
                      href={`/services/${s.id}`}
                      className={styles.specializedLink}
                      onClick={() => setActiveMenu(null)}
                    >
                      {isId ? s.titleId : s.title}
                    </Link>
                  ))}
                </div>
              </div>

              <div className={`${styles.megaAside} flutedGlass`}>
                <span className="eyebrow eyebrow-dark">
                  {isId ? "Komunikasi langsung" : "Direct engineering"}
                </span>
                <h3 className={styles.asideTitle}>
                  {isId ? "Bicara langsung dengan engineer" : "Talk directly with the builder"}
                </h3>
                <p className={styles.asideText}>
                  {isId
                    ? "Tanpa account manager atau antrean tiket. Dapatkan scope jujur dan penawaran privat sebelum mulai."
                    : "No account managers or ticket queues. Get honest scope and a private quote before committing."}
                </p>

                <div className={styles.asideLinks}>
                  <Link
                    href="/"
                    className={styles.asideQuickLink}
                    onClick={(e) => handleSectionLink(e, "pricing")}
                  >
                    <span>{isId ? "Model kerja sama" : "Engagement models"}</span>
                    <FaArrowRight size={14} aria-hidden="true" />
                  </Link>
                  <Link
                    href="/insights"
                    className={styles.asideQuickLink}
                    onClick={() => setActiveMenu(null)}
                  >
                    <span>{isId ? "Panduan & insight" : "Guides & insights"}</span>
                    <FaArrowRight size={14} aria-hidden="true" />
                  </Link>
                  <Link
                    href="/about"
                    className={styles.asideQuickLink}
                    onClick={() => setActiveMenu(null)}
                  >
                    <span>{isId ? "Tentang studio" : "About the studio"}</span>
                    <FaArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>

                <div className={styles.asideCta}>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noreferrer"
                    className={`btn btn-inverted ${styles.asideBtn}`}
                  >
                    <FaWhatsapp size={16} aria-hidden="true" />
                    {isId ? "Chat di WhatsApp" : "Chat on WhatsApp"}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Resources Dropdown */}
      {activeMenu === "work" && (
        <div
          className={styles.megaBackdrop}
          onMouseEnter={cancelCloseTimer}
          onMouseLeave={scheduleClose}
        >
          <div className={styles.megaRail}>
            <div className={styles.workMega}>
              <div className={styles.megaTopBar}>
                <span className={styles.megaEyebrow}>{t.workEyebrow}</span>
                <Link
                  href="/resources"
                  className={styles.megaAllLink}
                  onClick={() => setActiveMenu(null)}
                >
                  <span>{t.allWork}</span>
                  <FaArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
              <div className={styles.workGrid}>
                {[
                  {
                    tag: isId ? "Panduan" : "Playbooks",
                    title: isId ? "Panduan & Insights" : "Guides & Insights",
                    desc: isId
                      ? "Artikel praktis soal Next.js, Core Web Vitals, SEO teknis, dan otomasi AI OCR."
                      : "Practical guides on Next.js, Core Web Vitals, technical SEO, and AI OCR workflows.",
                    href: "/insights",
                    foot: isId ? "Baca panduan" : "Read guides",
                  },
                  {
                    tag: isId ? "Perbandingan" : "Comparisons",
                    title: isId ? "Custom vs Template & WordPress" : "Custom vs Templates & WordPress",
                    desc: isId
                      ? "Perbandingan jujur kapan sistem custom lebih tepat dibanding template."
                      : "Honest breakdowns comparing custom builds, WordPress plugins, and marketplaces.",
                    href: "/vs/wordpress",
                    foot: isId ? "Lihat perbandingan" : "Compare options",
                  },
                  {
                    tag: isId ? "Tata kelola" : "Trust & governance",
                    title: isId ? "Keamanan, NDA & Kepemilikan Kode" : "Security, NDA & Ownership",
                    desc: isId
                      ? "Ringkasan proses NDA, kontrol akses RBAC, keamanan HTTP, dan 100% kepemilikan repo."
                      : "Our real practices on NDAs, RBAC access control, security headers, and full repo ownership.",
                    href: "/security",
                    foot: isId ? "Lihat standar keamanan" : "Review security",
                  },
                ].map((item, i) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={styles.workItem}
                    onClick={() => setActiveMenu(null)}
                  >
                    <div className={styles.workTop}>
                      <span className={styles.serviceNum}>{i + 1}</span>
                      <span className={styles.workSector}>{item.tag}</span>
                    </div>
                    <span className={styles.workTitle}>{item.title}</span>
                    <p className={styles.workDesc}>{item.desc}</p>
                    <div className={styles.workMetricRow}>
                      <span className={styles.workMetricLab}>{item.foot}</span>
                      <FaArrowRight size={14} className={styles.serviceArrow} aria-hidden="true" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      <div className={`${styles.mobile} ${mobileOpen ? styles.mobileOpen : ""}`.trim()}>
        <nav className={styles.mobileNav} aria-label="Mobile">
          <div className={styles.mobileLocaleRow}>
            <button
              type="button"
              className={`${styles.mobileLocaleBtn} ${locale === "en" ? styles.localeActive : ""}`.trim()}
              onClick={() => {
                setLocale("en");
                setMobileOpen(false);
              }}
            >
              English (EN)
            </button>
            <button
              type="button"
              className={`${styles.mobileLocaleBtn} ${locale === "id" ? styles.localeActive : ""}`.trim()}
              onClick={() => {
                setLocale("id");
                setMobileOpen(false);
              }}
            >
              Bahasa (ID)
            </button>
          </div>

          <div className={styles.mobileGroup}>
            <button
              type="button"
              className={styles.mobileAccordionBtn}
              aria-expanded={mobileServicesOpen}
              onClick={() => setMobileServicesOpen((v) => !v)}
            >
              <span className={styles.mobileLinkLeft}>
                <span className={styles.mobileNum}>1</span>
                <span>{t.services}</span>
              </span>
              <Chevron open={mobileServicesOpen} />
            </button>

            {mobileServicesOpen && (
              <div className={styles.mobileServicesList}>
                {corePillars.map((service) => (
                  <Link
                    key={service.id}
                    href={`/services/${service.id}`}
                    className={styles.mobileServiceLink}
                    onClick={() => setMobileOpen(false)}
                  >
                    <span className={styles.mobileServiceIcon}>{service.icon}</span>
                    <span>{isId ? service.titleId : service.title}</span>
                  </Link>
                ))}
                <Link
                  href="/growth"
                  className={styles.mobileServiceLink}
                  onClick={() => setMobileOpen(false)}
                >
                  <span>{isId ? "Audit SEO & Konversi" : "SEO & Conversion Audits"}</span>
                </Link>
                <Link
                  href="/services"
                  className={styles.mobileServiceAll}
                  onClick={() => setMobileOpen(false)}
                >
                  {t.allServices}
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/resources"
            className={styles.mobileLink}
            onClick={() => setMobileOpen(false)}
          >
            <span className={styles.mobileNum}>2</span>
            {t.work}
          </Link>

          <Link
            href="/"
            className={styles.mobileLink}
            onClick={(e) => handleSectionLink(e, "process")}
          >
            <span className={styles.mobileNum}>3</span>
            {t.process}
          </Link>

          <Link
            href="/"
            className={styles.mobileLink}
            onClick={(e) => handleSectionLink(e, "pricing")}
          >
            <span className={styles.mobileNum}>4</span>
            {t.pricing}
          </Link>

          <div onClick={() => setMobileOpen(false)} className={styles.mobileCtaWrap}>
            <Button href="/contact" variant="primary" className={styles.mobileCta}>
              {t.cta}
            </Button>
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className={`btn btn-ghost ${styles.mobileCta}`}
            >
              <FaWhatsapp size={16} aria-hidden="true" />
              {t.whatsapp}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
