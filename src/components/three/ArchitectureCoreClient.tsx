"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import type { CoreMode } from "./ArchitectureCore3D";
import ArchitectureStaticGraphic from "./ArchitectureStaticGraphic";

const ArchitectureCore3D = dynamic(() => import("./ArchitectureCore3D"), {
  ssr: false,
  loading: () => <ArchitectureStaticGraphic variant="light" />,
});

const ArchitectureCore3DDark = dynamic(() => import("./ArchitectureCore3D"), {
  ssr: false,
  loading: () => <ArchitectureStaticGraphic variant="dark" />,
});

export default function ArchitectureCoreClient({
  variant = "dark",
  initialMode = "core",
}: {
  variant?: "light" | "dark";
  initialMode?: CoreMode;
}) {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setIsDesktop(mq.matches && !reduced.matches);
    update();
    mq.addEventListener("change", update);
    reduced.addEventListener("change", update);
    return () => {
      mq.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
    };
  }, []);

  if (!isDesktop) {
    return <ArchitectureStaticGraphic variant={variant} />;
  }

  return variant === "dark" ? (
    <ArchitectureCore3DDark variant="dark" initialMode={initialMode} />
  ) : (
    <ArchitectureCore3D variant="light" initialMode={initialMode} />
  );
}
