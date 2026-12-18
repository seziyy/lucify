import { EMAIL, PERSONAL } from "@/lib/data";
import { T, type Dict } from "@/lib/i18n";
import type { Lang } from "@/lib/types";
import CopyButton from "./CopyButton";
import FigureCanvas from "./FigureCanvas";
import { ExtLink } from "./parts";

export default function Contact({ lang }: { lang: Lang }) {
  const t: Dict = T[lang];
  return (
    <section className="contact w" id="iletisim">
      <div>
        <h2><span>{t.cA}</span><span className="mut">{t.cB}</span></h2>
        <p className="lead">{t.cText}</p>
        <div className="mail">
          {EMAIL ? (
            <>
              <a className="addr" href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <CopyButton value={EMAIL} lang={lang} />
            </>
          ) : (
            <span className="addr">{t.mail}</span> // no address yet: no copy button either
          )}
        </div>
        <div className="links-p">
          <ExtLink href={PERSONAL.hale[0].url} hint={t.opens}>GitHub: Hale</ExtLink>
          <ExtLink href={PERSONAL.omer[0].url} hint={t.opens}>GitHub: Ömer</ExtLink>
        </div>
      </div>
      <FigureCanvas fig="bulb" ground="bg" />
    </section>
  );
}
