# What's in this repo

This repo holds three zip archives that haven't been extracted or committed yet. This file records what each one contains, what each part is for, and the problems found while reading them.

| Archive | Size | What it is | Files |
|---|---|---|---|
| [`info.zip`](info.zip) | 195 KB | **ENTR 404 Group 18 coursework**: the Pit Stop business proposal (HW1) and the forecast spreadsheet (HW2) | 3 |
| [`awesome-design-md-main.zip`](awesome-design-md-main.zip) | 806 KB | **VoltAgent "Awesome DESIGN.md"**: 84 design-system write-ups of real brands' websites, made for AI coding agents | 173 files |
| [`scroll-craft-main.zip`](scroll-craft-main.zip) | 6.8 MB | **scroll-craft**: a Claude Code plugin/skill for building scroll-animated websites | 34 files |

Only `info.zip` is project-specific. The other two are third-party GitHub downloads, probably meant as design and build tooling for a Pit Stop website.

---

## 1. `info.zip`: ENTR 404 Group 18 (Pit Stop)

Course: **ENTR 404 "Starting Your Side Gig: E-Commerce"**, University of Michigan. Instructor: Prof. Rishi Narayan.
Team (Group 18): Joani Kaleshi, Ryosuke (Ryo) Michishita, Yahir Villeda (all undergraduate engineering).

```
ENTR404 Group/
├── Project Homework 1_ Overview.docx              # the assignment prompt (copied from Canvas)
├── Group 18 - Project Homework 1_ Overview.docx   # Group 18's submitted proposal
└── Project Homework 2_ Forecast First Draft.xlsx  # 7-tab financial model
```

### 1.1 `Project Homework 1_ Overview.docx`: the assignment prompt

The Canvas assignment page saved as a Word file (it is 153 KB only because it embeds the Lato font files). Due Mon Nov 9, 2026, 4:00 pm. Worth 16 points. Asks for a **1–2 page PDF proposal** covering:

- **Business info**: name, team members, a 1–2 paragraph overview
- **E-commerce plan**: website vs. crowdfunding campaign, and a preliminary product plan
- **Challenges**: where the group could hit roadblocks, and what will be difficult

### 1.2 `Group 18 - Project Homework 1_ Overview.docx`: the proposal (≈750 words)

A memo-style submission dated Nov 9, 2026, with a table of contents and a footer. No comments or tracked changes.

**Pit Stop** is an on-campus parts shop for UMich project teams and student orgs (Robotics, Solar Car, Formula SAE, etc.) that lose build time to shipping delays and slow university purchasing over cheap, common parts.

| Section | What it says |
|---|---|
| Value proposition | Stocks the parts teams use most, in the quantities they need (e.g. 10 M3 screws instead of a box of 500). Same-day pickup or campus delivery. Itemized receipts for reimbursement. |
| Bundles | "Competition Emergency Kit" and "Wiring Restock Pack" |
| Payments | Org **shortcodes** (internal university accounts). Planned later: an online finances site where orgs track purchases and budgets. |
| Revenue model | Buy bulk at wholesale, resell in small packs at a markup. Customers pay for speed and convenience. |
| First customers | Teams the founders already belong to (**MARC**, **RoboMaster**). Then team Slack/Discord channels and word of mouth around the Wilson Center. |
| Channel decision | **Website, not crowdfunding**: the business needs live inventory, same-day fulfillment, receipts and shortcode payment. Hosted platform (Shopify or Square Online), with a custom order form as fallback if shortcode checkout isn't supported. |
| Product plan | Survey team leads first. Stock 15–25 SKUs across fasteners, connectors & wire, consumables, filament and bundles. Price = wholesale + a markup below what shipping plus lost time would cost the team. |
| Roadblocks | University approval for shortcodes and on-campus selling. Sales tax, business registration, liability for resold electrical parts. Competition from Amazon, McMaster-Carr and Digi-Key. |
| Difficulties | Inventory risk and cash flow. Storage. Same-day fulfillment around student schedules. The finance website is effectively a second product, so it is deferred. |

### 1.3 `Project Homework 2_ Forecast First Draft.xlsx`: the forecast model

A 7-tab workbook with formulas throughout and no macros or charts. The model runs on a **Dec–Nov year**: Year 1 is Dec 2026 – Nov 2027 and the launch is Dec 2026. The workbook was last updated Nov 16, 2026.

The workbook's own color key:
- **Blue text**: a hand-entered input
- **Black text**: a formula
- **Green text**: a value pulled from another tab
- **Yellow fill**: an estimate to validate before the final report

| Tab | Contents |
|---|---|
| **Readme** | Business blurb, team info, a 5-year Key Results table, the color key and a tab index |
| **Assumptions** | Every input: customers, sales, the yearly schedule, product mix and margins, operating costs, funding, expansion |
| **Startup Costs** | One-time launch costs: **$1,500** in total, of which $1,200 is inventory and $300 is expenses |
| **Products & Suppliers** | 13 products + 2 bundles, with Alibaba unit costs, landed cost, price, margin, MOQ and supplier links |
| **Year 1** | Monthly P&L and cash for Dec 2026 – Nov 2027, driven by a seasonal "busy-ness index" |
| **5-Year Forecast** | Yearly P&L and cash for Years 1–5, plus expansion to other schools from Year 3 and sanity checks |
| **LTV-CAC** | Customer lifetime value vs. acquisition cost (Shortcut C and Fast B methods) |

#### Key inputs (Assumptions tab)

