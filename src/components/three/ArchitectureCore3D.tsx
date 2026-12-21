"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { startSoftware3DFallback } from "./software3DFallback";
import styles from "./ArchitectureCore3D.module.css";

function canUseWebGL(): boolean {
  try {
    const testCanvas = document.createElement("canvas");
    const opts: WebGLContextAttributes = {
      alpha: true,
      antialias: true,
      failIfMajorPerformanceCaveat: false,
    };
    return Boolean(
      testCanvas.getContext("webgl2", opts) ||
        testCanvas.getContext("webgl", opts) ||
        testCanvas.getContext("experimental-webgl", opts)
    );
  } catch {
    return false;
  }
}

export type CoreMode = "stack" | "mesh" | "core";

interface Props {
  variant?: "light" | "dark";
  initialMode?: CoreMode;
  className?: string;
}

const MODES: { id: CoreMode; label: string; tag: string }[] = [
  { id: "stack", label: "Stack", tag: "4-TIER ARCHITECTURE" },
  { id: "mesh", label: "Mesh", tag: "DISTRIBUTED TOPOLOGY" },
  { id: "core", label: "Core", tag: "RESILIENT KERNEL" },
];

export default function ArchitectureCore3D({
  variant = "light",
  initialMode = "stack",
  className = "",
}: Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<CoreMode>(initialMode);
  const [exploded, setExploded] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [hasDragged, setHasDragged] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const stateRef = useRef({
    mode: initialMode,
    exploded: false,
    autoRotate: true,
    zoomLevel: 1,
    targetRotX: 0.48,
    targetRotY: 0.65,
    currentRotX: 0.48,
    currentRotY: 0.65,
    velX: 0,
    velY: 0,
    hoverX: 0,
    hoverY: 0,
    dragging: false,
    lastX: 0,
    lastY: 0,
  });

  useEffect(() => {
    stateRef.current.mode = mode;
  }, [mode]);

  useEffect(() => {
    stateRef.current.exploded = exploded;
  }, [exploded]);

  useEffect(() => {
    stateRef.current.autoRotate = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    stateRef.current.zoomLevel = zoomLevel;
  }, [zoomLevel]);

  const handleReset = () => {
    setMode(initialMode);
    setExploded(false);
    setAutoRotate(true);
    setZoomLevel(1);
    stateRef.current.targetRotX = 0.48;
    stateRef.current.targetRotY = 0.65;
    stateRef.current.velX = 0;
    stateRef.current.velY = 0;
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      stateRef.current.autoRotate = false;
    }

    if (!canUseWebGL()) {
      return startSoftware3DFallback(container, variant, stateRef);
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "default",
        failIfMajorPerformanceCaveat: false,
      });
    } catch {
      return startSoftware3DFallback(container, variant, stateRef);
    }

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 480;
    // Cap DPR strictly within [1, 1.5] to protect Core Web Vitals and GPU budget
    const cappedDpr = Math.max(1, Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setPixelRatio(cappedDpr);
    renderer.setSize(width, height, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = variant === "dark" ? 1.18 : 1.08;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.25, 7.2);

    // Lighting — Stric violet + sky cyan studio rig
    const ambientLight = new THREE.AmbientLight(
      variant === "dark" ? 0x9886f7 : 0xffffff,
      variant === "dark" ? 0.9 : 1.15
    );
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, variant === "dark" ? 1.8 : 2.1);
    keyLight.position.set(5, 7, 6);
    scene.add(keyLight);

    const violetLight = new THREE.PointLight(0x584eda, 6.5, 18);
    violetLight.position.set(-4.5, -2, 3.5);
    scene.add(violetLight);

    const cyanLight = new THREE.PointLight(0x6dc2e1, 5.5, 18);
    cyanLight.position.set(4.5, 3, 2.5);
    scene.add(cyanLight);

    // Master interactive rig
    const rig = new THREE.Group();
    scene.add(rig);

    // =====================================================
    // GROUP 1: STACK MODE (4 Frosted Architectural Glass Slabs)
    // =====================================================
    const stackGroup = new THREE.Group();
    rig.add(stackGroup);

    const slabCount = 4;
    const slabs: THREE.Group[] = [];
    const slabColors = [0x6dc2e1, 0x7565f5, 0x584eda, 0x392888];
    const edgeColors = [0x85d8f8, 0xbcabfb, 0x9886f7, 0x6dc2e1];

    const slabGeo = new THREE.BoxGeometry(2.35, 0.16, 2.35);
    const slabEdgeGeo = new THREE.EdgesGeometry(slabGeo);
    const innerGeo = new THREE.BoxGeometry(1.55, 0.04, 1.55);
    const innerEdgeGeo = new THREE.EdgesGeometry(innerGeo);
    const nodeGeo = new THREE.SphereGeometry(0.065, 16, 16);

    for (let i = 0; i < slabCount; i++) {
      const layer = new THREE.Group();
      const mat = new THREE.MeshPhysicalMaterial({
        color: slabColors[i],
        metalness: 0.15,
        roughness: 0.18,
        transparent: true,
        opacity: variant === "dark" ? 0.42 : 0.34,
        reflectivity: 0.9,
        clearcoat: 1.0,
        clearcoatRoughness: 0.12,
      });
      const mesh = new THREE.Mesh(slabGeo, mat);
      layer.add(mesh);

      const edgeMat = new THREE.LineBasicMaterial({
        color: edgeColors[i],
        transparent: true,
        opacity: variant === "dark" ? 0.92 : 0.85,
      });
      const edges = new THREE.LineSegments(slabEdgeGeo, edgeMat);
      layer.add(edges);

      const innerMat = new THREE.LineBasicMaterial({
        color: i % 2 === 0 ? 0x85d8f8 : 0xffffff,
        transparent: true,
        opacity: 0.55,
      });
      const innerEdges = new THREE.LineSegments(innerEdgeGeo, innerMat);
      innerEdges.position.y = 0.09;
      layer.add(innerEdges);

      // 4 corner anchor pins
      const pinOffsets = [
        [-0.95, 0.09, -0.95],
        [0.95, 0.09, -0.95],
        [-0.95, 0.09, 0.95],
        [0.95, 0.09, 0.95],
      ];
      pinOffsets.forEach(([px, py, pz]) => {
        const pinMat = new THREE.MeshStandardMaterial({
          color: i === 0 ? 0x85d8f8 : 0x7565f5,
          emissive: i === 0 ? 0x49a1bf : 0x584eda,
          emissiveIntensity: 0.85,
          roughness: 0.2,
        });
        const pin = new THREE.Mesh(nodeGeo, pinMat);
        pin.position.set(px, py, pz);
        layer.add(pin);
      });

      const baseY = (1.5 - i) * 0.56;
      layer.position.y = baseY;
      slabs.push(layer);
      stackGroup.add(layer);
    }

    // Vertical fiber-optic conduits + rising data packets
    const conduitOffsets = [
      [-0.7, -0.7],
      [0.7, -0.7],
      [-0.7, 0.7],
      [0.7, 0.7],
      [0, 0],
    ];
    const conduitLines: THREE.Line[] = [];
    const packetMeshes: { mesh: THREE.Mesh; speed: number; phase: number; x: number; z: number }[] = [];
    const packetGeo = new THREE.SphereGeometry(0.055, 12, 12);

    conduitOffsets.forEach(([cx, cz], idx) => {
      const pts = [new THREE.Vector3(cx, -1.2, cz), new THREE.Vector3(cx, 1.2, cz)];
      const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
      const lineMat = new THREE.LineBasicMaterial({
        color: idx === 4 ? 0x85d8f8 : 0x9886f7,
        transparent: true,
        opacity: 0.45,
      });
      const line = new THREE.Line(lineGeo, lineMat);
      conduitLines.push(line);
      stackGroup.add(line);

      const pMat = new THREE.MeshBasicMaterial({
        color: idx % 2 === 0 ? 0x85d8f8 : 0xffffff,
      });
      const pMesh = new THREE.Mesh(packetGeo, pMat);
      stackGroup.add(pMesh);
      packetMeshes.push({
        mesh: pMesh,
        speed: 0.55 + idx * 0.14,
        phase: idx * 0.37,
        x: cx,
        z: cz,
      });
    });

    // Outer architectural orbital ring around stack
    const orbitGeo = new THREE.TorusGeometry(2.15, 0.012, 12, 96);
    const orbitMat = new THREE.MeshBasicMaterial({
      color: variant === "dark" ? 0x9886f7 : 0x584eda,
      transparent: true,
      opacity: 0.45,
    });
    const orbitRing = new THREE.Mesh(orbitGeo, orbitMat);
    orbitRing.rotation.x = Math.PI / 2;
    stackGroup.add(orbitRing);

    // =====================================================
    // GROUP 2: MESH MODE (Distributed Geodesic Topology)
    // =====================================================
    const meshGroup = new THREE.Group();
    rig.add(meshGroup);

    const icoGeo = new THREE.IcosahedronGeometry(1.75, 1);
    const icoWireGeo = new THREE.WireframeGeometry(icoGeo);
    const icoWireMat = new THREE.LineBasicMaterial({
      color: 0x7565f5,
      transparent: true,
      opacity: 0.65,
    });
    const icoWire = new THREE.LineSegments(icoWireGeo, icoWireMat);
    meshGroup.add(icoWire);

    const icoGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x584eda,
      transparent: true,
      opacity: 0.18,
      roughness: 0.15,
      metalness: 0.1,
      clearcoat: 1,
    });
    const icoSolid = new THREE.Mesh(icoGeo, icoGlassMat);
    meshGroup.add(icoSolid);

    // Unique vertices -> glowing cluster nodes
    const posAttr = icoGeo.attributes.position;
    const seen = new Set<string>();
    const meshNodes: { mesh: THREE.Mesh; base: THREE.Vector3; phase: number }[] = [];
    const smallNodeGeo = new THREE.SphereGeometry(0.07, 14, 14);
    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i);
      const vy = posAttr.getY(i);
      const vz = posAttr.getZ(i);
      const key = `${vx.toFixed(2)},${vy.toFixed(2)},${vz.toFixed(2)}`;
      if (seen.has(key)) continue;
      seen.add(key);

      const isCyan = seen.size % 3 === 0;
      const nMat = new THREE.MeshStandardMaterial({
        color: isCyan ? 0x85d8f8 : 0x9886f7,
        emissive: isCyan ? 0x49a1bf : 0x584eda,
        emissiveIntensity: 0.9,
      });
      const nMesh = new THREE.Mesh(smallNodeGeo, nMat);
      const base = new THREE.Vector3(vx, vy, vz);
      nMesh.position.copy(base);
      meshGroup.add(nMesh);
      meshNodes.push({ mesh: nMesh, base, phase: seen.size * 0.4 });
    }

    // =====================================================
    // GROUP 3: CORE MODE (Crystalline Gyroscopic Kernel)
    // =====================================================
    const coreGroup = new THREE.Group();
    rig.add(coreGroup);

    const kernelGeo = new THREE.OctahedronGeometry(0.95, 0);
    const kernelMat = new THREE.MeshPhysicalMaterial({
      color: 0x6dc2e1,
      emissive: 0x306b80,
      emissiveIntensity: 0.55,
      metalness: 0.25,
      roughness: 0.12,
      transparent: true,
      opacity: 0.85,
      clearcoat: 1,
    });
    const kernelMesh = new THREE.Mesh(kernelGeo, kernelMat);
    coreGroup.add(kernelMesh);

    const kernelEdge = new THREE.LineSegments(
      new THREE.EdgesGeometry(kernelGeo),
      new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8 })
    );
    kernelMesh.add(kernelEdge);

    const cageGeo = new THREE.DodecahedronGeometry(1.55, 0);
    const cageEdge = new THREE.LineSegments(
      new THREE.EdgesGeometry(cageGeo),
      new THREE.LineBasicMaterial({ color: 0x7565f5, transparent: true, opacity: 0.85 })
    );
    coreGroup.add(cageEdge);

    const gyro1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.05, 0.022, 16, 100),
      new THREE.MeshStandardMaterial({
        color: 0x584eda,
        emissive: 0x584eda,
        emissiveIntensity: 0.6,
        roughness: 0.2,
      })
    );
    const gyro2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.25, 0.016, 16, 100),
      new THREE.MeshStandardMaterial({
        color: 0x6dc2e1,
        emissive: 0x49a1bf,
        emissiveIntensity: 0.7,
        roughness: 0.2,
      })
    );
    gyro2.rotation.x = Math.PI / 3;
    gyro2.rotation.y = Math.PI / 4;
    coreGroup.add(gyro1, gyro2);

    // Floating ambient particle dust
    const dustCount = 70;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const r = 2.4 + Math.random() * 1.9;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      dustPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      dustPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      dustPositions[i * 3 + 2] = r * Math.cos(phi);
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      color: variant === "dark" ? 0x85d8f8 : 0x584eda,
      size: 0.055,
      transparent: true,
      opacity: variant === "dark" ? 0.7 : 0.45,
    });
    const dust = new THREE.Points(dustGeo, dustMat);
    rig.add(dust);

    // Initialize group scales
    stackGroup.scale.setScalar(initialMode === "stack" ? 1 : 0.001);
    meshGroup.scale.setScalar(initialMode === "mesh" ? 1 : 0.001);
    coreGroup.scale.setScalar(initialMode === "core" ? 1 : 0.001);

    // ResizeObserver for crisp responsiveness (guarded against HiDPI loops)
    let lastW = Math.round(width);
    let lastH = Math.round(height);
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.round(entry.contentRect.width);
        const h = Math.round(entry.contentRect.height);
        if (w > 0 && h > 0 && (w !== lastW || h !== lastH)) {
          lastW = w;
          lastH = h;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h, false);
        }
      }
    });
    ro.observe(container);

    // Animation loop paused when scrolled out of view or tab hidden
    let rafId = 0;
    let isRunning = false;
    let inView = true;
    const startTime = performance.now();
    let explodeProgress = 0;
    const scales = {
      stack: initialMode === "stack" ? 1 : 0.001,
      mesh: initialMode === "mesh" ? 1 : 0.001,
      core: initialMode === "core" ? 1 : 0.001,
    };

    const renderFrame = () => {
      if (!inView || document.hidden) {
        isRunning = false;
        return;
      }
      rafId = window.requestAnimationFrame(renderFrame);
      const t = (performance.now() - startTime) * 0.001;
      const s = stateRef.current;

      // Smooth mode scaling
      const targets = {
        stack: s.mode === "stack" ? 1 : 0.0001,
        mesh: s.mode === "mesh" ? 1 : 0.0001,
        core: s.mode === "core" ? 1 : 0.0001,
      };
      scales.stack += (targets.stack - scales.stack) * 0.1;
      scales.mesh += (targets.mesh - scales.mesh) * 0.1;
      scales.core += (targets.core - scales.core) * 0.1;

      stackGroup.scale.setScalar(scales.stack);
      stackGroup.visible = scales.stack > 0.01;
      meshGroup.scale.setScalar(scales.mesh);
      meshGroup.visible = scales.mesh > 0.01;
      coreGroup.scale.setScalar(scales.core);
      coreGroup.visible = scales.core > 0.01;

      // Explode spring
      const targetExplode = s.exploded ? 1 : 0;
      explodeProgress += (targetExplode - explodeProgress) * 0.09;

      // Stack animation
      if (stackGroup.visible) {
        const spacing = 0.54 + explodeProgress * 0.42;
        slabs.forEach((slab, idx) => {
          const targetY = (1.5 - idx) * spacing + Math.sin(t * 1.4 + idx * 0.7) * 0.04;
          slab.position.y += (targetY - slab.position.y) * 0.14;
          slab.rotation.y = Math.sin(t * 0.5 + idx * 0.5) * (0.04 + explodeProgress * 0.08);
        });

        const halfH = 1.5 * spacing;
        conduitLines.forEach((line, idx) => {
          const [cx, cz] = conduitOffsets[idx];
          const pos = line.geometry.attributes.position as THREE.BufferAttribute;
          pos.setXYZ(0, cx, -halfH, cz);
          pos.setXYZ(1, cx, halfH, cz);
          pos.needsUpdate = true;
        });

        packetMeshes.forEach((p) => {
          const frac = ((t * p.speed + p.phase) % 1) * 2 - 1;
          p.mesh.position.set(p.x, frac * halfH, p.z);
        });

        orbitRing.rotation.z = t * 0.25;
      }

      // Mesh animation
      if (meshGroup.visible) {
        const expand = 1 + explodeProgress * 0.38;
        meshNodes.forEach((n) => {
          const pulse = 1 + Math.sin(t * 2 + n.phase) * 0.04;
          n.mesh.position.copy(n.base).multiplyScalar(expand * pulse);
        });
        icoWire.scale.setScalar(1 + explodeProgress * 0.14);
        icoSolid.scale.setScalar(1 - explodeProgress * 0.22);
      }

      // Core animation
      if (coreGroup.visible) {
        kernelMesh.rotation.y = t * 0.6;
        kernelMesh.rotation.x = t * 0.35;
        cageEdge.rotation.y = -t * 0.28;
        cageEdge.scale.setScalar(1 + explodeProgress * 0.32);
        gyro1.rotation.x = t * 0.45;
        gyro1.rotation.y = t * 0.25;
        gyro1.scale.setScalar(1 + explodeProgress * 0.18);
        gyro2.rotation.z = -t * 0.38;
        gyro2.rotation.x = Math.PI / 3 + Math.sin(t * 0.5) * 0.25;
        gyro2.scale.setScalar(1 + explodeProgress * 0.25);
      }

      // Auto-orbit & inertial drag
      if (!s.dragging) {
        if (s.autoRotate) {
          s.targetRotY += 0.0055;
        }
        s.targetRotY += s.velY;
        s.targetRotX += s.velX;
        s.velX *= 0.92;
        s.velY *= 0.92;
      }

      // Clamp vertical pitch softly
      s.targetRotX = Math.max(-1.15, Math.min(1.15, s.targetRotX));

      s.currentRotX += (s.targetRotX + s.hoverY * 0.14 - s.currentRotX) * 0.1;
      s.currentRotY += (s.targetRotY + s.hoverX * 0.18 - s.currentRotY) * 0.1;

      rig.rotation.x = s.currentRotX;
      rig.rotation.y = s.currentRotY;
      rig.position.y = Math.sin(t * 1.1) * 0.08;

      // Smooth camera zoom
      const desiredZ = 7.2 / s.zoomLevel;
      camera.position.z += (desiredZ - camera.position.z) * 0.1;

      dust.rotation.y = -t * 0.06;

      renderer.render(scene, camera);
    };

    const startLoop = () => {
      if (!isRunning && inView && !document.hidden) {
        isRunning = true;
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
        if (inView) {
          startLoop();
        } else {
          window.cancelAnimationFrame(rafId);
          isRunning = false;
        }
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const onVisibilityChange = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(rafId);
        isRunning = false;
      } else if (inView) {
        startLoop();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    startLoop();

    return () => {
      window.cancelAnimationFrame(rafId);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      ro.disconnect();

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments || obj instanceof THREE.Line || obj instanceof THREE.Points) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material?.dispose();
          }
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [initialMode, variant]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    stateRef.current.dragging = true;
    stateRef.current.lastX = e.clientX;
    stateRef.current.lastY = e.clientY;
    stateRef.current.velX = 0;
    stateRef.current.velY = 0;
    setIsDragging(true);
    setHasDragged(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    stateRef.current.hoverX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    stateRef.current.hoverY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

    if (!stateRef.current.dragging) return;
    const dx = e.clientX - stateRef.current.lastX;
    const dy = e.clientY - stateRef.current.lastY;
    stateRef.current.lastX = e.clientX;
    stateRef.current.lastY = e.clientY;

    stateRef.current.targetRotY += dx * 0.0085;
    stateRef.current.targetRotX += dy * 0.0085;
    stateRef.current.velY = dx * 0.0022;
    stateRef.current.velX = dy * 0.0022;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    stateRef.current.dragging = false;
    setIsDragging(false);
  };

  const onPointerLeave = () => {
    stateRef.current.hoverX = 0;
    stateRef.current.hoverY = 0;
    stateRef.current.dragging = false;
    setIsDragging(false);
  };

  const activeMeta = MODES.find((m) => m.id === mode) ?? MODES[0];

  return (
    <div className={`${styles.shell} ${variant === "dark" ? styles.dark : styles.light} ${className}`.trim()}>
      {/* Top HUD Bar */}
      <div className={styles.topHud}>
        <span className={styles.hudTag}>
          <span className={styles.hudDot} aria-hidden="true" />
          {activeMeta.tag}
        </span>
        <span className={`${styles.dragHint} ${hasDragged ? styles.dragHintMuted : ""}`}>
          Drag to orbit 360°
        </span>
      </div>

      {/* Interactive 3D Viewport */}
      <div
        ref={mountRef}
        className={`${styles.viewport} ${isDragging ? styles.grabbing : ""}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerLeave={onPointerLeave}
        role="application"
        aria-label="Interactive 3D software architecture model. Drag to rotate and use buttons below to switch modes or explode layers."
      />

      {/* Bottom Interactive Control Bar */}
      <div className={styles.controls}>
        <div className={styles.modeGroup} role="tablist" aria-label="3D architecture view mode">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={mode === m.id}
              className={`${styles.ctrlBtn} ${mode === m.id ? styles.ctrlActive : ""}`}
              onClick={() => setMode(m.id)}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className={styles.actionGroup}>
          <button
            type="button"
            className={`${styles.ctrlBtn} ${exploded ? styles.ctrlActive : ""}`}
            onClick={() => setExploded((v) => !v)}
            aria-pressed={exploded}
          >
            {exploded ? "Assemble" : "Explode"}
          </button>
          <button
            type="button"
            className={styles.iconBtn}
            onClick={() => setAutoRotate((v) => !v)}
            aria-label={autoRotate ? "Pause auto-rotation" : "Resume auto-rotation"}
            title={autoRotate ? "Pause rotation" : "Resume rotation"}
          >
            {autoRotate ? "❚❚" : "▶"}
          </button>
          <button
            type="button"
            className={styles.iconBtn}
            onClick={() => setZoomLevel((z) => Math.min(1.38, Number((z + 0.14).toFixed(2))))}
            aria-label="Zoom in"
            title="Zoom in"
          >
            +
          </button>
          <button
            type="button"
            className={styles.iconBtn}
            onClick={() => setZoomLevel((z) => Math.max(0.75, Number((z - 0.14).toFixed(2))))}
            aria-label="Zoom out"
            title="Zoom out"
          >
            −
          </button>
          <button
            type="button"
            className={styles.iconBtn}
            onClick={handleReset}
            aria-label="Reset 3D view"
            title="Reset view"
          >
            ↺
          </button>
        </div>
      </div>
    </div>
  );
}
