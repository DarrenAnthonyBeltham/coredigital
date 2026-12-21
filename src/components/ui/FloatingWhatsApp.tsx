"use client";

import { usePathname } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa";
import { getWhatsAppHref } from "@/data/site";
import { trackEvent } from "@/lib/track";
import styles from "./FloatingWhatsApp.module.css";

function getContextMessage(pathname: string): { text: string; label: string } {
  const isEn = pathname === "/en" || pathname.startsWith("/en/");

  if (pathname.startsWith("/services/ai-automation") || pathname.startsWith("/services/process-automation")) {
    return {
      text: "Halo CoreDigital, saya ingin diskusi Otomasi AI OCR & alur approval untuk tim kami.",
      label: "Diskusi Otomasi",
    };
  }
  if (pathname.startsWith("/services/ecommerce-conversion")) {
    return {
      text: "Halo CoreDigital, saya ingin diskusi redesign e-commerce & optimasi konversi.",
      label: "Diskusi E-Commerce",
    };
  }
  if (pathname.startsWith("/services/web-platforms") || pathname.startsWith("/services/headless-cms")) {
    return {
      text: "Halo CoreDigital, saya ingin diskusi pembuatan platform web custom & SEO.",
      label: "Diskusi Website",
    };
  }
  if (pathname.startsWith("/jasa-otomasi-ai-bisnis")) {
    return {
      text: "Halo CoreDigital, saya tertarik dengan jasa otomasi AI OCR & approval bisnis.",
      label: "Konsultasi AI",
    };
  }
  if (pathname.startsWith("/jasa-pembuatan-aplikasi-web")) {
    return {
      text: "Halo CoreDigital, saya tertarik dengan jasa pembuatan aplikasi web & dashboard custom.",
      label: "Konsultasi Aplikasi",
    };
  }
  if (pathname.startsWith("/jasa-pembuatan-website-jakarta")) {
    return {
      text: "Halo CoreDigital, saya mencari jasa pembuatan website custom di Jakarta.",
      label: "Konsultasi Web",
    };
  }
  if (pathname.startsWith("/growth")) {
    return {
      text: "Halo CoreDigital, saya ingin audit SEO teknis & kecepatan website bisnis kami.",
      label: "Audit SEO Gratis",
    };
  }
  if (pathname.startsWith("/insights")) {
    return {
      text: "Halo CoreDigital, saya membaca panduan di situs Anda dan ingin berdiskusi.",
      label: "Tanya Engineer",
    };
  }
  if (isEn) {
    return {
      text: "Hi CoreDigital, I'd like to discuss a custom web platform or automation project.",
      label: "Chat on WhatsApp",
    };
  }
  return {
    text: "Halo CoreDigital, saya ingin diskusi pembuatan website atau aplikasi web custom.",
    label: "Chat WhatsApp",
  };
}

export default function FloatingWhatsApp() {
  const pathname = usePathname() || "/";
  const { text, label } = getContextMessage(pathname);
  const href = getWhatsAppHref(text);

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={styles.fab}
      aria-label={`${label} (${pathname})`}
      onClick={() => trackEvent("whatsapp_click", { source: "floating", pathname })}
    >
      <span className={styles.pulse} aria-hidden="true" />
      <FaWhatsapp size={22} aria-hidden="true" />
      <span className={styles.label}>{label}</span>
    </a>
  );
}
