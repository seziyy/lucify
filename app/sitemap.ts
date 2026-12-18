import type { MetadataRoute } from "next";
import { PROJECTS } from "@/lib/data";
import { SITE_URL } from "@/lib/site";
import { homeHref, projectHref } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const langs = ["tr", "en"] as const;
  return [
    ...langs.map((l) => ({ url: SITE_URL + homeHref(l) })),
    ...PROJECTS.flatMap((p) => langs.map((l) => ({ url: SITE_URL + projectHref(l, p.id) }))),
  ];
}
