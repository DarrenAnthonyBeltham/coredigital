import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { servicesData } from "@/data/services";
import { projects } from "@/data/projects";
import { insightsArticles } from "@/data/insights";
import { industriesData } from "@/data/industries";
import { comparisonsData } from "@/data/comparisons";

function latestDate(dates: string[], fallback: string): Date {
  const valid = dates
    .map((d) => new Date(d).getTime())
    .filter((t) => Number.isFinite(t));
  if (valid.length === 0) return new Date(fallback);
  return new Date(Math.max(...valid));
}

function projectDate(year: string, fallback: string): Date {
  const parsed = Number.parseInt(year, 10);
  if (!Number.isFinite(parsed) || parsed < 2020 || parsed > 2100) {
    return new Date(fallback);
  }
  const fallbackDate = new Date(fallback);
  const candidate = new Date(`${parsed}-12-01`);
  return candidate.getTime() > fallbackDate.getTime() ? fallbackDate : candidate;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUpdated = new Date(site.updatedAt);
  const latestInsightDate = latestDate(
    insightsArticles.map((a) => a.publishedAt),
    site.updatedAt
  );
  const latestProjectDate = latestDate(
    projects.map((p) => projectDate(p.year, site.updatedAt).toISOString()),
    site.updatedAt
  );

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: site.url, lastModified: siteUpdated, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/services`, lastModified: siteUpdated, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/works`, lastModified: latestProjectDate, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/pricing`, lastModified: siteUpdated, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/insights`, lastModified: latestInsightDate, changeFrequency: "weekly", priority: 0.85 },
    { url: `${site.url}/resources`, lastModified: latestInsightDate, changeFrequency: "weekly", priority: 0.8 },
    { url: `${site.url}/glossary`, lastModified: siteUpdated, changeFrequency: "monthly", priority: 0.75 },
    { url: `${site.url}/web-development-jakarta`, lastModified: siteUpdated, changeFrequency: "monthly", priority: 0.95 },
    { url: `${site.url}/web-development-singapore`, lastModified: siteUpdated, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/web-app-development`, lastModified: siteUpdated, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/ai-automation-services`, lastModified: siteUpdated, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/about`, lastModified: siteUpdated, changeFrequency: "monthly", priority: 0.75 },
    { url: `${site.url}/contact`, lastModified: siteUpdated, changeFrequency: "monthly", priority: 0.85 },
    { url: `${site.url}/growth`, lastModified: siteUpdated, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/security`, lastModified: siteUpdated, changeFrequency: "monthly", priority: 0.65 },
    { url: `${site.url}/dpa`, lastModified: siteUpdated, changeFrequency: "yearly", priority: 0.4 },
    { url: `${site.url}/warranty`, lastModified: siteUpdated, changeFrequency: "yearly", priority: 0.5 },
    { url: `${site.url}/privacy`, lastModified: siteUpdated, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site.url}/terms`, lastModified: siteUpdated, changeFrequency: "yearly", priority: 0.3 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = servicesData.map((s) => ({
    url: `${site.url}/services/${s.id}`,
    lastModified: siteUpdated,
    changeFrequency: "monthly",
    priority: s.pillar ? 0.9 : 0.75,
  }));

  const workRoutes: MetadataRoute.Sitemap = projects.map((p) => ({
    url: `${site.url}/works/${p.slug}`,
    lastModified: projectDate(p.year, site.updatedAt),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const insightRoutes: MetadataRoute.Sitemap = insightsArticles.map((a) => ({
    url: `${site.url}/insights/${a.slug}`,
    lastModified: new Date(a.publishedAt),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const industryRoutes: MetadataRoute.Sitemap = industriesData.map((ind) => ({
    url: `${site.url}/industries/${ind.slug}`,
    lastModified: siteUpdated,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const comparisonRoutes: MetadataRoute.Sitemap = comparisonsData.map((c) => ({
    url: `${site.url}/vs/${c.slug}`,
    lastModified: siteUpdated,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...workRoutes,
    ...insightRoutes,
    ...industryRoutes,
    ...comparisonRoutes,
  ];
}
