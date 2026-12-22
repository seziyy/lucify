import type { L10n, PersonLink, Project } from "./types";

/**
 * All site content lives here. A new project is one new entry in PROJECTS.
 * A missing value is left out of its entry: the site shows no field for it. It appears once a value is added.
 */
export const PROJECTS: Project[] = [
  {
    id: "demonstra", name: "Demonstra", by: "both", featured: true, winner: true, fig: "layers", gif: "/projects/demonstra.gif",
    text: {
      tr: "Merkeziyetsiz uygulamanın ekranda gösterdiği ile arka planda yaptığı aynı mı, diye test eden Web3 geliştirici aracı.",
      en: "A Web3 developer tool that tests whether a dApp does behind the scenes what it shows on screen.",
    },
    stack: ["Chromium", "EIP-1193", "EIP-6963"],
    status: { tr: "Monad Blitz Antalya birincisi", en: "First place, Monad Blitz Antalya" },
    year: "2026",
    links: { demo: "https://demonstra.buraklabs.studio/", github: "https://github.com/buraksal52/demonstra" },
    note: { tr: ["Ekran katmanlara ayrılıyor", "Ölçülüyor"], en: ["The screen is split into layers", "Then measured"] },
    problem: {
      tr: "Bir dApp’in kullanıcıya gösterdiği arayüz ile arka planda gerçekleşen işlemler tutarsız olabilir. Bunu elle yakalamak zor.",
      en: "The interface a dApp shows can disagree with what actually happens behind it. That is hard to catch by hand.",
    },
    built: {
      tr: [
        "İzole bir Chromium ortamı ve gerçek anahtar içermeyen sentetik bir cüzdan.",
        "EIP-1193 ve EIP-6963 uyumluluğu; DOM ve RPC trafiği analizi.",
        "Üç senaryo: yanlış ağ, reddedilen cüzdan isteği, geciken RPC yanıtı.",
        "Deterministik kurallarla oluşan, 27 kontrol maddelik bir rapor.",
      ],
      en: [
        "An isolated Chromium environment and a synthetic wallet that holds no real keys.",
        "EIP-1193 and EIP-6963 compatibility; DOM and RPC traffic analysis.",
        "Three scenarios: wrong network, a rejected wallet request, a delayed RPC response.",
        "A 27-check report built from deterministic rules.",
      ],
    },
  },
  {
    id: "lucid-ui", name: "LucidUI", by: "both", featured: true, fig: "layers", gif: "/projects/lucid-ui.gif",
    text: {
      tr: "Yapay zekânın ürettiği arayüzleri deterministik ve açıklanabilir yöntemlerle değerlendiren yazılım ve akademik çalışma. Yargılamıyor, ışık tutuyor.",
      en: "Software and a research paper on evaluating AI-generated interfaces with deterministic, explainable methods. It doesn’t judge, it shines a light.",
    },
    stack: ["Python", "FastAPI", "React", "Tesseract", "UIClip"],
    status: {
      tr: "“LucidUI: A Flashlight, Not a Judge” makalesi HCI-E 2026’da, Beykent Üniversitesi’nde sunuldu",
      en: "The paper “LucidUI: A Flashlight, Not a Judge” was presented at HCI-E 2026, Beykent University",
    },
    links: { github: "https://github.com/buraksal52/lucid_ui" },
    built: {
      tr: [
        "OCR ve bilgisayarlı görü ile ekran görüntüsünden çıkarılan arayüz metrikleri.",
        "UIClip ve LLM destekli açıklamalar.",
        "Aynı çalışmanın akademik yayını: tek proje, iki çıktı.",
      ],
      en: [
        "Interface metrics taken from a screenshot with OCR and computer vision.",
        "Explanations supported by UIClip and an LLM.",
        "The academic paper from the same work: one project, two outputs.",
      ],
    },
  },
  {
    id: "miv-blockspace", name: "MIV Blockspace", by: "both", featured: true, fig: "blocks", gif: "/projects/miv-blockspace.gif",
    text: {
      tr: "Monad ağı için açık kaynak izleme altyapısı. Spam MEV’i tespit ediyor, gas tabanı öneriyor ve metrikleri zincir üstü bir oracle ile paylaşıyor.",
      en: "Open-source monitoring for the Monad network. It detects spam MEV, recommends a gas floor and shares its metrics through an on-chain oracle.",
    },
    stack: ["Python", "FastAPI", "WebSocket", "SQLite", "React", "Vite", "Tailwind CSS", "Recharts", "Solidity", "Foundry"],
    status: { tr: "Monad Blitz Ankara V3 dördüncüsü", en: "Fourth place, Monad Blitz Ankara V3" },
    links: { demo: "https://miv-blockspace-dashboard.vercel.app", github: "https://github.com/buraksal52/miv_blockspace" },
    note: { tr: ["Bloklar taranıyor", "Renkli olanlar spam"], en: ["Scanning blocks", "Colored ones are spam"] },
    problem: {
      tr: "Hızlı zincirlerde işlem ucuz, yani spam da ucuz. Spam blokları dolduruyor ve gerçek işlemlere yer kalmıyor. Sıradan explorer’larda bu görünmüyor, sabit bir gas tabanı da değişen duruma yetişemiyor.",
      en: "On fast chains transactions are cheap, so spam is cheap too. It fills blocks and leaves no room for real transactions. Ordinary explorers don’t show this, and a fixed gas floor can’t keep up as things change.",
    },
    built: {
      tr: [
        "Kesinleşen blokları dinleyip spam baskısını puanlayan bir tespit hattı.",
        "Nedenini de açıklayan, uyarlanabilir bir gas tabanı önerisi.",
        "Öneriyi zincire yazan SpamOracle kontratı.",
        "Sonuçları gösteren bir API ve React paneli.",
      ],
      en: [
        "A pipeline that listens to finalized blocks and scores spam pressure.",
        "An adaptive gas floor recommendation that explains itself.",
        "SpamOracle, a contract that puts the recommendation on-chain.",
        "An API and a React dashboard that show the results.",
      ],
    },
  },
  {
    id: "veceth-agent", name: "VecEth Agent", by: "both", fig: "orbit", gif: "/projects/veceth-agent.gif",
    text: {
      tr: "Otonom yapay zekâ ajanlarının harcama yetkisini ve finansal riskini kontrol etmeye yönelik araştırma ve deneysel yazılım.",
      en: "Research and experimental software on controlling the spending authority and financial risk of autonomous AI agents.",
    },
    stack: ["Python", "FastAPI", "PyArrow", "React", "TypeScript", "Three.js"],
    status: { tr: "Araştırma ve deneysel mühendislik çalışması", en: "Research and experimental engineering" },
    year: "2026",
    problem: {
      tr: "Riskli davranan bir ajanın harcama limitini düşürmek zararlı harcamayı azaltıyor mu? Bir saldırgan yanlış risk sinyaliyle meşru ödemeleri engelleyebilir mi?",
      en: "Does lowering the spending limit of a risky agent reduce harmful spending? Can an attacker block legitimate payments with false risk signals?",
    },
    built: {
      tr: [
        "Toplam oturum bütçesi (C=4000) ve zamanla değişen işlem limiti L(t).",
        "Risk sinyalleri; zararlı harcama ve yanlış risk sinyali senaryoları.",
        "Kalibrasyon, kontrollü deneyler, karşılaştırmalı analizler ve kanıt paketi.",
      ],
      en: [
        "A total session budget (C=4000) and a transaction limit L(t) that changes over time.",
        "Risk signals; harmful-spending and false-risk-signal scenarios.",
        "Calibration, controlled experiments, comparative analyses and an evidence package.",
      ],
    },
  },
  {
    id: "abc", name: "AB/C", by: "both", fig: "net", gif: "/projects/abc.gif",
    text: {
      tr: "Yapay zekâ ajanlarının deney tasarlamasını, insan değerlendirmesi toplamasını ve sonuçları analiz etmesini sağlayan ajan tabanlı yazılım.",
      en: "Agent-based software where AI agents design an experiment, collect human evaluations and analyze the results.",
    },
    stack: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Arc Testnet"],
    year: "2026",
    links: { github: "https://github.com/buraksal52/AB-C" },
    built: {
      tr: ["Dört ajan: Designer, Quality, Reward ve Analysis."],
      en: ["Four agents: Designer, Quality, Reward and Analysis."],
    },
  },
  {
    id: "ghostellar", name: "ghoStellar", by: "both", fig: "vault", gif: "/projects/ghostellar.gif",
    text: {
      tr: "Türk lirası ve testnet USDC akışları için Stellar üzerinde P2P ödeme altyapısı. TL banka transferi demoda simüle ediliyor.",
      en: "A P2P payment layer on Stellar for Turkish lira and testnet USDC flows. The TL bank transfer is simulated in the demo.",
    },
    stack: ["Go", "Flutter", "Stellar", "Soroban"],
    year: "2026",
    links: { github: "https://github.com/buraksal52/ghoStellar" },
    built: {
      tr: ["Süresi dolabilen çekler.", "Ortak havuzlar.", "Escrow akıllı sözleşmesi."],
      en: ["Cheques that can expire.", "Shared pools.", "An escrow smart contract."],
    },
  },
];

/** Lucify's email address. Empty while missing: the contact block shows no address and no copy button. */
export const EMAIL = "";

export const PERSONAL: Record<"hale" | "omer", PersonLink[]> = {
  hale: [
    { name: "GitHub", url: "https://github.com/seziyy" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/halesezinozorman/" },
    { name: "Medium", url: "https://medium.com/@halesezin" },
    { name: "X", url: "https://x.com/meowseziyy" },
  ],
  // Ask Ömer before launch whether LinkedIn, Medium and X should be on the site.
  omer: [
    { name: "GitHub", url: "https://github.com/buraksal52" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/brksal" },
    { name: "Medium", url: "https://medium.com/@brk52siz" },
    { name: "X", url: "https://x.com/burak_shal" },
  ],
};

/** Photo paths under /public, e.g. "/people/hale.jpg". Empty: no photo slot is shown. */
export const PHOTO: Record<"hale" | "omer", string> = { hale: "", omer: "" };

/** Why Lucify started, one or two sentences. Leave it out while missing: nothing is shown. */
export const WHY_LUCIFY: L10n | undefined = undefined;

export const getProject = (id: string) => PROJECTS.find((p) => p.id === id);
