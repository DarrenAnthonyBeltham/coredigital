import { site } from "@/data/site";
import { corePillars } from "@/data/services";
import { faqItems } from "@/data/faq";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function GlobalStudioSchema() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    logo: `${site.url}/icon.svg`,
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

  return (
    <>
      <JsonLd data={organizationSchema} />
      <JsonLd data={localBusinessSchema} />
    </>
  );
}

export function FaqSchema({ locale = "id" }: { locale?: "en" | "id" }) {
  const isId = locale === "id";
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: isId ? item.qId : item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: isId ? item.aId : item.a,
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
