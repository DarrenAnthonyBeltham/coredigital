import type { MutableRefObject } from "react";
import type { CoreMode } from "./ArchitectureCore3D";

export interface CoreInteractionState {
  mode: CoreMode;
  exploded: boolean;
  autoRotate: boolean;
  zoomLevel: number;
  targetRotX: number;
  targetRotY: number;
  currentRotX: number;
  currentRotY: number;
  velX: number;
  velY: number;
  hoverX: number;
  hoverY: number;
  dragging: boolean;
  lastX: number;
  lastY: number;
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

function rotatePoint(p: Vec3, rx: number, ry: number, rz = 0): Vec3 {
  // Rotate around Z
  let x = p.x;
  let y = p.y;
  const z = p.z;
  if (rz !== 0) {
    const cz = Math.cos(rz);
    const sz = Math.sin(rz);
    const nx = x * cz - y * sz;
    const ny = x * sz + y * cz;
    x = nx;
    y = ny;
  }
  // Rotate around Y
  const cy = Math.cos(ry);
  const sy = Math.sin(ry);
  const x1 = x * cy + z * sy;
  const z1 = -x * sy + z * cy;
  // Rotate around X
  const cx = Math.cos(rx);
  const sx = Math.sin(rx);
  const y2 = y * cx - z1 * sx;
  const z2 = y * sx + z1 * cx;
  return { x: x1, y: y2, z: z2 };
}

function project(p: Vec3, cx: number, cy: number, scale: number, camZ = 6.2) {
  const factor = camZ / (camZ - p.z);
  return {
    x: cx + p.x * scale * factor,
    y: cy - p.y * scale * factor,
    z: p.z,
    factor,
  };
}

// Precompute icosahedron vertices & edges for Mesh mode
const PHI = (1 + Math.sqrt(5)) / 2;
const ICO_VERTS: Vec3[] = [
  [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
  [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
  [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1],
].map(([x, y, z]) => {
  const len = Math.hypot(x, y, z);
  return { x: (x / len) * 1.72, y: (y / len) * 1.72, z: (z / len) * 1.72 };
});

const ICO_EDGES: [number, number][] = [];
for (let i = 0; i < ICO_VERTS.length; i++) {
  for (let j = i + 1; j < ICO_VERTS.length; j++) {
    const d = Math.hypot(
      ICO_VERTS[i].x - ICO_VERTS[j].x,
      ICO_VERTS[i].y - ICO_VERTS[j].y,
      ICO_VERTS[i].z - ICO_VERTS[j].z
    );
    if (d < 2.05) ICO_EDGES.push([i, j]);
  }
}

// Octahedron for Core mode
const OCT_VERTS: Vec3[] = [
  { x: 0, y: 1.1, z: 0 },
  { x: 0, y: -1.1, z: 0 },
  { x: 1.1, y: 0, z: 0 },
  { x: -1.1, y: 0, z: 0 },
  { x: 0, y: 0, z: 1.1 },
  { x: 0, y: 0, z: -1.1 },
];
const OCT_EDGES: [number, number][] = [
  [0, 2], [0, 3], [0, 4], [0, 5],
  [1, 2], [1, 3], [1, 4], [1, 5],
  [2, 4], [4, 3], [3, 5], [5, 2],
];

export function startSoftware3DFallback(
  container: HTMLElement,
  variant: "light" | "dark",
  stateRef: MutableRefObject<CoreInteractionState>
): () => void {
  const canvas = document.createElement("canvas");
  canvas.style.position = "absolute";
  canvas.style.inset = "0";
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  canvas.style.display = "block";
  container.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return () => {
      if (canvas.parentNode === container) container.removeChild(canvas);
    };
  }

  let width = container.clientWidth || 480;
  let height = container.clientHeight || 420;
  const resize = () => {
    const w = Math.round(container.clientWidth || 480);
    const h = Math.round(container.clientHeight || 420);
    if (w <= 0 || h <= 0) return;
    width = w;
    height = h;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();

  const ro = new ResizeObserver(resize);
  ro.observe(container);

  const dust: Vec3[] = Array.from({ length: 48 }, (_, i) => {
    const r = 2.3 + ((i * 37) % 100) / 55;
    const theta = i * 2.399;
    const phi = Math.acos(1 - (2 * (i + 0.5)) / 48);
    return {
      x: r * Math.sin(phi) * Math.cos(theta),
      y: r * Math.sin(phi) * Math.sin(theta),
      z: r * Math.cos(phi),
    };
  });

  const startTime = performance.now();
  let rafId = 0;
  let explodeProgress = 0;

  const draw = () => {
    rafId = window.requestAnimationFrame(draw);
    const t = (performance.now() - startTime) * 0.001;
    const s = stateRef.current;

    if (!s.dragging) {
      if (s.autoRotate) s.targetRotY += 0.0055;
      s.targetRotY += s.velY;
      s.targetRotX += s.velX;
      s.velX *= 0.92;
      s.velY *= 0.92;
    }
    s.targetRotX = Math.max(-1.15, Math.min(1.15, s.targetRotX));
    s.currentRotX += (s.targetRotX + s.hoverY * 0.14 - s.currentRotX) * 0.1;
    s.currentRotY += (s.targetRotY + s.hoverX * 0.18 - s.currentRotY) * 0.1;

    explodeProgress += ((s.exploded ? 1 : 0) - explodeProgress) * 0.09;

    ctx.clearRect(0, 0, width, height);
    const cx = width * 0.5;
    const cy = height * 0.5 + Math.sin(t * 1.1) * 4;
    const baseScale = Math.min(width, height) * 0.185 * s.zoomLevel;
    const rx = s.currentRotX;
    const ry = s.currentRotY;

    // Ambient dust
    dust.forEach((d, idx) => {
      const rp = rotatePoint(d, rx * 0.4, ry * 0.4 - t * 0.08);
      const pr = project(rp, cx, cy, baseScale);
      ctx.beginPath();
      ctx.arc(pr.x, pr.y, 1.5 * pr.factor, 0, Math.PI * 2);
      ctx.fillStyle =
        idx % 3 === 0
          ? variant === "dark"
            ? "rgba(133, 216, 248, 0.7)"
            : "rgba(73, 161, 191, 0.55)"
          : variant === "dark"
            ? "rgba(188, 171, 251, 0.55)"
            : "rgba(88, 78, 218, 0.4)";
      ctx.fill();
    });

    if (s.mode === "stack") {
      const spacing = 0.54 + explodeProgress * 0.42;
      const halfH = 1.5 * spacing;
      const conduits = [
        [-0.7, -0.7],
        [0.7, -0.7],
        [-0.7, 0.7],
        [0.7, 0.7],
        [0, 0],
      ];

      // Draw conduits + rising packets
      conduits.forEach(([px, pz], idx) => {
        const a = project(rotatePoint({ x: px, y: -halfH, z: pz }, rx, ry), cx, cy, baseScale);
        const b = project(rotatePoint({ x: px, y: halfH, z: pz }, rx, ry), cx, cy, baseScale);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = idx === 4 ? "rgba(133, 216, 248, 0.5)" : "rgba(152, 134, 247, 0.4)";
        ctx.lineWidth = 1.2;
        ctx.stroke();

        const frac = ((t * (0.55 + idx * 0.14) + idx * 0.37) % 1) * 2 - 1;
        const pkt = project(
          rotatePoint({ x: px, y: frac * halfH, z: pz }, rx, ry),
          cx,
          cy,
          baseScale
        );
        ctx.beginPath();
        ctx.arc(pkt.x, pkt.y, 3.2 * pkt.factor, 0, Math.PI * 2);
        ctx.fillStyle = idx % 2 === 0 ? "#85d8f8" : "#ffffff";
        ctx.fill();
      });

      // Draw 4 slabs back-to-front
      const slabFills = [
        "rgba(109, 194, 225, 0.28)",
        "rgba(117, 101, 245, 0.28)",
        "rgba(88, 78, 218, 0.28)",
        "rgba(57, 40, 136, 0.32)",
      ];
      const slabStrokes = ["#85d8f8", "#bcabfb", "#9886f7", "#6dc2e1"];

      const layers = [0, 1, 2, 3].map((i) => {
        const y = (1.5 - i) * spacing + Math.sin(t * 1.4 + i * 0.7) * 0.04;
        const center = rotatePoint({ x: 0, y, z: 0 }, rx, ry);
        return { i, y, depth: center.z };
      });
      layers.sort((a, b) => a.depth - b.depth);

      layers.forEach(({ i, y }) => {
        const s0 = 1.15;
        const twist = Math.sin(t * 0.5 + i * 0.5) * (0.04 + explodeProgress * 0.08);
        const corners = [
          { x: -s0, y, z: -s0 },
          { x: s0, y, z: -s0 },
          { x: s0, y, z: s0 },
          { x: -s0, y, z: s0 },
        ].map((c) => {
          const ct = Math.cos(twist);
          const st = Math.sin(twist);
          return project(
            rotatePoint({ x: c.x * ct - c.z * st, y: c.y, z: c.x * st + c.z * ct }, rx, ry),
            cx,
            cy,
            baseScale
          );
        });

        ctx.beginPath();
        ctx.moveTo(corners[0].x, corners[0].y);
        for (let k = 1; k < 4; k++) ctx.lineTo(corners[k].x, corners[k].y);
        ctx.closePath();
        ctx.fillStyle = slabFills[i];
        ctx.fill();
        ctx.strokeStyle = slabStrokes[i];
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });
    } else if (s.mode === "mesh") {
      const expand = 1 + explodeProgress * 0.28;
      const pts = ICO_VERTS.map((v, idx) => {
        const pulse = 1 + Math.sin(t * 2 + idx * 0.4) * 0.03;
        const rp = rotatePoint(
          { x: v.x * expand * pulse, y: v.y * expand * pulse, z: v.z * expand * pulse },
          rx,
          ry
        );
        return project(rp, cx, cy, baseScale);
      });

      ICO_EDGES.forEach(([a, b]) => {
        ctx.beginPath();
        ctx.moveTo(pts[a].x, pts[a].y);
        ctx.lineTo(pts[b].x, pts[b].y);
        ctx.strokeStyle = "rgba(117, 101, 245, 0.58)";
        ctx.lineWidth = 1.25;
        ctx.stroke();
      });

      pts.forEach((p, idx) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4 * p.factor, 0, Math.PI * 2);
        ctx.fillStyle = idx % 3 === 0 ? "#85d8f8" : "#9886f7";
        ctx.fill();
      });
    } else {
      // Core mode
      const scaleCage = 1.45 + explodeProgress * 0.35;
      const octPts = OCT_VERTS.map((v) =>
        project(rotatePoint(v, rx + t * 0.3, ry + t * 0.5), cx, cy, baseScale)
      );
      const cagePts = ICO_VERTS.map((v) =>
        project(
          rotatePoint(
            { x: v.x * 0.95 * scaleCage, y: v.y * 0.95 * scaleCage, z: v.z * 0.95 * scaleCage },
            rx,
            ry - t * 0.2
          ),
          cx,
          cy,
          baseScale
        )
      );

      ICO_EDGES.forEach(([a, b]) => {
        ctx.beginPath();
        ctx.moveTo(cagePts[a].x, cagePts[a].y);
        ctx.lineTo(cagePts[b].x, cagePts[b].y);
        ctx.strokeStyle = "rgba(117, 101, 245, 0.42)";
        ctx.lineWidth = 1.1;
        ctx.stroke();
      });

      OCT_EDGES.forEach(([a, b]) => {
        ctx.beginPath();
        ctx.moveTo(octPts[a].x, octPts[a].y);
        ctx.lineTo(octPts[b].x, octPts[b].y);
        ctx.strokeStyle = "#85d8f8";
        ctx.lineWidth = 1.8;
        ctx.stroke();
      });

      // Gyro ring
      ctx.beginPath();
      for (let i = 0; i <= 64; i++) {
        const ang = (i / 64) * Math.PI * 2;
        const rp = rotatePoint(
          { x: Math.cos(ang) * 2.1, y: Math.sin(ang) * 2.1, z: 0 },
          rx + t * 0.4,
          ry + t * 0.25
        );
        const pr = project(rp, cx, cy, baseScale);
        if (i === 0) ctx.moveTo(pr.x, pr.y);
        else ctx.lineTo(pr.x, pr.y);
      }
      ctx.strokeStyle = "rgba(88, 78, 218, 0.65)";
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }
  };

  draw();

  return () => {
    window.cancelAnimationFrame(rafId);
    ro.disconnect();
    if (canvas.parentNode === container) {
      container.removeChild(canvas);
    }
  };
}
