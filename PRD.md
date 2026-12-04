# Apparel Material Grader: PRD and Research Brief

Dec 3, 2026 · Nate

> Transcribed from "Apparel Material Grader PRD and Research Brief.pdf", then **updated after Phase 0** (2026-12-03) with the decisions Nate approved. Where this file and the PDF differ, this file wins. The [decision log](#decision-log-phase-0) at the end lists every change.

## How to use this document

This is the working brief for Claude Code. Do the research phase first and stop for review before writing any extension code.

1. **Phase 0, research.** Answer the questions in the research brief below. Write the findings to `/research` as markdown, and propose the three data files (`fibers.json`, `categories.json`, `price-bands.json`).
2. **Stop.** Summarize what you learned and where the draft rubric in this document turned out to be wrong. Wait for Nate to approve the rubric.
3. **Phase 1 onward, build.** Follow the milestones in order. Each one has acceptance criteria.

The rubric, fiber tiers and category list in this document are a first draft written from general knowledge. Where the research disagrees with them, the research wins. Say so explicitly instead of silently changing them.

Nate is building this to learn how Chrome extensions work. Keep the code small and readable, explain non-obvious Manifest V3 choices in comments, and avoid frameworks unless one is clearly needed.

## Product summary

A Chrome extension that grades an apparel product, A to F, on how good its materials are for the price. You click the toolbar icon on a product page to see the grade.

Example: a $200 sweater listed as 60% cotton, 25% nylon, 15% polyester gets a low grade with the reason "$200 for 40% synthetic in a sweater." A $60 pair of running shorts in 100% polyester gets a **✓ Right fiber** verdict, because polyester is the expected fiber there at every price.

The grade measures **material value for the price**. It does not claim to measure construction, fit, durability or brand ethics, and the UI should say so.

**Goals**

- Detect when the current page is an apparel product page.
- Extract price and fiber composition from the page.
- Assign a product category, then grade the composition against that category's standards and the price.
- Show the grade with a short, specific explanation.
- Be a clean portfolio piece: public repo, readable code, a README that explains the rubric.

**Non-goals**

- Monetization, affiliate links, accounts or analytics.
- A backend or any paid service.
- Runtime LLM calls. AI is used during research to build the data files, not while the extension runs.
- Shoes, bags, jewelry and other non-apparel in v1.
- Judging sustainability or labor practices.

## Phase 0: research brief

The research has to answer three things: how to segment products, which materials are good in each segment, and what the grading scale should look like. Nate also wants to learn the domain, so write for a smart reader who is not a textile expert.

### A. Product segmentation

- What is the smallest set of mutually exclusive apparel categories where the "right" materials differ? Start from the draft list in the data model section and merge or split as needed.
- For each category, which signals identify it on a product page: title keywords, breadcrumb terms, structured data fields, URL patterns?
- Which categories need a sub-split by intended use? Candidates: performance vs. casual tees, dress vs. casual shirts, technical vs. fashion outerwear, wool vs. cotton trousers.
- How do Google's product taxonomy and large retailers' navigation trees segment apparel, and can either be mapped to our categories?
- Which products have several graded parts (shell, lining, fill, trim, rib), and which part should carry the grade?

### B. Materials

- Build a complete fiber list with every label synonym and trade name: natural (cotton, linen, wool, silk, hemp), luxury animal fibers (cashmere, alpaca, mohair, vicuña, yak, camel), regenerated (viscose, rayon, modal, lyocell, Tencel, cupro, acetate), synthetic (polyester, nylon, polyamide, acrylic, elastane, spandex, Lycra, polypropylene).
- For each fiber: typical raw cost level, what it does well, what it does badly, and why a brand would use it (performance, feel, or cost cutting).
- For each category: which fibers are premium, standard, acceptable and a red flag, and at what percentages? Example to verify: up to about 5% elastane in denim is normal, while 30% polyester in denim is cost cutting.
- Which blends are functional and should not be penalized? Examples to verify: nylon in wool socks for durability, elastane for stretch, polyester in performance wear.
- Which named qualities appear on product pages and deserve a bonus: Supima, Pima, Egyptian cotton, merino, extra-fine merino, superfine wool numbers, Grade A cashmere, mulberry silk, selvedge denim, fill power for down, fabric weight in gsm or oz?
- Where is "token luxury" common, such as 5% cashmere added so the label can say cashmere? At what percentage does a luxury fiber start to matter?
- What do labeling laws require retailers to disclose (US Textile Fiber Products Identification Act, EU textile labeling regulation)? This tells us how reliable and how standardized the on-page text is.

### C. Grading scale

- How do existing scoring products explain themselves and handle missing data? Look at Good On You, Yuka, EWG Skin Deep and Nutri-Score for the pattern, not the subject.
- Should the grade be one letter, or a material score plus a price-fairness score shown together? Recommend one, with reasons.
- What are typical retail price ranges per category at mass, mid, premium and luxury tiers? These become the price bands.
- How should the score treat missing or partial composition data? Options: no grade, a capped grade, or a "not enough info" state.
- What are the strongest objections a textile expert would raise against grading on fiber content alone? List them so the README can address them.

### Sources

Prefer textile trade bodies, fiber producer associations, university textile and extension programs, regulators (FTC, EU), and established menswear and womenswear quality guides. Treat brand marketing as a claim, not evidence. Open and read each source, and cite it next to the finding.

### Deliverables

1. `/research/primer.md`: a plain-language guide Nate can read in 15 minutes covering fibers, blends and what quality signals mean.
2. `/research/categories.md`: the final category list with detection signals and the reasoning for each split.
3. `/research/fiber-matrix.md`: a category by fiber table, each cell rated premium, standard, acceptable or red flag, with a one-line reason and a source.
4. `/research/price-bands.md`: price ranges per category and tier, with the retailers sampled.
5. `/research/rubric.md`: the proposed scoring formula, with 30 real products scored by hand as a sanity check. Include at least five where the result feels wrong, and say why.
6. Draft `fibers.json`, `categories.json` and `price-bands.json` matching the data model below.

## User experience

**Click to grade** (changed in Phase 0; the draft had the badge appear automatically). Nothing appears on any page until the user asks. See [research/technical-walkthrough.md §3](research/technical-walkthrough.md#3-when-it-runs-three-options).

1. On a product page, the user clicks the toolbar icon. The extension checks whether it is an apparel product page. If not, the popup says so briefly.
2. The toolbar icon shows the grade (letter, ✓, ? or –) on the grade colour.
3. A popup (about 380 × 500 px) drops down from the icon with:
   - the grade on a five-step colour scale (Great value / Good value / Fair / Poor value / Overpriced), with the exact position marked
   - a one-line reason, such as "$200 for 40% synthetic in a sweater"
   - the detected category, with a dropdown to correct it
   - the composition as parsed, each fiber tagged premium, standard, acceptable or red flag
   - the price and where it falls in the expected range for that category
   - a note that the grade covers material value only
4. If composition is missing, the badge shows "?" and the panel says no materials were listed. A missing composition is a finding in itself at higher prices, and the panel can say so.
5. If the user corrects the category, the grade recalculates immediately and the choice is remembered for that product URL.
6. The popup offers **"Always grade on <site>"**. Turning it on asks Chrome for permission for that one site. On opted-in sites, the toolbar icon shows the grade automatically, without covering the page.
7. An optional on-page chip (off by default, in the options page) shows the grade in a corner of product pages for users who want it.

## Functional requirements

The extension is a pipeline of five steps, and each step should be its own module with its own tests.

### 1. Detect a product page

- Primary signal: schema.org `Product` structured data in JSON-LD or microdata.
- Secondary signals: `og:type` of `product`, an add-to-cart button, a single prominent price, a size selector.
- Apparel check: the page must also match an apparel category (step 3). A product page for a blender gets no badge.
- Handle single-page apps: re-run detection when the URL changes without a full page load.
- Target: no badge on category, search, cart or home pages.

### 2. Extract price and composition

- Price: from structured data first, then the visible price element. Use the current selling price, not the crossed-out original, and record the currency.
- Composition: search the page text for percentage and fiber patterns such as "80% cotton, 20% nylon" and "100% merino wool."
- Look inside collapsed accordions, tabs and "details" sections. The text is usually in the DOM even when hidden.
- Watch for content that loads late, and retry for a few seconds.
- Parse multi-part listings ("Shell: ... Lining: ... Fill: ...") into separate parts.
- Normalize synonyms through `fibers.json`: polyamide to nylon, spandex and Lycra to elastane, and so on.
- Validate: percentages for each part should total about 100. If they do not, mark the result low confidence.
- Capture quality keywords from the title and description: Supima, merino, selvedge, gsm, fill power.

### 3. Categorize the product

- Match title, breadcrumbs, structured data category and URL against the keywords in `categories.json`.
- Return a category plus a confidence level. On low confidence, show the grade with a "check category" prompt.
- The user can always override the category.

### 4. Grade

- Input: category, composition by part, quality keywords, price.
- Output: a letter grade, a numeric score, and a list of reasons ordered by how much each moved the score.
- The grading function must be pure: same inputs, same output, no network or DOM access. This makes it easy to unit test.
- See the draft rubric below.

### 5. Display

- Toolbar icon badge text set to the grade, on the grade colour.
- Popup as described in the user experience section. Layout and colours: [research/rubric.md → Display](research/rubric.md#display).
- Optional on-page chip, inside a shadow DOM so site styles cannot break it. Off by default.
- An options page with: sites to disable the extension on, sites to grade automatically, the on-page chip toggle, and a debug toggle that shows the raw extracted data.

## Data model

All product knowledge lives in three JSON files bundled with the extension, so the rubric can change without touching code. **The researched versions are in [`research/data/`](research/data/)** and extend the shapes below (anchor prices, expected scores, bonuses with conditions, per-category exclusions). The examples below are the original draft.

`fibers.json`: one entry per fiber.

```json
{
  "cashmere": {
    "synonyms": ["cashmere", "kaschmir", "cachemire"],
    "family": "luxury_animal",
    "baseTier": 5,
    "tokenThresholdPct": 10
  },
  "polyester": {
    "synonyms": ["polyester", "recycled polyester", "rPET"],
    "family": "synthetic",
    "baseTier": 1
  }
}
```

`categories.json`: one entry per category, with detection keywords and a rating for each fiber in that category.

```json
{
  "sweater": {
    "keywords": ["sweater", "jumper", "cardigan", "pullover", "knit"],
    "gradedPart": "body",
    "fiberRatings": {
      "cashmere": "premium",
      "merino": "premium",
      "wool": "standard",
      "cotton": "standard",
      "nylon": { "rating": "acceptable", "maxPct": 20 },
      "acrylic": "red_flag",
      "polyester": "red_flag"
    },
    "bonusKeywords": ["extra-fine merino", "grade a cashmere", "supima"]
  }
}
```

`price-bands.json`: expected price ranges per category, in USD.

```json
{
  "sweater": { "mass": [20, 60], "mid": [60, 150], "premium": [150, 400], "luxury": [400, null] }
}
```

The values above are illustrations of the shape, not researched numbers.

**Draft category list** (research should merge or split):

| Category | Includes | Likely sub-split |
|---|---|---|
| T-shirts and tops | tees, tanks, polos, henleys | casual vs. performance |
| Shirts | button-ups, blouses | dress vs. casual |
| Sweaters and knitwear | sweaters, cardigans, knit vests | none |
| Sweatshirts and fleece | hoodies, crewnecks, sweatpants | none |
| Denim | jeans, denim jackets | none |
| Trousers | chinos, dress pants, shorts | wool vs. cotton |
| Activewear | running, gym, yoga, base layers | none |
| Outerwear | coats, jackets, parkas, puffers | wool coats vs. technical shells vs. insulated |
| Dresses and skirts | all lengths | by fabric type |
| Tailoring | suits, blazers | none |
| Underwear and socks | underwear, socks, loungewear | socks separate |
| Swimwear | trunks, swimsuits | none |

## Draft grading rubric (v0), superseded

> **Superseded by [research/rubric.md](research/rubric.md) (v1.1).** Kept here for history. The main changes: per-category expected scores interpolated on log price, a letter scale centred on "typical", premium points by fiber cost, title-claim penalties, a red-flag cap and mass-tier floor, and the ✓ Right fiber verdict.

The grade compares a material score against what the price should buy. Every number here is a placeholder for the research to replace.

**Step 1: material score, 0 to 100.** Each fiber gets points from its rating in the product's category, weighted by its percentage.

| Rating in category | Points |
|---|---|
| Premium | 100 |
| Standard | 75 |
| Acceptable | 50 |
| Red flag | 15 |

**Step 2: adjustments.**

- Functional allowance: small amounts of a functional fiber are ignored and the rest is rescaled to 100%. Example: up to 5% elastane in denim.
- Over the limit: an "acceptable" fiber above its `maxPct` is scored as a red flag for the excess.
- Token luxury: a luxury fiber below its `tokenThresholdPct` scores as standard, and the panel flags it.
- Quality keywords: +5 each, capped at +10.
- Multi-part garments: grade the part named in `gradedPart`. Mention the others in the panel without scoring them.

**Step 3: price expectation.** The price places the product in a tier for its category, and each tier has an expected material score.

| Price tier | Expected material score |
|---|---|
| Mass | 45 |
| Mid | 60 |
| Premium | 75 |
| Luxury | 90 |

**Step 4: letter grade** from the gap between the material score and the expected score.

| Gap | Grade |
|---|---|
| +10 or more | A |
| 0 to +9 | B |
| -1 to -10 | C |
| -11 to -20 | D |
| Below -20 | F |

**Worked example.** A $200 sweater, 60% cotton, 25% nylon, 15% polyester. Cotton is standard (75), nylon is acceptable up to 20% (50) with 5% over the limit (15), polyester is a red flag (15). Material score: 45 + 10 + 0.75 + 2.25 = 58. $200 is the premium tier, expected 75. Gap is -17, grade D.

**Known weaknesses for the research to resolve**

- Cheap items made of cheap fibers may be graded too harshly. A $25 acrylic sweater is poor material but arguably fair value.
- Tier boundaries create cliffs: $149 and $151 can land a full grade apart. Consider interpolating the expected score along the price.
- Sale prices inflate grades. Decide whether to grade on the current or the original price.
- Fiber content says nothing about fiber quality within a type. Bonus keywords only partly cover this.

## Technical constraints

Everything runs in the browser, with no server and no recurring cost.

- **Manifest V3.** A script injected on click for detection and extraction. A popup for details. A service worker only where needed (automatic grading on opted-in sites).
- **Language and build.** TypeScript with a minimal bundler (Vite or esbuild). No UI framework unless the panel becomes complex.
- **No backend, no API keys, no runtime LLM calls.** The data files ship inside the extension.
- **Storage.** `chrome.storage.local` for category overrides, disabled sites and a small cache of results by URL.
- **Permissions.** `activeTab` and `scripting` by default, which show no install warning. Per-site optional host permissions only when the user turns on "Always grade on this site". Never ask for access to every site.
- **Privacy.** No page content, URLs or browsing data leave the device. No analytics.
- **Performance.** Detection should finish quickly and exit early on non-product pages. Do not slow down page load.
- **Cost.** The only expected expense is the one-time Chrome Web Store developer registration fee (about $5; confirm the current amount).
- **Testing.** Unit tests for the parser and the grading function. A folder of saved product page HTML as fixtures for detection and extraction tests.
- **Repo.** Public on GitHub with a README covering what it does, how the rubric works, its limits, and how to load it unpacked.

## Milestones

Each milestone ends with something Nate can load in Chrome and try.

| # | Milestone | Done when |
|---|---|---|
| 0 | Research | All six deliverables are written and Nate has approved the rubric |
| 1 | Skeleton | Extension loads unpacked. Clicking the icon on any site shows and logs "product page" or "not a product page" |
| 2 | Extraction | Price and composition are parsed correctly on at least 90% of 30 saved fixture pages from 5 retailers |
| 3 | Grading | Grading function passes unit tests built from the 30 hand-scored products in `rubric.md` |
| 4 | Sweaters end to end | Toolbar grade and popup work on live sweater pages at the 5 retailers |
| 5 | All categories | Categorization picks the right category on at least 85% of 100 fixture pages, with manual override working |
| 6 | Polish and publish | Options page, README, screenshots, store listing submitted |

Start with sweaters only through milestone 4. It is the category where material and price diverge most visibly, and it keeps the first working version small.

Choose the 5 retailers to cover different site platforms: at least one Shopify store, one large custom-built retailer, and one department store or marketplace. **Chosen:** Faherty and Naadam (Shopify), Gap/Banana Republic and Quince (custom), Amazon (marketplace), with Target as backup.

## Open questions for Nate (answered in Phase 0)

- [x] Which 5 retailers? **Faherty, Naadam, Gap/Banana Republic, Quince, Amazon**, with Target as backup.
- [x] One letter or two grades? **One combined grade** on a colour scale. The popup shows the material score and the price position.
- [x] Sale or original price? **Current price.** The popup also shows the full-price grade.
- [x] Menswear and womenswear? **Both from the start.** Nothing in the rubric is gendered.
- [x] Currencies? **USD only for v1.** Other currencies show "?".
- [x] Missing composition on an expensive item? **"?" only, no penalty.** At premium prices the popup says "No materials listed for a $X item".
- [ ] Extension name. Shortlist: Worth the Weave (recommended), Blend Check, Worth Its Wool, Material Worth, Label Value. Decide by milestone 6.

## Decision log (Phase 0)

| Decision | Where it's documented |
|---|---|
| Rubric v1.1 approved | [research/rubric.md](research/rubric.md) |
| 18 categories (17 graded): outerwear split into coat, insulated and technical shell (not graded); performance split into tops and bottoms; dress socks separate | [research/categories.md](research/categories.md) |
| Five-colour display scale, plus ✓ Right fiber, ? and – states | [research/rubric.md → Display](research/rubric.md#display) |
| Click to grade by default, per-site opt-in for automatic grades, on-page chip optional | [research/technical-walkthrough.md](research/technical-walkthrough.md) |
| Not graded in v1: kids and baby, resale sites, leather and sequins, sheer hosiery, scrubs, non-pajama sets | [research/technical-walkthrough.md §6.4](research/technical-walkthrough.md#64-the-edge-garment-list) |
| Rule-only extraction is viable: 54/54 compositions, 47/50 prices on rendered pages | [spike/RESULTS.md](spike/RESULTS.md) |
