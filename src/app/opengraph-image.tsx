import { ImageResponse } from "next/og";

export const alt = "CoreDigital — Web Platforms & AI Automation Studio · Jakarta & SEA";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#0f172a",
          color: "#f3f4f6",
          fontFamily: "system-ui, -apple-system, sans-serif",
          position: "relative",
        }}
      >
        {/* Top Row: Flat Monogram + Wordmark + Quiet Coordinate */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#161e2e",
                border: "1px solid rgba(248, 250, 252, 0.14)",
              }}
            >
              <svg width="40" height="40" viewBox="0 0 64 64" fill="none">
                <path
                  d="M29.5 21.5C27.2 19.3 24.1 18 20.8 18C13.8 18 9 23.8 9 32C9 40.2 13.8 46 20.8 46C24.2 46 27.3 44.6 29.6 42.3"
                  stroke="#8aa4ff"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M34.5 18.5H41.8C49.6 18.5 54.5 23.8 54.5 32C54.5 40.2 49.6 45.5 41.8 45.5H34.5V18.5Z"
                  stroke="#ffffff"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div style={{ display: "flex", fontSize: "34px", fontWeight: 500, letterSpacing: "-0.02em" }}>
              <span>core</span>
              <span style={{ color: "#8aa4ff" }}>digital</span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: "18px",
              color: "#9ca3af",
            }}
          >
            Software engineering studio · Jakarta &amp; SEA
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "960px" }}>
          <div
            style={{
              fontSize: "60px",
              fontWeight: 500,
              lineHeight: 1.08,
              letterSpacing: "-0.025em",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Next.js platforms and AI automation</span>
            <span style={{ color: "#8aa4ff" }}>engineered for production</span>
          </div>
          <div
            style={{
              fontSize: "24px",
              lineHeight: 1.45,
              color: "#9ca3af",
              maxWidth: "840px",
            }}
          >
            Custom web apps, invoice OCR approval flows, and B2B commerce built directly by senior engineers with full client code ownership.
          </div>
        </div>

        {/* Bottom Hairline Proof Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "28px",
            borderTop: "1px solid rgba(248, 250, 252, 0.12)",
          }}
        >
          <div style={{ display: "flex", gap: "48px" }}>
            {[
              { v: "ID · SG", l: "Regional SEA delivery" },
              { v: "<1.2s", l: "LCP target" },
              { v: "95+", l: "Lighthouse standard" },
              { v: "100%", l: "Client Git & cloud" },
            ].map((item) => (
              <div key={item.l} style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontSize: "28px", fontWeight: 500, color: "#f3f4f6" }}>
                  {item.v}
                </span>
                <span style={{ fontSize: "15px", color: "#9ca3af" }}>
                  {item.l}
                </span>
              </div>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "12px 24px",
              borderRadius: "8px",
              background: "#2b44d8",
              fontSize: "18px",
              fontWeight: 500,
              color: "#ffffff",
            }}
          >
            Accepting Q1 2027 projects
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
