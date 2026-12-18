import type { FigName } from "../types";
import { COL, ease, line1, mix, near, rnd, tone, tri, type Pen, type V3 } from "./engine";

export interface Fig {
  size: [number, number];
  yaw: number;
  spin?: number;
  draw: (g: Pen, t: number, by?: string) => void;
}

/*
 * Rules for a figure:
 * - White lines are active, grey lines are still, dim lines are far away. Dashed lines mean a boundary or something not there yet.
 * - Only solid faces take an author's color. The top face is the full color; the sides are darker.
 * - No blur, glow, gradients, textures, coins, robots, brains or glowing orbs.
 */
export const FIG: Record<FigName, Fig> = {
  blocks: { size: [8.2, 6.6], yaw: 0.72, draw(g, t, by) { // stacked blocks under a scanning plane
    g.grid(4, 1, -1.9);
    const scan = -1.9 + tri(t / 9) * 3.5;
    let n = 0;
    for (let y = 0; y < 4; y++) for (let x = 0; x < 3; x++) for (let z = 0; z < 3; z++) {
      n++; if (y === 3 && rnd(n) < 0.45) continue;
      const spam = rnd(n + 40) < 0.26, Y = -1.45 + y * 0.86, hit = near(Y, scan, 0.75);
      g.box((x - 1) * 1.06, Y, (z - 1) * 1.06, 0.8, 0.62, 0.8, {
        c: spam ? COL.white : hit > 0.3 ? COL.white : COL.grey,
        solid: spam ? (by === "both" ? (n % 2 ? COL.hale : COL.omer) : tone(by)) : null,
      });
    }
    const q = 2.5;
    g.face([[-q, scan, -q], [q, scan, -q], [q, scan, q], [-q, scan, q]], { z: 50, c: COL.white, dash: 1 });
  } },

  vault: { size: [8.6, 6.4], yaw: 0.6, draw(g, t, by) { // a vault, a ring that counts down, three heirs
    g.grid(4, 1, -1.9);
    const k = (t / 10) % 1, open = ease((k - 0.62) * 5) * (1 - ease((k - 0.94) * 16));
    g.box(-1.5, -0.65, 0, 1.5, 1.5, 1.5, { c: COL.white, solid: tone(by), k: 0.35 + 0.65 * (1 - open) });
    g.box(-1.5, -0.65, 0, 2.5, 2.5, 2.5, { open: 1, c: COL.grey, dash: 1 });
    g.ring([-1.5, 1.15, 0], 1.1, "y", { c: COL.dim });
    const p: V3[] = [];
    for (let i = 0; i <= 40; i++) { const a = -1.57 + (i / 40) * 6.2832 * Math.min(1, k / 0.62); p.push([-1.5 + Math.cos(a) * 1.1, 1.15, Math.sin(a) * 1.1]); }
    g.line(p, { c: COL.white, w: 2.2, z: 60 });
    [-2, 0, 2].forEach((z) => {
      g.line([[-0.2, -1.4, z * 0.25], [1, -1.4, z], [2.1, -1.4, z]], { c: COL.grey, dash: 1 });
      g.box(2.6, -1.4, z, 0.95, 0.95, 0.95, { c: open > 0.5 ? COL.white : COL.grey, solid: tone(by), k: open });
      if (open > 0 && open < 1) g.dot([-0.2 + open * 2.3, -1.4, z * Math.min(1, 0.25 + open)], 4, { fill: COL.white, up: 5 });
    });
  } },

  crowd: { size: [8.8, 5.6], yaw: 0.78, draw(g, t, by) { // many pillars, few of them people
    for (let x = 0; x < 7; x++) for (let z = 0; z < 7; z++) {
      const i = x * 7 + z, real = rnd(i + 9) < 0.16;
      const h = 0.25 + (real ? 1.7 + 0.25 * Math.sin(t * 0.9 + i) : 0.55 * (1 + Math.sin(t * 1.1 + (x + z) * 0.7)) * 0.6);
      g.box((x - 3) * 0.86, -1 + h / 2, (z - 3) * 0.86, 0.56, h, 0.56, { c: real ? COL.white : COL.dim, solid: real ? tone(by) : null });
    }
  } },

  layers: { size: [7.4, 6.8], yaw: 0.62, draw(g, t, by) { // a screen taken apart into layers, then measured
    const gap = 0.95 + 0.35 * Math.sin(t * 0.55);
    const pl = (y: number, o: object) => g.face([[-2, y, -1.4], [2, y, -1.4], [2, y, 1.4], [-2, y, 1.4]], { fill: COL.panel, fa: 0.82, z: y, ...o });
    const re = (y: number, x: number, z: number, a: number, b: number, o: object) => g.face([[x, y, z], [x + a, y, z], [x + a, y, z + b], [x, y, z + b]], { z: y + 0.01, ...o });
    let y = -1.5;
    pl(y, { c: COL.dim });
    for (let i = -4; i <= 4; i++) g.line([[i * 0.5, y, -1.4], [i * 0.5, y, 1.4]], { c: COL.dim, z: y + 0.01 });
    y += gap; pl(y, { c: COL.grey });
    re(y, -1.75, -1.15, 1.6, 1.1, { c: COL.grey }); re(y, 0.1, -1.15, 1.65, 1.1, { c: COL.grey, fill: tone(by) }); re(y, -1.75, 0.2, 3.5, 0.95, { c: COL.grey });
    y += gap; pl(y, { c: COL.white });
    [0, 1, 2, 3].forEach((r) => g.line([[-1.7, y, -1.05 + r * 0.4], [[1.2, 0.3, 1.5, -0.4][r], y, -1.05 + r * 0.4]], { c: COL.white, w: 2.4, z: y + 0.01 }));
    re(y, -1.7, 0.65, 1.2, 0.45, { c: COL.white, fill: tone(by) });
    const s = -2 + tri(t / 7) * 4;
    g.face([[s, -1.7, -1.6], [s, y + 0.4, -1.6], [s, y + 0.4, 1.6], [s, -1.7, 1.6]], { c: COL.white, dash: 1, z: 40 });
  } },

  house: { size: [8, 6.4], yaw: 0.68, draw(g, t, by) { // a drawing that becomes a sealed record
    g.grid(4, 1, -1.9);
    [0, 1, 2].forEach((i) => g.box(0, -1.75 + i * 0.3, 0, 4.2, 0.18, 3.2, { c: i === 2 ? COL.white : COL.grey, z: -20 + i }));
    const y = -1.05, o = { c: COL.white, w: 1.4 }, X = 1.4, Z = 1, H = 1.3, R = 2.3, k = ease(tri(t / 12) * 1.7);
    g.box(0, y + H / 2, 0, 2 * X, H * k + 0.001, 2 * Z, { c: COL.white, solid: tone(by), k: 0.9 * k, z: -10 });
    [[-X, -Z], [X, -Z], [X, Z], [-X, Z]].forEach((p) => g.line([[p[0], y, p[1]], [p[0], y + H, p[1]]], o));
    g.line([[-X, y + H, -Z], [X, y + H, -Z], [X, y + H, Z], [-X, y + H, Z], [-X, y + H, -Z]], o);
    g.line([[-X, y + H, -Z], [-X, y + R, 0], [-X, y + H, Z]], o);
    g.line([[X, y + H, -Z], [X, y + R, 0], [X, y + H, Z]], o);
    g.line([[-X, y + R, 0], [X, y + R, 0]], o);
    g.line([[-X, y + R + 0.35, 0], [X, y + R + 0.35, 0]], { c: COL.grey });
    [-X, X].forEach((x) => g.line([[x, y + R + 0.2, 0], [x, y + R + 0.5, 0]], { c: COL.grey }));
  } },

  wave: { size: [9.4, 5.2], yaw: 0.5, draw(g, t, by) { // a wave meets a wall; a little of it goes through
    const c = -5 + (t * 0.75) % 10;
    for (let r = 0; r < 9; r++) {
      const z = (r - 4) * 0.42;
      const a: V3[] = [];
      let b: V3[] = [];
      for (let i = 0; i <= 90; i++) {
        const x = -4 + (i / 90) * 8, w = Math.cos((x - c) * 6);
        const inc = Math.exp(-Math.pow((x - c) * 1.1, 2)), ref = Math.exp(-Math.pow((x + c) * 1.1, 2));
        let A = x < 0 ? inc + (c > 0 ? 0.72 * ref : 0) : 0.38 * inc;
        if (x < 0 && c > 0) A = 0.72 * ref;
        (x < 0 ? a : b).push([x, -0.7 + 1.35 * A * w * Math.exp(-z * z * 0.25), z]);
      }
      a.push([0, a[a.length - 1][1], z]);
      b.unshift([0.25, -0.7, z]);
      b = b.filter((p) => p[0] >= 0.25);
      g.line(a, { c: r === 4 ? COL.white : COL.grey, z: -5 + z * 0.1 });
      g.line(b, { c: line1(by), w: 1.8, z: 5 + z * 0.1 });
    }
    g.box(0.12, 0.1, 0, 0.24, 1.9, 4.2, { c: COL.white, solid: tone(by), k: 0.8, z: 0 });
  } },

  orbit: { size: [6.6, 6.2], yaw: 0.5, draw(g, t, by) { // an agent, and the marks others leave around it
    g.box(0, 0, 0, 1.1, 1.1, 1.1, { c: COL.white, solid: tone(by) });
    ([[1.6, 0.2, 0.5], [2.15, -0.5, 0.34], [2.7, 0.95, 0.22]] as const).forEach((o, i) => {
      const at = (a: number): V3 => { const x = Math.cos(a) * o[0], z = Math.sin(a) * o[0]; return [x, z * Math.sin(o[1]), z * Math.cos(o[1])]; };
      for (let j = 0; j < 28; j++) g.line([at((j / 28) * 6.2832), at(((j + 1) / 28) * 6.2832)], { c: i === 1 ? COL.white : COL.grey, dash: i === 2 });
      for (let j = 0; j < i + 2; j++) {
        const p = at(t * o[2] + (j * 6.2832) / (i + 2) + i);
        g.box(p[0], p[1], p[2], 0.3, 0.3, 0.3, { c: COL.white, solid: j === 0 ? tone(by) : null });
      }
    });
  } },

  shelf: { size: [7.6, 6.6], yaw: 0.5, draw(g, t, by) { // an empty place on the shelf fills again
    const k = (t / 8) % 1, f = ease((k - 0.25) * 3.2) * (1 - ease((k - 0.93) * 14));
    for (let y = 0; y < 3; y++) {
      g.box(0, -1.95 + y * 1.4, 0, 5, 0.12, 1.5, { c: COL.grey, z: y * 10 - 20 });
      for (let x = 0; x < 4; x++) {
        const X = -1.8 + x * 1.2, Y = -1.95 + y * 1.4 + 0.51, gapHere = y === 1 && x === 2;
        if (gapHere) {
          g.box(X, Y, 0, 0.9, 0.9, 0.9, { open: 1, c: COL.grey, dash: 1, z: y * 10 - 19 });
          if (f > 0) g.box(X, Y, (1 - f) * 2.4, 0.9, 0.9, 0.9, { c: COL.white, solid: tone(by), z: y * 10 - 18 });
        } else if (rnd(y * 4 + x + 2) > 0.2) g.box(X, Y, 0, 0.9, 0.9, 0.9, { c: COL.grey, z: y * 10 - 19 + x * 0.01 });
      }
    }
  } },

  chain: { size: [8.6, 4.6], yaw: 0.62, draw(g, t) { chain(g, t, -3.2, 5, 1.6, COL.hale, 1); } },
  net: { size: [7.6, 5.6], yaw: 0.62, draw(g, t) { net(g, t, 0, [4, 6, 6, 3], COL.omer, 1); } },

  invite: { size: [9.6, 5.2], yaw: 0.5, draw(g, t) { // two solid blocks, and an empty place for the next one
    const k = 0.5 + 0.5 * Math.sin(t * 0.8);
    g.grid(5, 1, -1.1);
    ([[-3, COL.hale], [-0.6, COL.omer]] as const).forEach((b) => { g.box(b[0], -0.35, 0, 1.5, 1.5, 1.5, { c: COL.white, solid: b[1] }); });
    [-1.8, 0.75].forEach((x, i) => { [-0.2, 0.2].forEach((z) => { g.line([[x - 0.45, -0.35, z], [x + (i ? 1.0 : 0.45), -0.35, z]], { c: i ? COL.grey : COL.white, w: 1.4, dash: i === 1 }); }); });
    g.box(2.6, -0.35, 0, 1.5, 1.5, 1.5, { open: 1, c: COL.white, dash: 1 });
    g.box(2.6, -0.35, 0, 0.5 + k * 0.2, 0.5 + k * 0.2, 0.5 + k * 0.2, { c: COL.grey, z: 30 });
  } },

  hunter: { size: [8.4, 5.8], yaw: 0.7, draw(g, t, by) { // a table of job posts; the matching ones rise
    const scan = -3 + ((t / 7) % 1) * 6;
    for (let x = 0; x < 6; x++) for (let z = 0; z < 4; z++) {
      const i = x * 4 + z, hit = rnd(i + 21) < 0.24, X = (x - 2.5) * 1, Z = (z - 1.5) * 1.3;
      const up = hit ? ease((scan - X + 0.3) / 0.8) * (1 - ease((scan - 2.6) / 0.4)) : 0, Y = -1 + up * 1.1;
      g.box(X, Y, Z, 0.78, 0.1, 1.05, { c: up > 0.3 ? COL.white : COL.grey, solid: hit ? tone(by) : null, k: up });
      [-0.25, 0].forEach((d) => { g.line([[X - 0.25, Y + 0.06, Z + d], [X + (d ? 0.25 : 0.05), Y + 0.06, Z + d]], { c: up > 0.3 ? COL.white : COL.dim, w: 1.6, z: g.P([X, Y, Z])[2] + 0.05 }); });
    }
    g.face([[scan, -1.4, -2.9], [scan, 0.9, -2.9], [scan, 0.9, 2.9], [scan, -1.4, 2.9]], { c: COL.white, dash: 1, z: 40 });
  } },

  bulb: { size: [5.6, 7.4], yaw: 0.4, spin: 1, draw(g) { // a light bulb, turned on a lathe: one half each
    const prof = [[0.02, 2.5], [0.7, 2.4], [1.25, 2.05], [1.6, 1.45], [1.66, 0.8], [1.45, 0.15], [1.05, -0.4], [0.8, -0.85], [0.74, -1.2]], n = 20;
    for (let j = 0; j < n; j++) {
      const a = (j / n) * 6.2832, q = prof.map((p) => [Math.cos(a) * p[0], p[1], Math.sin(a) * p[0]]);
      const d = g.P(q[4])[2];
      g.line(q, { c: j < n / 2 ? COL.hale : COL.omer, w: 1.3, a: d > 0.5 ? 1 : 0.45 });
    }
    prof.slice(1).forEach((p) => g.ring([0, p[1], 0], p[0], "y", { c: COL.grey, a: 0.55 }));
    [-1.4, -1.65, -1.9, -2.15].forEach((y) => g.ring([0, y, 0], 0.72, "y", { c: COL.white, w: 1.6 }));
    g.ring([0, -2.45, 0], 0.34, "y", { c: COL.white });
    g.box(0, 0.8, 0, 0.72, 0.72, 0.72, { c: COL.white, solid: "both", z: 20 });
    g.line([[0, 0.4, 0], [0, -1.2, 0]], { c: COL.grey, z: 19 });
  } },
};

