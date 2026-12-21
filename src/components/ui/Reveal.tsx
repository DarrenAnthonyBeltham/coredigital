"use client";

import { useEffect, useRef } from "react";
import { ReactNode } from "react";
import { loadGsap } from "@/lib/gsap";

interface Props {
  children: ReactNode;
  delay?: number;
  y?: number;
  once?: boolean;
  className?: string;
  eager?: boolean;
}

export default function Reveal({
  children,
  delay = 0,
  y = 24,
  once = true,
  className = "",
  eager = false,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (eager) return;
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.opacity = "1";
      el.style.transform = "none";
      return;
    }

    let cancelled = false;
    let anim: { kill: () => void; scrollTrigger?: { kill: () => void } } | undefined;

    loadGsap().then(({ gsap }) => {
      if (cancelled) return;
      anim = gsap.fromTo(
        el,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once,
          },
        }
      );
    });

    return () => {
      cancelled = true;
      anim?.scrollTrigger?.kill();
      anim?.kill();
    };
  }, [delay, y, once, eager]);

  return (
    <div
      ref={ref}
      data-reveal={eager ? undefined : true}
      className={className}
      style={eager ? undefined : { opacity: 0 }}
    >
      {children}
    </div>
  );
}
