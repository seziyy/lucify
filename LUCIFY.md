# Lucify website: build brief

You are building the website of **Lucify**, a two-person workshop by Hale and Ömer. It shows what they made together and separately. Visitors are collaborators, clients, hackathon teams and grant reviewers. Within 10 seconds they should know who Lucify is, see real projects, and be able to open a demo or a repo.

**Start from the reference.** `lucify-referans.html` comes with this file. It is the approved design, working, in plain HTML, CSS and JavaScript. Open it in a browser first. Match it; don't redesign it. Where this file and the reference differ, this file wins.

## 1. Your task

1. Turn the reference into a production site. Suggested stack: Next.js (App Router), TypeScript and plain CSS or CSS Modules. If Hale names another stack, use that.
2. Keep the 3D renderer as it is: a small canvas 2D module with no dependencies. Move it to its own client-only file. Don't replace it with three.js.
3. Put all content in one typed data file, so a new project is one new entry.
4. Give every project its own page at `/projeler/<id>`, and English pages under `/en`. Set `lang`, title, description and a share image for each page.
5. Finish with the checklist in section 10.

**Never invent facts.** Values in [brackets] are missing. Keep them visible, list them for Hale, and don't fill them in yourself. No made-up metrics, testimonials, logos, awards or biographies.

## 2. Look

Near-black, calm, drawn in thin lines. The direction is datavar.xyz: take its principles (one line-drawn scene in the hero, two-tone headlines, outlined panels, small captions on figures). Don't copy its artwork, text or logo.

### Colors

| Token | Value | Use |
| --- | --- | --- |
| `bg` | `#0C0A10` | Page background |
| `surface` | `#121017` | Ground behind 3D figures |
| `hairline` | `#2C2833` | 1px outlines and dividers |
| `line-dim` | `#4B4558` | Far lines inside figures, never text |
| `text-secondary` | `#8F8A99` | Secondary text, second line of headlines |
| `text-primary` | `#E6E3EC` | Primary text, main button, chosen filter, focus ring |
| `button-inset` | `#CFCAD8` | Square behind the arrow in the main button |
| `hale` | `#B9A5F2` | Lavender: Hale made it |
| `omer` | `#6D3FE0` | Violet: Ömer made it |

**Lavender and violet mean authorship, nothing else.** Never use them for links, buttons, states or decoration. Always show the name beside the color: Hale, Ömer or Birlikte. Joint work gets both colors on one block. Violet is too dark for small text on `bg`.

### Type

- **Schibsted Grotesk** for everything. **Spline Sans Mono** only for stack, chain, contract address and figure captions.
- Load the `latin` and `latin-ext` subsets. Check İ ı ğ ş ç ö ü in every weight.
- Never use `text-transform: uppercase`; it breaks Turkish i and ı. Sentence case everywhere.

| Style | 1440 px | 390 px | Weight | Letter spacing |
| --- | --- | --- | --- | --- |
| Headline, project name | 84px / 1.02 | 44px | 500 | -0.045em |
| Section heading | 60px / 1.06 | 36px | 500 | -0.04em |
| Featured project | 40px / 1.08 | 32px | 500 | -0.035em |
| Project in the grid | 26px / 1.2 | 26px | 500 | -0.025em |
| Body | 17px / 1.55 | 17px | 400 | 0 |
| Labels, navigation | 16px | 16px | 400 | 0 |
| Mono | 14px / 1.5 | 14px | 400 | 0 |

### Layout

- Content is at most 1200px wide, gutters included: 24px on desktop, 16px on phones. Breakpoints at 1000px and 640px.
- Panels: 1px `hairline` outline, 12px corners. Small controls: 8px corners. No shadows.
- The hero is centered. Every other heading is left-aligned.

## 3. Home page

