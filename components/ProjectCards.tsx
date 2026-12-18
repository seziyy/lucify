import Link from "next/link";
import { T, homeHref, projectHref, type Dict } from "@/lib/i18n";
import type { Lang, Project } from "@/lib/types";
import FigureCanvas from "./FigureCanvas";
import { AuthorTag, ProjectLinks } from "./parts";

function Name({ p, lang }: { p: Project; lang: Lang }) {
  return <h3><Link className="name" href={projectHref(lang, p.id)}>{p.name}</Link></h3>;
}
function Facts({ p, lang }: { p: Project; lang: Lang }) {
  const t: Dict = T[lang];
  return <p className={"facts" + (p.winner ? " win" : "")}><span>{p.status ? p.status[lang] : t.status}</span><span>{p.year || t.year}</span></p>;
}
const Stack = ({ p }: { p: Project }) => <p className="mono mut">{p.stack.join(", ")}</p>;

function Crown({ label }: { label: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="crown" src="/crown.svg" width={72} height={72} alt={label} title={label} />
  );
}

export function Featured({ p, lang, alt, seed }: { p: Project; lang: Lang; alt?: boolean; seed?: number }) {
  return (
    <article className={"big" + (alt ? " alt" : "")}>
      {p.winner && <Crown label={T[lang].winner} />}
      <FigureCanvas fig={p.fig} by={p.by} seed={seed} />
      <div className="info">
        <Name p={p} lang={lang} />
        <AuthorTag by={p.by} confirm={p.confirm} lang={lang} />
        <p>{p.text[lang]}</p>
        <Facts p={p} lang={lang} />
        <Stack p={p} />
        {p.contract && <p className="mono mut">{p.contract}</p>}
        <ProjectLinks p={p} lang={lang} />
      </div>
    </article>
  );
}

export function Cell({ p, lang, seed }: { p: Project; lang: Lang; seed?: number }) {
  return (
    <li className="cell">
      <FigureCanvas fig={p.fig} by={p.by} seed={seed} />
      <div className="info">
        <Name p={p} lang={lang} />
        <AuthorTag by={p.by} confirm={p.confirm} lang={lang} />
        <p>{p.text[lang]}</p>
        <Facts p={p} lang={lang} />
        <Stack p={p} />
        <ProjectLinks p={p} lang={lang} />
      </div>
    </li>
  );
}

/** Closes the last row of the grid. Not a project: it has no data entry and is not counted. n = projects in the grid. */
export function Invite({ lang, n }: { lang: Lang; n: number }) {
  const t: Dict = T[lang];
  return (
    <li className="invite cell" data-s3={n % 3 ? 3 - (n % 3) : 0} data-s2={n % 2 ? 1 : 0}>
      <FigureCanvas fig="invite" />
      <div className="tx">
        <h3><span>{t.inviteA}</span><span className="mut">{t.inviteB}</span></h3>
        <p>{t.inviteText}</p>
        <Link className="btn plain" href={`${homeHref(lang)}#iletisim`}>{t.write}</Link>
      </div>
    </li>
  );
}
