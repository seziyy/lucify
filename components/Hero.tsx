"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { T, homeHref, type Dict } from "@/lib/i18n";
import { isStill, onMotionChange, readColors, reducedMotion, setStill } from "@/lib/figures/engine";
import { mountHero } from "@/lib/figures/mount";
import type { Lang } from "@/lib/types";
import { ARROW } from "./parts";

const WORD = "Lucify", GLYPHS = "#*%@&$0123456789?!/<>=+~";

/** "Lucify" that flickers into hash-like glyphs (L*ci0fy, L#u3ci7y) and settles back. */
function HashTitle({ paused }: { paused: boolean }) {
  const [text, setText] = useState(WORD);
  useEffect(() => {
    if (paused) { setText(WORD); return; }
    let burst = 0;
    const id = setInterval(() => {
      if (burst <= 0 && Math.random() < 0.18) burst = 3 + Math.floor(Math.random() * 6);
      if (burst <= 0) { setText(WORD); return; }
      burst--;
      const heavy = burst > 2 ? 0.55 : 0.3;
      setText([...WORD].map((c) => (Math.random() < heavy ? GLYPHS[Math.floor(Math.random() * GLYPHS.length)] : c)).join(""));
    }, 90);
    return () => clearInterval(id);
  }, [paused]);
  return <span aria-hidden="true" className="hash">{text}</span>;
}

function BigLogo() {
  return (
    <svg className="biglogo" viewBox="0 0 16 18" aria-hidden="true">
      <path fill="none" stroke="currentColor" strokeWidth="0.7" strokeLinejoin="round" d="M8 .8L15.2 4.9V13.1L8 17.2L.8 13.1V4.9ZM.8 4.9L8 9L15.2 4.9M8 9V17.2" />
    </svg>
  );
}

export default function Hero({ lang }: { lang: Lang }) {
  const t: Dict = T[lang];
  const ref = useRef<HTMLCanvasElement>(null);
  const [still, setLocal] = useState(false);
  const [rm, setRm] = useState(true); // hidden until we know: with reduced motion there is nothing to stop
  const home = homeHref(lang);
  const anchor = (id: string) => (home === "/" ? `/#${id}` : `${home}#${id}`);

  useEffect(() => {
    readColors();
    const dispose = mountHero(ref.current!);
    const sync = () => { setLocal(isStill()); setRm(reducedMotion()); };
    sync();
    const off = onMotionChange(sync);
    return () => { off(); dispose(); };
  }, []);

  return (
    <section className="hero">
      <div className="scene"><canvas ref={ref} aria-hidden="true" /></div>
      <div className="copy w">
        <BigLogo />
        <h1 aria-label="Lucify"><HashTitle paused={still || rm} /></h1>
        <p className="sub">{t.sub}</p>
        <div className="acts">
          <Link className="btn" href={anchor("projeler")}>{t.cta}<i>{ARROW}</i></Link>
          <Link className="txt" href={anchor("iletisim")}>{t.write}</Link>
        </div>
      </div>
      {!rm && (
        <button type="button" className="pause" aria-pressed={still} onClick={() => setStill(!isStill())} aria-label={still ? t.play : t.stop} title={still ? t.play : t.stop}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
            {still ? <path d="M5 3l10 6-10 6z" /> : <path d="M4 3h3.5v12H4zM10.5 3H14v12h-3.5z" />}
          </svg>
        </button>
      )}
    </section>
  );
}
