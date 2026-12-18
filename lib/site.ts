import type { Metadata } from "next";
import { PROJECTS, getProject } from "./data";
import { T, homeHref, projectHref } from "./i18n";
import type { Lang } from "./types";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

const isTodo = (s: string) => /^\s*\[.*\]\s*$/.test(s);
const LOCALE = { tr: "tr_TR", en: "en_US" } as const;

/** Page titles and descriptions. A bracketed placeholder never goes into a description. */
export function pageInfo(lang: Lang, id?: string) {
  const t = T[lang];
  const p = id ? getProject(id) : undefined;
  if (!p) return { title: "Lucify", description: t.siteDesc };
  const d = p.text[lang];
  return { title: `${p.name} · Lucify`, description: isTodo(d) ? t.siteDesc : d };
}

export function homeMetadata(lang: Lang): Metadata {
  const { title, description } = pageInfo(lang);
  return {
    metadataBase: new URL(SITE_URL),
    title, description,
    alternates: { canonical: homeHref(lang), languages: { tr: homeHref("tr"), en: homeHref("en"), "x-default": homeHref("tr") } },
    openGraph: { title, description, type: "website", siteName: "Lucify", locale: LOCALE[lang], url: homeHref(lang) },
    twitter: { card: "summary_large_image", title, description },
  };
}

export function projectMetadata(lang: Lang, id: string): Metadata {
  const { title, description } = pageInfo(lang, id);
  return {
    metadataBase: new URL(SITE_URL),
    title, description,
    alternates: { canonical: projectHref(lang, id), languages: { tr: projectHref("tr", id), en: projectHref("en", id), "x-default": projectHref("tr", id) } },
    openGraph: { title, description, type: "article", siteName: "Lucify", locale: LOCALE[lang], url: projectHref(lang, id) },
    twitter: { card: "summary_large_image", title, description },
  };
}

export const projectParams = () => PROJECTS.map((p) => ({ id: p.id }));