| Input | Value | | Input | Value |
|---|---|---|---|---|
| Starting accounts (Dec 2026) | 2 | | E-commerce platform | $39/mo |
| Annual account retention | 75% 🟨 | | Domain | $20/yr |
| Orders per account per year | 18 🟨 | | Liability insurance | $300/yr 🟨 |
| Average order value (AOV) | $40 🟨, +5%/yr | | Payment processing | 1.5% of revenue |
| New UMich accounts, Years 1–5 | 10 · 12 · 15 · 18 · 20 🟨 | | Marketing (flyers/stickers) | $240/yr |
| Paid staff hours per week, Years 1–5 | 0 · 6 · 10 · 15 · 20 | | Free starter pack per new account | $10 |
| Storage, Years 1–5 | $0 · $50 · $50 · $100 · $100 per month | | Student wage × paid weeks per year | $15/hr × 32 weeks |
| Packaging per order / shrinkage | $0.50 / 2% of revenue | | Founder investment | $2,000 🟨 |
| New schools opened | 1 a year from Year 3 🟨 | | Per new school | 8 accounts/yr, $2,000 launch cost, 8 staff hrs/week 🟨 |

🟨 = yellow "estimate to validate" in the workbook. Products & Suppliers also flags tariff (25%) and freight (30%).

**Product mix and gross margin by category:**

| Category | Share of sales | Gross margin |
|---|---|---|
| Fasteners | 20% | 70% |
| Connectors & wire | 30% | 55% |
| Consumables | 20% | 50% |
| Filament | 15% | 20% |
| Bundles | 15% | 45% |
| **Blended** | | **50.25%** |

All five category margins are yellow-flagged.

#### Products & Suppliers

Landed cost per pack = units × Alibaba unit price × (1 + 25% tariff + 30% freight).

| Product | Sold as | Landed cost | Price | Margin | MOQ (units) |
|---|---|---|---|---|---|
| M3 socket head screws, stainless | 10-pack | $0.31 | $2.00 | 84.5% | 1,000 |
| M3 hex nuts, stainless | 20-pack | $0.16 | $1.50 | 89.7% | 1,000 |
| M3 brass heat-set inserts | 20-pack | $0.62 | $3.00 | 79.3% | 100 |
| Nylon zip ties, 150 mm | 25-pack | $0.25 | $1.50 | 83.2% | 1,000 |
| XT60 connector pair (M+F) | 1 pair | $0.19 | $2.00 | 90.7% | 50 |
| JST-XH 2-pin pigtail | 5-pack | $1.24 | $3.00 | 58.7% | 100 |
| Insulated ring terminals, 22–16 AWG | 10-pack | $0.23 | $1.50 | 84.5% | 1,000 |
| Silicone wire, 18 AWG | 1 m | $0.31 | $1.50 | 79.3% | 10 |
| Silicone wire, 22 AWG | 1 m | $0.16 | $1.00 | 84.5% | 10 |
| Heat shrink kit (~580 pcs) | 1 kit | $4.42 | $9.00 | 50.9% | 10 |
| Solder 63/37, 0.8 mm, 100 g | 1 spool | $2.95 | $8.00 | 63.2% | 300 |
| Electrical tape, ¾ in | 1 roll | $0.14 | $1.50 | 90.7% | 10 |
| PLA filament, 1.75 mm, 1 kg (SUNLU) | 1 spool | $9.15 | $16.00 | 42.8% | 1 |
| **Competition Emergency Kit** | kit | $2.08 | $20.00 | 89.6% | — |
| **Wiring Restock Pack** | kit | $7.67 | $25.00 | 69.3% | — |

What the bundles contain:
- **Emergency Kit**: 2× XT60 pairs, 1 pack each of M3 screws, nuts, zip ties and ring terminals, 2 m of 18 AWG wire, and 1 roll of tape.
- **Wiring Restock Pack**: 4 m of 18 AWG wire, 2 m of 22 AWG wire, 1 JST pack, 2 ring-terminal packs and 1 heat-shrink kit.

Suppliers named:
- Fred Industrial (HK)
- FSCAT
- Dongguan QS Electronic Tech
- Sundimo
- Guangzhou Liansheng
- Dongguan Qianli
- SUNLU
- Several generic Alibaba or Accio listings

#### Results (5-Year Forecast tab)

| | Year 1 | Year 2 | Year 3 | Year 4 | Year 5 |
|---|---|---|---|---|---|
| Schools open | 1 | 1 | 2 | 3 | 4 |
| Ending accounts | 12 | 21 | 38.8 | 63.1 | 91.3 |
| Orders | 110 | 270 | 491 | 829 | 1,247 |
| AOV | $40.00 | $42.00 | $44.10 | $46.31 | $48.62 |
| **Revenue** | **$4,413** | **$11,340** | **$21,631** | **$38,393** | **$60,646** |
| Gross margin (after packaging + shrinkage) | 47.0% | 47.1% | 47.1% | 47.2% | 47.2% |
| Operating expenses | $1,494 | $4,798 | $12,822 | $20,024 | $26,698 |
| …of which student staff | $0 | $2,880 | $8,640 | $14,880 | $21,120 |
| **Net income (pre-tax)** | **$580** | **$538** | **−$2,631** | **−$1,914** | **$1,940** |
| **Ending cash** | **$1,380** | **$1,918** | **−$712** | **−$2,626** | **−$686** |

**Year 1 by month:**
- Busy months are Dec–Mar and Sep–Oct, matching competition season. Apr–Jul runs at 0.2–0.4× a normal month, Aug at 0.8× and Nov at 0.6×.
- Monthly revenue ranges from $77 (May/June) to $852 (October).
- December loses $301 because the $300 of startup expenses land there.
- Cash bottoms out at **$499** in Dec 2026 and ends Year 1 at $1,380.

**LTV-CAC (uses Year 2 figures):**
- Customer lifespan: 4 years, from 75% retention.
- Lifetime revenue: $3,024 per account. Lifetime profit (LTP): $1,378.
- Discounted LTV (Fast B, 10% discount rate): **$1,082**.
- CAC: **$34** with the Shortcut method (Year-1 marketing ÷ 10 accounts). **$177** with Fast B, which adds founder sales time at $960 and software at $468.
- **LTP:CAC is 40.5** (Shortcut). **LTV:CAC is 6.1** (Fast B). CAC payback is 6.2 months.
- By year, CAC rises from $30–34 to $61–107 once the per-school launch costs start.