1. **Header.** Lucify name with a small line block, then Projeler, Biz, İletişim, then TR/EN. Sticky on desktop.
2. **Hero, 684px tall (660px on phones).** Two-line headline, one sentence, one main button, one text link. Behind them runs the 3D scene: a chain of blocks from the left, a neural network from the right, meeting in one shared block. The Projeler heading must show in the first 900px.
3. **Projects.** A board where every project is a block, with the filter on top. Below it come two wide featured panels with alternating sides, then the other projects in one grid divided by hairlines.
4. **Biz.** Hale and Ömer side by side at the same size: figure, photo slot, first-person text, what they work on, links.
5. **İletişim.** One sentence, the email with a copy button, both GitHub links, and the light bulb figure.

### The filter (the signature interaction)

- Four radio buttons with counts: Hepsi, Birlikte, Hale, Ömer. Compute the counts from the data.
- Choosing one raises the matching blocks in their color and sinks the others. The list below shows only the matching projects.
- Pressing a block opens its project. The list holds the same projects as text, so the board is never the only way in.
- Arrow keys move between the choices, and screen readers hear the new count.
- On phones the filter sticks to the top while the list scrolls.

## 4. Project page

One template for all projects, in this order: name and links, 3D figure, screenshot, problem, what was built, who did what, stack, contract (if there is one), result, link to the next project.

Show a link only when it exists. Never show a dead or disabled button. While a URL is missing, print `[GitHub url]` as plain text. Before launch, fill in or remove every one.

## 5. 3D figures

All figures are in the reference, in the object named `FIG`. Each one draws boxes and lines, sorted back to front, so boxes hide what is behind them.

| Figure | Used for | What it shows |
| --- | --- | --- |
| hero scene | Home | A chain and a network meet in one block |
| `blocks` | MIV Blockspace | Stacked blocks under a scanning plane; colored ones are spam |
| `vault` | Harta | A vault, a ring that counts down, three heirs |
| `crowd` | Dead Blockchain Theory | Many pillars, few of them people |
| `layers` | LucidUI | A screen taken apart into layers and measured |
| `house` | ChainSketch | A drawn house that becomes a sealed record |
| `wave` | Quantum Tunnelling | A wave meets a wall and a little passes through |
| `orbit` | Agent Reputation Layer | An agent and the marks others leave around it |
| `shelf` | Viral Things | An empty place on a shelf fills again |
| `chain`, `net` | Biz | Hale and Ömer |
| `bulb` | İletişim | A light bulb, half lavender and half violet |

Rules for a new figure:

- White lines are active, grey lines are still, dim lines are far away. Dashed lines mean a boundary or something not there yet.
- Only solid faces take an author's color. The top face is the full color; the sides are darker.
- No blur, glow, gradients, textures, coins, robots, brains or glowing orbs.

## 6. Motion

- Figures move slowly, and dragging turns them. Vertical scrolling must still work when a finger starts on a figure.
- Draw only the figures that are on screen.
- “Hareketi durdur” in the hero stops every figure.
- With `prefers-reduced-motion`, nothing moves and the filter changes at once.
- Nothing else animates: no fade-in on scroll, no scroll hijacking.

## 7. Projects

### 1. MIV Blockspace

| Field | Value |
| --- | --- |
| id | `miv-blockspace` |
| Author | Both (Birlikte) |
| Featured | yes |
| Figure | `blocks` |
| TR | Monad ağı için açık kaynak izleme altyapısı. Spam MEV’i tespit ediyor, gas tabanı öneriyor ve metrikleri zincir üstü bir oracle ile paylaşıyor. |
| EN | Open-source monitoring for the Monad network. It detects spam MEV, recommends a gas floor and shares its metrics through an on-chain oracle. |
| Stack | Python, FastAPI, Solidity/Foundry, React |
| Status | Monad Blitz Ankara V3 dördüncüsü / Fourth place, Monad Blitz Ankara V3 |
| Year | [year] |
| Contract | Monad testnet [address] |
| Links | Demo: https://miv-blockspace-dashboard.vercel.app<br>GitHub: https://github.com/buraksal52/miv_blockspace |

