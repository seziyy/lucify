"use client";

import { useEffect, useRef } from "react";
import { isStill, onMotionChange } from "@/lib/figures/engine";
import type { Lang } from "@/lib/types";

/** The "Süreç" scroll section. The reference code builds it into this element; "Hareketi durdur" stops its diagrams too. */
export default function Surec({ lang }: { lang: Lang }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let off = () => {};
    let gone = false;
    import("@/lib/surec").then(() => {
      if (gone || !ref.current) return;
      const S = (window as unknown as { Surec: { mount: (el: HTMLElement, l: string) => void; pause: (on: boolean) => void } }).Surec;
      S.mount(ref.current, lang);
      S.pause(isStill());
      off = onMotionChange(() => S.pause(isStill()));
    });
    return () => { gone = true; off(); };
  }, [lang]);
  return <div ref={ref} />;
}
