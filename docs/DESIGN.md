# Pit Stop design system

The brief: an on-campus parts counter for university project teams (robotics, solar car, Formula SAE). The audience is engineering students in the middle of a build, often on a phone in the lab, who need a $2 part today and a receipt their treasurer will accept. The site's main job is to let them **find the part, order it, and get it today**.

Every visual choice comes from that world: the motorsport pit lane (pit boards, hi-vis kit, the "box, box" radio call) and the shop floor (parts catalogs, engineering line drawings, wire color codes).

## Color

| Name | Hex | Role |
|---|---|---|
| Concrete | `#EEEFEB` | Page background, like a pit-lane floor |
| Paper | `#FFFFFF` | Catalog sheets, form panels, the receipt |
| Ink | `#000000` | Text, rules, line drawings, the pit board |
| Graphite | `#575C63` | Secondary text (5.8:1 on Concrete) |
| Hi-vis | `#FF5B14` | Actions and highlights. **Fill only, never text on light** (it's 3.1:1 against white). Black text on Hi-vis is 6.8:1 |
| Rule | `#C9CCC5` | Hairlines and dividers |

Status colors are used only where they mean something: green `#0A7D3B` for "added/confirmed" and red `#B3261E` for errors. The line drawings use real wire color codes: red insulation on 22–16 AWG ring terminals, red and black power leads, and assorted heat-shrink colors.

## Type

- **Saira** (variable, self-hosted) is the voice: pit-board tiles, headlines, prices, nav and buttons. Its width axis is part of the design.
  - Headlines use `font-stretch: 62%` at weight 800, a condensed racing-signage feel.
  - Prices and labels use 100% width at 600.
- **Atkinson Hyperlegible Next** (variable, self-hosted) is for everything people read: descriptions, forms and policies. It was designed by the Braille Institute for legibility, which suits small specs read quickly on a phone.
- Scale (px): 14 · 17 (body) · 21 · 28 · 40 · 56 · 88. Body measure ≤ 68ch. Headlines use `text-wrap: balance`.
- Sentence case everywhere except the pit board, whose real-world counterpart is uppercase slot tiles.

## Layout

- A 1240px max container, left-aligned text, and a 12-column grid.
- The hero is asymmetric (7/5). The pit board hangs off its pole and breaks into the catalog sheet below.
- The shop is a **catalog list**, not a card grid. Each row has the drawing, the name and specs, the pack size, the price, a quantity field and an Add button, grouped by category like a printed parts catalog. It's quick to scan for people who know what they need.
- Radii follow hierarchy, not one value everywhere: tiles 2px, buttons and inputs 4px, sheets 0, pit board 10px.
- No drop shadows except the pit board, because it's the only physical object on the page.

```
┌ PIT STOP ─────────── Shop  Kits  How ordering works  Help ─────── [Cart 3] ┐
│ Parts for project                         ┌────────────┐                    │
│ teams, same day.                          │PIT STOP    │  ← live cart        │
│ sub copy (≤ 60ch)                         │QTY 3       │                     │
│ [Shop parts] [See the kits]               │$12.50      │                     │
│                                           │BOX BOX     │                     │
├───────────────────────────────────────────└─────┬──────┘───────────────────┤
│ Fasteners | Connectors & wire | Consumables | Filament | Kits   (index)       │
├─ Kits: exploded drawing with numbered callouts ─────────────────────────────┤
├─ How ordering works: 3 steps (a real sequence, so numbered) ─────────────────┤
├─ Help: questions left, answers right ───────────────────────────────────────┤
└─ Footer (Ink) ──────────────────────────────────────────────────────────────┘
```

## Store pages: familiar on purpose

The shop, product and cart pages deliberately follow the conventions people already know from Amazon and other big stores, so nobody has to learn a new shop:

- **Header:** a search bar with a search button, and a cart with a count on the right.
- **Category row:** a dark row of category links below the header.
- **Shop page:** a filters sidebar (category checkboxes, price ranges), "Sort by", and an "N results for “query”" line.
- **Product cards:** picture, name, price shown as $2⁰⁰, and an **Add to cart** button that turns into a − 1 + stepper (a trash icon at 1).
- **Product pages:** breadcrumbs, "About this item", and a buy box with Quantity and an "Added to cart" confirmation offering **Proceed to checkout** and **Go to cart**.
- **Cart page:** "Subtotal (N items)" and **Proceed to checkout**.

Only the patterns are borrowed, not Amazon's look. Colors, type and drawings stay Pit Stop's. The home page keeps the distinctive treatment.

## Principles

1. **One loud thing.** The pit board is the memorable element. It's live (it shows the cart), and it's the only object with a shadow, rotation and motion on load. Everything else stays quiet and orderly.
2. **Drawn, not decorated.** Product images are technical line drawings of the actual parts, not icons in boxes or stock photos.
3. **Structure carries information.** Numbers appear only where content is a sequence (ordering steps) or a callout on a drawing. There are no eyebrow labels, arrows on links or middle-dot meta strings.
4. **Plain words.** Buttons say what happens ("Add to cart", "Send order email"). Errors say how to fix them.
5. **Quality floor, unannounced:**
   - WCAG 2.2 AA contrast
   - 44px touch targets
   - visible focus
   - reduced motion respected
   - works to 320px wide
   - nothing loaded from other domains

## What changed from the first version, and why

The first build used a near-black canvas with a single bright accent. It also had:

- an all-caps eyebrow above every heading
- a recolored headline phrase
- a big-number stat strip
- monospace labels
- middle-dot meta strings
- identical rounded cards

The Anthropic `frontend-design` skill lists exactly those as the commonest tells of a generated page. This version replaces each one with something taken from the subject itself: the pit board, catalog rows, line drawings and racing-signage type.
