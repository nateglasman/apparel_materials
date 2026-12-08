# Rubric v1 (proposed)

**Status: v1.2.** v1.1 adds the display scale, splits performance wear and dress socks, and separates triacetate from acetate (see [changes in v1.1](#changes-in-v11)). v1.2 adds the fabric floor for high prices ([changes in v1.2](#changes-in-v12)).  Nothing here is final until approved. Data files: [`fibers.json`](data/fibers.json), [`categories.json`](data/categories.json), [`price-bands.json`](data/price-bands.json).

The grade answers one question: **given the price, is the fiber content what you'd expect for this kind of garment?** It does not measure construction, fit, durability or ethics. Independent lab tests find price does not predict durability ([Morris et al. 2025](https://eprints.whiterose.ac.uk/id/eprint/229192/1/120_Morris-Measuring%2BPhysical%2BGarment%2BDurability_a.pdf), [Which? 2021](https://www.which.co.uk/news/2021/08/made-to-last-popular-jeans-put-to-the-test/)), so the UI must not imply that a good grade means the garment will last.

---

## The formula in one picture

```
composition ──► Step 1: material score (0–100)  ──┐
 (graded part)   + Step 2: adjustments            ├─► gap = material − expected ──► Step 4: letter A–F
price ─────────► Step 3: expected score for this  ─┘                                 (+ caps, + confidence)
 (per unit)        category at this price
```

---

## Step 0: inputs

| Input | Rule |
|---|---|
| **Category** | One of 17 graded categories ([categories.md](categories.md)). `technical_shell` is detected but not graded. |
| **Graded part** | The part labelled body, shell, main, face or self. If nothing is labelled, the first composition. Puffers are graded on the **fill**. Linings, rib, trim and pocketing are not graded (coats and tailoring get a small lining bonus). |
| **Composition** | Fiber names normalized through `fibers.json`. Marketing modifiers (recycled, organic, ™, ®, REPREVE, LENZING…) are stripped, and the longest synonym wins. Percentages are by weight, as the law requires ([16 CFR 303](https://www.law.cornell.edu/cfr/text/16/303.3)). |
| **Price** | The **current selling price**, divided by pack size when there is one. The original price is kept to show a second grade in the panel. |
| **Keywords** | Title and description, for bonuses (Supima, Super 120s, a stated micron…) and title claims ("Cashmere …"). |

---

## Step 1: material score (0–100)

Each fiber in the graded part earns points for its rating **in this category**, weighted by its share:

| Rating | Points |
|---|---|
| Premium | **85** if raw-cost tier ≤3 (merino, alpaca, mohair, linen) · **95** if tier 4 (cashmere, silk, camel) · **100** if tier 5 (vicuña, guanaco, qiviut) |
| Standard | 75 |
| Acceptable | 50 |
| Red flag | 15 |

`material = Σ(share × points) / Σ(share)`, computed over the fiber that remains after functional allowances (step 2a).

## Step 2: adjustments

These are applied in order.

**a. Functional allowance.** A fiber with `ignoreUpToPct` has that share removed, and the rest is rescaled. Example: up to 5% elastane in jeans is ignored. Up to 5% metallic and up to 5% "other fibers" are ignored in every category.

**b. Caps.** A fiber with `maxPct` scores its normal rating up to the cap, and the excess scores as red flag (15). Example: 30% nylon in a sweater scores 20% × 50 + 10% × 15.

**c. Token luxury.** Luxury fibers (cashmere, alpaca, mohair, camel, yak, silk, vicuña…) earn premium points only at a real share:

| Share | Points |
|---|---|
| Below 10% | Scores as standard (75), and the panel says "token cashmere" |
| 10–30% | Interpolated from 75 up to full premium |
| 30% or more | Full premium |

These cut-offs are a **design choice**. No study measures the share needed to change hand-feel. They are anchored on the cashmere trade body flagging "cashmere blend" tags at ≤10% ([CCMI](https://cashmere.org/cashmere-mislabelling-fraud.php)) and Woolmark's 30% "Wool Blend" minimum ([F-7](https://files.woolmark.com/download/assets/F-7+Wool+Blend+Products+2026+FV.pdf/a16789605fce11f1a614f276cdc61770)).

**d. Title claim penalty.** This applies when the **title** names an animal fiber or linen that the graded part barely contains:

| Case | Threshold | Penalty |
|---|---|---|
| Title mentions the fiber | Below 10% | −5 |
| Title says "<fiber> blend" | Below 30% | −5 |
| Fiber absent entirely | — | −10 |

This targets the pattern the FTC prohibits: featuring a fiber "in a way that implies the garment is mostly" that fiber ([FTC](https://www.ftc.gov/business-guidance/resources/threading-your-way-through-labeling-requirements-under-textile-wool-acts)).

**e. Quality bonuses.** These come from a short whitelist per category, with the full table in [fiber-matrix.md](fiber-matrix.md#quality-keywords-bonus-or-not):
- Supima +5, two-ply +3, Super 100s+ +5, stated fine micron +5, heavyweight cotton +3, chlorine-resistant swim +5.
- A ≥50% cupro, silk, viscose or wool lining adds +3 in coats and tailoring.
- The total is **capped at +10**.
- Bonuses are **withheld entirely if red-flag fibers are 30% or more** of the graded part, so a keyword can't rescue a cost-cut composition. This copies Nutri-Score's rule that a high negative score blocks protein points ([Santé publique France Q&A](https://www.blv.admin.ch/dam/fr/sd-web/xemdwgNevqQT/faq-nutri-score-en.pdf)).
- No bonus for Pima, Egyptian, Grade A, mulberry, gauge, oz, organic or recycled ([fiber-matrix.md](fiber-matrix.md)).
- **Selvedge (v1.2):** +3 for jeans with ≥90% cotton when the title says selvedge (title only: shop menus link to selvedge collections on every jeans page).

**f. Puffers (`insulated`).** The material score is the fill score instead:

| Fill | Score |
|---|---|
| Down ≥800 fill power | 100 |
| Down 700–799 | 90 |
| Down 600–699 | 80 |
| Down 500–599 | 65 |
| Down <500 | 55 |
| Down, fill power not stated | 60 |
| Down share below 70% | 45 |
| Branded synthetic | 65 |
| Generic synthetic | 45 |
| Wool fill | 70 |

The material score is clamped to 0–100.

## Step 3: expected score for the price

Each category has four **anchor prices**: the typical price at each tier, from [price-bands.md](price-bands.md). Each anchor has an **expected material score**: the score of the composition typically sold at that tier. Example for sweaters:

| Tier | Anchor | Expected | Typical composition |
|---|---|---|---|
| mass | $45 | 56 | cotton/nylon/acrylic blends |
| mid | $148 | 70 | cotton, wool blends, some merino |
| premium | $198 | 82 | merino, wool, cashmere blends |
| luxury | $950 | 93 | cashmere |

**Interpolation:**
- Between anchors, `expected` is **linear in log(price)**.
- Below the mass anchor, it slopes down to `expected_mass − 10` at the bottom of the mass band, and stays flat below that.
- Above the luxury anchor, it stays flat.
- **Fabric floor (v1.2).** Above the premium anchor, `expected` rises by at least **7 points per doubling of the price**, up to 95 (the score of the top fibers, so the best fabric there is can't fall short of a price): `expected = max(curve, min(95, expected_premium + 7 × log2(price / premium anchor)))`. Where the market's curve is flatter than that (jeans, tees, sweatshirts, swimwear, activewear bottoms) or flat (above every luxury anchor), the floor takes over. Past that point, the price is paying for something the label can't show, and the one-liner says "The fabric doesn't explain $X".

This removes cliffs: $149 and $151 differ by 0.1 points of expectation, not a whole grade.

Expected scores for every category are in `price-bands.json`. A typical product therefore lands near **gap 0**.

## Step 4: letter grade

`gap = material − expected`

| Gap | Grade | Meaning shown in panel |
|---|---|---|
| ≥ +15 | **A** | Much better materials than this price usually buys |
| +5 to +15 | **B** | Better than typical for the price |
| −5 to +5 | **C** | About what this price usually buys |
| −15 to −5 | **D** | Worse than typical for the price |
| < −15 | **F** | Much worse than this price usually buys |

**Caps**, applied after the letter:
1. **Red-flag cap.** If red-flag fibers are ≥50% of the graded part, the best possible grade is **C**. A cheap price can't make a mostly-acrylic sweater "good". This is the Yuka pattern: one high-risk additive caps the score at "mediocre" ([Yuka](https://help.yuka.io/l/en/article/ijzgfvi1jq)).
2. **Mass-tier floor.** In the mass tier the worst grade is **D**, not F. A $25 acrylic sweater is poor material at a low price. That isn't the same as paying $300 for it. This answers the PRD's first known weakness.

---

## Step 5: the "right fiber" verdict (v1.1)

In some categories the best fiber is also the cheapest, and brands at every price use it. Running shorts, leggings and sports bras are polyester or nylon with elastane at $20 and at $120. Pool swimwear is the same. There, a letter grade is always about C, which tells the shopper nothing and reads like a mediocre mark.

So categories with a `rightFiberVerdict` (currently `performance_bottom` and `swimwear`) work like this:
- If the listed synthetic and elastane fibers make up **85% or more** of the graded part, the badge shows **✓ Right fiber** instead of a letter. The panel says: "Right fiber for this garment. Brands at every price use the same synthetics here; the price pays for construction, fit and features, which this doesn't grade."
- Otherwise the product gets a letter as usual. A 60% cotton gym short gets a D. A merino-blend tee in `performance_top` can still earn a B.

**Why not just rate polyester "premium" in shorts?** Because then the grade becomes a price tag: every $20 short gets an A and every $120 short a C, for identical fiber. No independent source separates nylon from polyester, or branded fabrics (Dri-FIT, Swift, Nulu) from generic ones, in shorts and leggings ([fiber-matrix.md](fiber-matrix.md#performance_bottom)).

---

## Display

### The scale

The grade is shown on a five-step horizontal colour scale, like Nutri-Score's ([Santé publique France](https://www.blv.admin.ch/dam/fr/sd-web/xemdwgNevqQT/faq-nutri-score-en.pdf)). The middle step is yellow, not orange, because C means "typical", not "warning".

| Grade | Colour (placeholder) | Word | Panel line |
|---|---|---|---|
| **A** 💎 | dark green `#1B7F3B` | Great value | Much better materials than this price usually buys |
| **B** | light green `#7CB342` | Good value | Better materials than typical for the price |
| **C** | yellow `#F2C200` | Fair | About what this price usually buys |
| **D** | orange `#EF7D1A` | Poor value | Worse materials than typical for the price |
| **F** | red `#D7361F` | Overpriced | Paying a lot for cheap materials |

**States off the scale** don't sit on the bar:

| State | Chip | When |
|---|---|---|
| ✓ Right fiber | teal `#178A8A` | Step 5 |
| ? | grey | No composition found, or non-USD price |
| – | grey | Not gradeable (rain shells) |

**Rules:**
- **Colour is never the only signal.** About 8% of men have red-green colour vision deficiency, so the letter or the word is always shown with the colour.
- **Use dark text on yellow and light green**, and white on the other three, so every chip passes WCAG AA contrast.
- **Don't copy Nutri-Score's exact colours or shape.** Its label is a registered mark. The colours above are deliberately different hexes.
- **Never use the word "quality".** Say "material value for the price".

### Where it appears

**Toolbar icon:** the letter (or ✓ or ?) as badge text, on the grade's colour. Chrome fits only about four characters there ([Chrome docs](https://developer.chrome.com/docs/extensions/reference/api/action)).

**Panel:** opens when you click the icon.
```
┌──────────────────────────────────────────┐
│  Material value for the price            │
│                                          │
│   A    B   ┏━━━┓   D    F                │
│  ███  ███  ┃ C ┃  ███  ███               │
│            ┗━━━┛                         │
│  Great Good  Fair  Poor Overpriced       │
│              ▲ (marker at exact score)   │
│                                          │
│  Fair: about what $80 usually buys       │
│  for a sweater.                          │
│                                          │
│  Main reason: 30% nylon in a sweater     │
│                                          │
│  Sweater ▾      (change category)        │
│  Body: 60% cotton  ● standard            │
│        30% nylon   ● acceptable (20% cap)│
│        10% wool    ● standard            │
│  Price $80 · mid tier (sweaters $80–170) │
│  Full price $89.95 → still Fair          │
│                                          │
│  Grades fiber content for the price.     │
│  Doesn't see construction or fit.        │
└──────────────────────────────────────────┘
```

This mock-up is P07 (Gap stripe sweater). The marker sits inside the segment at the exact gap, so a C near the B line looks different from a C near D.

---

## Missing and partial data

| Situation | How often | What the badge shows | Rule |
|---|---|---|---|
| No composition found | Common on US pages: US law doesn't require fiber on websites ([15 USC 70b](https://www.law.cornell.edu/uscode/text/15/70b)). Also when a site loads composition client-side (Everlane P35/P36, J.Crew P25) | **?** | No grade. At premium or luxury prices, the panel says "No materials listed for a $X item. Check the label before buying." **No penalty**, because missing text is often our extraction failing rather than the retailer hiding something. |
| Names but no percentages ("Merino Wool, Spandex", P53) | Legal in US ads ([FTC](https://www.ftc.gov/business-guidance/resources/threading-your-way-through-labeling-requirements-under-textile-wool-acts)) | Grade with **~** (estimated) | Labels list fibers in descending order. Assign shares by position: 2 fibers 70/30, 3 fibers 60/30/10, 4 fibers 55/25/15/5. Elastane, metallic and "other" are fixed at 3% and the rest rescaled. Confidence is low. |
| Fiber mentioned only in prose ("filled with … PrimaLoft", "organic cotton") | Common | ~ or ? | If one fiber is named with "100%", treat it as 100%. Otherwise use names-only mode. If no fiber is named ("100% recycled", P44), show ?. |
| Percentages don't sum to 100 | P20, P42, P54 | Grade, but low confidence if off by more than 3 | ±3 is the legal tolerance ([16 CFR 303.43](https://www.law.cornell.edu/cfr/text/16/303.43)). A sum near 200 or 300 means unlabelled parts were joined, so split them. Repeated fibers are summed (P54: 37% + 35% recycled polyester). |
| Unknown fiber name | Rare | Grade, low confidence | Score it as acceptable and show the raw text. |
| Puffer with no fill listed | P42 lists fill but no fill power. A Faherty vest lists none | ? if no fill. 60 if down without fill power | Fill is the graded part. Shell fiber barely varies. |
| Rain shell | Always | **–** | "Fiber content doesn't separate good shells from bad ones: membrane, layers and denier do." |
| Price missing (Amazon before a size is picked, P04/P53) | Common on Amazon | Wait and retry, then ? | Never guess a price. |
| Non-USD price | EU and UK sites | ? | v1 is USD only (see recommendation). |

**Confidence indicator.** This follows EWG's second axis, which shows data availability next to the hazard score ([law-and-scoring §4.3](notes/law-and-scoring.md)). Every grade carries one of these, shown as a small dot or "~":
- **high**: full composition with percentages, category confident.
- **medium**: one of names-only, sum off, or category uncertain.
- **low**: two or more of those.

**Reasons, ordered by impact.** For each fiber, impact = `share × (points − 75)`, i.e. how far it moved the score from an all-standard composition. Bonuses and penalties are added at face value. The top negative reason becomes the one-liner, e.g. "$200 for 40% synthetic in a sweater" or "Title says cashmere; it's 3%". The panel lists the rest.

---

## What changed from the PRD draft (v0) and why

| # | v0 | v1 | Why |
|---|---|---|---|
| 1 | Expected score per tier: 45 / 60 / 75 / 90, the same for every category | **Per-category expected scores** at tier anchors (e.g. sweater 56 / 70 / 82 / 93, jeans 70 / 73 / 75 / 76) | Under v0, **14 of the 28 graded test products got an A** and only one failed, because the expectations sat below what each tier typically sells (table below). Categories also differ in how much fiber can improve: jeans are almost always cotton, so price barely changes the right material there. Nutri-Score likewise uses category-specific rules ([Q&A](https://www.blv.admin.ch/dam/fr/sd-web/xemdwgNevqQT/faq-nutri-score-en.pdf)). |
| 2 | Tier lookup, so $149 vs $151 can jump a grade | **Log-price interpolation between tier anchors** | Removes cliffs. This is the PRD's own suggestion, and Yuka converts Nutri-Score letters to a continuous scale for the same reason ([Yuka](https://help.yuka.io/l/en/article/owuc9rbhqs-how-is-the-nutri-score-correlated-to-obtain-the-yuka-rating)). |
| 3 | Letter bands A ≥+10, B 0..+9, C −1..−10, D −11..−20, F <−20 | **Symmetric around 0:** A ≥+15, B +5..+15, C ±5, D −5..−15, F <−15 | v0 gave "exactly typical" a B, so the middle grade meant "slightly worse than usual". C should mean "what this price usually buys". Label accuracy is only ±3 points by law, and 37% of garments are worse than that ([EU 2026](https://single-market-economy.ec.europa.eu/news/inaccurate-clothing-labels-systemic-issue-eu-testing-finds-2026-06-18_en)), so a ±5 band around typical is the right resolution. |
| 4 | Premium = 100 for every premium fiber | **85 / 95 / 100 by raw-cost tier** | Merino costs about $16/kg and cashmere about $115/kg ([fibers notes](notes/fibers.md)). With a flat 100, a $495 merino sweater graded the same as a $495 cashmere one. |
| 5 | Token luxury: below threshold = standard | Same, **plus partial credit from 10% to 30%** | Avoids a cliff at 10%. The 30% anchor comes from Woolmark's Wool Blend minimum. |
| 6 | Quality keywords +5 each, any keyword, capped at +10 | **Whitelist with sourced points. No bonus for Pima, Egyptian, Grade A, selvedge, gsm/oz (except heavyweight cotton tees and sweats) or gauge. Withheld at ≥30% red flag.** | Pima and Egyptian claims fail DNA testing 80–90% of the time ([Textile World](https://www.textileworld.com/textile-world/knitting-apparel/2017/04/5-surprising-facts-about-supima-cotton/), [Down To Earth](https://www.downtoearth.org.in/economy/cotton-imposters-55660)). Grade A has no standard ([CCMI](https://cashmere.org/definition-cashmere-wool.php)). Selvedge is a loom type ([Heddels](https://www.heddels.com/?p=10478)); v1.2 reverses this with a small +3 (see changes in v1.2). |
| 7 | — | **Title claim penalty** (−5 / −10) | Catches "Cashmere" in the title over 3% cashmere (P24) and "Wool Blend" over 10% wool (P01). The FTC prohibits implying a garment is mostly a fiber it isn't. |
| 8 | — | **Red-flag cap (max C) and mass-tier floor (min D)** | The cap is the Yuka disqualifier pattern. The floor fixes the "$25 acrylic sweater graded too harshly" weakness. |
| 9 | Multi-part: grade `gradedPart`, show the others | Same, **but puffers grade the fill, coats and tailoring get a lining bonus, and shells are not graded** | Fill drives puffer warmth and shell fiber barely varies. Lining quality runs cupro > viscose > polyester. Shell quality is invisible in fiber ([category-norms §16–17, §24](notes/category-norms.md)). |
| 10 | "?" when composition is missing | Same, **plus a names-only "~" mode, a confidence indicator, and no penalty for missing data** | US law allows names without percentages online. A Yuka-style "not rated" beats a guessed penalty when the gap may be our own extraction failing. |
| 11 | Grade current or original price: open | **Current price, with the full-price grade shown in the panel** | See the open-questions recommendations below. |

### Changes in v1.1

These came from Nate's review of v1.0.

| # | Change | Why |
|---|---|---|
| 12 | **Display: five-colour horizontal scale with words** (Great value / Good value / Fair / Poor value / Overpriced), gem on A | Letters alone read like school grades, so a typical product's C felt like a bad mark. Nutri-Score shows the same five-step colour bar. |
| 13 | **`performance` split into `performance_top` and `performance_bottom`** | Merino's odor advantage is measured on shirts ([Callewaert 2014](https://www.eurekalert.org/news-releases/763552)), not on shorts or leggings. Merino is now standard in bottoms. |
| 14 | **✓ Right fiber verdict** for `performance_bottom` and `swimwear` | Every reasonable running short scored C regardless of price, which is true but useless. See step 5. |
| 15 | **`dress_socks` split from `socks`**, with cotton standard | The cotton penalty came from athletic blister studies ([AAPSM](https://www.aapsm.org/socks-and-your-feet.html)), which don't apply to dress socks (W9). |
| 16 | **Triacetate separated from acetate.** Standard in dresses, acceptable in tailoring | It resists wrinkles and heat better than acetate ([UGA](https://site.extension.uga.edu/textiles/textile-basics/understand-your-fibers)) (W7). |

**Still open:** the title-claim penalty stays at −5 (W1), and the viscose blazer stays an F (W8).

**PRD worked example re-scored.** $200 sweater, 60% cotton / 25% nylon / 15% polyester:
1. Material: cotton 60 × 75 = 4,500; nylon 20 × 50 = 1,000; nylon over the cap 5 × 15 = 75; polyester 15 × 15 = 225. Total 5,800 / 100 = **58**. Same as v0.
2. Expected at $200 is about **82** (the sweater premium anchor is $198).
3. Gap −24 gives **F**. v0 gave D because its premium expectation was 75.
4. Reason line: "$200 for 40% synthetic in a sweater."

**The PRD's $60 running shorts, 100% polyester:**
- `performance_bottom` category; polyester is standard, so material = 75.
- Expected at $60 is 73.7 (shorts variant), gap +1.3 → internally C. Because polyester is ≥85% of the fabric, the badge shows **✓ Right fiber** instead: "Right fiber for running shorts. Brands at every price use the same synthetics here; the price pays for construction, fit and features."
- A $40 short that is 60% cotton still gets a **D**.

---

### Changes in v1.2

| # | Change | Why |
|---|---|---|
| 17 | **Fabric floor:** above the premium anchor, the expected score rises at least 7 points per doubling of the price, up to 95 (Step 3) | Nate, testing live pages: $795 Dsquared2 jeans (98% cotton) got C, while $49 Levi's (100% cotton) got B. Jeans' expected scores were nearly flat (70 → 76 from $50 to $640) because pricier jeans are still cotton, so price barely counted, and above each luxury anchor it didn't count at all. The question is whether the fabric is worth the price; once no better fabric exists, a higher price can't be. Now 98% cotton jeans: $49 B, $148–$400 C, $458 and $795 D ("The fabric doesn't explain $795"), $1,200 F. Tees: D from about $130. First tried at 5 points per doubling, which left $458 jeans at C (Nate: too generous). The cap at 95 keeps P23 (vicuña, material 100) at B. No letter of the 30 hand-scored products changed; seven expected scores moved by 0.7–2.7. |
| 18 | **Selvedge bonus:** +3 for jeans with ≥90% cotton and "selvedge" in the title | Nate asked whether selvedge should count. It's not a fiber, but it is how the fabric is made: slower, narrower shuttle looms, often with better (rope-dyed, heavier) denim, and the claim is honest and checkable at the cuff, unlike Pima. Cheap selvedge exists and durability isn't shown, so it gets the 2-ply shirting bonus (+3), not Supima's +5. Effect on 100% cotton jeans: $148 C → B, $458 D → C. |

## 30 hand-scored products

These are live pages fetched on 2026-12-03 from **13 retailers** across three platform types:
- **Shopify:** Naadam, Jenni Kayne, Faherty, Taylor Stitch, Alex Mill, Outdoor Voices, Mack Weldon
- **Large custom:** Gap, Banana Republic, Quince, J.Crew
- **Department store / marketplace:** Target, Amazon

The raw page data, including exact composition text and where on the page it was found, is in [`notes/products.md`](notes/products.md) and [`notes/products.json`](notes/products.json).

**How these were scored.** I parsed each product myself: category, graded part, normalized fibers, bonuses and penalties. A small scratch calculator did the arithmetic, so the 30 rows are consistent with each other. The full working is listed below each table so every number can be checked by hand. Milestone 3's unit tests should be built from the **Expected grade** column.

| ID | Retailer | Product | Price used | Category · tier | Graded composition | Material | Expected | Gap | **v1** | v0 | Feels |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [P01](https://www.target.com/p/men-39-s-soft-knit-wool-blend-crewneck-sweater-goodfellow-38-co-8482-navy-blue-l/-/A-95065873) | Target | Soft Knit Wool Blend Crewneck Sweater | $30 | sweater · mass | 60 cotton / 30 nylon / 10 wool | 59.0 | 52.3 | +6.7 | **B** | A | ✗ see W1 |
| [P05](https://www.amazon.com/dp/B0D1YKPSDJ) | Amazon | Essentials Cable Knit Crewneck, 100% Cotton | $22.90 | sweater · mass | 100 cotton | 75.0 | 49.9 | +25.1 | **A** | A | ✓ |
| [P06](https://www.gap.com/browse/product.do?pid=907276032) | Gap | CashSoft Crew Sweater | $48 (was $69.95) | sweater · mass | 53 cotton / 24 nylon / 23 acrylic | 53.8 | 56.8 | −3.0 | **C** (D at full price) | B | ✗ see W2 |
| [P07](https://www.gap.com/browse/product.do?pid=1182958012) | Gap | Relaxed Stripe Crew Sweater | $80 (was $89.95) | sweater · mid | 60 cotton / 30 nylon / 10 wool | 64.0 | 62.8 | +1.2 | **C** | B | ✓ same fibers as P01 at 2.7× the price |
| [P09](https://naadam.co/products/the-original-cashmere-sweater-womens) | Naadam | The Original Cashmere Sweater | $75 (was $98) | sweater · mass | 100 cashmere | 95.0 | 62.0 | +33.0 | **A** | A | ✗ see W3 |
| [P10](https://naadam.co/products/super-luxe-cashmere-turtleneck) | Naadam | Super Luxe Cashmere Turtleneck | $428 | sweater · premium | 100 cashmere | 95.0 | 89.8 | +5.2 | **B** | A | ✓ |
| [P13](https://www.jennikayne.com/products/murphy-cardigan-ivory) | Jenni Kayne | Murphy Cardigan | $495 | sweater · luxury | 80 cashmere / 18 nylon / 2 elastane | 86.7 | 91.3 | −4.5 | **C** | B | ✓ |
| [P15](https://www.jennikayne.com/products/everyday-sweater-taupe) | Jenni Kayne | Everyday Sweater | $195 | sweater · premium | 40 wool / 25 viscose / 25 nylon / 10 cashmere | 52.0 | 81.4 | −29.4 | **F** | D | ✓ |
| [P16](https://fahertybrand.com/products/steven-paul-judd-zip-cardigan-forest-thunderbird) | Faherty | Steven Paul Judd Zip Cardigan | $348 | sweater · premium | 40 alpaca / 35 acrylic / 25 wool | 58.0 | 87.7 | −29.7 | **F** | D | ✓ |
| [P17](https://fahertybrand.com/products/vintage-marl-sweater-new-york-navy-night-marl) | Faherty | Vintage Marl Sweater | $248 | sweater · premium | 95 cotton / 5 cashmere | 75.0 | 84.3 | −9.3 | **D** | B | ✓ token cashmere flagged |
| [P22](https://www.quince.com/women/mongolian-cashmere-oversized-crewneck?color=true-navy) | Quince | Mongolian Cashmere Oversized Crewneck | $119.90 | sweater · mid | 100 cashmere, 15.8–16.2 µm | 100 | 67.5 | +32.5 | **A** | A | ✓ |
| [P23](https://www.quince.com/women/100-vicu-a-crewneck-sweater?color=natural-vicu%C3%B1a) | Quince | 100% Vicuña Crewneck | $1,000 | sweater · luxury | 100 vicuña | 100 | 95.0 | +5.0 | **B** | A | ✗ see W4 |
| [P24](https://www.quince.com/women/lightweight-cotton-cashmere-dolman-sleeve-sweater?color=heathered-mica-teal) | Quince | Lightweight Cotton Cashmere Dolman Sweater | $44.90 | sweater · mass | 65 cotton / 32 viscose / 3 cashmere | 50.8 | 56.0 | −5.2 | **D** | A | ✓ |
| [P25](https://www.jcrew.com/p/mens/categories/clothing/sweaters/pullover/cashmere-crewneck-sweater/BE895) | J.Crew | Cashmere crewneck sweater | $158 | sweater · mid | not on page | — | — | — | **?** | ? | ✓ |
| [P26](https://www.taylorstitch.com/products/organic-cotton-shop-tee-in-port-twist-2610) | Taylor Stitch | Organic Cotton Shop Tee | $65 | tee · mid | 100 cotton, 9.5 oz | 78.0 | 74.7 | +3.3 | **C** | A | ✓ |
| [P27](https://fahertybrand.com/products/coastline-knit-shirt-north-beach-plaid) | Faherty | Coastline Knit Shirt | $178 | shirt · premium | 88 Supima cotton / 12 lyocell | 80.0 | 76.5 | +3.5 | **C** | B | ✓ |
| [P29](https://www.alexmill.com/products/tuxedo-shirt-in-thomas-mason-stripe) | Alex Mill | Thomas Mason Tuxedo Striped Shirt | $225 | shirt · premium | 100 cotton | 75.0 | 77.9 | −2.9 | **C** | B | ✗ see W5 |
| [P31](https://www.outdoorvoices.com/products/w-frostknit-7-8-legging-ov-blue) | Outdoor Voices | FrostKnit 7/8 Legging | $19.95 (was $98) | performance_bottom · mass | 36 elastane / 34 nylon / 30 polyester | 75.0 | 67.9 | +7.1 | **✓** (✓ at full price) | A | ✓ |
| [P33](https://www.gap.com/browse/product.do?pid=709140002) | Gap | Slim Jeans | $47 (was $79.95) | jeans · mass | 99 cotton / 1 elastane | 75.0 | 69.5 | +5.5 | **B** (C at full price) | A | ✓ |
| [P37](https://bananarepublic.gap.com/browse/product.do?pid=1186880002) | Banana Republic | Fuzzy Italian Plaid Topcoat | $448 | coat · premium | 31 wool / 30 polyester / 16 cotton / 13 alpaca / 4 nylon / 4 viscose / 2 other; viscose lining | 68.5 | 78.6 | −10.1 | **D** | C | ✓ |
| [P38](https://bananarepublic.gap.com/browse/product.do?pid=808595062) | Banana Republic | Double-Faced Topcoat | $240 (was $348) | coat · mid | 51 wool / 40 polyester / 9 other | 59.7 | 68.4 | −8.7 | **D** (D at full price) | B | ✓ |
| [P40](https://www.alexmill.com/products/jamie-coat-in-italian-wool-in-camel) | Alex Mill | Jamie Coat in Italian Wool | $875 | coat · premium | 48 wool / 30 camel / 22 polyester | 75.5 | 86.7 | −11.2 | **D** | B | ✓ |
| [P41](https://www.taylorstitch.com/products/down-sweater-jacket-in-brick-red-waxed-ripstop-2610) | Taylor Stitch | Down Sweater Jacket, Waxed Ripstop | $798 | insulated · premium | fill: goose down 700+ FP | 90 | 84.8 | +5.2 | **B** | A | ✓ |
| [P42](https://www.outdoorvoices.com/products/gloss-puffer-black) | Outdoor Voices | Gloss Puffer | $298 | insulated · mid | fill: 80% duck down, no fill power | 60 | 68.1 | −8.1 | **D** | A | ✗ see W6 |
| [P45](https://www.amazon.com/dp/B088YDVJH8) | Amazon | Columbia Watertight II Rain Jacket | $90 | technical_shell · mid | shell 100 nylon | — | — | — | **–** | n/a* | ✓ |
| [P47](https://www.quince.com/women/fluid-crepe-shirt-dress?color=chocolate-plum-brown) | Quince | Wrinkle-Resistant Fluid Crepe Shirt Dress | $82 | dress_skirt · mid | 83 triacetate / 17 polyester | 70.8 | 60.6 | +10.2 | **B** | C | ✓ (was D in v1.0, W7) |
| [P48](https://bananarepublic.gap.com/browse/product.do?pid=867505022) | Banana Republic | Slim City Stretch Blazer | $220 | tailoring · mid | 92 viscose / 8 elastane; viscose lining | 53.0 | 68.3 | −15.3 | **F** | C | ✗ see W8 |
| [P51](https://www.mackweldon.com/products/3-pack-silver-extended-crew-dress-sock) | Mack Weldon | 3-Pack SILVER Extended Crew Dress Sock | $22.80/pair ($68.40 ÷ 3) | dress_socks · premium | 85 cotton / 10 silver / 4 nylon / 1 elastane | 73.7 | 77.7 | −4.0 | **C** | F | ✓ (was F in v1.0, W9) |
| [P52](https://www.amazon.com/dp/B00F0NCI6G) | Amazon | Darn Tough Quarter Lightweight Running Sock | $19.95 | socks · mid | 51 merino / 45 nylon / 4 elastane | 80.1 | 76.2 | +3.9 | **C** | A | ✗ see W10 |
| [P54](https://fahertybrand.com/products/all-day-trunk-6-navy-golden-sunrays) | Faherty | All Day Trunk (6") | $98 | swimwear · mid | 72 polyester / 20 cotton / 8 elastane | 70.0 | 74.6 | −4.6 | **C** | A | ✓ |

\*v0 had no rule for shells; it would have graded this one, but the comparison run skips it.

**v1.1 distribution** (27 lettered): A 3 · B 6 · C 9 · D 6 · F 3, plus one ✓, one "?" and one "–". (v1.0 was A 3 · B 6 · C 8 · D 7 · F 4.)
**v0 distribution:** A 14 · B 8 · C 3 · D 2 · F 1.

The v0 column uses the same category ratings and bands as v1, but with v0's flat 100 premium points, fixed 45/60/75/90 expectations and asymmetric letter bands. It isolates the effect of the formula changes.

### Working for each product

Notation: `share% × points (rating)`. "Base" is the weighted mean before step 2d/e. All products use the current price.

- **P01** · 60 × 75 (std) + 20 × 50 (nylon, acc) + 10 × 15 (nylon over 20%, red) + 10 × 75 (wool, std) = 6,400 / 100 = 64.0. Title "Wool Blend" with 10% wool < 30% → −5 → **59.0**. Expected at $30 (below the $45 mass anchor) = 46 + 10 × ln(30/15)/ln(45/15) = 52.3. Gap +6.7 → **B**.
- **P05** · 100 × 75 = **75.0**. Expected at $22.90 = 49.9. Gap +25.1 → **A**.
- **P06** · 53 × 75 + 20 × 50 + 4 × 15 (nylon over) + 23 × 15 (acrylic, red) = 5,380 / 100 = **53.8**. Red share 27%, under the 50% cap. Expected at $48 = 56.8. Gap −3.0 → **C**. At $69.95: expected 61.2, gap −7.4 → D.
- **P07** · Same as P01 without the title penalty = **64.0**. Expected at $80 = 62.8. Gap +1.2 → **C**.
- **P09** · 100 × 95 (cashmere, premium tier 4) = **95.0**. Expected at $75 = 62.0. Gap +33 → **A**.
- **P10** · **95.0**. Expected at $428 = 82 + 11 × ln(428/198)/ln(950/198) = 87.4, raised to 89.8 by the v1.2 fabric floor (82 + 7 × log2(428/198)). Gap +5.2 → **B**.
- **P13** · 80 × 95 + 18 × 50 (nylon, acc ≤20) and 2% elastane ignored = 8,500 / 98 = **86.7**. Expected at $495 = 91.3 (v1.2 floor). Gap −4.5 → **C**.
- **P15** · 40 × 75 (wool) + 25 × 15 (viscose, red in sweaters) + 20 × 50 + 5 × 15 (nylon) + 10 × 75 (cashmere at exactly 10%: partial credit starts at 75) = 5,200 / 100 = **52.0**. Red share 30%. Expected at $195 = 81.4. Gap −29.4 → **F**.
- **P16** · 40 × 85 (alpaca, premium tier 3) + 35 × 15 (acrylic) + 25 × 75 (wool) = **58.0**. Red share 35%. Expected at $348 = 87.7 (v1.2 floor). Gap −29.7 → **F**.
- **P17** · 95 × 75 + 5 × 75 (cashmere token, <10% → standard) = **75.0**. No title penalty: the title doesn't say cashmere, though the description says "a touch of cashmere". Expected at $248 = 84.3 (v1.2 floor). Gap −9.3 → **D**.
- **P22** · 100 × 95 = 95. Bonus: stated 15.8–16.2 µm ≤ 16.5 → +5 → **100**. "Grade-A" earns nothing. Expected at $119.90 = 67.5. Gap +32.5 → **A**.
- **P23** · 100 × 100 (vicuña, tier 5) = **100**. Expected at $1,000 = 95 (v1.2 floor, at its cap; was flat at 93 above the $950 anchor). Gap +5.0 → **B**.
- **P24** · 65 × 75 + 32 × 15 (viscose, red) + 3 × 75 (cashmere token) = 5,580 / 100 = 55.8. Title "Cashmere" with 3% < 10% → −5 → **50.8**. Expected at $44.90 = 56.0. Gap −5.2 → **D**.
- **P25** · No composition in the fetched page (J.Crew loads it client-side). Badge **?**. The panel notes "No materials listed for a $158 item".
- **P26** · 100 × 75 = 75. Bonus: 9.5-oz jersey ≥ 6 oz with ≥80% cotton → +3 → **78.0**. Expected at $65 = 74.7. Gap +3.3 → **C**.
- **P27** · 88 × 75 + 12 × 75 (lyocell, std in shirts) = 75. Bonus: Supima +5 → **80.0**. Expected at $178 = 76.5. Gap +3.5 → **C**.
- **P29** · 100 × 75 = **75.0**. "Thomas Mason" earns nothing. Expected at $225 = 77.9. Gap −2.9 → **C**.
- **P31** · Category `performance_bottom`. 36 × 75 (elastane, std) + 34 × 75 + 30 × 75 = **75.0**. Expected at $19.95 = 67.9, gap +7.1. Synthetic + elastane share is 100% ≥ 85%, so the badge shows **✓ Right fiber** instead of a letter. The letter (B) is kept internally and shown in the debug view.
- **P33** · 1% elastane ignored. 99 × 75 / 99 = **75.0**. Expected at $47 = 69.5. Gap +5.5 → **B**. At $79.95: expected 71.3, gap +3.7 → C.
- **P37** · 31 × 75 + 30 × 50 (polyester, exactly at the 30% cap) + 16 × 75 + 13 × 76.5 (alpaca 13%, partial credit) + 4 × 50 + 4 × 50 (2% other ignored) = 6,419.5 / 98 = 65.5. Lining bonus (viscose) +3 → **68.5**. Expected at $448 = 78.6. Gap −10.1 → **D**.
- **P38** · 51 × 75 + 30 × 50 + 10 × 15 (polyester over 30%) + 4 × 50 ("other" over its 5% allowance) = 5,675 / 95 = **59.7**. Expected at $240 = 68.4. Gap −8.7 → **D**.
- **P40** · 48 × 75 + 30 × 95 (camel, tier 4) + 22 × 50 = **75.5**. Polyester lining: no bonus. "Italian Wool" in the title: wool 48% ≥ 10%, so no penalty. Expected at $875 = 86.7 (v1.2 floor). Gap −11.2 → **D**.
- **P41** · Fill: goose down 700+ → **90**. The waxed cotton shell is shown, not graded. Expected at $798 = 84.8 (v1.2 floor). Gap +5.2 → **B**.
- **P42** · Fill: 80% duck down, no fill power → **60**. Expected at $298 = 68.1. Gap −8.1 → **D**.
- **P45** · Category `technical_shell` → **–**.
- **P47** · Triacetate (rated standard in dresses since v1.1): 83 × 75 + 17 × 50 = 7,075 / 100 = **70.8**. Expected at $82 = 60.6. Gap +10.2 → **B**. (Quince's JSON-LD `material` says "Polyester", which is wrong. The parser must read the page text.)
- **P48** · 92 × 50 (viscose, acc in tailoring) + 5 × 50 (elastane over its 3% allowance) = 4,850 / 97 = 50. Lining bonus (viscose) +3 → **53.0**. Expected at $220 = 68.3. Gap −15.3 → **F**.
- **P51** · Category `dress_socks`, per pair $22.80. 85 × 75 (cotton, std in dress socks) + 5 × 50 (silver over the 5% metallic allowance) + 4 × 75 + 1 × 75 = 7,000 / 95 = **73.7**. Expected at $22.80 = 77.7. Gap −4.0 → **C**.
- **P52** · 51 × 85 (merino) + 45 × 75 (nylon, std ≤50 in socks) + 4 × 75 = **80.1**. Expected at $19.95 = 76.2. Gap +3.9 → **C**.
- **P54** · Polyester 37 + 35 summed = 72. 72 × 75 + 20 × 50 (cotton, acc in swim) + 8 × 75 = **70.0**. Expected at $98 = 74.6. Gap −4.6 → **C**.

---

## Where the grade feels wrong

There are ten cases. Each names the cause and what could fix it. Some are fixable in the rubric. Others are limits of grading on fiber, and the README should say so.

**W1. P01 Target "Wool Blend" sweater, $30 → B. Feels one grade too generous.** It is 40% synthetic, 10% wool, and the title says "Wool Blend". The −5 title penalty fires, but $30 sits below the mass anchor, so the expectation is low.
- *Fix to consider:* raise the title-claim penalty to −10 for "<fiber> blend" below 30%. That would make it C. I left it at −5 so you can decide how hard to punish naming.

**W2. P06 Gap "CashSoft" sweater → C at $48.** The name is built to suggest cashmere, and it contains none. The title-claim rule only matches real fiber names, so "CashSoft" slips through.
- *Fix to consider:* a small list of known pseudo-fiber brand names (CashSoft, "cashmere-like", "cashmere feel", "silky"). These are hard to source and maintain, so I left them out.

**W3. P09 Naadam 100% cashmere at $75 → A.** By fiber it's a bargain. But cheap cashmere often means short fibers and loose knits that pill and bag ([Put This On](https://putthison.com/?p=35277)). Lab campaigns also find cashmere among the most mislabeled fibers ([CCMI](https://www.textileworld.com/textile-world/textile-news/2007/02/mislabeled-cashmere-products-discovery-prompts-massive-recall-in-japan)). The grade can't see fiber length.
- *Fix to consider:* a "too good to be true" note when a luxury fiber sells in the mass tier. Keep the A, but show a caution line. No source gives a threshold, so this would be panel copy only.

**W4. P23 Quince 100% vicuña at $1,000 → B.** Vicuña sweaters usually cost several times this, so it should be an A. The curve flattens at 93 above the $950 luxury anchor, and material can't exceed 100. The rubric has no notion of "cheap for this fiber".
- *This is a deliberate consequence* of per-category, not per-fiber, bands (see [price-bands.md §3](price-bands.md)). It only matters for the rarest fibers, so I'd accept it.

**W5. P29 Alex Mill × Thomas Mason shirt, $225 → C.** Thomas Mason is one of the best-known shirting mills, so the cloth is likely excellent two-fold cotton. The page says "100% cotton" and doesn't say two-ply, so no bonus fires. This is the core limit: **the same fiber can be very different cloth** ([Morris 2025](https://eprints.whiterose.ac.uk/id/eprint/229192/1/120_Morris-Measuring%2BPhysical%2BGarment%2BDurability_a.pdf)).
- *Fix to consider:* a named-mill bonus (Thomas Mason, Albini, Loro Piana, Vitale Barberis Canonico, Abraham Moon, Fox Brothers). Mills are brands, so this conflicts with "treat brand marketing as a claim". I'd leave it out of v1.

**W6. P42 Outdoor Voices Gloss Puffer, $298 → D.** It's real down, but no fill power is stated, so the fill scores 60. The D partly penalizes non-disclosure (the Good On You pattern), not the material.
- *Fix to consider:* score "down, fill power unknown" at 70 instead of 60, giving C. I kept 60 because fill power is the main thing a puffer buyer should know, and brands with high fill power always state it.

**W7. ✅ Resolved in v1.1 (now B).** **P47 Quince triacetate crepe dress, $82 → D.** Triacetate is grouped with acetate (acceptable), but it's more wrinkle- and heat-resistant ([UGA](https://site.extension.uga.edu/textiles/textile-basics/understand-your-fibers)). This fabric is a deliberate travel crepe, not a cost cut.
- *Fix to consider:* split triacetate from acetate and rate it standard in `dress_skirt`. That would make the dress 70.8 → gap +10.1 → B. I recommend the split: it's cheap and the property difference is sourced.

**W8. P48 Banana Republic viscose stretch blazer, $220 → F (gap −15.3, just past the D line).** Viscose-elastane suiting is standard in women's mid-market tailoring. F feels harsh. No source rates viscose either way in tailoring.
- *Fix to consider:* add a women's tailoring note, or rate viscose standard in tailoring. I'd lean to a D by widening the D band to −20, as in v0. The cost is softer F's everywhere.

**W9. ✅ Resolved in v1.1 (now C, via the new `dress_socks` category).** **P51 Mack Weldon silver dress socks, $22.80/pair → F.** Cotton is the normal fiber for dress socks. The research rated cotton "acceptable" in socks because of the athletic evidence ([AAPSM](https://www.aapsm.org/socks-and-your-feet.html)). The 10% silver is functional (anti-odor), but only 5% is ignored.
- *Fix to consider:* split `socks` into athletic and dress (keyword "dress sock"), with cotton standard in dress. Or raise the metallic allowance to 10%.

**W10. P52 Darn Tough running sock, $19.95 → C.** This is the benchmark sock, and the composition is exactly what the research recommends (51/45/4). C is defensible ("about what this price buys"), but it feels low. The mid-tier sock expectation (75 at $18) already assumes merino blends, because the sampled mid-tier sock brands (Darn Tough, Smartwool-style) sell merino.
- *This is the rubric working as designed.* It's listed because it will surprise users.

**Not on the list, but worth knowing.** A product graded on the wrong part or category gets a confidently wrong grade:
- P41 "Down **Sweater** Jacket" must not land in `sweater`.
- P28 "Legend **Sweater** Shirt" is a polyester shirt and must not be graded as a sweater.
- P34 Gap corduroy pants carry a "Jeans" breadcrumb.

These are categorization risks for milestone 5, not rubric problems.

---

## Objections a textile expert would raise (for the README)

Each objection is followed by the rubric's response.

1. **"Same fiber, different quality."** In one lab test, 29 all-cotton T-shirts ranked anywhere from 4th to 47th of 47 for durability ([Morris 2025](https://eprints.whiterose.ac.uk/id/eprint/229192/1/120_Morris-Measuring%2BPhysical%2BGarment%2BDurability_a.pdf)). Staple length, micron, spinning and knit density are not on the label.
   → The grade is about material **value**, not quality. Bonuses exist only where a page gives a verifiable signal (Supima, Super S, micron).
2. **"Synthetics are often more durable."** Shirts with synthetic content ranked higher on average in the Leeds test (same source).
   → Synthetics are capped, not banned. Where they are functional (performance, socks, swim, small shares in tees and jeans) they are rated standard.
3. **"Fabric weight and construction matter more than fiber."** Heavier cotton tees tested better. Shells depend on the membrane, puffers on fill weight and baffles ([OutdoorGearLab](https://www.outdoorgearlab.com/topics/clothing-mens/best-down-jacket-men/buying-advice)).
   → Heavyweight bonuses are given where sourced. Shells are not graded. Puffers are graded on fill.
4. **"Garment construction is invisible."** Seams, interfacing, canvassing and stitch density predicted quality better than price in Consumer Reports' tests ([WRAL](https://www.wral.com/archive/2451591/)).
   → Out of scope, and said in the UI.
5. **"Labels are often wrong."** EU lab testing found 37% mislabeled, rising to 64% for natural/synthetic blends ([EU 2026](https://single-market-economy.ec.europa.eu/news/inaccurate-clothing-labels-systemic-issue-eu-testing-finds-2026-06-18_en)). 83% of "100% Pima" failed DNA tests.
   → The grade is "as labeled". The letter bands are wide, and Pima and Egyptian get no bonus.
6. **"Price doesn't predict durability anyway."** A £395 T-shirt ranked 28th and a £4 one 15th (Morris 2025). Cheap jeans beat jeans costing 5× more ([Which?](https://www.which.co.uk/news/2021/08/made-to-last-popular-jeans-put-to-the-test/)).
   → The grade claims something narrower: given the price, are the *fibers* what you'd expect?
7. **"Natural isn't always better."** Cotton is worse for sweat, polyester is worse for odor ([Callewaert 2014](https://www.eurekalert.org/news-releases/763552)).
   → Ratings are per category.
8. **"Finishes change performance."** A non-iron resin finish lowers tear strength ([Ho & Kan 2022](https://ira.lib.polyu.edu.hk/bitstream/10397/105339/1/coatings-12-01791-v2.pdf)).
   → Shown in the panel, not scored.
9. **"Lab durability and real life diverge."** People keep wool garments longer even though synthetics test better ([Laitala & Klepp](https://ebooks.iospress.nl/pdf/doi/10.3233/978-1-61499-820-4-202)).
   → Acknowledged. Fiber ratings mix durability, comfort and cost evidence.
10. **"The thresholds are made up."** Several are: the coat polyester cap, the 10%/30% luxury cut-offs, and the nylon caps in sweaters.
   → Each is marked **judgment** in [fiber-matrix.md](fiber-matrix.md). The rubric is versioned, and the expected scores will be re-banded once there is real usage data. Nutri-Score (2023) and Good On You (2024) both re-banded after launch ([law-and-scoring §5](notes/law-and-scoring.md)).
