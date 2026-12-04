# Price research: US retail price ranges by category and tier

Collected 2026-12-03. All prices USD, **full (non-sale) list price**. When a Shopify store showed a `compare_at_price` above the selling price, the compare-at price is the list price and the selling price goes in the Sale column. Multipacks are converted to a per-unit price (pack size is noted).

Stream owner: price-band research for `price-bands.json` (PRD Phase 0, section C).

## 1. Published tier definitions (what "mass / mid / premium / luxury" means)

| Source (opened) | What it says | How we use it |
|---|---|---|
| Apparel Search, "Apparel Industry Price Point Definitions" https://www.apparelsearch.com/terms/a/apparel_industry_price_point_definitions.html | An 8-step trade ladder: Budget/Mass (Old Navy, H&M, Forever 21) < Moderate (Levi's, Gap, Lands' End) < Contemporary (fashion-forward, "more of a look than a price point") < Better < Bridge (designers' secondary lines, e.g. Lauren, DKNY) < Designer (Gucci, Prada) < Couture. It gives **no dollar figures** except for couture. | Our 4 tiers collapse it: **mass** = budget/mass; **mid** = moderate + "better"; **premium** = contemporary + bridge ("advanced contemporary": Theory, Vince, A.P.C., FRAME, James Perse, Nili Lotan); **luxury** = designer. |
| The Robin Report, "Will Luxury Bow to Masstige?" https://therobinreport.com/will-luxury-bow-to-masstige/ | Masstige = "relatively inexpensive goods that are marketed as luxurious or prestigious"; example price points: Ralph Lauren logo polo $110 vs. luxury handbag $11,000+. No formal bands. | Confirms masstige/accessible-luxury sits at our mid/premium boundary (a $110 polo is mid-to-premium in our bands). |
| Wikipedia, "Masstige" https://en.wikipedia.org/wiki/Masstige (seen in search results only, not opened) | Masstige fills the gap "between mid-market and super premium". | Context only. |
| McKinsey & BoF, *State of Fashion* (2025/2026/2027) and McKinsey "Measuring the fashion world" (2018) | Search results show McKinsey uses the segment labels **luxury, affordable luxury, premium, mid-market, value, discount**. I could **not open** the PDFs (network timeouts), so I could not verify a dollar or price-index definition. | Label vocabulary only. **NO RELIABLE SOURCE FOUND** for McKinsey dollar thresholds. |
| Euromonitor | Search results show Euromonitor reports apparel "sales by value segment: mass, mid and high" but the cut-offs are in paid Passport docs. | **NO RELIABLE SOURCE FOUND** for thresholds. |

**Takeaway:** no public source publishes dollar bands per apparel category. Industry tiers are defined by *brand positioning*, not price. So the bands below are **empirical**: I assigned each retailer to a tier by its positioning (and checked that against its observed prices), then derived per-category boundaries from the price clusters.

## 2. Retailers sampled and tier assignment

| Tier | Retailers (how sampled) |
|---|---|
| Mass | Target own brands: Goodfellow & Co, A New Day, Universal Thread, Wild Fable, All In Motion, Auden, Shade & Shore, plus Haggar H26 and Cuddl Duds sold at Target (WebFetch of target.com search pages); Forever 21, Windsor, Champion, Dickies (Shopify JSON); Princess Polly, Petal & Pup (Shopify JSON; fast-fashion DTC, **upper mass**); Fresh Clean Threads, True Classic (Shopify JSON; DTC basics, **upper mass**); American Eagle (WebFetch; mass/mid border) |
| Mid | Everlane, Madewell (WebFetch), Quince (WebFetch; value pricing on luxury fibers), Marine Layer, UNTUCKit, Outdoor Voices, Beyond Yoga, Girlfriend Collective, Cotopaxi, Mack Weldon, SAXX, Knix, Andie, Frankies Bikinis, Lake Pajamas, Ridge Merino, Rhoback, Allbirds, Darn Tough, Unbound Merino, Goodlife, Ten Thousand, Stance, Outerknown (Shopify JSON except where noted) |
| Premium | Club Monaco, Taylor Stitch, Alex Mill, Naadam, Velvet by Graham & Spencer, Reigning Champ, Woolx, Eberjey, Lunya, Solid & Striped, Jenni Kayne, Cuyana, AGOLDE, Citizens of Humanity, FRAME, James Perse, A.P.C., 3sixteen, Nili Lotan (Shopify JSON); Buck Mason (WebFetch); Arc'teryx (curl of category page, embedded JSON) |
| Luxury | The Row, Khaite, Gabriela Hearst, Proenza Schouler, Amiri, Bode, Stoffa (Shopify JSON, all USD) |

Excluded because the store prices in a non-USD currency: Toteme (SEK), Lemaire (EUR), Kotn (CAD), Sunspel and Orlebar Brown and Drake's (GBP), Ami Paris and Officine Générale (EUR), Canada Goose (CAD).

Blocked or unreadable (tried, no data): Uniqlo (no response), H&M (403), Zara (403), Old Navy and Gap and Banana Republic (product grid is client-rendered; 0 items), Amazon (503), Walmart (captcha), Kohl's (403), JCPenney (timeout), Mango (403), Levi's (403), Lululemon (no response), Abercrombie (error page), J.Crew (product grid not in page text), Theory (403/410), Vince, Reiss, COS, Aritzia, Sézane, Todd Snyder (403), Patagonia (JSON endpoint returned HTML; page shell only), Loro Piana (timeout), Brunello Cucinelli, Zegna, Moncler, Max Mara (403), Mytheresa, Nordstrom, Saks, Neiman Marcus, Bergdorf, Farfetch, SSENSE, FWRD, Mr Porter (403 / empty / timeout), Ralph Lauren (redirect).

## 3. Proposed bands (USD, full list price, per unit)

