/**
 * A small canvas 2D line renderer. No dependencies.
 * Boxes hide what is behind them: everything is collected, sorted back to front, then drawn.
 * Client-only: import it from client components, inside effects.
 */

export type V3 = [number, number, number];

export interface Opts {
  c?: string | null;
  w?: number;
  dash?: boolean | number;
  a?: number;
  z?: number;
  fill?: string;
  fa?: number;
  /** A color, or "both" for joint work (one side each, top split by a diagonal). */
  solid?: string | null;
  k?: number;
  open?: boolean | number;
  up?: number;
  align?: CanvasTextAlign;
}

export interface Cam { yaw: number; pitch: number; s: number; x: number; y: number }

export const FONT = '"Spline Sans Mono", ui-monospace, monospace';

export const COL: Record<string, string> = {
  bg: "#0c0a10", panel: "#16131c", white: "#e6e3ec", grey: "#8f8a99", dim: "#4b4558", hale: "#b9a5f2", omer: "#6d3fe0",
};

/** Read the design tokens from CSS so the figures always match the page. */
export function readColors() {
  const s = getComputedStyle(document.documentElement);
  const map: [string, string][] = [
    ["bg", "bg"], ["panel", "surface"], ["white", "text-primary"], ["grey", "text-secondary"],
    ["dim", "line-dim"], ["hale", "hale"], ["omer", "omer"],
  ];
  map.forEach(([k, v]) => {
    const val = s.getPropertyValue("--" + v).trim();
    if (/^#[0-9a-f]{6}$/i.test(val)) COL[k] = val;
  });
}

export function mix(a: string, b: string, k: number) {
  let r = "#";
  for (let i = 1; i < 7; i += 2) {
    const x = parseInt(a.substr(i, 2), 16), y = parseInt(b.substr(i, 2), 16);
    r += ("0" + Math.round(x + (y - x) * k).toString(16)).slice(-2);
  }
  return r;
}

export const tri = (x: number) => { x = ((x % 1) + 1) % 1; return x < 0.5 ? x * 2 : 2 - x * 2; };
export const ease = (k: number) => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };
export const near = (x: number, c: number, r: number) => Math.max(0, 1 - Math.abs(x - c) / r);
export const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); };
export const tone = (by?: string) => (by === "both" ? "both" : COL[by || "hale"]);
export const line1 = (by?: string) => (by === "omer" ? COL.omer : COL.hale);

export type Pen = ReturnType<typeof Pen>;

