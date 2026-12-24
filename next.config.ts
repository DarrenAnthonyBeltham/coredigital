import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com https://www.google-analytics.com https://www.clarity.ms https://*.clarity.ms https://snap.licdn.com https://*.licdn.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.google-analytics.com https://*.google-analytics.com https://*.clarity.ms https://px.ads.linkedin.com https://www.linkedin.com",
  "font-src 'self' data:",
  `connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://*.clarity.ms https://px.ads.linkedin.com https://www.linkedin.com${isDev ? " ws: http://localhost:*" : ""}`,
  "frame-src https://www.googletagmanager.com",
  "media-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
  { key: "Origin-Agent-Cluster", value: "?1" },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), payment=(), usb=(), magnetometer=(), gyroscope=(), accelerometer=()",
  },
];

const nextConfig: NextConfig = {
  reactCompiler: true,
  poweredByHeader: false,
  trailingSlash: false,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      {
        source: "/api/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store, max-age=0" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
      {
        source: "/thank-you",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  async redirects() {
    return [
      // Legacy /work -> /works redirects
      { source: "/work", destination: "/works", permanent: true },
      { source: "/work/boxq", destination: "/works/boxq-procurement", permanent: true },
      { source: "/work/grailify", destination: "/works/grailify-marketplace", permanent: true },
      { source: "/work/planify", destination: "/works/planify-workspace", permanent: true },
      { source: "/work/carshroom", destination: "/works/carshroom-dealership", permanent: true },
      { source: "/work/coinlens", destination: "/works/coinlens-tracker", permanent: true },
      // Legacy locale routes -> English-only site
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:path*", destination: "/:path*", permanent: true },
      { source: "/id", destination: "/", permanent: true },
      { source: "/id/:path*", destination: "/:path*", permanent: true },
      // Legacy Indonesian SEO landing pages -> English slugs
      {
        source: "/jasa-pembuatan-website-jakarta",
        destination: "/web-development-jakarta",
        permanent: true,
      },
      {
        source: "/jasa-pembuatan-aplikasi-web",
        destination: "/web-app-development",
        permanent: true,
      },
      {
        source: "/jasa-otomasi-ai-bisnis",
        destination: "/ai-automation-services",
        permanent: true,
      },
      // Legacy Indonesian insight slug
      {
        source: "/insights/otomasi-input-invoice-approval-ai-ocr",
        destination: "/insights/invoice-ocr-approval-automation",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
