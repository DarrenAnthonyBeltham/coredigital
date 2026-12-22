"use client";

import ServiceHero3D, { type ServiceVisualKind } from "./ServiceHero3D";

export default function ServiceHero3DClient({
  kind = "web",
}: {
  kind?: ServiceVisualKind;
}) {
  return <ServiceHero3D kind={kind} />;
}
