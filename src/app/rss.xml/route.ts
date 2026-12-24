import { insightsArticles } from "@/data/insights";
import { site } from "@/data/site";

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function GET() {
  const items = insightsArticles
    .map(
      (a) => `    <item>
      <title>${escapeXml(a.title)}</title>
      <link>${site.url}/insights/${a.slug}</link>
      <guid>${site.url}/insights/${a.slug}</guid>
      <pubDate>${new Date(a.publishedAt).toUTCString()}</pubDate>
      <category>${escapeXml(a.category)}</category>
      <description>${escapeXml(a.description)}</description>
    </item>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(site.name)} | Guides &amp; Business Insights</title>
    <link>${site.url}/insights</link>
    <description>Practical guides on custom Next.js websites, AI OCR automation, technical SEO, and B2B conversion.</description>
    <language>en</language>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
