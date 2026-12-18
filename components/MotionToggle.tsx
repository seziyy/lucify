"use client";

import { useEffect, useState } from "react";
import { isStill, onMotionChange, reducedMotion, setStill } from "@/lib/figures/engine";

/** pause/start button for every figure's slow turning. Hidden with reduced motion. */
export default function MotionToggle({ stop, play }: { stop: string; play: string }) {
  const [still, setLocal] = useState(false);
  const [rm, setRm] = useState(true);
  useEffect(() => {
    const sync = () => { setLocal(isStill()); setRm(reducedMotion()); };
    sync();
    return onMotionChange(sync);
  }, []);
  return (
    <span className="mtoggle">
      {!rm && (
        <button type="button" aria-pressed={still} onClick={() => setStill(!isStill())} aria-label={still ? play : stop} title={still ? play : stop}>
          <svg width="14" height="14" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
            {still ? <path d="M5 3l10 6-10 6z" /> : <path d="M4 3h3.5v12H4zM10.5 3H14v12h-3.5z" />}
          </svg>
        </button>
      )}
    </span>
  );
}
