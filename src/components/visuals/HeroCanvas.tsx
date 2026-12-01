"use client";

import { useEffect, useRef } from "react";

/**
 * Arquitetura digital tridimensional renderizada em Canvas 2D:
 * um campo de "monólitos" (racks/estruturas computacionais) sobre
 * uma grade, em perspectiva, com um núcleo central e pulsos de dados
 * percorrendo as linhas. Sem dependências 3D — leve e rápido.
 */

type V3 = [number, number, number];
type Column = { x: number; z: number; w: number; d: number; h: number; active: boolean; slots: number };
type Pulse = { axis: 0 | 1; line: number; t: number; speed: number; len: number; dir: 1 | -1 };

const GRID = 13; // meia-extensão em células
const CELL = 1;

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildScene() {
  const rnd = mulberry32(7);
  const cols: Column[] = [];
  for (let i = -GRID + 1; i < GRID; i += 2) {
    for (let j = -GRID + 1; j < GRID; j += 2) {
      const r = Math.hypot(i, j);
      if (r < 3.2) continue; // praça central do núcleo
      if (rnd() > 0.52 - r * 0.012) continue;
      const tall = rnd();
      const h = 0.4 + Math.pow(tall, 2.4) * (r < 7 ? 5.2 : 3.4);
      cols.push({
        x: i * CELL,
        z: j * CELL,
        w: 0.62 + rnd() * 0.5,
        d: 0.62 + rnd() * 0.5,
        h,
        active: rnd() > 0.86,
        slots: Math.max(2, Math.floor(h / 0.32)),
      });
    }
  }
  const pulses: Pulse[] = Array.from({ length: 16 }, () => ({
    axis: rnd() > 0.5 ? 0 : 1,
    line: (Math.floor(rnd() * GRID * 2) - GRID) * CELL,
    t: rnd() * GRID * 2 - GRID,
    speed: 1.2 + rnd() * 2.2,
    len: 1.2 + rnd() * 2.4,
    dir: rnd() > 0.5 ? 1 : -1,
  }));
  return { cols, pulses };
}

