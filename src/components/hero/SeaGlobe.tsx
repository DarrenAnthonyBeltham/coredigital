"use client";

import { useEffect, useRef } from "react";
import type { Locale } from "@/data/i18n";
import styles from "./SeaGlobe.module.css";

interface City {
  name: string;
  code: string;
  lat: number;
  lon: number;
  primary?: boolean;
}

const CITIES: City[] = [
  { name: "Jakarta", code: "JKT · ID", lat: -6.2088, lon: 106.8456, primary: true },
  { name: "Singapore", code: "SIN · SG", lat: 1.3521, lon: 103.8198, primary: true },
  { name: "Kuala Lumpur", code: "KUL · MY", lat: 3.139, lon: 101.6869 },
  { name: "Bangkok", code: "BKK · TH", lat: 13.7563, lon: 100.5018 },
  { name: "Manila", code: "MNL · PH", lat: 14.5995, lon: 120.9842 },
  { name: "Bali", code: "DPS · ID", lat: -8.3405, lon: 115.092 },
  { name: "Surabaya", code: "SUB · ID", lat: -7.2575, lon: 112.7521 },
];

// Focused glowing arcs (primary ID <-> SG emphasized)
const ARCS: { from: string; to: string; primary?: boolean; speed: number; offset: number }[] = [
  { from: "Jakarta", to: "Singapore", primary: true, speed: 0.42, offset: 0 },
  { from: "Singapore", to: "Jakarta", primary: true, speed: 0.34, offset: 0.5 },
  { from: "Jakarta", to: "Bali", speed: 0.28, offset: 0.2 },
  { from: "Jakarta", to: "Surabaya", speed: 0.32, offset: 0.65 },
  { from: "Singapore", to: "Kuala Lumpur", speed: 0.36, offset: 0.15 },
  { from: "Singapore", to: "Bangkok", speed: 0.24, offset: 0.4 },
  { from: "Singapore", to: "Manila", speed: 0.22, offset: 0.72 },
  { from: "Jakarta", to: "Manila", speed: 0.19, offset: 0.3 },
];

// Rough bounding ellipses/polygons for recognizable Southeast Asia + surrounding land dot-map
function isLand(lat: number, lon: number): boolean {
  // Sumatra
  if (lat >= -5.9 && lat <= 5.6 && lon >= 95.3 && lon <= 106.0) {
    const t = (lat - -5.9) / 11.5;
    const centerLon = 105.6 - t * 9.8;
    if (Math.abs(lon - centerLon) < 2.2) return true;
  }
  // Java + Bali + Lombok
  if (lat >= -8.9 && lat <= -5.9 && lon >= 105.5 && lon <= 116.5) {
    const centerLat = -6.7 - ((lon - 105.5) / 11) * 1.8;
    if (Math.abs(lat - centerLat) < 1.15) return true;
  }
  // Kalimantan / Borneo
  if (lat >= -3.6 && lat <= 6.8 && lon >= 108.8 && lon <= 119.1) {
    const dx = (lon - 114.2) / 5.1;
    const dy = (lat - 1.5) / 5.2;
    if (dx * dx + dy * dy < 0.92) return true;
  }
  // Sulawesi (K shape)
  if (lat >= -5.5 && lat <= 1.8 && lon >= 118.8 && lon <= 125.0) {
    if (Math.abs(lon - 120.2) < 1.25 && lat > -5.5 && lat < 0.8) return true;
    if (Math.abs(lat - 0.6) < 0.85 && lon > 119.5 && lon < 124.8) return true;
    if (Math.abs(lat - -3.2) < 1.0 && lon > 120.0 && lon < 123.5) return true;
  }
  // Papua (western half hint)
  if (lat >= -8.5 && lat <= -0.5 && lon >= 131 && lon <= 145) {
    const dx = (lon - 138) / 7;
    const dy = (lat - -4.2) / 3.8;
    if (dx * dx + dy * dy < 0.85) return true;
  }
  // Malay Peninsula
  if (lat >= 1.2 && lat <= 10.5 && lon >= 99.0 && lon <= 104.3) {
    const t = (lat - 1.2) / 9.3;
    const centerLon = 103.6 - t * 3.8;
    if (Math.abs(lon - centerLon) < 1.8) return true;
  }
  // Mainland SE Asia (Thailand, Cambodia, Vietnam, Laos)
  if (lat >= 8.5 && lat <= 23.5 && lon >= 96 && lon <= 109.5) {
    const dx = (lon - 102.5) / 6.8;
    const dy = (lat - 15.8) / 7.8;
    if (dx * dx + dy * dy < 0.96) return true;
  }
  // Southern China edge
  if (lat >= 21.5 && lat <= 35 && lon >= 95 && lon <= 123) {
    return true;
  }
  // Philippines (Luzon + Visayas + Mindanao)
  if (lat >= 12.2 && lat <= 18.6 && lon >= 119.8 && lon <= 124.2) {
    const dx = (lon - 121.4) / 2.2;
    const dy = (lat - 15.4) / 3.3;
    if (dx * dx + dy * dy < 0.9) return true;
  }
  if (lat >= 6.0 && lat <= 10.2 && lon >= 122.0 && lon <= 126.5) {
    const dx = (lon - 124.4) / 2.1;
    const dy = (lat - 7.8) / 2.1;
    if (dx * dx + dy * dy < 0.9) return true;
  }
  // India + Myanmar coast hint
  if (lat >= 8 && lat <= 28 && lon >= 68 && lon <= 95) {
    const dx = (lon - 80) / 13;
    const dy = (lat - 21) / 13;
    if (dx * dx + dy * dy < 0.95) return true;
  }
  // Northern Australia
  if (lat >= -26 && lat <= -11.5 && lon >= 114 && lon <= 146) {
    const dx = (lon - 130) / 16.5;
    const dy = (lat - -20) / 8.8;
    if (dx * dx + dy * dy < 0.95) return true;
  }
  // Taiwan
  if (lat >= 21.8 && lat <= 25.3 && lon >= 120.0 && lon <= 122.0) return true;
  // Sri Lanka
  if (lat >= 6 && lat <= 9.8 && lon >= 79.6 && lon <= 81.9) return true;
  return false;
}

