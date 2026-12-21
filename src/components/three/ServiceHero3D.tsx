"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import styles from "./ServiceHero3D.module.css";

export type ServiceVisualKind = "web" | "automation" | "commerce";

const VISUAL_META: Record<
  ServiceVisualKind,
  { tag: string; chips: { val: string; lab: string }[] }
> = {
  web: {
    tag: "HIGH-PERFORMANCE WEB PLATFORM",
    chips: [
      { val: "<1.2s", lab: "LCP" },
      { val: "95+", lab: "Lighthouse" },
      { val: "ID · EN", lab: "SEO" },
    ],
  },
  automation: {
    tag: "AI OCR & WORKFLOW ENGINE",
    chips: [
      { val: "AI OCR", lab: "Scan" },
      { val: "Multi-tier", lab: "Approval" },
      { val: "Auto", lab: "Payout" },
    ],
  },
  commerce: {
    tag: "COMMERCE & ANALYTICS CORE",
    chips: [
      { val: "Mobile 1st", lab: "Checkout" },
      { val: "Live KPI", lab: "Sync" },
      { val: "SEO", lab: "Catalog" },
    ],
  },
};

export function getServiceVisualKind(slug: string): ServiceVisualKind {
  if (slug === "ai-automation" || slug === "process-automation") return "automation";
  if (
    slug === "ecommerce-conversion" ||
    slug === "dashboards-ui" ||
    slug === "full-stack-apps" ||
    slug === "backend-apis"
  ) {
    return "commerce";
  }
  return "web";
}