Boundary method: for each category I took a "central" price per tier (the median of per-retailer median prices, using only retailers with 2+ items in that category; Target's typical price was added to the mass tier), then set each boundary at the **geometric mean of the two adjacent tier centres**, rounded to a round number. Geometric (not arithmetic) midpoints because apparel prices are roughly log-distributed: a $40 tee and a $400 tee are as far apart as $400 and $4,000.

| Category | Mass | Mid | Premium | Luxury | Tier centres used (mass/mid/prem/lux) | Confidence |
|---|---|---|---|---|---|---|
| T-shirts & tanks (casual) | [5, 35] | [35, 75] | [75, 220] | [220, null] | 22 / 58 / 98 / 490 | High |
| Performance tees | [5, 40] | [40, 70] | [70, 130] | [130, null] | 25 / 68 / 75 / 210 | **Low** (few premium/luxury points) |
| Polos | [10, 50] | [50, 120] | [120, 380] | [380, null] | 27 / 88 / 168 / 850 | Medium-high |
| Dress shirts / button-ups | [15, 75] | [75, 160] | [160, 370] | [370, null] | 45 / 118 / 228 / 595 | Medium (title keyword can't separate dress vs casual button-ups) |
| Casual shirts & blouses | [10, 80] | [80, 160] | [160, 360] | [360, null] | 45 / 138 / 188 / 690 | Medium |
| Sweaters, all fibers | [15, 80] | [80, 170] | [170, 430] | [430, null] | 45 / 148 / 198 / 950 | Medium (fiber mix distorts; see split) |
| Sweaters, cotton / wool / merino / blends | [15, 70] | [70, 160] | [160, 430] | [430, null] | derived from all-fiber, cashmere excluded | Medium |
| Sweaters, cashmere (≥ ~70% cashmere) | [30, 100] | [100, 230] | [230, 550] | [550, null] | 55 / 178 / 298 / 995 | Medium-high |
| Sweatshirts, hoodies, sweatpants | [10, 70] | [70, 160] | [160, 450] | [450, null] | 45 / 110 / 225 / 890 | High |
| Jeans | [15, 85] | [85, 200] | [200, 410] | [410, null] | 50 / 148 / 258 / 640 | High |
| Chinos & casual trousers | [15, 70] | [70, 160] | [160, 440] | [440, null] | 40 / 128 / 198 / ~1000 | Medium |
| Tailored / wool dress trousers | [20, 70] | [70, 210] | [210, 500] | [500, null] | 35 / 148 / 298 / 850 | Medium (fiber not verified per item) |
| Shorts | [10, 50] | [50, 110] | [110, 340] | [340, null] | 30 / 78 / 150 / 750 | High |
| Leggings, joggers, activewear bottoms | [10, 55] | [55, 130] | [130, 360] | [360, null] | 32 / 98 / 182 / ~700 | Medium (luxury = 2 retailers) |
| Base layers | [10, 40] | [40, 110] | [110, 200]* | [200, null]* | 22 / 80 / 138 / — | **Low**; *luxury NO RELIABLE SOURCE, 200 is a placeholder |
| Suits (jacket + trouser, summed if sold as separates) | [80, 300]* | [300, 700]* | [700, 2000]* | [2000, null]* | see notes | **Low**: tailoring brands blocked |
| Blazers / sport coats | [25, 120] | [120, 310] | [310, 950] | [950, null] | 60 / 248 / 385 / 2290 | Medium |
| Wool / tailored coats | [40, 130] | [130, 380] | [380, 1350] | [1350, null] | 65 / 268 / 550 / 3195 | Medium-high |
| Rain shells & technical jackets | [20, 85] | [85, 240] | [240, 600] | [600, null] | 50 / 150 / 400 / 975 | Medium; see note on Arc'teryx |
| Puffers & insulated jackets | [25, 110] | [110, 340] | [340, 900] | [900, null] | 55 / 230 / 495 / 1600 | Medium (no Moncler/Canada Goose USD data) |
| Dresses | [15, 70] | [70, 170] | [170, 600] | [600, null] | 45 / 104 / 268 / 1290 | High |
| Skirts | [10, 65] | [65, 180] | [180, 500] | [500, null] | 38 / 118 / 265 / 990 | High |
| Underwear (per pair/piece) | [2, 13] | [13, 40] | [40, 90]* | [90, null]* | 5 / 36 / 50 / — | Medium for mass/mid; *luxury NO RELIABLE SOURCE |
| Socks (per pair) | [1, 6] | [6, 20] | [20, 45] | [45, null] | 2 / 18 / 28 / 80 | Medium |
| Pajamas & loungewear (per set; single pieces ~60%) | [10, 55] | [55, 120] | [120, 310] | [310, null] | 30 / 98 / 158 / 600 | Medium-low |
| Swimwear (per piece: one-piece, single bikini top or bottom, trunks) | [10, 50] | [50, 100] | [100, 220] | [220, null] | 30 / 90 / 120 / 400 | **Low** (mid and premium overlap) |

Draft `price-bands.json` excerpt:

```json
{
  "tee":            { "mass": [5, 35],   "mid": [35, 75],   "premium": [75, 220],   "luxury": [220, null] },
  "sweater":        { "mass": [15, 70],  "mid": [70, 160],  "premium": [160, 430],  "luxury": [430, null] },
  "sweater_cashmere": { "mass": [30, 100], "mid": [100, 230], "premium": [230, 550], "luxury": [550, null] },
  "jeans":          { "mass": [15, 85],  "mid": [85, 200],  "premium": [200, 410],  "luxury": [410, null] },
  "wool_coat":      { "mass": [40, 130], "mid": [130, 380], "premium": [380, 1350], "luxury": [1350, null] },
  "puffer":         { "mass": [25, 110], "mid": [110, 340], "premium": [340, 900],  "luxury": [900, null] },
  "rain_shell":     { "mass": [20, 85],  "mid": [85, 240],  "premium": [240, 600],  "luxury": [600, null] },
  "dress":          { "mass": [15, 70],  "mid": [70, 170],  "premium": [170, 600],  "luxury": [600, null] }
}
```

## 4. Method notes and caveats

1. **How the data was collected.**
   - *Shopify JSON* (`/products.json?limit=250&page=N`, up to 6 pages per store) for 56 USD stores. This gives every product's title, product_type, first-variant price and compare_at_price. I checked each store's currency (`Shopify.currency` on a product page) and dropped non-USD stores.
   - Products were bucketed into categories by **keyword regex on the title** (falling back to product_type). Accessories, shoes, bras, bags and similar were excluded by keyword. The script lives in the scratchpad and is not part of the repo. Keyword bucketing is noisy: some items land in the wrong bucket (examples I found: swim trunks titled "Trunk" landing in underwear, joggers landing in leggings, a "Sock" that may be a silk sock-boot at $850 at Gabriela Hearst). Because I use **per-retailer medians**, a few misfiled items rarely move the result, but single-item cells (n = 1) should not be trusted.
   - *WebFetch* of category/search pages for Target, American Eagle, Quince, Madewell and Buck Mason, and *curl* of Arc'teryx category pages (prices embedded as JSON).
2. **Tier is assigned per retailer, not per product.** A premium brand's $58 tee counts as a premium data point. That is deliberate: the bands should say what each tier *charges*, and the grade then asks whether the fiber justifies the price. It also explains the overlaps: premium tees run $50–$220, mid tees $25–$110.
3. **The mass tier is under-sampled at the cheap end.** Uniqlo, H&M, Zara, Old Navy, Gap and Amazon Essentials all blocked automated access. Target is the main true-mass anchor; Forever 21 and Windsor help for womenswear. The DTC "mass" stores (Princess Polly, Petal & Pup, True Classic, Fresh Clean Threads) price about 1.5–2× Target, so I treated them as **upper mass**. The mass upper bounds might be slightly high; the lower bounds are set by Target and Forever 21.
4. **Luxury is under-sampled for heritage houses.** Loro Piana, Brunello Cucinelli, Zegna, Moncler, Max Mara and Ralph Lauren Purple Label were all blocked, as were the multi-brand luxury sites. Luxury data comes from The Row, Khaite, Gabriela Hearst, Proenza Schouler, Amiri, Bode and Stoffa. Their medians are in the same range one would expect for the heritage houses, but I have **not verified** that. Only the luxury **lower** bound matters for banding, and the bounds sit well below those brands' medians.
5. **Per-unit pricing is tricky** for: socks and underwear (Target sells 5–10 packs for $10–$20, about $1.50–$4 a unit); tees (Goodfellow 4-pack $20 = $5/tee; True Classic 3-packs and 6-packs); polos (True Classic 6-pack); jeans and sweaters (True Classic sells 3-packs); pajamas (set vs single piece); swimwear (bikini top and bottom sold separately, so one piece is about half an outfit). The extension must parse "N-pack", "3pk", "pack of N" and divide. Swimwear and pajamas should declare whether bands are per piece or per set; I propose **per set for pajamas, per piece for swimwear**.
6. **Fiber drives price strongly enough that one band per category misleads** in these cases:
   - **Sweaters**: cashmere is roughly 1.5–2× the same tier's wool or cotton sweater. Examples: Quince cotton crew $49.90 vs cashmere crew $59.90 (Quince prices cashmere unusually low), Club Monaco merino turtleneck $129.50 vs cashmere turtleneck $259, Madewell wool crew $128 vs cashmere hoodie $198, Buck Mason cotton crew $178–188 vs cashmere $268. A $250 cashmere crew is a *mid-to-premium* price, but a $250 cotton sweater is *premium*. **Recommendation:** band per **category + fiber family** for knitwear (at least cashmere vs everything else), and possibly for silk dresses/blouses (Quince 100% silk slip dress $114.90 vs ponte dress $60).
   - **Base layers**: merino ($80–$175) vs synthetic or cotton thermal ($17–$40). The mass and mid tiers are mostly a fiber split. Band per fiber or accept the overlap.
   - **Outerwear**: shell fabric and fill (down vs synthetic, Gore-Tex vs generic waterproof) drive price. Arc'teryx Gore-Tex shells run $400–$900 and are technical, not fashion, so the Alpha SV ($900) lands in "luxury" by price. A technical vs fashion sub-split would help.
   - **Underwear/socks**: merino and cashmere socks ($20–$85) vs cotton or synthetic ($1.50–$18).
7. **Sale prices.** Shopify `compare_at_price` was used as list price when higher. Many premium stores had **deep markdowns** in December 2026 (Club Monaco sells most items 20–50% under list). The extension grades the **current selling price**, so sale prices fall into a lower band. That is arguably right for "value for the price paid", but it means a list-price band sees a $298 sweater on sale at $129 as "mid". Note this in the README.
8. **Overlap is real.** Every category has 20–40% overlap between adjacent tiers' interquartile ranges. The bands are not tier *labels* for brands; they say where a price sits.

## 5. Raw data

### 5a. Hand-collected data points (WebFetch / curl), 2026-12-03

| Category | Tier | Retailer | Product | List price | Sale | URL |
|---|---|---|---|---|---|---|
| sweater | mass | Target (Goodfellow) | Men's Soft Knit Wool Blend Crewneck Sweater | $30.00 |  | https://www.target.com/s?searchTerm=goodfellow+sweater |
| sweater | mass | Target (Goodfellow) | Men's Long Sleeve Cotton Textured Crewneck | $40.00 |  | https://www.target.com/s?searchTerm=goodfellow+sweater |
| sweater | mass | Target (Goodfellow) | Men's Heavy Weight Nep Crewneck Sweater | $30.00 |  | https://www.target.com/s?searchTerm=goodfellow+sweater |
| sweater | mass | Target (Goodfellow) | Men's Long Sleeve Fair Isle Holiday Sweater | $45.00 |  | https://www.target.com/s?searchTerm=goodfellow+sweater |
| sweater | mass | Target (A New Day) | Women's V-Neck Pullover Sweater | $30.00 |  | https://www.target.com/s?searchTerm=a+new+day+women+sweater |
| sweater | mass | Target (A New Day) | Women's Essential Mini Cotton Rollneck | $38.00 |  | https://www.target.com/s?searchTerm=a+new+day+women+sweater |
| sweater | mass | Target (A New Day) | Women's Crewneck Pullover Sweater | $25.00 |  | https://www.target.com/s?searchTerm=a+new+day+women+sweater |
| sweater_cashmere | mass | Target (A New Day) | Women's Cashmere Crewneck Pullover Sweater | $45.00 |  | https://www.target.com/s?searchTerm=a+new+day+women+sweater |
| sweater_cashmere | mass | Target (A New Day) | Women's Cashmere Long Sleeve Crewneck Cardigan | $45.00 |  | https://www.target.com/s?searchTerm=a+new+day+women+sweater |
| sweater_cashmere | mid | Quince | Moss Mongolian Cashmere Crewneck Sweater | $59.90 |  | https://www.quince.com/men/sweaters |
| sweater_cashmere | mid | Quince | Brown Mongolian Cashmere Fisherman Crewneck | $99.90 |  | https://www.quince.com/men/sweaters |
| sweater_cashmere | mid | Quince | True Navy Mongolian Cashmere Classic Cable Crewneck | $109.90 |  | https://www.quince.com/men/sweaters |
| sweater_cashmere | mid | Quince | Heather Grey Mongolian Cashmere Fisherman Full Zip | $149.90 |  | https://www.quince.com/men/sweaters |
| sweater | mid | Quince | Navy 100% Organic Cotton Crewneck Sweater | $49.90 |  | https://www.quince.com/men/sweaters |
| sweater | mid | Quince | Riviera Navy Australian Merino Wool Cable Crewneck | $82.00 |  | https://www.quince.com/men/sweaters |
| sweater | mid | Quince | Warm Heather Grey 100% Yak Wool Crewneck | $62.00 |  | https://www.quince.com/men/sweaters |
| sweater | mid | Madewell | Relaxed Crewneck Sweater in 100% Wool | $128 |  | https://www.madewell.com/womens/clothing/sweaters |
| sweater | mid | Madewell | The Arden Crewneck Sweater in 100% Cotton | $98 |  | https://www.madewell.com/womens/clothing/sweaters |
| sweater | mid | Madewell | Oversized Turtleneck in 100% Wool | $158 |  | https://www.madewell.com/womens/clothing/sweaters |
| sweater | mid | Madewell | The Casey Crewneck Sweater in Merino-Silk Blend | $138 |  | https://www.madewell.com/womens/clothing/sweaters |
| sweater_cashmere | mid | Madewell | Drawstring Hoodie in 100% Cashmere | $198 |  | https://www.madewell.com/womens/clothing/sweaters |
| sweater | premium | Buck Mason | Seafarer Cotton Rib Crew | $188 |  | https://www.buckmason.com/collections/mens-sweaters |
| sweater | premium | Buck Mason | Seastack Wool Tweed Crew | $268 |  | https://www.buckmason.com/collections/mens-sweaters |
| sweater | premium | Buck Mason | Loft-Lite Merino Guernsey Roll Neck | $228 |  | https://www.buckmason.com/collections/mens-sweaters |
| sweater | premium | Buck Mason | Shaggy Alpaca Saddle Crew | $268 |  | https://www.buckmason.com/collections/mens-sweaters |
| sweater_cashmere | premium | Buck Mason | California Cashmere Turtleneck | $268 |  | https://www.buckmason.com/collections/mens-sweaters |
| sweater_cashmere | premium | Buck Mason | California Cashmere Polo | $268 |  | https://www.buckmason.com/collections/mens-sweaters |
| sweatshirt_hoodie | mass | American Eagle | AE 24/7 Hoodie | $69.95 | $34.97 | https://www.ae.com/us/en/c/men/tops/sweaters-cardigans/cat1100009 |
| sweatshirt_hoodie | mass | American Eagle | AE 24/7 Boxy Quarter-Zip Sweatshirt | $49.95 | $34.96 | https://www.ae.com/us/en/c/men/tops/sweaters-cardigans/cat1100009 |
| perf_tee | mass | American Eagle | AE Standard Fit 24/7 Training T-Shirt | $19.95 | $13.96 | https://www.ae.com/us/en/c/men/tops/sweaters-cardigans/cat1100009 |
| perf_tee | mass | American Eagle | AE 24/7 Standard Fit Active T-Shirt | $24.95 | $17.46 | https://www.ae.com/us/en/c/men/tops/sweaters-cardigans/cat1100009 |
| tee | mass | Target (Goodfellow) | Men's Every Wear Short Sleeve 100% Cotton T-Shirt | $10.00 |  | https://www.target.com/s?searchTerm=goodfellow+t-shirt |
| tee | mass | Target (Goodfellow) | Men's Short Sleeve 4pk Crewneck T-Shirt (4-pack; $5.00/unit) | $20.00 |  | https://www.target.com/s?searchTerm=goodfellow+t-shirt |
| tee | mass | Target (Goodfellow) | Men's Vintage Short Sleeve Pocket T-Shirt | $15.00 |  | https://www.target.com/s?searchTerm=goodfellow+t-shirt |
| tee | mass | Target (A New Day) | Women's Short Sleeve Perfect T-Shirt | $8.00 |  | https://www.target.com/s?searchTerm=a+new+day+blouse |
| tee | mass | Target (A New Day) | Women's Long Sleeve Featherweight T-Shirt | $15.00 |  | https://www.target.com/s?searchTerm=a+new+day+blouse |
| polo | mass | Target (Goodfellow) | Men's Every Wear Polo Shirt | $15.00 |  | https://www.target.com/s?searchTerm=goodfellow+t-shirt |
| polo | mass | Target (Goodfellow) | Men's Short Sleeve Re-Styled Polo | $25.00 |  | https://www.target.com/s?searchTerm=goodfellow+t-shirt |
| shirt_blouse | mass | Target (Goodfellow) | Men's Vintage Mid-Weight Long Sleeve Flannel Shirt | $25.00 |  | https://www.target.com/s?searchTerm=goodfellow+t-shirt |
| dress_shirt | mass | Target (Goodfellow) | Men's Every Wear Long Sleeve Oxford Button-Down | $30.00 |  | https://www.target.com/s?searchTerm=goodfellow+t-shirt |
| dress_shirt | mass | Target (Goodfellow) | Men's Performance Long Sleeve Button-Down Dress Shirt | $35.00 |  | https://www.target.com/s?searchTerm=goodfellow+t-shirt |
| shirt_blouse | mass | Target (Goodfellow) | Men's Long Sleeve Woven Button-Down Shirt | $45.00 |  | https://www.target.com/s?searchTerm=goodfellow+t-shirt |
| shirt_blouse | mass | Target (A New Day) | Women's Short Sleeve Button-Down Blouse | $30.00 |  | https://www.target.com/s?searchTerm=a+new+day+blouse |
| shirt_blouse | mass | Target (A New Day) | Women's Balloon Long Sleeve Crinkle Chiffon Blouse | $36.00 |  | https://www.target.com/s?searchTerm=a+new+day+blouse |
| shirt_blouse | mass | Target (A New Day) | Women's Shell Satin Tank Top | $25.00 |  | https://www.target.com/s?searchTerm=a+new+day+blouse |
| underwear | mass | Target (Goodfellow) | Men's Boxer Briefs 5pk ($4.00/pair) | $20.00 |  | https://www.target.com/s?searchTerm=goodfellow+t-shirt |
| underwear | mass | Target (Goodfellow) | Men's Knit Boxers 5pk ($4.00/pair) | $20.00 |  | https://www.target.com/s?searchTerm=goodfellow+t-shirt |
| underwear | mass | Target (Hanes) | Men's Moisture-Wicking Crewneck Undershirt 10pk ($3.00/unit) | $30.00 | $24.00 | https://www.target.com/s?searchTerm=goodfellow+t-shirt |
| socks | mass | Target (Goodfellow) | Men's Odor Resistant Socks 6pk ($1.67/pair) | $10.00 |  | https://www.target.com/s?searchTerm=goodfellow+t-shirt |
| socks | mass | Target (Goodfellow) | Men's Odor Resistant Crew Socks 10pk ($1.50/pair) | $15.00 |  | https://www.target.com/s?searchTerm=goodfellow+t-shirt |
| jeans | mass | Target (Goodfellow) | Men's Straight Fit Jeans | $28.00 |  | https://www.target.com/s?searchTerm=goodfellow+jeans |
| jeans | mass | Target (Goodfellow) | Men's Slim Straight Fit Jeans | $35.00 |  | https://www.target.com/s?searchTerm=goodfellow+jeans |
| jeans | mass | Target (Goodfellow) | Men's Vintage Straight Fit Jeans | $45.00 |  | https://www.target.com/s?searchTerm=goodfellow+jeans |
| jeans | mass | Target (Universal Thread) | Women's High-Rise Vintage Straight Jeans | $38.00 |  | https://www.target.com/s?searchTerm=goodfellow+jeans |
| jeans | mass | Target (Universal Thread) | Women's High-Rise Wide Leg Jeans | $28.00 |  | https://www.target.com/s?searchTerm=goodfellow+jeans |
| jeans | mass | Target (Wrangler) | Men's Relaxed Fit Straight Jeans | $29.99 |  | https://www.target.com/s?searchTerm=goodfellow+jeans |
| jeans | mid | Madewell | The '90s Jean | $148 |  | https://www.madewell.com/womens/clothing/jeans |
| jeans | mid | Madewell | The Perfect Vintage Wide-Leg Jean | $148 |  | https://www.madewell.com/womens/clothing/jeans |
| jeans | mid | Madewell | The Straight Jean in Super Stretch Denim | $148 |  | https://www.madewell.com/womens/clothing/jeans |
| jeans | mid | Madewell | The Barrel-Leg Jean | $148 |  | https://www.madewell.com/womens/clothing/jeans |
| chinos_pants | mass | Target (Goodfellow) | Men's Every Wear Slim Fit Chino Pants | $35.00 |  | https://www.target.com/s?searchTerm=goodfellow+dress+pants |
| chinos_pants | mass | Target (Goodfellow) | Men's Straight Leg Corduroy Five Pocket Pants | $40.00 |  | https://www.target.com/s?searchTerm=goodfellow+dress+pants |
| wool_trouser | mass | Target (Haggar H26) | Men's Stretch Slim Fit Dress Pants | $34.99 |  | https://www.target.com/s?searchTerm=goodfellow+dress+pants |
| wool_trouser | mass | Target (Haggar H26) | Men's Tailored Fit Stretch Suit Pants | $39.99 |  | https://www.target.com/s?searchTerm=goodfellow+dress+pants |
| suit | mass | Target (Haggar H26) | Men's Tailored Fit Stretch Suit Jacket (+ $39.99 pants = $129.98 suit) | $89.99 |  | https://www.target.com/s?searchTerm=goodfellow+blazer+suit |
| blazer | mass | Target (Haggar H26) | Men's Slim Fit Sport Coat | $89.99 |  | https://www.target.com/s?searchTerm=goodfellow+blazer+suit |
| blazer | mass | Target (A New Day) | Women's Long Sleeve Blazer | $50.00 |  | https://www.target.com/s?searchTerm=goodfellow+blazer+suit |
| blazer | mass | Target (A New Day) | Women's Collarless Blazer | $45.00 |  | https://www.target.com/s?searchTerm=goodfellow+blazer+suit |
| blazer | mid | Madewell | The Mercer Relaxed Blazer | $248 | $148.80 (code) | https://www.madewell.com/womens/clothing/jackets-coats |
| wool_coat | mass | Target (Goodfellow) | Men's Double Breasted Overcoat | $75.00 |  | https://www.target.com/s?searchTerm=puffer+jacket+goodfellow |
| wool_coat | mass | Target (A New Day) | Women's Faux Wool Trench Coat | $65.00 |  | https://www.target.com/s?searchTerm=women+wool+coat |
| wool_coat | mass | Target (Universal Thread) | Women's Plaid A-Line Coat | $65.00 |  | https://www.target.com/s?searchTerm=women+wool+coat |
| wool_coat | mass | Target (A New Day) | Women's Faux Wool Short Coat | $55.00 |  | https://www.target.com/s?searchTerm=women+wool+coat |
| wool_coat | mass | Target (KBB by Kahlana) | Women's 'The Maxi Coat' | $95.00 |  | https://www.target.com/s?searchTerm=women+wool+coat |
| puffer | mass | Target (Goodfellow) | Men's Packable Puffer Jacket | $45.00 |  | https://www.target.com/s?searchTerm=puffer+jacket+goodfellow |
| puffer | mass | Target (All In Motion) | Men's Midweight Puffer Jacket | $50.00 |  | https://www.target.com/s?searchTerm=puffer+jacket+goodfellow |
| puffer | mass | Target (All In Motion) | Men's Heavy Puffer Jacket | $65.00 |  | https://www.target.com/s?searchTerm=puffer+jacket+goodfellow |
| puffer | mass | Target (All In Motion) | Women's Puffer Jacket | $50.00 |  | https://www.target.com/s?searchTerm=puffer+jacket+goodfellow |
| puffer | mass | Target (Wild Fable) | Women's Puffer Jacket | $45.00 |  | https://www.target.com/s?searchTerm=puffer+jacket+goodfellow |
| puffer | mid | Madewell | Funnel-Neck Puffer Coat | $248 | $148.80 (code) | https://www.madewell.com/womens/clothing/jackets-coats |
| rain_shell | mass | Target (All In Motion) | Men's Waterproof Rain Coat | $60.00 |  | https://www.target.com/s?searchTerm=all+in+motion+rain+jacket |
| rain_shell | mass | Target (Goodfellow) | Men's Hooded Rain Coat | $35.00 |  | https://www.target.com/s?searchTerm=goodfellow+blazer+suit |
| rain_shell | mass | Target (All In Motion) | Men's Soft Shell Jacket | $60.00 |  | https://www.target.com/s?searchTerm=all+in+motion+rain+jacket |
| dress | mass | Target (A New Day) | Women's Mini Bodycon Dress | $35.00 |  | https://www.target.com/s?searchTerm=a+new+day+dress |
| dress | mass | Target (A New Day) | Women's Balloon Elbow Sleeve Mini A-Line Dress | $40.00 |  | https://www.target.com/s?searchTerm=a+new+day+dress |
| dress | mass | Target (A New Day) | Women's Long Sleeve Smocked Waist Midi Dress | $46.00 |  | https://www.target.com/s?searchTerm=a+new+day+dress |
| dress | mass | Target (A New Day) | Women's Faux Suede Drop Waist Midi Dress | $52.00 |  | https://www.target.com/s?searchTerm=a+new+day+dress |
| dress | mass | Target (A New Day) | Women's Long Sleeve Tie-Waist Midi Dress | $40.00 | $34.00 | https://www.target.com/s?searchTerm=a+new+day+dress |
| dress | mid | Quince | Heather Charcoal Mongolian Cashmere Wide-Rib Midi Dress | $149.90 |  | https://www.quince.com/women/dresses |
| dress | mid | Quince | Stratus Blue 100% Washable Silk Maxi Slip Dress | $114.90 |  | https://www.quince.com/women/dresses |
| dress | mid | Quince | Espresso Ultra-Stretch Ponte Split Neck Mini Dress | $60.00 |  | https://www.quince.com/women/dresses |
| dress | mid | Quince | Evergreen 100% Silk Jersey Midi Wrap Dress | $149.90 |  | https://www.quince.com/women/dresses |
| skirt | mass | Target (A New Day) | Women's Midi Circle Skirt | $35.00 |  | https://www.target.com/s?searchTerm=a+new+day+skirt |
| skirt | mass | Target (A New Day) | Women's Faux Leather Midi Wrap Skirt | $45.00 |  | https://www.target.com/s?searchTerm=a+new+day+skirt |
| skirt | mass | Target (A New Day) | Women's Midi Sweater Skirt | $32.00 |  | https://www.target.com/s?searchTerm=a+new+day+skirt |
| skirt | mass | Target (A New Day) | Women's Satin Wrap Midi Skirt | $35.00 | $24.50 | https://www.target.com/s?searchTerm=a+new+day+skirt |
| skirt | mid | Quince | Black 100% Washable Silk Maxi Skirt | $80.00 |  | https://www.quince.com/women/dresses |
| skirt | mid | Quince | Coffee Bean Brown Australian Merino Wool Midi Skirt | $80.00 |  | https://www.quince.com/women/dresses |
| skirt | mid | Quince | True Black Pleated Matte Midi Skirt | $60.00 |  | https://www.quince.com/women/dresses |
| leggings | mass | Target (All In Motion) | Women's Everyday Soft Ultra High-Rise Leggings | $30.00 |  | https://www.target.com/s?searchTerm=all+in+motion+leggings |
| leggings | mass | Target (All In Motion) | Women's Super Flex Ultra High-Rise 7/8 Scrunch Leggings | $35.00 |  | https://www.target.com/s?searchTerm=all+in+motion+leggings |
| leggings | mass | Target (All In Motion) | Women's Everyday Soft Ultra High-Rise Core Capri | $25.00 |  | https://www.target.com/s?searchTerm=all+in+motion+leggings |
| leggings | mass | Target (All In Motion) | Women's Super Plush High-Rise Winter Leggings | $35.00 |  | https://www.target.com/s?searchTerm=all+in+motion+leggings |
| sweatshirt_hoodie | mass | Target (Goodfellow) | Men's Every Wear Fleece Hooded Sweatshirt | $25.00 |  | https://www.target.com/s?searchTerm=goodfellow+hoodie |
| sweatshirt_hoodie | mass | Target (Goodfellow) | Men's Fleece Lined Full Zip Hoodie | $35.00 |  | https://www.target.com/s?searchTerm=goodfellow+hoodie |
| sweatshirt_hoodie | mass | Target (Goodfellow) | Men's Every Wear Fleece Crewneck Pullover Sweatshirt | $20.00 |  | https://www.target.com/s?searchTerm=goodfellow+hoodie |
| sweatshirt_hoodie | mass | Target (Champion) | Men's Fleece Hoodie | $40.00 |  | https://www.target.com/s?searchTerm=goodfellow+hoodie |
| perf_tee | mass | Target (All In Motion) | Men's Short Sleeve Performance T-Shirt | $15.00 |  | https://www.target.com/s?searchTerm=all+in+motion+men+performance+t-shirt |
| perf_tee | mass | Target (All In Motion) | Men's Long Sleeve Performance T-Shirt | $20.00 |  | https://www.target.com/s?searchTerm=all+in+motion+men+performance+t-shirt |
| perf_tee | mass | Target (All In Motion) | Men's Elevated Run T-Shirt | $30.00 |  | https://www.target.com/s?searchTerm=all+in+motion+men+performance+t-shirt |
| perf_tee | mass | Target (All In Motion) | Men's Short Sleeve Seamless T-Shirt | $22.00 |  | https://www.target.com/s?searchTerm=all+in+motion+men+performance+t-shirt |
| shorts | mass | Target (All In Motion) | Men's Soft Stretch Shorts 7in | $25.00 | $13.75 (some) | https://www.target.com/s?searchTerm=all+in+motion+men+performance+t-shirt |
| shorts | mass | Target (Goodfellow) | Men's 7in Ultra Soft Fleece Shorts | $20.00 |  | https://www.target.com/s?searchTerm=goodfellow+t-shirt |
| swimwear | mass | Target (Shade & Shore) | Women's High Leg Cheeky Plunge One Piece | $35.00 |  | https://www.target.com/s?searchTerm=women+swimsuit+one+piece |
| swimwear | mass | Target (Shade & Shore) | Women's Pucker Striped Full Coverage One Piece | $45.00 |  | https://www.target.com/s?searchTerm=women+swimsuit+one+piece |
| swimwear | mass | Target (Shade & Shore) | Women's Scoop Neck Medium Coverage One Piece | $30.00 |  | https://www.target.com/s?searchTerm=women+swimsuit+one+piece |
| swimwear | mass | Target (Goodfellow) | Men's 7in Swim Trunks with Boxer Brief Liner | $35.00 | $29.75 | https://www.target.com/s?searchTerm=goodfellow+swim+trunks |
| swimwear | mass | Target (Goodfellow) | Men's 9in Board Shorts | $30.00 |  | https://www.target.com/s?searchTerm=goodfellow+swim+trunks |
| swimwear | mass | Target (Speedo) | Men's 9in Marina Swim Trunks | $35.00 | $29.75 | https://www.target.com/s?searchTerm=goodfellow+swim+trunks |
| pajamas | mass | Target (Auden) | Women's Cozy Ribbed Notch Collar LS Shirt and Pants PJ Set | $35.00 |  | https://www.target.com/s?searchTerm=stars+above+pajama+set |
| pajamas | mass | Target (Auden) | Women's Long Sleeve Cotton Poplin PJ Set | $35.00 |  | https://www.target.com/s?searchTerm=stars+above+pajama+set |
| pajamas | mass | Target (Auden) | Women's Luxury Satin Collared Top & Ruffle Pants PJ Set | $40.00 |  | https://www.target.com/s?searchTerm=stars+above+pajama+set |
| pajamas | mass | Target (Wondershop) | Women's Holiday Plaid Flannel Family Pajama Set | $35.00 |  | https://www.target.com/s?searchTerm=stars+above+pajama+set |
| base_layer | mass | Target (Cuddl Duds Warm Essentials) | Women's Active Thermal Crewneck Top | $21.99 |  | https://www.target.com/s?searchTerm=thermal+base+layer+top |
| base_layer | mass | Target (Hanes) | Women's Everyday Thermal Long Sleeve Top | $16.99 |  | https://www.target.com/s?searchTerm=thermal+base+layer+top |
| base_layer | mass | Target (Rocky) | Men's Thermal Fleece Lined Base Layer Top | $29.98 | $12.99 | https://www.target.com/s?searchTerm=thermal+base+layer+top |
| base_layer | premium | Arc'teryx | Rho LT Crew Neck Men's | $100 |  | https://arcteryx.com/us/en/c/mens/base-layer |
| base_layer | premium | Arc'teryx | Rho SV Zip Neck Men's | $140 |  | https://arcteryx.com/us/en/c/mens/base-layer |
| base_layer | premium | Arc'teryx | Satoro Merino Wool Crew Neck LS Men's | $120 |  | https://arcteryx.com/us/en/c/mens/base-layer |
| rain_shell | premium | Arc'teryx | Beta Jacket Men's | $400 | $320 | https://arcteryx.com/us/en/c/mens/shell-jackets |
| rain_shell | premium | Arc'teryx | Beta AR Jacket Men's | $650 | $455 | https://arcteryx.com/us/en/c/mens/shell-jackets |
| rain_shell | premium | Arc'teryx | Alpha SV Jacket Men's (price lands in luxury band) | $900 |  | https://arcteryx.com/us/en/c/mens/shell-jackets |
| rain_shell | premium | Arc'teryx | Gamma Jacket Men's (softshell) | $280 |  | https://arcteryx.com/us/en/c/mens/shell-jackets |
| rain_shell | premium | Arc'teryx | Beta SL Jacket Women's | $500 | $400 | https://arcteryx.com/us/en/c/womens/shell-jackets |
| rain_shell | premium | Arc'teryx | Norvan Jacket Women's | $450 |  | https://arcteryx.com/us/en/c/womens/shell-jackets |
| puffer | premium | Arc'teryx | Atom Hoody Men's (synthetic insulated) | $300 |  | https://arcteryx.com/us/en/c/mens/insulated-jackets |
| puffer | premium | Arc'teryx | Cerium Hoody Men's (down) | $400 |  | https://arcteryx.com/us/en/c/mens/insulated-jackets |
| puffer | premium | Arc'teryx | Therme Down Jacket Men's | $800 |  | https://arcteryx.com/us/en/c/mens/insulated-jackets |
| puffer | premium | Arc'teryx | Macai Down Jacket Men's | $1,100 |  | https://arcteryx.com/us/en/c/mens/insulated-jackets |
| puffer | premium | Arc'teryx | Patera Parka Women's | $800 |  | https://arcteryx.com/us/en/c/womens/insulated-jackets |
| puffer | premium | Arc'teryx | Liatris Down Parka Women's | $1,000 |  | https://arcteryx.com/us/en/c/womens/insulated-jackets |

### 5b. Shopify catalog data, one row per retailer × category (2026-12-03)

For each retailer and category, the row shows the **median-priced product** (by per-unit list price), the number of products bucketed into that category at that retailer (`n`), and the retailer's interquartile range (p25–p75) of list prices. `n` counts product listings, so colourways listed as separate products are counted separately. The URL is the median product's page. Rows with n = 1–2 are weak evidence, and the keyword bucketing is imperfect (see method note 1). Read a row as "this retailer's typical price for this category", not as a verified single garment.

Category keys: `tee`, `perf_tee`, `polo`, `dress_shirt` (button-up/oxford/poplin), `shirt_blouse`, `sweater` (non-cashmere title), `sweater_cashmere` (title mentions cashmere, including blends), `sweatshirt_hoodie` (includes sweatpants), `jeans`, `chinos_pants`, `wool_trouser` (title says "trouser" or wool pant; fiber not verified), `shorts`, `leggings` (includes joggers/tights), `base_layer` (thermal/base layer), `suit`, `blazer`, `wool_coat` (coat/overcoat/topcoat, excluding chore/rain/sherpa/leather), `rain_shell` (rain jacket/anorak/windbreaker/waterproof), `puffer` (puffer/down/insulated/parka), `dress`, `skirt`, `underwear`, `socks`, `pajamas` (incl. robes), `swimwear`.

| Category | Tier | Retailer | Median product | List price (per unit) | Sale | URL | n | Retailer p25–p75 |
|---|---|---|---|---|---|---|---|---|
| base_layer | mass | dickies.com | Women's Thermal Crewneck Shirt | $24.99 | $18.95 | https://www.dickies.com/products/womens-thermal-crewneck-shirt-dk0a85wqlhg | 2 | $24.99–$24.99 |
| base_layer | mass | forever21.com | Mineral Wash Layered Thermal Tee | $18.99 |  | https://www.forever21.com/products/01409748 | 1 | $18.99–$18.99 |
| base_layer | mass | freshcleantees.com | Charcoal Waffle Thermal | $39 |  | https://www.freshcleantees.com/products/charcoal-waffle-thermal | 21 | $39–$39 |
| base_layer | mid | cotopaxi.com | Debajo Seamless Baselayer Tight - Men's | $80 | $40 | https://www.cotopaxi.com/products/debajo-seamless-baselayer-tight-mens-1 | 6 | $80–$80 |
| base_layer | mid | everlane.com | Thermal Crew in Cozy Waffle / Heathered Oatmeal | $78 | $47 | https://www.everlane.com/products/mens-thermal-cozy-waffle-crew-heather-oatmeal | 3 | $78–$78 |
| base_layer | mid | frankiesbikinis.com | Emma Thermal Pant - Shadow Blue | $150 | $105 | https://www.frankiesbikinis.com/products/emma-thermal-pant-shadow-blue | 18 | $110–$150 |
| base_layer | mid | goodlifeclothing.com | LS Thermal Split-Hem Crew | $68 |  | https://www.goodlifeclothing.com/products/ls-thermal-split-hem-crew-navy | 9 | $68–$78 |
| base_layer | mid | outerknown.com | The Downtown Thermal | $98 |  | https://www.outerknown.com/products/the-downtown-thermal-oatmeal | 6 | $98–$118 |
| base_layer | mid | ridgemerino.com | Men's Aspect Midweight Merino Base Layer Crew Top | $90 |  | https://www.ridgemerino.com/products/mens-aspect-midweight-merino-wool-baselayer-long-sleeve-shirt | 29 | $80–$110 |
| base_layer | mid | stance.com | BOS THERMAL | $19.99 |  | https://www.stance.com/products/bos-thermal-multi | 1 | $19.99–$19.99 |
| base_layer | premium | alexmill.com | Austin Henley In Thermal Cotton | $98 |  | https://www.alexmill.com/products/austin-henley-in-thermal-cotton-in-off-white | 6 | $98–$98 |
| base_layer | premium | velvet-tees.com | TOLLIVER THERMAL CREW PULLOVER | $138 |  | https://www.velvet-tees.com/products/tolliver-brushed-thermal-crew-pullover | 6 | $108–$138 |
| base_layer | premium | woolx.com | Maddie Baselayer Top - Coastal Wildflower | $145 |  | https://www.woolx.com/products/ultra-warm-merino-wool-baselayer-maddie-top-for-women | 36 | $119–$174 |
| blazer | mass | forever21.com | Plunging Hooded Cropped Blazer | $24.99 |  | https://www.forever21.com/products/01336212 | 4 | $24.99–$39.99 |
| blazer | mass | petalandpup.com | Juliette Blazer - Red Plaid | $99 | $58.97 | https://www.petalandpup.com/products/juliette-blazer-red-plaid | 11 | $99–$99 |
| blazer | mass | windsorstore.com | Tailored Glamour Rhinestone Pinstripe Blazer | $89.9 |  | https://www.windsorstore.com/products/tailored-glamour-rhinestone-pinstripe-blazer-06202000159001 | 1 | $89.9–$89.9 |
| blazer | mid | everlane.com | The Oversized Blazer in Buttersmooth / Dark Heather Grey | $198 |  | https://www.everlane.com/products/f-owtr-ctn-blz-ov-char | 6 | $198–$198 |
| blazer | mid | mackweldon.com | ACE Blazer | $198 |  | https://www.mackweldon.com/products/ace-blazer | 1 | $198–$198 |
| blazer | mid | marinelayer.com | Hemp Blazer | $188 |  | https://www.marinelayer.com/products/hemp-blazer-1 | 6 | $188–$188 |
| blazer | mid | outerknown.com | Devin Blazer - Outerworn | $248 | $60 | https://www.outerknown.com/products/devin-blazer-resale-1 | 4 | $198–$498 |
| blazer | mid | unboundmerino.com | Men's Merino Travel Blazer | $495 |  | https://www.unboundmerino.com/products/mens-merino-travel-blazer | 2 | $495–$495 |
| blazer | mid | untuckit.com | Wool Blend Gilmore Sport Coat | $395 |  | https://www.untuckit.com/products/gilmore | 16 | $325–$395 |
| blazer | premium | 3sixteen.com | Work Blazer ~ Midnight Linen | $385 |  | https://www.3sixteen.com/products/work-blazer-midnight | 7 | $365–$430 |
| blazer | premium | alexmill.com | Mill Blazer In Corduroy | $295 |  | https://www.alexmill.com/products/mill-blazer-in-corduroy-in-dark-navy | 7 | $225–$295 |
| blazer | premium | apc-us.com | Leo blazer | $650 | $325 | https://www.apc-us.com/products/leo-blazer-cohoi-h03239_aag | 1 | $650–$650 |
| blazer | premium | clubmonaco.com | Deconstructed Pique Knit Blazer | $298 |  | https://www.clubmonaco.com/products/deconstructed-pique-knit-blazer-795102673-100 | 23 | $298–$328 |
| blazer | premium | cuyana.com | Silk Blazer | $398 |  | https://www.cuyana.com/products/silk-blazer | 7 | $348–$398 |
| blazer | premium | frame-store.com | Single Breasted Blazer | $998 | $598 | https://www.frame-store.com/products/single-breasted-blazer | 18 | $798–$1698 |
| blazer | premium | jamesperse.com | Double Breasted Cashmere Blazer - Stone | $850 |  | https://www.jamesperse.com/products/double-breasted-cashmere-blazer-stone-mrbc2096 | 11 | $695–$895 |
| blazer | premium | nililotan.com | DIANE BLAZER | $1450 |  | https://www.nililotan.com/products/diane-blazer-midnight | 27 | $1390–$1650 |
| blazer | premium | taylorstitch.com | The Riley Sportcoat in Dark Navy Corduroy | $238 |  | https://www.taylorstitch.com/products/riley-sportcoat-in-dark-navy-corduroy-2611 | 12 | $198–$358 |
| blazer | premium | velvet-tees.com | LENNY HEAVY LINEN BLAZER | $269 | $108 | https://www.velvet-tees.com/products/lenny-heavy-linen-blazer | 5 | $269–$368 |
| blazer | luxury | amiri.com | MA DOUBLE-BREASTED BLAZER - Alabaster | $2290 |  | https://www.amiri.com/products/ma-double-breasted-blazer-alabaster | 13 | $2190–$2490 |
| blazer | luxury | bodenewyork.com | Check Sport Coat | $2050 |  | https://www.bodenewyork.com/products/check-sport-coat | 1 | $2050–$2050 |
| blazer | luxury | gabrielahearst.com | Leiva Blazer in Camel Multi Wool Silk Houndstooth | $2990 |  | https://www.gabrielahearst.com/products/leiva-blazer-camel-multi-wool-silk-houndstooth | 58 | $2690–$3850 |
| chinos_pants | mass | champion.com | Lightweight Lounge Pants, Open Hem, C Logo - Big & Tall | $40 | $30 | https://www.champion.com/products/champion-lightweight-lounge-pants-open-hem-c-logo-big-and-tall-new-manhattan-mist-heather | 79 | $35–$50 |
| chinos_pants | mass | dickies.com | Men's EDS Essentials Natural Rise Drawstring Scrub Pant | $34.99 | $27.99 | https://www.dickies.com/products/dk-eds-essentials-mens-natural-rise-drawstring-pant-dk015-baps | 226 | $30.99–$44.99 |
| chinos_pants | mass | forever21.com | Corduroy Mid-Rise Flare Pants | $31.99 |  | https://www.forever21.com/products/01322976 | 67 | $22.99–$44.99 |
| chinos_pants | mass | freshcleantees.com | Stretch Tech Pant Essentials 4-Pack (4-pack; per unit) | $79 | $52.5 | https://www.freshcleantees.com/products/stretch-tech-pant-essentials-4-pack | 9 | $79–$79 |
| chinos_pants | mass | petalandpup.com | Amalia Pant - White Blue | $89 | $49.97 | https://www.petalandpup.com/products/amalia-pant-white-blue | 89 | $79–$99 |
| chinos_pants | mass | princesspolly.com | Loved Up Low Rise Baggy Pants Black Tall | $65 |  | https://us.princesspolly.com/products/loved-up-low-rise-baggy-pants-black-tall | 79 | $65–$69 |
| chinos_pants | mass | trueclassictees.com | Black & Khaki Slim Chino Pants 2-Pack (2-pack; per unit) | $64.99 | $27.5 | https://www.trueclassictees.com/products/black-khaki-slim-chino-pants-2-pack | 14 | $29.99–$64.99 |
| chinos_pants | mass | windsorstore.com | Utility Chic Drawstring Hem Cargo Capri Pants | $44.9 |  | https://www.windsorstore.com/products/utility-chic-drawstring-hem-cargo-capri-pants-06302000035038 | 46 | $36.9–$49.9 |
| chinos_pants | mid | andieswim.com | Womens Tracy Twill Pant - Stretch Cotton Twill - Bone | $118 | $71 | https://www.andieswim.com/products/womens-tracy-twill-pant-stretch-cotton-twill-bone | 30 | $78–$128 |
| chinos_pants | mid | beyondyoga.com | Faux Leather Pant | $128 | $57.98 | https://www.beyondyoga.com/products/faux-leather-pant-black-lf1303 | 125 | $118–$138 |
| chinos_pants | mid | cotopaxi.com | Coraje Tech Pant - Women's | $100 | $70 | https://www.cotopaxi.com/products/coraje-tech-pant-womens | 31 | $90–$125 |
| chinos_pants | mid | everlane.com | The Transit Chino / Olive  / Straight | $118 | $30 | https://www.everlane.com/products/mens-transit-chino-straight-olive | 90 | $98–$128 |
| chinos_pants | mid | frankiesbikinis.com | Mellow Knit Pants - Belle of the Ball | $150 | $105 | https://www.frankiesbikinis.com/products/mellow-knit-pants-belle-of-the-ball | 57 | $140–$160 |
| chinos_pants | mid | goodlifeclothing.com | Sherpa Fleece Pull on Pant | $98 |  | https://www.goodlifeclothing.com/products/premium-sherpa-pull-on-pant-black | 4 | $98–$98 |
| chinos_pants | mid | knix.com | Modal Rib Pant | $64 |  | https://www.knix.com/products/modal-rib-pant | 4 | $64–$80 |
| chinos_pants | mid | lakepajamas.com | Relax Pants Set in Dusty Blue | $144 |  | https://www.lakepajamas.com/products/dusty-blue-relax-pants-set | 26 | $128–$168 |
| chinos_pants | mid | mackweldon.com | Maverick Tech Chino | $128 | $69.99 | https://www.mackweldon.com/products/maverick-tech-chino | 11 | $118–$138 |
| chinos_pants | mid | marinelayer.com | The Broken Twill Field Pant - Straight Fit | $138 |  | https://www.marinelayer.com/products/the-broken-twill-field-pant-straight-fit-2 | 81 | $128–$148 |
| chinos_pants | mid | outdoorvoices.com | RecTrek 26" Pant | $108 | $64.97 | https://www.outdoorvoices.com/products/w-rectrek-pant-balsam | 79 | $98–$128 |
| chinos_pants | mid | outerknown.com | Westbound Utility Pant | $148 |  | https://www.outerknown.com/products/westbound-utility-pant-deep-olive | 100 | $128–$158 |
| chinos_pants | mid | rhoback.com | Delta Performance Pull-On Pant / Solid - Stainless Steel | $128 |  | https://www.rhoback.com/products/mens-bottoms-delta-performance-pull-on-pant-solid-stainless-steel | 23 | $118–$134 |
| chinos_pants | mid | ridgemerino.com | Women's Cloudripper Merino Grid Fleece Joggers | $125 |  | https://www.ridgemerino.com/products/womens-cloudripper-joggers | 9 | $120–$135 |
| chinos_pants | mid | tenthousand.cc | 5-Pocket Pant / Straight | $168 |  | https://www.tenthousand.cc/products/tactical-5-pocket-pant-straight-fit | 11 | $138–$178 |
| chinos_pants | mid | unboundmerino.com | Women's Lightweight Merino Travel Pants | $208 | $188 | https://www.unboundmerino.com/products/womens-lightweight-merino-travel-pants | 18 | $178–$218 |
| chinos_pants | mid | untuckit.com | 5-Pocket Chino Pants | $118 |  | https://www.untuckit.com/products/5-pocket-pant-light-grey | 33 | $118–$128 |
| chinos_pants | premium | 3sixteen.com | Work Pant ~ Umber | $245 |  | https://www.3sixteen.com/products/work-pant-umber | 26 | $240–$265 |
| chinos_pants | premium | agolde.com | Vintage Loose (Vintage Soft) in Curb | $258 |  | https://www.agolde.com/products/vintage-loose-curb | 102 | $238–$268 |
| chinos_pants | premium | alexmill.com | Flat Front Chino in Vintage Wash | $175 |  | https://www.alexmill.com/products/straight-leg-pant-in-vintage-washed-chino-in-espresso | 78 | $165–$195 |
| chinos_pants | premium | apc-us.com | Canvas Carpenter Pants | $390 | $273 | https://www.apc-us.com/products/canvas-carpenter-pants-cohtc-h08049_iaa | 52 | $370–$470 |
| chinos_pants | premium | citizensofhumanity.com | Petite Lyra Long Wide Leg in Ambry | $248 |  | https://www.citizensofhumanity.com/products/petite-lyra-long-wide-leg-in-ambry | 448 | $238–$268 |
| chinos_pants | premium | clubmonaco.com | Slit Detail Pant | $149.5 | $89 | https://www.clubmonaco.com/products/slit-detail-pant-295875828-110 | 75 | $148–$178 |
| chinos_pants | premium | cuyana.com | Washable Silk Wide-Leg Cropped Pant | $198 |  | https://www.cuyana.com/products/washable-silk-wide-leg-cropped-pant | 31 | $138–$248 |
| chinos_pants | premium | eberjey.com | Cozy Time Pant | $138 | $82.8 | https://www.eberjey.com/products/cozy-time-wide-leg-pant-ivory | 41 | $128–$158 |
| chinos_pants | premium | frame-store.com | The Silk Lounge Pant -- Light Tiger Multi | $448 | $313 | https://www.frame-store.com/products/the-silk-lounge-pant-wf26wpa020-lttm | 41 | $328–$548 |
| chinos_pants | premium | jamesperse.com | Parachute Poplin Cargo - Light Olive Pigment | $395 |  | https://www.jamesperse.com/products/parachute-poplin-cargo-light-olive-pigment-msps1438 | 142 | $325–$550 |
| chinos_pants | premium | jennikayne.com | Mid Rise Wide Leg | $295 |  | https://www.jennikayne.com/products/mid-rise-wide-leg-vintage-white | 12 | $295–$325 |
| chinos_pants | premium | lunya.co | Slumberknit™ Shawl Collar Button Down Pant Set | $158 |  | https://www.lunya.co/products/womens-slumberknit-shawl-collar-button-down-pant-set-musing-moss-nocturnal-slate | 71 | $148–$278 |
| chinos_pants | premium | naadam.co | Signature Cashmere Cropped Pant with Pintucks | $198 |  | https://naadam.co/products/signature-cashmere-cropped-pant-with-pintucks | 8 | $98–$228 |
| chinos_pants | premium | nililotan.com | JOAN CORDUROY PANT | $450 |  | https://www.nililotan.com/products/joan-pant-travertine | 139 | $395–$490 |
| chinos_pants | premium | reigningchamp.com | Cotton Canvas Grounds Standard Pant | $138 |  | https://www.reigningchamp.com/products/cotton-canvas-grounds-standard-pant-5751-black | 51 | $128–$138 |
| chinos_pants | premium | solidandstriped.com | Ashling Pant Crinkle Sheer South Beach Stripe | $198 |  | https://www.solidandstriped.com/products/ashling-pant-crinkle-sheer-south-beach-stripe | 34 | $178–$228 |
| chinos_pants | premium | taylorstitch.com | The Democratic Foundation Pant in Organic Faded Black | $138 |  | https://www.taylorstitch.com/products/democratic-foundation-pant-in-organic-faded-black-2407 | 97 | $128–$148 |
| chinos_pants | premium | velvet-tees.com | EASTON PANT | $198 | $118.8 | https://www.velvet-tees.com/products/easton-cotton-poplin-cropped-pant | 71 | $189–$228 |
| chinos_pants | premium | woolx.com | Piper Pocket Petite - Cinder Melange | $180 |  | https://www.woolx.com/products/merino-wool-womens-piper-pocket-baselayer-leggings | 93 | $150–$194 |
| chinos_pants | luxury | amiri.com | SCRIPT LINEN GD CASUAL PANT - Black | $890 |  | https://www.amiri.com/products/script-linen-gd-casual-pant-black | 34 | $790–$1390 |
| chinos_pants | luxury | bodenewyork.com | Lace-Front Sweatpants | $650 |  | https://www.bodenewyork.com/products/lace-front-sweatpants-navy | 26 | $600–$800 |
| chinos_pants | luxury | gabrielahearst.com | Rhein Flare Pant in Camel Multi Wool Silk Houndstooth | $1500 |  | https://www.gabrielahearst.com/products/rhein-pant-camel-multi-wool-silk-houndstooth | 83 | $1290–$2440 |
| chinos_pants | luxury | khaite.com | Sima Pant in Black Wool | $1580 |  | https://www.khaite.com/products/sima-pant-in-black | 47 | $1380–$1980 |
| chinos_pants | luxury | proenzaschouler.com | Michel Pant in Wool Suiting | $950 | $570 | https://www.proenzaschouler.com/products/michel-pant-in-wool-suiting-black | 71 | $595–$1290 |
| chinos_pants | luxury | stoffa.co | Knit Pant (Oat Wool Silk) | $1495 |  | https://www.stoffa.co/products/oat-wool-silk-knit-pant | 6 | $1495–$1495 |
| chinos_pants | luxury | therow.com | Tarek Pant | $1400 | $700 | https://www.therow.com/products/tarek-pant-open-grey | 182 | $1190–$1950 |
| dress | mass | dickies.com | Women's Denim Bib Overall Dress | $79.99 | $54.95 | https://www.dickies.com/products/womens-denim-bib-overall-dress-dk0a88ip0dd | 1 | $79.99–$79.99 |
| dress | mass | forever21.com | Plus Size Sequin Jolly Babe T-Shirt Dress | $29.99 |  | https://www.forever21.com/products/01335830 | 155 | $24.99–$39.99 |
| dress | mass | freshcleantees.com | Black Onyx Easy Tee Dress | $39 | $27 | https://www.freshcleantees.com/products/womens-black-onyx-easy-tee-dress | 6 | $39–$59 |
| dress | mass | petalandpup.com | Zane Midi Dress - Pink Floral | $99 | $34.97 | https://www.petalandpup.com/products/zane-midi-dress-pink-floral | 157 | $89–$109 |
| dress | mass | princesspolly.com | Sweet Talker 3/4 Sleeve Pointelle Mini Dress Plum | $75 |  | https://us.princesspolly.com/products/sweet-talker-3-4-sleeve-pointelle-mini-dress-plum | 181 | $69–$79 |
| dress | mass | windsorstore.com | Sultry Affair Floral Strapless Midi Dress | $59.9 |  | https://www.windsorstore.com/products/sultry-affair-floral-strapless-midi-dress-05101001791625 | 475 | $45.9–$79.9 |
| dress | mid | andieswim.com | Womens Carrie Shirred Mini - Knit Jersey - Black | $88 | $35 | https://www.andieswim.com/products/womens-carrie-shirred-mini-knit-jersey-black | 51 | $68–$145 |
| dress | mid | beyondyoga.com | SoftWash Linen Seaside Mini Dress | $138 | $56.98 | https://www.beyondyoga.com/products/softwash-linen-seaside-mini-dress-white-0079z-0002 | 27 | $128–$138 |
| dress | mid | cotopaxi.com | Tolima Overall Dress - Women's | $100 | $40 | https://www.cotopaxi.com/products/tolima-overall-dress-womens-2 | 5 | $90–$100 |
| dress | mid | everlane.com | Fine-Knit Maxi Cardigan Dress  / Black | $148 |  | https://www.everlane.com/products/f-drs-vst-cardi-maxi-blk | 41 | $128–$188 |
| dress | mid | frankiesbikinis.com | Coast Cotton Gingham Mini Dress - Cottage Tile | $185 | $129.5 | https://www.frankiesbikinis.com/products/coast-cotton-gingham-mini-dress-cottage-tile | 109 | $160–$195 |
| dress | mid | girlfriend.com | Gumdrop Ava Long Sleeve Mini Dress | $88 |  | https://girlfriend.com/products/gumdrop-ava-long-sleeve-mini-dress | 5 | $88–$88 |
| dress | mid | knix.com | SculptRib™ Cotton Tank Dress | $85 |  | https://www.knix.com/products/sculptrib-cotton-tank-dress | 14 | $80–$95 |
| dress | mid | lakepajamas.com | Celeste Tank Gown in White | $104 |  | https://www.lakepajamas.com/products/white-celeste-tank-gown | 9 | $84–$108 |
| dress | mid | marinelayer.com | Alana Midi Dress | $158 | $125 | https://www.marinelayer.com/products/alana-midi-dress | 66 | $138–$168 |
| dress | mid | outdoorvoices.com | Volley Dress | $108 | $32.97 | https://www.outdoorvoices.com/products/w-the-volley-dress-dark-olive | 36 | $100–$118 |
| dress | mid | outerknown.com | Hermosa Tank Dress - FINAL SALE | $158 | $79 | https://www.outerknown.com/products/hermosa-tank-dress-salt | 33 | $138–$178 |
| dress | mid | rhoback.com | Demi Active Dress / Solid - Dusk Blue | $98 | $68.6 | https://www.rhoback.com/products/demi-active-dress-solid-dusk-blue | 2 | $98–$98 |
| dress | mid | ridgemerino.com | Women's Hyde Merino Wool Dress | $130 |  | https://www.ridgemerino.com/products/womens-hyde-merino-wool-dress | 1 | $130–$130 |
| dress | mid | unboundmerino.com | Women's Mini Merino Long Sleeve Dress | $148 |  | https://www.unboundmerino.com/products/womens-mini-merino-long-sleeve-dress | 12 | $139–$168 |
| dress | mid | untuckit.com | Stretch Cotton Stewart Plaid Cassie Shirt Dress | $98 |  | https://www.untuckit.com/products/cassie-1 | 31 | $48–$125 |
| dress | premium | agolde.com | Kembra Dress (Recycled Leather) in Detox | $358 |  | https://www.agolde.com/products/kembra-batwing-dress-detox | 4 | $288–$398 |
| dress | premium | apc-us.com | Western shirt-dress | $440 | $220 | https://www.apc-us.com/products/western-shirt-dress-cohmj-f35250_iai | 35 | $400–$480 |
| dress | premium | citizensofhumanity.com | Kira Sculptural Dress in Chocolate | $298 |  | https://www.citizensofhumanity.com/products/kira-sculptural-dress-chocolate | 3 | $298–$298 |
| dress | premium | clubmonaco.com | Button Detail Slip Dress | $249 | $199 | https://www.clubmonaco.com/products/button-detail-slip-dress-295887678-100 | 58 | $229–$278 |
| dress | premium | cuyana.com | Tiered Dress | $198 |  | https://www.cuyana.com/products/tiered-dress | 44 | $150–$250 |
| dress | premium | eberjey.com | Linen Blend Short Dress | $178 | $142.4 | https://www.eberjey.com/products/linen-blend-short-dress-gingham-white-summer-blue | 2 | $178–$178 |
| dress | premium | frame-store.com | The Silk Lace Slip Dress -- Black | $648 |  | https://www.frame-store.com/products/the-silk-lace-slip-dress-wp27wdr014-blk | 14 | $598–$798 |
| dress | premium | jamesperse.com | Satin Cami Slip Dress - Hemlock Pigment | $450 |  | https://www.jamesperse.com/products/satin-cami-slip-dress-hemlock-pigment-wswc6993 | 19 | $325–$550 |
| dress | premium | jennikayne.com | Rib Tank Dress | $395 |  | https://www.jennikayne.com/products/rib-tank-dress-dark-navy | 20 | $365–$445 |
| dress | premium | lunya.co | Washable Silk Bias Slip Dress | $198 |  | https://www.lunya.co/products/womens-washable-silk-bias-slip-dress-delicate-pink | 5 | $198–$248 |
| dress | premium | naadam.co | Naia Cashmere Color Plaited Tank Dress | $195 | $88 | https://naadam.co/products/color-plaited-tank-dress | 24 | $150–$298 |
| dress | premium | nililotan.com | IVENKA DRESS | $650 | $390 | https://www.nililotan.com/products/ivenka-knit-dress-black | 38 | $650–$1190 |
| dress | premium | solidandstriped.com | Lottie Maxi Dress St. Barths Stripe | $268 |  | https://www.solidandstriped.com/products/lottie-maxi-dress-st-barths-stripe | 153 | $228–$328 |
| dress | premium | velvet-tees.com | HOPE HEAVY LINEN DRESS | $228 | $136.8 | https://www.velvet-tees.com/products/hope-heavy-linen-cami-maxi-dress | 112 | $198–$268 |
| dress | premium | woolx.com | Harlowe Ribbed Dress - Peppercorn | $190 |  | https://www.woolx.com/products/harlowe-lightweight-merino-ribbed-dress-peppercorn | 32 | $170–$190 |
| dress | luxury | amiri.com | WOMEN - WOMEN'S MA MINI DRESS - Black | $790 |  | https://www.amiri.com/products/women-womens-ma-mini-dress-black-1 | 19 | $550–$1190 |
| dress | luxury | bodenewyork.com | Loving Dress | $1250 |  | https://www.bodenewyork.com/products/loving-dress-black | 83 | $880–$1800 |
| dress | luxury | gabrielahearst.com | Maia Knit Lace Dress in Lilac & Scarlet Red Silk Merino Wool | $4500 |  | https://www.gabrielahearst.com/products/maia-knit-lace-dress-in-lilac-scarlet-red-silk-merino-wool | 78 | $3130–$9850 |
| dress | luxury | khaite.com | Harlin Dress in Charcoal | $2800 |  | https://www.khaite.com/products/harlin-dress-in-charcoal | 83 | $2200–$3900 |
| dress | luxury | proenzaschouler.com | Damea Dress in Matte Double Crepe | $1290 | $645 | https://www.proenzaschouler.com/products/damea-dress-in-matte-double-crepe-wisteria | 248 | $650–$1690 |
| dress | luxury | therow.com | Sayuri Dress | $3000 | $1200 | https://www.therow.com/products/sayuri-dress-black | 82 | $2300–$4400 |
| dress_shirt | mass | forever21.com | Sleeveless Button-Up Top | $24.99 |  | https://www.forever21.com/products/01299904 | 11 | $20.99–$31.99 |
| dress_shirt | mass | freshcleantees.com | Black + Mercury Green Gingham Long Sleeve Button Up | $59 | $46 | https://www.freshcleantees.com/products/black-mercury-green-gingham-long-sleeve-button-up | 6 | $59–$59 |
| dress_shirt | mass | petalandpup.com | Williams Cropped Eyelet Button Up Shirt - Brown | $69 |  | https://www.petalandpup.com/products/williams-cropped-eyelet-button-up-shirt-brown | 4 | $59–$69 |
| dress_shirt | mass | princesspolly.com | Maxina High Neck Button Up Top Check | $55 |  | https://us.princesspolly.com/products/maxina-high-neck-button-up-top-check | 5 | $45–$59 |
| dress_shirt | mass | trueclassictees.com | Black Performance Long Sleeve Dress Shirt | $64.99 | $29.99 | https://www.trueclassictees.com/products/black-long-sleeve-performance-dress-shirt | 5 | $64.99–$64.99 |
| dress_shirt | mass | windsorstore.com | Denim On Repeat Button-Down Halter Top | $36.9 |  | https://www.windsorstore.com/products/denim-on-repeat-button-down-halter-top-06003000471142 | 2 | $36.9–$36.9 |
| dress_shirt | mid | andieswim.com | Womens Venice Button Up Shirt - Cotton Rayon Woven - Black | $84 | $42 | https://www.andieswim.com/products/womens-venice-button-up-shirt-cotton-rayon-woven-black | 6 | $84–$94 |
| dress_shirt | mid | beyondyoga.com | Forever Favorite Button Down | $118 |  | https://www.beyondyoga.com/products/forever-favorite-button-down-cloud-drift-stripe-00abm-0000 | 6 | $118–$138 |
| dress_shirt | mid | cotopaxi.com | Cambio Button Up - Print - Men's | $80 | $40 | https://www.cotopaxi.com/products/cambio-button-up-print-mens | 9 | $80–$85 |
| dress_shirt | mid | everlane.com | Washed Poplin Shirt / Lichen Green | $98 | $25 | https://www.everlane.com/products/mens-washed-poplin-shirt2-lichen-green | 41 | $98–$118 |
| dress_shirt | mid | frankiesbikinis.com | x Devon Lee Carlson Bestie Button Down - Beach House Bloom | $220 | $154 | https://www.frankiesbikinis.com/products/x-devon-lee-carlson-bestie-button-down-beach-house-bloom | 1 | $220–$220 |
| dress_shirt | mid | mackweldon.com | Corduroy Button Up | $138 |  | https://www.mackweldon.com/products/corduroy-button-up | 6 | $128–$138 |
| dress_shirt | mid | marinelayer.com | Bella Better-than-Silk Button Down | $138 |  | https://www.marinelayer.com/products/bella-better-than-silk-button-down | 16 | $128–$138 |
| dress_shirt | mid | outerknown.com | Atlantic Oxford Shirt - Outerworn | $128 | $70 | https://www.outerknown.com/products/atlantic-oxford-shirt-fmkucst5px-resale | 1 | $128–$128 |
| dress_shirt | mid | ridgemerino.com | Men's Lightweight Button Down Shirt | $119 |  | https://www.ridgemerino.com/products/mens-high-country-button-down-shirt | 1 | $119–$119 |
| dress_shirt | mid | unboundmerino.com | Men's Merino Poplin Button-Up | $188 |  | https://www.unboundmerino.com/products/mens-merino-poplin-button-up | 4 | $170–$188 |
| dress_shirt | mid | untuckit.com | Stretch Cotton Popover Amanda Shirtdress | $125 |  | https://www.untuckit.com/products/amanda-2 | 13 | $115–$145 |
| dress_shirt | premium | 3sixteen.com | Big Oxford Shirt ~ Concrete | $198 |  | https://www.3sixteen.com/products/big-oxford-shirt-grey | 3 | $198–$198 |
| dress_shirt | premium | apc-us.com | Greg Oxford Shirt | $275 | $192.5 | https://www.apc-us.com/products/greg-oxford-shirt-cohna-h12651_aab | 7 | $255–$275 |
| dress_shirt | premium | citizensofhumanity.com | Thea Boyfriend Poplin Shirt in Dark Olive | $268 |  | https://www.citizensofhumanity.com/products/thea-boyfriend-shirt-dark-olive | 29 | $248–$278 |
| dress_shirt | premium | clubmonaco.com | Solid Airy Poplin Shirt | $118 | $69 | https://www.clubmonaco.com/products/solid-airy-poplin-shirt-795906695-403 | 14 | $98–$128 |
| dress_shirt | premium | frame-store.com | Lace Button Up Shirt -- Ecru | $428 | $214 | https://www.frame-store.com/products/lace-button-up-shirt-ecru | 3 | $248–$428 |
| dress_shirt | premium | jamesperse.com | Supima Poplin Shirt - Black | $495 |  | https://www.jamesperse.com/products/supima-poplin-shirt-black-wspi3241 | 6 | $495–$495 |
| dress_shirt | premium | lunya.co | Men's Washable Silk Button Up Set | $298 |  | https://www.lunya.co/products/mens-washable-silk-button-up-set-immersed-black | 5 | $198–$298 |
| dress_shirt | premium | naadam.co | Organic Cotton Button Down Shirt | $128 |  | https://naadam.co/products/organic-cotton-button-down-shirt-womens | 1 | $128–$128 |
| dress_shirt | premium | solidandstriped.com | Avril Button Down Colorblock Marina Blue Stripe | $228 |  | https://www.solidandstriped.com/products/avril-button-down-colorblock-marina-blue-stripe | 13 | $228–$228 |
| dress_shirt | premium | taylorstitch.com | The Button Down Polo in Dried Cherry Stripe | $138 | $82.8 | https://www.taylorstitch.com/products/button-down-polo-in-dried-cherry-stripe-2505 | 9 | $138–$138 |
| dress_shirt | premium | velvet-tees.com | DEN PLAID BUTTON UP | $198 |  | https://www.velvet-tees.com/products/den02-l-s-plaid-btn-up | 19 | $168–$207 |
| dress_shirt | premium | woolx.com | Nash Button Up | $175 |  | https://www.woolx.com/products/mens-nash-merino-wool-button-up | 10 | $110–$175 |
| dress_shirt | luxury | amiri.com | ROUND POCKET DRESS SHIRT - Alabaster | $1050 |  | https://www.amiri.com/products/round-pocket-dress-shirt-alabaster | 3 | $750–$1050 |
| dress_shirt | luxury | bodenewyork.com | Monogrammed Poplin Shirt | $590 |  | https://www.bodenewyork.com/products/monogrammed-poplin-shirt-white-2 | 2 | $590–$590 |
| dress_shirt | luxury | stoffa.co | Button Down Collar Shirt (Ecru Naturally Dyed Cotton Twill) | $595 |  | https://www.stoffa.co/products/ecru-naturally-dyed-cotton-twill-button-down-collar-shirt | 9 | $575–$625 |
| jeans | mass | dickies.com | Women's 984 Relaxed Straight Jeans | $64.99 | $34.98 | https://www.dickies.com/products/womens-984-relaxed-straight-jeans-dk0a88nk0fe | 33 | $44.99–$69.99 |
| jeans | mass | forever21.com | Cross Embroidered Skinny Jeans | $43.99 |  | https://www.forever21.com/products/01408215 | 17 | $39.99–$48.99 |
| jeans | mass | petalandpup.com | Gemma Cropped Wide Leg Jeans - Sepia Rose | $115 |  | https://www.petalandpup.com/products/gemma-cropped-wide-leg-jeans-sepia-rose | 27 | $89–$119 |
| jeans | mass | princesspolly.com | Carliah Low Rise X Waist Flared Jeans Light Blue Wash | $85 |  | https://us.princesspolly.com/products/carliah-low-rise-x-waist-flared-jeans-light-blue-wash | 21 | $79–$85 |
| jeans | mass | trueclassictees.com | Slim Comfort Stretch Jeans 3-Pack (3-pack; per unit) | $79.99 | $45 | https://www.trueclassictees.com/products/slims-comfort-stretch-jeans-3-pack | 11 | $79.99–$79.99 |
| jeans | mass | windsorstore.com | Fit Check High-Rise Straight-Leg Jeans | $54.9 |  | https://www.windsorstore.com/products/fit-check-high-rise-straight-leg-jeans-06602000141142 | 12 | $49.9–$69.9 |
| jeans | mid | everlane.com | The Organic Cotton Straight-Leg Jean / Coffee Bean | $128 | $32 | https://www.everlane.com/products/mens-organic-cotton-straight-leg-jean-coffee-bean | 112 | $98–$148 |
| jeans | mid | frankiesbikinis.com | The Frank 01 Denim Jean - Night Wash | $195 |  | https://www.frankiesbikinis.com/products/the-frank-01-denim-jean-night-wash | 2 | $195–$195 |
| jeans | mid | mackweldon.com | SILVER Denim - Straight Leg Jeans | $168 | $79.99 | https://www.mackweldon.com/products/silver-denim-straight-leg-jeans | 2 | $168–$168 |
| jeans | mid | marinelayer.com | Dakota Denim Barrel Jean | $168 | $115 | https://www.marinelayer.com/products/dakota-denim-barrel-1 | 10 | $168–$168 |
| jeans | mid | outerknown.com | The Highline Slim Jean | $168 |  | https://www.outerknown.com/products/the-highline-slim-jean-worn-indigo | 38 | $168–$168 |
| jeans | premium | 3sixteen.com | Throwing Fits "Big Jean" ~ Stonewashed 103xs | $310 |  | https://www.3sixteen.com/products/throwing-fits-big-jean-stonewash-103xs | 2 | $310–$310 |
| jeans | premium | agolde.com | Low Curve Crop Jean (Flyweight) in Chord | $258 |  | https://www.agolde.com/products/low-curve-jean-crop-27-chord | 186 | $238–$268 |
| jeans | premium | alexmill.com | Violet Mid Rise Relaxed Jean | $225 |  | https://www.alexmill.com/products/violet-mid-rise-relaxed-jean-in-toulon-wash | 11 | $195–$225 |
| jeans | premium | apc-us.com | Solal jeans | $365 | $182.5 | https://www.apc-us.com/products/solal-jeans-cohjx-m09238_lza | 70 | $335–$380 |
| jeans | premium | citizensofhumanity.com | Petite Miro Relaxed Jean in Ritual | $258 |  | https://www.citizensofhumanity.com/products/petite-miro-relaxed-jean-ritual | 45 | $248–$268 |
| jeans | premium | clubmonaco.com | High-Rise Skinny Jeans | $149.5 | $79 | https://www.clubmonaco.com/products/high-rise-skinny-jeans-295820434-100 | 13 | $129.5–$228 |
| jeans | premium | cuyana.com | Cropped High-Rise Soft Skinny Jeans | $148 |  | https://www.cuyana.com/products/cropped-high-rise-soft-skinny-jeans | 2 | $148–$148 |
| jeans | premium | frame-store.com | The Relaxed Jean -- Mist Umber | $278 |  | https://www.frame-store.com/products/the-relaxed-jean-m007dpa534-msum | 60 | $268–$298 |
| jeans | premium | jamesperse.com | Relaxed Straight Cropped Jean - Sky Wash | $495 |  | https://www.jamesperse.com/products/relaxed-straight-cropped-jean-sky-wash-wcdm1160 | 10 | $495–$495 |
| jeans | premium | jennikayne.com | Parker Jean | $228 |  | https://www.jennikayne.com/products/parker-jean-surreal | 27 | $198–$250 |
| jeans | premium | nililotan.com | CELIA JEAN | $420 |  | https://www.nililotan.com/products/celia-jean-summer-wash | 72 | $410–$450 |
| jeans | premium | taylorstitch.com | The Democratic Jean in Rinsed Black Organic Selvedge | $188 |  | https://www.taylorstitch.com/products/democratic-jean-in-rinsed-black-organic-selvedge-2608 | 21 | $178–$198 |
| jeans | premium | velvet-tees.com | ESMERALDA JEAN | $218 |  | https://www.velvet-tees.com/products/esmeralda-barrel-leg-jean | 2 | $218–$218 |
| jeans | luxury | amiri.com | ALABASTER SUEDE MX1 JEAN - Soft Fade Indigo | $1090 |  | https://www.amiri.com/products/alabaster-suede-mx1-jean-soft-fade-indigo | 75 | $790–$1190 |
| jeans | luxury | gabrielahearst.com | River Jean in Denim | $1250 |  | https://www.gabrielahearst.com/products/river-jean-pant-denim | 11 | $1120–$1650 |
| jeans | luxury | khaite.com | Kerrie Jean in Lansing | $640 |  | https://www.khaite.com/products/kerrie-jean-in-lansing | 39 | $620–$680 |
| jeans | luxury | proenzaschouler.com | Tabetha Jean in Rigid Denim | $590 |  | https://www.proenzaschouler.com/products/tabetha-jean-in-rigid-denim-light-vintage-blue-wash-1 | 4 | $550–$590 |
| jeans | luxury | stoffa.co | Jeans (Washed Indigo Upcycled Cotton Twill) | $375 |  | https://www.stoffa.co/products/washed-indigo-upcycled-cotton-twill-jeans | 5 | $375–$375 |
| jeans | luxury | therow.com | Tarino Jean | $950 | $475 | https://www.therow.com/products/tarino-jean-black | 21 | $850–$1050 |
| leggings | mass | dickies.com | Women's Forge Mid Rise Cargo Scrub Jogger | $33.99 | $27.19 | https://www.dickies.com/products/dk-forge-womens-mide-rise-cargo-jogger-dk275-navn | 42 | $33.99–$39.99 |
| leggings | mass | forever21.com | Star Print Jogger Sweatpants | $29.99 |  | https://www.forever21.com/products/01408424 | 1 | $29.99–$29.99 |
| leggings | mass | freshcleantees.com | Navy Day Off Jogger | $46 | $21 | https://www.freshcleantees.com/products/navy-day-off-joggers | 15 | $45–$46 |
| leggings | mass | princesspolly.com | Elorrie Fishnet Tights Black | $16 |  | https://us.princesspolly.com/products/elorrie-fishnet-tights-black | 1 | $16–$16 |
| leggings | mass | trueclassictees.com | Carob Quarter Zip Fleece Sweatshirt & Jogger 2-Pack (2-pack; per unit) | $52.49 | $22.5 | https://www.trueclassictees.com/products/carob-half-zip-fleece-sweatshirt-jogger-2-pack | 15 | $29.99–$52.49 |
| leggings | mass | windsorstore.com | Floral Fixation Flocked Sheer Tights | $14.9 |  | https://www.windsorstore.com/products/floral-fixation-flocked-sheer-tights-07306000081001 | 5 | $12.9–$14.9 |
| leggings | mid | beyondyoga.com | Spacedye™ Vitalize Full Length Legging | $108 | $48.5 | https://www.beyondyoga.com/products/spacedye-vitalize-full-length-legging-chili-red-heather-sd3027 | 173 | $99–$108 |
| leggings | mid | cotopaxi.com | Abrazo Fleece Jogger - Men's | $120 | $48 | https://www.cotopaxi.com/products/abrazo-fleece-jogger-mens-5 | 5 | $95–$120 |
| leggings | mid | everlane.com | The Off-Duty Tech Jogger / Black | $98 | $25 | https://www.everlane.com/products/mens-off-duty-terry-jogger-black | 14 | $68–$128 |
| leggings | mid | girlfriend.com | Eucalyptus Foldover Legging | $108 |  | https://girlfriend.com/products/eucalyptus-compressive-foldover-legging | 40 | $78–$108 |
| leggings | mid | goodlifeclothing.com | Lounge French Terry Jogger Shorts | $49 |  | https://www.goodlifeclothing.com/products/lounge-french-terry-jogger-shorts-black | 6 | $49–$90 |
| leggings | mid | knix.com | Studio Legging - Last Call | $78 | $46.8 | https://www.knix.com/products/studio-legging-last-call | 22 | $68–$88 |
| leggings | mid | lakepajamas.com | Relax Jogger Set in Black | $144 |  | https://www.lakepajamas.com/products/black-relax-jogger-set | 7 | $144–$268 |
| leggings | mid | mackweldon.com | Atlas Jogger | $98 | $26.99 | https://www.mackweldon.com/products/atlas-jogger-fs | 2 | $98–$98 |
| leggings | mid | marinelayer.com | Cloud 9 Fleece Jogger | $98 |  | https://www.marinelayer.com/products/cloud-9-fleece-jogger | 7 | $98–$118 |
| leggings | mid | outdoorvoices.com | FrostKnit 7/8 Legging | $98 | $19.95 | https://www.outdoorvoices.com/products/w-frostknit-7-8-legging-ov-blue | 21 | $88–$118 |
| leggings | mid | outerknown.com | S.E.A. Stretch Jogger Pants - Outerworn | $128 | $64.68 | https://www.outerknown.com/products/sea-stretch-jogger-pants-ausrb6ns2y-resale | 4 | $128–$128 |
| leggings | mid | rhoback.com | Sprint Performance Jogger / Heather - Moss Green/Moss Green | $98 |  | https://www.rhoback.com/products/mens-bottoms-sprint-performance-jogger-heather-moss-green-moss-green | 13 | $96–$98 |
| leggings | mid | ridgemerino.com | Women's Ediza Merino Fleece Tights | $100 |  | https://www.ridgemerino.com/products/womens-ediza-merino-fleece-tights | 2 | $100–$100 |
| leggings | mid | stance.com | SHELTER JOGGER | $89 |  | https://www.stance.com/products/shelter-jogger-greencamo | 1 | $89–$89 |
| leggings | mid | tenthousand.cc | Session Jogger | $128 |  | https://www.tenthousand.cc/products/session-jogger | 4 | $118–$138 |
| leggings | mid | unboundmerino.com | Women's Merino Tights | $55 |  | https://www.unboundmerino.com/products/womens-merino-tights | 2 | $55–$55 |
| leggings | premium | clubmonaco.com | Tailored Jogger | $189.5 | $149 | https://www.clubmonaco.com/products/tailored-jogger-295873285-090 | 5 | $189.5–$298 |
| leggings | premium | cuyana.com | Terry Sculpted Jogger | $148 |  | https://www.cuyana.com/products/terry-sculpted-jogger | 4 | $148–$148 |
| leggings | premium | eberjey.com | Recycled Boucle Relaxed Fit Jogger | $148 | $74 | https://www.eberjey.com/products/recycled-boucle-relaxed-fit-jogger-wedgewood-blue | 22 | $138–$148 |
| leggings | premium | jamesperse.com | Linen Denim Drawstring Jogger - Medium Wash | $495 |  | https://www.jamesperse.com/products/linen-denim-drawstring-jogger-medium-wash-mdcl1495 | 2 | $495–$495 |
| leggings | premium | lunya.co | Cottonsilk™ Ribbed Legging | $198 |  | https://www.lunya.co/products/womens-cottonsilk-ribbed-legging-mellow-grey-heather | 6 | $98–$198 |
| leggings | premium | naadam.co | Women's Signature Cashmere Jogger | $228 |  | https://naadam.co/products/womens-signature-cashmere-jogger-1 | 5 | $228–$228 |
| leggings | premium | reigningchamp.com | Stretch Warp Knit Coach's Standard Jogger | $138 |  | https://www.reigningchamp.com/products/stretch-warp-knit-coachs-standard-jogger-5618-desert | 11 | $138–$138 |
| leggings | premium | solidandstriped.com | Ribbed Baby Bike Short Noir Optic White Stripe | $98 | $59 | https://www.solidandstriped.com/products/the-baby-bike-short-blackout-marshmallow-stripe | 1 | $98–$98 |
| leggings | premium | velvet-tees.com | CROSBY LUXE FLEECE JOGGER | $182 | $46 | https://www.velvet-tees.com/products/crosby-luxe-fleece-jogger-8 | 5 | $178–$182 |
| leggings | premium | woolx.com | Ellis Seamless Tights - Petite | $154 |  | https://www.woolx.com/products/ellis-petite-legging | 7 | $150–$154 |
| leggings | luxury | amiri.com | WOMEN - WOMEN'S MA LEGGING - Black | $390 |  | https://www.amiri.com/products/ma-legging-black | 1 | $390–$390 |
| leggings | luxury | therow.com | Mumu Tights | $1050 | $525 | https://www.therow.com/products/mumu-tights-sepia | 3 | $650–$1050 |
| pajamas | mass | forever21.com | Two-Piece Pajama Set | $19.99 |  | https://www.forever21.com/products/01408562 | 13 | $19.99–$24.99 |
| pajamas | mass | princesspolly.com | When You Sleep Long Sleeve Top Navy | $54 |  | https://us.princesspolly.com/products/when-you-sleep-long-sleeve-top-navy | 3 | $50–$54 |
| pajamas | mid | beyondyoga.com | Rest Day Waffle Wrap Pullover | $108 |  | https://www.beyondyoga.com/products/rest-day-waffle-wrap-pullover-dark-ivy-00abk-0001 | 1 | $108–$108 |
| pajamas | mid | everlane.com | Sweater Robe in Lofty Merino / Better Beige | $188 |  | https://www.everlane.com/products/f-swtr-lft-rib-robe-afgh | 2 | $188–$188 |
| pajamas | mid | frankiesbikinis.com | Joy Sleep Pants - Holiday Dot | $110 | $77 | https://www.frankiesbikinis.com/products/joy-sleep-pants-holiday-dot | 8 | $95–$220 |
| pajamas | mid | knix.com | Cozy Robe | $88 |  | https://www.knix.com/products/cozy-robe | 32 | $75–$115 |
| pajamas | mid | lakepajamas.com | Poplin Piped Nightgown in English Navy Winter Iris | $118 |  | https://www.lakepajamas.com/products/english-navy-winter-iris-piped-nightgown | 62 | $98–$148 |
| pajamas | mid | mackweldon.com | SILVER HD Pajama Pant | $98 | $39.99 | https://www.mackweldon.com/products/silver-hd-pajama-pant | 12 | $88–$176 |
| pajamas | mid | outerknown.com | Outerknown Pajama Set - Outerworn | $178 | $115.7 | https://www.outerknown.com/products/outerknown-pajama-set-tqgdwdqnw2-resale | 2 | $178–$178 |
| pajamas | mid | saxxunderwear.com | DropTemp® Cooling Sleep | $36 | $14.4 | https://www.saxxunderwear.com/products/sxlf44_dnh | 2 | $36–$36 |
| pajamas | mid | unboundmerino.com | Women's Ultrafine Merino Sleep Longsleeve | $98 |  | https://www.unboundmerino.com/products/womens-ultrafine-merino-sleep-longsleeve | 11 | $85–$98 |
| pajamas | premium | alexmill.com | Sleep Shirt in Bi-Stripe | $98 | $49 | https://www.alexmill.com/products/sleep-shirt-in-bi-stripe-in-green-white | 4 | $98–$98 |
| pajamas | premium | clubmonaco.com | Crest Cotton Sleep Set | $168 | $69 | https://www.clubmonaco.com/products/crest-cotton-sleep-set-295102202-403 | 1 | $168–$168 |
| pajamas | premium | cuyana.com | Organic Pima Robe | $98 |  | https://www.cuyana.com/products/organic-pima-robe | 9 | $88–$145 |
| pajamas | premium | eberjey.com | Gisele TENCEL™ Modal Long PJ Set | $158 | $126.4 | https://www.eberjey.com/products/gisele-tencel-modal-long-pj-set-pale-pink-fig | 387 | $148–$198 |
| pajamas | premium | frame-store.com | The Ritz Satin Pajama Shirt -- Brown Shadow Stripe | $578 |  | https://www.frame-store.com/products/the-ritz-satin-pajama-shirt-wp27wsh033-bshd | 3 | $528–$578 |
| pajamas | premium | jennikayne.com | Shearling Moroccan Slipper | $275 |  | https://www.jennikayne.com/products/shearling-moroccan-slipper-chocolate | 1 | $275–$275 |
| pajamas | premium | lunya.co | Washable Silk Tulip Back Set | $188 |  | https://www.lunya.co/products/womens-washable-silk-tulip-back-set-delicate-pink | 30 | $95–$278 |
| pajamas | premium | naadam.co | Breathable Long Sleeve Sleep Tee | $88 |  | https://naadam.co/products/long-sleeve-pajama-tee-womens | 9 | $68–$98 |
| pajamas | premium | reigningchamp.com | Midweight Terry Logo Relaxed Hooded Robe | $158 |  | https://www.reigningchamp.com/products/midweight-terry-logo-relaxed-hooded-robe-black | 11 | $158–$225 |
| pajamas | premium | taylorstitch.com | The Apres Robe in Navy Sashiko | $168 |  | https://www.taylorstitch.com/products/apres-robe-in-navy-sashiko-2510 | 4 | $168–$168 |
| pajamas | premium | woolx.com | Lana Robe | $190 |  | https://www.woolx.com/products/womens-merino-wool-lana-robe | 21 | $150–$220 |
| pajamas | luxury | bodenewyork.com | Astor Pajama Pants - Black | $600 |  | https://www.bodenewyork.com/products/astor-pajama-pants-black | 26 | $550–$650 |
| perf_tee | mass | dickies.com | Cooling Performance Sun Shirt | $39.99 |  | https://www.dickies.com/products/cooling-performance-sun-shirt-dk0sl607esd | 1 | $39.99–$39.99 |
| perf_tee | mass | forever21.com | Active Ruched V-Neck Crop Top | $14.99 |  | https://www.forever21.com/products/01347226 | 7 | $11.99–$15.99 |
| perf_tee | mass | princesspolly.com | Last Run Turtle Neck Fur Top Cream | $55 |  | https://us.princesspolly.com/products/last-run-turtle-neck-fur-top-cream | 3 | $49–$55 |
| perf_tee | mass | trueclassictees.com | Active Crew Neck T-Shirt 3-Pack (3-pack; per unit) | $34.99 | $23.33 | https://www.trueclassictees.com/products/the-standard-performance-crew-neck-3-pack | 2 | $34.99–$34.99 |
| perf_tee | mid | cotopaxi.com | Pulso Tech T-Shirt - Men's | $55 |  | https://www.cotopaxi.com/products/pulso-tech-t-shirt-mens | 10 | $55–$65 |
| perf_tee | mid | knix.com | Momenta Active T-Shirt - Last Call | $50 | $25 | https://www.knix.com/products/momenta-active-t-shirt | 1 | $50–$50 |
| perf_tee | mid | mackweldon.com | Tech Linen Camp Shirt | $128 | $69.99 | https://www.mackweldon.com/products/tech-linen-camp-shirt | 1 | $128–$128 |
| perf_tee | mid | rhoback.com | Blitz Tech Tee 2.0 / Solid - White | $68 |  | https://www.rhoback.com/products/mens-tops-blitz-tech-tee-2-0-solid-white | 8 | $58–$68 |
| perf_tee | mid | unboundmerino.com | Men's Active Merino T-Shirt | $98 |  | https://www.unboundmerino.com/products/active-t-shirt | 1 | $98–$98 |
| perf_tee | mid | untuckit.com | Performance Gironde Shirt | $109 |  | https://www.untuckit.com/products/gironde-ponderosa-pine | 28 | $39.5–$115 |
| perf_tee | premium | 3sixteen.com | Training Cutoff Tee ~ Lime | $55 |  | https://www.3sixteen.com/products/training-cutoff-tee-lime | 4 | $55–$55 |
| perf_tee | premium | clubmonaco.com | Long Sleeve Lightweight Tech Shirt | $148 | $99 | https://www.clubmonaco.com/products/long-sleeve-lightweight-tech-shirt-795101132-105 | 1 | $148–$148 |
| perf_tee | premium | reigningchamp.com | Lightweight Cordura Standard Training T-Shirt | $75 |  | https://www.reigningchamp.com/products/lightweight-cordura-training-shirt-carbon | 1 | $75–$75 |
| perf_tee | luxury | bodenewyork.com | Training Shirt - Black | $210 |  | https://www.bodenewyork.com/products/training-shirt-black | 2 | $210–$210 |
| polo | mass | champion.com | Sport Polo, C Logo | $30 | $22.5 | https://www.champion.com/products/champion-sport-polo-c-logo-bright-white | 6 | $30–$55 |
| polo | mass | forever21.com | Contrast Trim Notch Neck Polo Shirt | $24.99 |  | https://www.forever21.com/products/01408833 | 2 | $24.99–$24.99 |
| polo | mass | freshcleantees.com | Purple Galaxy Torrey Polo | $27 | $14 | https://www.freshcleantees.com/products/purple-galaxy-torrey-polo | 63 | $27–$45 |
| polo | mass | princesspolly.com | Raezer Cinched Polo Long Sleeve Top Grey Stripe | $49 |  | https://us.princesspolly.com/products/raezer-cinched-polo-long-sleeve-top-grey-stripe-1 | 2 | $49–$49 |
| polo | mass | trueclassictees.com | Classic Polo 6-Pack (6-pack; per unit) | $39.99 | $20.83 | https://www.trueclassictees.com/products/tc-classic-polo-6-pack | 51 | $39.99–$39.99 |
| polo | mid | andieswim.com | Mens Recycled Cotton Polo - Recycled Jersey - Heather Grey | $68 | $40 | https://www.andieswim.com/products/mens-recycled-cotton-polo-recycled-cotton-heather-grey | 4 | $68–$98 |
| polo | mid | beyondyoga.com | Sport Active V-Neck Polo | $88 | $56.99 | https://www.beyondyoga.com/products/sport-active-v-neck-polo-cabernet-00ab2-0001 | 8 | $78–$88 |
| polo | mid | cotopaxi.com | Pulso Tech Polo - Men's | $70 | $49 | https://www.cotopaxi.com/products/pulso-tech-polo-mens | 1 | $70–$70 |
| polo | mid | everlane.com | The Pique Polo / Heathered Oat | $98 | $29 | https://www.everlane.com/products/mens-good-earth-cotton-polo-heathered-oat | 23 | $78–$98 |
| polo | mid | mackweldon.com | 2-pack AIRKNITˣ Polo Typhoon Wave Runner / Total Eclipse Night Owl (2-pack; per unit) | $88 | $74.8 | https://www.mackweldon.com/products/2-pack-airknitˣ-polo-typhoon-wave-runner-total-eclipse-night-owl | 17 | $78–$98 |
| polo | mid | marinelayer.com | Air Pocket Polo | $88 | $60 | https://www.marinelayer.com/products/air-pocket-polo-4 | 37 | $84–$118 |
| polo | mid | outdoorvoices.com | Club Polo | $108 |  | https://www.outdoorvoices.com/products/w-club-polo-dusty-pink-stripe | 2 | $108–$108 |
| polo | mid | outerknown.com | Sun Polo | $88 |  | https://www.outerknown.com/products/sun-polo-dolphin-grey | 5 | $78–$98 |
| polo | mid | rhoback.com | The Decoy / Performance Polo / The Decoy - White/Stratus Grey | $105 |  | https://www.rhoback.com/products/mens-tops-performance-polo-the-decoy-white-stratus-grey | 318 | $98–$128 |
| polo | mid | ridgemerino.com | CLEARANCE Men's Journey Merino Wool Polo Shirt | $75 | $52.5 | https://www.ridgemerino.com/products/clearance-mens-journey-merino-wool-polo-shirt | 2 | $75–$75 |
| polo | mid | unboundmerino.com | Men's Merino Polo | $125 |  | https://www.unboundmerino.com/products/merino-polo | 2 | $125–$125 |
| polo | mid | untuckit.com | Performance Polo | $69.5 | $59.5 | https://www.untuckit.com/products/clavidor-ocean-blue | 48 | $49–$84.5 |
| polo | premium | agolde.com | Curren Double Sleeve Polo in Blackened Navy | $188 |  | https://www.agolde.com/products/curren-double-sleeve-polo-blackened-navy | 10 | $158–$188 |
| polo | premium | alexmill.com | Bond St Polo In Cotton Cashmere | $168 | $118 | https://www.alexmill.com/products/bond-st-polo-in-cotton-cashmere-in-cunningham-blue | 25 | $168–$328 |
| polo | premium | apc-us.com | Fitted Striped Polo | $320 | $224 | https://www.apc-us.com/products/fitted-striped-polo-cohlp-f23509_alj | 42 | $240–$350 |
| polo | premium | citizensofhumanity.com | Brea 60's Polo in Pashmina | $228 |  | https://www.citizensofhumanity.com/products/brea-60s-polo-pashmina | 12 | $218–$228 |
| polo | premium | clubmonaco.com | Johnny Collar Polo Shirt | $98 |  | https://www.clubmonaco.com/products/johnny-collar-polo-shirt-795806094-138 | 14 | $98–$98 |
| polo | premium | eberjey.com | Variegated Rib Long Sleeve Polo | $148 |  | https://www.eberjey.com/products/variegated-rib-long-sleeve-polo-dark-heather-grey | 1 | $148–$148 |
| polo | premium | frame-store.com | The Equestrian Polo -- Rich Brass | $298 |  | https://www.frame-store.com/products/the-equestrian-polo-wp27jkt021-rcbr | 16 | $198–$398 |
| polo | premium | jamesperse.com | Brushed Lotus Polo - Pearl | $195 |  | https://www.jamesperse.com/products/brushed-lotus-polo-pearl-mbel3710 | 35 | $135–$225 |
| polo | premium | nililotan.com | FOLEY STRIPE POLO | $590 | $413 | https://www.nililotan.com/products/foley-stripe-polo-charcoal-ivory-stripe | 1 | $590–$590 |
| polo | premium | reigningchamp.com | Solotex Mesh Tiebreak Standard Polo | $98 |  | https://www.reigningchamp.com/products/solotex-mesh-tiebreak-standard-polo-1609-white | 36 | $88–$118 |
| polo | premium | taylorstitch.com | The Pacific Polo in Washed Indigo Pique Stripe | $98 | $68.6 | https://www.taylorstitch.com/products/pacific-polo-in-washed-indigo-pique-stripe-2604 | 27 | $88–$118 |
| polo | premium | velvet-tees.com | JOHNNY POLO | $120 | $42 | https://www.velvet-tees.com/products/johnny-cotton-mesh-short-sleeve-polo | 19 | $90–$145 |
| polo | premium | woolx.com | Preston Polo - Blue Sand Mini Stripe | $110 |  | https://www.woolx.com/products/mens-breathable-merino-wool-striped-polo | 7 | $110–$110 |
| polo | luxury | amiri.com | WOMEN - WOMEN'S SCRIPT KNIT SLIM POLO - Black | $690 |  | https://www.amiri.com/products/script-knit-slim-polo-black | 34 | $590–$770 |
| polo | luxury | bodenewyork.com | Lakewood Polo | $550 |  | https://www.bodenewyork.com/products/lakewood-polo-blue | 42 | $490–$850 |
| polo | luxury | gabrielahearst.com | Frome Polo in Blue Cedar | $1450 |  | https://www.gabrielahearst.com/products/frome-polo-blue-cedar | 4 | $1120–$1950 |
| polo | luxury | stoffa.co | Ribollita Polo (Sage Cotton Mouliné) | $850 |  | https://www.stoffa.co/products/sage-cotton-mouline-ribollita-polo | 72 | $725–$995 |
| polo | luxury | therow.com | Bertram Polo | $1990 | $995 | https://www.therow.com/products/bertram-top-beige | 5 | $1450–$1990 |
| puffer | mass | forever21.com | Quilted Cropped Puffer Vest | $46.99 |  | https://www.forever21.com/products/01324458 | 16 | $39.99–$53.99 |
| puffer | mass | freshcleantees.com | Odyssey Blue Puffer Jacket | $99 | $70 | https://www.freshcleantees.com/products/odyssey-blue-puffer-jacket | 2 | $99–$99 |
| puffer | mass | petalandpup.com | Bradley Patchwork Puffer Jacket - Brown Paisley | $119 | $82.97 | https://www.petalandpup.com/products/bradley-patchwork-puffer-jacket-brown-paisley | 4 | $119–$129 |
| puffer | mass | princesspolly.com | Hollanda Puffer Jacket Black | $95 |  | https://us.princesspolly.com/products/hollanda-puffer-jacket-black | 1 | $95–$95 |
| puffer | mass | windsorstore.com | Plush Status Faux Fur Trim Puffer Jacket | $69.9 |  | https://www.windsorstore.com/products/plush-status-faux-fur-trim-puffer-jacket-06201000150068 | 4 | $69.9–$69.9 |
| puffer | mid | beyondyoga.com | Big Cozy Puffer Vest | $188 | $140.99 | https://www.beyondyoga.com/products/big-cozy-puffer-vest-dark-chocolate-pc2243 | 7 | $178–$198 |
| puffer | mid | cotopaxi.com | Capa Insulated Jacket - Men's | $230 | $115 | https://www.cotopaxi.com/products/capa-insulated-jacket-mens-6 | 82 | $175–$290 |
| puffer | mid | everlane.com | The Parka / Dark Chocolate | $298 | $75 | https://www.everlane.com/products/mens-parka-dark-chocolate | 12 | $228–$298 |
| puffer | mid | mackweldon.com | WARMKNIT AIR Puffer Vest | $168 | $109.99 | https://www.mackweldon.com/products/warmknit-air-puffer-vest | 4 | $168–$248 |
| puffer | mid | marinelayer.com | Travis Sherpa Puffer Jacket | $248 |  | https://www.marinelayer.com/products/travis-sherpa-puffer-jacket | 10 | $248–$248 |
| puffer | mid | outdoorvoices.com | Insulated Jacket | $148 | $102.97 | https://www.outdoorvoices.com/products/m-insulated-jacket-forged-iron | 12 | $148–$298 |
| puffer | mid | outerknown.com | The Northwood Puffer | $348 |  | https://www.outerknown.com/products/the-northwood-puffer-alpine | 5 | $245–$398 |
| puffer | mid | rhoback.com | Cisco Insulated Jacket / Solid - Midnight Green | $178 |  | https://www.rhoback.com/products/womens-tops-cisco-insulated-jacket-solid-midnight-green | 21 | $148–$188 |
| puffer | mid | ridgemerino.com | Women's Alpha Wool Insulated Jacket | $275 |  | https://www.ridgemerino.com/products/womens-alpha-wool-insulated-jacket | 2 | $275–$275 |
| puffer | mid | tenthousand.cc | Insulated Tech Vest | $238 |  | https://www.tenthousand.cc/products/insulated-vest | 2 | $238–$238 |
| puffer | premium | 3sixteen.com | CDW for 3sixteen ~ Wrinkle Nylon Down Vest | $550 |  | https://www.3sixteen.com/products/cdw-for-3sixteen-down-vest | 2 | $550–$550 |
| puffer | premium | alexmill.com | Irving Puffer Vest | $225 |  | https://www.alexmill.com/products/irving-puffer-vest-in-bright-ember | 5 | $225–$425 |
| puffer | premium | apc-us.com | Julie Jacket - Burgundy water-repellent puffer jacket | $695 | $486.5 | https://www.apc-us.com/products/julie-jacket-burgundy-water-repellent-puffer-jacket-paaio-f32065_gac | 11 | $595–$795 |
| puffer | premium | clubmonaco.com | Wool Blend Padded Parka | $498 | $349 | https://www.clubmonaco.com/products/wool-blend-padded-parka-795887533-159 | 6 | $198–$575 |
| puffer | premium | cuyana.com | Wrap Puffer Jacket | $248 |  | https://www.cuyana.com/products/wrap-puffer-jacket | 3 | $248–$248 |
| puffer | premium | jamesperse.com | Y/OSEMITE Reversible Down Jacket - Black/Navy | $495 |  | https://www.jamesperse.com/products/y-osemite-reversible-down-jacket-black-navy | 2 | $495–$495 |
| puffer | premium | naadam.co | Mixed Media Puffer Vest | $325 |  | https://naadam.co/products/mixed-media-puffer-vest | 2 | $325–$325 |
| puffer | premium | nililotan.com | BRINLEY WAXED SHORT PARKA | $1290 |  | https://www.nililotan.com/products/brinley-waxed-short-parka-black | 4 | $1250–$1390 |
| puffer | premium | reigningchamp.com | Element Down Jacket | $375 |  | https://www.reigningchamp.com/products/element-down-jacket-black | 7 | $298–$375 |
| puffer | premium | taylorstitch.com | The Down Vest in Khaki Waxed Ripstop | $598 |  | https://www.taylorstitch.com/products/down-vest-in-khaki-waxed-ripstop-2610 | 2 | $598–$598 |
| puffer | premium | velvet-tees.com | HUNTER PARKA | $288 |  | https://www.velvet-tees.com/products/hunter-cotton-canvas-parka | 2 | $288–$288 |
| puffer | luxury | amiri.com | BONES DOWN JACKET - Dark Brown | $1390 |  | https://www.amiri.com/products/bones-down-jacket-dark-brown | 13 | $1290–$1490 |
| puffer | luxury | bodenewyork.com | Seattle Puffer Jacket - Black | $1600 |  | https://www.bodenewyork.com/products/seattle-puffer-jacket-black-1 | 4 | $1250–$1680 |
| puffer | luxury | stoffa.co | Down Parka (Navy Guarnissage Cashmere) | $5495 |  | https://www.stoffa.co/products/navy-guarnissage-cashmere-down-parka | 2 | $5495–$5495 |
| rain_shell | mass | petalandpup.com | Marissa Anorak Jacket - Khaki | $109 |  | https://www.petalandpup.com/products/marissa-anorak-jacket-khaki | 1 | $109–$109 |
| rain_shell | mass | princesspolly.com | Zaylla Hooded Windbreaker Jacket Check | $105 |  | https://us.princesspolly.com/products/zaylla-hooded-windbreaker-jacket-check | 7 | $95–$110 |
| rain_shell | mid | cotopaxi.com | Cielo Rain Jacket - Men's | $145 | $72.5 | https://www.cotopaxi.com/products/cielo-rain-jacket-mens-copy | 34 | $125–$155 |
| rain_shell | mid | everlane.com | The Anorak / Black | $198 | $50 | https://www.everlane.com/products/womens-new-renew-anorak-jacket-black | 1 | $198–$198 |
| rain_shell | mid | marinelayer.com | The Pierce Ripstop Windbreaker | $178 |  | https://www.marinelayer.com/products/the-pierce-ripstop-windbreaker | 3 | $168–$178 |
| rain_shell | mid | outdoorvoices.com | Windbreaker Jacket | $108 |  | https://www.outdoorvoices.com/products/m-windbreaker-jacket-3-tea-tree-elmwood-seaside | 1 | $108–$108 |
| rain_shell | mid | outerknown.com | Evolution Windbreaker - Outerworn | $168 | $135 | https://www.outerknown.com/products/evolution-windbreaker-9x2hwdkyla-resale | 1 | $168–$168 |
| rain_shell | mid | ridgemerino.com | Women's Windshifter Ultralight Wind Shell Jacket | $150 |  | https://www.ridgemerino.com/products/womens-windbreaker | 2 | $150–$150 |
| rain_shell | mid | tenthousand.cc | Waterproof Shell Jacket | $298 |  | https://www.tenthousand.cc/products/tactical-waterproof-shell-jacket | 1 | $298–$298 |
| rain_shell | premium | agolde.com | Marshall Windbreaker in Millstone | $398 |  | https://www.agolde.com/products/marshall-windbreaker-millstone | 6 | $388–$398 |
| rain_shell | premium | apc-us.com | Valery Windbreaker Jacket (M) | $530 | $265 | https://www.apc-us.com/products/valery-windbreaker-jacket-m-psanj-m32029_eag | 11 | $500–$530 |
| rain_shell | premium | citizensofhumanity.com | Cropped Nylon Windbreaker in Brown | $495 |  | https://www.citizensofhumanity.com/products/cropped-nylon-windbreaker-brown | 1 | $495–$495 |
| rain_shell | premium | cuyana.com | Pleat-Back Anorak | $328 |  | https://www.cuyana.com/products/pleat-back-anorak-pima-modal-blend-gold | 2 | $328–$328 |
| rain_shell | premium | frame-store.com | The Tennis Windbreaker -- Ace Red | $598 | $358 | https://www.frame-store.com/products/the-tennis-windbreaker-wf26wja011-acer | 1 | $598–$598 |
| rain_shell | premium | nililotan.com | CLYDE HOODED WINDBREAKER | $790 | $553 | https://www.nililotan.com/products/clyde-hooded-windbreaker | 5 | $790–$950 |
| rain_shell | premium | reigningchamp.com | Gore-Tex® Windstopper Pivot Jacket | $265 |  | https://www.reigningchamp.com/products/gore-tex-windstopper-pivot-jacket-black | 4 | $265–$398 |
| rain_shell | premium | taylorstitch.com | The Squall Anorak in Navy Twill | $188 | $112.8 | https://www.taylorstitch.com/products/squall-anorak-in-navy-twill-2605 | 2 | $188–$188 |
| rain_shell | premium | woolx.com | Cooper Windbreaker - Saddleback | $220 |  | https://www.woolx.com/products/temperature-regulating-merino-wool-cooper-windbreaker | 9 | $220–$220 |
| rain_shell | luxury | amiri.com | MA QUAD WINDBREAKER - Stone Blue | $1190 |  | https://www.amiri.com/products/ma-quad-windbreaker-stone-blue | 6 | $1190–$1190 |
| rain_shell | luxury | bodenewyork.com | Reflective Rain Coat | $975 |  | https://www.bodenewyork.com/products/reflective-rain-coat-grey-reflective | 2 | $975–$975 |
| rain_shell | luxury | stoffa.co | Anorak (Bone Stonewashed Cotton Canvas) | $750 |  | https://www.stoffa.co/products/bone-stonewashed-cotton-canvas-anorak | 10 | $700–$800 |
| shirt_blouse | mass | champion.com | Long Sleeve Rugby Shirt with Twill Collar, Embroided C Logo | $45 | $33.75 | https://www.champion.com/products/champion-long-sleeve-rugby-shirt-with-twill-collar-embroided-c-logo-deep-navy | 8 | $45–$55 |
| shirt_blouse | mass | dickies.com | Dickies x Budweiser® Washed Twill Long Sleeved Work Shirt | $50 | $37.5 | https://www.dickies.com/products/dickies-x-budweiser-r-washed-twill-long-sleeved-work-shirt-dk0di0550dn | 57 | $39.99–$64.99 |
| shirt_blouse | mass | forever21.com | Striped Knit Collared Shirt | $29.99 |  | https://www.forever21.com/products/01409620 | 21 | $24.99–$32.99 |
| shirt_blouse | mass | petalandpup.com | Carol Lace Shirt - White | $79 | $55.97 | https://www.petalandpup.com/products/carol-lace-shirt-white | 26 | $70–$80 |
| shirt_blouse | mass | princesspolly.com | Vallie Long Sleeve Cinched Waist Shirt Check | $59 |  | https://us.princesspolly.com/products/vallie-long-sleeve-cinched-waist-shirt-check | 10 | $55–$59 |
| shirt_blouse | mass | trueclassictees.com | Black Stretch Oxford Long Sleeve Shirt | $59.99 | $29.99 | https://www.trueclassictees.com/products/black-stretch-oxford-long-sleeve-button-up-shirt | 5 | $59.99–$64.99 |
| shirt_blouse | mid | andieswim.com | Aura Mini Shirt - Black | $139 |  | https://www.andieswim.com/products/aura-mini-shirt-black | 6 | $128–$139 |
| shirt_blouse | mid | beyondyoga.com | Day to Night Wool Men's Shirt Jacket | $228 |  | https://www.beyondyoga.com/products/day-to-night-wool-mens-shirt-jacket-dusty-forest-0074r-0002 | 8 | $228–$228 |
| shirt_blouse | mid | cotopaxi.com | Solta Long-Sleeve Sun Shirt - Women's | $85 | $59.5 | https://www.cotopaxi.com/products/solta-long-sleeve-sun-shirt-womens | 31 | $75–$90 |
| shirt_blouse | mid | everlane.com | The Canvas Organic Cotton Overshirt / Olive | $118 | $30 | https://www.everlane.com/products/mens-canvas-organic-cotton-olive | 106 | $98–$128 |
| shirt_blouse | mid | frankiesbikinis.com | Clover Blouse - Fresh Florals | $140 | $98 | https://www.frankiesbikinis.com/products/clover-blouse-fresh-florals | 18 | $130–$150 |
| shirt_blouse | mid | goodlifeclothing.com | 4Corner Linen Snap Shirt | $175 | $52.5 | https://www.goodlifeclothing.com/products/4corner-linen-snap-shirt-black | 11 | $175–$175 |
| shirt_blouse | mid | knix.com | Linen Beach Shirt | $75 |  | https://www.knix.com/products/oversized-beach-shirt | 1 | $75–$75 |
| shirt_blouse | mid | mackweldon.com | ACE Overshirt | $168 |  | https://www.mackweldon.com/products/ace-overshirt | 8 | $118–$198 |
| shirt_blouse | mid | marinelayer.com | Tahoe Flannel Shirt | $138 |  | https://www.marinelayer.com/products/tahoe-flannel-shirt-8 | 82 | $128–$138 |
| shirt_blouse | mid | outdoorvoices.com | SolarCool Tourist Shirt | $78 | $38.97 | https://www.outdoorvoices.com/products/w-solarcool-camp-collar-orchid-check | 5 | $78–$78 |
| shirt_blouse | mid | outerknown.com | The Lightweight Weekend Shirt - FINAL SALE | $128 | $76.8 | https://www.outerknown.com/products/the-lightweight-weekend-shirt-hazy-sea-stripe | 87 | $98–$148 |
| shirt_blouse | mid | rhoback.com | Summit Fleece Shirt Jacket / Solid - Fleet Navy (Women) | $154 |  | https://www.rhoback.com/products/womens-tops-summit-fleece-shirt-jacket-solid-fleet-navy | 8 | $154–$158 |
| shirt_blouse | mid | ridgemerino.com | Women's Pursuit Ultralight Long Sleeve Merino Shirt | $80 |  | https://www.ridgemerino.com/products/womens-pursuit-ultralight-long-sleeve-merino-shirt | 9 | $80–$160 |
| shirt_blouse | mid | tenthousand.cc | Tactical Shirt | $78 |  | https://www.tenthousand.cc/products/tactical-shirt | 11 | $78–$88 |
| shirt_blouse | mid | unboundmerino.com | Women's Merino Linen Shirt | $198 | $168 | https://www.unboundmerino.com/products/womens-merino-linen-shirt | 3 | $188–$198 |
| shirt_blouse | mid | untuckit.com | Ultrasoft Flannel Shirt | $105 |  | https://www.untuckit.com/products/hartsford-green | 125 | $98–$115 |
| shirt_blouse | premium | 3sixteen.com | Vacation Shirt ~ Almond Linen | $220 |  | https://www.3sixteen.com/products/vacation-shirt-almond-linen | 44 | $220–$240 |
| shirt_blouse | premium | agolde.com | Craven Shirt in Digital | $278 |  | https://www.agolde.com/products/craven-shirt-digital | 21 | $268–$348 |
| shirt_blouse | premium | alexmill.com | Jo Striped Shirt In Cotton Poplin | $165 |  | https://www.alexmill.com/products/jo-striped-shirt-in-cotton-poplin-in-coastal-blue | 83 | $145–$185 |
| shirt_blouse | premium | apc-us.com | Malo Shirt - Loose-fit almond green striped shirt | $350 | $245 | https://www.apc-us.com/products/malo-shirt-loose-fit-almond-green-striped-shirt-cohsb-h12532_kac | 72 | $310–$395 |
| shirt_blouse | premium | citizensofhumanity.com | Long Sleeve Cairo Shirt in Brown | $298 |  | https://www.citizensofhumanity.com/products/long-sleeve-cairo-shirt-brown | 43 | $258–$328 |
| shirt_blouse | premium | clubmonaco.com | Long Sleeve Pique Oxford Knit Shirt | $118 | $89 | https://www.clubmonaco.com/products/long-sleeve-pique-oxford-knit-shirt-795875741-106 | 24 | $118–$129.5 |
| shirt_blouse | premium | cuyana.com | Silk Long Sleeve Blouse | $165 |  | https://www.cuyana.com/products/silk-long-sleeve-blouse | 17 | $145–$175 |
| shirt_blouse | premium | frame-store.com | The Charles Shirt | $448 |  | https://www.frame-store.com/products/the-charles-shirt | 121 | $298–$498 |
| shirt_blouse | premium | jamesperse.com | Plaid Flannel Cropped Shirt - Grey Brown Mix Plaid | $395 |  | https://www.jamesperse.com/products/plaid-flannel-cropped-shirt-grey-brown-mix-plaid-wjsp3396 | 50 | $265–$550 |
| shirt_blouse | premium | jennikayne.com | Harper Blouse | $325 |  | https://www.jennikayne.com/products/harper-blouse-warm-ivory | 6 | $325–$325 |
| shirt_blouse | premium | lunya.co | Linen Embroidered Eyelet Shirt | $178 |  | https://www.lunya.co/products/womens-linen-embroidered-eyelet-shirt-whisper-blue | 2 | $178–$178 |
| shirt_blouse | premium | naadam.co | Brushed Cotton Shirt Jacket | $238 |  | https://naadam.co/products/brushed-cotton-shirt-jacket | 1 | $238–$238 |
| shirt_blouse | premium | nililotan.com | ELIO COTTON SHIRT | $490 |  | https://www.nililotan.com/products/elio-shirt-white | 112 | $390–$650 |
| shirt_blouse | premium | reigningchamp.com | Buffalo Check Union Shirt | $148 |  | https://www.reigningchamp.com/products/buffalo-check-union-shirt-black-ruby | 43 | $128–$178 |
| shirt_blouse | premium | taylorstitch.com | The Crater Shirt in Brick Plaid | $148 | $103.6 | https://www.taylorstitch.com/products/crater-shirt-in-brick-plaid-2509 | 202 | $138–$168 |
| shirt_blouse | premium | velvet-tees.com | CLEMENTINE DENIM SHIRT | $188 | $150 | https://www.velvet-tees.com/products/clementine-denim-button-up-shirt | 62 | $168–$218 |
| shirt_blouse | premium | woolx.com | Easton Crew Neck Shirt | $145 |  | https://www.woolx.com/products/mens-merino-wool-easton-top | 6 | $145–$230 |
| shirt_blouse | luxury | amiri.com | MA QUAD CAMP SHIRT - Terracotta | $950 |  | https://www.amiri.com/products/ma-quad-camp-shirt-terracotta | 80 | $790–$1050 |
| shirt_blouse | luxury | bodenewyork.com | Cherry Lane Beaded Shirt | $690 |  | https://www.bodenewyork.com/products/cherry-lane-beaded-shirt-white | 198 | $550–$850 |
| shirt_blouse | luxury | gabrielahearst.com | Cruz Shirt in Bordeaux Silk Satin | $1860 |  | https://www.gabrielahearst.com/products/cruz-shirt-bordeaux-silk-satin | 56 | $1490–$3100 |
| shirt_blouse | luxury | proenzaschouler.com | Caroline Shirt in Crinkled Crepe | $495 | $250 | https://www.proenzaschouler.com/products/caroline-shirt-in-crinkled-crepe-black | 12 | $490–$950 |
| shirt_blouse | luxury | stoffa.co | Spread Collar Shirt (Pearl Cotton Silk Slub) | $675 |  | https://www.stoffa.co/products/pearl-cotton-silk-slub-spread-collar-shirt | 338 | $575–$1895 |
| shirt_blouse | luxury | therow.com | Anthony Shirt | $1520 | $610 | https://www.therow.com/products/anthony-shirt-brown | 62 | $1290–$1750 |
| shorts | mass | champion.com | 9" Lightweight Lounge Shorts, C Patch Logo - Big & Tall | $30 | $22.5 | https://www.champion.com/products/champion-9-lightweight-lounge-shorts-c-patch-logo-big-and-tall-new-manhattan-mist-heather | 76 | $25–$35 |
| shorts | mass | dickies.com | FLEX Slim Fit Short Sleeve Work Shirt | $29.99 |  | https://www.dickies.com/products/flex-slim-fit-short-sleeve-work-shirt-dk0ws6730bk | 135 | $19.99–$44.99 |
| shorts | mass | forever21.com | Striped Textured Knit Shorts | $24.99 | $10 | https://www.forever21.com/products/01409642 | 83 | $17.99–$31.99 |
| shorts | mass | freshcleantees.com | Short Sleeve Button Up Cool Tones 3-Pack (3-pack; per unit) | $49 | $36.33 | https://www.freshcleantees.com/products/short-sleeve-button-up-summer-essentials-3-pack | 63 | $39–$49 |
| shorts | mass | petalandpup.com | Crossroads Short - Reverie Vintage | $75 | $37.97 | https://www.petalandpup.com/products/crossroads-short-reverie-vintage | 61 | $59–$89 |
| shorts | mass | princesspolly.com | Lakenn Micro Tailored Skort Black | $49 |  | https://us.princesspolly.com/products/lakenn-micro-tailored-skort-black | 93 | $45–$59 |
| shorts | mass | trueclassictees.com | Navy Tall Active Curved Hem Crew | $34.99 | $29.99 | https://www.trueclassictees.com/products/navy-tall-active-curved-hem-crew | 415 | $34.99–$39.99 |
| shorts | mass | windsorstore.com | Buckle Up Babe Belted Faux Leather Mini Skort | $42.9 |  | https://www.windsorstore.com/products/pu-mini-skort-w-belted-detail-06403000165020 | 78 | $36.9–$46.9 |
| shorts | mid | andieswim.com | Womens Vintage Jersey Short Sleeve Tee - Recycled Cotton Jersey - White | $54 |  | https://www.andieswim.com/products/womens-vintage-jersey-short-sleeve-tee-recycled-cotton-jersey-white | 45 | $46–$58 |
| shorts | mid | beyondyoga.com | Solemate™ 2.5" Short | $78 |  | https://www.beyondyoga.com/products/solemate-2-5-short-cabernet-007gw-0023 | 58 | $68–$78 |
| shorts | mid | cotopaxi.com | Brinco Short - Solid - Women's | $70 | $35 | https://www.cotopaxi.com/products/brinco-short-solid-womens-2 | 45 | $70–$75 |
| shorts | mid | everlane.com | The Utility Short / Bone | $88 | $22 | https://www.everlane.com/products/womens-organic-way-high-short-bone | 47 | $75–$98 |
| shorts | mid | frankiesbikinis.com | x JENNIE Nora Mesh Shorts - Comet | $110 | $77 | https://www.frankiesbikinis.com/products/x-jennie-nora-mesh-shorts-comet | 35 | $95–$120 |
| shorts | mid | girlfriend.com | Café High-Rise Run Short | $68 |  | https://girlfriend.com/products/cafe-high-rise-run-short | 20 | $38–$68 |
| shorts | mid | goodlifeclothing.com | Stretch Poly Twill Short | $135 | $40.5 | https://www.goodlifeclothing.com/products/stretch-poly-twill-short-olive-night | 6 | $135–$135 |
| shorts | mid | knix.com | Mesh Short Sleeve Top | $45 |  | https://www.knix.com/products/mesh-short-sleeve-top | 25 | $40–$65 |
| shorts | mid | lakepajamas.com | DreamModal® Reverie Long-Short Set in English Navy | $118 |  | https://www.lakepajamas.com/products/english-navy-dreammodal-reverie-long-short-set | 78 | $98–$124 |
| shorts | mid | mackweldon.com | AquaTerra Short | $98 | $32.99 | https://www.mackweldon.com/products/aquaterra-short | 33 | $88–$118 |
| shorts | mid | marinelayer.com | 6" Saturday Dobby Short | $98 | $75 | https://www.marinelayer.com/products/saturday-dobby-short-7 | 63 | $84–$108 |
| shorts | mid | outdoorvoices.com | Zephyr 5" Short | $58 | $34.99 | https://www.outdoorvoices.com/products/m-zephyr-5-short-reservoir | 61 | $48–$78 |
| shorts | mid | outerknown.com | Seventyseven Cord Utility Shorts | $98 |  | https://www.outerknown.com/products/seventyseven-cord-utility-shorts-island-leaf | 36 | $88–$98 |
| shorts | mid | rhoback.com | All-Active Short / Solid - Everest Grey | $78 |  | https://www.rhoback.com/products/mens-bottoms-all-active-short-solid-everest-grey-lined | 34 | $74–$105 |
| shorts | mid | ridgemerino.com | Women's Hilltop Merino Wool High Waisted Bike Shorts | $75 | $45 | https://www.ridgemerino.com/products/womens-hilltop-bike-shorts | 4 | $75–$100 |
| shorts | mid | stance.com | COMPLEX SHORT | $65 | $58.9 | https://www.stance.com/products/complex-short | 6 | $65–$65 |
| shorts | mid | tenthousand.cc | Tactical Short / 5-inch | $98 |  | https://www.tenthousand.cc/products/tactical-short-5-inch | 25 | $98–$98 |
| shorts | mid | unboundmerino.com | Men's Relaxed Short Sleeve Merino Button-Up | $158 |  | https://www.unboundmerino.com/products/mens-relaxed-short-sleeve-merino-button-up | 8 | $138–$165 |
| shorts | mid | untuckit.com | Performance Short-Sleeve Nouveau Shirt - FINAL SALE | $59 |  | https://www.untuckit.com/products/nouveau | 67 | $49.5–$79.5 |
| shorts | premium | 3sixteen.com | Short Sleeve Loop Shirt ~ Red Microcheck | $175 |  | https://www.3sixteen.com/products/short-sleeve-loop-shirt-red-microcheck | 35 | $155–$175 |
| shorts | premium | agolde.com | Parker Long Short in Enamour | $158 |  | https://www.agolde.com/products/parker-long-short-enamour | 43 | $148–$178 |
| shorts | premium | alexmill.com | Carleen x Alex Mill Short Brooks Jacket | $598 |  | https://www.alexmill.com/products/carleen-x-alex-mill-short-brooks-jacket-multi15 | 18 | $58–$598 |
| shorts | premium | apc-us.com | Ross short-sleeve shirt | $270 | $135 | https://www.apc-us.com/products/ross-short-sleeve-shirt-coheh-h12541_iak | 20 | $245–$295 |
| shorts | premium | citizensofhumanity.com | Everyday Short Sleeve Tee in Indigo | $108 |  | https://www.citizensofhumanity.com/products/everyday-short-sleeve-tee-indigo | 26 | $98–$228 |
| shorts | premium | clubmonaco.com | Short Sleeve Camp Collar Seersucker Shirt | $98 | $79 | https://www.clubmonaco.com/products/short-sleeve-camp-collar-seersucker-shirt-795100013-400 | 50 | $98–$128 |
| shorts | premium | cuyana.com | French Terry Short Sleeve Sweatshirt | $78 |  | https://www.cuyana.com/products/french-terry-short-sleeve-sweatshirt | 9 | $78–$115 |
| shorts | premium | eberjey.com | Gisele TENCEL™ Modal Ruffle Cami & Shortie Short Set | $128 |  | https://www.eberjey.com/products/gisele-tencel-modal-ruffle-cami-short-set-ice-blue | 47 | $98–$228 |
| shorts | premium | frame-store.com | The Crochet Captain Short -- Cream Multi | $348 | $243 | https://www.frame-store.com/products/the-crochet-captain-short-we26kst003-crem | 23 | $248–$498 |
| shorts | premium | jamesperse.com | French Terry Sweat Short - Heather Grey | $225 |  | https://www.jamesperse.com/products/french-terry-sweat-short-heather-grey-wdft4359 | 126 | $165–$265 |
| shorts | premium | jennikayne.com | Low Slung Short | $185 |  | https://www.jennikayne.com/products/low-slung-short-vintage-white | 8 | $158–$235 |
| shorts | premium | lunya.co | Soft Modal Rib Tee Short Set | $128 |  | https://www.lunya.co/products/womens-soft-modal-rib-tee-short-set-immersed-black | 57 | $88–$218 |
| shorts | premium | naadam.co | Cashmino Cable Short | $150 | $49 | https://naadam.co/products/merino-cashmere-cable-short | 17 | $148–$168 |
| shorts | premium | nililotan.com | HARLEY STRIPED SHORT | $370 | $222 | https://www.nililotan.com/products/harley-striped-short | 18 | $350–$450 |
| shorts | premium | reigningchamp.com | 4-Way Stretch Nylon Combo Standard Training Short 5” | $88 |  | https://www.reigningchamp.com/products/4-way-stretch-nylon-combo-training-standard-short-5-carbon | 26 | $78–$118 |
| shorts | premium | solidandstriped.com | Remi Short Classic Eyelet Soft Iris | $148 |  | https://www.solidandstriped.com/products/remi-short-classic-eyelet-soft-iris | 45 | $128–$168 |
| shorts | premium | taylorstitch.com | The Short Sleeve Rugby Shirt in Port Stripe | $118 | $59 | https://www.taylorstitch.com/products/short-sleeve-rugby-shirt-in-port-stripe-2605 | 89 | $98–$128 |
| shorts | premium | velvet-tees.com | JENIFER SHORT | $168 | $100.8 | https://www.velvet-tees.com/products/jenifer-mesh-cotton-knit-short | 18 | $148–$170 |
| shorts | premium | woolx.com | Merino Flex® Dani Bike Shorts | $115 |  | https://www.woolx.com/products/womens-merino-wool-bike-shorts-dani | 23 | $110–$125 |
| shorts | luxury | amiri.com | AMIRI PANELS KNIT SHORT - Black | $750 |  | https://www.amiri.com/products/amiri-lasso-knit-short-black | 53 | $590–$850 |
| shorts | luxury | bodenewyork.com | Heart Deco Short Sleeve Shirt - Red/White | $500 |  | https://www.bodenewyork.com/products/heart-deco-short-sleeve-shirt-red-white | 129 | $450–$590 |
| shorts | luxury | gabrielahearst.com | Caius Knit Short Sleeve Polo in Citrine Cashmere Silk | $750 |  | https://www.gabrielahearst.com/products/caius-knit-short-sleeve-polo-citrine-cashmere-silk | 7 | $490–$750 |
| shorts | luxury | khaite.com | Robbie Short in Black | $1080 | $648 | https://www.khaite.com/products/robbie-short-in-black | 13 | $690–$1280 |
| shorts | luxury | proenzaschouler.com | Clio Short in Poplin | $395 | $200 | https://www.proenzaschouler.com/products/clio-short-in-poplin-spruce | 8 | $185–$450 |
| shorts | luxury | stoffa.co | Drawstring Short (Taupe Undyed Wool) | $550 |  | https://www.stoffa.co/products/taupe-undyed-wool-wide-drawstring-short | 72 | $475–$695 |
| shorts | luxury | therow.com | Zinnia Short | $1100 | $440 | https://www.therow.com/products/zinnia-short-black | 15 | $750–$1250 |
| skirt | mass | dickies.com | Women's Union Wrap Skirt | $74.99 | $54.95 | https://www.dickies.com/products/womens-union-wrap-skirt-dk0a88pablk | 5 | $64.99–$74.99 |
| skirt | mass | forever21.com | Lace Bow Column Maxi Skirt | $27.99 | $10.98 | https://www.forever21.com/products/01298661 | 77 | $19.99–$34.99 |
| skirt | mass | petalandpup.com | Margurita Gradient Midi Skirt - Aqua | $79 | $55.97 | https://www.petalandpup.com/products/margurita-gradient-midi-skirt-aqua | 113 | $69–$99 |
| skirt | mass | princesspolly.com | Anjelena Faux Leather Midi Skirt Red | $59 |  | https://us.princesspolly.com/products/anjelena-faux-leather-midi-skirt-red | 55 | $49–$65 |
| skirt | mass | windsorstore.com | Make Them Stare Rhinestone Knit Mini Skirt | $39.9 |  | https://www.windsorstore.com/products/make-them-stare-rhinestone-knit-mini-skirt-06501000238056 | 41 | $36.9–$46.9 |
| skirt | mid | andieswim.com | Womens Stevie Tiered Maxi Skirt - Cotton Poplin - Purple Ghost Floral | $128 | $51 | https://www.andieswim.com/products/womens-stevie-tiered-maxi-skirt-cotton-poplin-purple-ghost-floral | 4 | $128–$128 |
| skirt | mid | beyondyoga.com | Flounce This Way Skirt | $88 | $43.5 | https://www.beyondyoga.com/products/flounce-this-way-skirt-sangria-0074y-0004 | 7 | $88–$88 |
| skirt | mid | cotopaxi.com | Losdos Skirt - Women's | $85 | $51 | https://www.cotopaxi.com/products/losdos-skirt-womens | 1 | $85–$85 |
| skirt | mid | everlane.com | The Circle Mini Skirt / Navy | $118 | $24 | https://www.everlane.com/products/womens-circle-mini-skirt-navy | 11 | $118–$138 |
| skirt | mid | frankiesbikinis.com | Maribel Floral Mini Skirt - Watercolor | $130 | $91 | https://www.frankiesbikinis.com/products/maribel-floral-mini-skirt-watercolor | 16 | $125–$145 |
| skirt | mid | knix.com | Crochet-Knit Beach Skirt - Last Call | $58 | $40.6 | https://www.knix.com/products/crochet-knit-beach-skirt | 3 | $50–$58 |
| skirt | mid | lakepajamas.com | Novel Skirt Set in Syrah | $278 |  | https://www.lakepajamas.com/products/syrah-novel-skirt-set | 9 | $248–$288 |
| skirt | mid | marinelayer.com | Lana Button-Through Skirt | $108 | $85 | https://www.marinelayer.com/products/lana-button-through-skirt-1 | 25 | $98–$138 |
| skirt | mid | outdoorvoices.com | Stardust Skirt | $68 | $24.97 | https://www.outdoorvoices.com/products/w-stardust-skirt-joggy-green | 2 | $68–$68 |
| skirt | mid | outerknown.com | Finley Skirt - Outerworn | $147 | $110 | https://www.outerknown.com/products/finley-skirt-resale-1 | 3 | $128–$147 |
| skirt | mid | untuckit.com | Sequined Celine Skirt | $118 |  | https://www.untuckit.com/products/celine | 7 | $99–$118 |
| skirt | premium | agolde.com | Hikson Skirt (Recycled Leather) in Madera | $338 |  | https://www.agolde.com/products/hikson-skirt-madera | 2 | $338–$338 |
| skirt | premium | alexmill.com | Sarah Skirt In Cotton | $175 |  | https://www.alexmill.com/products/sarah-skirt-in-cotton-in-plum | 6 | $175–$175 |
| skirt | premium | apc-us.com | Denim Split Skirt | $340 | $170 | https://www.apc-us.com/products/denim-split-skirt-coeug-f06503_aac | 13 | $320–$370 |
| skirt | premium | citizensofhumanity.com | Lace Trimmed Japanese Hammered Satin Skirt in Black | $298 |  | https://www.citizensofhumanity.com/products/lace-trimmed-skirt-black | 14 | $258–$428 |
| skirt | premium | clubmonaco.com | Diamond Pointelle Skirt | $178 | $119 | https://www.clubmonaco.com/products/diamond-pointelle-skirt-295101118-412 | 33 | $159.5–$228 |
| skirt | premium | cuyana.com | Front Slit Maxi Skirt | $228 |  | https://www.cuyana.com/products/front-slit-maxi-skirt | 19 | $178–$268 |
| skirt | premium | frame-store.com | The Silk Siren Skirt -- Dark Leopard Multi | $448 | $313 | https://www.frame-store.com/products/the-silk-siren-skirt-wf26wsk012-dklm | 14 | $448–$648 |
| skirt | premium | jamesperse.com | Drawstring Denim Mini Skirt - Blue Wash | $295 |  | https://www.jamesperse.com/products/drawstring-denim-mini-skirt-blue-wash-wdcl5002 | 13 | $250–$395 |
| skirt | premium | jennikayne.com | Jacquard Nina Slip Skirt | $325 |  | https://www.jennikayne.com/products/jacquard-nina-slip-skirt-pine | 16 | $275–$395 |
| skirt | premium | naadam.co | Cotton Silk Pointelle Skirt | $265 | $133 | https://naadam.co/products/cotton-silk-pointelle-skirt | 2 | $265–$265 |
| skirt | premium | nililotan.com | NIKA KNITTED SKIRT | $1190 | $833 | https://www.nililotan.com/products/nika-knitted-skirt-ivory | 7 | $550–$1190 |
| skirt | premium | solidandstriped.com | Demi Laced Tie Skirt Sol | $178 |  | https://www.solidandstriped.com/products/demi-laced-tie-skirt-sol | 43 | $168–$228 |
| skirt | premium | velvet-tees.com | CHESSA SKIRT | $198 | $119 | https://www.velvet-tees.com/products/chessa-cotton-poplin-a-line-maxi-skirt | 35 | $186–$228 |
| skirt | premium | woolx.com | Topanga Skort - Black | $160 |  | https://www.woolx.com/products/topanga-merino-wool-skort-black | 9 | $160–$178 |
| skirt | luxury | amiri.com | WOMEN - WOMEN'S SCRIPT STRIPED KNIT MINI SKIRT - Dark Earth | $690 |  | https://www.amiri.com/products/script-striped-knit-mini-skirt-dark-earth | 14 | $590–$690 |
| skirt | luxury | bodenewyork.com | Moonflower Jacquard Skirt - Black | $650 |  | https://www.bodenewyork.com/products/moonflower-jacquard-skirt-black | 30 | $550–$1200 |
| skirt | luxury | gabrielahearst.com | Pierre Maxi Skirt in Black Silk Satin | $2450 |  | https://www.gabrielahearst.com/products/pierre-skirt-black-silk-satin | 49 | $1850–$3740 |
| skirt | luxury | khaite.com | Inez Skirt in Cream Linen | $2200 |  | https://www.khaite.com/products/inez-skirt-in-cream-linen | 62 | $1680–$3600 |
| skirt | luxury | proenzaschouler.com | Naia Skirt in Viscose Satin Jersey | $990 | $495 | https://www.proenzaschouler.com/products/naia-skirt-in-viscose-satin-jersey-moss | 79 | $525–$1290 |
| skirt | luxury | therow.com | Noella Skirt | $1800 | $900 | https://www.therow.com/products/noella-skirt-dune | 33 | $1590–$2400 |
| socks | mass | forever21.com | Jeep® Striped Ankle Socks | $7.99 |  | https://www.forever21.com/products/01386118 | 1 | $7.99–$7.99 |
| socks | mass | princesspolly.com | Avenza Crew Sock Pack White / Brown | $20 |  | https://us.princesspolly.com/products/avenza-crew-sock-pack-white-brown | 2 | $20–$20 |
| socks | mass | windsorstore.com | Pretty In Lace Trim Knee High Socks | $10.9 |  | https://www.windsorstore.com/products/pretty-in-lace-trim-knee-high-socks-07306000061012 | 2 | $10.9–$10.9 |
| socks | mid | allbirds.com | Anytime Ankle Sock - Blizzard/Royal Blue | $16 |  | https://www.allbirds.com/products/anytime-ankle-sock-blizzard-royal-blue | 28 | $14–$18 |
| socks | mid | andieswim.com | Womens Crew Sock - Cotton Blend - Misty Ribbed Tie Dye | $14 |  | https://www.andieswim.com/products/womens-crew-sock-cotton-blend-sepia-watercolor | 9 | $14–$14 |
| socks | mid | cotopaxi.com | Contiguo Mid-Calf Sock | $25 |  | https://www.cotopaxi.com/products/contiguo-mid-calf-sock | 2 | $25–$25 |
| socks | mid | darntough.com | Men's Letterman Crew  Lightweight Lifestyle Sock-Last Chance | $25 |  | https://www.darntough.com/products/mens-merino-wool-letterman-crew-lightweight-lifestyle-socks | 265 | $22–$26 |
| socks | mid | everlane.com | Cashmere Socks / Heather Light Taupe | $58 | $35 | https://www.everlane.com/products/u-accs-cash-sock-moro-beige | 4 | $12.67–$58 |
| socks | mid | knix.com | Ankle Socks (White)* | $20 |  | https://www.knix.com/products/ankle-socks-white-reward | 15 | $12.5–$22 |
| socks | mid | mackweldon.com | 5-Pack AIRKNITˣ Ankle Socks (5-pack; per unit) | $18 | $16.74 | https://www.mackweldon.com/products/5-pack-airknitˣ-ankle-socks | 76 | $16–$24 |
| socks | mid | marinelayer.com | Crew Sock | $15 |  | https://www.marinelayer.com/products/crew-sock-39 | 38 | $15–$15 |
| socks | mid | outdoorvoices.com | OV Rec Ankle Tipped Sock | $12 | $6.99 | https://www.outdoorvoices.com/products/ov-rec-ankle-tipped-sock-black | 17 | $12–$14 |
| socks | mid | rhoback.com | Stratus Performance Half Crew Socks / Solid - White - Pure Blue | $20 |  | https://www.rhoback.com/products/unisex-accessories-stratus-performance-half-crew-socks-solid-white-pure-blue | 6 | $13–$20 |
| socks | mid | ridgemerino.com | Minaret Lightweight Merino Wool Hiking Crew Socks | $20 |  | https://www.ridgemerino.com/products/minaret-lightweight-hiking-crew-sock | 5 | $20–$25 |
| socks | mid | saxxunderwear.com | Ball Lock Everyday | $16 |  | https://www.saxxunderwear.com/products/sxcr104_blk | 12 | $16–$16 |
| socks | mid | stance.com | WOMENS PACE LIGHT QUARTER | $17.99 |  | https://www.stance.com/products/womens-pace-light-quarter-lime | 853 | $14.99–$19.99 |
| socks | mid | tenthousand.cc | Engineered Training Quarter Sock | $24 |  | https://www.tenthousand.cc/products/engineered-training-quarter-sock | 4 | $22–$28 |
| socks | mid | unboundmerino.com | Women's Merino No‑Show Socks | $20 |  | https://www.unboundmerino.com/products/womens-no-show-socks | 22 | $16–$25 |
| socks | mid | untuckit.com | Printed Socks | $14.5 |  | https://www.untuckit.com/products/cocktail-socks-corydalis-blue | 3 | $14.5–$14.5 |
| socks | premium | 3sixteen.com | Athletic Quarter Sock ~ Black | $28 |  | https://www.3sixteen.com/products/athletic-quarter-sock-black | 2 | $28–$28 |
| socks | premium | alexmill.com | Rototo Double Face Crew Socks | $38 |  | https://www.alexmill.com/products/rototo-double-face-crew-socks-in-med-gray | 52 | $35–$44 |
| socks | premium | apc-us.com | Embroidered Logo Socks | $40 |  | https://www.apc-us.com/products/embroidered-logo-socks-cohvb-f21074_gac | 6 | $30–$50 |
| socks | premium | clubmonaco.com | Opaque Tight | $39.5 | $29 | https://www.clubmonaco.com/products/opaque-tight-491827266-100 | 6 | $19.5–$68 |
| socks | premium | eberjey.com | Essential Rib Socks | $28 |  | https://www.eberjey.com/products/essential-rib-socks-dark-heather-grey | 3 | $28–$28 |
| socks | premium | jennikayne.com | Cashmere Socks | $85 |  | https://www.jennikayne.com/products/cashmere-socks-chocolate | 2 | $85–$85 |
| socks | premium | lunya.co | Organic Cotton Crew Sock | $22 |  | https://www.lunya.co/products/organic-cotton-crew-sock-sincere-white-hushed-tan | 2 | $22–$22 |
| socks | premium | naadam.co | Signature Cashmere Ribbed Socks | $68 |  | https://naadam.co/products/signature-cashmere-ribbed-socks | 2 | $68–$68 |
| socks | premium | reigningchamp.com | 3-Pack Classic Crew Sock (3-pack; per unit) | $12.67 |  | https://www.reigningchamp.com/products/3-pack-classic-crew-sock-7663-heather-grey | 16 | $12.67–$15 |
| socks | premium | taylorstitch.com | The Waffle Sock in Cobalt | $28 | $16.8 | https://www.taylorstitch.com/products/waffle-sock-in-cobalt-2501 | 9 | $28–$30 |
| socks | premium | velvet-tees.com | TUXEDO STRIPE ALTHLETIC WOOL CREW SOCK BY HANSEL FROM BASEL | $24 |  | https://www.velvet-tees.com/products/tuxedo-stripe-althletic-wool-crew-sock-by-hansel-from-basel | 9 | $19–$35 |
| socks | premium | woolx.com | Womens Cozy Mini Crew Sock - Black | $29 |  | https://www.woolx.com/products/womens-cozy-sock-black | 116 | $27–$40 |
| socks | luxury | amiri.com | MA CORE LOGO SOCKS - Black White | $130 |  | https://www.amiri.com/products/ma-core-logo-socks-black-white | 3 | $130–$130 |
| socks | luxury | bodenewyork.com | Geo Diamond Sock | $80 |  | https://www.bodenewyork.com/products/geo-diamond-sock-caramel-cream | 16 | $80–$230 |
| socks | luxury | gabrielahearst.com | Brio Knit Socks in Plum Silk | $850 |  | https://www.gabrielahearst.com/products/brio-knit-socks-plum-silk | 11 | $650–$850 |
| socks | luxury | stoffa.co | Sock (Charcoal Wool Silk) | $45 |  | https://www.stoffa.co/products/charcoal-wool-silk-sock | 4 | $45–$45 |
| suit | mid | outerknown.com | S.E.A. Suit - Outerworn | $168 | $109 | https://www.outerknown.com/products/sea-suit-oj4ldjyxb3-resale | 18 | $168–$168 |
| suit | mid | rhoback.com | The Georgia Tech Hive / Collegiate Polo / The Georgia Tech Hive - Suit Navy/ Bro | $128 |  | https://www.rhoback.com/products/mens-tops-the-georgia-tech-hive-collegiate-polo-suit-navy-bronze-dust | 2 | $128–$128 |
| suit | premium | apc-us.com | Suit jacket | $695 | $347.5 | https://www.apc-us.com/products/suit-jacket-wvbek-f03239_plc | 1 | $695–$695 |
| suit | premium | clubmonaco.com | CM Travel Suit Trouser | $228 | $179 | https://www.clubmonaco.com/products/cm-travel-suit-trouser-795100703-410 | 11 | $198.5–$398 |
| suit | premium | jamesperse.com | Brushed Cotton Blend Suit Pant - Flannel | $595 |  | https://www.jamesperse.com/products/brushed-cotton-blend-suit-pant-flannel-mbcb1490 | 7 | $595–$750 |
| suit | luxury | bodenewyork.com | Riding Twill Suit Jacket - Black | $1780 |  | https://www.bodenewyork.com/products/riding-twill-suit-jacket-black | 69 | $1700–$1980 |
| sweater | mass | dickies.com | Junior's Zoe Zip Up Sweater | $49.99 |  | https://www.dickies.com/products/juniors-zoe-zip-up-sweater-jb | 2 | $49.99–$49.99 |
| sweater | mass | forever21.com | Rhinestone Bow Sweater-Knit Crop Top | $28.99 |  | https://www.forever21.com/products/00499451 | 236 | $22.99–$34.99 |
| sweater | mass | petalandpup.com | Melody Textured Button Up Cardigan - Mushroom | $80 |  | https://www.petalandpup.com/products/melody-textured-button-up-cardigan-mushroom | 88 | $79–$89 |
| sweater | mass | princesspolly.com | Lezendo Polo Knit Sweater Blue Stripe | $75 |  | https://us.princesspolly.com/products/lezendo-polo-knit-jumper-blue-stripe | 44 | $65–$75 |
| sweater | mass | trueclassictees.com | All Black Dressy V-Neck Sweater 3-Pack (3-pack; per unit) | $64.99 | $38.33 | https://www.trueclassictees.com/products/all-black-dressy-v-neck-sweater-3-pack | 17 | $64.99–$64.99 |
| sweater | mass | windsorstore.com | Wrapped In Chic Surplice Knit Sweater | $36.9 |  | https://www.windsorstore.com/products/wrapped-in-chic-surplice-knit-sweater-06005000545068 | 30 | $34.9–$36.9 |
| sweater | mid | andieswim.com | Mens Dune Open Knit Sweater - Cotton Sweater Knit - Vintage Indigo | $118 |  | https://www.andieswim.com/products/mens-dune-open-knit-sweater-cotton-sweater-knit-vintage-indigo | 46 | $98–$128 |
| sweater | mid | beyondyoga.com | LuxeKnit Merino Wool Turtleneck | $118 |  | https://www.beyondyoga.com/products/luxeknit-merino-wool-turtleneck-mineral-blue-00ab5-0003 | 23 | $98–$198 |
| sweater | mid | cotopaxi.com | Libre Boxy Sweater - Women's | $145 | $72.5 | https://www.cotopaxi.com/products/libre-boxy-sweater-womens-1 | 11 | $140–$150 |
| sweater | mid | everlane.com | V-Neck Sweater in Extrafine Luxe Merino / Italian Straw | $148 |  | https://www.everlane.com/products/f-swtr-boi-vneck-ls-strw | 197 | $108–$168 |
| sweater | mid | frankiesbikinis.com | Morning Pages Cotton Oversized Sweater - Retro Rainbow | $160 |  | https://www.frankiesbikinis.com/products/morning-pages-cotton-oversized-sweater-retro-rainbow | 57 | $140–$165 |
| sweater | mid | goodlifeclothing.com | Shawl Collar Sweater | $215 | $64.5 | https://www.goodlifeclothing.com/products/shawl-collar-sweater-midnight | 2 | $215–$215 |
| sweater | mid | knix.com | Pointelle Cardigan | $60 |  | https://www.knix.com/products/pointelle-cardigan | 3 | $60–$60 |
| sweater | mid | lakepajamas.com | Madeline Cotton Sweater in Driftwood Ivory Stripe | $178 |  | https://www.lakepajamas.com/products/driftwood-ivory-stripe-madeline-sweater | 12 | $178–$288 |
| sweater | mid | mackweldon.com | Tech Merino Crew Neck Sweater | $198 | $139.99 | https://www.mackweldon.com/products/tech-merino-crew-neck-sweater | 17 | $168–$218 |
| sweater | mid | marinelayer.com | Suri Alpaca V-Neck Sweater | $158 |  | https://www.marinelayer.com/products/suri-alpaca-v-neck-sweater | 118 | $138–$178 |
| sweater | mid | outdoorvoices.com | Sugar Cardigan | $148 | $44.97 | https://www.outdoorvoices.com/products/sugar-cardigan-black | 2 | $148–$148 |
| sweater | mid | outerknown.com | Montauk Sweater - Outerworn | $178 | $62 | https://www.outerknown.com/products/montauk-sweater-resale | 41 | $178–$228 |
| sweater | mid | rhoback.com | Harbor Stretch Long Sleeve Sweater Polo / Heather - Driftwood/Driftwood | $134 |  | https://www.rhoback.com/products/mens-tops-harbor-stretch-long-sleeve-sweater-polo-heather-driftwood-driftwood | 27 | $118–$148 |
| sweater | mid | stance.com | GRINCH SWEATER CREW | $19.99 |  | https://www.stance.com/products/grinch-sweater-crew-black | 1 | $19.99–$19.99 |
| sweater | mid | unboundmerino.com | Men's Heritage Knit Sweater | $198 |  | https://www.unboundmerino.com/products/heritage-knit-sweater | 12 | $188–$258 |
| sweater | mid | untuckit.com | Merino Wool Quarter-Zip Sweater | $128 |  | https://www.untuckit.com/products/belguardo-w-suede-blue-melange | 18 | $59–$128 |
| sweater | premium | 3sixteen.com | Classic Cardigan ~ Olive Boucle | $285 |  | https://www.3sixteen.com/products/classic-cardigan-olive-boucle | 20 | $265–$310 |
| sweater | premium | agolde.com | Pascale Turtleneck in Obscura | $168 |  | https://www.agolde.com/products/pascale-turtleneck-obscura | 11 | $168–$168 |
| sweater | premium | alexmill.com | Nico Cardigan in Cotton | $178 | $125 | https://www.alexmill.com/products/nico-cardigan-in-cotton-in-asphalt-grey | 85 | $168–$198 |
| sweater | premium | apc-us.com | Lucas Sweater - Loose-fit heather light blue and brick red sweater | $420 |  | https://www.apc-us.com/products/lucas-sweater-loose-fit-heather-light-blue-and-brick-red-sweater-woaog-h23151_iab | 96 | $390–$490 |
| sweater | premium | citizensofhumanity.com | Alessia Crewneck Sweater in Amaranth | $398 |  | https://www.citizensofhumanity.com/products/alessia-crewneck-sweater-amaranth | 47 | $218–$458 |
| sweater | premium | clubmonaco.com | Long-Sleeve Micro Bouclé Sweater | $168 | $129 | https://www.clubmonaco.com/products/long-sleeve-micro-boucle-sweater-795102724-810 | 32 | $129.5–$178 |
| sweater | premium | cuyana.com | Alpaca Wool Turtleneck Sweater | $248 |  | https://www.cuyana.com/products/alpaca-wool-turtleneck-sweater | 10 | $248–$268 |
| sweater | premium | eberjey.com | Recycled Sweater Pant | $168 | $117.6 | https://www.eberjey.com/products/recycled-sweater-pant-hazelnut | 37 | $128–$168 |
| sweater | premium | frame-store.com | Rugby Polo Sweater -- Grey/Burgundy Stripe | $448 |  | https://www.frame-store.com/products/rugby-sweater-mf26ksw017-gbst | 73 | $398–$498 |
| sweater | premium | jamesperse.com | Camel Hair Fair Isle Crew - Black/Anthracite | $495 |  | https://www.jamesperse.com/products/camel-hair-fair-isle-crew-black-anthracite-mmbc3925 | 74 | $350–$695 |
| sweater | premium | jennikayne.com | Mirren Cardigan | $365 |  | https://www.jennikayne.com/products/mirren-cardigan-ivory-black-stripe | 19 | $325–$445 |
| sweater | premium | lunya.co | Pointelle Crew Neck Cardigan | $118 |  | https://www.lunya.co/products/womens-pointelle-crew-neck-cardigan-buttercream | 5 | $118–$298 |
| sweater | premium | naadam.co | Cashmino Rollneck Sweater | $195 | $59 | https://naadam.co/products/merino-cashmere-rollneck-sweater | 44 | $158–$248 |
| sweater | premium | nililotan.com | TARIK SWEATER | $690 |  | https://www.nililotan.com/products/tarik-sweater | 55 | $590–$950 |
| sweater | premium | reigningchamp.com | Textured Boucle Turf Cardigan | $235 |  | https://www.reigningchamp.com/products/textured-boucle-turf-cardigan-6174-light-grey | 17 | $158–$248 |
| sweater | premium | solidandstriped.com | Meg Sweater Spice | $198 | $99 | https://www.solidandstriped.com/products/meg-sweater-spice | 20 | $168–$228 |
| sweater | premium | taylorstitch.com | The Rugby Sweater in Heather Grey Merino | $188 |  | https://www.taylorstitch.com/products/rugby-sweater-in-heather-grey-merino-2611 | 83 | $178–$198 |
| sweater | premium | velvet-tees.com | CARSON WOOL YAK SWEATER | $198 |  | https://www.velvet-tees.com/products/carson-wool-yak-blend-collared-sweater | 93 | $168–$248 |
| sweater | premium | woolx.com | Gia Sweater - Ocean Cavern | $175 |  | https://www.woolx.com/products/merino-wool-gia-button-cardigan-ocean-cavern | 71 | $155–$175 |
| sweater | luxury | amiri.com | MA SWEATER - Black | $950 |  | https://www.amiri.com/products/ma-sweater-black | 15 | $790–$1150 |
| sweater | luxury | bodenewyork.com | Currant Sweater - Dark Brown | $850 |  | https://www.bodenewyork.com/products/currant-sweater-dark-brown | 103 | $690–$1115 |
| sweater | luxury | gabrielahearst.com | Ultraris Lace Knit Cardigan in Off White Virgin Wool | $1550 |  | https://www.gabrielahearst.com/products/ultraris-knit-cardigan-off-white-in-virgin-wool | 28 | $1120–$2250 |
| sweater | luxury | khaite.com | Mae Sweater in Barley | $1580 |  | https://www.khaite.com/products/mae-sweater-in-barley | 81 | $1340–$1980 |
| sweater | luxury | proenzaschouler.com | Marci Cardigan in Ric Rac Cotton | $495 | $295 | https://www.proenzaschouler.com/products/marci-cardigan-in-ric-rac-cotton-navy | 44 | $475–$990 |
| sweater | luxury | stoffa.co | Crewneck Sweater (Taupe Cotton Mouliné) | $725 |  | https://www.stoffa.co/products/taupe-cotton-mouline-crewneck-sweater | 33 | $725–$750 |
| sweater | luxury | therow.com | Liberty Cardigan | $1790 | $715 | https://www.therow.com/products/liberty-cardigan-black | 79 | $1450–$2250 |
| sweater_cashmere | mid | andieswim.com | Womens Hazy Merino Oversized Crewneck Sweater - Hazy Merino Cashmere - Ink | $178 |  | https://www.andieswim.com/products/womens-oversized-boxy-crewneck-sweater-cashmere-blend-ink | 2 | $178–$178 |
| sweater_cashmere | mid | beyondyoga.com | Wool-Cashmere V-Neck Sweater | $198 | $128.99 | https://www.beyondyoga.com/products/wool-cashmere-v-neck-sweater-oatmeal-heather-wp70011 | 4 | $198–$198 |
| sweater_cashmere | mid | everlane.com | Boxy V-Neck Cardigan in Midweight Cashmere / Light Heathered Taupe | $178 |  | https://www.everlane.com/products/f-swtr-eca-bxy-cdgn-crbu | 89 | $148–$228 |
| sweater_cashmere | mid | frankiesbikinis.com | Jude Cashmere Cardigan - Fog | $250 |  | https://www.frankiesbikinis.com/products/jude-cashmere-cardigan-fog | 2 | $250–$250 |
| sweater_cashmere | mid | knix.com | Cashmere Mist Turtleneck | $70 | $59.5 | https://www.knix.com/products/cashmere-luxe-turtleneck | 1 | $70–$70 |
| sweater_cashmere | mid | mackweldon.com | Tech Cashmere Crew Neck Sweater | $218 |  | https://www.mackweldon.com/products/tech-cashmere-crew-neck-sweater | 4 | $218–$218 |
| sweater_cashmere | mid | marinelayer.com | Cotton Cashmere Sweater Tee | $108 |  | https://www.marinelayer.com/products/cotton-cashmere-sweater-tee-1 | 3 | $108–$108 |
| sweater_cashmere | mid | outerknown.com | Women's Reimagine Cashmere Sweater - Outerworn | $298 | $215 | https://www.outerknown.com/products/womens-reimagine-cashmere-sweater-resale | 2 | $298–$298 |
| sweater_cashmere | mid | untuckit.com | Cotton-Cashmere Edyta Sweater Polo | $125 |  | https://www.untuckit.com/products/edyta-1 | 2 | $125–$125 |
| sweater_cashmere | premium | alexmill.com | Marais Striped Sweater in Washed Cashmere | $298 |  | https://www.alexmill.com/products/marais-striped-sweater-in-washed-cashmere-in-heather-taupe-espresso | 91 | $178–$328 |
| sweater_cashmere | premium | apc-us.com | Wool-cashmere cardigan (M) | $570 | $285 | https://www.apc-us.com/products/wvbbr-m22002-wvbbr-m22002_iak | 14 | $395–$650 |
| sweater_cashmere | premium | clubmonaco.com | Emma Cashmere Sweater | $298 |  | https://www.clubmonaco.com/products/emma-cashmere-sweater-295833656-100 | 19 | $268–$298 |
| sweater_cashmere | premium | cuyana.com | Single Origin Cashmere Cropped Sweater | $298 |  | https://www.cuyana.com/products/single-origin-cashmere-cropped-sweater | 16 | $250–$298 |
| sweater_cashmere | premium | eberjey.com | Cashmere Crew Neck Sweater | $348 |  | https://www.eberjey.com/products/cashmere-crew-neck-sweater-truffle | 2 | $348–$348 |
| sweater_cashmere | premium | frame-store.com | The Lightweight Cashmere V-Neck Sweater -- Sage Mist | $598 |  | https://www.frame-store.com/products/the-lightweight-cashmere-v-sweater-wp27ksw032-sgmt | 33 | $498–$598 |
| sweater_cashmere | premium | jamesperse.com | Lightweight Textured Cashmere Crew - Anthracite | $495 |  | https://www.jamesperse.com/products/lightweight-textured-cashmere-crew-anthracite-mltc3705 | 75 | $350–$495 |
| sweater_cashmere | premium | jennikayne.com | Cashmere Marina Crewneck | $445 |  | https://www.jennikayne.com/products/cashmere-marina-crewneck-dark-navy | 34 | $345–$495 |
| sweater_cashmere | premium | naadam.co | Men's Harvard University Cashmere Sweater | $178 |  | https://naadam.co/products/mens-harvard-university-cashmere-sweater | 252 | $175–$258 |
| sweater_cashmere | premium | nililotan.com | JOVAN CASHMERE POLO | $775 | $543 | https://www.nililotan.com/products/jovan-sweater-polo-pebble-grey | 63 | $690–$1090 |
| sweater_cashmere | premium | reigningchamp.com | Cashmere Cove Crewneck | $265 |  | https://www.reigningchamp.com/products/cashmere-cove-crewneck-6168-heather-charcoal | 19 | $265–$275 |
| sweater_cashmere | premium | solidandstriped.com | Noah Cardigan Wool Cashmere Danish Butter | $248 | $211 | https://www.solidandstriped.com/products/noah-cardigan-danish-butter | 4 | $248–$268 |
| sweater_cashmere | premium | velvet-tees.com | AYLINA CASHMERE CARDIGAN | $268 |  | https://www.velvet-tees.com/products/aylina-cashmere-cardigan | 14 | $214–$292 |
| sweater_cashmere | luxury | bodenewyork.com | Cashmere Polo - Green | $980 |  | https://www.bodenewyork.com/products/cashmere-polo-green-1 | 8 | $980–$1600 |
| sweater_cashmere | luxury | gabrielahearst.com | Tipped Wigman Knit Turtleneck Sweater in Navy & Ivory Cashmere | $1250 |  | https://www.gabrielahearst.com/products/tipped-wigman-knit-turtleneck-sweater-navy-ivory-cashmere | 72 | $990–$2550 |
| sweater_cashmere | luxury | proenzaschouler.com | Sandra Turtleneck in Eco Doubleface Cashmere | $1290 |  | https://www.proenzaschouler.com/products/doubleface-eco-cashmere-oversized-turtleneck-sweater-r2147675-kw099-001 | 27 | $1090–$1690 |
| sweater_cashmere | luxury | stoffa.co | Drop Shoulder Cardigan (Taupe Undyed Cashmere) | $995 |  | https://www.stoffa.co/products/taupe-undyed-cashmere-drop-shoulder-cardigan | 10 | $995–$995 |
| sweatshirt_hoodie | mass | champion.com | Mineral Wash Pullover Hoodie, C Patch Logo | $55 | $41.25 | https://www.champion.com/products/champion-mineral-wash-pullover-hoodie-c-patch-logo-estate-blue | 192 | $50–$55 |
| sweatshirt_hoodie | mass | dickies.com | Junior's Danni Rhinestone Hoodie | $54.99 |  | https://www.dickies.com/products/juniors-danni-rhinestone-hoodie-jbmw | 63 | $34.99–$64.99 |
| sweatshirt_hoodie | mass | forever21.com | Fleece Full Zip Hoodie | $34.99 | $15 | https://www.forever21.com/products/01408546 | 37 | $29.99–$39.99 |
| sweatshirt_hoodie | mass | freshcleantees.com | Army Pullover Hoodie | $59 |  | https://www.freshcleantees.com/products/army-pullover-hoodie | 29 | $49–$59 |
| sweatshirt_hoodie | mass | petalandpup.com | Amalfi Graphic Sweatshirt - White | $79 | $55.97 | https://www.petalandpup.com/products/amalfi-graphic-sweatshirt-white | 4 | $79–$80 |
| sweatshirt_hoodie | mass | princesspolly.com | Azelle Oversized Hoodie Iron Grey | $65 |  | https://us.princesspolly.com/products/azelle-oversized-hoodie-iron-grey | 39 | $59–$75 |
| sweatshirt_hoodie | mass | trueclassictees.com | Mahogany Fleece French Terry Pullover Hoodie | $54.99 | $24.99 | https://www.trueclassictees.com/products/mahogany-fleece-french-terry-pullover-hoodie | 16 | $44.99–$54.99 |
| sweatshirt_hoodie | mass | windsorstore.com | Cozy Up Chenille Knit Zip-Front Hoodie | $44.9 | $9.97 | https://www.windsorstore.com/products/cozy-up-chenille-knit-zip-front-hoodie-07103000119040 | 1 | $44.9–$44.9 |
| sweatshirt_hoodie | mid | andieswim.com | Womens Recycled Fleece Classic Sweatpant - Recycled Fleece - Mineral Moonlit Oce | $76 |  | https://www.andieswim.com/products/womens-recycled-fleece-classic-sweatpant-recycled-fleece-mineral-moonlit-ocean | 61 | $76–$82 |
| sweatshirt_hoodie | mid | beyondyoga.com | LuxeFleece 2.0™ V-Neck Sweatshirt | $118 |  | https://www.beyondyoga.com/products/luxefleece-2-0-v-neck-sweatshirt-black-00avm-0000 | 79 | $108–$128 |
| sweatshirt_hoodie | mid | cotopaxi.com | Adelante Hoodie - Men's | $98 |  | https://www.cotopaxi.com/products/adelante-hoodie-mens | 172 | $80–$175 |
| sweatshirt_hoodie | mid | everlane.com | Everlane x The Laufey Foundation Wide-Leg Sweatpant / Weathered Clay | $108 | $32 | https://www.everlane.com/products/everlane-x-laufey-foundation-sweatpant-weathered-clay | 47 | $88–$128 |
| sweatshirt_hoodie | mid | frankiesbikinis.com | x Barefoot Dreams Aimee Zip Up Hoodie - Black | $160 |  | https://www.frankiesbikinis.com/products/x-barefoot-dreams-aimee-zip-up-hoodie-black | 36 | $140–$175 |
| sweatshirt_hoodie | mid | goodlifeclothing.com | LS Slub Scallop Hoodie | $110 |  | https://www.goodlifeclothing.com/products/ls-slub-scallop-hoodie-black | 22 | $64–$110 |
| sweatshirt_hoodie | mid | knix.com | CloudCut™ Hoodie | $110 |  | https://www.knix.com/products/cloudcut-studio-hoodie | 3 | $98–$110 |
| sweatshirt_hoodie | mid | mackweldon.com | 2-Pack ACE Sweatpant Total Eclipse / Charcoal Heather (2-pack; per unit) | $98 | $88.2 | https://www.mackweldon.com/products/2-pack-ace-sweatpants-total-eclipse-charcoal-heather | 59 | $98–$108 |
| sweatshirt_hoodie | mid | marinelayer.com | Cloud 9 Terry Sweatshirt | $108 | $85 | https://www.marinelayer.com/products/cloud-9-terry-sweatshirt-1 | 39 | $108–$118 |
| sweatshirt_hoodie | mid | outdoorvoices.com | Malibu Sweatpant | $88 | $51.99 | https://www.outdoorvoices.com/products/w-malibu-sweatpant-matisse | 35 | $88–$88 |
| sweatshirt_hoodie | mid | outerknown.com | Kids' Rainbow Wave Hoodie - Outerworn | $118 | $25 | https://www.outerknown.com/products/kids-rainbow-wave-hoodie-moieuy2tzg-resale | 59 | $118–$138 |
| sweatshirt_hoodie | mid | rhoback.com | Hesi Collegiate Hoodie - UConn / Heather - Stainless Steel/White - UConn - 1 | $142 |  | https://www.rhoback.com/products/hesi-collegiate-hoodie-uconn-heather-stainless-steel-white-1 | 182 | $120–$145 |
| sweatshirt_hoodie | mid | ridgemerino.com | CLEARANCE Men's Cloudripper Merino Grid Fleece Crew Pullover | $130 | $104 | https://www.ridgemerino.com/products/clearance-mens-cloudripper-crew | 38 | $100–$150 |
| sweatshirt_hoodie | mid | stance.com | DJ STAR WARS HOODIE | $75 |  | https://www.stance.com/products/dj-star-wars-hoodie-saddle | 11 | $65–$79 |
| sweatshirt_hoodie | mid | tenthousand.cc | Tactical Hoodie | $168 |  | https://www.tenthousand.cc/products/tactical-hoodie | 7 | $158–$178 |
| sweatshirt_hoodie | mid | unboundmerino.com | Women's 2 Pack // Compact Travel Hoodie (2-pack; per unit) | $169 |  | https://www.unboundmerino.com/products/womens-2-pack-compact-travel-hoodie | 18 | $158–$198 |
| sweatshirt_hoodie | mid | untuckit.com | Lightweight Garment Dye Cotton Hoodie | $118 | $72 | https://www.untuckit.com/products/kraus-pine-grove | 8 | $118–$128 |
| sweatshirt_hoodie | premium | agolde.com | Jenning Sweatshirt in Washed Black | $248 |  | https://www.agolde.com/products/jenning-sweatshirt-washed-black | 22 | $238–$248 |
| sweatshirt_hoodie | premium | alexmill.com | Surrey Hoodie in Washed Cashmere | $348 | $244 | https://www.alexmill.com/products/surrey-hoodie-in-washed-cashmere-in-cunningham-blue | 7 | $168–$348 |
| sweatshirt_hoodie | premium | apc-us.com | Standard Rue Madame hoodie (M) | $365 | $182.5 | https://www.apc-us.com/products/standard-rue-madame-hoodie-m-cohbv-m27914_alj | 46 | $295–$400 |
| sweatshirt_hoodie | premium | citizensofhumanity.com | Freya Sweatpant in Cream | $238 |  | https://www.citizensofhumanity.com/products/freya-sweatpant-cream | 15 | $188–$248 |
| sweatshirt_hoodie | premium | clubmonaco.com | Satin Stripe Sweatshirt | $129.5 |  | https://www.clubmonaco.com/products/satin-stripe-sweatshirt-295101413-100 | 11 | $128–$129.5 |
| sweatshirt_hoodie | premium | cuyana.com | Fleece High Rib Sweatpant | $158 |  | https://www.cuyana.com/products/fleece-high-rib-sweatpant | 15 | $110–$198 |
| sweatshirt_hoodie | premium | eberjey.com | Men's French Terry Sweatshirt | $138 | $69 | https://www.eberjey.com/products/french-terry-mens-sweatshirt-faded-denim | 13 | $128–$158 |
| sweatshirt_hoodie | premium | frame-store.com | The Ritz Unisex Sweatshirt -- Light Blue | $398 |  | https://www.frame-store.com/products/the-ritz-unisex-sweatshirt-mp27jss003-ltbl | 10 | $348–$398 |
| sweatshirt_hoodie | premium | jamesperse.com | Vintage French Terry Zip Up Hoodie - Fog Pigment | $225 |  | https://www.jamesperse.com/products/vintage-french-terry-zip-up-hoodie-fog-pigment-wxa2884 | 68 | $185–$525 |
| sweatshirt_hoodie | premium | jennikayne.com | Bay Hoodie | $275 |  | https://www.jennikayne.com/products/bay-hoodie-ivory | 6 | $245–$465 |
| sweatshirt_hoodie | premium | lunya.co | Men’s Silksweats™ Midweight Reversible Pocket Sweatshirt | $148 |  | https://www.lunya.co/products/mens-silksweats-midweight-reversible-pocket-sweatshirt-immersed-black | 3 | $148–$148 |
| sweatshirt_hoodie | premium | naadam.co | Women's Signature Cashmere Hoodie | $228 |  | https://naadam.co/products/womens-signature-cashmere-hoodie-1 | 21 | $228–$268 |
| sweatshirt_hoodie | premium | nililotan.com | GLADYS SWEATSHIRT | $320 |  | https://www.nililotan.com/products/gladys-sweatshirt-1 | 20 | $285–$320 |
| sweatshirt_hoodie | premium | reigningchamp.com | Brushed Fleece '97 Relaxed Hoodie | $128 |  | https://www.reigningchamp.com/products/brushed-fleece-97-relaxed-hoodie-navy | 121 | $118–$138 |
| sweatshirt_hoodie | premium | taylorstitch.com | The Shop Hoodie in Ivy French Terry | $145 | $101.5 | https://www.taylorstitch.com/products/shop-hoodie-in-ivy-french-terry-2602 | 16 | $138–$178 |
| sweatshirt_hoodie | premium | velvet-tees.com | CALLIE VELOUR SWEATSHIRT | $168 |  | https://www.velvet-tees.com/products/callie-luxe-velour-crew-neck-sweatshirt | 44 | $133–$189 |
| sweatshirt_hoodie | premium | woolx.com | Darby Petite Zip Up Hoodie - Black | $198 |  | https://www.woolx.com/products/womens-petite-merino-darby-sweatshirt-black | 50 | $180–$210 |
| sweatshirt_hoodie | luxury | amiri.com | MA QUAD FLAMES OVERSIZED HOODIE - Ivory | $890 |  | https://www.amiri.com/products/ma-quad-flames-os-hoodie-ivory | 44 | $650–$990 |
| sweatshirt_hoodie | luxury | bodenewyork.com | Silver Stud Sweatshirt | $550 |  | https://www.bodenewyork.com/products/silver-stud-sweatshirt-black | 6 | $490–$590 |
| sweatshirt_hoodie | luxury | gabrielahearst.com | Aditi Knit Hoodie in Ivory Cashmere Boucle | $6210 |  | https://www.gabrielahearst.com/products/aditi-knit-hoodie-ivory-cashmere-boucle | 1 | $6210–$6210 |
| sweatshirt_hoodie | luxury | khaite.com | Ellen Hoodie in Grey | $1580 |  | https://www.khaite.com/products/ellen-hoodie-in-grey | 2 | $1580–$1580 |
| sweatshirt_hoodie | luxury | proenzaschouler.com | Michelle Hooded Jacket in Shearling | $2595 |  | https://www.proenzaschouler.com/products/michelle-hooded-shearling-coffee | 2 | $2595–$2595 |
| sweatshirt_hoodie | luxury | stoffa.co | Popover Sweatshirt (Bone Cotton Terry) | $495 |  | https://www.stoffa.co/products/bone-cotton-terry-popover-sweatshirt | 25 | $495–$795 |
| sweatshirt_hoodie | luxury | therow.com | Timmi Sweatshirt | $1400 | $560 | https://www.therow.com/products/timmi-top-grey | 12 | $1220–$2250 |
| swimwear | mass | forever21.com | Metallic Bikini Top | $19.99 |  | https://www.forever21.com/products/00456417 | 64 | $14.99–$24.99 |
| swimwear | mass | petalandpup.com | Nudi G - Black | $19.95 | $9.97 | https://www.petalandpup.com/products/nudi-g-black | 1 | $19.95–$19.95 |
| swimwear | mass | princesspolly.com | Lynea Halter Bikini Top Brown Hibiscus | $39 |  | https://us.princesspolly.com/products/lynea-halter-bikini-top-brown-hibiscus | 11 | $35–$45 |
| swimwear | mass | windsorstore.com | Love Struck Lace Trim Sweetheart Bodysuit | $26.9 |  | https://www.windsorstore.com/products/love-struck-lace-trim-sweetheart-bodysuit-07109000083001 | 8 | $24.9–$27.9 |
| swimwear | mid | andieswim.com | The Tulum One Piece - Flat - Navy - Classic | $112 |  | https://www.andieswim.com/products/the-tulum-flat-navy-classic | 350 | $68–$142 |
| swimwear | mid | beyondyoga.com | Spacedye™ Uplevel Midi Jumpsuit | $138 |  | https://www.beyondyoga.com/products/spacedye-uplevel-midi-jumpsuit-birch-heather-sd6162 | 12 | $128–$148 |
| swimwear | mid | everlane.com | The ReNew Swim Short / Chicory Floral | $70 | $18 | https://www.everlane.com/products/mens-renew-swim-chicory-floral | 9 | $48–$78 |
| swimwear | mid | frankiesbikinis.com | Nick Ruffle Triangle Bikini Top - Black | $95 | $66.5 | https://www.frankiesbikinis.com/products/nick-ruffle-triangle-bikini-top-black | 496 | $95–$120 |
| swimwear | mid | knix.com | Teen Period Swim Full Coverage Hipster | $55 |  | https://www.knix.com/products/teen-period-swim-full-coverage-hipster | 160 | $32–$88 |
| swimwear | mid | mackweldon.com | Mack Weldon x Bather Swim Trunk | $90 |  | https://www.mackweldon.com/products/mack-weldon-x-bather-swim-trunk | 4 | $88–$98 |
| swimwear | mid | marinelayer.com | 5" Vintage Swim Trunk | $94 | $75 | https://www.marinelayer.com/products/tailored-swim-trunk-5 | 17 | $94–$98 |
| swimwear | mid | outdoorvoices.com | SolarCool 6" Beach Boardshort | $88 | $25.97 | https://www.outdoorvoices.com/products/m-solarcool-6-boardshort-apricot-floral | 2 | $88–$88 |
| swimwear | mid | outerknown.com | All Time Scallop Trunks - FINAL SALE | $98 | $58.8 | https://www.outerknown.com/products/all-time-scallop-sepia-floating-fauna | 28 | $88–$128 |
| swimwear | mid | unboundmerino.com | Women’s Merino High Waist Bikini | $40 |  | https://www.unboundmerino.com/products/womens-merino-high-waist-bikini | 3 | $36–$40 |
| swimwear | premium | clubmonaco.com | Jade Bound Bikini Bottoms | $90 | $49 | https://www.clubmonaco.com/products/jade-bound-bikini-bottoms-295892799-262 | 16 | $85–$98 |
| swimwear | premium | cuyana.com | Gathered-Neck Maxi Cover Up | $148 |  | https://www.cuyana.com/products/gathered-neck-maxi-cover-up | 5 | $128–$198 |
| swimwear | premium | eberjey.com | Soft Stretch Recycled Lace Bikini | $48 |  | https://www.eberjey.com/products/soft-stretch-recycled-lace-high-leg-brief-buff | 7 | $38–$48 |
| swimwear | premium | jamesperse.com | Retro Boardshort - Baltic Blue/Magma | $425 |  | https://www.jamesperse.com/products/retro-boardshort-baltic-blue-magma-mwms4309 | 9 | $425–$425 |
| swimwear | premium | lunya.co | Seamless Modal Bikini | $38 |  | https://www.lunya.co/products/womens-seamless-modal-bikini-hushed-tan | 3 | $38–$38 |
| swimwear | premium | nililotan.com | TRIANGLE HARDWARE BIKINI TOP | $170 |  | https://www.nililotan.com/products/triangle-bikini-top-wt-hardware-black-cream-dot | 39 | $150–$190 |
| swimwear | premium | reigningchamp.com | Stretch Nylon Utility Standard Swim Short 6" | $118 |  | https://www.reigningchamp.com/products/stretch-nylon-utility-standard-swim-short-6-black | 3 | $118–$118 |
| swimwear | premium | solidandstriped.com | Daphne Bikini Top Luxe Rib Ultra Violet | $98 |  | https://www.solidandstriped.com/products/daphne-ribbed-bikini-top-ultra-violet | 347 | $88–$138 |
| swimwear | premium | taylorstitch.com | The Drift Board Short in Ivory Floral | $118 |  | https://www.taylorstitch.com/products/drift-boardshort-in-ivory-floral-2604 | 1 | $118–$118 |
| swimwear | premium | woolx.com | Maeve Bikini | $45 |  | https://www.woolx.com/products/maeve-bikini | 6 | $37–$45 |
| swimwear | luxury | amiri.com | MA CORE LOGO SWIM TRUNK - Black | $450 |  | https://www.amiri.com/products/ma-core-logo-swim-trunk-black-2 | 14 | $450–$450 |
| swimwear | luxury | bodenewyork.com | Deco Bikini Top - Green | $400 |  | https://www.bodenewyork.com/products/deco-bikini-top-green | 19 | $210–$490 |
| tee | mass | champion.com | Sport Muscle Tank, Reflective C Logo | $25 | $15 | https://www.champion.com/products/champion-sport-muscle-tank-reflective-c-logo-black | 108 | $25–$30 |
| tee | mass | dickies.com | Dickies x Budweiser® Bud Badge Graphic T-Shirt | $25 | $18.75 | https://www.dickies.com/products/dickies-x-budweiser-badge-s-s-tee-di078-wht | 55 | $24.99–$34.99 |
| tee | mass | forever21.com | Varsity Number Graphic Sleeveless T-Shirt | $18.99 |  | https://www.forever21.com/products/01409850 | 148 | $12.99–$22.99 |
| tee | mass | freshcleantees.com | Vintage Green Everyday V-Neck Tee | $23 |  | https://www.freshcleantees.com/products/womens-vintage-green-everyday-v-neck-tee | 121 | $23–$28 |
| tee | mass | petalandpup.com | Zestora Tee - Black Ivory Stripe | $59 | $41.97 | https://www.petalandpup.com/products/zestora-tee-black-ivory-stripe | 16 | $49–$59 |
| tee | mass | princesspolly.com | Vacation Baby Halter Tank Top Green Stripe | $39 |  | https://us.princesspolly.com/products/vacation-baby-halter-tank-top-green-stripe | 48 | $35–$45 |
| tee | mass | trueclassictees.com | Classic Tall Straight Hem Crew Neck T-Shirt 3-Pack (3-pack; per unit) | $34.99 | $23.33 | https://www.trueclassictees.com/products/classic-tall-straight-hem-crew-neck-t-shirt-3-pack | 76 | $34.99–$44.99 |
| tee | mass | windsorstore.com | Lace Angle Mock Neck Asymmetrical Tank Top | $24.9 |  | https://www.windsorstore.com/products/lace-angle-mock-neck-asymmetrical-tank-top-06002000764068 | 19 | $24.9–$26.9 |
| tee | mid | allbirds.com | Women's Recycled Tee - Logo - Heathered Grey | $25 |  | https://www.allbirds.com/products/womens-recycled-tee-logo | 2 | $25–$25 |
| tee | mid | andieswim.com | Womens Relaxed Muscle Tee - Pigment Dye Jersey - Russet | $48 | $34 | https://www.andieswim.com/products/womens-relaxed-muscle-tee-pigment-dye-jersey-russet | 85 | $40–$54 |
| tee | mid | beyondyoga.com | Spacedye™ Slim Racerback Midway Tank | $74 |  | https://www.beyondyoga.com/products/spacedye-slim-racerback-midway-tank-cabernet-heather-00b6v-0011 | 212 | $66–$78 |
| tee | mid | cotopaxi.com | Sunset Embers T-Shirt - Women's | $35 | $24.5 | https://www.cotopaxi.com/products/sunset-embers-t-shirt-womens | 108 | $30–$35 |
| tee | mid | everlane.com | Effortless Rib Boatneck Tank / Vintage Heather Grey | $48 |  | https://www.everlane.com/products/f-t-crb-boat-tnk-grey | 154 | $38–$68 |
| tee | mid | frankiesbikinis.com | Sophie Long Sleeve Jersey Tee - Coconut Cream | $110 |  | https://www.frankiesbikinis.com/products/sophie-long-sleeve-jersey-tee-coconut-cream | 19 | $95–$120 |
| tee | mid | girlfriend.com | Skyline Tabitha Wrap Tank | $78 |  | https://girlfriend.com/products/skyline-tabitha-wrap-tank | 9 | $78–$78 |
| tee | mid | goodlifeclothing.com | LS Tri-Blend Scallop Crew | $75 | $52.5 | https://www.goodlifeclothing.com/products/ls-tri-blend-scallop-crew-swamp | 93 | $75–$78 |
| tee | mid | knix.com | Men's Best Damn™ Tee | $48 |  | https://www.knix.com/products/mntd-mens-best-damn-tee | 53 | $42–$55 |
| tee | mid | lakepajamas.com | Men's Pima Crewneck Long Sleeve Tee in White | $78 |  | https://www.lakepajamas.com/products/white-mens-crewneck-long-sleeve-tee | 11 | $68–$118 |
| tee | mid | mackweldon.com | Pima Long Sleeve T-Shirt | $58 |  | https://www.mackweldon.com/products/pima-long-sleeve-t-shirt | 35 | $48–$68 |
| tee | mid | marinelayer.com | Air Crew Tee | $58 | $45 | https://www.marinelayer.com/products/air-crew-tee-11 | 175 | $54–$68 |
| tee | mid | outdoorvoices.com | Waffle Baby Tee | $48 | $19.97 | https://www.outdoorvoices.com/products/w-waffle-baby-tee-balsam | 26 | $48–$58 |
| tee | mid | outerknown.com | Sojourn Tee | $58 |  | https://www.outerknown.com/products/sojourn-tee-indigo | 136 | $48–$78 |
| tee | mid | rhoback.com | Vista Crop Tank / Solid - Cocoa | $68 |  | https://www.rhoback.com/products/womens-tops-vista-crop-tank-solid-cocoa | 2 | $68–$68 |
| tee | mid | ridgemerino.com | CLEARANCE Women's Journey Oversized Fit T-Shirt | $65 | $55.25 | https://www.ridgemerino.com/products/clearance-womens-journey-oversized | 25 | $45–$65 |
| tee | mid | stance.com | STUDIO TEE | $35 | $17.7 | https://www.stance.com/products/studio-tee-sea-green | 11 | $29–$35 |
| tee | mid | tenthousand.cc | Session Tank | $68 |  | https://www.tenthousand.cc/products/session-tank | 6 | $68–$68 |
| tee | mid | unboundmerino.com | Women's Petite Merino Crew Neck T-Shirt | $98 |  | https://www.unboundmerino.com/products/womens-petite-merino-crew-neck-t-shirt | 26 | $85–$98 |
| tee | mid | untuckit.com | Ultrasoft Tee | $39.5 |  | https://www.untuckit.com/products/saxum-white | 28 | $39.5–$69.5 |
| tee | premium | 3sixteen.com | "Sister Corita" T-Shirt ~ Black | $50 |  | https://www.3sixteen.com/products/sister-corita-t-shirt-black | 34 | $49–$88 |
| tee | premium | agolde.com | Asha Mock Neck Tee in Fracture | $128 |  | https://www.agolde.com/products/asha-mock-neck-tee-fracture | 112 | $98–$148 |
| tee | premium | alexmill.com | Standard Pocket Tee In Slub Cotton | $68 | $34 | https://www.alexmill.com/products/standard-pocket-tee-in-slub-cotton-in-heathered-grey | 27 | $68–$68 |
| tee | premium | apc-us.com | Standard Rue Madame T-shirt (W) | $165 | $82.5 | https://www.apc-us.com/products/standard-rue-madame-t-shirt-w-cohbu-m26388_tca | 111 | $150–$175 |
| tee | premium | citizensofhumanity.com | Baby Waffle Tee in Juniper | $148 |  | https://www.citizensofhumanity.com/products/baby-waffle-tee-juniper | 92 | $108–$168 |
| tee | premium | clubmonaco.com | Plissé Bowee Tee | $68 | $49 | https://www.clubmonaco.com/products/plisse-bowee-tee-295101097-400 | 81 | $38–$78 |
| tee | premium | cuyana.com | Stretch Tank Bodysuit | $78 |  | https://www.cuyana.com/products/stretch-tank-bodysuit | 29 | $58–$148 |
| tee | premium | eberjey.com | Organic Linen Knit Boat Neck Crop Tank | $98 | $78.4 | https://www.eberjey.com/products/organic-linen-knit-boat-neck-crop-tank-seagrass | 20 | $88–$118 |
| tee | premium | frame-store.com | Relaxed Pocket Tee | $128 | $64 | https://www.frame-store.com/products/relaxed-pocket-tee | 65 | $98–$168 |
| tee | premium | jamesperse.com | Slub Jersey Baseball Tee - Coastal Blue/Off White | $150 |  | https://www.jamesperse.com/products/slub-jersey-baseball-tee-coastal-blue-off-white-wjd3474 | 78 | $125–$165 |
| tee | premium | jennikayne.com | Long-Sleeve Clean Classic Tee | $95 |  | https://www.jennikayne.com/products/long-sleeve-clean-classic-tee-ivory | 19 | $95–$165 |
| tee | premium | lunya.co | Organic Pima Cropped Easy Tee | $88 |  | https://www.lunya.co/products/womens-organic-pima-cropped-easy-tee-storm-grey-heather | 42 | $78–$98 |
| tee | premium | naadam.co | Lightweight Cashmere Cable Tank | $118 |  | https://naadam.co/products/lightweight-cashmere-cable-tank | 28 | $58–$148 |
| tee | premium | nililotan.com | JORDAN HENLEY | $220 | $154 | https://www.nililotan.com/products/jordan-henley-white | 71 | $165–$250 |
| tee | premium | reigningchamp.com | Midweight Jersey Standard T-Shirt | $58 |  | https://www.reigningchamp.com/products/midweight-jersey-standard-t-shirt-1568-navy | 81 | $48–$68 |
| tee | premium | solidandstriped.com | Selena Tank Noir | $98 |  | https://www.solidandstriped.com/products/the-selena-tank-noir | 13 | $98–$118 |
| tee | premium | taylorstitch.com | The Organic Cotton Tee in Dead Script | $65 | $39 | https://www.taylorstitch.com/products/organic-cotton-tee-in-dead-script-2606 | 55 | $55–$70 |
| tee | premium | velvet-tees.com | PEG TANK TOP | $85 | $34 | https://www.velvet-tees.com/products/peg-cotton-slub-ruched-tank-top | 241 | $74–$113 |
| tee | premium | woolx.com | Sloane Ribbed Tank - Berry Indigo | $125 |  | https://www.woolx.com/products/breathable-womens-merino-sloane-tank-berry-indigo | 41 | $110–$130 |
| tee | luxury | amiri.com | CNY GOAT SKATE TEE - Black | $490 |  | https://www.amiri.com/products/cny-goat-skate-tee-black | 125 | $350–$550 |
| tee | luxury | bodenewyork.com | Script Tee | $280 |  | https://www.bodenewyork.com/products/script-tee-cream | 108 | $250–$350 |
| tee | luxury | gabrielahearst.com | Anges Knit Henley in Golden Birch Cashmere Silk with Hemp | $1020 |  | https://www.gabrielahearst.com/products/anges-knit-henley-golden-birch-cashmere-silk-hemp | 49 | $690–$1280 |
| tee | luxury | khaite.com | Linda T-Shirt in White | $480 | $288 | https://www.khaite.com/products/linda-tshirt-in-white | 17 | $320–$980 |
| tee | luxury | proenzaschouler.com | Roberts Tank in Matte Viscose Rib | $490 | $245 | https://www.proenzaschouler.com/products/roberts-tank-in-matte-viscose-rib-aubergine | 13 | $250–$490 |
| tee | luxury | stoffa.co | Long Sleeve Knit T-Shirt (Olive Naturally Dyed Cotton Mouliné) | $595 |  | https://www.stoffa.co/products/olive-naturally-dyed-cotton-mouline-long-sleeve-knit-t-shirt | 118 | $350–$695 |
| tee | luxury | therow.com | Serata T-Shirt | $650 | $260 | https://www.therow.com/products/serata-top-white | 40 | $550–$850 |
| underwear | mass | champion.com | 4Pk Cotton Stretch Boxer Brief (4-pack; per unit) | $5.25 |  | https://www.champion.com/products/champion-4pk-cotton-stretch-boxer-brief-assorted-p1 | 2 | $5.25–$5.25 |
| underwear | mass | forever21.com | Seamless Heart Print Bralette | $16.99 |  | https://www.forever21.com/products/01360198 | 12 | $8.99–$19.99 |
| underwear | mass | freshcleantees.com | Boxer Brief Staples 3-Pack (3-pack; per unit) | $18 | $13 | https://www.freshcleantees.com/products/boxer-brief-staples-3-pack | 10 | $18–$18 |
| underwear | mass | princesspolly.com | Eirra Layered Bralette Racer Back Tank Top White | $45 |  | https://us.princesspolly.com/products/eirra-layered-bralette-racer-back-tank-top-white | 2 | $45–$45 |
| underwear | mass | trueclassictees.com | Black Boxer Briefs W/ Fly 12-Pack (12-pack; per unit) | $24.99 | $7.5 | https://www.trueclassictees.com/products/black-boxers-briefs-w-fly-12-pack | 9 | $24.99–$24.99 |
| underwear | mass | windsorstore.com | Smooth Edit Tummy Control Shaper Thong | $12.9 |  | https://www.windsorstore.com/products/smooth-edit-tummy-control-shaper-thong-07102000046200 | 4 | $12.9–$24.9 |
| underwear | mid | everlane.com | Luxe Rib Boxer Short / Deep Taupe | $58 |  | https://www.everlane.com/products/f-btm-prb-bxr-shrt-choc | 8 | $28–$58 |
| underwear | mid | frankiesbikinis.com | Lulu Cotton Thong - Sunday Love | $35 | $24.5 | https://www.frankiesbikinis.com/products/lulu-cotton-thong-sunday-love | 2 | $35–$35 |
| underwear | mid | girlfriend.com | Black Sport Thong | $28 |  | https://girlfriend.com/products/black-sport-thong | 36 | $28–$48 |
| underwear | mid | goodlifeclothing.com | Rib Tank Undershirt (5-Pack) (5-pack; per unit) | $10.5 |  | https://www.goodlifeclothing.com/products/rib-tank-undershirt-5-pack-core-basics | 11 | $10.5–$14.5 |
| underwear | mid | knix.com | Teen Super Leakproof® No-Show Boyshort 3-Pack (3-pack; per unit) | $27 | $25 | https://www.knix.com/products/teen-super-leakproof-no-show-boyshort-3-pack | 141 | $25–$35 |
| underwear | mid | mackweldon.com | Stealth Pro Boxer Brief | $38 |  | https://www.mackweldon.com/products/stealth-pro-boxer-brief | 77 | $34–$40 |
| underwear | mid | marinelayer.com | Coastal Merino Boxer Brief | $38 |  | https://www.marinelayer.com/products/merino-boxer-brief-1 | 4 | $38–$38 |
| underwear | mid | outerknown.com | APEX Evolution Trunk by Kelly Slater 17" - FINAL SALE | $168 | $100.8 | https://www.outerknown.com/products/apex-evolution-trunk-by-kelly-slater-17-french-blue-kellyloha | 19 | $168–$168 |
| underwear | mid | rhoback.com | Breeze Performance Boxer / The Biscuit - White/Caicos Blue | $40 |  | https://www.rhoback.com/products/mens-bottoms-breeze-performance-boxer-the-biscuit-white-caicos-blue | 6 | $40–$40 |
| underwear | mid | ridgemerino.com | Men's Ridge Merino Wool Boxer Briefs | $36 |  | https://www.ridgemerino.com/products/mens-merino-wool-boxer-briefs | 19 | $30–$40 |
| underwear | mid | saxxunderwear.com | Vibe Xtra Soft Comfort (2 Pack) (2-pack; per unit) | $33 |  | https://www.saxxunderwear.com/products/sxpp2vx_ftm | 433 | $28.9–$36 |
| underwear | mid | stance.com | REGULATION BUTTER BLEND BOXER BRIEF 2 PACK (2-pack; per unit) | $30 | $27.5 | https://www.stance.com/products/regulation-boxer-brief-2-packs | 63 | $25–$35 |
| underwear | mid | tenthousand.cc | A—L Boxer | $48 |  | https://www.tenthousand.cc/products/al-boxer | 2 | $48–$48 |
| underwear | mid | unboundmerino.com | Men's 3 Pack // Merino Boxer Briefs (3-pack; per unit) | $40 |  | https://www.unboundmerino.com/products/3-pack-merino-boxer-briefs | 8 | $35–$45 |
| underwear | premium | cuyana.com | Faherty Coastal Poplin Boxer Short | $110 |  | https://www.cuyana.com/products/coastal-poplin-boxer-short | 2 | $110–$110 |
| underwear | premium | eberjey.com | Pima Cotton Bralette | $68 |  | https://www.eberjey.com/products/pima-cotton-bralette-sunkissed | 30 | $48–$78 |
| underwear | premium | lunya.co | Men's Airy Cotton Boxer | $48 |  | https://www.lunya.co/products/mens-airy-cotton-boxer-still-blue | 17 | $48–$56 |
| underwear | premium | taylorstitch.com | The Merino Boxer in Heather Army | $50 | $30 | https://www.taylorstitch.com/products/merino-boxer-in-heather-army-2508 | 1 | $50–$50 |
| underwear | premium | woolx.com | Jazzy No Fly Boxer Briefs - Black | $50 |  | https://www.woolx.com/products/jazzy-no-fly-boxer-briefs-black | 19 | $45–$50 |
| underwear | luxury | stoffa.co | Daily Brief (Clay Calf Skin) | $800 |  | https://www.stoffa.co/products/clay-calf-skin-daily-brief-23-04 | 1 | $800–$800 |
| wool_coat | mass | dickies.com | Women's Forge Scrub Jumpsuit | $56.99 | $45.59 | https://www.dickies.com/products/dk-forge-womens-jumpsuit-dk525-blkn | 2 | $56.99–$56.99 |
| wool_coat | mass | petalandpup.com | Travistine Long Plaid Coat - Pink | $139 | $82.97 | https://www.petalandpup.com/products/travistine-long-plaid-coat-pink | 15 | $129–$149 |
| wool_coat | mass | princesspolly.com | Alpine Girls Longline Oversized Fur Coat Brown | $135 |  | https://us.princesspolly.com/products/alpine-girls-longline-oversized-fur-coat-brown | 2 | $135–$135 |
| wool_coat | mass | windsorstore.com | Polished Plans Belted Crop Trench Coat | $64.9 |  | https://www.windsorstore.com/products/polished-plans-belted-crop-trench-coat-06201000126625 | 5 | $64.9–$69.9 |
| wool_coat | mid | everlane.com | The Mac Coat / Cornstalk | $198 | $59 | https://www.everlane.com/products/womens-cotton-twill-mac-coat-cornstalk | 24 | $118–$348 |
| wool_coat | mid | marinelayer.com | Maya Coat | $268 |  | https://www.marinelayer.com/products/maya-coat | 12 | $248–$288 |
| wool_coat | mid | unboundmerino.com | Women's Merino Trench Coat | $695 | $415 | https://www.unboundmerino.com/products/womens-merino-trench-coat | 3 | $595–$695 |
| wool_coat | premium | 3sixteen.com | Mac Coat ~ Hairy Wool | $440 |  | https://www.3sixteen.com/products/mac-coat-hairy-wool | 1 | $440–$440 |
| wool_coat | premium | alexmill.com | Georgia Wrap Coat In Wool Alpaca | $595 |  | https://www.alexmill.com/products/georgia-wrap-coat-in-wool-alpaca-in-camel | 16 | $450–$875 |
| wool_coat | premium | apc-us.com | Gaia Coat - Loose-fit heather charcoal gray mac in recycled wool | $950 | $665 | https://www.apc-us.com/products/gaia-coat-loose-fit-heather-charcoal-gray-mac-in-recycled-wool-wozaa-f01533_plc | 15 | $925–$995 |
| wool_coat | premium | clubmonaco.com | Cinched Waist Herringbone Twill Coat | $498 | $399 | https://www.clubmonaco.com/products/cinched-waist-herringbone-twill-coat-295101600-120 | 14 | $448–$655 |
| wool_coat | premium | cuyana.com | Soft Wool Cashmere Coat | $495 |  | https://www.cuyana.com/products/soft-wool-cashmere-coat | 3 | $348–$495 |
| wool_coat | premium | frame-store.com | Double Face Wool Overcoat | $1298 |  | https://www.frame-store.com/products/double-face-wool-overcoat | 15 | $998–$1498 |
| wool_coat | premium | jamesperse.com | Quilted Nylon Lined Long Coat - Toffee/Ivory | $1095 |  | https://www.jamesperse.com/products/quilted-nylon-lined-long-coat-toffee-ivory-wwrn2741 | 6 | $1095–$1395 |
| wool_coat | premium | naadam.co | Luxe Wool Double Breasted Coat | $395 |  | https://naadam.co/products/luxe-wool-double-breasted-coat | 2 | $395–$395 |
| wool_coat | premium | nililotan.com | SYLVESTRE SHORT WOOL COAT | $1950 |  | https://www.nililotan.com/products/sylvestre-short-coat-black | 21 | $1190–$2250 |
| wool_coat | premium | reigningchamp.com | Wool Cashmere Maestro Coat | $550 |  | https://www.reigningchamp.com/products/wool-cashmere-maestro-coat-navy | 5 | $550–$550 |
| wool_coat | premium | taylorstitch.com | The Mariner Coat in Dark Navy Wool | $448 | $268.8 | https://www.taylorstitch.com/products/mariner-coat-in-dark-navy-wool-2411 | 2 | $448–$448 |
| wool_coat | premium | velvet-tees.com | EVALYN FAUX FUR COAT | $428 |  | https://www.velvet-tees.com/products/evalyn-faux-fur-coat | 7 | $398–$448 |
| wool_coat | luxury | bodenewyork.com | Equestrian Locke Coat | $1950 |  | https://www.bodenewyork.com/products/equestrian-locke-coat-multi | 45 | $1650–$2500 |
| wool_coat | luxury | gabrielahearst.com | Brannick Coat in Dark Navy Cashmere Wool | $5990 |  | https://www.gabrielahearst.com/products/brannick-coat-dark-navy-cashmere-wool | 27 | $4950–$9500 |
| wool_coat | luxury | khaite.com | Romare Coat in Charcoal | $4400 |  | https://www.khaite.com/products/romare-coat-in-charcoal | 12 | $3900–$5900 |
| wool_coat | luxury | proenzaschouler.com | Anouk Coat in Satin Back Crepe | $1790 | $895 | https://www.proenzaschouler.com/products/anouk-coat-in-satin-back-crepe-ecru | 13 | $1195–$2690 |
| wool_coat | luxury | stoffa.co | Asymmetric Coat (Navy Brushed Merino Wool) | $3195 |  | https://www.stoffa.co/products/navy-brushed-merino-wool-asymmetric-coat | 54 | $2695–$3395 |
| wool_coat | luxury | therow.com | Oswald Coat | $4500 | $2250 | https://www.therow.com/products/oswald-coat-white | 51 | $3850–$6950 |
| wool_trouser | mass | forever21.com | Low-Rise Straight Trouser Pants | $28.99 |  | https://www.forever21.com/products/01383929 | 3 | $22.99–$28.99 |
| wool_trouser | mass | windsorstore.com | Pattern Play Plaid Wide-Leg Trouser Jorts | $49.9 |  | https://www.windsorstore.com/products/pattern-play-plaid-wide-leg-trouser-jorts-06403000204091 | 1 | $49.9–$49.9 |
| wool_trouser | mid | andieswim.com | Womens Sophia Fluid Wide Leg Trouser - Polyester Modal Twill - Khaki | $118 | $59 | https://www.andieswim.com/products/womens-sophia-fluid-wide-leg-trouser-polyester-modal-twill-khaki | 5 | $118–$118 |
| wool_trouser | mid | everlane.com | Relaxed Pinwale Corduroy Trouser / Deep Navy | $148 |  | https://www.everlane.com/products/m-btm-fic-rlx-trsr-nvy | 19 | $148–$148 |
| wool_trouser | mid | marinelayer.com | The Rowan Pleated Trouser - Relaxed Fit | $138 |  | https://www.marinelayer.com/products/the-rowan-pleated-trouser-relaxed-fit | 17 | $128–$148 |
| wool_trouser | mid | outerknown.com | Summerland Trouser - Outerworn | $168 | $48 | https://www.outerknown.com/products/summerland-trouser-j5nlwswav9-resale | 1 | $168–$168 |
| wool_trouser | mid | ridgemerino.com | Women's Ridgewalker Merino Wool Pants | $180 |  | https://www.ridgemerino.com/products/womens-ridgewalker-pants | 2 | $180–$180 |
| wool_trouser | mid | unboundmerino.com | Women's Straight Leg Merino Trousers | $258 |  | https://www.unboundmerino.com/products/womens-straight-leg-merino-trousers | 2 | $258–$258 |
| wool_trouser | premium | 3sixteen.com | Pleated Trouser ~ Black Linen | $330 |  | https://www.3sixteen.com/products/pleated-trouser-black-linen | 3 | $330–$330 |
| wool_trouser | premium | agolde.com | Slater Trouser in Wicker | $278 |  | https://www.agolde.com/products/slater-trouser-wicker | 16 | $278–$358 |
| wool_trouser | premium | apc-us.com | Ginny Trousers | $375 | $187.5 | https://www.apc-us.com/products/ginny-trousers-cohnz-f08510_aab | 2 | $375–$375 |
| wool_trouser | premium | citizensofhumanity.com | Petite Brynn Drawstring Linen Trouser in Chocolate | $298 |  | https://www.citizensofhumanity.com/products/petite-brynn-drawstring-linen-trouser-in-chocolate | 36 | $258–$398 |
| wool_trouser | premium | clubmonaco.com | Belted Slim Satin Trouser | $198 | $139 | https://www.clubmonaco.com/products/belted-slim-satin-trouser-295100637-320 | 27 | $178–$248 |
| wool_trouser | premium | cuyana.com | Wool Wide Leg Pant | $368 |  | https://www.cuyana.com/products/wool-wide-leg-pant | 1 | $368–$368 |
| wool_trouser | premium | eberjey.com | Tencel Woven Relaxed Trouser | $148 | $59.2 | https://www.eberjey.com/products/tencel-woven-relaxed-pant-black | 2 | $148–$148 |
| wool_trouser | premium | frame-store.com | The Pixie Slim Palazzo Trouser -- Americano | $478 |  | https://www.frame-store.com/products/the-pixie-slim-palazzo-trouser-modernist-pocket-pp26wpa020-amer | 41 | $478–$548 |
| wool_trouser | premium | jamesperse.com | Brushed Stretch Twill Trouser - Classic Navy | $495 |  | https://www.jamesperse.com/products/brushed-stretch-twill-trouser-classic-navy-must1498 | 25 | $395–$595 |
| wool_trouser | premium | jennikayne.com | Newport Trouser | $445 |  | https://www.jennikayne.com/products/newport-trouser-khaki | 4 | $295–$475 |
| wool_trouser | premium | naadam.co | Utility Belted Trousers | $195 |  | https://naadam.co/products/utility-belted-trousers | 1 | $195–$195 |
| wool_trouser | premium | nililotan.com | LAWRENCE WOOL PANT | $680 |  | https://www.nililotan.com/products/lawrence-tapered-pant-black | 31 | $590–$750 |
| wool_trouser | premium | reigningchamp.com | Wool Gabardine Service Pant | $265 |  | https://www.reigningchamp.com/products/wool-gabardine-service-pant-heather-black | 4 | $265–$265 |
| wool_trouser | premium | taylorstitch.com | The Stevens Trouser in Coffee Linen Herringbone | $188 | $112.8 | https://www.taylorstitch.com/products/stevens-trouser-in-coffee-linen-herringbone-2504 | 4 | $178–$218 |
| wool_trouser | luxury | amiri.com | MA FIT TROUSER - Coffee | $1150 |  | https://www.amiri.com/products/ma-fit-trouser-coffee | 11 | $990–$1190 |
| wool_trouser | luxury | bodenewyork.com | Closerie Murray Trousers | $850 |  | https://www.bodenewyork.com/products/closerie-murray-trousers-white | 179 | $728–$950 |
| wool_trouser | luxury | gabrielahearst.com | Antoine Trouser in Dark Navy | $2450 |  | https://www.gabrielahearst.com/products/antoine-trouser-dark-navy | 4 | $1750–$3130 |
| wool_trouser | luxury | stoffa.co | Drawstring Trouser (Sand Washed Linen) | $625 |  | https://www.stoffa.co/products/sand-washed-linen-extra-wide-drawstring-trouser | 225 | $575–$675 |

## 6. Could not source

- **Uniqlo, H&M, Zara, Old Navy, Gap, Banana Republic, Amazon Essentials, Walmart, Kohl's, JCPenney, Mango**: blocked, timed out or client-rendered. The mass tier relies on Target, Forever 21, Windsor, Champion, Dickies and DTC basics brands instead. **NO RELIABLE SOURCE FOUND** for Uniqlo/H&M/Zara price points in this session.
- **J.Crew, Levi's, Lululemon, Abercrombie, COS, Aritzia, Theory, Vince, Reiss, Todd Snyder, Sézane, Patagonia**: blocked or no product data in the page. Mid and premium are covered by other retailers (section 2).
- **Loro Piana, Brunello Cucinelli, Zegna, Moncler, Max Mara, Saint Laurent, Ralph Lauren Purple Label, Acne Studios**, and the multi-brand luxury retailers (Mytheresa, SSENSE, Farfetch, Saks, Neiman Marcus, Bergdorf Goodman, Nordstrom search, FWRD, Mr Porter): all blocked. **NO RELIABLE SOURCE FOUND** for heritage-house luxury prices; luxury bands rest on The Row, Khaite, Gabriela Hearst, Proenza Schouler, Amiri, Bode and Stoffa.
- **Luxury base layers, luxury underwear**: **NO RELIABLE SOURCE FOUND** (the lower bounds of 200 and 90 are placeholders).
- **Suits**: no dedicated tailoring retailer was reachable (Suitsupply, Indochino, Spier & Mackay, Proper Cloth: no JSON; Zegna blocked). Only Target/Haggar ($90 jacket + $40 trouser), Club Monaco separates (jacket list $398–$448, trouser $198–$228) and Bode suit jackets (about $1,780) were found. The suit bands are a **placeholder**.
- **Performance tees above mid**: thin. Arc'teryx tops returned no data; Lululemon blocked. Premium/luxury performance-tee bands are low confidence.
- **Published dollar definitions of tiers**: McKinsey *State of Fashion* PDFs and Euromonitor Passport could not be opened. **NO RELIABLE SOURCE FOUND** for any published per-category dollar thresholds; only qualitative tier ladders (Apparel Search) and masstige commentary (Robin Report).
- **Non-USD stores excluded** rather than converted (Toteme, Lemaire, Kotn, Sunspel, Orlebar Brown, Drake's, Ami, Officine Générale, Canada Goose).
