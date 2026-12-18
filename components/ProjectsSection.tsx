import { PROJECTS } from "@/lib/data";
import { T, type Dict } from "@/lib/i18n";
import type { Lang } from "@/lib/types";
import { Cell, Featured, Invite } from "./ProjectCards";

const big = PROJECTS.filter((p) => p.featured);
const rest = PROJECTS.filter((p) => !p.featured);

export default function ProjectsSection({ lang }: { lang: Lang }) {
  const t: Dict = T[lang];
  return (
    <section className="projects w" id="projeler">
      <div className="sec-h">
        <h2><span>{t.pHead}</span><span className="mut">{t.pGrey}</span></h2>
      </div>
      <div className="plist">
        {big.map((p, i) => <Featured key={p.id} p={p} lang={lang} alt={i % 2 === 1} seed={PROJECTS.indexOf(p)} />)}
        {rest.length > 0 && (
          <ul className="cells" data-n={rest.length}>
            {rest.map((p) => <Cell key={p.id} p={p} lang={lang} seed={PROJECTS.indexOf(p)} />)}
            <Invite lang={lang} n={rest.length} />
          </ul>
        )}
      </div>
    </section>
  );
}
