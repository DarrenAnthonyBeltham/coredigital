import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #3f2da0 0%, #261866 55%, #120b38 100%)",
          borderRadius: "40px",
          border: "4px solid rgba(152, 134, 247, 0.35)",
        }}
      >
        <svg width="136" height="136" viewBox="0 0 64 64" fill="none">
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
    ),
    {
      ...size,
    }
  );
}
