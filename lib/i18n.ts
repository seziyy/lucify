import type { Lang } from "./types";

export const T = {
  tr: {
    projects: "Projeler", process: "Süreç", about: "Biz", contact: "İletişim", lang: "Dil", home: "Lucify ana sayfa",
    h1a: "Hale ve Ömer.", h1b: "Birlikte ve ayrı ayrı yaptıklarımız.",
    sub: "Blockchain ve yapay zekâ üzerine çalışan iki kişilik bir atölye.",
    cta: "Projelere bak", write: "Bize yazın", winner: "Hackathon birincisi", stop: "Hareketi durdur", play: "Hareketi başlat",
    pGrey: "sınırsız üretim.", pHead: "Projeler & Makaleler", all: "Hepsi", both: "Birlikte", hale: "Hale", omer: "Ömer",
    filter: "Projeleri kimin yaptığına göre süz", shown: " proje gösteriliyor",
    board: "Her blok bir proje", boardFoot: ["Bloğa basınca proje açılıyor", "Sürükleyince dönüyor"],
    boardAlt: "Projeleri gösteren üç boyutlu blok tahtası. Aynı projeler aşağıda liste olarak da var.",
    drag: "Sürükleyince dönüyor",
    shot: "Ekran görüntüsü", opens: ", yeni sekmede açılır", linksOf: ["Hale’nin linkleri", "Ömer’in linkleri"],
    whyA: "Biz.", whyB: "İki ayrı ışık, bir atölye.",
    why: "“Luc” ışık demek. İkimiz ayrı ayrı da üretiyoruz, birlikte de. Lucify bu işlerin buluştuğu yer.",
    roleH: "Yazılım mühendisi", roleO: "Bilgisayar mühendisi",
    works: "Ne üzerine çalışıyor: ", worksH: "Full stack, PM, UI/UX",
    worksO: "Backend, yapay zekâ, DevOps, LLM, Ar-Ge",
    cA: "Yazın.", cB: "Birlikte bir şey yapalım.", cText: "Bir proje, bir hackathon ya da bir iş için bize yazabilirsiniz.",
    copy: "Adresi kopyala", copied: "Kopyalandı", copyFail: "Kopyalanamadı, adresi seçin",
    back: "Bütün projeler", problem: "Sorun",
    built: "Ne yaptık",
    tech: "Stack", contract: "Contract", result: "Sonuç",
    next: "Sıradaki proje",
    inviteA: "Sıradaki proje", inviteB: "sizinki olabilir.", inviteText: "Bir fikriniz varsa birlikte bakalım.",
    siteDesc: "Hale ve Ömer’in blockchain ve yapay zekâ üzerine çalışan iki kişilik atölyesi. Birlikte ve ayrı ayrı yaptıkları projeler.",
    figOf: "Üç boyutlu şekil", ogTag: "Hale ve Ömer’in atölyesi",
  },
  en: {
    projects: "Projects", process: "Process", about: "About", contact: "Contact", lang: "Language", home: "Lucify home",
    h1a: "Hale and Ömer.", h1b: "What we make together and apart.",
    sub: "A two-person workshop for blockchain and AI.",
    cta: "See the projects", write: "Write to us", winner: "Hackathon winner", stop: "Stop motion", play: "Start motion",
    pGrey: "unlimited making.", pHead: "Projects & Papers", all: "All", both: "Together", hale: "Hale", omer: "Ömer",
    filter: "Filter projects by who made them", shown: " projects shown",
    board: "Each block is a project", boardFoot: ["Press a block to open it", "Drag to turn"],
    boardAlt: "A 3D board of blocks, one for each project. The same projects are listed below as text.",
    drag: "Drag to turn",
    shot: "Screenshot", opens: ", opens in a new tab", linksOf: ["Hale’s links", "Ömer’s links"],
    whyA: "About us.", whyB: "Two lights, one workshop.",
    why: "“Luc” means light. We make things separately and we make things together. Lucify is where that work meets.",
    roleH: "Software engineer", roleO: "Computer engineer",
    works: "Works on: ", worksH: "Full stack, PM, UI/UX",
    worksO: "Backend, AI, DevOps, LLM, R&D",
    cA: "Write to us.", cB: "Let’s make something.", cText: "For a project, a hackathon or a job, send us a message.",
    copy: "Copy address", copied: "Copied", copyFail: "Could not copy, select it",
    back: "All projects", problem: "The problem",
    built: "What we built",
    tech: "Stack", contract: "Contract", result: "Result",
    next: "Next project",
    inviteA: "The next project", inviteB: "could be yours.", inviteText: "If you have an idea, let’s look at it together.",
    siteDesc: "A two-person workshop by Hale and Ömer, working on blockchain and AI. Projects they made together and apart.",
    figOf: "3D figure", ogTag: "A workshop by Hale and Ömer",
  },
} as const satisfies Record<Lang, Record<string, string | readonly string[]>>;

export type Dict = (typeof T)[Lang];

export const base = (lang: Lang) => (lang === "en" ? "/en" : "");
export const homeHref = (lang: Lang) => (lang === "en" ? "/en" : "/");
export const projectHref = (lang: Lang, id: string) => `${base(lang)}/projeler/${id}`;
