# Categories

This file covers the final category list, the signals that detect each category, and the reasoning behind every merge and split. The data lives in [`data/categories.json`](data/categories.json). Detailed evidence is in [`notes/taxonomy-and-detection.md`](notes/taxonomy-and-detection.md) and [`notes/category-norms.md`](notes/category-norms.md).

**The test for a category:** two kinds of garment share a category only if the same fibers are good or bad in both, *and* they sell in similar price ranges. If either differs, they are split.

---

## 1. The list: 18 categories (17 graded)

| Key | Category | Includes | Graded on |
|---|---|---|---|
| `sweater` | Sweaters and knitwear | sweaters, jumpers, cardigans, turtlenecks, knit polos, sweater vests, wool/cashmere quarter-zips | body |
| `sweatshirt` | Sweatshirts, hoodies, sweatpants | hoodies, crew sweatshirts, sweatpants, joggers, French terry | body (not rib) |
| `tee` | T-shirts and casual knit tops | tees, tanks, henleys, camisoles, casual cotton polos | body |
| `shirt` | Woven shirts | dress shirts, casual button-ups, oxfords, flannels, linen shirts, overshirts | body |
| `dress_skirt` | Dresses, skirts, blouses | all dress lengths, skirts, blouses, jumpsuits, kimonos, kaftans | shell (not lining) |
| `jeans` | Jeans and denim | jeans, denim jackets, denim shorts | main fabric (not pocketing) |
| `trousers` | Casual trousers and shorts | chinos, corduroys, cargos, non-denim 5-pocket, linen trousers, chino shorts | main fabric |
| `tailoring` | Suits, blazers, dress trousers | suits, blazers, sport coats, suit/dress trousers, waistcoats | shell, with a lining bonus |
| `coat` | Coats and non-technical jackets | wool and cashmere coats, topcoats, peacoats, trench, chore coats, bombers | shell, with a lining bonus |
| `insulated` | Puffers and insulated jackets | down and synthetic puffers, insulated parkas, down vests, gilets | **fill** (not shell) |
| `technical_shell` | Rain and technical shells | rain jackets, hard/soft shells, windbreakers, rain pants | **not graded** |
| `performance_top` | Performance tops, base layers, technical fleece | running/gym tops, golf and performance polos, base layers, fleece jackets | body |
| `performance_bottom` | Activewear bottoms and sports bras | running and gym shorts, leggings, tights, athletic skorts, sports bras | body; ✓ Right fiber verdict |
| `underwear` | Underwear | briefs, boxers, trunks, non-sport bras, undershirts | body, per unit |
| `sleepwear` | Sleepwear and loungewear | pajamas, robes, nightgowns, lounge pants and sets | body |
| `socks` | Socks (athletic and casual) | crew, ankle, no-show, hiking, running | whole sock, per pair |
| `dress_socks` | Dress socks | dress, trouser, over-the-calf socks | whole sock, per pair |
| `swimwear` | Swimwear | swimsuits, bikinis, trunks, board shorts, rash guards | body (not liner) |

Out of scope for v1, as in the PRD: shoes, bags, jewelry, hats, scarves, gloves and belts. Uniforms, costumes and baby clothing are also out of scope.

---

## 2. Changes from the PRD draft list, and why

