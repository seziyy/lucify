import Link from "next/link";
import { PROJECTS } from "@/lib/data";
import { T, homeHref, projectHref, type Dict } from "@/lib/i18n";
import type { Lang, Project } from "@/lib/types";
import FigureCanvas from "./FigureCanvas";
import MotionToggle from "./MotionToggle";
import { AuthorTag, ProjectLinks } from "./parts";
import type { ReactNode } from "react";

const Row = ({ h, children }: { h: string; children: ReactNode }) => (
  <section className="r"><h2>{h}</h2><div className="c">{children}</div></section>
);
const Todo = ({ children }: { children: ReactNode }) => <p className="mut">{children}</p>;
const List = ({ items, className }: { items: string[]; className?: string }) => (
  <ul className={className}>{items.map((x) => <li key={x}>{x}</li>)}</ul>
);

export default function ProjectDetail({ p, lang }: { p: Project; lang: Lang }) {
  const t: Dict = T[lang];
  const n = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length];
  const home = homeHref(lang);
  return (
    <div className="w">
      <div className="dhead">
        <Link className="txt" href={home === "/" ? "/#projeler" : `${home}#projeler`}>{t.back}</Link>
        <h1>{p.name}</h1>
        <p className="lead">{p.text[lang]}</p>
        <div className="facts">
          <AuthorTag by={p.by} confirm={p.confirm} lang={lang} />
          <span>{p.year || t.year}</span>
        </div>
        <ProjectLinks p={p} lang={lang} />
      </div>
      <div className="fig dfig">
        <FigureCanvas fig={p.fig} by={p.by} />
        <div className="foot"><span>{p.note ? p.note[lang].join(". ") : p.name}</span><MotionToggle stop={t.stop} play={t.play} /></div>
      </div>
      <div className="shot">
        {p.shot
          /* eslint-disable-next-line @next/next/no-img-element */
          ? <img src={p.shot} alt={`${t.shot}: ${p.name}`} />
          : `[${t.shot}: ${p.name}]`}
      </div>
      <div className="rows">
        <Row h={t.problem}>{p.problem ? <p>{p.problem[lang]}</p> : <Todo>{t.problemT}</Todo>}</Row>
        <Row h={t.built}>{p.built ? <List items={p.built[lang]} /> : <Todo>{t.builtT}</Todo>}</Row>
        <Row h={t.who}>
          <ul>
            {p.by !== "omer" && <li><AuthorTag by="hale" lang={lang} /><Todo>{t.whoH}</Todo></li>}
            {p.by !== "hale" && <li><AuthorTag by="omer" lang={lang} /><Todo>{t.whoO}</Todo></li>}
          </ul>
        </Row>
        <Row h={t.tech}><List items={p.stack} className="mono" /></Row>
        {p.contract && <Row h={t.contract}><p className="mono">{p.contract}</p></Row>}
        <Row h={t.result}>{p.status ? <p>{p.status[lang]}.</p> : <Todo>{t.resultT}</Todo>}</Row>
      </div>
      <Link className="next" href={projectHref(lang, n.id)}>
        <span className="info">
          <span className="mut">{t.next}</span>
          <b>{n.name}</b>
          <AuthorTag by={n.by} lang={lang} />
        </span>
        <FigureCanvas fig={n.fig} by={n.by} />
      </Link>
    </div>
  );
}
