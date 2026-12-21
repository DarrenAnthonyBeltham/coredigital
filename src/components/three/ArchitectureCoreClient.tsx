"use client";

import dynamic from "next/dynamic";
import type { CoreMode } from "./ArchitectureCore3D";

const ArchitectureCore3D = dynamic(() => import("./ArchitectureCore3D"), {
  ssr: false,
  loading: () => (
    <div
      style={{
        width: "100%",
        minHeight: "430px",
        borderRadius: "24px",
        background: "rgba(24, 15, 68, 0.55)",
        border: "1px solid #4d38ad",
        display: "grid",
        placeItems: "center",
        fontFamily: "var(--font-mono)",
        fontSize: "0.72rem",
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        color: "#bcabfb",
      }}
    >
      Loading 3D Core…
    </div>
  ),
});

export default function ArchitectureCoreClient({
  variant = "dark",
  initialMode = "core",
}: {
  variant?: "light" | "dark";
  initialMode?: CoreMode;
}) {
  return <ArchitectureCore3D variant={variant} initialMode={initialMode} />;
}
