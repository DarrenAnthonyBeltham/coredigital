"use client";

import dynamic from "next/dynamic";
import type { ServiceVisualKind } from "./ServiceHero3D";

const ServiceHero3D = dynamic(() => import("./ServiceHero3D"), {
  ssr: false,
  loading: () => (
    <div
      style={{
        width: "100%",
        height: "380px",
        borderRadius: "18px",
        background:
          "linear-gradient(145deg, #09112e 0%, #16225c 52%, #241b66 100%)",
        border: "1px solid rgba(165, 180, 252, 0.32)",
        display: "grid",
        placeItems: "center",
        fontFamily: "var(--font-mono)",
        fontSize: "0.7rem",
        letterSpacing: "0.08em",
        color: "#bae6fd",
      }}
    >
      Loading 3D preview…
    </div>
  ),
});

export default function ServiceHero3DClient({
  kind = "web",
}: {
  kind?: ServiceVisualKind;
}) {
  return <ServiceHero3D kind={kind} />;
}
