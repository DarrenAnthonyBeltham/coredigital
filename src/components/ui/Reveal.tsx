"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

interface Props {
  children: ReactNode;
  delay?: number;
  y?: number;
  once?: boolean;
  className?: string;
  eager?: boolean;
}

type ObserverEntryHandler = (isIntersecting: boolean) => void;

const handlers = new WeakMap<Element, ObserverEntryHandler>();
let sharedObserver: IntersectionObserver | null = null;

function getSharedObserver(): IntersectionObserver | null {
  if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
    return null;
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const cb = handlers.get(entry.target);
          if (cb) cb(entry.isIntersecting);
        }
      },
      { rootMargin: "0px 0px -32px 0px", threshold: 0.02 }
    );
  }
  return sharedObserver;
}

export default function Reveal({
  children,
  delay = 0,
  y = 10,
  once = true,
  className = "",
  eager = false,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(eager);
  const [settled, setSettled] = useState(eager);

  useEffect(() => {
    if (eager) return;
    const el = ref.current;
    if (!el) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = reduced ? null : getSharedObserver();

    if (!observer) {
      const id = window.requestAnimationFrame(() => {
        setVisible(true);
        setSettled(true);
      });
      return () => window.cancelAnimationFrame(id);
    }

    handlers.set(el, (isIntersecting) => {
      if (isIntersecting) {
        setVisible(true);
        if (once) {
          observer.unobserve(el);
          handlers.delete(el);
        }
      } else if (!once) {
        setVisible(false);
        setSettled(false);
      }
    });

    observer.observe(el);
    return () => {
      observer.unobserve(el);
      handlers.delete(el);
    };
  }, [eager, once]);

  if (eager) {
    return <div className={className}>{children}</div>;
  }

  const style = {
    "--reveal-y": `${y}px`,
    "--reveal-delay": `${delay}s`,
  } as CSSProperties;

  return (
    <div
      ref={ref}
      data-reveal=""
      style={style}
      className={`cdReveal ${visible ? "cdRevealVisible" : ""} ${settled ? "cdRevealSettled" : ""} ${className}`.trim()}
      onTransitionEnd={(e) => {
        if (e.target === ref.current && visible && !settled) {
          setSettled(true);
        }
      }}
    >
      {children}
    </div>
  );
}