| PRD draft | Change | Reason |
|---|---|---|
| **T-shirts and tops**, sub-split casual vs performance | Split into `tee` and `performance`. Performance moves into one activewear category. | The ratings flip. Cotton is the standard fiber in a casual tee but holds sweat in a running tee ([De Sousa 2014](https://read.qxmd.com/read/24768089/the-effects-of-a-moisture-wicking-fabric-shirt-on-the-physiological-and-perceptual-responses-during-acute-exercise-in-the-heat), [Özkan 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10492855/)). Polyester is "acceptable up to 40%" in tees and "standard" in performance wear. Every retailer sampled puts activewear in its own branch (Nordstrom `/browse/activewear/`, Old Navy `activewear-tops`, Target `activewear-men-s-clothing`). |
| Polos (inside tees) | Casual polos stay in `tee` with their own price band. Golf and performance polos go to `performance`. Knit polos go to `sweater`. | No polo-specific fiber source was found. Polos price about 1.5× tees (tier centres $27 / $88 / $168 vs $22 / $58 / $98, [prices](notes/prices.md)), so they get a price-band variant rather than a category. |
| **Shirts**, sub-split dress vs casual | **No sub-split.** | No source gives different fiber ratings for dress and casual shirts. The quality signals (two-ply, Supima, non-iron) work the same in both, and the price bands are nearly identical ($15–75 / $75–160 vs $10–80 / $80–160). Gap and Old Navy don't split them either. |
| Blouses (inside shirts) | Moved to `dress_skirt`. | Blouses follow the woven-fashion fiber logic, where silk is premium and viscose is standard ([category-norms §5](notes/category-norms.md)). Men's casual shirts do not. |
| **Sweatshirts and fleece** | Cotton sweats stay. **Technical polyester fleece moves to `performance`.** | In cotton sweats, polyester above about 20% marks the entry tier ([Heddels](https://www.heddels.com/?p=135624)). In Polartec-type fleece, polyester *is* the material ([Wikipedia: Polar fleece](https://en.wikipedia.org/wiki/Polar_fleece)). |
| **Denim**, no split | Kept as `jeans`. | Denim has its own elastane and T400 rules ([Heddels](https://www.heddels.com/?p=34761), [Lycra](https://www.lycra.com/en/business/search-technologies/lycra-t400-fiber)). Denim shirts and dresses go to `shirt` and `dress_skirt`, so "denim" acts as a fabric modifier. |
| **Trousers**, sub-split wool vs cotton | **No sub-split. Wool dress trousers move to `tailoring`**, and cotton/casual trousers stay in `trousers`. | Wool suit trousers share fibers and price logic with suits and blazers: wool is standard, polyester is cost-cutting, and Super S numbers matter. Retailers file "smart trousers" with suiting (M&S, Nordstrom "Suits & Separates"). |
| Shorts (inside trousers) | Routed by type. Chino shorts go to `trousers` with a shorts price band. Running shorts go to `performance`, swim shorts to `swimwear`, denim shorts to `jeans`. | No shorts-specific fiber source was found. The fiber logic follows the fabric type. |
| **Activewear**, no split | Expanded to `performance`: activewear, base layers, technical fleece and performance polos. | All of these share the same logic: synthetics are standard, merino is premium for odor ([Callewaert 2014](https://www.eurekalert.org/news-releases/763552)), and cotton is wrong for sweat. Base-layer prices span merino and synthetic, so confidence in the band is marked low. |
| **Outerwear**, sub-split wool / technical / insulated | **Split into three categories:** `coat`, `technical_shell`, `insulated`. | They are graded on different things. Coats are graded on shell fiber. Puffers are graded on fill type and fill power ([OutdoorGearLab](https://www.outdoorgearlab.com/topics/clothing-mens/best-down-jacket-men/buying-advice)). Shells are not graded at all (next row). Price bands also differ ($380–1,350 premium for coats vs $340–900 for puffers). |
| Technical shells | **Not graded in v1** (badge shows "–"). | Shells are almost all nylon or polyester. Quality comes from the membrane, layer construction, denier and DWR, none of which fiber content shows ([OutdoorGearLab](https://www.outdoorgearlab.com/topics/clothing-mens/best-rain-jacket-men/buying-advice)). A grade here would be noise presented as information. |
| **Dresses and skirts**, sub-split by fabric type | Kept as `dress_skirt` with blouses added. **No fabric sub-split.** Skirts and blouses get price-band variants. | Chiffon, crepe and satin are weaves, not fibers ([category-norms §5](notes/category-norms.md)). The fiber ratings already distinguish silk from viscose from polyester. A fabric sub-split would duplicate them. |
| **Tailoring** | Kept, plus dress trousers. Suits and dress trousers get price-band variants. | A two-piece suit costs about 2× a blazer. One band would misplace one or the other. |
| **Underwear and socks**, socks separate | Split into `underwear`, `socks` and `sleepwear`. | The ratings differ. Nylon up to about 45% is functional in socks ([Darn Tough](https://darntough.com/blogs/the-alternate-stitch/why-not-100-percent-merino-wool-socks)) and acrylic beats cotton for blisters ([AAPSM](https://www.aapsm.org/socks-and-your-feet.html)). Neither applies to underwear. Pajama sets cost 5–10× a pair of underwear, so one band can't cover both. |
| Loungewear (inside underwear) | Moved to `sleepwear`. | Its price range ($10–310 per set) matches pajamas, not underwear. Silk is premium. |
| **Swimwear** | Kept. | Polyester/PBT is the chlorine-resistant choice and nylon/elastane is standard for fashion swim ([AgonSwim](https://cf.agonswim.com/fabrics/fabricInformationGuide.cfm), [Carvico](https://www.carvico.com/en/fabrics/vita/)). Fiber barely separates swimwear by price, so its expected-score curve is nearly flat. |

**Net result:** 12 draft rows became 16 categories. The 4 extra come from splitting outerwear into three and splitting underwear, socks and sleepwear apart. Merging dress and casual shirts, and folding wool trousers into tailoring, kept the count down. **v1.1** split `performance` into top and bottom and added `dress_socks`, making 18.

---

## 3. How Google and retailers segment apparel, and whether we can map to them

**Google Product Taxonomy** ([file](https://www.google.com/basepages/producttype/taxonomy-with-ids.en-US.txt), still the 2021-09-21 version):
- It is **too coarse for our core split.** Sweaters, tees, polos, dress shirts and hoodies all sit in one node: Shirts & Tops `212`. Jeans and chinos share Pants `204`. Puffers, shells, wool coats and blazers share Coats & Jackets `5598`.
- It only isolates swim `211`, sleep/lounge `208`, underwear and socks `213`, suits `1594`, dresses `2271`, skirts `1581` and shorts `207`.
- **It is almost never on product pages.** It was found on 0 of 14 sampled pages; it lives in Merchant Center feeds ([notes §1.6](notes/taxonomy-and-detection.md)).
- Verdict: map it in `googleCategoryIds` as a weak "is this apparel?" signal only.

**Shopify Standard Product Taxonomy** ([categories.txt](https://raw.githubusercontent.com/Shopify/product-taxonomy/main/dist/en/categories.txt)):
- It is **fine enough to map almost 1:1.** It has separate nodes for Sweaters, Sweatshirts, Hoodies, Dress Shirts, Puffer Jackets, Rain Coats, Base Layer Tops, Chinos, Jeans and more.
- **It appears on pages.** Shopify's default `structured_data` filter writes the leaf name into JSON-LD `category`, e.g. Everlane `"Coats & Jackets"` and Kotn `"Lounge Pants"`.
- Verdict: the `shopifyCategories` field in each category is a **medium-weight signal.**

**Retailer navigation** (Gap, Old Navy, J.Crew, Nordstrom, Target, Everlane, M&S; [notes §3](notes/taxonomy-and-detection.md)):
- **Matches our splits:**
  - Every retailer separates sweaters from sweatshirts.
  - Activewear is always its own branch.
  - J.Crew, Target, Nordstrom and M&S separate dress shirts from casual shirts. Gap and Old Navy do not.
- **Does not match:** no retailer splits coats, shells and puffers in its navigation, so the subtype must come from the product title.
- **Gender** is almost always in the URL. It is useful later for price bands, but not for category.
- Verdict: breadcrumb terms and URL path segments are strong signals. They are listed per category in `breadcrumbTerms` and `urlPatterns`.

---

## 4. Detection signals per category

The full keyword lists are in `categories.json`. This table shows the strongest signals and the traps observed on real pages.

| Category | Strongest title nouns | Breadcrumb / URL | Traps (observed) |
|---|---|---|---|
| sweater | sweater, jumper, cardigan, turtleneck, pullover, knitwear | Sweaters, Knitwear, `/sweaters` | "Knit" alone is unsafe: "knit shirt", "Knit Boxers" and "Knit Dresses" were all seen. "Sweater Shirt" (Faherty, P28) is a shirt. "Sweater Hoodie" (Taylor Stitch) is a sweater. "Down Sweater Jacket" (P41) is insulated. "CashSoft" (Gap) is not cashmere. |
| sweatshirt | hoodie, sweatshirt, sweatpants, jogger | Sweatshirts & Hoodies, `/sweatshirts` | "Cashmere jogger" is knitwear. "Jogger" can also be denim or technical, so use the fabric noun. |
| tee | t-shirt, tee, tank, henley, polo | Tees, T-Shirts, `/t-shirts` | "Jersey" is a fabric word, as in "Jersey Boxer Briefs". "Tee dress" is a dress. In the UK, "vest" means undershirt. |
| shirt | shirt, button-down, oxford, flannel, overshirt | Shirts, Dress Shirts, `/dress-shirts` | "Shirt dress" is a dress. "Dress shirt" is a shirt. A shirt-jacket is a shirt unless it is wool or lined, in which case it is a coat. |
| dress_skirt | dress, skirt, blouse, jumpsuit | Dresses, Skirts | "Dress pants", "dress socks" and "dress shoes" are not dresses. "Swim skirt" is swimwear. |
| jeans | jeans, jean, denim jacket, trucker | Jeans, Denim, `/jeans` | The Gap corduroy pants (P34) had a **Jeans** breadcrumb. "5-pocket pant" is often not denim. |
| trousers | pants, trousers, chinos, khakis, shorts | Pants, Pants & Chinos, `/pants` | "Pants" means underwear in the UK. Sweatpants, rain pants, lounge pants and yoga pants belong elsewhere (longest match wins). |
| tailoring | suit, blazer, sport coat, dress pants | Suits, Blazers, `/suits` | "Chore blazer" is unstructured but is still graded as a blazer. "Swimsuit" must not match "suit". |
| coat | coat, overcoat, topcoat, peacoat, trench, jacket | Coats & Jackets, Outerwear | "Jacket" is the weakest keyword. Puffer, rain, denim and suit phrases override it. |
| insulated | puffer, down jacket, down vest, parka, gilet | Outerwear | "Fleece parka" is not insulated. |
| technical_shell | rain jacket, shell, windbreaker, anorak | Outerwear | "Shell" is also a composition label ("Shell: 100% nylon"), so match it in the **title only**. |
| performance_top / _bottom | tops: running tee, base layer, fleece jacket, golf polo · bottoms: leggings, running shorts, sports bra, athletic skort | Activewear, Sportswear, `/activewear` | "Tights" can mean hosiery. Quarter-zips are decided by fiber: cashmere/merino → sweater, poly fleece → performance, cotton terry → sweatshirt. |
| underwear | boxer briefs, briefs, bra, trunks, undershirt | Underwear, Intimates | "Trunks" can be swim trunks. A sports bra is performance. |
| sleepwear | pajamas, robe, nightgown, lounge pants | Sleepwear, Lounge | Some brands use "Lounge" as a catch-all category (Negative files beanies and socks under it). |
| socks / dress_socks | sock(s) · dress sock, trouser sock, over-the-calf | Socks, Accessories | J.Crew files socks under **Accessories**, so don't exclude on breadcrumb alone. |
| swimwear | swimsuit, bikini, swim trunks, board shorts, rash guard | Swim, Swimwear | Some cover-ups and sarongs are resortwear, not swimwear. |

### Disambiguation rules

1. **The last garment noun in the title wins.** "Shirt dress" → dress, "sweater vest" → sweater, "puffer vest" → insulated, "dress shirt" → shirt. This rule decided correctly in every observed trap above except "sweater hoodie", which needs rule 4.
2. **Match the longest phrase first.** "Swim trunks", "rain pants", "sweatpants", "sports bra", "base layer" and "dress shirt" are matched as units before "trunks", "pants", "bra" or "shirt".
3. **Fabric words are modifiers, never categories:** knit, jersey, fleece, denim, flannel, terry, cashmere, merino (`_global.fabricModifiers`).
4. **Fiber breaks ties** for ambiguous nouns (quarter-zip, cardigan, jogger, hoodie). Mostly wool, cashmere or alpaca → sweater. Cotton terry → sweatshirt. Polyester fleece or poly/elastane → performance.
5. **Locale.** On UK sites "pants" and "vest" mean underwear, "jumper" means sweater, and "trainers" are shoes (`_global.localeRules`).
6. **Signal weights:** title head noun > URL category path > JSON-LD BreadcrumbList > JSON-LD `category` (Shopify leaf) > Shopify `product_type` and tags. Confidence is **low** when the top two signals disagree, or when only fabric words matched. Low confidence shows a "check category" prompt, as the PRD specifies.
7. **Non-apparel exclusion is phrase-aware.** Exclude shoe, bag, hat and similar products. Keep "boot-cut jeans", "slipper socks", "tie-front dress" and "cap sleeve" (`nonApparelPhraseExceptions`). Kotn, Naadam, Andie and Gap all sell home goods or fragrance under the same product-page URL pattern as clothing.

---

## 5. Multi-part garments: which part carries the grade

Both US and EU law require linings and fill to be disclosed separately ([FTC](https://www.ftc.gov/business-guidance/resources/threading-your-way-through-labeling-requirements-under-textile-wool-acts), [Reg. 1007/2011 Art. 11](https://www.legislation.gov.uk/eur/2011/1007/article/11)), so multi-part text is common. Observed formats ([notes §6](notes/taxonomy-and-detection.md)):
- Label first: `Shell: 100% Nylon; Lining: 100% Polyester`
- Label after: `… 100% recycled nylon lining.`
- Fiber before percentage: `Wool 100%`
- Separators: `+` and `/`
- Face/back: `100% wool face with 30% merino, 70% cotton interior`. This one sums to 200% if read naively (P20).

| Garment | Graded part | Other parts |
|---|---|---|
| Sweaters, tees, sweatshirts, underwear, swim | body / main / face | Rib, trim, hood lining, gusset and liner are ignored. Rib is often a poly/elastane blend and shouldn't drag the grade down. |
| Jeans, trousers | main fabric | Pocketing is ignored. |
| Coats, tailoring | shell | Lining adds +3 if it is ≥50% cupro, silk, viscose or wool. Polyester lining is entry-level ([Bonne Gueule](https://bonnegueule.fr/en/blogs/medias/doublure-vetement-synthetique-artificiel-pourquoi-qualite)), but a good shell is still worth buying with one, so there is no penalty. |
| Dresses, skirts | shell | Lining is shown, not scored. |
| Puffers, insulated | **fill** | The shell is shown, not scored. If no fill is listed, the badge shows "?". |
| Shells | not graded | n/a |

**Rule when no part is labelled:** grade the first composition on the page. If the parts sum to about 200% or 300%, split them by part label. If that fails, mark the result low confidence.