export function Pen(ctx: CanvasRenderingContext2D, w: number, h: number, cam: Cam, ground: string) {
  const cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw), cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch), S = cam.s;
  let items: [number, () => void][] = [];

  function P(p: number[]): V3 {
    const x = p[0] * cy + p[2] * sy, z = -p[0] * sy + p[2] * cy;
    return [cam.x + x * S, cam.y - (p[1] * cp - z * sp) * S, z * cp + p[1] * sp];
  }
  const add = (d: number, f: () => void) => { items.push([d, f]); };
  function path(q: number[][], close?: boolean) {
    ctx.beginPath();
    q.forEach((v, i) => (i ? ctx.lineTo(v[0], v[1]) : ctx.moveTo(v[0], v[1])));
    if (close) ctx.closePath();
  }
  function stroke(o: Opts) {
    ctx.strokeStyle = o.c || COL.grey;
    ctx.lineWidth = o.w || 1.1;
    ctx.setLineDash(o.dash ? [4, 5] : []);
    ctx.globalAlpha = o.a == null ? 1 : o.a;
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  const avg = (q: number[][]) => q.reduce((s, v) => s + v[2], 0) / q.length;

  const me = {
    P, ctx, w, h, S,
    line(pts: number[][], o: Opts = {}) {
      const q = pts.map(P);
      add(o.z != null ? o.z : avg(q), () => { path(q); stroke(o); });
    },
    face(pts: number[][], o: Opts = {}) {
      const q = pts.map(P);
      add(o.z != null ? o.z : avg(q), () => {
        path(q, true);
        if (o.fill) { ctx.globalAlpha = o.fa == null ? 1 : o.fa; ctx.fillStyle = o.fill; ctx.fill(); ctx.globalAlpha = 1; }
        if (o.c !== null) stroke(o);
      });
    },
    dot(p: number[], r: number, o: Opts = {}) {
      const q = P(p);
      add(q[2] + (o.up || 0), () => {
        ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, 7);
        ctx.fillStyle = o.fill || ground; ctx.fill();
        if (o.c) stroke(o);
      });
    },
    box(x: number, y: number, z: number, a: number, b: number, c: number, o: Opts = {}) {
      const X = a / 2, Y = b / 2, Z = c / 2;
      const v = (i: number, j: number, k: number): V3 => [x + i * X, y + j * Y, z + k * Z];
      const F: [V3, V3[]][] = [
        [[0, 1, 0], [v(-1, 1, -1), v(1, 1, -1), v(1, 1, 1), v(-1, 1, 1)]],
        [[0, 0, 1], [v(-1, -1, 1), v(1, -1, 1), v(1, 1, 1), v(-1, 1, 1)]],
        [[0, 0, -1], [v(1, -1, -1), v(-1, -1, -1), v(-1, 1, -1), v(1, 1, -1)]],
        [[1, 0, 0], [v(1, -1, 1), v(1, -1, -1), v(1, 1, -1), v(1, 1, 1)]],
        [[-1, 0, 0], [v(-1, -1, -1), v(-1, -1, 1), v(-1, 1, 1), v(-1, 1, -1)]],
      ];
      add(o.z != null ? o.z : P([x, y, z])[2], () => {
        const k = o.k == null ? 1 : o.k;
        F.forEach((f) => {
          const n = f[0], d = (-n[0] * sy + n[2] * cy) * cp + n[1] * sp;
          if (d <= 0.001) return;
          const q = f[1].map(P), right = n[0] * cy + n[2] * sy > 0;
          path(q, true);
          if (!o.open) {
            const base = o.solid === "both" ? (n[1] || !right ? COL.hale : COL.omer) : o.solid;
            let shade = n[1] ? 0 : right ? 0.5 : 0.26;
            if (o.solid === "both" && right && !n[1]) shade = 0.12;
            ctx.fillStyle = o.solid ? mix(ground, mix(base as string, COL.bg, shade), k) : ground;
            ctx.fill();
            if (o.solid === "both" && n[1]) {
              path([q[1], q[2], q[3]], true); ctx.fillStyle = mix(ground, COL.omer, k); ctx.fill(); path(q, true);
            }
          }
          stroke(o);
        });
      });
    },
    ring(c: number[], r: number, axis: "x" | "y" | "z", o?: Opts) {
      const p: V3[] = [], n = 56;
      for (let i = 0; i <= n; i++) {
        const t = (i / n) * 6.2832, u = Math.cos(t) * r, v = Math.sin(t) * r;
        p.push(axis === "y" ? [c[0] + u, c[1], c[2] + v] : axis === "x" ? [c[0], c[1] + u, c[2] + v] : [c[0] + u, c[1] + v, c[2]]);
      }
      for (let i = 0; i < n; i += 4) me.line(p.slice(i, i + 5), o);
    },
    grid(n: number, s: number, y: number, o?: Opts) {
      for (let i = -n; i <= n; i++) {
        me.line([[i * s, y, -n * s], [i * s, y, n * s]], { z: -99, c: COL.dim, a: 0.5, w: 1, ...o });
        me.line([[-n * s, y, i * s], [n * s, y, i * s]], { z: -99, c: COL.dim, a: 0.5, w: 1, ...o });
      }
    },
    text(s: string, x: number, y: number, o?: Opts) {
      add(999, () => {
        ctx.font = "14px " + FONT; ctx.textAlign = (o && o.align) || "center";
        ctx.fillStyle = (o && o.c) || COL.grey; ctx.fillText(s, x, y);
      });
    },
    over(f: () => void, z = 998) { add(z, f); },
    flush() { items.sort((a, b) => a[0] - b[0]); items.forEach((i) => i[1]()); items = []; },
  };
  return me;
}

/* ---------- Clock, motion switch, and views ---------- */