#### Issues found in the forecast (worth fixing before the final report)

1. **Wrong year labels.** The headers on the Readme (`B12:F12`) and 5-Year Forecast (`B4:F4`) tabs label Years 3 and 4 as "Dec 2027 – Nov 2028" (the same as Year 2) and Year 5 as "Dec 2028 – Nov 2029". They should read Dec 2028–Nov 2029, Dec 2029–Nov 2030 and Dec 2030–Nov 2031. Separately, the Assumptions tab and the Readme tab index use calendar years ("2027–2031") even though the model runs Dec–Nov.
2. **Readme Key Results are typed-in numbers.** `Readme!B13:F18` are typed values formatted in green ("pulled from another tab"). They won't update when an assumption changes. They should be formulas pointing at `'5-Year Forecast'`.
3. **Product count is wrong.** The Readme says "15 products + 2 bundles". The tab actually has 13 products + 2 bundles (15 SKUs in total).
4. **Cash goes negative in Years 3–5,** down to −$2,626 in Year 4, and no financing line covers it. As modeled, school expansion ($2,000 launch cost plus 8 staff hours a week per school, alongside rising UMich staffing) isn't self-funding. The final model needs either a funding source or a slower or cheaper expansion.
5. **Product margins don't feed the model.** The tab's computed category averages are 84% / 80% / 68% / 43% / 79%. The Assumptions values the model actually uses are 70% / 55% / 50% / 20% / 45%, which is 14–35 points lower in every category. That may be an intentional cushion, but the report should explain the gap or reconcile it.
6. **The solder MOQ ties up most of the inventory budget.** 300 spools × $1.90 × 1.55 ≈ **$884 landed**. That is 74% of the $1,200 starting inventory, and buying every other item at its MOQ costs only about $170 more. At $8 a spool, 300 spools is $2,400 of retail: more than half of Year 1's total revenue ($4,413), for one consumable.
7. **Some supplier links can't back up the price.**
   - The 18 and 22 AWG wire both link to a generic "wire company list" page.
   - XT60 links to a category page.
   - Ring terminals and heat shrink both link to the Sundimo company profile.
   - Solder links to an Accio search.
   - The M3 "socket head screws" link points to a *socket **set** screw* assortment kit, a different part.
8. **Payment processing at 1.5% is not yellow-flagged.** Online card processing usually costs more than this (often around 3% plus a per-transaction fee). Shortcode payments may be cheaper, so the mix matters.
9. **Freight is a flat 30% of product cost.** This probably understates heavy items: a 1 kg filament spool at $5.90 gets only $1.77 of freight.
10. **Minor:**
    - Year 1 applies no churn; retention only kicks in from Year 2.
    - Inventory stays flat at $1,200 while revenue grows about 14×.
    - Account counts go fractional (15.75, 29.06…).
    - The Products tab is titled "Products & Supplies" but named "Products & Suppliers".

#### How the proposal and the forecast line up
- **Consistent:**
  - Website over crowdfunding.
  - A $39/mo hosted platform.
  - 15–25 SKUs.
  - Same-day pickup.
  - Both bundles.
  - A founder-funded launch.
- **In the proposal but not the forecast:**
  - M4/M5 screws, washers, 16 AWG wire, flux and PETG.
  - Campus delivery cost.
  - The student-org finance website.
  - Shortcode-specific payment costs or approval timelines.

---

## 2. `awesome-design-md-main.zip`: Awesome DESIGN.md (VoltAgent)

A snapshot of the public GitHub repo [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) (MIT licence, © 2026 VoltAgent; zip dated Oct 28, 2026).

It is a curated set of **DESIGN.md** files. A DESIGN.md is a plain-markdown design-system description, a format introduced by Google Stitch, that you drop into a project so an AI coding agent can "build me a page that looks like this". Each file was reverse-engineered from a real company's public website: its colors, type, spacing, components, and dos and don'ts.

```
awesome-design-md-main/
├── README.md              # catalogue by category, format explanation, sponsor/promo blocks
├── CONTRIBUTING.md        # "open an issue first"; new DESIGN.md PRs are NOT accepted
├── LICENSE                # MIT
├── .gitignore             # .DS_Store
├── .github/FUNDING.yml    # github: voltagent
├── .github/ISSUE_TEMPLATE/design-md-request.yml   # request form: site URL, email, paid "prioritize" option
└── design-md/<brand>/     # 84 brand folders, each with:
    ├── DESIGN.md          # the design system (4–44 KB, ~2.4 MB in total)
    └── README.md          # 3-line stub pointing to getdesign.md/<brand>/design-md
```

### Two DESIGN.md formats

The collection uses two formats.

**"alpha" (74 files): YAML front matter plus prose.**
- **Front matter:** `version: alpha`, `name`, `description`, then machine-readable tokens:
  - `colors` (8–47 named hex values)
  - `typography` (6–21 named styles with family, size, weight, line-height, tracking and OpenType features)
  - `rounded` (radius scale)
  - `spacing` (spacing scale)
  - `components` (10–60 component specs that reference the tokens, e.g. `{colors.primary}`)
- **Body sections:** *Overview · Colors · Typography · Layout · Elevation & Depth · Shapes · Components · Do's and Don'ts*. Most files then add *Responsive Behavior* and *Iteration Guide*, and 43 add *Known Gaps*.

**Legacy (10 files): no front matter.**
- These are the files the README describes: 9 numbered sections, from *1. Visual Theme & Atmosphere* to *9. Agent Prompt Guide*.
- Files: Kraken, Lamborghini, Lovable, Mastercard, Runway, Sanity, Spotify, Starbucks, Tesla, The Verge.
- Kraken's is the thinnest in the set at 4 KB.

