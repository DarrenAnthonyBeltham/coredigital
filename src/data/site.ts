export const site = {
  name: "CoreDigital",
  tagline: "Software engineering studio",
  email: "hello@coredigital.com",
  location: "Jakarta — remote worldwide",
  founded: "2026",
  nav: [
    { label: "Work", href: "/works" },
    { label: "Services", href: "/services" },
    { label: "Studio", href: "/about" },
    { label: "Growth", href: "/growth" },
  ],
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/darrenanthonybeltham" },
    { label: "Portfolio", href: "https://darrenab.vercel.app" },
    { label: "X / Twitter", href: "https://x.com" },
  ],
  footer: {
    company: [
      { label: "Selected work", href: "/works" },
      { label: "All services", href: "/services" },
      { label: "Studio", href: "/about" },
      { label: "Digital Engine", href: "/growth" },
      { label: "Contact", href: "/contact" },
    ],
  },
};

export type NavItem = (typeof site.nav)[number];