function latLonToVec3(latDeg: number, lonDeg: number): [number, number, number] {
  const lat = (latDeg * Math.PI) / 180;
  const lon = (lonDeg * Math.PI) / 180;
  const cosLat = Math.cos(lat);
  return [cosLat * Math.sin(lon), Math.sin(lat), cosLat * Math.cos(lon)];
}

function rotateY(v: [number, number, number], a: number): [number, number, number] {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return [v[0] * c + v[2] * s, v[1], -v[0] * s + v[2] * c];
}

function rotateX(v: [number, number, number], a: number): [number, number, number] {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return [v[0], v[1] * c - v[2] * s, v[1] * s + v[2] * c];
}

function slerp(
  a: [number, number, number],
  b: [number, number, number],
  t: number
): [number, number, number] {
  const dot = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const theta = Math.acos(dot);
  if (theta < 0.001) return a;
  const sinTheta = Math.sin(theta);
  const w1 = Math.sin((1 - t) * theta) / sinTheta;
  const w2 = Math.sin(t * theta) / sinTheta;
  return [a[0] * w1 + b[0] * w2, a[1] * w1 + b[1] * w2, a[2] * w1 + b[2] * w2];
}

// Precompute Fibonacci-style globe dot lattice once
const GLOBE_DOTS: { v: [number, number, number]; land: boolean }[] = [];
const NUM_DOTS = 1400;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
for (let i = 0; i < NUM_DOTS; i++) {
  const y = 1 - (i / (NUM_DOTS - 1)) * 2;
  const radius = Math.sqrt(Math.max(0, 1 - y * y));
  const theta = GOLDEN_ANGLE * i;
  const x = Math.cos(theta) * radius;
  const z = Math.sin(theta) * radius;
  const lat = (Math.asin(y) * 180) / Math.PI;
  const lon = (Math.atan2(x, z) * 180) / Math.PI;
  GLOBE_DOTS.push({ v: [x, y, z], land: isLand(lat, lon) });
}