### Things to know about this collection
- **The preview files are missing.** The README says each brand folder also has `preview.html` and `preview-dark.html` swatch pages. Neither file is in this zip; the previews only exist on getdesign.md.
- **The README is out of step with the folders.** Its badge says 84 brands but it lists 83: **Slack** has a folder and isn't listed. Its "What's inside" section describes only the legacy 9-section format, not the alpha format most files use.
- **Brand names are deliberately misspelled.** In many front-matter `name`/`description` fields: "Stripi", "Shopifi", "Slacc", "Supabaze", "Superhumon", "Sentri". The README says the repo claims no ownership of any brand's identity. Use these as *style references*; copying a real company's look wholesale would be a trademark/trade-dress problem for a real business like Pit Stop.
- **Most fonts are proprietary.** Examples: Söhne, SF Pro, Cereal, Copernicus, BMW Type. Many alpha files include a "Note on Font Substitutes" with free alternatives.
- **The repo is partly promotional.** It funnels to getdesign.md, which offers paid priority requests, a "website starter kit" and sponsorships.
- **Best fit for a Pit Stop storefront:** the *E-commerce & Retail* group (Airbnb, Meta, mydealz, Nike, Shopify, Starbucks). mydealz's dense product-card feed is the closest to a parts catalogue.

### Full catalogue (84 brands)

For **alpha** files, Primary, Canvas and Fonts come straight from the front-matter tokens. For brands with a dark canvas, `primary` is often white: it is the button color, not the brand color. **Legacy** files have no tokens, so those cells show — (fonts taken from the prose where stated).

#### AI & LLM Platforms

| Brand | Folder | Format | Primary | Canvas | Fonts | Summary (from README) |
|---|---|---|---|---|---|---|
| Claude | `claude` | alpha | `#cc785c` | `#faf9f5` | StyreneB, Copernicus | Anthropic's AI assistant. Warm terracotta accent, clean editorial layout |
| Cohere | `cohere` | alpha | `#17171c` | `#ffffff` | Unica77 Cohere Web, CohereText | Enterprise AI platform. Vibrant gradients, data-rich dashboard aesthetic |
| ElevenLabs | `elevenlabs` | alpha | `#292524` | `#f5f5f5` | Inter, Waldenburg | AI voice platform. Dark cinematic UI, audio-waveform aesthetics |
| Jobright | `jobright` | alpha | `#00f0a0` | `#ffffff` | Inter, Titillium Web | AI job-hunting platform. Spring-mint green, black pill buttons, condensed Titillium headlines |
| Minimax | `minimax` | alpha | `#0a0a0a` | `#ffffff` | DM Sans | AI model provider. Bold dark interface with neon accents |
| Mistral AI | `mistral.ai` | alpha | `#fa520f` | `#ffffff` | Inter, PP Editorial Old | Open-weight LLM provider. French-engineered minimalism, purple-toned |
| Ollama | `ollama` | alpha | `#000000` | `#ffffff` | ui-sans-serif, SF Pro Rounded | Run LLMs locally. Terminal-first, monochrome simplicity |
| OpenCode AI | `opencode.ai` | alpha | `#201d1d` | `#fdfcfc` | Berkeley Mono | AI coding platform. Developer-centric dark theme |
| Replicate | `replicate` | alpha | `#ea2804` | `#f9f7f3` | basier-square, rb-freigeist-neue | Run ML models via API. Clean white canvas, code-forward |
| Runway | `runwayml` | legacy | — | — | — | AI creative-tools platform with an editorial film-festival aesthetic — cinematic dark heroes, paper-white… |
| Together AI | `together.ai` | alpha | `#000000` | `#ffffff` | The Future, PP Neue Montreal Mono | Open-source AI infrastructure. Technical, blueprint-style design |
| VoltAgent | `voltagent` | alpha | `#00d992` | `#101010` | Inter, SFMono-Regular | AI agent framework. Void-black canvas, emerald accent, terminal-native |
| xAI | `x.ai` | alpha | `#ffffff` | `#0a0a0a` | universalSans, GeistMono | Elon Musk's AI lab. Stark monochrome, futuristic minimalism |

#### Developer Tools & IDEs

| Brand | Folder | Format | Primary | Canvas | Fonts | Summary (from README) |
|---|---|---|---|---|---|---|
| Cursor | `cursor` | alpha | `#f54e00` | `#f7f7f4` | CursorGothic, JetBrains Mono | AI-first code editor. Sleek dark interface, gradient accents |
| Expo | `expo` | alpha | `#000000` | `#ffffff` | Inter, JetBrains Mono | React Native platform. Dark theme, tight letter-spacing, code-centric |
| Lovable | `lovable` | legacy | — | — | Camera Plain Variable | AI full-stack builder. Playful gradients, friendly dev aesthetic |
| Raycast | `raycast` | alpha | `#ffffff` | `#07080a` | Inter | Productivity launcher. Sleek dark chrome, vibrant gradient accents |
| Superhuman | `superhuman` | alpha | `#1b1938` | `#ffffff` | Super Sans VF | Fast email client. Premium dark UI, keyboard-first, purple glow |
| Vercel | `vercel` | alpha | `#171717` | `#ffffff` | Geist, Geist Mono | Frontend deployment platform. Black and white precision, Geist font |
| Warp | `warp` | alpha | `#f7f5f0` | `#2b2622` | Inter, DM Mono | Modern terminal. Dark IDE-like interface, block-based command UI |

#### Backend, Database & DevOps

