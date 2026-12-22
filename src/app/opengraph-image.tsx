import { ImageResponse } from "next/og";

export const alt = "CoreDigital — Custom Web Development & AI Automation · Jakarta & SEA";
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
          background:
            "radial-gradient(circle at 88% 18%, rgba(117, 101, 245, 0.52) 0%, rgba(43, 29, 111, 0) 52%), radial-gradient(circle at 12% 92%, rgba(109, 194, 225, 0.28) 0%, rgba(18, 11, 56, 0) 48%), linear-gradient(135deg, #120b38 0%, #24165f 52%, #392888 100%)",
          color: "#ffffff",
          fontFamily: "system-ui, -apple-system, sans-serif",
          position: "relative",
        }}
      >
        {/* Top Row: Monogram + Wordmark + Eyebrow */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "62px",
                height: "62px",
                borderRadius: "16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "linear-gradient(135deg, #3f2da0 0%, #191046 100%)",
                border: "2px solid rgba(152, 134, 247, 0.48)",
              }}
            >
              <svg width="44" height="44" viewBox="0 0 64 64" fill="none">
                <path
                  d="M29.5 21.5C27.2 19.3 24.1 18 20.8 18C13.8 18 9 23.8 9 32C9 40.2 13.8 46 20.8 46C24.2 46 27.3 44.6 29.6 42.3"
                  stroke="#85d8f8"
                  strokeWidth="6.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M34.5 18.5H41.8C49.6 18.5 54.5 23.8 54.5 32C54.5 40.2 49.6 45.5 41.8 45.5H34.5V18.5Z"
                  stroke="#ffffff"
                  strokeWidth="6.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div style={{ display: "flex", fontSize: "38px", fontWeight: 700, letterSpacing: "-0.03em" }}>
              <span>core</span>
              <span style={{ color: "#85d8f8" }}>digital</span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 20px",
              borderRadius: "999px",
              border: "1px solid rgba(152, 134, 247, 0.45)",
              background: "rgba(57, 40, 136, 0.55)",
              fontSize: "16px",
              letterSpacing: "0.08em",
              color: "#d9cefd",
              textTransform: "uppercase",
            }}
          >
            SOFTWARE ENGINEERING STUDIO · JAKARTA &amp; SEA
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "960px" }}>
          <div
            style={{
              fontSize: "66px",
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: "-0.025em",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Custom web apps &amp; automation</span>
            <span style={{ color: "#85d8f8" }}>built to scale operations.</span>
          </div>
          <div
            style={{
              fontSize: "26px",
              lineHeight: 1.4,
              color: "rgba(248, 245, 254, 0.82)",
              maxWidth: "840px",
            }}
          >
            High-performance Next.js platforms, AI OCR workflows, and
            conversion-focused design — without agency bloat.
          </div>
        </div>

        {/* Bottom Proof Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "28px",
            borderTop: "1px solid rgba(152, 134, 247, 0.35)",
          }}
        >
          <div style={{ display: "flex", gap: "44px" }}>
            {[
              { v: "5", l: "SEA markets" },
              { v: "<1.2s", l: "Production LCP" },
              { v: "95+", l: "Lighthouse Perf" },
              { v: "100%", l: "Client-owned" },
            ].map((item) => (
              <div key={item.l} style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontSize: "30px", fontWeight: 700, color: "#85d8f8" }}>
                  {item.v}
                </span>
                <span style={{ fontSize: "15px", color: "#d9cefd", letterSpacing: "0.02em" }}>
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
              borderRadius: "999px",
              background: "#584eda",
              border: "1px solid rgba(133, 216, 248, 0.35)",
              fontSize: "18px",
              fontWeight: 600,
              color: "#ffffff",
            }}
          >
            Accepting Q1 2027 projects →
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
