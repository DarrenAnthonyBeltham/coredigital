import type { Metadata } from "next";
import { site } from "@/data/site";

export const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "CoreDigital | Custom Web App Development & AI Automation · Jakarta & SEA",
};

export function absoluteUrl(path = "/"): string {
  if (!path || path === "/") return site.url;
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  ogTitle?: string;
  ogDescription?: string;
  twitterTitle?: string;
  noindex?: boolean;
}

export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  ogTitle,
  ogDescription,
  twitterTitle,
  noindex = false,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const socialTitle = ogTitle ?? `${title} | CoreDigital`;
  const socialDescription = ogDescription ?? description;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      types: {
        "application/rss+xml": "/rss.xml",
      },
    },
    openGraph: {
      title: socialTitle,
      description: socialDescription,
      url,
      siteName: site.name,
      locale: "en_US",
      type,
      ...(publishedTime ? { publishedTime } : {}),
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: twitterTitle ?? socialTitle,
      description: socialDescription,
      images: [OG_IMAGE.url],
    },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
}
