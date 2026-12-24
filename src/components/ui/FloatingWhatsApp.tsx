"use client";

import { usePathname } from "next/navigation";
import { FaWhatsapp } from "@/components/ui/Icons";
import { getWhatsAppHref } from "@/data/site";
import { trackEvent } from "@/lib/track";
import { useLocale } from "../LocaleProvider";
import styles from "./FloatingWhatsApp.module.css";

function getContextMessage(pathname: string, isId: boolean): { text: string; label: string } {
  if (pathname.startsWith("/services/ai-automation") || pathname.startsWith("/services/process-automation")) {
    return isId
      ? {
          text: "Halo CoreDigital, saya ingin diskusi otomasi AI OCR & alur approval untuk tim kami.",
          label: "Diskusi otomasi",
        }
      : {
          text: "Hi CoreDigital, I'd like to discuss AI OCR automation & approval workflows for our team.",
          label: "Discuss automation",
        };
  }
  if (pathname.startsWith("/services/ecommerce-conversion")) {
    return isId
      ? {
          text: "Halo CoreDigital, saya ingin diskusi redesign e-commerce & optimasi konversi.",
          label: "Diskusi e-commerce",
        }
      : {
          text: "Hi CoreDigital, I'd like to discuss e-commerce redesign & conversion optimization.",
          label: "Discuss e-commerce",
        };
  }
  if (pathname.startsWith("/services/web-platforms") || pathname.startsWith("/services/headless-cms")) {
    return isId
      ? {
          text: "Halo CoreDigital, saya ingin diskusi pembuatan platform web custom & SEO.",
          label: "Diskusi website",
        }
      : {
          text: "Hi CoreDigital, I'd like to discuss a custom web platform & SEO.",
          label: "Discuss website",
        };
  }
  if (pathname.startsWith("/ai-automation-services")) {
    return isId
      ? {
          text: "Halo CoreDigital, saya tertarik dengan otomasi AI OCR & approval bisnis.",
          label: "Konsultasi AI",
        }
      : {
          text: "Hi CoreDigital, I'm interested in AI OCR & business approval automation services.",
          label: "AI consultation",
        };
  }
  if (pathname.startsWith("/web-app-development")) {
    return isId
      ? {
          text: "Halo CoreDigital, saya tertarik dengan pembuatan aplikasi web & dashboard custom.",
          label: "Konsultasi aplikasi",
        }
      : {
          text: "Hi CoreDigital, I'm interested in custom web app & dashboard development.",
          label: "App consultation",
        };
  }
  if (pathname.startsWith("/web-development-jakarta")) {
    return isId
      ? {
          text: "Halo CoreDigital, saya mencari tim pembuatan website custom di Jakarta.",
          label: "Konsultasi web",
        }
      : {
          text: "Hi CoreDigital, I'm looking for custom website development in Jakarta.",
          label: "Web consultation",
        };
  }
  if (pathname.startsWith("/growth")) {
    return isId
      ? {
          text: "Halo CoreDigital, saya ingin audit SEO teknis & kecepatan website bisnis kami.",
          label: "Audit SEO",
        }
      : {
          text: "Hi CoreDigital, I'd like a technical SEO & site speed audit for our business website.",
          label: "Request SEO audit",
        };
  }
  if (pathname.startsWith("/insights")) {
    return isId
      ? {
          text: "Halo CoreDigital, saya membaca panduan Anda dan ingin berdiskusi lebih lanjut.",
          label: "Tanya engineer",
        }
      : {
          text: "Hi CoreDigital, I read your guide and would like to discuss further.",
          label: "Ask an engineer",
        };
  }
  return isId
    ? {
        text: "Halo CoreDigital, saya ingin diskusi pembuatan website atau aplikasi web custom.",
        label: "Chat di WhatsApp",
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
      <FaWhatsapp size={18} aria-hidden="true" />
      <span className={styles.label}>{label}</span>
    </a>
  );
}
