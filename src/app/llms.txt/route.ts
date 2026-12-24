import { site } from "@/data/site";
import { corePillars } from "@/data/services";
import { projects } from "@/data/projects";
import { insightsArticles } from "@/data/insights";

export function GET() {
  const lines = [
    `# ${site.name}`,
    `> Senior-led software engineering studio in Jakarta building custom web platforms, AI automation workflows, and conversion-focused builds across Southeast Asia.`,
    "",
    `- Website: ${site.url}`,
    `- Email: ${site.email}`,
    `- WhatsApp: ${site.whatsappDisplay}`,
    `- Founder: ${site.founder.name} (${site.founder.linkedin})`,
    `- Availability: ${site.availability}`,
    `- Ownership: 100% client Git & cloud ownership`,
    "",
    "## Core Services",
    ...corePillars.map((s) => `- [${s.title}](${site.url}/services/${s.id}): ${s.desc}`),
    "",
    "## Selected Case Studies",
    ...projects.map((p) => `- [${p.client}: ${p.title}](${site.url}/works/${p.slug}): ${p.outcome}`),
    "",
    "## Guides & Insights",
    ...insightsArticles.map((a) => `- [${a.title}](${site.url}/insights/${a.slug}): ${a.excerpt}`),
    "",
    "## Key Pages",
    `- [Engagement Models & Comparison](${site.url}/pricing)`,
    `- [Security & Governance](${site.url}/security)`,
    `- [Glossary](${site.url}/glossary)`,
    `- [Resources Hub](${site.url}/resources)`,
    `- [Contact](${site.url}/contact)`,
    `- [RSS Feed](${site.url}/rss.xml)`,
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