**Problem (TR):** Hızlı zincirlerde işlem ucuz, yani spam da ucuz. Spam blokları dolduruyor ve gerçek işlemlere yer kalmıyor. Sıradan explorer’larda bu görünmüyor, sabit bir gas tabanı da değişen duruma yetişemiyor.

**Problem (EN):** On fast chains transactions are cheap, so spam is cheap too. It fills blocks and leaves no room for real transactions. Ordinary explorers don’t show this, and a fixed gas floor can’t keep up as things change.

**What was built (TR / EN):**

- Kesinleşen blokları dinleyip spam baskısını puanlayan bir tespit hattı. / A pipeline that listens to finalized blocks and scores spam pressure.
- Nedenini de açıklayan bir gas tabanı önerisi. / A gas floor recommendation that explains itself.
- Öneriyi zincire yazan SpamOracle kontratı. / SpamOracle, a contract that puts the recommendation on-chain.
- Sonuçları gösteren bir API ve React paneli. / An API and a React dashboard that show the results.

### 2. Harta

| Field | Value |
| --- | --- |
| id | `harta` |
| Author | Hale [confirm] |
| Featured | yes |
| Figure | `vault` |
| TR | Stellar üzerinde kripto miras platformu. Sahibinden uzun süre haber alınamazsa varlıklar belirlenen kişilere geçiyor. |
| EN | A crypto inheritance platform on Stellar. If the owner is not heard from for a long time, the assets pass to the people they chose. |
| Stack | Rust/Soroban, Next.js, Freighter |
| Status | [status] |
| Year | [year] |
| Links | Demo: [url]<br>GitHub: [url] |

### 3. Dead Blockchain Theory

| Field | Value |
| --- | --- |
| id | `dead-blockchain-theory` |
| Author | Hale [confirm] |
| Featured | no |
| Figure | `crowd` |
| TR | Zincir üstündeki hareketin ne kadarı gerçekten insan? Bot, spam ve wash trading üzerine bir panel. |
| EN | How much on-chain activity is really human? A dashboard on bots, spam and wash trading. |
| Stack | Next.js, TypeScript, Tailwind CSS |
| Status | [status] |
| Year | [year] |
| Links | Demo: https://dead-blockchain.vercel.app<br>GitHub: https://github.com/seziyy/dead-blockchain |

### 4. LucidUI

| Field | Value |
| --- | --- |
| id | `lucid-ui` |
| Author | Ömer [confirm] |
| Featured | no |
| Figure | `layers` |
| TR | Arayüz ekran görüntüsünü ölçen araç: kontrast, metin yoğunluğu, öğe sayısı. İyi ya da kötü demiyor, sayıları gösteriyor. |
| EN | A tool that measures a UI screenshot: contrast, text density, number of elements. It doesn’t judge, it shows the numbers. |
| Stack | Python, FastAPI, React, Tesseract |
| Status | [status] |
| Year | [year] |
| Links | GitHub: https://github.com/buraksal52/lucid_ui |

### 5. ChainSketch

| Field | Value |
| --- | --- |
| id | `chainsketch` |
| Author | Hale [confirm] |
| Featured | no |
| Figure | `house` |
| TR | Mimar ve tasarımcıların çizimlerini Polygon’da kayıt altına alan fikri mülkiyet platformu. |
| EN | An intellectual property platform that records architects’ and designers’ drawings on Polygon. |
| Stack | Polygon, RainbowKit, wagmi |
| Status | [status] |
| Year | [year] |
| Links | Demo: https://chain-sketch-studio.lovable.app<br>GitHub: [url] |

### 6. Quantum Tunnelling

