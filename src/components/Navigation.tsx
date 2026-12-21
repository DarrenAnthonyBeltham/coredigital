"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { corePillars, specializedServices } from "@/data/services";
import { solutions } from "@/data/solutions";
import { getWhatsAppHref } from "@/data/site";
import { copy, type Locale } from "@/data/i18n";
import { queueCrossPageScroll, scrollToSectionId } from "@/lib/scrollToSection";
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
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Navigation({ locale = "id" }: { locale?: Locale }) {
  const t = copy[locale].nav;
  const homeBase = locale === "en" ? "/en" : "/";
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
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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
    const isOnHome = pathname === homeBase;
    if (isOnHome) {
      e.preventDefault();
      scrollToSectionId(sectionId);
      return;
    }
    queueCrossPageScroll(sectionId);
  };

  const waHref = getWhatsAppHref(
    locale === "id"
      ? "Halo CoreDigital, saya ingin diskusi pembuatan website atau aplikasi web custom."
      : "Hi CoreDigital, I'd like to discuss a custom web platform or automation project."
  );

  const isLightHeroRoute =
    pathname === "/" ||
    pathname === "/en" ||
    pathname === "/services" ||
    pathname.startsWith("/services/") ||
    pathname === "/works" ||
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
          <Link href={homeBase} className={styles.brand} aria-label="CoreDigital home">
            <BrandMark size={30} idPrefix="cd-nav" className={styles.mark} />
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
              {t.services}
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
              {t.work}
              <Chevron open={activeMenu === "work"} />
            </button>

            <Link
              href={homeBase}
              className={styles.link}
              onMouseEnter={() => setActiveMenu(null)}
              onClick={(e) => handleSectionLink(e, "process")}
            >
              {t.process}
            </Link>

            <Link
              href={homeBase}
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
            <Link
              href="/"
              className={`${styles.localeBtn} ${locale === "id" ? styles.localeActive : ""}`.trim()}
              hrefLang="id"
              aria-current={locale === "id" ? "page" : undefined}
            >
              ID
            </Link>
            <Link
              href="/en"
              className={`${styles.localeBtn} ${locale === "en" ? styles.localeActive : ""}`.trim()}
              hrefLang="en"
              aria-current={locale === "en" ? "page" : undefined}
            >
              EN
            </Link>
          </div>

          <Button href="/contact" className={styles.cta}>
            {t.cta}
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
              <div className={styles.servicesGridWrap}>
                <div className={styles.megaTopBar}>
                  <span className={styles.megaEyebrow}>{t.servicesEyebrow}</span>
                  <Link
                    href="/services"
                    className={styles.megaAllLink}
                    onClick={() => setActiveMenu(null)}
                  >
                    {t.allServices}
                  </Link>
                </div>

                {/* 3 Core Pillars */}
                <div className={styles.servicesGrid}>
                  {corePillars.map((service, i) => (
                    <Link
                      key={service.id}
                      href={`/services/${service.id}`}
                      className={`${styles.serviceItem} ${styles.servicePillar}`.trim()}
                      onClick={() => setActiveMenu(null)}
                    >
                      <span className={styles.serviceIcon}>{service.icon}</span>
                      <div className={styles.serviceMeta}>
                        <div className={styles.serviceTitleRow}>
                          <span className={styles.serviceNum}>0{i + 1}</span>
                          <span className={styles.serviceTitle}>
                            {locale === "en" ? service.titleEn : service.title}
                          </span>
                          <span className={styles.serviceArrow} aria-hidden="true">
                            →
                          </span>
                        </div>
                        <p className={styles.serviceDesc}>
                          {locale === "en" ? service.descEn : service.desc}
                        </p>
                      </div>
                    </Link>
                  ))}

                  {/* Plainly named SEO & Conversion Optimization entry */}
                  <Link
                    href="/growth"
                    className={styles.serviceItem}
                    onClick={() => setActiveMenu(null)}
                  >
                    <span className={styles.serviceIcon}>↗</span>
                    <div className={styles.serviceMeta}>
                      <div className={styles.serviceTitleRow}>
                        <span className={styles.serviceNum}>04</span>
                        <span className={styles.serviceTitle}>
                          {locale === "en"
                            ? "SEO & Conversion Audits"
                            : "Audit SEO & Konversi"}
                        </span>
                        <span className={styles.serviceArrow} aria-hidden="true">
                          →
                        </span>
                      </div>
                      <p className={styles.serviceDesc}>
                        {locale === "en"
                          ? "Technical SEO, Core Web Vitals speed tuning, and funnel conversion audits."
                          : "Audit SEO teknis, optimasi kecepatan Core Web Vitals, dan perbaikan alur konversi."}
                      </p>
                    </div>
                  </Link>
                </div>

                {/* Compact specialized links */}
                <div className={styles.specializedRow}>
                  {specializedServices.slice(0, 4).map((s) => (
                    <Link
                      key={s.id}
                      href={`/services/${s.id}`}
                      className={styles.specializedLink}
                      onClick={() => setActiveMenu(null)}
                    >
                      {locale === "en" ? s.titleEn : s.title}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Right: Royal-indigo Fluted Glass Feature Card */}
              <div className={`${styles.megaAside} flutedGlass`}>
                <span className="eyebrow eyebrow-dark">
                  {locale === "en" ? "Direct Engineering" : "Komunikasi Langsung"}
                </span>
                <h3 className={styles.asideTitle}>
                  {locale === "en" ? (
                    <>
                      Talk directly with the <em>builder.</em>
                    </>
                  ) : (
                    <>
                      Bicara langsung dengan <em>engineer.</em>
                    </>
                  )}
                </h3>
                <p className={styles.asideText}>
                  {locale === "en"
                    ? "No account managers or ticket queues. Get honest scope and a private quote before committing."
                    : "Tanpa perantara account manager atau antrean tiket. Dapatkan scope jujur dan penawaran privat sebelum mulai."}
                </p>

                <div className={styles.asideLinks}>
                  <Link
                    href={homeBase}
                    className={styles.asideQuickLink}
                    onClick={(e) => handleSectionLink(e, "pricing")}
                  >
                    <span>{locale === "id" ? "Model kerja sama" : "Engagement models"}</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                  <Link
                    href="/insights"
                    className={styles.asideQuickLink}
                    onClick={() => setActiveMenu(null)}
                  >
                    <span>{locale === "en" ? "Guides & insights" : "Panduan & insight"}</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                  <Link
                    href="/about"
                    className={styles.asideQuickLink}
                    onClick={() => setActiveMenu(null)}
                  >
                    <span>{locale === "en" ? "About the studio" : "Tentang studio"}</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                </div>

                <div className={styles.asideCta}>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noreferrer"
                    className={`btn btn-inverted ${styles.asideBtn}`}
                  >
                    <FaWhatsapp size={17} aria-hidden="true" />
                    {locale === "en" ? "Chat on WhatsApp" : "Chat via WhatsApp"}
                  </a>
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
                <span className={styles.megaEyebrow}>
                  {locale === "id" ? "Jenis Solusi & Sistem" : "Solution Blueprints"}
                </span>
                <Link
                  href="/services"
                  className={styles.megaAllLink}
                  onClick={() => setActiveMenu(null)}
                >
                  {t.allServices}
                </Link>
              </div>
              <div className={styles.workGrid}>
                {solutions.map((item, i) => {
                  const isId = locale === "id";
                  const h = (isId ? item.highlightsId : item.highlightsEn)[0];
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      className={styles.workItem}
                      onClick={() => setActiveMenu(null)}
                    >
                      <div className={styles.workTop}>
                        <span className={styles.serviceNum}>0{i + 1}</span>
                        <span className={styles.workSector}>
                          {isId ? item.categoryId : item.categoryEn}
                        </span>
                      </div>
                      <span className={styles.workClient}>
                        {isId ? item.tabTitleId : item.tabTitleEn}
                      </span>
                      <span className={styles.workTitle}>
                        {isId ? item.titleId : item.titleEn}
                      </span>
                      <div className={styles.workMetricRow}>
                        <strong className={styles.workMetricVal}>{h.value}</strong>
                        <span className={styles.workMetricLab}>{h.label}</span>
                        <span className={styles.serviceArrow} aria-hidden="true">
                          →
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      <div className={`${styles.mobile} ${mobileOpen ? styles.mobileOpen : ""}`.trim()}>
        <nav className={styles.mobileNav} aria-label="Mobile">
          <div className={styles.mobileLocaleRow}>
            <Link
              href="/"
              className={`${styles.mobileLocaleBtn} ${locale === "id" ? styles.localeActive : ""}`.trim()}
              onClick={() => setMobileOpen(false)}
            >
              Bahasa (ID)
            </Link>
            <Link
              href="/en"
              className={`${styles.mobileLocaleBtn} ${locale === "en" ? styles.localeActive : ""}`.trim()}
              onClick={() => setMobileOpen(false)}
            >
              English (EN)
            </Link>
          </div>

          <div className={styles.mobileGroup}>
            <button
              type="button"
              className={styles.mobileAccordionBtn}
              aria-expanded={mobileServicesOpen}
              onClick={() => setMobileServicesOpen((v) => !v)}
            >
              <span className={styles.mobileLinkLeft}>
                <span className={styles.mobileNum}>01</span>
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
                    <span>{locale === "en" ? service.titleEn : service.title}</span>
                  </Link>
                ))}
                <Link
                  href="/growth"
                  className={styles.mobileServiceLink}
                  onClick={() => setMobileOpen(false)}
                >
                  <span>
                    {locale === "en" ? "SEO & Conversion Audits" : "Audit SEO & Konversi"}
                  </span>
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
            href="/works"
            className={styles.mobileLink}
            onClick={() => setMobileOpen(false)}
          >
            <span className={styles.mobileNum}>02</span>
            {t.work}
          </Link>

          <Link
            href={homeBase}
            className={styles.mobileLink}
            onClick={(e) => handleSectionLink(e, "process")}
          >
            <span className={styles.mobileNum}>03</span>
            {t.process}
          </Link>

          <Link
            href={homeBase}
            className={styles.mobileLink}
            onClick={(e) => handleSectionLink(e, "pricing")}
          >
            <span className={styles.mobileNum}>04</span>
            {t.pricing}
          </Link>

          <div onClick={() => setMobileOpen(false)} className={styles.mobileCtaWrap}>
            <Button href="/contact" variant="primary" className={styles.mobileCta}>
              {t.cta} →
            </Button>
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className={`btn btn-ghost ${styles.mobileCta}`}
              style={{ marginTop: "0.65rem" }}
            >
              <FaWhatsapp size={17} aria-hidden="true" />
              {t.whatsapp}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
