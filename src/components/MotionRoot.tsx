"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { consumeCrossPageScroll, scrollToSectionId } from "@/lib/scrollToSection";

export default function MotionRoot() {
  const pathname = usePathname();

  useEffect(() => {
    const target = consumeCrossPageScroll();
    if (!target) return;
    const t = window.setTimeout(() => {
      scrollToSectionId(target);
    }, 80);
    return () => window.clearTimeout(t);
  }, [pathname]);

  return null;
}
