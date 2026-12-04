# Price bands

This file gives the price range for each category at four tiers (mass, mid, premium, luxury). It also lists the retailers sampled and how the bands were built. The machine-readable version is [`data/price-bands.json`](data/price-bands.json). The raw data is in [`notes/prices.md`](notes/prices.md): about 140 hand-collected price points plus about 800 retailer × category rows. Everything was collected on 2026-12-03.

---

## 1. Bands (USD, per unit)

| Category | Mass | Mid | Premium | Luxury | Tier centres used as anchors | Confidence |
|---|---|---|---|---|---|---|
| sweater | 15–80 | 80–170 | 170–430 | 430+ | 45 / 148 / 198 / 950 | Medium |
| sweatshirt | 10–70 | 70–160 | 160–450 | 450+ | 45 / 110 / 225 / 890 | High |
| tee | 5–35 | 35–75 | 75–220 | 220+ | 22 / 58 / 98 / 490 | High |
| ↳ polo variant | 10–50 | 50–120 | 120–380 | 380+ | 27 / 88 / 168 / 850 | Medium-high |
| shirt | 15–75 | 75–160 | 160–370 | 370+ | 45 / 118 / 228 / 595 | Medium |
| dress_skirt (dresses) | 15–70 | 70–170 | 170–600 | 600+ | 45 / 104 / 268 / 1290 | High |
| ↳ skirt variant | 10–65 | 65–180 | 180–500 | 500+ | 38 / 118 / 265 / 990 | High |
| ↳ blouse variant | 10–80 | 80–160 | 160–360 | 360+ | 45 / 138 / 188 / 690 | Medium |
| jeans | 15–85 | 85–200 | 200–410 | 410+ | 50 / 148 / 258 / 640 | High |
| trousers | 15–70 | 70–160 | 160–440 | 440+ | 40 / 128 / 198 / 1000 | Medium |
| ↳ shorts variant | 10–50 | 50–110 | 110–340 | 340+ | 30 / 78 / 150 / 750 | High |
| tailoring (blazers) | 25–120 | 120–310 | 310–950 | 950+ | 60 / 248 / 385 / 2290 | Medium |
| ↳ suit variant | 80–300 | 300–700 | 700–2000 | 2000+ | 150 / 450 / 1200 / 3500 | **Low** (placeholder) |
| ↳ dress trouser variant | 20–70 | 70–210 | 210–500 | 500+ | 35 / 148 / 298 / 850 | Medium |
| coat | 40–130 | 130–380 | 380–1350 | 1350+ | 65 / 268 / 550 / 3195 | Medium-high |
| insulated | 25–110 | 110–340 | 340–900 | 900+ | 55 / 230 / 495 / 1600 | Medium |
| technical_shell (not graded) | 20–85 | 85–240 | 240–600 | 600+ | 50 / 150 / 400 / 975 | Medium |
| performance_top | 5–40 | 40–90 | 90–200 | 200+ | 25 / 68 / 120 / 300 | Low |
| performance_bottom (leggings, bras) | 10–55 | 55–130 | 130–360 | 360+ | 32 / 98 / 182 / 700 | Medium |
| ↳ shorts variant | 10–45 | 45–100 | 100–250 | 250+ | 25 / 68 / 130 / 400 | Low |
| underwear (per pair) | 2–13 | 13–40 | 40–90 | 90+ | 5 / 36 / 50 / 120 | Medium (luxury is a placeholder) |
| sleepwear (per set) | 10–55 | 55–120 | 120–310 | 310+ | 30 / 98 / 158 / 600 | Medium-low |
| socks and dress_socks (per pair) | 1–6 | 6–20 | 20–45 | 45+ | 2 / 18 / 28 / 80 | Medium |
| swimwear (per piece) | 10–50 | 50–100 | 100–220 | 220+ | 30 / 90 / 120 / 400 | **Low** |

