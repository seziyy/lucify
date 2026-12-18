import { notFound } from "next/navigation";
import { getProject } from "@/lib/data";
import { projectHref } from "@/lib/i18n";
import type { Lang } from "@/lib/types";
import Contact from "./Contact";
import Header from "./Header";
import ProjectDetail from "./ProjectDetail";

export default function ProjectPage({ lang, id }: { lang: Lang; id: string }) {
  const p = getProject(id);
  if (!p) notFound();
  return (
    <>
      <Header lang={lang} alt={{ tr: projectHref("tr", id), en: projectHref("en", id) }} />
      <main>
        <ProjectDetail p={p} lang={lang} />
        <Contact lang={lang} />
      </main>
    </>
  );
}