function chain(g: Pen, t: number, x0: number, n: number, step: number, col: string, dir: number) {
  const pos = ((t / 5.5) % 1.25) * n;
  for (let i = 0; i < n; i++) {
    const x = x0 + i * step * dir, k = near(pos, i + 0.3, 1.1);
    g.box(x, 0, 0, 0.98, 0.98, 0.98, { c: k > 0.15 ? COL.white : COL.grey, solid: k > 0 ? col : null, k: Math.min(1, k * 1.5) });
    g.box(x, 0, 0, 0.36, 0.36, 0.36, { open: 1, c: COL.dim, z: 80, a: 0.8 });
    if (i < n - 1) [-0.18, 0.18].forEach((z) => g.line([[x + 0.49 * dir, 0, z], [x + (step - 0.49) * dir, 0, z]], { c: COL.grey, w: 1.4 }));
  }
}

function net(g: Pen, t: number, x0: number, L: number[], col: string, dir: number) { // layers along x
  const gap = 1.65, pos = ((t / 5.5) % 1.25) * L.length;
  const pts = L.map((n, l) => {
    const r: V3[] = [];
    for (let i = 0; i < n; i++) {
      const c = Math.ceil(n / 2), a = i % c, b = Math.floor(i / c);
      r.push([x0 + (l - (L.length - 1) / 2) * gap * dir, (a - (c - 1) / 2) * 1.15, (b - 0.5) * 1.5 * (n > 1 ? 1 : 0)]);
    }
    return r;
  });
  for (let l = 0; l < L.length - 1; l++) pts[l].forEach((p, i) => pts[l + 1].forEach((q, j) => {
    const k = near(pos, l + 0.8, 0.7) * (rnd(l * 50 + i * 7 + j) > 0.5 ? 1 : 0);
    g.line([p, q], { c: k > 0.1 ? mix(COL.dim, col, k) : COL.dim, w: k > 0.1 ? 1.8 : 1, a: k > 0.1 ? 1 : 0.75 });
  }));
  pts.forEach((r, l) => {
    const k = near(pos, l + 0.3, 1);
    r.forEach((p) => g.box(p[0], p[1], p[2], 0.34, 0.34, 0.34, { z: g.P(p)[2] + 2.5, c: COL.white, solid: k > 0 ? col : null, k: Math.min(1, k * 1.5) }));
  });
}
