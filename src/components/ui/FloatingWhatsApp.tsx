"use client";

import { usePathname } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa";
import { getWhatsAppHref } from "@/data/site";
import { trackEvent } from "@/lib/track";
import { useLocale } from "../LocaleProvider";
import styles from "./FloatingWhatsApp.module.css";

function getContextMessage(pathname: string, isId: boolean): { text: string; label: string } {
  if (pathname.startsWith("/services/ai-automation") || pathname.startsWith("/services/process-automation")) {
    return isId
      ? {
          text: "Halo CoreDigital, saya ingin diskusi otomasi AI OCR & alur approval untuk tim kami.",
          label: "Diskusi Otomasi",
        }
      : {
          text: "Hi CoreDigital, I'd like to discuss AI OCR automation & approval workflows for our team.",
          label: "Discuss Automation",
        };
  }
  if (pathname.startsWith("/services/ecommerce-conversion")) {
    return isId
      ? {
          text: "Halo CoreDigital, saya ingin diskusi redesign e-commerce & optimasi konversi.",
          label: "Diskusi E-Commerce",
        }
      : {
          text: "Hi CoreDigital, I'd like to discuss e-commerce redesign & conversion optimization.",
          label: "Discuss E-Commerce",
        };
  }
  if (pathname.startsWith("/services/web-platforms") || pathname.startsWith("/services/headless-cms")) {
    return isId
      ? {
          text: "Halo CoreDigital, saya ingin diskusi pembuatan platform web custom & SEO.",
          label: "Diskusi Website",
        }
      : {
          text: "Hi CoreDigital, I'd like to discuss a custom web platform & SEO.",
          label: "Discuss Website",
        };
  }
  if (pathname.startsWith("/ai-automation-services")) {
    return isId
      ? {
          text: "Halo CoreDigital, saya tertarik dengan jasa otomasi AI OCR & approval bisnis.",
          label: "Konsultasi AI",
        }
      : {
          text: "Hi CoreDigital, I'm interested in AI OCR & business approval automation services.",
          label: "AI Consultation",
        };
  }
  if (pathname.startsWith("/web-app-development")) {
    return isId
      ? {
          text: "Halo CoreDigital, saya tertarik dengan jasa pembuatan aplikasi web & dashboard custom.",
          label: "Konsultasi Aplikasi",
        }
      : {
          text: "Hi CoreDigital, I'm interested in custom web app & dashboard development.",
          label: "App Consultation",
        };
  }
  if (pathname.startsWith("/web-development-jakarta")) {
    return isId
      ? {
          text: "Halo CoreDigital, saya mencari jasa pembuatan website custom di Jakarta.",
          label: "Konsultasi Web",
        }
      : {
          text: "Hi CoreDigital, I'm looking for custom website development in Jakarta.",
          label: "Web Consultation",
        };
  }
  if (pathname.startsWith("/growth")) {
    return isId
      ? {
          text: "Halo CoreDigital, saya ingin audit SEO teknis & kecepatan website bisnis kami.",
          label: "Audit SEO Gratis",
        }
      : {
          text: "Hi CoreDigital, I'd like a technical SEO & site speed audit for our business website.",
          label: "Free SEO Audit",
        };
  }
  if (pathname.startsWith("/insights")) {
    return isId
      ? {
          text: "Halo CoreDigital, saya membaca panduan Anda dan ingin berdiskusi lebih lanjut.",
          label: "Tanya Engineer",
        }
      : {
          text: "Hi CoreDigital, I read your guide and would love to discuss further.",
          label: "Ask an Engineer",
        };
  }
  return isId
    ? {
        text: "Halo CoreDigital, saya ingin diskusi pembuatan website atau aplikasi web custom.",
        label: "Chat WhatsApp",
      }
    : {
        text: "Hi CoreDigital, I'd like to discuss a custom web platform or automation project.",
        label: "Chat on WhatsApp",
      };
}

export default function FloatingWhatsApp() {
  const pathname = usePathname() || "/";
  const { isId } = useLocale();
  const { text, label } = getContextMessage(pathname, isId);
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