| Brand | Folder | Format | Primary | Canvas | Fonts | Summary (from README) |
|---|---|---|---|---|---|---|
| ClickHouse | `clickhouse` | alpha | `#faff69` | `#0a0a0a` | Inter, JetBrains Mono | Fast analytics database. Yellow-accented, technical documentation style |
| Composio | `composio` | alpha | `#0007cd` | `#0f0f0f` | abcDiatype, JetBrains Mono | Tool integration platform. Modern dark with colorful integration icons |
| HashiCorp | `hashicorp` | alpha | `#000000` | `#000000` | hashicorpSans | Infrastructure automation. Enterprise-clean, black and white |
| MongoDB | `mongodb` | alpha | `#00ed64` | `#ffffff` | Euclid Circular A, Source Code Pro | Document database. Green leaf branding, developer documentation focus |
| Oracle | `oracle` | alpha | `#312d2a` | `#ffffff` | Oracle Sans, Georgia | Enterprise cloud and database software. Warm neutral ladder, charcoal-only actions, red saved for the wordmark |
| PostHog | `posthog` | alpha | `#f7a501` | `#eeefe9` | IBM Plex Sans Variable, ui-monospace | Product analytics. Playful hedgehog branding, developer-friendly dark UI |
| Sanity | `sanity` | legacy | — | — | waldenburgNormal | Headless content platform with a dark-first editorial marketing surface — 112px display type, IBM Plex… |
| Sentry | `sentry` | alpha | `#150f23` | — | Rubik, Sentri Display | Error monitoring. Dark dashboard, data-dense, pink-purple accent |
| Supabase | `supabase` | alpha | `#3ecf8e` | `#ffffff` | Circular, ui-monospace | Open-source Firebase alternative. Dark emerald theme, code-first |

#### Productivity & SaaS

| Brand | Folder | Format | Primary | Canvas | Fonts | Summary (from README) |
|---|---|---|---|---|---|---|
| Cal.com | `cal` | alpha | `#111111` | `#ffffff` | Inter, Cal Sans | Open-source scheduling. Clean neutral UI, developer-oriented simplicity |
| Intercom | `intercom` | alpha | `#111111` | `#f5f1ec` | Saans, SaansMono | Customer messaging. Friendly blue palette, conversational UI patterns |
| Linear | `linear.app` | alpha | `#5e6ad2` | `#010102` | Linear Display, Linear Text | Project management for engineers. Ultra-minimal, precise, purple accent |
| Mintlify | `mintlify` | alpha | `#0a0a0a` | `#ffffff` | Inter, Geist Mono | Documentation platform. Clean, green-accented, reading-optimized |
| Notion | `notion` | alpha | `#5645d4` | `#ffffff` | Notion Sans | All-in-one workspace. Warm minimalism, serif headings, soft surfaces |
| Resend | `resend` | alpha | `#fcfdff` | `#000000` | Inter, ABC Favorit | Email API for developers. Minimal dark theme, monospace accents |
| SAP | `sap` | alpha | `#0057d2` | `#ffffff` | 72 Brand Variable | Enterprise business software. White canvas, flat blue bands, application-frame chrome |
| Zapier | `zapier` | alpha | `#ff4f00` | `#fffefb` | Inter, Degular Display | Automation platform. Warm orange, friendly illustration-driven |

#### Design & Creative Tools

| Brand | Folder | Format | Primary | Canvas | Fonts | Summary (from README) |
|---|---|---|---|---|---|---|
| Airtable | `airtable` | alpha | `#181d26` | `#ffffff` | Haas, Haas Groot Disp | Spreadsheet-database hybrid. Colorful, friendly, structured data aesthetic |
| Clay | `clay` | alpha | `#0a0a0a` | `#fffaf0` | Inter, Plain Black | Creative agency. Organic shapes, soft gradients, art-directed layout |
| Figma | `figma` | alpha | `#000000` | `#ffffff` | figmaSans, figmaMono | Collaborative design tool. Vibrant multi-color, playful yet professional |
| Framer | `framer` | alpha | `#ffffff` | `#090909` | Inter Variable, GT Walsheim Medium | Website builder. Bold black and blue, motion-first, design-forward |
| Miro | `miro` | alpha | `#1c1c1e` | `#ffffff` | Roobert PRO | Visual collaboration. Bright yellow accent, infinite canvas aesthetic |
| Webflow | `webflow` | alpha | `#080808` | `#ffffff` | WF Visual Sans Variable, WFVisualSans-Mono | Visual web builder. Blue-accented, polished marketing site aesthetic |

#### Fintech & Crypto

| Brand | Folder | Format | Primary | Canvas | Fonts | Summary (from README) |
|---|---|---|---|---|---|---|
| Binance | `binance` | alpha | `#fcd535` | `#ffffff` | BinanceNova, BinancePlex | Crypto exchange. Bold Binance Yellow on monochrome, trading-floor urgency |
| Coinbase | `coinbase` | alpha | `#0052ff` | `#ffffff` | Coinbase Sans, Coinbase Display | Crypto exchange. Clean blue identity, trust-focused, institutional feel |
| Kraken | `kraken` | legacy | — | — | Kraken-Brand, Kraken-Product | Crypto trading platform. Purple-accented dark UI, data-dense dashboards |
| Mastercard | `mastercard` | legacy | — | — | MarkForMC | Global payments network. Warm cream canvas, orbital pill shapes, editorial warmth |
| Mercury | `mercury` | alpha | `#5266eb` | `#fbfcfd` | arcadia, arcadiaDisplay | Startup banking platform. Ink-violet night world, indigo action pill, light custom sans |
| NerdWallet | `nerdwallet` | alpha | `#008254` | `#ffffff` | Gotham, GothamDisplay | Personal finance comparison platform. Deep spruce green, mint washes, near-square corners |
| Revolut | `revolut` | alpha | `#494fdf` | `#ffffff` | Aeonik Pro, Inter | Digital banking. Sleek dark interface, gradient cards, fintech precision |
| Stripe | `stripe` | alpha | `#533afd` | `#ffffff` | sohne-var | Payment infrastructure. Signature purple gradients, weight-300 elegance |
| Wise | `wise` | alpha | `#9fe870` | `#ffffff` | Inter, Wise Sans | International money transfer. Bright green accent, friendly and clear |

#### E-commerce & Retail