export default function SeaGlobe({ locale = "id" }: { locale?: Locale }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dragRef = useRef({
    dragging: false,
    lastX: 0,
    lastY: 0,
    // Start centered squarely on Jakarta (lon ~106.8, lat ~0.5)
    yaw: (-106.8 * Math.PI) / 180,
    pitch: (2 * Math.PI) / 180,
    velYaw: 0,
    baseYaw: (-106.8 * Math.PI) / 180,
    basePitch: (2 * Math.PI) / 180,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      width = Math.max(260, Math.round(rect.width));
      height = Math.max(300, Math.round(rect.height));
      const dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, 1.5));
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const cityVecs = new Map<string, [number, number, number]>();
    CITIES.forEach((c) => cityVecs.set(c.name, latLonToVec3(c.lat, c.lon)));

    let rafId = 0;
    let inView = true;
    let running = false;
    const start = performance.now();

    const draw = () => {
      if (!inView || document.hidden) {
        running = false;
        return;
      }
      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(draw);
      }

      const t = (performance.now() - start) * 0.001;
      const d = dragRef.current;

      // Gentle breathing drift around Southeast Asia when not dragging
      let yaw = d.yaw;
      let pitch = d.pitch;
      if (!d.dragging) {
        if (!prefersReduced) {
          d.yaw += d.velYaw;
          d.velYaw *= 0.92;
          // Softly pull back toward ID/SG corridor
          d.yaw += (d.baseYaw + Math.sin(t * 0.25) * 0.16 - d.yaw) * 0.015;
          d.pitch += (d.basePitch + Math.cos(t * 0.2) * 0.05 - d.pitch) * 0.02;
        }
        yaw = d.yaw;
        pitch = d.pitch;
      }

      ctx.clearRect(0, 0, width, height);

      // Zoomed-in Stripe-style globe positioning
      const cx = width * 0.5;
      const cy = height * 0.54;
      const R = Math.min(width, height) * 0.52;

      const project = (v: [number, number, number]): { x: number; y: number; z: number } => {
        const ry = rotateY(v, yaw);
        const rx = rotateX(ry, pitch);
        return {
          x: cx + rx[0] * R,
          y: cy - rx[1] * R,
          z: rx[2],
        };
      };

      // Atmospheric sphere aura
      const aura = ctx.createRadialGradient(cx, cy, R * 0.65, cx, cy, R * 1.18);
      aura.addColorStop(0, "rgba(88, 78, 218, 0.2)");
      aura.addColorStop(0.58, "rgba(109, 194, 225, 0.18)");
      aura.addColorStop(1, "rgba(109, 194, 225, 0)");
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.18, 0, Math.PI * 2);
      ctx.fill();

      // Core globe gradient body (Stripe-style royal indigo + cyan rim)
      const bodyGrad = ctx.createRadialGradient(
        cx - R * 0.28,
        cy - R * 0.34,
        R * 0.1,
        cx,
        cy,
        R
      );
      bodyGrad.addColorStop(0, "#3b2c99");
      bodyGrad.addColorStop(0.55, "#21155a");
      bodyGrad.addColorStop(0.88, "#120b38");
      bodyGrad.addColorStop(1, "#0d072a");
      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      // Subtle rim highlight
      ctx.strokeStyle = "rgba(133, 216, 248, 0.4)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      // Subtle latitude graticule arcs
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R - 1, 0, Math.PI * 2);
      ctx.clip();

      ctx.strokeStyle = "rgba(152, 134, 247, 0.13)";
      ctx.lineWidth = 0.8;
      [-20, 0, 20].forEach((latDeg) => {
        ctx.beginPath();
        let started = false;
        for (let lonDeg = 60; lonDeg <= 155; lonDeg += 3) {
          const p = project(latLonToVec3(latDeg, lonDeg));
          if (p.z < -0.05) {
            started = false;
            continue;
          }
          if (!started) {
            ctx.moveTo(p.x, p.y);
            started = true;
          } else {
            ctx.lineTo(p.x, p.y);
          }
        }
        ctx.stroke();
      });

      // Render land & ocean dot matrix
      for (let i = 0; i < GLOBE_DOTS.length; i++) {
        const dot = GLOBE_DOTS[i];
        const p = project(dot.v);
        if (p.z <= 0) continue;

        const depth = Math.pow(p.z, 0.7);
        if (dot.land) {
          const r = 1.4 + depth * 1.4;
          ctx.fillStyle = `rgba(133, 216, 248, ${0.28 + depth * 0.68})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(152, 134, 247, ${0.06 + depth * 0.11})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 0.9, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();

      // Connection arcs + glowing traveling packets
      ARCS.forEach((arc) => {
        const vA = cityVecs.get(arc.from);
        const vB = cityVecs.get(arc.to);
        if (!vA || !vB) return;

        const steps = 32;
        const pts: { x: number; y: number; z: number }[] = [];
        const lift = arc.primary ? 0.16 : 0.14;

        for (let s = 0; s <= steps; s++) {
          const u = s / steps;
          const base = slerp(vA, vB, u);
          const arch = 1 + Math.sin(u * Math.PI) * lift;
          pts.push(project([base[0] * arch, base[1] * arch, base[2] * arch]));
        }

        // Draw arc curve
        ctx.beginPath();
        let moved = false;
        for (const p of pts) {
          if (p.z < -0.02) {
            moved = false;
            continue;
          }
          if (!moved) {
            ctx.moveTo(p.x, p.y);
            moved = true;
          } else {
            ctx.lineTo(p.x, p.y);
          }
        }
        ctx.strokeStyle = arc.primary
          ? "rgba(133, 216, 248, 0.9)"
          : "rgba(188, 171, 251, 0.42)";
        ctx.lineWidth = arc.primary ? 2.1 : 1.15;
        ctx.stroke();

        // Moving photon pulse along arc
        const head = (t * arc.speed + arc.offset) % 1;
        const idx = Math.floor(head * steps);
        const pHead = pts[Math.min(idx, steps)];
        if (pHead && pHead.z > 0.05) {
          const glowR = arc.primary ? 7 : 4.5;
          const pg = ctx.createRadialGradient(pHead.x, pHead.y, 0, pHead.x, pHead.y, glowR);
          pg.addColorStop(0, "rgba(255, 255, 255, 0.98)");
          pg.addColorStop(0.45, arc.primary ? "rgba(133, 216, 248, 0.85)" : "rgba(188, 171, 251, 0.65)");
          pg.addColorStop(1, "rgba(133, 216, 248, 0)");
          ctx.fillStyle = pg;
          ctx.beginPath();
          ctx.arc(pHead.x, pHead.y, glowR, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // City nodes & clean labels (Jakarta + Singapore prominent)
      CITIES.forEach((city, idx) => {
        const v = cityVecs.get(city.name);
        if (!v) return;
        const p = project(v);
        if (p.z < 0.08) return;

        // Expanding pulse ring on primary hubs
        if (city.primary) {
          const phase = (t * 0.75 + idx * 0.45) % 1;
          const ringR = 5 + phase * 18;
          ctx.strokeStyle = `rgba(133, 216, 248, ${(1 - phase) * 0.75})`;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(p.x, p.y, ringR, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Core node dot
        ctx.fillStyle = city.primary ? "#ffffff" : "#d9cefd";
        ctx.beginPath();
        ctx.arc(p.x, p.y, city.primary ? 4.2 : 2.6, 0, Math.PI * 2);
        ctx.fill();

        if (city.primary) {
          ctx.strokeStyle = "#49a1bf";
          ctx.lineWidth = 1.5;
          ctx.stroke();

          // Crisp minimal floating city tag
          const labelX = city.name === "Jakarta" ? p.x + 12 : p.x - 12;
          const labelY = city.name === "Jakarta" ? p.y + 10 : p.y - 12;
          ctx.font = "600 11px ui-monospace, Menlo, monospace";
          const metrics = ctx.measureText(city.code);
          const padX = 7;
          const boxW = metrics.width + padX * 2;
          const boxH = 20;
          const bx = city.name === "Jakarta" ? labelX : labelX - boxW;
          const by = labelY - boxH / 2;

          ctx.fillStyle = "rgba(13, 7, 42, 0.82)";
          ctx.strokeStyle = "rgba(133, 216, 248, 0.5)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(bx, by, boxW, boxH, 999);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = "#ffffff";
          ctx.textBaseline = "middle";
          ctx.fillText(city.code, bx + padX, by + boxH / 2 + 0.5);
        }
      });
    };

    const startLoop = () => {
      if (!running && inView && !document.hidden) {
        running = true;
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((e) => e.isIntersecting);
        if (inView) startLoop();
        else {
          window.cancelAnimationFrame(rafId);
          running = false;
        }
      },
      { threshold: 0.05 }
    );
    io.observe(wrap);

    const onVisibility = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(rafId);
        running = false;
      } else if (inView) {
        startLoop();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    draw();
    if (!prefersReduced) startLoop();

    return () => {
      window.cancelAnimationFrame(rafId);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      ro.disconnect();
    };
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current.dragging = true;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    dragRef.current.velYaw = 0;
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.dragging) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    dragRef.current.yaw -= dx * 0.006;
    dragRef.current.pitch = Math.max(-0.55, Math.min(0.6, dragRef.current.pitch + dy * 0.005));
    dragRef.current.velYaw = -dx * 0.0012;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragRef.current.dragging = false;
  };

  return (
    <div
      ref={wrapRef}
      className={styles.stage}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      aria-label={
        locale === "id"
          ? "Peta globe 3D Asia Tenggara yang menghubungkan Jakarta dan Singapura"
          : "Interactive 3D Southeast Asia globe connecting Jakarta and Singapore"
      }
      role="img"
    >
      {/* Top corridor badge */}
      <div className={styles.topHud}>
        <span className={styles.corridorPill}>
          <i aria-hidden="true" />
          ID ↔ SG · SEA NETWORK
        </span>
      </div>

      {/* Canvas Globe */}
      <canvas ref={canvasRef} className={styles.canvas} />

      {/* Subtle Floating Telemetry Labels */}
      <div className={`${styles.floatTag} ${styles.tagTopRight}`}>
        <span className={styles.tagVal}>&lt;1s</span>
        <span className={styles.tagLab}>LCP</span>
      </div>

      <div className={`${styles.floatTag} ${styles.tagMidLeft}`}>
        <span className={styles.tagDot} aria-hidden="true" />
        <span className={styles.tagVal}>Multi-locale</span>
        <span className={styles.tagLab}>ID · EN</span>
      </div>

      <div className={`${styles.floatTag} ${styles.tagBottomRight}`}>
        <span className={styles.tagVal}>99.9%</span>
        <span className={styles.tagLab}>Uptime</span>
      </div>
    </div>
  );
}
