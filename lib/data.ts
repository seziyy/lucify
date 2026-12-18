import type { PersonLink, Project } from "./types";

/**
 * All site content lives here. A new project is one new entry in PROJECTS.
 * Values in [brackets] are missing: they stay visible until Hale fills them in.
 */
export const PROJECTS: Project[] = [
  {
    id: "demonstra", name: "Demonstra", by: "both", featured: true, winner: true, fig: "layers",
    text: {
      tr: "Merkeziyetsiz uygulamanın ekranda gösterdiği ile arka planda yaptığı aynı mı, diye test eden Web3 geliştirici aracı.",
      en: "A Web3 developer tool that tests whether a dApp does behind the scenes what it shows on screen.",
    },
    stack: ["Chromium", "EIP-1193", "EIP-6963"],
    status: { tr: "Monad Blitz Antalya birincisi", en: "First place, Monad Blitz Antalya" },
    year: "2026",
    links: { demo: "[url]", github: "[url]" },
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
    id: "lucid-ui", name: "LucidUI", by: "both", featured: true, fig: "layers",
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
    id: "miv-blockspace", name: "MIV Blockspace", by: "both", featured: true, fig: "blocks",
    text: {
      tr: "Monad ağı için açık kaynak izleme altyapısı. Spam MEV’i tespit ediyor, gas tabanı öneriyor ve metrikleri zincir üstü bir oracle ile paylaşıyor.",
      en: "Open-source monitoring for the Monad network. It detects spam MEV, recommends a gas floor and shares its metrics through an on-chain oracle.",
    },
    stack: ["Python", "FastAPI", "WebSocket", "SQLite", "React", "Vite", "Tailwind CSS", "Recharts", "Solidity", "Foundry"],
    status: { tr: "Monad Blitz Ankara V3 dördüncüsü", en: "Fourth place, Monad Blitz Ankara V3" },
    contract: "Monad testnet [address]",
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
    id: "veceth-agent", name: "VecEth Agent", by: "both", fig: "orbit",
    text: {
      tr: "Otonom yapay zekâ ajanlarının harcama yetkisini ve finansal riskini kontrol etmeye yönelik araştırma ve deneysel yazılım.",
      en: "Research and experimental software on controlling the spending authority and financial risk of autonomous AI agents.",
    },
    stack: ["[stack]"],
    status: { tr: "Araştırma ve deneysel mühendislik çalışması", en: "Research and experimental engineering" },
    links: { github: "[url]" },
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
    id: "abc", name: "AB/C", by: "both", fig: "net",
    text: {
      tr: "Yapay zekâ ajanlarının deney tasarlamasını, insan değerlendirmesi toplamasını ve sonuçları analiz etmesini sağlayan ajan tabanlı yazılım.",
      en: "Agent-based software where AI agents design an experiment, collect human evaluations and analyze the results.",
    },
    stack: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Arc Testnet"],
    links: { github: "[url]" },
    built: {
      tr: ["Dört ajan: Designer, Quality, Reward ve Analysis."],
      en: ["Four agents: Designer, Quality, Reward and Analysis."],
    },
  },
  {
    id: "ghostellar", name: "ghoStellar", by: "both", fig: "vault",
    text: {
      tr: "Türk lirası ve testnet USDC akışları için Stellar üzerinde P2P ödeme altyapısı. TL banka transferi demoda simüle ediliyor.",
      en: "A P2P payment layer on Stellar for Turkish lira and testnet USDC flows. The TL bank transfer is simulated in the demo.",
    },
    stack: ["Go", "Flutter", "Stellar", "Soroban"],
    links: { github: "[url]" },
    built: {
      tr: ["Süresi dolabilen çekler.", "Ortak havuzlar.", "Escrow akıllı sözleşmesi."],
      en: ["Cheques that can expire.", "Shared pools.", "An escrow smart contract."],
    },
  },
  {
    id: "dead-blockchain-theory", name: "Dead Blockchain Theory", by: "hale", fig: "crowd",
    text: {
      tr: "Zincir üstündeki hareketin ne kadarı gerçekten insan? Ethereum, Solana, Base, Arbitrum, Optimism, Polygon ve Monad’da bot, şüpheli cüzdan ve MEV hareketini gösteren bir panel.",
      en: "How much on-chain activity is really human? A dashboard of bot activity, suspicious wallets and MEV across Ethereum, Solana, Base, Arbitrum, Optimism, Polygon and Monad.",
    },
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    links: { demo: "https://dead-blockchain.vercel.app", github: "https://github.com/seziyy/dead-blockchain" },
  },
  {
    id: "ai-lab-analysis", name: "AI-Lab-Analysis", by: "hale", fig: "layers",
    text: {
      tr: "Laboratuvar raporlarını analiz edip sonuçları anlaşılır hâle getiren, yapay zekâ destekli açıklama sunan sağlık teknolojisi uygulaması.",
      en: "A health-tech app that analyzes lab reports, makes the results easy to understand and explains them with AI.",
    },
    stack: ["Python", "Flask", "Gemini API", "Supabase", "Flutter", "Firebase Firestore"],
    status: { tr: "Backend’de 229/229 test başarılı", en: "229/229 backend tests pass" },
    links: { github: "[url]" },
    built: {
      tr: [
        "Backend: PDF işleme, metin çıkarımı, analiz ve değerlendirme uçları, kimlik doğrulama.",
        "Mobil (Flutter): PDF seçme, yükleme, sonuçları kontrol etme, kaydetme ve yapay zekâ açıklaması alma akışı.",
        "Flutter tarafında PDF akışı için testler tamamlandı.",
      ],
      en: [
        "Backend: PDF processing, text extraction, analysis and evaluation endpoints, authentication.",
        "Mobile (Flutter): pick and upload a PDF, check the results, save them and get an AI explanation.",
        "Tests for the PDF flow on the Flutter side are done.",
      ],
    },
  },
  {
    id: "viral-things", name: "Viral Things", by: "hale", fig: "shelf",
    text: {
      tr: "Zara, Bershka, Pull & Bear ve Stradivarius’ta tükenen ürün stoğa girince haber veren uygulama.",
      en: "An app that tells you when a sold-out item is back in stock at Zara, Bershka, Pull & Bear or Stradivarius.",
    },
    stack: ["Next.js", "Supabase", "Puppeteer", "Telegram Bot API"],
    links: { demo: "[url]", github: "[url]" },
  },
  {
    id: "software-salaries", name: "Software Salaries", by: "omer", fig: "crowd",
    text: {
      tr: "Türkiye’deki yazılım maaşlarını şehir, deneyim ve pozisyona göre inceleyen veri analizi ve makine öğrenmesi projesi.",
      en: "A data analysis and machine learning project on software salaries in Turkey by city, experience and position.",
    },
    stack: ["Python", "Pandas", "NumPy", "Matplotlib", "Scikit-learn"],
    links: { github: "[url]" },
    built: {
      tr: ["Maaş tahmini için Random Forest Regression modeli."],
      en: ["A Random Forest Regression model for salary prediction."],
    },
  },
  {
    id: "turkish-text-benchmark", name: "Turkish Text Benchmark", by: "omer", fig: "wave",
    text: {
      tr: "Türkçe duygu analizi için farklı makine öğrenmesi ve LLM yaklaşımlarını karşılaştıran NLP projesi.",
      en: "An NLP project that compares machine learning and LLM approaches to Turkish sentiment analysis.",
    },
    stack: ["TF-IDF + Logistic Regression", "BERTurk", "LLM"],
    links: { github: "[url]" },
    built: {
      tr: [
        "Üç yöntem: TF-IDF + Logistic Regression, ince ayarlı BERTurk, prompt ile yönlendirilen LLM.",
        "Accuracy, macro-F1, hız, maliyet ve hata türlerine göre karşılaştırma.",
      ],
      en: [
        "Three methods: TF-IDF + Logistic Regression, fine-tuned BERTurk, a prompted LLM.",
        "Compared by accuracy, macro-F1, speed, cost and error types.",
      ],
    },
  },
  {
    id: "task-hunter", name: "Task Hunter", by: "omer", fig: "hunter",
    text: {
      tr: "Freelance ve uzaktan iş ilanlarını toplayan, sınıflandıran ve raporlayan sistem.",
      en: "A system that collects, classifies and reports freelance and remote job listings.",
    },
    stack: ["Python", "FastAPI", "httpx", "SQLAlchemy", "SQLite", "APScheduler", "Telegram Bot API"],
    status: { tr: "Geliştirme aşamasında", en: "In development" },
    links: { github: "[url]" },
    built: {
      tr: ["İlan toplama ve tekrarları ayıklama.", "Beceri çıkarımı.", "Telegram raporları."],
      en: ["Collecting listings and removing duplicates.", "Skill extraction.", "Telegram reports."],
    },
  },
];

/** Lucify's email address. Empty while missing: the page then prints "[e-posta]" and hides the copy button. */
export const EMAIL = "";

export const PERSONAL: Record<"hale" | "omer", PersonLink[]> = {
  hale: [{ name: "GitHub", url: "https://github.com/seziyy" }],
  // Ask Ömer before launch whether LinkedIn, Medium and X should be on the site.
  omer: [
    { name: "GitHub", url: "https://github.com/buraksal52" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/brksal" },
    { name: "Medium", url: "https://medium.com/@brk52siz" },
    { name: "X", url: "https://x.com/burak_shal" },
  ],
};

/** Photo paths under /public, e.g. "/people/hale.jpg". Empty shows the "[Fotoğraf]" slot. */
export const PHOTO: Record<"hale" | "omer", string> = { hale: "", omer: "" };

export const getProject = (id: string) => PROJECTS.find((p) => p.id === id);