| Brand | Folder | Format | Primary | Canvas | Fonts | Summary (from README) |
|---|---|---|---|---|---|---|
| Airbnb | `airbnb` | alpha | `#ff385c` | `#ffffff` | Airbnb Cereal VF | Travel marketplace. Warm coral accent, photography-driven, rounded UI |
| Meta | `meta` | alpha | `#0064e0` | `#ffffff` | Optimistic VF | Tech retail store. Photography-first, binary light/dark surfaces, Meta Blue CTAs |
| mydealz | `mydealz` | alpha | `#30a83c` | `#f3f5f7` | Averta CY, monospace | German deals community. Dense white-card feed, hot and cold voting pill, brand green |
| Nike | `nike` | alpha | `#111111` | `#ffffff` | Helvetica Now Text Medium, Helvetica Now Display Medium | Athletic retail. Monochrome UI, massive uppercase Futura, full-bleed photography |
| Shopify | `shopify` | alpha | `#000000` | `#ffffff` | NeueHaasGrotesk Display, Inter Variable | E-commerce platform. Dark-first cinematic, neon green accent, ultra-light display type |
| Starbucks | `starbucks` | legacy | — | — | — | Coffee retail flagship. Four-tier earth-green system, warm cream canvas, proprietary SoDoSans typography |

#### Media & Consumer Tech

| Brand | Folder | Format | Primary | Canvas | Fonts | Summary (from README) |
|---|---|---|---|---|---|---|
| 1win | `1win` | alpha | `#00b24b` | `#141415` | Inter | Crypto casino and sportsbook. Near-black canvas, vivid green action color, dense game-tile rails |
| Al Jazeera | `aljazeera` | alpha | `#fa9000` | `#ffffff` | Roboto | Global news network. Flat white paper, dense Roboto headlines, orange signature and live red |
| Apple | `apple` | alpha | `#0066cc` | `#ffffff` | SF Pro Text, SF Pro Display | Consumer electronics. Premium white space, SF Pro, cinematic imagery |
| DJI | `dji` | alpha | `#0070d5` | `#ffffff` | Open Sans | Drone and camera maker. Studio product tiles, engineering-blue pills, tight Open Sans |
| HP | `hp` | alpha | `#024ad8` | `#ffffff` | Forma DJR Micro | PC and printer maker. Pure white canvas, HP Electric Blue signal CTA, geometric Forma DJR Micro, blue… |
| IBM | `ibm` | alpha | `#0f62fe` | `#ffffff` | IBM Plex Sans | Enterprise technology. Carbon design system, structured blue palette |
| NVIDIA | `nvidia` | alpha | `#76b900` | `#ffffff` | NVIDIA-EMEA | GPU computing. Green-black energy, technical power aesthetic |
| Oura | `oura` | alpha | `#2a72de` | `#f7f1e8` | AkkuratLL, Editorial New | Smart ring wellness brand. Warm paper cream, editorial serif, earth-tone accents |
| Pinterest | `pinterest` | alpha | `#e60023` | `#ffffff` | Pin Sans | Visual discovery platform. Red accent, masonry grid, image-first |
| PlayStation | `playstation` | alpha | `#0070d1` | `#ffffff` | PlayStation SST | Gaming console retail. Three-surface channel layout, cyan hover-scale interaction |
| SpaceX | `spacex` | alpha | `#000000` | `#ffffff` | D-DIN, D-DIN-Bold | Space technology. Stark black and white, full-bleed imagery, futuristic |
| Spotify | `spotify` | legacy | — | — | SpotifyMixUI | Music streaming. Vibrant green on dark, bold type, album-art-driven |
| The Verge | `theverge` | legacy | — | — | — | Tech editorial media. Acid-mint and ultraviolet accents, Manuka display type |
| Uber | `uber` | alpha | `#000000` | `#ffffff` | UberMoveText, UberMove | Mobility platform. Bold black and white, tight type, urban energy |
| Vodafone | `vodafone` | alpha | `#e60000` | `#ffffff` | Vodafone | Global telecom brand. Monumental uppercase display, Vodafone Red chapter bands |
| WIRED | `wired` | alpha | `#000000` | `#ffffff` | Apercu, WiredDisplay | Tech magazine. Paper-white broadsheet density, custom serif, ink-blue links |

#### Automotive

| Brand | Folder | Format | Primary | Canvas | Fonts | Summary (from README) |
|---|---|---|---|---|---|---|
| BMW | `bmw` | alpha | `#1c69d4` | `#ffffff` | BMW Type Next Latin | Luxury automotive. Dark premium surfaces, precise German engineering aesthetic |
| BMW M | `bmw-m` | alpha | `#ffffff` | `#000000` | BMWTypeNextLatin, BMWTypeNextLatin Light | Performance automotive. Motorsport-inspired contrast, M color accents, precision-driven layout |
| Bugatti | `bugatti` | alpha | `#ffffff` | `#000000` | Bugatti Display, Bugatti Monospace | Luxury hypercar. Cinema-black canvas, monochrome austerity, monumental display type |
| Ferrari | `ferrari` | alpha | `#da291c` | `#181818` | FerrariSans | Luxury automotive. Chiaroscuro black-white editorial, Ferrari Red with extreme sparseness |
| Lamborghini | `lamborghini` | legacy | — | — | LamboType | Luxury automotive. True black cathedral, gold accent, LamboType custom Neo-Grotesk |
| Renault | `renault` | alpha | `#ffed00` | `#ffffff` | NouvelR | French automotive. Vivid aurora gradients, NouvelR proprietary typeface, zero-radius buttons |
| Tesla | `tesla` | legacy | — | — | Universal Sans Display | Electric vehicles. Radical subtraction, cinematic full-viewport photography, Universal Sans |

#### Retro Web · DESIGN.md Nostalgia

