const FALLBACK_SITE_URL = "https://coredigital-blush.vercel.app";

function resolveSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim() || FALLBACK_SITE_URL;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return FALLBACK_SITE_URL;
    }
    const pathname = parsed.pathname.replace(/\/+$/, "");
    return `${parsed.origin}${pathname}`;
  } catch {
    return FALLBACK_SITE_URL;
  }
}

export const site = {
  name: "CoreDigital",
  url: resolveSiteUrl(),
  updatedAt: "2026-12-23",
  tagline: "Software engineering studio · Jakarta & SEA",
  email: "hello@coredigital.com",
  location: "Jakarta, Indonesia (serving SEA & remote)",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "6285389970663",
  whatsappDisplay: process.env.NEXT_PUBLIC_WHATSAPP_DISPLAY || "+62 853-8997-0663",
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || "https://cal.com/coredigital/15min",
  availability: "Accepting Q1 2027 projects",
  responseSla: "Replies within 1 business day (faster on WhatsApp)",
  founder: {
    name: "Darren Anthony Beltham",
    role: "Founder & Principal Software Engineer",
    linkedin: "https://www.linkedin.com/in/darrenanthonybeltham",
    portfolio: "https://darrenab.vercel.app",
  },
  nav: [
    { label: "Services", href: "/services" },
    { label: "Work", href: "/works" },
    { label: "Process", href: "/#process" },
    { label: "Pricing", href: "/pricing" },
  ],
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/darrenanthonybeltham" },
    { label: "Portfolio", href: "https://darrenab.vercel.app" },
  ],
  footer: {
    company: [
      { label: "Services", href: "/services" },
      { label: "Selected work", href: "/works" },
      { label: "How we work", href: "/#process" },
      { label: "Engagement models", href: "/pricing" },
      { label: "About the studio", href: "/about" },
      { label: "SEO & conversion audits", href: "/growth" },
      { label: "Resources hub", href: "/resources" },
      { label: "Contact", href: "/contact" },
    ],
    legal: [
      { label: "Security & Governance", href: "/security" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Data Processing (DPA)", href: "/dpa" },
      { label: "Warranty & Support", href: "/warranty" },
    ],
  },
};

export function getWhatsAppHref(message = "Hi CoreDigital, I'd like to discuss a web platform or automation project.") {
  const digits = site.whatsappNumber.replace(/[^\d]/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export type NavItem = (typeof site.nav)[number];