export default function ServiceHero3D({ kind = "web" }: { kind?: ServiceVisualKind }) {
  const mountRef = useRef<HTMLDivElement>(null);
  const meta = VISUAL_META[kind];
  const dragRef = useRef({
    dragging: false,
    lastX: 0,
    lastY: 0,
    yaw: -0.35,
    pitch: 0.22,
    velYaw: 0,
  });

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "default",
      });
    } catch {
      return;
    }

    const rect = container.getBoundingClientRect();
    const width = Math.max(280, Math.round(rect.width || 440));
    const height = Math.max(280, Math.round(rect.height || 380));
    const dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 6.2);
    camera.lookAt(0, 0, 0);

    // Rich royal-indigo + cyan lighting rig
    scene.add(new THREE.AmbientLight(0xdbeafe, 1.1));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const cyanLight = new THREE.PointLight(0x38bdf8, 8, 16);
    cyanLight.position.set(-4, 2.2, 3);
    scene.add(cyanLight);

    const indigoLight = new THREE.PointLight(0x6366f1, 7, 16);
    indigoLight.position.set(4, -2, 3);
    scene.add(indigoLight);

    const rig = new THREE.Group();
    scene.add(rig);

    const updaters: ((t: number) => void)[] = [];

    if (kind === "web") {
      // =====================================================
      // WEB PLATFORM: Layered 3D Browser Window + Speed Conduits
      // =====================================================
      const frameMat = new THREE.MeshPhysicalMaterial({
        color: 0x1e2959,
        metalness: 0.25,
        roughness: 0.18,
        clearcoat: 1,
        transparent: true,
        opacity: 0.88,
      });

      // Back edge cache layer
      const backGeo = new THREE.BoxGeometry(3.2, 2.05, 0.1);
      const backLayer = new THREE.Mesh(
        backGeo,
        new THREE.MeshPhysicalMaterial({
          color: 0x3547e8,
          transparent: true,
          opacity: 0.42,
          roughness: 0.15,
          clearcoat: 1,
        })
      );
      backLayer.position.set(-0.22, -0.18, -0.55);
      backLayer.add(
        new THREE.LineSegments(
          new THREE.EdgesGeometry(backGeo),
          new THREE.LineBasicMaterial({ color: 0x818cf8, transparent: true, opacity: 0.9 })
        )
      );
      rig.add(backLayer);

      // Main Browser Frame
      const browserGeo = new THREE.BoxGeometry(3.1, 1.98, 0.12);
      const browser = new THREE.Mesh(browserGeo, frameMat);
      browser.add(
        new THREE.LineSegments(
          new THREE.EdgesGeometry(browserGeo),
          new THREE.LineBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.95 })
        )
      );
      rig.add(browser);

      // Top browser bar + 3 window dots
      const topBar = new THREE.Mesh(
        new THREE.BoxGeometry(3.04, 0.24, 0.04),
        new THREE.MeshStandardMaterial({ color: 0x0b1536, roughness: 0.3 })
      );
      topBar.position.set(0, 0.84, 0.075);
      browser.add(topBar);

      [0xf87171, 0xfbbf24, 0x34d399].forEach((c, i) => {
        const dot = new THREE.Mesh(
          new THREE.SphereGeometry(0.045, 14, 14),
          new THREE.MeshBasicMaterial({ color: c })
        );
        dot.position.set(-1.32 + i * 0.14, 0.84, 0.11);
        browser.add(dot);
      });

      // Elevated Hero Content Card (pops forward in 3D!)
      const heroCardGeo = new THREE.BoxGeometry(1.45, 1.05, 0.08);
      const heroCard = new THREE.Mesh(
        heroCardGeo,
        new THREE.MeshPhysicalMaterial({
          color: 0x38bdf8,
          emissive: 0x0284c7,
          emissiveIntensity: 0.32,
          transparent: true,
          opacity: 0.72,
          roughness: 0.12,
          clearcoat: 1,
        })
      );
      heroCard.position.set(0.68, 0.02, 0.38);
      heroCard.add(
        new THREE.LineSegments(
          new THREE.EdgesGeometry(heroCardGeo),
          new THREE.LineBasicMaterial({ color: 0xe0f2fe })
        )
      );
      rig.add(heroCard);

      // Left UI text bar blocks
      [0.45, 0.25, 0.05].forEach((y, i) => {
        const bar = new THREE.Mesh(
          new THREE.BoxGeometry(i === 2 ? 0.9 : 1.18, i === 0 ? 0.2 : 0.1, 0.05),
          new THREE.MeshStandardMaterial({
            color: i === 0 ? 0xffffff : 0x93c5fd,
            emissive: i === 0 ? 0x6366f1 : 0x3547e8,
            emissiveIntensity: i === 0 ? 0.25 : 0.1,
            roughness: 0.25,
          })
        );
        bar.position.set(-0.76, y, 0.2);
        rig.add(bar);
      });

      // CTA Button floating
      const ctaPill = new THREE.Mesh(
        new THREE.BoxGeometry(0.75, 0.22, 0.07),
        new THREE.MeshStandardMaterial({
          color: 0x4f63ff,
          emissive: 0x3547e8,
          emissiveIntensity: 0.65,
          roughness: 0.2,
        })
      );
      ctaPill.position.set(-0.98, -0.35, 0.32);
      rig.add(ctaPill);

      // Speed ring around platform
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(2.05, 0.016, 12, 96),
        new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.5 })
      );
      ring.rotation.x = Math.PI / 2.2;
      ring.rotation.y = 0.2;
      rig.add(ring);

      // Glowing photon speed packets orbiting the CDN ring
      const packets: { mesh: THREE.Mesh; offset: number; speed: number }[] = [];
      for (let i = 0; i < 6; i++) {
        const p = new THREE.Mesh(
          new THREE.SphereGeometry(0.06, 12, 12),
          new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0x7dd3fc : 0xffffff })
        );
        rig.add(p);
        packets.push({ mesh: p, offset: (i / 6) * Math.PI * 2, speed: 0.85 });
      }

      updaters.push((t) => {
        heroCard.position.z = 0.38 + Math.sin(t * 1.6) * 0.07;
        backLayer.position.z = -0.55 - Math.sin(t * 1.3) * 0.05;
        ring.rotation.z = t * 0.22;
        packets.forEach((pk) => {
          const a = t * pk.speed + pk.offset;
          pk.mesh.position.set(Math.cos(a) * 2.05, Math.sin(a) * 0.28, Math.sin(a) * 1.9);
        });
      });
    } else if (kind === "automation") {
      // =====================================================
      // AI AUTOMATION: Stacked Document Slabs + Glowing Scanner Beam
      // =====================================================
      const docs: THREE.Group[] = [];
      for (let i = 0; i < 4; i++) {
        const g = new THREE.Group();
        const docGeo = new THREE.BoxGeometry(1.7, 0.1, 2.1);
        const docMesh = new THREE.Mesh(
          docGeo,
          new THREE.MeshPhysicalMaterial({
            color: i === 0 ? 0x38bdf8 : 0x4f46e5,
            transparent: true,
            opacity: i === 0 ? 0.65 : 0.44,
            roughness: 0.16,
            clearcoat: 1,
          })
        );
        g.add(docMesh);
        g.add(
          new THREE.LineSegments(
            new THREE.EdgesGeometry(docGeo),
            new THREE.LineBasicMaterial({ color: i === 0 ? 0xe0f2fe : 0xa5b4fc })
          )
        );
        g.position.y = (1.5 - i) * 0.52;
        docs.push(g);
        rig.add(g);
      }

      // Glowing horizontal laser scan bar
      const scanner = new THREE.Mesh(
        new THREE.BoxGeometry(2.35, 0.05, 0.08),
        new THREE.MeshBasicMaterial({ color: 0x7dd3fc })
      );
      rig.add(scanner);

      // Orbiting AI node halo
      const halo = new THREE.Mesh(
        new THREE.TorusGeometry(1.85, 0.018, 12, 80),
        new THREE.MeshBasicMaterial({ color: 0x818cf8, transparent: true, opacity: 0.6 })
      );
      halo.rotation.x = Math.PI / 2;
      rig.add(halo);

      updaters.push((t) => {
        scanner.position.y = Math.sin(t * 1.8) * 0.95;
        scanner.position.z = 1.05;
        halo.rotation.z = t * 0.35;
        docs.forEach((d, idx) => {
          d.rotation.y = Math.sin(t * 0.9 + idx * 0.6) * 0.08;
        });
      });
    } else {
      // =====================================================
      // COMMERCE & ANALYTICS: 3D Live Bar Chart on Floating Slab
      // =====================================================
      const baseGeo = new THREE.BoxGeometry(3.0, 0.14, 2.0);
      const base = new THREE.Mesh(
        baseGeo,
        new THREE.MeshPhysicalMaterial({
          color: 0x1e2959,
          metalness: 0.3,
          roughness: 0.2,
          clearcoat: 1,
        })
      );
      base.position.y = -0.85;
      base.add(
        new THREE.LineSegments(
          new THREE.EdgesGeometry(baseGeo),
          new THREE.LineBasicMaterial({ color: 0x7dd3fc })
        )
      );
      rig.add(base);

      const bars: { mesh: THREE.Mesh; baseH: number; phase: number }[] = [];
      const barColors = [0x4f63ff, 0x6366f1, 0x3b82f6, 0x0ea5e9, 0x38bdf8, 0x7dd3fc];
      barColors.forEach((col, i) => {
        const baseH = 0.55 + i * 0.22;
        const m = new THREE.Mesh(
          new THREE.BoxGeometry(0.32, 1, 0.38),
          new THREE.MeshPhysicalMaterial({
            color: col,
            emissive: col,
            emissiveIntensity: 0.28,
            roughness: 0.18,
            clearcoat: 0.9,
          })
        );
        m.position.set(-1.1 + i * 0.44, -0.78 + baseH / 2, 0.15);
        m.scale.y = baseH;
        rig.add(m);
        bars.push({ mesh: m, baseH, phase: i * 0.6 });
      });

      const halo = new THREE.Mesh(
        new THREE.TorusGeometry(2.0, 0.015, 12, 80),
        new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.48 })
      );
      halo.rotation.x = Math.PI / 2;
      halo.position.y = -0.85;
      rig.add(halo);

      updaters.push((t) => {
        halo.rotation.z = -t * 0.24;
        bars.forEach((b) => {
          const h = Math.max(0.28, b.baseH + Math.sin(t * 1.9 + b.phase) * 0.24);
          b.mesh.scale.y = h;
          b.mesh.position.y = -0.78 + h / 2;
        });
      });
    }

    // Subtle floating ambient dust particles
    const dustCount = 48;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const r = 2.2 + Math.random() * 1.6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      dustPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      dustPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      dustPos[i * 3 + 2] = r * Math.cos(phi);
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    const dust = new THREE.Points(
      dustGeo,
      new THREE.PointsMaterial({ color: 0x7dd3fc, size: 0.05, transparent: true, opacity: 0.72 })
    );
    rig.add(dust);

    const ro = new ResizeObserver((entries) => {
      for (const e of entries) {
        const w = Math.round(e.contentRect.width);
        const h = Math.round(e.contentRect.height);
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h, false);
        }
      }
    });
    ro.observe(container);

    let rafId = 0;
    let running = false;
    let inView = true;
    const start = performance.now();

    const renderFrame = (scheduleNext = true) => {
      if (!inView || document.hidden) {
        running = false;
        return;
      }
      if (scheduleNext) {
        rafId = window.requestAnimationFrame(() => renderFrame(true));
      }
      const t = (performance.now() - start) * 0.001;
      const d = dragRef.current;

      if (!d.dragging) {
        d.yaw += d.velYaw;
        d.velYaw *= 0.92;
        d.yaw += (Math.sin(t * 0.35) * 0.28 - 0.25 - d.yaw) * 0.018;
        d.pitch += (0.2 + Math.cos(t * 0.28) * 0.06 - d.pitch) * 0.02;
      }
      d.pitch = Math.max(-0.5, Math.min(0.65, d.pitch));

      rig.rotation.y = d.yaw;
      rig.rotation.x = d.pitch;
      rig.position.y = Math.sin(t * 1.1) * 0.06;

      updaters.forEach((fn) => fn(t));
      dust.rotation.y = -t * 0.08;

      renderer.render(scene, camera);
    };

    const startLoop = () => {
      if (!running && inView && !document.hidden) {
        running = true;
        rafId = window.requestAnimationFrame(() => renderFrame(true));
      }
    };

    renderFrame(false);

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
    io.observe(container);

    const onVisibility = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(rafId);
        running = false;
      } else if (inView) {
        startLoop();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    startLoop();

    return () => {
      window.cancelAnimationFrame(rafId);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      ro.disconnect();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments || obj instanceof THREE.Points) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material?.dispose();
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [kind]);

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
    dragRef.current.yaw += dx * 0.008;
    dragRef.current.pitch += dy * 0.006;
    dragRef.current.velYaw = dx * 0.002;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragRef.current.dragging = false;
  };

  return (
    <div className={styles.stage}>
      <div className={styles.topHud}>
        <span className={styles.tag}>
          <i aria-hidden="true" />
          {meta.tag}
        </span>
      </div>

      <div
        ref={mountRef}
        className={styles.viewport}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        role="application"
        aria-label={`Interactive 3D visualization for ${meta.tag}`}
      />

      <div className={styles.bottomHud}>
        {meta.chips.map((c) => (
          <div key={c.lab} className={styles.chip}>
            <strong>{c.val}</strong>
            <span>{c.lab}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
