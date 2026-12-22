import type { Lang } from "@/lib/types";
import { homeHref } from "@/lib/i18n";
import Contact from "./Contact";
import Header from "./Header";
import Hero from "./Hero";
import ProjectsSection from "./ProjectsSection";
import Surec from "./Surec";

export default function HomePage({ lang }: { lang: Lang }) {
  return (
    <>
      <Header lang={lang} alt={{ tr: homeHref("tr"), en: homeHref("en") }} />
      <main>
        <Hero lang={lang} />
        <ProjectsSection lang={lang} />
        <Surec lang={lang} />
        <Contact lang={lang} />
      </main>
    </>
  );
}
