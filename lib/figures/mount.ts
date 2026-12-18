import type { FigName, Project } from "../types";
import { PROJECTS } from "../data";
import { COL, FONT, Pen, View, calm as isCalm, ease, near, mix, rnd, tone, wake, type Cam, type V3 } from "./engine";
import { FIG } from "./figs";

type Dispose = () => void;

/** A single project / people / bulb figure. */
export function mountFig(c: HTMLCanvasElement, fig: FigName, by: string | undefined, ground: "bg" | "panel", seed: number): Dispose {
  const f = FIG[fig];
  const v = View(c, (ctx, w, h, t, vw) => {
    t += 3.2 + seed * 2.3;
    const cam: Cam = {
      yaw: f.yaw + vw.turn + (f.spin ? t * 0.25 : 0.16 * Math.sin(t * 0.28)),
      pitch: 0.5, s: Math.min(w / f.size[0], h / f.size[1]), x: w / 2, y: h / 2,
    };
    const g = Pen(ctx, w, h, cam, ground === "bg" ? COL.bg : COL.panel);
    f.draw(g, t, by);
    g.flush();
  });
  return v.destroy;
}

/** Home hero: a chain of blocks from the left, a neural network from the right; they meet in one shared block. */
export function mountHero(c: HTMLCanvasElement): Dispose {
  const v = View(c, (ctx, w, h, t, vw) => {
    t += 3.4;
    const small = w < 640;
    const s = small ? w / 9.6 : Math.max(54, Math.min(78, w / 19));
    const yaw = (small ? 0.42 : 0.4) + vw.turn * 0.5 + 0.05 * Math.sin(t * 0.3);
    const g = Pen(ctx, w, h, { yaw, pitch: 0.42, s, x: w / 2, y: h - (small ? 118 : 168) }, COL.bg);
    const N = small ? 8 : 14;
    const n = small ? 3 : 6, step = 1.75, beat = (t / 5.5) % 1.25, pos = beat * n;
    for (let i = 0; i < n; i++) { // furthest first
      const x = -(n - i) * step - 0.35, k = near(pos, i + 0.2, 1.3);
      g.box(x, -0.45, 0, 1.06, 1.06, 1.06, { c: k > 0.1 ? COL.white : COL.grey, solid: k > 0 ? COL.hale : null, k: Math.min(1, k * 1.6) });
      [-0.2, 0.2].forEach((z) => g.line([[x + 0.53, -0.45, z], [x + step - (i === n - 1 ? 0.3 : 0.53), -0.45, z]], { c: COL.white, w: 1.4 }));
    }
    const hit = ease((beat - 0.72) * 4) * (1 - ease((beat - 1.14) * 10));
    g.box(0, -0.25, 0, 1.5, 1.5, 1.5, { c: COL.white, w: 1.6, solid: "both", k: 0.55 + 0.45 * hit });
    const o = 2.1 + hit * 0.35;
    g.box(0, -0.25, 0, o, o, o, { open: 1, c: COL.grey, dash: 1, z: 30 });
    const L = small ? [1, 4, 6] : [1, 4, 6, 8, 6];
    const pts = L.map((m, l) => {
      const r: V3[] = [], C = Math.ceil(m / 2);
      for (let i = 0; i < m; i++) r.push([
        1.2 + l * (small ? 1.35 : 1.95),
        m === 1 ? -0.25 : -0.45 + Math.floor(i % C) * 0.95 - (C - 1) * 0.12,
        m === 1 ? 0 : (Math.floor(i / C) - 0.5) * 1.7,
      ]);
      return r;
    });
    const p2 = (1 - beat) * L.length + 0.6;
    for (let l = 0; l < L.length - 1; l++) pts[l].forEach((p, i) => pts[l + 1].forEach((q, j) => {
      const k = near(p2, l + 0.9, 0.9) * (rnd(l * 31 + i * 5 + j) > 0.45 ? 1 : 0);
      g.line([p, q], { c: k > 0.05 ? mix(COL.dim, COL.omer, Math.min(1, k * 1.6)) : COL.dim, w: k > 0.05 ? 2 : 1 });
    }));
    pts.forEach((r, l) => {
      if (!l) return;
      const k = near(p2, l + 0.4, 1.1);
      r.forEach((p) => g.box(p[0], p[1], p[2], 0.34, 0.34, 0.34, { z: g.P(p)[2] + 2.5, c: COL.white, solid: k > 0 ? COL.omer : null, k: Math.min(1, k * 1.6) }));
    });
    // DNA-like chains roaming across the screen: two twisting strands joined by rungs. One enters from the left, one from the right.
    const roam = (dir: 1 | -1, y: number, z: number, speed: number, phase: number, col: string, col2: string, slope = 0) => {
      const n = small ? 10 : 18, d = 0.62, len = n * d, span = 2 * N + len + 4, rad = 0.55;
      const head = ((t * speed + phase) % span) - N - 2;
      const A: V3[] = [], B: V3[] = [];
      for (let i = 0; i < n; i++) {
        const x = dir === 1 ? head - i * d : -head + i * d;
        const a = i * 0.62 + t * 1.4 * dir + phase;
        A.push([x, y + x * slope + rad * Math.sin(a), z + rad * Math.cos(a)]);
        B.push([x, y + x * slope - rad * Math.sin(a), z - rad * Math.cos(a)]);
      }
      for (let i = 0; i < n; i++) {
        if (i) {
          g.line([A[i - 1], A[i]], { c: col, w: 1.4, z: 20 });
          g.line([B[i - 1], B[i]], { c: col2, w: 1.4, z: 20 });
        }
        if (i % 2 === 0) g.line([A[i], B[i]], { c: COL.dim, w: 1.1, z: 19 });
        g.box(A[i][0], A[i][1], A[i][2], 0.2, 0.2, 0.2, { c: COL.white, solid: col, k: 0.8, z: g.P(A[i])[2] + 21 });
        g.box(B[i][0], B[i][1], B[i][2], 0.2, 0.2, 0.2, { c: COL.white, solid: col2, k: 0.8, z: g.P(B[i])[2] + 21 });
      }
    };
    // Only up top, around the "Lucify" title. Up is +y; the title centre is turned from screen pixels into scene units.
    const ty = ((h - (small ? 118 : 168)) - (small ? 150 : 184)) / (Math.cos(0.42) * s);
    // The two strands cross like an X: one climbs to the right, the other falls. Same speed and start, so they meet in the middle.
    roam(1, ty + 1.6, 0.4, 0.9, 3, COL.omer, COL.hale, 0.22);
    roam(-1, ty + 1.6, 0.4, 0.9, 3, COL.hale, COL.omer, -0.22);
    g.flush();
  }, { spin: false });
  return v.destroy;
}