export interface View {
  c: HTMLCanvasElement;
  on: boolean;
  turn: number;
  busy: boolean;
  draw: () => void;
  destroy: () => void;
}
interface ViewOpts {
  press?: (e: PointerEvent, v: View) => void;
  move?: (e: PointerEvent, v: View) => void;
  /** Turn slowly by itself so people see the figure can be dragged. Default on. */
  spin?: boolean;
}

const st = {
  views: [] as View[],
  still: false,
  raf: 0,
  t0: 0,
  held: 0,
  rm: null as MediaQueryList | null,
  subs: new Set<() => void>(),
};

function init() {
  if (st.rm) return;
  st.t0 = performance.now();
  st.rm = window.matchMedia("(prefers-reduced-motion: reduce)");
  st.rm.addEventListener("change", () => {
    st.t0 = performance.now() - st.held * 1000;
    st.subs.forEach((f) => f());
    wake();
  });
}

export const reducedMotion = () => { init(); return !!st.rm!.matches; };
export const isStill = () => st.still;
export const calm = () => st.still || reducedMotion();
export function onMotionChange(f: () => void) { st.subs.add(f); return () => { st.subs.delete(f); }; }
export function setStill(v: boolean) {
  init();
  st.still = v;
  if (!v) st.t0 = performance.now() - st.held * 1000;
  st.subs.forEach((f) => f());
  wake();
}
export const clock = () => (calm() ? st.held : (st.held = (performance.now() - st.t0) / 1000));

function tick() {
  st.raf = 0;
  let any = false;
  st.views.forEach((v) => { if (v.on) { v.draw(); any = any || !calm() || v.busy; } });
  if (any) st.raf = requestAnimationFrame(tick);
}
export function wake() { if (!st.raf) st.raf = requestAnimationFrame(tick); }

/** One canvas. Draws only while it is on screen; dragging turns it. */
export function View(
  c: HTMLCanvasElement,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number, t: number, v: View) => void,
  o: ViewOpts = {},
): View {
  init();
  const ctx = c.getContext("2d")!;
  let w = 0, h = 0, vel = 0, drag: number | null = null, moved = 0;
  const v: View = { c, on: false, turn: 0, busy: false, draw: () => {}, destroy: () => {} };

  function size() {
    const r = devicePixelRatio || 1;
    w = c.clientWidth; h = c.clientHeight;
    c.width = w * r; c.height = h * r;
    ctx.setTransform(r, 0, 0, r, 0, 0);
  }
  v.draw = () => {
    if (!w) size();
    if (drag === null) { v.turn += vel + (o.spin !== false && !calm() ? 0.0015 : 0); vel *= 0.93; }
    v.busy = Math.abs(vel) > 0.0004 || drag !== null;
    ctx.clearRect(0, 0, w, h);
    draw(ctx, w, h, clock(), v);
  };
  const ro = new ResizeObserver(() => { size(); v.draw(); });
  ro.observe(c);
  const io = new IntersectionObserver((e) => { v.on = e[e.length - 1].isIntersecting; if (v.on) wake(); }, { rootMargin: "80px" });
  io.observe(c);

  const down = (e: PointerEvent) => { drag = e.clientX; moved = 0; c.setPointerCapture(e.pointerId); wake(); };
  const move = (e: PointerEvent) => {
    if (drag === null) { if (o.move) o.move(e, v); return; }
    const d = (e.clientX - drag) / 160;
    moved += Math.abs(e.clientX - drag); drag = e.clientX;
    v.turn += d; vel = calm() ? 0 : d * 0.6; wake();
  };
  const up = (e: PointerEvent) => {
    if (e.type === "pointerup" && moved < 6 && drag !== null && o.press) o.press(e, v);
    drag = null; wake();
  };
  c.addEventListener("pointerdown", down);
  c.addEventListener("pointermove", move);
  c.addEventListener("pointerup", up);
  c.addEventListener("pointercancel", up);

  v.destroy = () => {
    ro.disconnect(); io.disconnect();
    c.removeEventListener("pointerdown", down);
    c.removeEventListener("pointermove", move);
    c.removeEventListener("pointerup", up);
    c.removeEventListener("pointercancel", up);
    st.views = st.views.filter((x) => x !== v);
  };
  st.views.push(v);
  return v;
}
