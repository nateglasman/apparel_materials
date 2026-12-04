# Fiber matrix

This file rates each fiber in each category as **premium**, **standard**, **acceptable** or **red flag**. Each cell has a one-line reason and a source. The machine-readable version is `fiberRatings` in [`data/categories.json`](data/categories.json).

**How to read a cell:**
- **Allowance.** "ignore ≤N%" means up to N% of that fiber is a functional allowance. It is removed and the rest of the composition is rescaled to 100%.
- **Cap.** "max N%" means anything above N% scores as a red flag.
- **Unsourced cells.** **Judgment** marks a cell where no reliable source was found. It is a design choice that you should review.

**Points per rating** (rubric step 1):

| Rating | Points |
|---|---|
| Premium | 85 (raw-cost tier ≤3: merino, alpaca, mohair, linen), 95 (tier 4: cashmere, silk, camel), 100 (tier 5: vicuña, guanaco, qiviut) |
| Standard | 75 |
| Acceptable | 50 |
| Red flag | 15 |

Luxury fibers below 10% are **token** and score as standard. Between 10% and 30% they get partial credit.

---

## Overview grid

Abbreviations:
- **P** = premium, **S** = standard, **A** = acceptable, **R** = red flag
- **A≤20** = acceptable up to 20%, with anything above scored R
- **i5** = first 5% ignored
- **·** = not listed, so the category default applies (acceptable)
- **n/g** = category not graded

> **v1.1:** the `performance` column below now applies to `performance_top`. `performance_bottom` is identical except merino is **standard**, and it has the ✓ Right fiber verdict. `dress_socks` and triacetate have their own sections below.

| Fiber | sweater | sweatshirt | tee | shirt | dress_skirt | jeans | trousers | tailoring | coat | performance | underwear | sleepwear | socks | swimwear |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| cotton | S | S | S | S | S | S | S | S | S | A≤30 | S | S | A | A |
| linen | S | S | P | P | P | S | P | P | S | · | S | P | · | A |
| hemp | S | S | S | S | S | S | S | S | S | · | · | · | · | · |
| wool | S | S | S | S | S | · | P | S | S | S | · | S | S | · |
| merino | P | P | P | P | P | · | P | P | P | P | P | P | P | · |
| cashmere | P | P | P | P | P | · | · | P | P | A | P | P | P | · |
| alpaca / camel / mohair / yak | P | · | · | · | · | · | · | P | P | · | · | · | P (alpaca) | · |
| silk | P | · | P | P | P | · | · | P | · | A | P | P | A | · |
| viscose / rayon / bamboo | **R** | A | A | A | S | A≤20 | A | A | A≤10 | A | A | A | A | A |
| modal | A | A | A | A | S | A≤25 | A | A | · | A | S | S | A | · |
| lyocell | A | A | A | S | S | A≤25 | S | A | · | A | S | S | A | · |
| cupro | A | · | A | S | S | · | · | A | · | · | · | S | · | · |
| acetate / triacetate | R | · | · | · | A | · | · | R | · | · | · | · | · | · |
| polyester | **R** | A≤20 | A≤40 | A≤35 | A | A≤10 | A≤35 | A≤20 | A≤30 | **S** | A | A≤30 | **S** | **S** |
| nylon / polyamide | A≤20 | A≤10 | A≤20 | A≤10 | A | A≤5 | A≤35 | A≤10 | A≤20 | **S** | S | A≤20 | **S≤50** | **S** |
| acrylic | **R** | R | R | R | R | · | R | R | R | A | R | R | **S** | · |
| elastane / spandex | A, i3 | A, i5 | A, i5 | A, i3 | A, i5 | A, i5, ≤10 | A, i3, ≤10 | A, i3, ≤8 | A, i3 | **S** | S | A, i5 | **S≤10** | **S** |
| T400 / elastomultiester | · | · | · | · | · | A, i5, ≤10 | A, i3, ≤10 | · | · | · | · | · | · | · |
| polypropylene | · | · | · | · | · | · | · | · | · | S | · | · | S | · |

**Applies everywhere:**
- Up to 5% metallic and up to 5% "other fibers" are ignored.
- Leather and feathers are shown but never scored.

