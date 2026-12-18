import { ImageResponse } from "next/og";
import { getProject } from "./data";
import { T } from "./i18n";
import type { Lang } from "./types";

export const OG_SIZE = { width: 1200, height: 630 };
const C = { bg: "#0C0A10", hair: "#2C2833", sec: "#8F8A99", pri: "#E6E3EC", hale: "#B9A5F2", omer: "#6D3FE0" };

/** A flat isometric block. Author colors only: Hale lavender, Ömer violet, joint work both. */
function Block({ by, size }: { by: "hale" | "omer" | "both"; size: number }) {
  const a = by === "omer" ? C.omer : C.hale, b = by === "hale" ? C.hale : C.omer;
  return (
    <svg width={size} height={size * 1.125} viewBox="0 0 16 18">
      <path fill={a} d="M0 4.5L8 9V18L0 13.5Z" />
      <path fill={b} d="M16 4.5L8 9V18L16 13.5Z" />
      <path fill={a} d="M0 4.5L8 0V9Z" />
      <path fill={b} d="M16 4.5L8 0V9Z" />
    </svg>
  );
}

export function ogImage(lang: Lang, id?: string) {
  const t = T[lang];
  const p = id ? getProject(id) : undefined;
  const title = p ? p.name : "Lucify";
  const sub = p ? (/^\s*\[/.test(p.text[lang]) ? t.ogTag : p.text[lang]) : t.h1b;
  const by = p ? p.by : "both";
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: C.bg, color: C.pri, padding: 72, border: `1px solid ${C.hair}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 32, color: C.sec }}>
          <Block by="both" size={32} />
          <span>Lucify</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ display: "flex", fontSize: p ? 96 : 104, lineHeight: 1.02, letterSpacing: -4, color: C.pri }}>{title}</div>
          <div style={{ display: "flex", fontSize: 34, lineHeight: 1.35, color: C.sec, maxWidth: 940 }}>{sub}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 28, color: C.sec }}>
          <Block by={by} size={28} />
          <span>{by === "both" ? `${t.hale} + ${t.omer}` : t[by]}</span>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
