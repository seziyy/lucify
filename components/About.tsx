import { PERSONAL, PHOTO } from "@/lib/data";
import { T, type Dict } from "@/lib/i18n";
import type { Lang } from "@/lib/types";
import FigureCanvas from "./FigureCanvas";
import { Cube, ExtLink } from "./parts";

function Person({ who, lang }: { who: "hale" | "omer"; lang: Lang }) {
  const t: Dict = T[lang];
  const h = who === "hale";
  return (
    <article className="person">
      <FigureCanvas fig={h ? "chain" : "net"} seed={h ? 0 : 1} />
      <div className="info">
        <div className="face">
          {PHOTO[who] ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={PHOTO[who]} alt={t[who]} /> : t.photo}
        </div>
        <div className="t">
          <h3><Cube by={who} />{t[who]}</h3>
          <p>{h ? t.bioH : <span className="mut">{t.bioO}</span>}</p>
          <p><span className="mut">{t.works}</span>{h ? t.worksH : t.worksO}</p>
          <div className="links-p">
            {PERSONAL[who].map((x) => (
              <ExtLink key={x.name} href={x.url} hint={`: ${t[who]}${t.opens}`}>{x.name}</ExtLink>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function About({ lang }: { lang: Lang }) {
  const t: Dict = T[lang];
  return (
    <section className="w" id="biz">
      <div className="why">
        <h2><span>{t.whyA}</span><span className="mut">{t.whyB}</span></h2>
        <p>{t.why} <span className="mut">{t.whyTodo}</span></p>
      </div>
      <div className="people">
        <Person who="hale" lang={lang} />
        <Person who="omer" lang={lang} />
      </div>
    </section>
  );
}
