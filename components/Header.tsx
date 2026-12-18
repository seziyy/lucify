import Link from "next/link";
import { T, homeHref, type Dict } from "@/lib/i18n";
import type { Lang } from "@/lib/types";

function Logo() {
  return (
    <svg viewBox="0 0 16 18" aria-hidden="true">
      <path fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" d="M8 .8L15.2 4.9V13.1L8 17.2L.8 13.1V4.9ZM.8 4.9L8 9L15.2 4.9M8 9V17.2" />
    </svg>
  );
}

/** `alt` is the same page in the other language. */
export default function Header({ lang, alt }: { lang: Lang; alt: { tr: string; en: string } }) {
  const t: Dict = T[lang];
  const home = homeHref(lang);
  const anchor = (id: string) => (home === "/" ? `/#${id}` : `${home}#${id}`);
  return (
    <header className="top">
      <div className="nav w">
        <Link className="logo" href={home} aria-label={t.home}><Logo />Lucify</Link>
        <nav aria-label="Lucify">
          <Link href={anchor("projeler")}>{t.projects}</Link>
          <Link href={anchor("surec")}>{t.process}</Link>
          <Link href={anchor("biz")}>{t.about}</Link>
          <Link href={anchor("iletisim")}>{t.contact}</Link>
        </nav>
        <div className="lang" role="group" aria-label={t.lang}>
          {(["tr", "en"] as const).map((x) => (
            <Link
              key={x} href={alt[x]} lang={x} hrefLang={x} prefetch={false}
              aria-current={x === lang ? "page" : undefined}
              aria-label={x === "tr" ? "TR, Türkçe" : "EN, English"}
            >
              {x.toUpperCase()}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
