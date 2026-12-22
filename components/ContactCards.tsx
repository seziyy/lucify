"use client";

import { useEffect, useRef, useState } from "react";
import { PERSONAL } from "@/lib/data";
import { isStill, onMotionChange, reducedMotion } from "@/lib/figures/engine";
import { T, type Dict } from "@/lib/i18n";
import type { Lang } from "@/lib/types";
import { ExtLink } from "./parts";

const GLYPHS = "0123456789ABCDEF#*%@&$?!/<>=+~";
const CELL = 14;
const rnd = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

/** A frame of hash glyphs (digits, letters, symbols) that circle the card edge. */
function GlyphFrame() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!;
    const ctx = cv.getContext("2d")!;
    const css = getComputedStyle(document.documentElement);
    const dim = css.getPropertyValue("--line-dim").trim() || "#4b4558";
    const accent = css.getPropertyValue("--hale").trim() || "#b9a5f2";
    const mono = getComputedStyle(cv).fontFamily;
    let pts: [number, number][] = [];
    let chars: string[] = [];
    let tick = 0, timer = 0;

    const draw = () => {
      const w = cv.clientWidth, h = cv.clientHeight;
      ctx.clearRect(0, 0, w, h);
      ctx.font = `500 11px ${mono}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const n = pts.length, head = (tick * 2) % n;
      for (let k = 0; k < n; k++) {
        const d = (k - head + n) % n;
        const hot = d < 14;
        ctx.globalAlpha = hot ? 1 - d / 18 : 0.55;
        ctx.fillStyle = hot ? accent : dim;
        ctx.fillText(chars[(k + tick) % n], pts[k][0], pts[k][1]);
      }
      ctx.globalAlpha = 1;
    };

    const layout = () => {
      const w = cv.clientWidth, h = cv.clientHeight, dpr = window.devicePixelRatio || 1;
      if (!w || !h) return;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cols = Math.max(2, Math.floor(w / CELL)), rows = Math.max(2, Math.floor(h / CELL));
      const cw = w / cols, ch = h / rows;
      const at = (i: number, j: number): [number, number] => [(i + 0.5) * cw, (j + 0.5) * ch];
      pts = [];
      for (let i = 0; i < cols; i++) pts.push(at(i, 0));
      for (let j = 1; j < rows; j++) pts.push(at(cols - 1, j));
      for (let i = cols - 2; i >= 0; i--) pts.push(at(i, rows - 1));
      for (let j = rows - 2; j >= 1; j--) pts.push(at(0, j));
      chars = pts.map(rnd);
      draw();
    };

    const step = () => {
      tick++;
      for (let m = 0; m < Math.max(1, pts.length * 0.03); m++) chars[Math.floor(Math.random() * chars.length)] = rnd();
      draw();
    };
    const sync = () => {
      clearInterval(timer);
      if (!(isStill() || reducedMotion())) timer = window.setInterval(step, 110);
    };

    layout();
    sync();
    const ro = new ResizeObserver(layout);
    ro.observe(cv);
    const off = onMotionChange(sync);
    return () => { clearInterval(timer); ro.disconnect(); off(); };
  }, []);
  return <canvas ref={ref} className="gframe" aria-hidden="true" />;
}

function Card({ who, label, lang }: { who: "hale" | "omer"; label: string; lang: Lang }) {
  const t: Dict = T[lang];
  const [open, setOpen] = useState(false);
  const id = `links-${who}`;
  return (
    <div className="pcard">
      <GlyphFrame />
      <div className="pin">
        <button type="button" className="pbtn" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          {label}<i aria-hidden="true">{open ? "−" : "+"}</i>
        </button>
        <ul id={id} className="plist" hidden={!open}>
          {PERSONAL[who].map((l) => (
            <li key={l.url}><ExtLink href={l.url} hint={t.opens}>{l.name}</ExtLink></li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function ContactCards({ lang }: { lang: Lang }) {
  const t: Dict = T[lang];
  return (
    <div className="person-cards">
      <Card who="hale" label={t.linksOf[0]} lang={lang} />
      <Card who="omer" label={t.linksOf[1]} lang={lang} />
    </div>
  );
}
