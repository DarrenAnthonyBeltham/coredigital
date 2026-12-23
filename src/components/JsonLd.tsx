import { site } from "@/data/site";
import { corePillars } from "@/data/services";
import { faqItems } from "@/data/faq";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function GlobalStudioSchema() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    logo: {
      "@type": "ImageObject",
      url: `${site.url}/logo-512.png`,
      width: 512,
      height: 512,
    },
    email: site.email,
    sameAs: site.socials.map((s) => s.href),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: site.email,
      telephone: `+${site.whatsappNumber.replace(/[^\d]/g, "")}`,
      areaServed: ["ID", "SG", "MY", "PH", "TH"],
      availableLanguage: ["English", "Indonesian"],
    },
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "CoreDigital — Software Engineering Studio",
    url: site.url,
    image: `${site.url}/opengraph-image`,
    email: site.email,
    telephone: `+${site.whatsappNumber.replace(/[^\d]/g, "")}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Jakarta",
      addressRegion: "DKI Jakarta",
      addressCountry: "ID",
    },
    areaServed: ["Indonesia", "Singapore", "Malaysia", "Philippines", "Thailand"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Software Engineering & Web Development Services",
      itemListElement: corePillars.map((p) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: p.title,
          description: p.desc,
          url: `${site.url}/services/${p.id}`,
          provider: { "@type": "Organization", name: site.name },
        },
      })),
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.url,
    inLanguage: ["en", "id"],
  };

  const founderSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.founder.name,
    jobTitle: site.founder.role,
    url: `${site.url}/about`,
    worksFor: { "@type": "Organization", name: site.name, url: site.url },
    sameAs: [site.founder.linkedin, site.founder.portfolio],
  };

  return (
    <>
      <JsonLd data={organizationSchema} />
      <JsonLd data={localBusinessSchema} />
      <JsonLd data={websiteSchema} />
      <JsonLd data={founderSchema} />
    </>
  );
}

export function FaqSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return <JsonLd data={schema} />;
}

export function BreadcrumbSchema({
  items,
}: {
  items: { name: string; path: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path.startsWith("http") ? item.path : `${site.url}${item.path}`,
    })),
  };

  return <JsonLd data={schema} />;
}
