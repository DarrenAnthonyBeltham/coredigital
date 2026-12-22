import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} — Software Engineering Studio`,
    short_name: site.name,
    description:
      "Custom web applications, AI automation workflows, and high-performance Next.js platforms built in Jakarta for Southeast Asia.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#070e26",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