export function HeroCanvas({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const { cols, pulses } = buildScene();

    let W = 0;
    let H = 0;
    let dpr = 1;
    let raf = 0;
    let running = false;
    let visible = true;
    let last = performance.now();
    let time = 0;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, W < 768 ? 1.5 : 2);
      W = rect.width;
      H = rect.height;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!running) draw();
    };

    // ── Câmera ────────────────────────────────────────────────
    let cosY = 1, sinY = 0, cosP = 1, sinP = 0, D = 20, F = 800, cx = 0, cy = 0;
    const setCamera = () => {
      const mobile = W < 768;
      const yaw = 0.62 + Math.sin(time * 0.045) * 0.18 + mouse.x * 0.12;
      const pitch = 0.42 + mouse.y * 0.05 + Math.sin(time * 0.06) * 0.015;
      cosY = Math.cos(yaw);
      sinY = Math.sin(yaw);
      cosP = Math.cos(pitch);
      sinP = Math.sin(pitch);
      D = mobile ? 21 : 17.5;
      F = Math.max(W, H * 1.1) * (mobile ? 1.05 : 0.95);
      cx = W * (mobile ? 0.5 : W > 1200 ? 0.74 : 0.7);
      cy = H * (mobile ? 0.42 : 0.5);
    };

    const project = (p: V3): [number, number, number] | null => {
      const [x, y, z] = p;
      const xr = x * cosY - z * sinY;
      const zr = x * sinY + z * cosY;
      const y2 = y * cosP + zr * sinP;
      const z2 = -y * sinP + zr * cosP + D;
      if (z2 < 0.6) return null;
      const s = F / z2;
      return [cx + xr * s, cy - (y2 - 1.6) * s, z2];
    };

    const fog = (z: number) => Math.max(0, Math.min(1, 1 - (z - D * 0.55) / (D * 1.25)));

    // ── Desenho ───────────────────────────────────────────────
    const drawGrid = () => {
      const buckets: Path2D[] = Array.from({ length: 7 }, () => new Path2D());
      const seg = (a: V3, b: V3) => {
        const pa = project(a);
        const pb = project(b);
        if (!pa || !pb) return;
        const f = fog((pa[2] + pb[2]) / 2);
        const k = Math.min(6, Math.floor(f * 7));
        buckets[k].moveTo(pa[0], pa[1]);
        buckets[k].lineTo(pb[0], pb[1]);
      };
      for (let i = -GRID; i <= GRID; i++) {
        for (let j = -GRID; j < GRID; j++) {
          seg([i * CELL, 0, j * CELL], [i * CELL, 0, (j + 1) * CELL]);
          seg([j * CELL, 0, i * CELL], [(j + 1) * CELL, 0, i * CELL]);
        }
      }
      ctx.lineWidth = 1;
      buckets.forEach((p, k) => {
        ctx.strokeStyle = `rgba(245,247,250,${0.012 + (k / 6) * 0.075})`;
        ctx.stroke(p);
      });
    };

    const drawPulses = (dt: number) => {
      ctx.lineCap = "round";
      for (const p of pulses) {
        p.t += p.speed * dt * p.dir;
        if (p.t > GRID + 3) p.t = -GRID - 3;
        if (p.t < -GRID - 3) p.t = GRID + 3;
        const a = Math.max(-GRID, Math.min(GRID, p.t));
        const b = Math.max(-GRID, Math.min(GRID, p.t - p.len * p.dir));
        if (a === b) continue;
        const A: V3 = p.axis === 0 ? [p.line, 0.001, a] : [a, 0.001, p.line];
        const B: V3 = p.axis === 0 ? [p.line, 0.001, b] : [b, 0.001, p.line];
        const pa = project(A);
        const pb = project(B);
        if (!pa || !pb) continue;
        const f = fog(pa[2]);
        const g = ctx.createLinearGradient(pb[0], pb[1], pa[0], pa[1]);
        g.addColorStop(0, "rgba(77,141,255,0)");
        g.addColorStop(1, `rgba(127,176,255,${0.85 * f})`);
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(pb[0], pb[1]);
        ctx.lineTo(pa[0], pa[1]);
        ctx.stroke();
        ctx.fillStyle = `rgba(200,220,255,${0.9 * f})`;
        ctx.beginPath();
        ctx.arc(pa[0], pa[1], 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawColumn = (c: Column) => {
      const x0 = c.x - c.w / 2, x1 = c.x + c.w / 2;
      const z0 = c.z - c.d / 2, z1 = c.z + c.d / 2;
      const h = c.h;
      const corners: V3[] = [
        [x0, 0, z0], [x1, 0, z0], [x1, 0, z1], [x0, 0, z1],
        [x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1],
      ];
      const P = corners.map(project);
      if (P.some((p) => !p)) return;
      const pts = P as [number, number, number][];
      const depth = pts.reduce((s, p) => s + p[2], 0) / 8;
      const f = fog(depth);
      if (f <= 0.01) return;

      const faces: { idx: number[]; shade: string; side: boolean }[] = [
        { idx: [0, 1, 5, 4], shade: "#0f1319", side: true },
        { idx: [1, 2, 6, 5], shade: "#0c0f14", side: true },
        { idx: [2, 3, 7, 6], shade: "#0f1319", side: true },
        { idx: [3, 0, 4, 7], shade: "#0c0f14", side: true },
        { idx: [4, 5, 6, 7], shade: "#1a2029", side: false },
      ];

      for (const face of faces) {
        const [a, b, cc] = face.idx.map((i) => pts[i]);
        const cross = (b[0] - a[0]) * (cc[1] - a[1]) - (b[1] - a[1]) * (cc[0] - a[0]);
        if (cross > 0) continue; // back-face culling
        ctx.beginPath();
        face.idx.forEach((i, k) => (k ? ctx.lineTo(pts[i][0], pts[i][1]) : ctx.moveTo(pts[i][0], pts[i][1])));
        ctx.closePath();
        ctx.globalAlpha = 0.25 + f * 0.75;
        ctx.fillStyle = face.shade;
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.strokeStyle = !face.side && c.active ? `rgba(77,141,255,${0.75 * f})` : `rgba(245,247,250,${0.16 * f})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Slots de rack nas faces laterais próximas
        if (face.side && f > 0.45) {
          const [i0, i1, i2, i3] = face.idx;
          ctx.beginPath();
          for (let s = 1; s < c.slots; s++) {
            const t = s / c.slots;
            const lx = pts[i0][0] + (pts[i3][0] - pts[i0][0]) * t;
            const ly = pts[i0][1] + (pts[i3][1] - pts[i0][1]) * t;
            const rx = pts[i1][0] + (pts[i2][0] - pts[i1][0]) * t;
            const ry = pts[i1][1] + (pts[i2][1] - pts[i1][1]) * t;
            const inset = 0.12;
            ctx.moveTo(lx + (rx - lx) * inset, ly + (ry - ly) * inset);
            ctx.lineTo(rx - (rx - lx) * inset, ry - (ry - ly) * inset);
          }
          ctx.strokeStyle = `rgba(245,247,250,${0.045 * f})`;
          ctx.stroke();
          if (c.active) {
            const s = (Math.floor(time * 2 + c.x * 3 + c.z) % (c.slots - 1)) + 1;
            const t = s / c.slots;
            const lx = pts[i0][0] + (pts[i3][0] - pts[i0][0]) * t;
            const ly = pts[i0][1] + (pts[i3][1] - pts[i0][1]) * t;
            const rx = pts[i1][0] + (pts[i2][0] - pts[i1][0]) * t;
            const ry = pts[i1][1] + (pts[i2][1] - pts[i1][1]) * t;
            ctx.fillStyle = `rgba(127,176,255,${0.9 * f})`;
            ctx.beginPath();
            ctx.arc(lx + (rx - lx) * 0.2, ly + (ry - ly) * 0.2, 1.1, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    };

    const drawCore = () => {
      const base = project([0, 0, 0]);
      const top = project([0, 7.5, 0]);
      if (!base || !top) return;
      // Halo do núcleo
      const r = Math.abs(base[1] - top[1]) * 0.9;
      const g = ctx.createRadialGradient(base[0], base[1], 0, base[0], base[1], r);
      g.addColorStop(0, "rgba(77,141,255,0.20)");
      g.addColorStop(0.35, "rgba(47,107,255,0.06)");
      g.addColorStop(1, "rgba(47,107,255,0)");
      ctx.fillStyle = g;
      ctx.fillRect(base[0] - r, base[1] - r, r * 2, r * 2);

      // Anéis no chão
      for (const [rad, a] of [[1.6, 0.5], [2.6, 0.22]] as const) {
        ctx.beginPath();
        for (let k = 0; k <= 64; k++) {
          const ang = (k / 64) * Math.PI * 2 + time * 0.15;
          const p = project([Math.cos(ang) * rad, 0.002, Math.sin(ang) * rad]);
          if (!p) continue;
          k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]);
        }
        ctx.strokeStyle = `rgba(77,141,255,${a})`;
        ctx.setLineDash(rad > 2 ? [2, 6] : []);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Coluna de vidro central (prisma)
      const sides = 6;
      const rad = 0.55;
      const hgt = 6.2 + Math.sin(time * 0.8) * 0.08;
      const ring = (y: number) =>
        Array.from({ length: sides }, (_, k) => {
          const ang = (k / sides) * Math.PI * 2 + time * 0.12;
          return project([Math.cos(ang) * rad, y, Math.sin(ang) * rad]);
        });
      const lo = ring(0.25);
      const hi = ring(hgt);
      if (lo.some((p) => !p) || hi.some((p) => !p)) return;
      const L = lo as [number, number, number][];
      const Hh = hi as [number, number, number][];
      const lg = ctx.createLinearGradient(0, Hh[0][1], 0, L[0][1]);
      lg.addColorStop(0, "rgba(127,176,255,0.02)");
      lg.addColorStop(1, "rgba(77,141,255,0.16)");
      for (let k = 0; k < sides; k++) {
        const n = (k + 1) % sides;
        ctx.beginPath();
        ctx.moveTo(L[k][0], L[k][1]);
        ctx.lineTo(L[n][0], L[n][1]);
        ctx.lineTo(Hh[n][0], Hh[n][1]);
        ctx.lineTo(Hh[k][0], Hh[k][1]);
        ctx.closePath();
        ctx.fillStyle = lg;
        ctx.fill();
        ctx.strokeStyle = "rgba(127,176,255,0.35)";
        ctx.stroke();
      }
      // Pulso subindo pelo núcleo
      const ph = (time * 0.35) % 1;
      const py = 0.25 + ph * (hgt - 0.25);
      const pr = ring(py);
      if (pr.every(Boolean)) {
        const R = pr as [number, number, number][];
        ctx.beginPath();
        R.forEach((p, k) => (k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
        ctx.closePath();
        ctx.strokeStyle = `rgba(200,220,255,${0.8 * (1 - ph)})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.lineWidth = 1;
      }
      // Núcleo luminoso
      const c = project([0, 0.9, 0]);
      if (c) {
        const cg = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], 22);
        cg.addColorStop(0, "rgba(220,232,255,0.95)");
        cg.addColorStop(0.25, "rgba(77,141,255,0.5)");
        cg.addColorStop(1, "rgba(77,141,255,0)");
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.arc(c[0], c[1], 22, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    // Feixes de dados verticais saindo do núcleo para colunas ativas
    const drawLinks = () => {
      const core = project([0, 0.9, 0]);
      if (!core) return;
      ctx.setLineDash([1, 5]);
      for (const c of cols) {
        if (!c.active) continue;
        const t = project([c.x, c.h, c.z]);
        if (!t) continue;
        const f = fog(t[2]);
        ctx.strokeStyle = `rgba(77,141,255,${0.22 * f})`;
        ctx.beginPath();
        ctx.moveTo(core[0], core[1]);
        ctx.quadraticCurveTo((core[0] + t[0]) / 2, Math.min(core[1], t[1]) - 60, t[0], t[1]);
        ctx.stroke();
      }
      ctx.setLineDash([]);
    };

    const draw = (dt = 0) => {
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;
      setCamera();
      ctx.clearRect(0, 0, W, H);
      drawGrid();
      drawPulses(dt);

      // Ordena por profundidade (pintor) com o núcleo como item da lista
      const items: { z: number; draw: () => void }[] = cols.map((c) => {
        const p = project([c.x, c.h / 2, c.z]);
        return { z: p ? p[2] : -1, draw: () => drawColumn(c) };
      });
      const corePos = project([0, 2, 0]);
      items.push({ z: corePos ? corePos[2] : 0, draw: drawCore });
      items.sort((a, b) => b.z - a.z);
      for (const it of items) it.draw();
      drawLinks();
    };

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      time += dt;
      draw(dt);
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (running || reduce || !visible || document.hidden) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();
    time = 4;
    draw(0);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      visible ? start() : stop();
    });
    io.observe(canvas);

    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    start();
    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
