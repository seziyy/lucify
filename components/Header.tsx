import Link from "next/link";
import { T, homeHref, type Dict } from "@/lib/i18n";
import type { Lang } from "@/lib/types";

function Logo() {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/logo.png" alt="" width={28} height={28} />;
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
