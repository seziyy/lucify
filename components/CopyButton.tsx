"use client";

import { useEffect, useRef, useState } from "react";
import { T, type Dict } from "@/lib/i18n";
import type { Lang } from "@/lib/types";

export default function CopyButton({ value, lang }: { value: string; lang: Lang }) {
  const t: Dict = T[lang];
  const [label, setLabel] = useState<string>(t.copy);
  const [say, setSay] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  function done(m: string) {
    setLabel(m); setSay(m);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => { setLabel(t.copy); setSay(""); }, 2000);
  }
  async function copy() {
    try { await navigator.clipboard.writeText(value); done(t.copied); } catch { done(t.copyFail); }
  }
  return (
    <>
      <button type="button" className="btn plain" onClick={copy}>{label}</button>
      <span className="vh" role="status">{say}</span>
    </>
  );
}
