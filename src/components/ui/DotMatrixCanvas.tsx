"use client";

import { useEffect, useRef } from "react";

interface Props {
  color?: string;
  accentColor?: string;
  spacing?: number;
  className?: string;
}

export default function DotMatrixCanvas({
  color = "rgba(188, 171, 251, 0.45)",
  accentColor = "rgba(133, 216, 248, 0.85)",
  spacing = 18,
  className = "",
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let width = 0;
    let height = 0;
    let inView = true;
    let pageVisible = document.visibilityState === "visible";

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(rect.width, 1);
      height = Math.max(rect.height, 1);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (timeMs: number) => {
      const t = timeMs * 0.0014;
      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / spacing);
      const rows = Math.ceil(height / spacing);
      const cx = width * 0.5;
      const cy = height * 0.45;
      const maxR = Math.hypot(width * 0.55, height * 0.6);

      for (let r = 0; r <= rows; r++) {
        for (let c = 0; c <= cols; c++) {
          const x = c * spacing + spacing * 0.5;
          const y = r * spacing + spacing * 0.5;
          const dist = Math.hypot(x - cx, y - cy);
          const radialFade = Math.max(0, 1 - dist / maxR);
          if (radialFade <= 0.04) continue;

          const wave = prefersReduced
            ? 0.55
            : 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(c * 0.55 + r * 0.42 - t * 1.8));
          const isSpark = !prefersReduced && Math.sin(c * 1.9 + r * 2.7 + t * 2.3) > 0.94;

          ctx.beginPath();
          ctx.arc(x, y, isSpark ? 2.1 : 1.35, 0, Math.PI * 2);
          ctx.fillStyle = isSpark ? accentColor : color;
          ctx.globalAlpha = radialFade * (isSpark ? 0.95 : wave * 0.72);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const tick = (timeMs: number) => {
      rafId = 0;
      if (!inView || !pageVisible) return;
      drawFrame(timeMs);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (prefersReduced || rafId || !inView || !pageVisible) return;
      rafId = window.requestAnimationFrame(tick);
    };

    resize();
    drawFrame(0);

    const ro = new ResizeObserver(() => {
      resize();
      if (prefersReduced || !inView || !pageVisible) {
        drawFrame(0);
      }
    });
    ro.observe(canvas);

    let io: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          inView = entries.some((entry) => entry.isIntersecting);
          if (inView && pageVisible) {
            startLoop();
          } else {
            stopLoop();
          }
        },
        { rootMargin: "120px" }
      );
      io.observe(canvas);
    }

    const onVisibilityChange = () => {
      pageVisible = document.visibilityState === "visible";
      if (pageVisible && inView) {
        startLoop();
      } else {
        stopLoop();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    if (!prefersReduced && inView && pageVisible) {
      startLoop();
    }

    return () => {
      stopLoop();
      ro.disconnect();
      io?.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [color, accentColor, spacing]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
      style={{ width: "100%", height: "100%", display: "block", pointerEvents: "none" }}
    />
  );
}