**How the bands were built:**
1. Each retailer was assigned a tier by its brand positioning (table below). That assignment was then checked against its prices.
2. Each tier's **centre** is the median of the per-retailer median prices.
3. Each **boundary** is the geometric mean of the two adjacent centres, rounded. The geometric mean is used because apparel prices are spread on a ratio scale: $40 → $400 is as big a step as $400 → $4,000.
4. **No public source publishes dollar tiers per apparel category.** The McKinsey and Euromonitor definitions are paywalled or failed to load, and the trade ladder in [Apparel Search](https://www.apparelsearch.com/terms/a/apparel_industry_price_point_definitions.html) gives no dollar figures. So the bands are empirical.

**Performance split (v1.1).** `performance_top` uses the price agent's performance-tee and base-layer bands, and `performance_bottom` its activewear-bottom bands ([notes §3](notes/prices.md)). The shorts variant is a judgment between the shorts and activewear-bottom bands.

---

## 2. Retailers sampled

69 retailers in total: 56 Shopify stores through `/products.json`, plus 13 read with WebFetch or curl.

| Tier | Retailers |
|---|---|
| Mass | Target own brands (Goodfellow, A New Day, Universal Thread, Wild Fable, All In Motion, Auden), Haggar and Cuddl Duds at Target, Forever 21, Windsor, Champion, Dickies, Princess Polly, Petal & Pup, Fresh Clean Threads, True Classic, American Eagle |
| Mid | Everlane, Madewell, Quince, Marine Layer, UNTUCKit, Outdoor Voices, Beyond Yoga, Girlfriend Collective, Cotopaxi, Mack Weldon, SAXX, Knix, Andie, Frankies Bikinis, Lake Pajamas, Ridge Merino, Rhoback, Allbirds, Darn Tough, Unbound Merino, Goodlife, Ten Thousand, Stance, Outerknown |
| Premium | Club Monaco, Taylor Stitch, Alex Mill, Naadam, Velvet, Reigning Champ, Woolx, Eberjey, Lunya, Solid & Striped, Jenni Kayne, Cuyana, AGOLDE, Citizens of Humanity, FRAME, James Perse, A.P.C., 3sixteen, Nili Lotan, Buck Mason, Arc'teryx |
| Luxury | The Row, Khaite, Gabriela Hearst, Proenza Schouler, Amiri, Bode, Stoffa |

**Blocked or unreadable** (gaps to be aware of):
- **Mass:** Uniqlo, H&M, Zara, Old Navy, Gap, Amazon, Walmart, Kohl's. Target is the main true-mass anchor, so the mass upper bounds may run slightly high.
- **Luxury:** heritage houses Loro Piana, Cucinelli, Zegna, Moncler and Max Mara, plus every multi-brand luxury site. Only the luxury *lower* bound affects tier placement, and it sits well below these brands' prices.
- **Suits:** no tailoring specialist was readable, so the suit variant is a placeholder.

---

## 3. Design decisions

**One band set per category, not per fiber.** The price research found cashmere sweaters cost about 1.5–2× wool or cotton sweaters at the same brand. Examples: Club Monaco merino turtleneck $129.50 vs cashmere $259; Buck Mason cotton crew $178–188 vs cashmere $268 ([notes §4](notes/prices.md)). The price agent therefore recommended separate cashmere bands.

**I did not adopt that, deliberately.** The grade asks whether *this price* buys the fiber you'd expect *in this category*. Cashmere's higher material score is what justifies its higher price. If cashmere were banded separately, a $250 cashmere sweater would only be compared with other cashmere, and the grade could no longer say "this is a good price for the fiber". The same reasoning applies to merino vs synthetic base layers and merino vs cotton socks.

**Variants are by garment type, not fiber.** A suit is two garments and costs about 2× a blazer. A polo costs about 1.5× a tee. Shorts cost less than trousers. These are garment differences that would distort the bands, so they get a variant selected by title keyword.

**Per-unit pricing.** Socks and underwear always divide by pack size, and so does anything with "N-pack", "pack of N" or "includes N pairs". Target sells 5–10 packs at $1.50–4 per unit, and True Classic sells 3–12 packs ([notes §4](notes/prices.md)). Pajamas are priced per set and swimwear per piece.

**Expected scores and anchors.** Bands decide the **tier label** shown in the panel. The grade itself uses a smooth expected-score curve:
- Each tier centre gets an expected material score: the score of the composition typically sold there.
- Between centres, the expected score is interpolated on a log-price scale. Moving $149 → $151 therefore changes the expectation by a fraction of a point, which removes the cliffs the PRD worried about.
- The curve and the expected values are in [`rubric.md`](rubric.md#step-3-expected-score-for-the-price).

**Overlap is real.** Adjacent tiers' interquartile ranges overlap by about 20–40% in every category. A band says where a price sits, not which tier a brand belongs to.

**Markdowns.** In December 2026 many premium stores were 20–50% off (Club Monaco, Naadam, Outdoor Voices). The grade uses the current price, so a deep sale moves an item down a tier and improves its grade. See the sale-price recommendation in `rubric.md`.

---

## 4. Could not source

- Published dollar definitions of tiers (McKinsey, Euromonitor): **no reliable source found**.
- Uniqlo, H&M and Zara price points: blocked.
- Heritage luxury houses and multi-brand luxury retailers: blocked.
- Suit prices from tailoring specialists: blocked (Suitsupply, Indochino, Spier & Mackay, Proper Cloth). The suit variant is a placeholder.
- Luxury underwear and luxury base layers: **no reliable source found**. Those anchors are placeholders.
- Non-USD stores were excluded rather than converted (Toteme, Lemaire, Kotn, Sunspel, Drake's, Canada Goose and others).