| Brand | Folder | Format | Primary | Canvas | Fonts | Summary (from README) |
|---|---|---|---|---|---|---|
| Dell (1996) | `dell-1996` | alpha | `#e91d2a` | `#ffffff` | Helvetica, Times New Roman | Catalog-era enterprise web. Literal black page frame, flat color-block "ribbon cards", chunky… |
| Nintendo.com (2001) | `nintendo-2001` | alpha | `#e60012` | `#7a8aba` | Arial, Arial Black | Y2K "console chrome" web. Brushed-periwinkle beveled metal panels, a halftone-dotted carbon nav glowing… |

#### Not listed in README

| Brand | Folder | Format | Primary | Canvas | Fonts | Summary |
|---|---|---|---|---|---|---|
| Slack | `slack` | alpha | `#4a154b` | `#ffffff` | Salesforce-Sans, Salesforce-Avant-Garde | An inspired interpretation of Slacc's design language — a workplace messaging brand built on a deep… |

---

## 3. `scroll-craft-main.zip`: scroll-craft (Claude Code plugin)

A snapshot of [nateherkai/scroll-craft](https://github.com/nateherkai/scroll-craft) by Nate Herk. MIT licence. **Version 0.3.1** (CHANGELOG entry dated Sep 30, 2026).

It is an **agent skill** that plans, builds and self-checks single-page, scroll-driven marketing sites for "service, product, food, and drink brands". In these sites, scroll position acts as a timeline: it scrubs video, pins sections, pans rails and reveals type. A headless-Chrome harness then screenshots every scroll position to check the result.

```
scroll-craft-main/
├── .claude-plugin/marketplace.json    # marketplace "nateherk" → plugin "nateherk-design" v0.3.1
├── README.md · EXAMPLES.md · LICENSE · .env.example · .gitignore
├── media/{ais,nateherk,perkform}.webp # animated 760×428 demo recordings (0.9–3.5 MB each)
└── plugins/nateherk-design/
    ├── .claude-plugin/plugin.json     # no hooks, MCP servers or slash commands
    └── skills/scroll-craft/
        ├── SKILL.md                   # the procedure the agent follows
        ├── CHANGELOG.md               # build-by-build notes, Aug 21 – Sep 30, 2026
        ├── engine/scrollcraft.js|css  # zero-dependency scroll runtime + design tokens
        ├── references/                # 11 docs: taste, feel, uniqueness, worlds, devices, verify…
        ├── scripts/                   # doctor, workspace, kie (AI generation), encode, serve, shoot, worldflight-assert
        └── templates/FINGERPRINTS.md  # empty "already used designs" registry
```

**Install** (from its README):
- Claude Code: `/plugin marketplace add nateherkai/scroll-craft`, then `/plugin install nateherk-design`. Invoke it with `/nateherk-design:scroll-craft`.
- Codex or other agents: copy the skill folder, or tell the agent to read `SKILL.md`.
- First run: `node …/scripts/doctor.mjs`, then `node …/scripts/workspace.mjs --ensure`.

### How the skill works (SKILL.md)

| Step | What happens |
|---|---|
| **0. Brief** | Asks 8 questions in one pass: vibe, scroll journey, energy curve, feeling per stage, the "one thing no other site does", how far from premium-minimal to go, one world or many scenes, existing assets. Answers go verbatim to `builds/<name>/BRIEF.md`. Then it runs `doctor.mjs` and `workspace.mjs`, and copies the engine into the build (the engine is never edited per project). |
| **1. Journey** | Asks who the page is for, what they must believe and the single call to action. Picks an art-direction "world". Writes 4–7 journey beats. |
| **2. Grammar → gate → score** | Picks 1 of 8 page grammars: Filmic one-shot, Chaptered editorial, Live surface, Continuous world, Typographic poster, Gallery/catalog, Split stage, Rhythmic cutlist. Invents a bespoke "signature move". Must differ from every past build in `FINGERPRINTS.md` on ≥4 of 6 dimensions. Writes a feeling curve, then a Beat / Device / Why table: ≥4 device families, never the same device twice in a row, ≤2 video-scrub acts, one peak. |
| **3. Assets** | Uses supplied media, or generates photoreal stills and 5-second clips through **kie.ai** (`kie.mjs still`/`shot`). Encodes them for scrubbing with ffmpeg (`encode.sh`). Layers the hero into background, subject, foreground and atmosphere. |
| **4. Build** | Semantic HTML from `references/template.html`, themed with 6 colour tokens and 2 fonts (`--sc-canvas`, `--sc-surface`, `--sc-ink`, `--sc-ink-soft`, `--sc-accent`, `--sc-accent-ink`, `--sc-font-display`, `--sc-font-text`). |
| **5. Verify** | `npm i playwright-core`, `serve.mjs`, then `shoot.mjs` at desktop, 390×844 mobile and reduced-motion sizes. Reviews the contact sheet, keyboard focus order and a cold "feel check". It checks for dead scroll, frozen clips, cues that never peak, and contrast. States that real phones aren't covered. |

**Hard rules** (ship-blockers), among others:
- No scroll cues or `01 / 06` counters.
- No em dashes, no all-centred copy.
- No gradient text or neon glow.
- No text baked into images.
- No invented statistics.
- No audio.
- No `transition: all`.
- Never edit the engine.

The run ends with a short report and a new row appended to `FINGERPRINTS.md`.

**Reference docs** (`references/`):
- **taste.md:** spacing, type, colour, depth and motion floor; a "refuse" list. It discourages Inter and favours Geist, Archivo, Satoshi and similar.
- **feel.md:** feeling curve, one engineered peak, an ending that resolves, the "it's the site where ___" test.
- **uniqueness.md:** the 8 grammars, signature-move rules and the 6-dimension gate.
- **worlds.md:** 8 photographic art-direction preambles. Clay or low-poly dioramas are banned.
- **devices.md:** markup and tuning for each motion device.
- **worldflight.md:** the "one continuous world" page mode.
- **hero-depth.md:** layered heroes.
- **assets.md:** generation, costs and encoding.
- **verify.md:** harness findings and a failure table.
- **approved-collection.md:** the author's 10 approved sites.
- **device-diag.html:** a real-phone scrub test.

### Engine (`engine/scrollcraft.js` + `.css`)

Vanilla JS with **zero dependencies**. It exposes `window.ScrollCraft = { mount, reduce, instances }`; a page calls `ScrollCraft.mount(document.body)`. Everything is declared in HTML through `data-sc-*` attributes:

| Kind | Attributes |
|---|---|
| Acts | `data-sc-act="scrub\|pin\|pan\|flow"`, `data-sc-span` |
| Video scrubbing | `video[data-sc-scrub]` with `data-sc-src` / `-mobile` |
| Image sequences | `canvas[data-sc-sequence]` |
| Motion devices | `data-sc-cue`, `-parallax`, `-kinetic`, `-reveal`, `-count`, `-in`, `-drift` |
| Pointer effects (`tilt`, `magnet`, `spotlight`) | mouse and trackpad only |
| Worldflight mode | `data-sc-mode="worldflight"` with segments and waypoints |

Other behaviour:
- Publishes scroll progress as the CSS variable `--sc-p`.
- Lerps the video playhead.
- Prefetches clips about 3 viewport-heights ahead.
- Handles iOS video priming.
- Respects `prefers-reduced-motion`: clips are never fetched.
- The CSS provides design tokens (`--sc-*`) plus text/scrim/grain utility classes. It names fonts (Instrument Sans, Geist) but ships no font files.

### Scripts

| Script | Purpose | Needs | Network |
|---|---|---|---|
| `doctor.mjs` | Preflight: Node, ffmpeg, Chrome, playwright-core, key | Node ≥18 | none (unless `--probe`) |
| `workspace.mjs` | Resolves and creates the workspace (`builds/`, `lab/`, `FINGERPRINTS.md`) | Node | none |
| `kie.mjs` | `probe` (credit balance), `still` (Seedream 5 Pro image), `shot` (Kling v2.1 Pro video) | Node, `KIE_AI_API_KEY` | `api.kie.ai`; **local reference images uploaded to `kieai.redpandaai.co`** |
| `encode.sh` | ffmpeg encode with dense keyframes for smooth scrubbing (1080p desktop / 720p mobile) | bash, full ffmpeg + ffprobe | none |
| `serve.mjs` | Static server on 127.0.0.1:4500 (`--lan` binds 0.0.0.0) | Node | local |
| `shoot.mjs` | Playwright screenshots per scroll step → `report.json` + `sheet.png` | `playwright-core`, installed Chrome/Edge, ffmpeg | target URL only |
| `worldflight-assert.mjs` | ~20 pass/fail checks for worldflight pages | `playwright-core`, Chrome | target URL only |

**`EXAMPLES.md`** doesn't contain example prompts. It is the author's filled fingerprint registry: 12 past builds (perkform, nateherk, agency, saas, vesper-v2, descent, airfield, pigment, maison, orrery, scrollcraft-showcase, phase), plus `lane`. Each row records the grammar, nav, hero, close and signature move it used.

### Things to know before using it

1. **It costs money and sends data off your machine.**
   - Every `kie.mjs still` or `shot` spends kie.ai credits: 28 per still and 160 per 5-second clip. `.env.example` estimates ~520 credits for a six-act page.
   - There is no dry-run or spending cap.
   - SKILL.md pre-allows `Bash, Read, Write, Edit, Glob, Grep, AskUserQuestion`, so paid calls can run without per-command prompts.
   - Prompts go to `api.kie.ai`. Reference images are uploaded as base64 to a different domain, `kieai.redpandaai.co`, with the same API key.
   - Stills are requested with `nsfw_checker: false`.
2. **Key discovery is broad.** `kie.mjs` and `doctor.mjs` walk up to 8 parent folders looking for a `.env` that contains `KIE_AI_API_KEY`.
3. **Big output inside the repo.** The default workspace is `<git root>/scrollcraft/`. The author reports builds of 300 MB+ and a 12 GB lab folder. Set `SCROLLCRAFT_HOME` or a `.scrollcraft.json`, or add the folder to `.gitignore`.
4. **Toolchain:**
   - Node 18+
   - a full ffmpeg/ffprobe build
   - bash
   - `playwright-core` installed in each build folder
   - **installed Google Chrome or Edge** (bundled Chromium lacks h264)

   The README admits it has **only ever been run on Windows**: macOS paths are searched but untested.
5. **Known bugs and inconsistencies:**
   - `worldflight-assert.mjs` reads `window.__sc.clips`, which the engine never defines, so its lerp check throws on a normal page. It also expects lerp 0.18 while the docs recommend 0.12.
   - `serve.mjs` ignores HTTP Range requests, and `--lan` exposes the whole root folder.
   - Some references point to the author's private folders (`OtherWorlds/…`).
   - devices.md says "nine" devices but documents ten.
   - The worldflight mechanics are credited as "ported from oso95/scroll-world" with no upstream licence notice.
6. **It's opinionated:** no em dashes, no centred copy, no scroll cues, a mandatory interview and uniqueness gate. Brand rules override these.
7. **No telemetry, hooks or MCP servers.** The engine fetches only the page's own media.
8. **Fit for Pit Stop:** it makes scroll-animated *landing pages*, not storefronts. It has no product catalogue, cart, inventory or checkout. At most it could make a marketing/launch page that links to the Shopify or Square store.

---

## Appendix: how this was produced

- Each zip was extracted into a scratch folder outside the repo.
- The Word files were converted with macOS `textutil`.
- The workbook was read with a stdlib XML parser to capture every cell value, formula, fill color and hyperlink.
- The 84 DESIGN.md files were catalogued with a script that read their front matter and section headings.
- Every scroll-craft text file was read in full; the security-relevant claims were re-checked against the source.
- No code from the archives was executed.
