import type { ReactNode } from "react";
import { T, type Dict } from "@/lib/i18n";
import type { Lang, Project } from "@/lib/types";

const isUrl = (u?: string) => /^https?:\/\//.test(u || "");

export function Cube({ by }: { by: string }) {
  const a = by === "omer" ? "var(--omer)" : "var(--hale)";
  const b = by === "hale" ? "var(--hale)" : "var(--omer)";
  return (
    <svg className="mark" viewBox="0 0 16 18" aria-hidden="true">
      <path fill={a} d="M0 4.5L8 9V18L0 13.5Z" />
      <path fill={b} d="M16 4.5L8 9V18L16 13.5Z" />
      <path fill={a} d="M0 4.5L8 0V9Z" />
      <path fill={b} d="M16 4.5L8 0V9Z" />
      <path fill="none" stroke="var(--bg)" d="M0 4.5L8 9L16 4.5M8 9V18" />
    </svg>
  );
}

/** The author mark: a colored block, and always the name beside it. */
export function AuthorTag({ by, confirm, lang }: { by: "hale" | "omer" | "both"; confirm?: boolean; lang: Lang }) {
  const t: Dict = T[lang];
  return (
    <span className="by">
      <Cube by={by} />
      <span>
        {t[by]}
        {confirm && <> <span className="mut">{t.confirm}</span></>}
      </span>
    </span>
  );
}

const OUT = (
  <svg width="11" height="11" viewBox="0 0 11 11" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M2 9L9 2M3.5 2H9v5.5" />
  </svg>
);
export const ARROW = (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <path d="M1 7h11M8 3l4 4-4 4" />
  </svg>
);

export function ExtLink({ href, children, hint }: { href: string; children: ReactNode; hint: string }) {
  return (
    <a href={href} target="_blank" rel="noopener">
      {children}
      <span className="vh">{hint}</span>
      {OUT}
    </a>
  );
}

const LINK_NAMES = { demo: "Demo", github: "GitHub", contract: "Contract", video: "Video" } as const;

/** Show a link only when it exists. A missing URL is plain text, never a button. */
export function ProjectLinks({ p, lang }: { p: Project; lang: Lang }) {
  const t: Dict = T[lang];
  const k = p.links || {};
  const keys = (Object.keys(LINK_NAMES) as (keyof typeof LINK_NAMES)[]).filter((x) => k[x]);
  if (!keys.length) return null;
  return (
    <div className="links-p">
      {keys.map((x) =>
        isUrl(k[x]) ? (
          <ExtLink key={x} href={k[x]!} hint={`: ${p.name}${t.opens}`}>{LINK_NAMES[x]}</ExtLink>
        ) : (
          <span key={x} className="todo">[{LINK_NAMES[x]} url]</span>
        ),
      )}
    </div>
  );
}
