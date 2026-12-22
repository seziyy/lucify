import { EMAIL } from "@/lib/data";
import { T, type Dict } from "@/lib/i18n";
import type { Lang } from "@/lib/types";
import ContactCards from "./ContactCards";
import CopyButton from "./CopyButton";
import FigureCanvas from "./FigureCanvas";

export default function Contact({ lang }: { lang: Lang }) {
  const t: Dict = T[lang];
  return (
    <section className="contact w" id="iletisim">
      <div>
        <h2><span>{t.cA}</span><span className="mut">{t.cB}</span></h2>
        <p className="lead">{t.cText}</p>
        {EMAIL && (
          <div className="mail">
            <a className="addr" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <CopyButton value={EMAIL} lang={lang} />
          </div>
        )}
        <ContactCards lang={lang} />
      </div>
      <FigureCanvas fig="bulb" ground="bg" />
    </section>
  );
}
