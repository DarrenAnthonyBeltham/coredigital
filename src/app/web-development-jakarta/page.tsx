import KeywordLanding from "@/components/seo/KeywordLanding";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Custom Web Development Jakarta",
  description:
    "Custom web development in Jakarta built on Next.js. <1.2s LCP, 95+ Lighthouse scores, technical SEO and scalable architecture without slow templates.",
  path: "/web-development-jakarta",
  ogTitle: "Custom Web Development Jakarta | CoreDigital",
  ogDescription:
    "High-performance corporate websites, conversion landing pages and web platforms built by senior engineers in Jakarta.",
});

export default function WebsiteJakartaPage() {
  return (
    <KeywordLanding
      config={{
        path: "/web-development-jakarta",
        eyebrow: "Software Engineering Studio · Jakarta",
        h1Main: "Custom web development",
        h1Em: "in Jakarta",
        lead: "We build fast corporate websites, conversion-focused landing pages and Next.js platforms for companies in Jakarta and across Indonesia. Built without heavy plugins, ready to compete on Google, and 100% owned by your company.",
        serviceName: "Custom Web Development Jakarta",
        serviceDescription:
          "Custom business website development on Next.js with Core Web Vitals optimization, technical SEO and a scalable, English-first architecture.",
        waMessage:
          "Hi CoreDigital, I'm looking for custom web development in Jakarta for my business.",
        breadcrumbLabel: "Web Development Jakarta",
        relatedServiceHref: "/services/web-platforms",
        relatedServiceLabel: "Explore Web Platforms & SEO",
        highlights: [
          { value: "<1.2s", label: "Mobile LCP target" },
          { value: "95+", label: "Lighthouse engineering standard" },
          { value: "JSON-LD", label: "Technical SEO built in" },
          { value: "100%", label: "Client code ownership" },
        ],
        painTitle: "Why do so many corporate websites in Jakarta fail to generate leads?",
        pains: [
          {
            title: "Slow templates on mobile",
            desc: "Bloated plugins make visitors bounce before your offer even loads, wasting ad spend and organic traffic.",
          },
          {
            title: "Hard to compete on Google's first page",
            desc: "Messy URL structures, metadata, headings and schema keep search engines from properly reading your core services.",
          },
          {
            title: "Total dependence on your vendor",
            desc: "Many agencies hold the repository, hosting or domain, trapping companies in ongoing rental fees.",
          },
        ],
        deliverablesTitle: "The technical foundation you get from day one",
        deliverables: [
          {
            title: "Professional, responsive B2B design",
            desc: "A clean layout on desktop and mobile that immediately builds credibility with decision-makers.",
          },
          {
            title: "Technical SEO architecture & JSON-LD schema",
            desc: "Dedicated pages for each service, an automated sitemap.xml, accurate canonicals and LocalBusiness & Service structured data.",
          },
          {
            title: "WhatsApp integration & tracked lead forms",
            desc: "Every WhatsApp click, meeting booking and form submission is recorded cleanly through GA4/GTM events.",
          },
          {
            title: "100% source code & cloud ownership",
            desc: "Git repositories, domains and hosting accounts are created directly in your company's name, with full handover documentation.",
          },
        ],
        faqs: [
          {
            q: "Is your web development pricing published?",
            a: "All estimates are private and scoped to your business needs after a short WhatsApp chat or a 15-minute call.",
          },
          {
            q: "Can the website support multiple languages?",
            a: "Yes. We design a scalable multi-language structure complete with hreflang SEO tags to perform in local and regional markets such as Singapore and SEA.",
          },
          {
            q: "Who owns the domain, hosting and source code?",
            a: "100% owned by your company from day one. No locked-in rental systems and no hidden fees.",
          },
        ],
      }}
    />
  );
}
