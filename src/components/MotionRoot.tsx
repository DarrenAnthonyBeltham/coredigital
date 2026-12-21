"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { loadGsap } from "@/lib/gsap";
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
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let cancelled = false;
    let ctx: { revert: () => void } | undefined;
    let timer: number | undefined;

    loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (cancelled) return;

      ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const speed = parseFloat(el.dataset.speed || "0.12");
          const trigger = el.closest("section") || el;
          gsap.to(el, {
            yPercent: speed * 100,
            ease: "none",
            scrollTrigger: {
              trigger,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-line]").forEach((el) => {
          gsap.fromTo(
            el,
            { scaleX: 0 },
            {
              scaleX: 1,
              transformOrigin: "left center",
              duration: 1.1,
              ease: "power3.inOut",
              scrollTrigger: { trigger: el, start: "top 92%", once: true },
            }
          );
        });
      });

      timer = window.setTimeout(() => ScrollTrigger.refresh(), 300);
    });

    return () => {
      cancelled = true;
      if (timer) window.clearTimeout(timer);
      ctx?.revert();
    };
  }, []);

  return null;
}