| Field | Value |
| --- | --- |
| id | `quantum-tunnelling` |
| Author | Ömer [confirm] |
| Featured | no |
| Figure | `wave` |
| TR | Kuantum tünellemeyi sonlu farklar yöntemiyle hesaplayıp hareketli olarak gösteren Python simülasyonu. |
| EN | A Python simulation that computes quantum tunnelling with finite differences and shows it in motion. |
| Stack | Python, Matplotlib |
| Status | [status] |
| Year | [year] |
| Links | GitHub: https://github.com/buraksal52/Quantum_Tunelling |

### 7. Agent Reputation Layer

| Field | Value |
| --- | --- |
| id | `agent-reputation-layer` |
| Author | Hale [confirm] |
| Featured | no |
| Figure | `orbit` |
| TR | [Tek cümlelik açıklama] |
| EN | [One-sentence description] |
| Stack | Next.js, TypeScript |
| Status | [status] |
| Year | [year] |
| Links | Demo: https://agent-reputation-layer.vercel.app<br>GitHub: https://github.com/seziyy/agent-reputation-layer |

### 8. Viral Things

| Field | Value |
| --- | --- |
| id | `viral-things` |
| Author | Hale [confirm] |
| Featured | no |
| Figure | `shelf` |
| TR | Zara, Bershka, Pull & Bear ve Stradivarius’ta tükenen ürün stoğa girince haber veren uygulama. |
| EN | An app that tells you when a sold-out item is back in stock at Zara, Bershka, Pull & Bear or Stradivarius. |
| Stack | Next.js, Supabase, Puppeteer, Telegram Bot API |
| Status | [status] |
| Year | [year] |
| Links | Demo: [url]<br>GitHub: [url] |

## 8. People and contact

| | Hale | Ömer |
| --- | --- | --- |
| Bio (TR) | Full-stack Web3 geliştiricisiyim. Üniversitenin ikinci yılından beri geliştiriyorum, mühendislik buluşmaları da düzenliyorum. | [two or three sentences in his own words] |
| Bio (EN) | I’m a full-stack Web3 developer. I’ve been building since my second year of university, and I organize engineering meetups. | [same, in English] |
| Works on (TR) | Web3 uygulamaları, baştan sona | spam MEV izleme, arayüz ölçümü, fizik simülasyonu |
| Works on (EN) | Web3 applications, end to end | spam MEV monitoring, UI measurement, physics simulation |
| Photo | [photo] | [photo] |
| Links | GitHub: https://github.com/seziyy | GitHub: https://github.com/buraksal52<br>LinkedIn: https://www.linkedin.com/in/brksal<br>Medium: https://medium.com/@brk52siz<br>X: https://x.com/burak_shal |

Lucify email: [email]. Ask Ömer before launch whether his LinkedIn, Medium and X links should be on the site.

## 9. Interface copy

Turkish is the default, and the switch changes every word. Write plain, spoken Turkish in first-person plural. Avoid “yenilikçi”, “çözümler”, “geleceği inşa ediyoruz” and “tutkuyla”. No emoji.

