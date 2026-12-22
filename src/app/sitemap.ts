import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { servicesData } from "@/data/services";
import { projects } from "@/data/projects";
import { insightsArticles } from "@/data/insights";
import { industriesData } from "@/data/industries";
import { comparisonsData } from "@/data/comparisons";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticDate = new Date("2026-12-22");

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: site.url, lastModified: staticDate, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/services`, lastModified: staticDate, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/works`, lastModified: staticDate, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/pricing`, lastModified: staticDate, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/insights`, lastModified: staticDate, changeFrequency: "weekly", priority: 0.85 },
    { url: `${site.url}/resources`, lastModified: staticDate, changeFrequency: "weekly", priority: 0.8 },
    { url: `${site.url}/glossary`, lastModified: staticDate, changeFrequency: "monthly", priority: 0.75 },
    { url: `${site.url}/web-development-jakarta`, lastModified: staticDate, changeFrequency: "monthly", priority: 0.95 },
    { url: `${site.url}/web-development-singapore`, lastModified: staticDate, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/web-app-development`, lastModified: staticDate, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/ai-automation-services`, lastModified: staticDate, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/about`, lastModified: staticDate, changeFrequency: "monthly", priority: 0.75 },
    { url: `${site.url}/contact`, lastModified: staticDate, changeFrequency: "monthly", priority: 0.85 },
    { url: `${site.url}/growth`, lastModified: staticDate, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/security`, lastModified: staticDate, changeFrequency: "monthly", priority: 0.65 },
    { url: `${site.url}/dpa`, lastModified: staticDate, changeFrequency: "yearly", priority: 0.4 },
    { url: `${site.url}/warranty`, lastModified: staticDate, changeFrequency: "yearly", priority: 0.5 },
    { url: `${site.url}/privacy`, lastModified: staticDate, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site.url}/terms`, lastModified: staticDate, changeFrequency: "yearly", priority: 0.3 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = servicesData.map((s) => ({
    url: `${site.url}/services/${s.id}`,
    lastModified: staticDate,
    changeFrequency: "monthly",
    priority: s.pillar ? 0.9 : 0.75,
  }));

  const workRoutes: MetadataRoute.Sitemap = projects.map((p) => ({
    url: `${site.url}/works/${p.slug}`,
    lastModified: staticDate,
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
    lastModified: staticDate,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const comparisonRoutes: MetadataRoute.Sitemap = comparisonsData.map((c) => ({
    url: `${site.url}/vs/${c.slug}`,
    lastModified: staticDate,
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
