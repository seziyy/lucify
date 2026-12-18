"use client";

import { useEffect, useRef } from "react";
import { readColors } from "@/lib/figures/engine";
import { mountFig } from "@/lib/figures/mount";
import type { FigName } from "@/lib/types";

/** One 3D figure on a canvas. Draws only while on screen. Decorative: the text next to it says the same. */
export default function FigureCanvas({ fig, by, ground = "panel", seed = 0 }: {
  fig: FigName; by?: string; ground?: "bg" | "panel"; seed?: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    readColors();
    return mountFig(ref.current!, fig, by, ground, seed);
  }, [fig, by, ground, seed]);
  return (
    <div className="view">
      <canvas ref={ref} aria-hidden="true" />
    </div>
  );
}
