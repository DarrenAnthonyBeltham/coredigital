import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  poweredByHeader: false,
  experimental: {
    optimizePackageImports: ["react-icons"],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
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