| Key | TR | EN |
| --- | --- | --- |
| `projects` | Projeler | Projects |
| `about` | Biz | About |
| `contact` | İletişim | Contact |
| `lang` | Dil | Language |
| `home` | Lucify ana sayfa | Lucify home |
| `h1a` | Hale ve Ömer. | Hale and Ömer. |
| `h1b` | Birlikte ve ayrı ayrı yaptıklarımız. | What we make together and apart. |
| `sub` | Blockchain ve yapay zekâ üzerine çalışan iki kişilik bir atölye. | A two-person workshop for blockchain and AI. |
| `cta` | Projelere bak | See the projects |
| `write` | Bize yazın | Write to us |
| `stop` | Hareketi durdur | Stop motion |
| `play` | Hareketi başlat | Start motion |
| `pGrey` | Rengi, kimin yaptığını söylüyor. | The color says who made it. |
| `all` | Hepsi | All |
| `both` | Birlikte | Together |
| `filter` | Projeleri kimin yaptığına göre süz | Filter projects by who made them |
| `shown` | proje gösteriliyor | projects shown |
| `board` | Her blok bir proje | Each block is a project |
| `boardFoot` | Bloğa basınca proje açılıyor · Sürükleyince dönüyor | Press a block to open it · Drag to turn |
| `drag` | Sürükleyince dönüyor | Drag to turn |
| `confirm` | [onayla] | [confirm] |
| `status` | [durum] | [status] |
| `year` | [yıl] | [year] |
| `shot` | Ekran görüntüsü | Screenshot |
| `opens` | , yeni sekmede açılır | , opens in a new tab |
| `whyA` | Biz. | About us. |
| `whyB` | İki ayrı ışık, bir atölye. | Two lights, one workshop. |
| `why` | “Luc” ışık demek. İkimiz ayrı ayrı da üretiyoruz, birlikte de. Lucify bu işlerin buluştuğu yer. | “Luc” means light. We make things separately and we make things together. Lucify is where that work meets. |
| `whyTodo` | [Lucify’ı neden başlattınız? Bir iki cümle.] | [Why did you start Lucify? One or two sentences.] |
| `photo` | [Fotoğraf] | [Photo] |
| `bioH` | Full-stack Web3 geliştiricisiyim. Üniversitenin ikinci yılından beri geliştiriyorum, mühendislik buluşmaları da düzenliyorum. | I’m a full-stack Web3 developer. I’ve been building since my second year of university, and I organize engineering meetups. |
| `bioO` | [Ömer’in kendi ağzından iki üç cümle.] | [Two or three sentences in Ömer’s own words.] |
| `works` | Ne üzerine çalışıyor: | Works on: |
| `worksH` | Web3 uygulamaları, baştan sona | Web3 applications, end to end |
| `worksO` | spam MEV izleme, arayüz ölçümü, fizik simülasyonu | spam MEV monitoring, UI measurement, physics simulation |
| `cA` | Yazın. | Write to us. |
| `cB` | Birlikte bir şey yapalım. | Let’s make something. |
| `cText` | Bir proje, bir hackathon ya da bir iş için bize yazabilirsiniz. | For a project, a hackathon or a job, send us a message. |
| `mail` | [e-posta] | [email] |
| `copy` | Adresi kopyala | Copy address |
| `copied` | Kopyalandı | Copied |
| `copyFail` | Kopyalanamadı, adresi seçin | Could not copy, select it |
| `back` | Bütün projeler | All projects |
| `problem` | Sorun | The problem |
| `problemT` | [Bu proje hangi sorunu çözüyor? İki üç cümle.] | [Which problem does this project solve? Two or three sentences.] |
| `built` | Ne yaptık | What we built |
| `builtT` | [Neler yapıldı? Üç madde yeter.] | [What was built? Three points are enough.] |
| `who` | Kim ne yaptı | Who did what |
| `whoH` | [Hale’nin yaptığı kısımlar] | [The parts Hale made] |
| `whoO` | [Ömer’in yaptığı kısımlar] | [The parts Ömer made] |
| `tech` | Stack | Stack |
| `contract` | Contract | Contract |
| `result` | Sonuç | Result |
| `resultT` | [Proje şimdi ne durumda, ne sonuç verdi?] | [Where is the project now, and what came of it?] |
| `next` | Sıradaki proje | Next project |

## 10. Done when

- [ ] The site matches the reference at 1440 and 390 px, with no sideways scroll at 360 px.
- [ ] The filter works with mouse, touch and keyboard, and its counts come from the data.
- [ ] Every project has its own address, and the back button works.
- [ ] TR and EN cover every word, including labels only screen readers hear.
- [ ] Text contrast meets WCAG AA, keyboard focus is always visible, and everything pressable is at least 44px tall.
- [ ] Figures stop off screen, with the stop button, and with reduced motion.
- [ ] İ ı ğ ş ç ö ü look right in every weight.
- [ ] No dead links or disabled buttons, and no console errors.
- [ ] You gave Hale a list of every [bracketed] value that is still missing.