**Puffers (`insulated`) are graded on fill, not fiber:**

| Fill | Score |
|---|---|
| Down ≥800 fill power | 100 |
| Down 700–799 | 90 |
| Down 600–699 | 80 |
| Down 500–599 | 65 |
| Down <500 | 55 |
| Down, fill power not stated | 60 |
| Down share below 70% | 45 |
| Branded synthetic (PrimaLoft, Thinsulate, Coreloft…) | 65 |
| Generic polyester fill | 45 |
| Wool fill | 70 |

**Rain shells (`technical_shell`) are not graded.**

---

## The same fiber changes rating by category

This is why the PRD's per-category matrix is the right design and a global fiber tier is not ([category-norms §0](notes/category-norms.md)).

| Fiber | Rating by category | Why |
|---|---|---|
| Polyester | Red flag in sweaters. Capped in tees, coats and tailoring. Standard in performance wear, socks and swim. | Cost-cutting where a natural fiber is the point. Functional where wicking, durability or chlorine resistance is the point. |
| Acrylic | Red flag in sweaters. Standard in socks. | It pills fast in knits ([FIT via Science Friday](https://www.sciencefriday.com/segments/sweater-bad-quality-science/)). In socks it produces fewer blisters than cotton ([AAPSM](https://www.aapsm.org/socks-and-your-feet.html)). |
| Cotton | Standard almost everywhere. Capped at 30% in performance wear. Only acceptable in socks and swim. | It holds sweat and water ([De Sousa 2014](https://read.qxmd.com/read/24768089/the-effects-of-a-moisture-wicking-fabric-shirt-on-the-physiological-and-perceptual-responses-during-acute-exercise-in-the-heat), [AAPSM](https://www.aapsm.org/socks-and-your-feet.html)). |
| Nylon | Capped at 5–20% in most categories. Standard up to 50% in socks. | It reinforces wear zones in socks ([Darn Tough](https://darntough.com/blogs/the-alternate-stitch/why-not-100-percent-merino-wool-socks)). |
| Viscose | Red flag in sweaters. Standard in dresses and blouses. | It is weak wet and pills against nylon anchors in knits. In wovens its silk-like drape is the reason to use it ([OSU Extension](https://www.apparelsearch.com/Education/Ohio_State_Clothing_Education/rayon_multi-faceted_fiber.htm)). |

---

## Per-category cells

### sweater

| Fiber | Rating | Reason | Source |
|---|---|---|---|
| cashmere, vicuña, guanaco, qiviut, camel, yak | premium | Fine, warm, expensive. Cheap cashmere still pills, which the micron bonus only partly offsets. | [Put This On](https://putthison.com/?p=35277); legal cashmere ≤19 µm ([15 USC 68b](https://www.law.cornell.edu/uscode/text/15/68b)) |
| merino, alpaca, mohair, angora | premium | Merino and lambswool "better value than cheap cashmere" | [Put This On](https://putthison.com/?p=35277) |
| silk | premium | Luxury blend fiber. Judgment: no sweater-specific source | [UGA](https://site.extension.uga.edu/textiles/textile-basics/understand-your-fibers) |
| wool (unspecified) | standard | May be coarse (28 µm ≈ $4/kg) and prickles above ~22 µm | [AWI price guide](https://www.wool.com/market-intelligence/weekly-price-reports/20252026/week-52-june-2026/), [CSIRO](https://www.woolwise.com/wp-content/uploads/2017/05/04.2-Comfortable-next-to-skin-wool-Notes.pdf) |
| cotton, linen, hemp | standard | Washable, but cotton "lacks crimp" and loses shape | [Put This On](https://putthison.com/?p=35277) |
| nylon | acceptable, max 20% | Sources disagree: durability (brands) vs cost-cutting (MFA). The 20% cap is **judgment** | [MFA guide](https://malefashionadvice.substack.com/p/guide-to-wool-sweaters) |
| elastane | acceptable, ignore ≤3% | Stretch at cuffs and rib | [16 CFR 303.3](https://www.law.cornell.edu/cfr/text/16/303.3) (functional) |
| modal, lyocell, cupro | acceptable | Soft, but cellulosics were mid-to-low on durability | [Morris 2025](https://eprints.whiterose.ac.uk/id/eprint/229192/1/120_Morris-Measuring%2BPhysical%2BGarment%2BDurability_a.pdf) |
| viscose | red flag | Weak when wet. Viscose/nylon "soft knits" are a cost choice. **Judgment**: no sweater-specific test found | [OSU Extension](https://www.apparelsearch.com/Education/Ohio_State_Clothing_Education/rayon_multi-faceted_fiber.htm) |
| acrylic, polyester, modacrylic | red flag | Hydrophobic, static, pill fast. A cheap wool substitute | [FIT via Science Friday](https://www.sciencefriday.com/segments/sweater-bad-quality-science/), [Defector](https://defector.com/how-to-buy-a-sweater-that-doesnt-suck) |

### sweatshirt

| Fiber | Rating | Reason | Source |
|---|---|---|---|
| cotton, hemp, linen | standard | Mid and top tiers are ≥90% cotton | [Heddels](https://www.heddels.com/?p=135624) |
| merino, cashmere | premium | Luxury sweats. **Judgment** | — |
| polyester | acceptable, max 20% | Entry tier blends up to 50/50. ≤20% is common in mid-tier fleece | [Heddels](https://www.heddels.com/?p=135624) |
| nylon | acceptable, max 10% | **Judgment** | — |
| elastane | acceptable, ignore ≤5% | Rib stretch | functional |
| modal, lyocell, viscose | acceptable | **Judgment** | — |
| acrylic | red flag | Pills. **Judgment** for this category | [UGA](https://site.extension.uga.edu/textiles/textile-basics/understand-your-fibers) |

### tee

| Fiber | Rating | Reason | Source |
|---|---|---|---|
| cotton | standard | Comfort baseline. Quality varies hugely (all-cotton tees ranked 4th–47th of 47) | [Morris 2025](https://eprints.whiterose.ac.uk/id/eprint/229192/1/120_Morris-Measuring%2BPhysical%2BGarment%2BDurability_a.pdf) |
| linen, silk, merino, cashmere | premium | Higher-cost fibers. **Judgment**: no tee-specific source | fiber costs in [notes/fibers.md](notes/fibers.md) |
| polyester | acceptable, max 40% | 60/40 to 75/25 blends ranked in the top 11 for durability | [Morris 2025](https://eprints.whiterose.ac.uk/id/eprint/229192/1/120_Morris-Measuring%2BPhysical%2BGarment%2BDurability_a.pdf) |
| modal, lyocell, viscose, cupro | acceptable (not premium) | Soft, but ranked 27th–41st of 47 for durability | same |
| elastane | acceptable, ignore ≤5% | 95/5 tees ranked mid-pack | same |
| nylon | acceptable, max 20% | **Judgment** | — |
| acrylic | red flag | **Judgment** | — |

### shirt

| Fiber | Rating | Reason | Source |
|---|---|---|---|
| cotton | standard | Baseline. Two-ply and Supima earn bonuses instead | [Proper Cloth](https://propercloth.com/reference/thread-count-ply) |
| linen, silk, merino, cashmere | premium | Higher-cost fibers. **Judgment** for this category | — |
| lyocell, cupro | standard | Strong cellulosics, washable | [OSU Extension](https://www.apparelsearch.com/Education/Ohio_State_Clothing_Education/rayon_multi-faceted_fiber.htm) |
| modal, viscose | acceptable | Lower wet strength | same |
| polyester | acceptable, max 35% | Easy-care poly-cotton. The 35% cap is **judgment** | — |
| elastane | acceptable, ignore ≤3% | Stretch shirting | functional |
| nylon | acceptable, max 10% | **Judgment** | — |
| acrylic | red flag | **Judgment** | — |
| *non-iron finish* | shown, not scored | Resin finish lowers tear strength | [Ho & Kan 2022](https://ira.lib.polyu.edu.hk/bitstream/10397/105339/1/coatings-12-01791-v2.pdf) |

### dress_skirt

| Fiber | Rating | Reason | Source |
|---|---|---|---|
| silk, linen, cashmere, merino | premium | Higher-cost fibers. **Judgment** (only brand blogs found for silk) | — |
| cotton, wool, hemp | standard | Baseline wovens | — |
| viscose, modal, lyocell, cupro | standard | Drape is the reason to use them. Modal and lyocell are washable | [OSU Extension](https://www.apparelsearch.com/Education/Ohio_State_Clothing_Education/rayon_multi-faceted_fiber.htm) |
| acetate | acceptable | Silky but abrades | [UGA](https://site.extension.uga.edu/textiles/textile-basics/understand-your-fibers) |
| triacetate | standard (v1.1) | Resists wrinkles and heat better than acetate; used for travel crepes | [UGA](https://site.extension.uga.edu/textiles/textile-basics/understand-your-fibers) |
| polyester, nylon | acceptable | The weave (chiffon, crepe) matters more. No source says when polyester is worse | [category-norms §5](notes/category-norms.md) |
| elastane | acceptable, ignore ≤5% | Stretch | functional |
| acrylic | red flag | **Judgment** | — |

### jeans

| Fiber | Rating | Reason | Source |
|---|---|---|---|
| cotton, hemp, linen | standard | Baseline | [Heddels](https://www.heddels.com/?p=34761) |
| elastane | acceptable, ignore ≤5%, max 10% | 1–2% comfort stretch, up to 10% high-stretch, at every quality level | [Heddels](https://www.heddels.com/?p=34761) |
| T400 / elastomultiester | same as elastane | A polyester fiber designed for stretch recovery | [Lycra](https://www.lycra.com/en/business/search-technologies/lycra-t400-fiber) |
| polyester | acceptable, max 10% | ≤10% is often a recovery fiber. Higher shares are tied to bagging complaints | [Heddels](https://www.heddels.com/?p=34761), [Cotton Inc](https://lifestylemonitor.cottoninc.com/wp-content/uploads/2013/07/Consumers_on_Apparel_Issues_Denim-Jeans.pdf) (trade body) |
| nylon | acceptable, max 5% | **Judgment** | — |
| lyocell, modal, viscose | acceptable, max 20–25% | Softness. The caps are **judgment** | [Cotton Inc](https://lifestylemonitor.cottoninc.com/wp-content/uploads/2013/07/Consumers_on_Apparel_Issues_Denim-Jeans.pdf) |
| *selvedge, oz weight* | no bonus | Selvedge is a loom type. Weight is a trade-off | [Heddels](https://www.heddels.com/?p=10478) |

### trousers

| Fiber | Rating | Reason | Source |
|---|---|---|---|
| cotton, hemp | standard | Baseline twill | **Judgment**: no chino guide could be opened |
| linen, wool, merino | premium | Higher-cost fibers | fiber costs |
| lyocell | standard; modal and viscose acceptable | Wet strength | [OSU Extension](https://www.apparelsearch.com/Education/Ohio_State_Clothing_Education/rayon_multi-faceted_fiber.htm) |
| polyester, nylon | acceptable, max 35% | "Performance chinos" are poly/nylon blends. The cap is **judgment** | — |
| elastane, T400 | acceptable, ignore ≤3%, max 10% | 98/2 is the market norm | brand listings (unverified) |
| acrylic | red flag | **Judgment** | — |

### tailoring

| Fiber | Rating | Reason | Source |
|---|---|---|---|
| wool | standard | The industry baseline for suiting. Super 100s+ earns +5 | [Proper Cloth](https://propercloth.com/reference/wool-suiting-fabric-basics/), [IWTO Super S](https://www.law.cornell.edu/uscode/text/15/68b) |
| merino, cashmere, vicuña, camel, alpaca, mohair, silk, linen | premium | Functional and seasonal blends | [Proper Cloth](https://propercloth.com/reference/wool-suiting-fabric-basics/) (brand) |
| cotton, hemp | standard | Summer suits and corduroy sport coats | **Judgment** |
| viscose, lyocell, cupro, modal | acceptable | Common in women's stretch suiting. No source calls viscose a red flag in this category | **Judgment** |
| polyester | acceptable, max 20% | Retailer consensus says poly-heavy suits are a cost choice. The threshold is **judgment** | — |
| nylon | acceptable, max 10% | **Judgment** | — |
| elastane | acceptable, ignore ≤3%, max 8% | Stretch wool is allowed under IWTO Super S rules | [IWTO code](https://www.ftc.gov/sites/default/files/filings/initiatives/418/130610woolcodepractice.pdf) |
| acetate, acrylic | red flag | Abrades. A cheap shell. **Judgment** | [UGA](https://site.extension.uga.edu/textiles/textile-basics/understand-your-fibers) |
| *lining* | +3 if ≥50% cupro, silk, viscose or wool | Cupro > viscose > polyester | [Bonne Gueule](https://bonnegueule.fr/en/blogs/medias/doublure-vetement-synthetique-artificiel-pourquoi-qualite) |

### coat

| Fiber | Rating | Reason | Source |
|---|---|---|---|
| wool | standard | 100% wool (Melton, boiled) is warmer. "Most cost-effective coats are made from blended fabrics" | [Highsnobiety](https://www.highsnobiety.com/p/overcoat-buyers-guide/) |
| cashmere, camel, alpaca, vicuña, guanaco, yak, mohair, merino | premium | Wool/cashmere blends are more durable than pure cashmere | [Enzo Custom](https://enzocustom.com/journal/the-best-materials-for-overcoats) (brand) |
| cotton, linen, hemp | standard | Trench and chore coats | **Judgment** |
| polyester | acceptable, max 30% | **Design choice.** No reliable source gives a minimum wool % for coats. This sets the line at about 70% non-polyester | [category-norms §15](notes/category-norms.md) |
| nylon | acceptable, max 20% | **Judgment** | — |
| viscose | acceptable, max 10% | **Judgment** | — |
| acrylic, modacrylic | red flag | Cheap wool substitute | [UGA](https://site.extension.uga.edu/textiles/textile-basics/understand-your-fibers) |
| *lining* | +3 if ≥50% cupro, silk, viscose or wool | As in tailoring | [Bonne Gueule](https://bonnegueule.fr/en/blogs/medias/doublure-vetement-synthetique-artificiel-pourquoi-qualite) |

### insulated (fill)

| Fill | Score | Reason | Source |
|---|---|---|---|
| Down ≥800 / 700–799 / 600–699 / 500–599 / <500 fill power | 100 / 90 / 80 / 65 / 55 | 550 fill needs 40–50% more down than 800 for the same loft | [IDFL](https://idfl.com/?p=457), [Wikipedia: Fill power](https://en.wikipedia.org/wiki/Fill_power) |
| Down, fill power not stated | 60 | No disclosure means no credit (Good On You pattern) | [law-and-scoring §5](notes/law-and-scoring.md) |
| Down share <70% (e.g. 50/50 down/feather) | 45 | Feather-heavy. The 70% line follows the old FTC "down" threshold | [FTC 1998](https://www.ftc.gov/sites/default/files/documents/federal_register_notices/guides-feather-and-down-products-industry-16-cfr-part-253/980820guidesforthefeather.pdf) |
| Branded synthetic (PrimaLoft, Thinsulate…) | 65 | Works wet, cheaper, shorter life | [OutdoorGearLab](https://www.outdoorgearlab.com/topics/clothing-mens/best-down-jacket-men/buying-advice) |
| Generic polyester fill | 45 | No disclosed spec. **Judgment** | — |
| Wool fill | 70 | **Judgment** | — |

### performance_top

Tops, base layers, performance polos, technical fleece.

| Fiber | Rating | Reason | Source |
|---|---|---|---|
| polyester, nylon, polypropylene | standard | Lower sweat retention and core temperature than cotton in heat | [De Sousa 2014](https://read.qxmd.com/read/24768089/the-effects-of-a-moisture-wicking-fabric-shirt-on-the-physiological-and-perceptual-responses-during-acute-exercise-in-the-heat) |
| elastane | standard (no cap) | Required for compression. Leggings run 20–36%. **No source** for a cap | — |
| merino | premium | Odor resistance. Polyester enriches odor bacteria | [Callewaert 2014](https://www.eurekalert.org/news-releases/763552), [OutdoorGearLab](https://www.outdoorgearlab.com/topics/clothing-mens/best-base-layer-men/buying-advice) |
| wool | standard | **Judgment** | — |
| silk | acceptable | Light, but not odor-resistant or durable | [OutdoorGearLab](https://www.outdoorgearlab.com/topics/clothing-mens/best-base-layer-men/buying-advice) |
| lyocell, modal, viscose, cashmere | acceptable | Tencel did well in one wear trial. **Judgment** for the rest | [Özkan 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10492855/) |
| cotton | acceptable, max 30% | Highest sweat retention. Fine in yoga/lounge blends | [Özkan 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10492855/) |
| acrylic | acceptable | **Judgment** | — |

### performance_bottom

Shorts, leggings, tights, track pants, athletic skorts, sports bras. Same cells as `performance_top` with two differences:

| Fiber | Rating | Reason | Source |
|---|---|---|---|
| merino | **standard** (not premium) | The odor evidence is from shirts. Merino is rare in compression wear and loses stretch | **Judgment** on top of [Callewaert 2014](https://www.eurekalert.org/news-releases/763552) |
| polyester, nylon, elastane, polypropylene | standard, plus **✓ Right fiber** at ≥85% | No independent evidence separates nylon from polyester, or branded fabrics from generic ones, in shorts and leggings | **No reliable source found** for any difference |

### underwear

| Fiber | Rating | Reason | Source |
|---|---|---|---|
| cotton | standard | Baseline | **Judgment**: Wirecutter could not be fetched |
| modal, lyocell | standard (not premium) | Washable high-wet-modulus rayon. Mid-low durability in the tee test | [OSU Extension](https://www.apparelsearch.com/Education/Ohio_State_Clothing_Education/rayon_multi-faceted_fiber.htm), [Morris 2025](https://eprints.whiterose.ac.uk/id/eprint/229192/1/120_Morris-Measuring%2BPhysical%2BGarment%2BDurability_a.pdf) |
| merino, silk, cashmere | premium | Odor (merino). Cost | [Callewaert 2014](https://www.eurekalert.org/news-releases/763552) |
| nylon, elastane | standard | Microfiber and lace are made of these | **Judgment** |
| polyester, viscose | acceptable | **Judgment** | — |
| acrylic | red flag | **Judgment** | — |

### sleepwear

| Fiber | Rating | Reason | Source |
|---|---|---|---|
| silk, cashmere, merino, linen | premium | Higher-cost fibers | **Judgment**: no category source |
| cotton, modal, lyocell, cupro, wool | standard | Baseline | **Judgment** |
| viscose | acceptable | Shrinks, weak when wet | [OSU Extension](https://www.apparelsearch.com/Education/Ohio_State_Clothing_Education/rayon_multi-faceted_fiber.htm) |
| polyester | acceptable, max 30% | Polyester "satin" imitating silk. **Judgment** | — |
| nylon | acceptable, max 20% | **Judgment** | — |
| elastane | acceptable, ignore ≤5% | Waistbands | functional |
| acrylic | red flag | **Judgment** | — |

### socks

| Fiber | Rating | Reason | Source |
|---|---|---|---|
| merino, cashmere, alpaca | premium | Warm when wet, odor-resistant. Needs nylon to last | [Darn Tough](https://darntough.com/blogs/the-alternate-stitch/why-not-100-percent-merino-wool-socks) (brand, with warranty data) |
| wool | standard | Coarser | — |
| nylon | standard, max 50% | Reinforces wear zones. 36–45% is normal | [Darn Tough](https://darntough.com/blogs/the-alternate-stitch/why-not-100-percent-merino-wool-socks) |
| elastane | standard, max 10% | 3–7% for fit | same |
| polyester, acrylic, polypropylene | standard | Fewer and smaller blisters than cotton (double-blind runner study) | [AAPSM](https://www.aapsm.org/socks-and-your-feet.html) |
| cotton | acceptable | Holds 3× the moisture of acrylic and stays damp 10× longer. Common in dress socks | [AAPSM](https://www.aapsm.org/socks-and-your-feet.html) |
| silk, modal, viscose, lyocell | acceptable | **Judgment** | — |

### dress_socks (v1.1)

| Fiber | Rating | Reason | Source |
|---|---|---|---|
| merino, cashmere, silk | premium | Higher-cost fibers | **Judgment** |
| cotton, wool | standard | Cotton is the normal dress-sock fiber. The blister evidence against cotton is from running | **Judgment**; [AAPSM](https://www.aapsm.org/socks-and-your-feet.html) is athletic-only |
| nylon | standard, max 30% | Reinforcement | **Judgment** |
| elastane | standard, max 10% | Fit | **Judgment** |
| polyester, acrylic, modal, viscose, lyocell | acceptable | **Judgment** | — |

### swimwear

| Fiber | Rating | Reason | Source |
|---|---|---|---|
| nylon | standard | Premium swim mills use nylon/elastane (Carvico Vita: 78% PA / 22% EA) | [Carvico](https://www.carvico.com/en/fabrics/vita/) (mill) |
| polyester / PBT | standard (+5 for "chlorine resistant"/PBT) | PBT is "not hurt by chlorinated water" | [AgonSwim](https://cf.agonswim.com/fabrics/fabricInformationGuide.cfm) (brand) |
| elastane | standard | 18–22% is normal. It degrades in chlorine | same |
| cotton, viscose, linen | acceptable | Slow-drying. **Judgment**: no source rates them as a red flag | — |

---

## Quality keywords: bonus or not

| Keyword | Bonus | Why | Source |
|---|---|---|---|
| Supima | +5 (cotton ≥50%) | Licensed, forensically tested | [Oritain](https://www.oritain.com/verified/verified-partners/supima/) |
| Sea Island | +5 (shirts) | ELS cotton with a licensed mark. Same treatment as Supima. **Judgment** | — |
| Two-ply / 2-ply | +3 (shirts) | "Generally superior" | [Proper Cloth](https://propercloth.com/reference/thread-count-ply) |
| Super 100s–250s | +5 (tailoring, wool ≥80%) | Legally defined fiber diameter | [15 USC 68b](https://www.law.cornell.edu/uscode/text/15/68b) |
| Extra-fine / superfine merino | +3 (merino ≥50%) | Real, but with no single definition | [notes/fibers.md §3](notes/fibers.md) |
| Stated micron (≤16.5 cashmere, ≤18.5 merino) | +5 | A measured claim, the best within-fiber quality signal on a page | [Gentleman's Gazette](https://www.gentlemansgazette.com/cashmere-explained/) |
| Heavyweight tee (≥200 gsm / ≥6 oz) | +3 | Heavier cotton tees tested more durable (r = 0.44) | [Morris 2025](https://eprints.whiterose.ac.uk/id/eprint/229192/1/120_Morris-Measuring%2BPhysical%2BGarment%2BDurability_a.pdf) |
| Heavyweight sweats (≥350 gsm / loopwheel) | +3 | Top-tier marker | [Heddels](https://www.heddels.com/?p=135624) |
| Chlorine resistant / PBT (swim) | +5 | Functional advantage | [AgonSwim](https://cf.agonswim.com/fabrics/fabricInformationGuide.cfm) |
| Pima, Egyptian, Giza | **0** | 83% of "100% Pima" and about 90% of "Egyptian cotton" items failed tests | [Textile World](https://www.textileworld.com/textile-world/knitting-apparel/2017/04/5-surprising-facts-about-supima-cotton/), [Down To Earth](https://www.downtoearth.org.in/economy/cotton-imposters-55660) |
| Grade A cashmere | **0** | No standard exists | [CCMI](https://cashmere.org/definition-cashmere-wool.php) |
| Mulberry silk, 6A silk | **0** | Cannot be verified on a page | [notes/fibers.md §3](notes/fibers.md) |
| Selvedge, denim oz | **0** | Loom type, and a trade-off | [Heddels](https://www.heddels.com/?p=10478) |
| Knit gauge | **0** | Fineness of knit, not of fiber | [Gentleman's Gazette](https://www.gentlemansgazette.com/cashmere-explained/) |
| Organic, recycled, RDS, EcoVero | **0** | Sustainability claims, out of scope | PRD non-goals |
