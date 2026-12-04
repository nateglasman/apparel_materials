# Taxonomy and detection signals: research notes

Phase 0 research stream: product segmentation and detection signals. These notes cover PRD functional requirements 1 to 3 and the draft category list.

**Method.** Taxonomy files were downloaded and parsed directly. Google and schema.org docs were read with WebFetch. Retail pages were downloaded with plain `curl` and parsed for JSON-LD, `og:type`, breadcrumbs and composition text; the scripts are in the session scratchpad. Date: 2026-12-03.

**Sites that could not be fetched.** These sites were blocked or unreachable to plain `curl` and WebFetch, and I did not try to get around the blocks:
- 403 errors: H&M, Zara, Macy's, REI.
- Timeouts: Uniqlo, ASOS.
- Patagonia served a "System maintenance is in progress" page.
- Amazon Fashion was not navigated.

The retailer sample is therefore Gap, Old Navy, J.Crew, Nordstrom, Target, Everlane and Marks & Spencer, plus 15 Shopify apparel brands.

---

## 1. Google Product Taxonomy

### 1.1 File facts

- The file header reads `# Google_Product_Taxonomy_Version: 2021-09-21`. The file has 5,596 lines including the header [source](https://www.google.com/basepages/producttype/taxonomy-with-ids.en-US.txt). Third-party guides also say no newer version has been published [source](https://wisepim.com/tools/google-product-taxonomy-download). Google's help page gives no version date [source](https://support.google.com/merchants/answer/6324436).
- `google_product_category` is optional. "All products are automatically assigned a product category from Google's continuously evolving product taxonomy." Merchants may submit "either the ID or the full path, but not both" [source](https://support.google.com/merchants/answer/6324436).
- `product_type` is the merchant's own free-text category [source](https://support.google.com/merchants/answer/6324436).

### 1.2 Full `Apparel & Accessories > Clothing` subtree (129 nodes, IDs in backticks)

Source: [taxonomy-with-ids.en-US.txt](https://www.google.com/basepages/producttype/taxonomy-with-ids.en-US.txt)

Root: **Clothing `1604`**. Its children are listed below.

- Activewear `5322`
  - American Football Pants `3951`
  - Bicycle Activewear `5697`
    - Bicycle Bibs `3128`
    - Bicycle Jerseys `3455`
    - Bicycle Shorts & Briefs `3188`
    - Bicycle Skinsuits `6087`
    - Bicycle Tights `3729`
  - Boxing Shorts `5378`
  - Dance Dresses, Skirts & Costumes `499979`
  - Hunting Clothing `5460`
    - Ghillie Suits `5462`
    - Hunting & Fishing Vests `5461`
    - Hunting & Tactical Pants `5552`
  - Martial Arts Shorts `5379`
  - Motorcycle Protective Clothing `5517`
    - Motorcycle Jackets `6006`
    - Motorcycle Pants `7003`
    - Motorcycle Suits `5463`
  - Paintball Clothing `5555`
- Baby & Toddler Clothing `182`
  - Baby & Toddler Bottoms `5408`
  - Baby & Toddler Diaper Covers `5549`
  - Baby & Toddler Dresses `5424`
  - Baby & Toddler Outerwear `5425`
  - Baby & Toddler Outfits `5622`
  - Baby & Toddler Sleepwear `5412`
  - Baby & Toddler Socks & Tights `5423`
  - Baby & Toddler Swimwear `5409`
  - Baby & Toddler Tops `5410`
  - Baby One-Pieces `5411`
  - Toddler Underwear `5621`
- Dresses `2271`
- One-Pieces `5182`
  - Jumpsuits & Rompers `5250`
  - Leotards & Unitards `5490`
  - Overalls `7132`
- Outerwear `203`
  - Chaps `5506`
  - Coats & Jackets `5598`
  - Rain Pants `5514`
  - Rain Suits `3066`
  - Snow Pants & Suits `5909`
  - Vests `1831`
- Outfit Sets `7313`
- Pants `204`
- Shirts & Tops `212`
- Shorts `207`
- Skirts `1581`
  - Knee-Length Skirts `6229`
  - Long Skirts `6228`
  - Mini Skirts `2331`
- Skorts `5344`
- Sleepwear & Loungewear `208`
  - Loungewear `5713`
  - Nightgowns `5513`
  - Pajamas `2580`
  - Robes `2302`
- Suits `1594`
  - Pant Suits `5183`
  - Skirt Suits `1516`
  - Tuxedos `1580`
- Swimwear `211`
- Traditional & Ceremonial Clothing `5388`
  - Dirndls `6031`
  - Hakama Trousers `5674`
  - Japanese Black Formal Wear `6227`
  - Kimono Outerwear `5673`
    - Haori Jackets `5678`
    - Kimono Coats `5677`
  - Kimonos `5343`
    - Bridal Kimonos `5684`
    - Casual Kimonos `5683`
    - Furisode Kimonos `5682`
    - Iromuji Kimonos `5681`
    - Komon Kimonos `5680`
    - Tomesode & Houmongi Kimonos `5679`
  - Religious Ceremonial Clothing `5483`
    - Baptism & Communion Dresses `8149`
  - Saris & Lehengas `8248`
  - Traditional Leather Pants `7281`
  - Yukata `5676`
- Underwear & Socks `213`
  - Bra Accessories `7207`
    - Bra Strap Pads `7208`
    - Bra Straps & Extenders `7211`
    - Breast Enhancing Inserts `7210`
    - Breast Petals & Concealers `7209`
  - Bras `214`
  - Hosiery `215`
  - Jock Straps `5327`
  - Lingerie `1772`
  - Lingerie Accessories `2563`
    - Garter Belts `2160`
    - Garters `1675`
  - Long Johns `1807`
  - Petticoats & Pettipants `2963`
  - Shapewear `1578`
  - Socks `209`
  - Undershirts `2745`
  - Underwear `2562`
  - Underwear Slips `5834`
- Uniforms `2306`
  - Contractor Pants & Coveralls `5484`
  - Flight Suits `5878`
  - Food Service Uniforms `7235`
    - Chef's Hats `7237`
    - Chef's Jackets `2396`
    - Chef's Pants `7236`
  - Military Uniforms `5949`
  - School Uniforms `206`
  - Security Uniforms `3414`
  - Sports Uniforms `3598`
    - American Football Uniforms `3888`
    - Baseball Uniforms `3191`
    - Basketball Uniforms `3439`
    - Cheerleading Uniforms `3683`
    - Cricket Uniforms `3724`
    - Hockey Uniforms `3958`
    - Martial Arts Uniforms `4003`
    - Officiating Uniforms `3253`
    - Soccer Uniforms `5564`
    - Softball Uniforms `3379`
    - Wrestling Uniforms `3852`
  - White Coats `2292`
- Wedding & Bridal Party Dresses `5441`
  - Bridal Party Dresses `5330`
  - Wedding Dresses `5329`

### 1.3 How Google segments apparel

The top-level groups are: Clothing `1604`, Clothing Accessories `167`, Costumes & Accessories `184`, Handbag & Wallet Accessories `6552`, Handbags, Wallets & Cases `6551`, Jewelry `188`, Shoe Accessories `1933` and Shoes `187` [source](https://www.google.com/basepages/producttype/taxonomy-with-ids.en-US.txt). Shoes `187` has no children. Backpacks and duffels are outside Apparel, under Luggage & Bags `5181`. Rash guards also appear under Sporting Goods (`3376`).

**Split by garment type:**
- Dresses `2271`
- Pants `204`
- Shirts & Tops `212`
- Shorts `207`
- Skirts `1581`
- Skorts `5344`
- One-Pieces `5182`
- Outerwear > Coats & Jackets `5598`
- Outerwear > Vests `1831`

**Split by use or occasion:**
- Activewear `5322`. Its children are almost all niche sports: bicycle, boxing, hunting, martial arts, motorcycle, paintball, dance.
- Sleepwear & Loungewear `208`
- Swimwear `211`
- Underwear & Socks `213`
- Uniforms `2306`
- Suits `1594`
- Wedding & Bridal Party Dresses `5441`
- Traditional & Ceremonial `5388`
- Baby & Toddler `182`, which is split by age.

**Too coarse for our purpose.** Three leaves have no children:
- Shirts & Tops `212`
- Pants `204`
- Coats & Jackets `5598`

Shopify's official mapping from its own taxonomy to Google 2021-09-21 shows what collapses [source](https://raw.githubusercontent.com/Shopify/product-taxonomy/main/dist/en/integrations/all_mappings.json):
- Into `212`: Sweaters, Cardigans, Hoodies, Sweatshirts, Polos, Dress Shirts.
- Into `204`: Jeans, Chinos, Cargo Pants.
- Into `5598`: Puffer Jackets, Parkas, Rain Coats, Overcoats, Trench Coats, Windbreakers, Blazers.
- Into Activewear `5322`: Activewear T-Shirts and Base Layer Tops.

**Conclusion.** A Google category can confirm that a product is apparel and can identify a few use-based buckets (swim, sleep/lounge, underwear and socks, suits). It cannot separate our core categories: sweater from sweatshirt from tee, jeans from chinos, or puffer from shell from wool coat.

### 1.4 Shopify Standard Product Taxonomy: finer, and actually emitted on pages

Shopify publishes its own taxonomy, version `2026-11-unstable` [source](https://raw.githubusercontent.com/Shopify/product-taxonomy/main/dist/en/categories.txt). It has 538 nodes under `Apparel & Accessories > Clothing` (`aa-1`), and many of them line up with our categories:

- **`aa-1-13` Clothing Tops:**
  - Blouses `-1`, Bodysuits `-2`, Cardigans `-3`, Corset Tops `-15`, Hoodies `-13`, Overshirts `-5`, Polos `-6`, Tunics `-11`
  - Shirts `-7`, with children Dress Shirts `-7-2` and Henley Shirts `-7-1`
  - Sweaters `-12`, Sweatshirts `-14`, T-Shirts `-8`, Tank Tops `-9`
- **`aa-1-1` Activewear:**
  - Activewear Tops `-2`, with children Base Layer Tops `-2-4`, Crop Tops, T-Shirts, Tank Tops
  - Activewear Pants `-1`, with children Joggers, Leggings, Shorts, Sweatpants, Tights, Track Pants
  - Activewear Sweatshirts & Hoodies `-7`, which includes Track Jackets
  - Activewear Vests & Jackets `-8`
  - Sports Bras `-6`
- **`aa-1-10` Outerwear > Coats & Jackets `-2`:** Blazers `-18`, Bomber, Overcoats `-5`, Parkas `-6`, Pea Coats, Puffer Jackets `-9`, Rain Coats `-10`, Trench, Trucker, Windbreakers `-16`, and others. Outerwear also contains Vests `-6` and Snow Pants & Suits `-5`.
- **`aa-1-12` Pants:** Cargo, Chinos `-3`, Jeans `-4`, Joggers `-7`, Leggings `-8`, Trousers `-11`, and others.
- **`aa-1-14` Shorts:** Chino Shorts, Denim Shorts, Jogger Shorts, and others.
- **Underwear:** `aa-1-8` Men's Undergarments (Long Johns, Undershirts, Underwear) and `aa-1-6` Lingerie (Bras, Women's Underpants, Shapewear, Hosiery).
- **Other clothing nodes:** `aa-1-18` Socks, `aa-1-17` Sleepwear & Loungewear, `aa-1-19` Suits, `aa-1-20` Swimwear (Boardshorts, Rash Guards, One-Piece Swimsuits, Swim Shorts, and others).
- **Non-apparel siblings:** `aa-2` Clothing Accessories, `aa-5` Handbags, Wallets & Cases, `aa-6` Jewelry, `aa-8` Shoes.

**Why this matters.** Shopify's Liquid `structured_data` filter emits `Product` or `ProductGroup` JSON-LD with a `category` field [source](https://shopify.dev/docs/api/liquid/filters/structured_data). On live pages that field holds the Shopify taxonomy **leaf name**:
- Everlane's parka: `"category":"Coats & Jackets"` [source](https://www.everlane.com/products/mens-parka-dark-chocolate)
- Kotn's capri: `"category":"Lounge Pants"` [source](https://kotn.com/products/womens-french-terry-capri-in-cloud-mix)

Both strings match taxonomy leaves exactly. `Lounge Pants` is `aa-1-17-2-1-6` [source](https://raw.githubusercontent.com/Shopify/product-taxonomy/main/dist/en/categories.txt).

Two caveats:
- Leaf names are not unique. "Sweaters" exists both as `aa-1-13-12` and under Baby & Children's Clothing. Matching should still work.
- Shops with custom JSON-LD put other strings in `category`. Faherty emits its `product_type`, `"Accessories Socks"` [source](https://www.fahertybrand.com/products/nordic-socks-canyon-birdseye). Alo emits `"Men > Outerwear > Coverups > Pullovers"` for a quarter-zip [source](https://www.aloyoga.com/products/u3040rg-accolade-1-4-zip-pullover-winter-frost-mens). J.Crew emits `"category":"men"`, which is gender only [source](https://www.jcrew.com/p/BE895).

**Recommendation.** Treat `category` as a medium-weight signal. Match its value against a dictionary that holds three things: Shopify leaf names, Google path segments, and our own keywords.

### 1.5 Mapping: draft categories to Google and Shopify nodes

| Draft category | Google node(s) | Can Google isolate it? | Shopify node(s) |
|---|---|---|---|
| Tees / tops | 212 | No (shared with all tops) | aa-1-13-8 T-Shirts, -9 Tank Tops, -7-1 Henley, -11 Tunics |
| Performance tops | 5322 (sometimes) | Weakly | aa-1-1-2 Activewear Tops (-2-2 T-Shirts, -2-3 Tanks) |
| Polos | 212 | No | aa-1-13-6 Polos |
| Dress shirts | 212 | No | aa-1-13-7-2 Dress Shirts |
| Casual shirts / blouses | 212 | No | aa-1-13-7 Shirts, -1 Blouses, -5 Overshirts |
| Sweaters / knitwear | 212 | No | aa-1-13-12 Sweaters, -3 Cardigans |
| Sweatshirts / fleece | 212 (tops); 204 or 5713 (sweatpants) | No | aa-1-13-14 Sweatshirts, -13 Hoodies, aa-1-1-7 Activewear Sweatshirts & Hoodies, aa-1-1-1-4 Sweatpants |
| Denim | 204, 207, 5598 | No | aa-1-12-4 Jeans, aa-1-14-5 Denim Shorts, aa-1-10-2-14 Trucker Jackets |
| Trousers / chinos | 204 | No | aa-1-12-3 Chinos, -11 Trousers, -2 Cargo |
| Wool trousers | 204; 1594 (suit trousers) | No | aa-1-12-11 Trousers (fiber decides) |
| Shorts | 207 | Yes | aa-1-14 Shorts |
| Activewear (bottoms, bras) | 5322 | Partly | aa-1-1-1 Activewear Pants, aa-1-1-6 Sports Bras |
| Base layers | 1807 Long Johns (bottoms); 5322 | Partly | aa-1-1-2-4 Base Layer Tops, aa-1-8-1 Men's Long Johns, aa-1-17-1 Long Johns |
| Suits / blazers | 1594 (suits); 5598 (blazers) | Suits only | aa-1-19 Suits, aa-1-10-2-18 Blazers |
| Coats (wool / fashion) | 5598 | No | aa-1-10-2-5 Overcoats, -7 Pea Coats, -13 Trench, -17 Wrap Coats |
| Technical shells | 5598, 5514, 3066 | No (rain pants and suits only) | aa-1-10-2-10 Rain Coats, -16 Windbreakers, aa-1-10-3 Rain Pants |
| Insulated / puffers | 5598, 1831, 5909 | No | aa-1-10-2-9 Puffer Jackets, -6 Parkas, aa-1-10-6 Vests, aa-1-10-5 Snow Pants & Suits |
| Dresses | 2271, 5441 | Yes | aa-1-4 Dresses, aa-1-22 Wedding & Bridal |
| Skirts | 1581, 5344 Skorts | Yes | aa-1-15 Skirts, aa-1-16 Skorts |
| Underwear | 213 (2562 Underwear, 214 Bras, 2745 Undershirts, 1772 Lingerie) | Yes | aa-1-8 Men's Undergarments, aa-1-6 Lingerie |
| Socks | 209 (215 Hosiery) | Yes | aa-1-18 Socks |
| Sleepwear / loungewear | 208 (5713, 5513, 2580, 2302) | Yes | aa-1-17 |
| Swimwear | 211 (and 3376 under Sporting Goods) | Yes | aa-1-20 |
| (Out of scope) one-pieces, uniforms, costumes, baby | 5182, 2306, 184, 182 | n/a | aa-1-9, aa-1-24, aa-1-25 |

Shopify's mapping table is the source for the Google column wherever the Shopify node is finer [source](https://raw.githubusercontent.com/Shopify/product-taxonomy/main/dist/en/integrations/all_mappings.json).

### 1.6 Is `google_product_category` exposed on product pages?

- **Google's documentation.** Google's structured-data docs have no `google_product_category` property. For on-page markup they say to put a `CategoryCode` in Product `category`, which is "similar to the `google_product_category` attribute in product feeds". `codeValue` holds the GPC ID or the `>`-separated path [source](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing).
- **Observed.** None of the 14 PDPs I downloaded contained `CategoryCode` or `google_product_category`. The sample covered Gap, J.Crew, Target, Everlane, Taylor Stitch, Faherty, Cotopaxi, Alo, Mack Weldon, Kotn, Naadam, Outerknown, Unbound Merino and Outdoor Voices.
- **Conclusion.** In practice the Google category lives in Merchant Center feeds, not on pages. Do not rely on it.

---

## 2. schema.org and Google structured data: what can carry category, material and price

### 2.1 Properties

| Property | schema.org definition | Google merchant-listing guidance |
|---|---|---|
| `category` | CategoryCode, PhysicalActivityCategory, Text, Thing or URL. "Greater signs or slashes can be used to informally indicate a category hierarchy." [source](https://schema.org/Product) | Text or `CategoryCode`; may be an array [source](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing) |
| `material` | Product, Text or URL. "A material that something is made from, e.g. leather, wool, cotton, paper." [source](https://schema.org/Product) | "such as "Leather" or "Cotton/Polyester"" [source](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing). The feed attribute takes a primary material plus up to 2 secondary ones separated by `/`, max 200 characters, e.g. `cotton/polyester/elastane`. Percentages are allowed but not required, e.g. `100% rayon` [source](https://support.google.com/merchants/answer/6324410) |
| `color`, `size`, `pattern` | Text, or DefinedTerm, QuantitativeValue, SizeSpecification [source](https://schema.org/Product) | `size` "at most one value" [source](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing) |
| `audience` | Audience [source](https://schema.org/Product) | `PeopleAudience` with `suggestedGender` and age [source](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing). Faherty emits `"suggestedGender": "unisex"` [source](https://www.fahertybrand.com/products/nordic-socks-canyon-birdseye) |
| `additionalProperty` | PropertyValue name/value pairs [source](https://schema.org/Product) | Seen in practice: Faherty emits `{"name":"Material","value":"73% Pima Cotton, 26% Polyamide Nylon, 1% Spandex"}` [source](https://www.fahertybrand.com/products/nordic-socks-canyon-birdseye) |
| `offers.price` / `priceCurrency` | Offer | The active (sale) price carries no `priceType` |
| `priceSpecification` | UnitPriceSpecification | The original price uses `priceType: https://schema.org/StrikethroughPrice` ("no other values are supported"; `ListPrice` is accepted during a transition). "Don't mark the active price with a `priceType` property." [source](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing) |
| `ProductGroup` / `hasVariant` / `variesBy` / `productGroupID` / `isVariantOf` / `inProductGroupWithID` | ProductGroup | `variesBy` values are `https://schema.org/color`, `size`, `suggestedAge`, `suggestedGender`, `material`, `pattern`. A single-page variant setup has one canonical URL for the group [source](https://developers.google.com/search/docs/appearance/structured-data/product-variants) |
| `BreadcrumbList` | ItemList of ListItem | Present on Gap, J.Crew swim, Faherty, Naadam and Outdoor Voices PDPs (table below) |

Page type rules: "Product rich results only support pages that focus on a single product (or multiple variants of the same product)". Google recommends "adding markup to product pages instead of pages that list products or a category of products" [source](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing).

### 2.2 What real apparel PDPs actually populate

All pages below were downloaded on 2026-12-03.

| Site | PDP | JSON-LD root | `category` value | `material` | Breadcrumb (JSON-LD) | `og:type` | Sale-price representation |
|---|---|---|---|---|---|---|---|
| Taylor Stitch (Shopify) | [rugby sweater](https://www.taylorstitch.com/products/rugby-sweater-in-heather-grey-merino-2611) | ProductGroup → hasVariant Product | none | none | none | `product` | price only |
| Everlane (Shopify) | [parka](https://www.everlane.com/products/mens-parka-dark-chocolate) | ProductGroup | `Coats & Jackets` | none | none | `product` | price only |
| Kotn (Shopify) | [capri](https://kotn.com/products/womens-french-terry-capri-in-cloud-mix) | ProductGroup | `Lounge Pants` | none | none | `product` | n/a |
| Faherty (Shopify) | [socks](https://www.fahertybrand.com/products/nordic-socks-canyon-birdseye) | ProductGroup | `Accessories Socks` | none (in `additionalProperty`) | Home > Women > Nordic Socks | `product` | the [sale item](https://www.fahertybrand.com/products/legend-sweater-shirt-dark-azure-twill) shows only `UnitPriceSpecification` price 149.00; compare-at price 178.00 appears only in `/products.json` |
| Alo (Shopify) | [1/4 zip](https://www.aloyoga.com/products/u3040rg-accolade-1-4-zip-pullover-winter-frost-mens) | ProductGroup | `Men > Outerwear > Coverups > Pullovers` | none | none | `product` | n/a |
| Outerknown (Shopify) | [hoodie](https://www.outerknown.com/products/the-woolaroo-hoodie-wild-mushroom) | ProductGroup | none | none | none | `product` | `priceSpecification` UnitPriceSpecification (no priceType) |
| Cotopaxi (Shopify) | [sale shirt](https://www.cotopaxi.com/products/pulso-tech-shirt-mens-2) | Product | none | none | none | `product` | JSON-LD price 59.5 only; `compare_at_price: 8500` (cents) in page JS |
| Naadam, Mack Weldon, Unbound Merino, Outdoor Voices (Shopify) | [Naadam](https://naadam.co/products/super-luxe-cashmino-cable-cardigan), [MW](https://www.mackweldon.com/products/3-pack-airknit%CB%A3-crew-socks-true-black), [UM](https://unboundmerino.com/products/unisex-merino-all-season-crew-socks), [OV](https://www.outdoorvoices.com/products/w-doing-things-bra-polka-dot) | Product or ProductGroup | none | none | Naadam: Home > Shop All; OV: Home > Doing Things Bra | `product`, or absent (MW, OV) | price only |
| Gap | [merino crew](https://www.gap.com/browse/product.do?pid=820756) | Product (offers array) | none | none | Women > Sweaters | absent | sale price 44.97 only; list price $59.95 is not in JSON-LD |
| J.Crew | [cashmere crew](https://www.jcrew.com/p/BE895) | ProductGroup (`variesBy: ["Color"]`) | `men` (gender) | none | none on this PDP | `product` | price only |
| Target | [tee](https://www.target.com/p/men-s-elf-buddy-the-logo-t-shirt-red-3x-large/-/A-81883597) | **no JSON-LD at all** | n/a | text bullet `Material: 90% Cotton, 10% Polyester` | none | `product` | n/a |

**Summary**
- `material` was populated on 0 of 14 sampled PDPs, and `StrikethroughPrice` on 0. One site (Faherty) puts composition in `additionalProperty`.
- I found no published statistic on `material` usage across the web. Web Data Commons publishes Product class counts (3.3M hosts in the Oct 2024 crawl) but no per-property breakdown on its stats page [source](https://webdatacommons.org/structureddata/2024-12/stats/schema_org_subsets.html).
- **Implication for requirement 2.** Composition must come from visible or hidden DOM text, not structured data. The list price should come from the DOM, or on Shopify from `compare_at_price` in `/products/<handle>.js`. JSON-LD `offers.price` was the current selling price on every sampled site.

---

## 3. Retailer navigation trees

Only pages that could be fetched are recorded here. Names are as displayed.

### Gap (`gap.com`)
- **Men's top-level** [source](https://www.gap.com/browse/men?cid=5063): Jeans `/browse/men/jeans?cid=6998` · Sweaters `/browse/men/sweaters?cid=5180` · Tees `/browse/men/t-shirts?cid=5225` · Sweats `/browse/men/sweatshirts-and-sweatpants?cid=1066503` · Shirts `/browse/men/shirts?cid=15043` · Pants `/browse/men/pants?cid=80799` · Outerwear `/browse/men/coats-and-jackets?cid=5168` · Underwear `/browse/men/underwear?cid=3046089`. Also observed: `/browse/men/coats-and-jackets/denim-jacket?cid=5168&style=1048644`.
- **PDP pattern:** `/browse/product.do?pid=<digits>`. The JSON-LD breadcrumb uses `/browse/category.do?cid=…` [source](https://www.gap.com/browse/product.do?pid=820756).
- **Listing pages** have a BreadcrumbList and no Product [source](https://www.gap.com/browse/men/sweaters?cid=5180).
- **Trap:** the same `product.do` pattern serves perfume. `pid=1180239002` is "Harmony Eau de Parfum" with breadcrumb `Women > Fragrance` [source](https://www.gap.com/browse/product.do?pid=1180239002).

### Old Navy (`oldnavy.gap.com`)
Men's paths (`/browse/men/<slug>?cid=<n>`) [source](https://oldnavy.gap.com/browse/men/shop-all-mens?cid=1031099):
- Tops: `t-shirts` · `graphic-t-shirts` · `polos` · `button-downs` · `tops`
- Knits and fleece: `sweaters` · `sweatshirts-and-hoodies` · `sweatpants` · `joggers-for-men`
- Bottoms: `pants` · `jeans` · `shorts` · `bottoms`
- Outerwear: `coats-and-jackets`
- Activewear: `activewear-tops` · `activewear-bottoms` · `active-shorts` · `shop-all-activewear`
- Sleep, underwear, socks, swim: `pajamas-and-loungewear` · `pajama-bottoms` · `socks-and-underwear` · `socks` · `swimsuits`
- Also listed: `shoes` · `accessories`

Old Navy uses the legacy pattern `/browse/category.do?cid=…` on top-nav links (e.g. Men `cid=1031099`), and it redirects to the slug URL.

### J.Crew (`jcrew.com`)
Category pages follow `/plp/<gender>/categories/clothing/<slug>` [source](https://www.jcrew.com/).
- **Men:** sweaters · casual shirts `shirts` · dress shirts `dress-shirts` · t-shirts & polos `tshirts-and-polos` · pants & chinos `pants-and-chinos` · jeans · suits & tuxedos `suits-and-tuxedos` · blazers & sportcoats `blazers` · coats & jackets `coats-and-jackets` · sweatshirts & sweatpants `sweatshirts-and-sweatpants` · underwear & boxers `underwear-and-boxers` · swim · shorts. Socks sit under `/plp/mens/categories/accessories/socks`.
- **Women:** sweaters · pants · jeans · coats-and-jackets · tees-and-tanks · sweatshirts-and-sweatpants · blazers · skirts · dresses-and-jumpsuits · suiting · shirts-and-tops · shorts · swim. Socks and tights are under accessories.

PDP patterns [source](https://www.jcrew.com/p/BE895):
- short form: `/p/<CODE>`
- canonical in JSON-LD: `/p/mens/categories/clothing/sweaters/crewneck/cashmere-crewneck-sweater/BE895`

The canonical URL **contains the category path**, so it is a strong signal.

**Trap:** a discontinued PDP redirects to the category listing, e.g. `…/BC526` → `/plp/mens/categories/clothing/sweaters?redirectPDPToPLP=true`. The listing page has `og:type=website` and only a BreadcrumbList [source](https://www.jcrew.com/p/mens/categories/clothing/sweaters/limited-edition-marled-scottish-cashmere-crewneck-sweater/BC526).

### Nordstrom (`nordstrom.com`, via WebFetch)
- **Men** [source](https://www.nordstrom.com/browse/men/clothing):
  - Activewear `/browse/activewear/men-clothing`. Note that activewear is a **separate department root**.
  - Under `/browse/men/clothing/`: Blazers & Sport Coats `blazers-sportcoats` · Coats & Jackets `coats-jackets` · Jeans & Denim `jeans` · Lounge & Sleepwear `sleepwear-robes` · Pants · Shorts · Suits & Separates `suits` · Sweaters · Sweatshirts & Hoodies `sweatshirts-hoodies` · Swimwear · Underwear, Undershirts & Socks `underwear-socks`.
  - Shirt children under `/browse/men/clothing/shirts/`: `polo-shirts` · `tshirts` · Dress Shirts, which WebFetch reported at `business-casual-shirts`. I did not verify that path.
- **Women** [source](https://www.nordstrom.com/browse/women/clothing): `dresses` · `coats-jackets` · `jeans` · `jumpsuits-rompers` · `underwear-lingerie` · `matching-sets` · `pants` · `shorts` · `skirts` · `sleepwear-robes` · `work-suits` · `sweaters` · `sweatshirts-hoodies` · `swimsuits` · `tops-tees` · activewear `/browse/activewear/women-clothing`. Dress sub-filters include "Sweater" dresses.
- Plain `curl` got an empty JS shell, so the PDP pattern was not verified.

### Target (`target.com`)
- **Men's subcategories** [source](https://www.target.com/c/men-s-clothing/-/N-18y1l), all of the form `/c/<slug>-men-s-clothing/-/N-<id>`:
  - `activewear` · `casual-button-downs-shirts` · `hoodies-sweatshirts` · `jackets-coats` · `jeans` · `pants` · `shirts`
  - `sleepwear-pajamas-robes` · `socks` · `suits` · `sweaters` · `swimsuits` · `t-shirts-tank-tops` · `undershirts` · `underwear`
  - Facets are appended as `…/-/N-<id>Z<facet>`.
- **PDP pattern:** `/p/<slug>/-/A-<tcin>`.

### Everlane (`everlane.com`, Shopify)
Collections follow `/collections/<gender>-<slug>` [source](https://www.everlane.com/):
- **Men:** `mens-sweaters` · `mens-sweatshirts-hoodies` · `mens-sweatpants` · `mens-tshirts` · `mens-tees-and-tanks` · `mens-polo-shirts` · `mens-long-sleeve-shirts` · `mens-short-sleeve-shirts` · `mens-linen-shirts` · `mens-shirt-jackets` · `mens-chinos-khakis` · `mens-jeans` · `mens-shorts` · `mens-outerwear-coats` · `mens-underwear`
- **Women:** `womens-sweaters` · `womens-tees` · `womens-tank-tops` · `womens-tops` · `womens-dresses` · `womens-skirts-shorts` · `womens-pants-trousers` · `womens-jeans` · `womens-outerwear` · `womens-intimates` · `womens-active-lounge`

PDPs use `/products/<handle>`.

### Marks & Spencer (UK; links taken from the global nav on a fetched page)
- **Men:** knitwear `/l/men/mens-knitwear` · hoodies `/l/men/mens-hoodies` · sweatshirts `/l/men/mens-sweatshirts` · casual shirts `/l/men/mens-shirts/casual-shirts` · formal shirts `/l/men/mens-shirts/formal-shirts` · polo shirts `/l/men/mens-tops/mens-polo-shirts` · t-shirts `/l/men/mens-tops/mens-tshirts` · trousers `/l/men/mens-trousers` · smart trousers `/l/men/mens-trousers/smart-trousers` · chinos `/l/men/mens-trousers/fs5/chinos` · jeans · coats & jackets · suits · blazers · tuxedos.
- **Men's underwear and night:** `/l/men/mens-underwear` with children `mens-vests` and `mens-thermal-underwear` (Thermals) · nightwear, pyjamas, dressing gowns · loungewear · socks.
- **Men's sportswear:** sports tops, sports trousers, sports shorts, joggers, sports coats & jackets, **sports trainers** (shoes).
- **Women:** `/l/women/knitwear/jumpers`, `/cardigans`, `/sweatshirts` (sweatshirts sit **under knitwear**) · `/l/women/tops/shirts-and-blouses` · `/l/women/tops/tshirts` · dresses (maxi, midi, mini) · skirts · trousers · `/l/women/trousers/joggers` · `/l/women/sportswear/leggings`, `/sports-bras`.
- **Lingerie:** `/l/lingerie/bras`, `/l/lingerie/knickers` (full briefs, high-leg, thongs, Brazilian).

Source: [M&S nav](https://www.marksandspencer.com/l/men). The URL returned HTTP 404, but the page still served the full site navigation.

### Shopify `product_type` values: free text and inconsistent
Values from `/products.json`:
- Taylor Stitch: Bottoms, **Knits**, Outerwear, Sweaters, **Wovens** [source](https://taylorstitch.com/products.json)
- Outerknown: Knit Shirts, Woven Shirts, WOVEN SHIRTS - L/S, Non-Denim Bottoms, Denim Bottoms, Loungewear Tops [source](https://outerknown.com/products.json)
- Naadam: Crew Neck Sweaters, Open Neck Sweaters, Hoodie Sweaters, Knit Pants, Knit Dresses [source](https://naadam.co/products.json)
- Unbound Merino: Mens Sweaters And Sweatshirts [source](https://unboundmerino.com/products.json)
- Alo: colon-delimited paths, e.g. `Men:Outerwear:Coverups:Hoodies` [source](https://www.aloyoga.com/products.json)
- Kotn: 224 of 250 values are blank; the store also sells non-apparel types such as Duvet Set and Sheet Set [source](https://kotn.com/products.json)

### Cross-retailer patterns

**Sweaters vs sweatshirts.** Every sampled retailer separates them:
- Gap, J.Crew: `sweatshirts-and-sweatpants`
- Nordstrom: `sweatshirts-hoodies`
- Target: `hoodies-sweatshirts`
- Old Navy: `sweatshirts-and-hoodies`
- Everlane: `mens-sweatshirts-hoodies`
- M&S: `mens-hoodies` and `mens-sweatshirts`

Two exceptions: M&S women's puts sweatshirts under `knitwear`, and Unbound Merino combines "Sweaters And Sweatshirts". **Sweatpants and joggers sit with sweatshirts** at Gap and J.Crew, which supports the PRD's grouping.

**Tees vs activewear.** Activewear is a separate department or branch everywhere:
- Nordstrom: `/browse/activewear/…`
- Old Navy: `activewear-tops`
- Target: `activewear-men-s-clothing`
- M&S: `mens-sportswear/tops`

**Dress vs casual shirts.** Split at:
- J.Crew: `dress-shirts` vs `shirts`
- Target: `casual-button-downs-shirts`
- Nordstrom: Dress Shirts
- M&S: `formal-shirts` vs `casual-shirts`

Gap and Old Navy do not split them (`shirts`, `button-downs`).

**Polos.** Sometimes grouped with tees (J.Crew `tshirts-and-polos`), sometimes separate (Old Navy, Everlane, Nordstrom, M&S).

**Outerwear subtypes.** No sampled retailer splits wool coats, shells and puffers at the nav level; all use "coats & jackets". Subtype must come from the title. Blazers are usually grouped with suits (J.Crew, Nordstrom, M&S).

**Gender in the path.** Almost always:
- `/mens/`, `/womens/` (J.Crew)
- `/browse/men/` (Gap, Old Navy, Nordstrom)
- `-men-s-clothing` (Target)
- `mens-` prefix (Everlane)
- `/l/men/` (M&S)

Gender is useful for price bands, not for category.

---

## 4. Per-category signal table

**Notation**
- KW = title keywords (US / UK variants).
- BC = breadcrumb or nav terms seen at retailers (sources in section 3).
- URL = observed slugs.

**Provenance.** Terms marked † were observed in sources: nav labels and paths in section 3, Shopify or Google node names in section 1, or product titles in the trap list below. Unmarked keywords are my proposals from general English usage. I did not source them and they should be validated against fixtures.

| Category | Title keywords | Breadcrumb / nav terms | URL slugs | Traps and notes |
|---|---|---|---|---|
| Tees / tops | t-shirt†, tee†, tank†, tank top†, henley†, long sleeve†, crewneck tee, pocket tee†, camisole†, tunic†, crop top†; UK: vest (sleeveless top) | Tees†, T-Shirts†, Tees & Tanks†, Tops† | `t-shirts`†, `tshirts`†, `tees-and-tanks`†, `tops-tees`†, `t-shirts-tank-tops`† | "jersey" means fabric (Mack Weldon "18-Hour Jersey Boxer Briefs"†, "Jersey Pant"†), so never use it as a category keyword. "Tee dress" is a dress. "Rugby" can be a knit shirt (Kotn "Barbarian Rugby"†, type `LS Knit Top`) or a sweater (Taylor Stitch "Rugby Sweater"†). UK "vest" usually means an undershirt (M&S `mens-underwear/mens-vests`†) |
| Performance tops | tech tee, performance, training, running, active, dri-fit-type brand terms, quarter zip† / 1/4 zip†, base layer† | Activewear†, Sportswear†, Sports Tops†, Activewear Tops† | `activewear-tops`†, `mens-sportswear/tops`†, `/browse/activewear/`† | Activewear branch in the breadcrumb or URL is the strongest signal. Quarter-zips are ambiguous: Alo files a ¼-zip under `Outerwear:Coverups:Pullovers`†, Naadam's "Cashmere Slim Quarter Zip"† is a sweater, Reigning Champ's "Brushed Fleece Standard Quarter Zip"† is a sweatshirt. Use the fabric noun (cashmere/merino → sweater; fleece/terry → sweatshirt) |
| Polos | polo†, polo shirt†, rugby | Polos†, Polo Shirts†, T-Shirts & Polos† | `polos`†, `polo-shirts`†, `mens-polo-shirts`† | "Polo sweater"† (Naadam, Kotn) and "Cashmere Polo"† (Negative) are knitwear. "Polo" is also a brand (Polo Ralph Lauren), so ignore it when it sits in the brand field |
| Dress shirts | dress shirt†, formal shirt† (UK), non-iron, spread collar, French cuff, poplin, twill shirt | Dress Shirts†, Formal Shirts† | `dress-shirts`†, `formal-shirts`† | **"Shirt dress" is a dress** (head noun = dress). "Dress shirt" is a shirt |
| Casual shirts / blouses | shirt, button-down†, button-up†, oxford, flannel†, linen shirt†, chambray, blouse†, overshirt†, shirt jacket†, shacket, popover | Casual Shirts†, Shirts†, Button Ups†, Shirts and Blouses†, Wovens† | `shirts`†, `casual-shirts`†, `button-downs`†, `mens-shirt-jackets`†, `shirts-and-blouses`† | Overshirts and shirt-jackets: Everlane gives them their own collection (`mens-shirt-jackets`†), Mack Weldon "ACE Overshirt"† is under Tops, Reigning Champ "Boiled Wool Warden Standard Overshirt"† is boiled wool. Suggest grading them as casual shirts when woven, and as coats when wool or lined. "Sweater Shirt"† (Faherty, type `Men's Button Ups`) is a shirt. "Blanket Shirt"† (Outerknown, Woven Shirts) is a shirt |
| Sweaters / knitwear | sweater†, jumper† (UK), cardigan†, cardi†, pullover, crewneck sweater, v-neck sweater, turtleneck, mock neck, cable knit, knit polo, sweater vest, knitwear†, cashmere crew, merino crew | Sweaters†, Knitwear†, Knits†, Jumpers†, Cardigans† | `sweaters`†, `mens-knitwear`†, `knitwear/jumpers`†, `knitwear/cardigans`† | "Knit" alone is unsafe: "knit shirt"†, "Knit Boxers"†, "Knit Pants"†, "Knit Dresses"†. Sweater-as-modifier cases: "sweater hoodie"† is a sweater (Taylor Stitch, type Sweaters), "sweater shirt"† is a shirt, "sweater dress"† is a dress, "sweater jacket / cashmere bomber"† (Naadam, type Jackets or Cardigans) is a sweater by fiber, "sweater fleece" is fleece. "Cardigan" made of french terry (Taylor Stitch "Sunset Cardigan in Rust Terry"†, type Knits) is really a sweatshirt fabric. "Sweater vest" is a sweater, not outerwear |
| Sweatshirts / fleece | sweatshirt†, hoodie†, hooded sweatshirt, crewneck sweatshirt, sweatpants†, joggers†, jogger†, french terry, fleece†, half-zip/quarter-zip† (fleece), track jacket†, zip hoodie | Sweatshirts & Hoodies†, Sweatshirts & Sweatpants†, Sweats†, Hoodies & Sweatshirts†, Lounge† | `sweatshirts-and-sweatpants`†, `sweatshirts-hoodies`†, `hoodies-sweatshirts`†, `sweatpants`†, `joggers-for-men`† | "Jogger" can be denim, chino, cashmere ("Cashmere Jogger"†) or technical (Cotopaxi "Cambio Jogger"† under Sportswear). Grade by fabric noun. "Fleece jacket"† and "Fleece Parka"† (Faherty, Women's Outerwear) are midlayer or outerwear, so decide whether polyester fleece jackets are fleece or outerwear (suggest a fleece sub-type). "Track jacket"†: Shopify places it under Activewear Sweatshirts & Hoodies† but also Coats & Jackets†. Alo files hoodies under `Outerwear:Coverups:Hoodies`† |
| Denim | jeans†, jean, denim†, selvedge†, 5-pocket (when denim), denim jacket†, trucker jacket†, jean jacket, denim shirt, jorts, denim shorts† | Jeans†, Jeans & Denim†, Denim Bottoms† | `jeans`†, `denim-shop`†, `coats-and-jackets/denim-jacket`† | "5-Pocket" pants are often not denim (Faherty "Stretch Terry 5-Pocket Pant"†). "Denim shirt" is a shirt and "denim dress" is a dress, unless the category plans to grade any denim fabric. Recommend "denim" as a fabric modifier and "jean/jeans/trucker" as the category nouns |
| Trousers / chinos | chinos†, chino, khakis†, trousers†, pants†, slacks, cargo pants, corduroy pants†, 5-pocket pant† | Pants†, Pants & Chinos†, Trousers†, Bottoms†, Non-Denim Bottoms† | `pants`†, `pants-and-chinos`†, `mens-chinos-khakis`†, `mens-trousers`†, `pants-trousers`† | **UK "pants" means underwear.** Only treat "pants" as trousers when the site locale is US. "Sweatpants", "track pants", "rain pants", "snow pants", "pajama pants", "yoga pants" and "lounge pants"† each belong elsewhere (longest-match rule) |
| Wool trousers | wool trousers, dress pants, suit trousers, flannel trousers, smart trousers†, tailored trousers, pleated trousers | Smart Trousers†, Suits & Separates† | `smart-trousers`†, `suits` | Sub-split by fiber rather than keyword (e.g. Taylor Stitch "Highline Pant in … Moon Wool"† sits in Bottoms). "Flannel" can be cotton (shirts) or wool (trousers) |
| Shorts | shorts†, chino shorts†, cargo shorts, bermuda†, bike short†, board shorts / boardshorts†, swim shorts† | Shorts† | `shorts`† | Boardshorts, swim shorts and swim trunks are swimwear. Bike shorts and running shorts are activewear (Old Navy `active-shorts`†) |
| Activewear | leggings†, legging†, tights†, sports bra†, running, training, gym, yoga, track pants†, bike short† | Activewear†, Sportswear†, Leggings† | `activewear`†, `/browse/activewear/`†, `mens-sportswear`†, `sportswear/leggings`†, `sports-bras`† | "Tights" can mean hosiery (J.Crew `socks-and-tights`†). "Base Sport" is a Negative Underwear sub-line filed under "Lounge"†. Brand lines are noisy |
| Base layers | base layer†, baselayer, thermal†, long johns†, long underwear, merino 150/200/250 crew | Thermals†, Long Johns†, Base Layer Tops† | `mens-thermal-underwear`† | "Thermal" can mean waffle-knit casual tees. Merino tees from merino brands are close to base layers, so decide by use keyword |
| Suits / blazers | suit†, suit jacket†, blazer†, sport coat†, sportcoat†, tuxedo†, dinner jacket, waistcoat (UK) / vest (US suit) | Suits & Tuxedos†, Suits & Separates†, Blazers & Sport Coats†, Suits & Formalwear† | `suits-and-tuxedos`†, `blazers`†, `blazers-sportcoats`†, `mens-suits`†, `mens-blazers`† | "Chore Blazer"† (Outerknown, OUTERWEAR - JACKETS) and "knit blazer" are unstructured, so suggest still grading them as blazers by fiber. US "vest" can mean suit waistcoat, puffer vest or fleece vest, and UK "vest" means undershirt; resolve by co-occurring nouns |
| Coats (wool / fashion) | coat†, overcoat, topcoat, peacoat, trench, car coat, chore coat, wool jacket, Harris tweed jacket†, shacket | Coats & Jackets†, Outerwear† | `coats-and-jackets`†, `coats-jackets`†, `mens-outerwear-coats`†, `jackets-coats`† | No nav split between coat types (section 3), so use title nouns plus fiber. "Sports coat" is a blazer. "Raincoat" is a shell. "Puffer coat" is insulated |
| Technical shells | rain jacket†, shell†, hard shell, soft shell, waterproof, Gore-Tex, 2.5L/3L, anorak, windbreaker†, wind jacket, rain pants† | Outerwear†, Sports Coats & Jackets† | (no dedicated slug observed) | "Shell" is also a composition-part label ("Shell: 100% recycled nylon"†), so match "shell" as a category word only in the title, never in body text. "Softshell" may be fleece-backed |
| Insulated / puffers | puffer†, down jacket†, down vest†, parka†, insulated†, quilted, synthetic insulation, PrimaLoft†, 800-fill†, gilet (UK) / vest (US) | Outerwear†, Insulation† (Cotopaxi `product_type`) | (no dedicated slug observed) | "Puffer vest" and "down vest"† are insulated, not suit vests. "Fleece parka"† is not insulated |
| Dresses | dress†, shirt dress, sweater dress, slip dress, maxi†, midi†, mini† dress, gown, jumpsuit† (out of scope?) | Dresses†, Dresses & Jumpsuits†, Knit Dresses† | `dresses`†, `dresses-and-jumpsuits`†, `womens-dresses`†, `dresses/maxi-dresses`† | Head noun "dress" wins over modifiers (shirt, sweater, tee, slip). "Dress shirt", "dress pants" and "dress socks" are not dresses: "dress" is the modifier there |
| Skirts | skirt†, skort†, mini skirt†, midi skirt | Skirts†, Skirts & Shorts† | `skirts`†, `womens-skirts-shorts`† | "Swim skirt"† is swimwear. "Skort" is skirt or activewear (Outdoor Voices "Skorts/Skirts"†) |
| Underwear | underwear†, boxer briefs†, boxers†, briefs†, trunks†, bra†, bralette, panties, knickers† (UK), thong†, hipster†, undershirt†, slip†, shapewear†; UK: pants, vest† | Underwear†, Underwear & Boxers†, Lingerie†, Intimates†, Knickers†, Bras† | `underwear`†, `underwear-and-boxers`†, `underwear-lingerie`†, `womens-intimates`†, `/l/lingerie/bras`†, `/l/lingerie/knickers`† | "Trunks" can mean swim trunks (Outerknown `Trunks`†). "Briefs" can mean swim briefs† or shapewear. "Sports bra" is activewear. "Slip dress" is a dress. "Bodysuit"† can be a top (Shopify Clothing Tops > Bodysuits†), lingerie or shapewear† |
| Socks | socks†, crew socks†, no-show, ankle socks†, dress socks†, hiking socks, compression socks† | Socks†, Socks & Underwear†, Socks & Tights† | `socks`†, `socks-and-underwear`†, `underwear-socks`† | J.Crew files socks under **accessories**†, so don't exclude on an "Accessories" breadcrumb alone if the title says sock. "Lounge Sock"† is a sock |
| Sleepwear / loungewear | pajamas†, pyjamas† (UK), PJ, sleep shirt, nightgown†, nightdress, robe†, dressing gown† (UK), lounge pants†, lounge set†, loungewear† | Sleepwear & Loungewear†, Lounge & Sleepwear†, Pajamas & Loungewear†, Nightwear†, Lounge† | `sleepwear-robes`†, `pajamas-and-loungewear`†, `mens-nightwear`†, `loungewear`† | "Lounge" is used as a dumping ground (Negative files cashmere polos, beanies and socks under "Lounge"†). "Robe" includes fleece robes filed under Accessories (Reigning Champ "Cabin Fleece Robe"†) and Taylor Stitch "Apres Robe"† under accessories. "Matching sets" can be sleep or lounge sets |
| Swimwear | swimsuit, swimwear†, swim trunks, trunks†, board shorts†, swim shorts†, bikini†, one-piece†, tankini†, rash guard†, swim briefs† | Swimwear†, Swim†, Swimsuits† | `swim`†, `swimwear`†, `swimsuits`† | "Swim shirt" or "rash guard" are swimwear. Google also files rash guards under Sporting Goods†. "Cover-up"† and "sarong"† (Andie, type Bottom) may be resortwear, not swimwear |

### 4.1 Suggested disambiguation rules

1. **Head-noun-last rule.** In English compound garment names the last garment noun is the category: "shirt dress" → dress, "sweater vest" → sweater, "dress shirt" → shirt, "puffer vest" → vest. Modifiers carry fiber or construction.
   - Evidence: "Legend Sweater Shirt"† is a button-up; "Sweater Hoodie"† and "Polo Sweater"† are sweaters.
   - Exceptions that need an explicit lexicon:
     - "sweater hoodie": the head noun is hoodie, but the knit makes it a sweater. Resolve with fiber: wool, cashmere or merino plus gauge → sweater.
     - "sweater fleece": a fleece fabric, so not a sweater.
     - "shirt jacket" / "shacket": casual shirt unless lined or wool.
     - "tee dress", "slip dress".
2. **Longest-phrase match before single words.** Match "swim trunks", "rain pants", "sweatpants", "lounge pants", "dress shirt", "sports bra", "base layer", "track jacket" and "puffer vest" as units before "trunks", "pants", "shirt", "bra", "jacket" or "vest".
3. **Fabric nouns are modifiers, never categories.** Treat knit, jersey, fleece, denim, flannel, terry, cashmere and merino as modifiers. "Knit" alone must not trigger sweater, because "knit shirt", "knit boxers" and "knit dress" were all observed†.
4. **Locale-dependent words.** On `.co.uk` or UK locale paths, "pants" means underwear and "vest" means undershirt; "jumper" means sweater, "trainers" means shoes, "gilet" means vest, "knickers" means underwear. On US sites, "vest" is resolved by co-occurring nouns: puffer, down, fleece → outerwear; suit, waistcoat → tailoring; sweater → knit.
5. **Signal weights.** Proposed order: title head noun > URL category path (J.Crew, Gap, Target, Nordstrom and M&S all encode category in category-page URLs, and J.Crew does so in its PDP canonical too) > JSON-LD BreadcrumbList > JSON-LD `category` > Shopify `product_type` and tags (Taylor Stitch tags carry `Category: Sweaters`† and `Material:Merino Wool`† [source](https://taylorstitch.com/products.json)).
   - **Store-internal labels** ("Knits", "Wovens", "Lounge", "Bottoms") are too coarse to decide alone, and are sometimes wrong (the Alo hoodie under Outerwear).
   - **Low confidence.** Flag low confidence when the top two signals disagree, or when only fabric words match.
6. **Fiber tie-breakers** inside an ambiguous noun:
   - quarter-zip or cardigan: cashmere, merino or wool knit → sweater; cotton terry or poly fleece → sweatshirt/fleece; poly/elastane → activewear.
   - jogger: denim → denim, cotton terry → sweatshirt, wool or cashmere → knit.

---

## 5. Non-apparel exclusions

**Google top-level siblings of Clothing** [source](https://www.google.com/basepages/producttype/taxonomy-with-ids.en-US.txt):
- Shoes `187` and Shoe Accessories `1933`
- Handbags, Wallets & Cases `6551` and Handbag & Wallet Accessories `6552`
- Jewelry `188`: anklets, bracelets, earrings, necklaces, rings, watches `201`
- Costumes `184`
- Clothing Accessories `167`: belts `169`, gloves & mittens `170`, hats `173`, headwear `2020`, neckties `176`, scarves & shawls `177`, sunglasses `178`, suspenders `179`, cufflinks `193`, balaclavas `1786`, neck gaiters `7230`, leg warmers `5941`, arm warmers `5942`
- Outside Apparel: Luggage & Bags `5181` (backpacks `100`, duffels `103`, totes `5608`)

**Shopify equivalents:** `aa-2` Clothing Accessories, `aa-5` Handbags, Wallets & Cases, `aa-6` Jewelry, `aa-8` Shoes [source](https://raw.githubusercontent.com/Shopify/product-taxonomy/main/dist/en/categories.txt).

**Exclusion keywords.** These are proposed; observed terms are marked †.
- **Shoes:** shoe, sneaker†, trainer(s)† (UK), boot†, loafer†, sandal†, slipper†, heel†, flat†, mule, clog, espadrille, oxford **shoe** (bare "oxford" is a shirt cloth), derby, slide.
- **Bags:** bag†, tote†, backpack†, duffel, wallet, purse, clutch, crossbody.
- **Jewelry:** necklace, earring, ring, bracelet, watch.
- **Accessories:** hat†, cap†, beanie†, toque†, scarf†, gloves†, mittens, belt, tie†, earmuffs†, sunglasses, headband.
- **Home and other:** blanket†, throw, pillow†, duvet†, sheet set†, towel†, candle, fragrance† / parfum†, gift card†, mat†.

Kotn, Naadam, Andie and Gap all sell home goods, fragrance or gift cards next to apparel, under the same PDP URL pattern [source](https://kotn.com/products.json) [source](https://naadam.co/products.json) [source](https://www.gap.com/browse/product.do?pid=1180239002).

**Edge decisions for v1** (the PRD doesn't settle these; they are proposals):
- Beanies, scarves and gloves are knit wool or cashmere and would grade meaningfully with sweater rules. Suggest excluding them in v1 per the PRD's accessories boundary, but list them as a v2 candidate.
- Socks are clothing in both taxonomies (`209`, `aa-1-18`), even though J.Crew files them under accessories. Keep them in scope.
- **Exclusion must be phrase-aware.** "Dress shoes", "sock sneakers" and "Hat Attack Rachel Bag"† are shoes or bags. "Boot-cut jeans", "slipper socks" and "bag-style pocket" are not.

---

## 6. Multi-part garments

**Observed label formats:**
1. **`Label: NN% fiber, NN% fiber; Label: …`** (Faherty, Brooks Brothers, Savage X): label before the composition, parts separated by `;`.
2. **`Label: NN% fiber (NNgsm)` on separate lines** (Cotopaxi). The fill line may have no percentage: `Insulation: 800-fill responsibly sourced down`.
3. **Label after the composition** (Taylor Stitch, J.Crew): `6-oz. 100% organic cotton SF Map pocketing.`, `92% polyester/8% elastane Repreve® lining.`
4. **Fiber before the percentage** (Gap): `Wool 100%`.
5. **`+` as the separator** (Vitamin A): `83% Recycled Nylon + 17% Elastane`.
6. **Face/back description** (Taylor Stitch): `100% RWS wool face with 30% RWS extrafine merino wool, 70% organic cotton interior.`

The parser needs all six. A part label can come before or after its composition, and "shell" and "lining" also appear in marketing prose ("a 100% recycled shell").

| Garment | Parts seen on real pages (exact text) | Recommended graded part | Notes |
|---|---|---|---|
| Down / insulated jacket | Cotopaxi Fuego: `Shell: 100% recycled nylon (37gsm)` / `Lining: 100% recycled nylon (37gsm)` / `Insulation: 800-fill responsibly sourced down` [source](https://www.cotopaxi.com/products.json). Cotopaxi Pacaya: `Main body: 100% recycled nylon (38gsm)` / `Secondary body: 97% recycled polyester, 3% spandex (215gsm)` / `Insulation: Imbotex Millefiori 40% recycled wool, 60% recycled low-melting polyester (60gsm)` [source](https://www.cotopaxi.com/products.json) | **Fill/insulation** (type: down vs synthetic, fill power), with the shell as a secondary factor | Fill often has no percentage, only a fill power. Down % may appear in prose, e.g. Outdoor Voices "filled with 80% Washed Duck Down RDS" [source](https://www.outdoorvoices.com/products.json) |
| Down / insulated vest | Faherty Range Down Vest: `Body: 100% Recycled Nylon; Lining: 100% Recycled Polyester; Yoke: 100% Cow Leather` [source](https://www.fahertybrand.com/products.json). Horizon Vest: `Body: 65% Recycled Nylon, 22% Recycled Polyester, 13% Elastane; Lining: 93% Rayon, 7% Elastane` [source](https://www.fahertybrand.com/products.json) | Fill if listed, else body | The Faherty down vest lists no fill composition, so the result is low confidence |
| Wool coat / jacket | Taylor Stitch Ojai Jacket: `12-oz. 100% pure wool from Abraham Moon. 1.5-oz. 100% recycled nylon sleeve lining.` [source](https://taylorstitch.com/products.json) | **Shell** | Lining quality (cupro/viscose vs polyester) could be a small bonus |
| Suit jacket / sport coat | Brooks Brothers: `Shell: 100% Wool; Body & sleeve lining: 100% Cupro` [source](https://www.brooksbrothers.com/slim-fit-wool-hopsack-sport-coat/MM01222.html) | **Shell** | Lining as a bonus. Search snippets suggest Ralph Lauren uses a "back yoke lining" plus a "sleeve lining", but I did not open that page |
| Wool trousers | Taylor Stitch Highline Pant: `12-oz. 100% pure wool … 1.5-oz. 100% recycled nylon front leg half lining. 5.5-oz. 100% organic cotton herringbone on interior waistband, binding and pocketing.` [source](https://taylorstitch.com/products.json) | **Shell** (first-listed) | |
| Jeans / chinos / denim jacket | `14-oz. 78% cotton, 22% hemp nep selvedge denim. 6-oz. 100% organic cotton SF Map pocketing.` (Straight Jean); `…SF Map bottom front pocket lining` (Jackson Jacket) [source](https://taylorstitch.com/products.json) | **Main fabric** (ignore pocketing) | Pocketing is usually labelled "pocketing" or "pocket lining" |
| Sweater | Taylor Stitch lists trims as construction, not composition: `100% RWS extrafine merino wool… 1x1 rib at collar, cuffs and bottom opening` [source](https://taylorstitch.com/products.json). Haven Sweater Hoodie face/back: `100% RWS wool face with 30% RWS extrafine merino wool, 70% organic cotton interior` [source](https://taylorstitch.com/products.json) | **Body** (or face) | I could not open a live page with "Body: … / Rib: …" composition for a sweater (see "Could not source") |
| Hoodie / sweatshirt | Reigning Champ: `Fabric: 100% Cotton 390 GSM` (single part) [source](https://reigningchamp.com/products/kyoto-black-midweight-terry-standard-hoodie-black). Search snippets show Uniqlo using `Body: 100% Cotton/ Rib: 82% Cotton, 18% Polyester/ Hood Lining: 61% Cotton, 39% Polyester/ Pocket Lining: 100% Cotton` [search result](https://www.uniqlo.com/sg/en/products/E444967-000), but the page timed out and is **unverified** | **Body** | The rib is commonly a poly or elastane blend, so it should not drag the grade down |
| Swimwear | Vitamin A one-piece: `83% Recycled Nylon + 17% Elastane` (lining not listed) [source](https://www.vitaminaswim.com/products/vitamin-a-mika-one-piece-deep-earth-ecolux). J.Crew one-piece: `82% polyamide/18% elastane.` + `92% polyester/8% elastane Repreve® lining.` [source](https://www.jcrew.com/p/womens/categories/clothing/swim/cutout-one-piece-full-coverage-swimsuit-with-buttons/BP239) | **Body / main fabric** | Board shorts may list a mesh liner as a second part |
| Bra | Savage X: `Body: 93% Cotton, 7% Elastane; Cup Lining: 93% Cotton, 7% Elastane; Mesh: 87% Nylon, 13% Elastane` [source](https://www.savagex.com/products/COTTON-ESSENTIALS-UNLINED-BRA-BA2458935-0886). Outdoor Voices sports bra: single `72% Nylon, 17% Lycra, 11% Polyester` [source](https://www.outdoorvoices.com/products/w-doing-things-bra-polka-dot) | **Body** | The UK snippet for the same Savage X product showed different text ("Wing Lining"), so the page differs by region |
| Bag (excluded, but parser test) | Faherty tote: `Shell: 100% Cotton, Trims: Cowhide` [source](https://www.fahertybrand.com/products.json); Andie bag: `100% Raffia/Lining:100% Linen/Handles: 100% Rattan` [source](https://www.andieswim.com/products.json) | n/a | Shows that `/` and `,` can also separate parts |

**Graded-part rule (proposal).**
1. Grade the part labelled body, shell, main, outer, self, face or main fabric.
2. If no part is labelled, grade the first unlabelled composition.
3. For insulated garments, grade the fill or insulation and treat the shell as secondary.
4. Ignore parts labelled lining, pocketing, pocket lining, rib, trim, contrast, yoke, binding, hood lining, cup lining, mesh, gusset or interior. Lining material may add a small bonus for coats and tailoring.

---

## 7. Detecting a PDP vs a listing page

### 7.1 Observed signals

| Signal | PDP | Listing / search | Evidence |
|---|---|---|---|
| JSON-LD `Product` / `ProductGroup` | Present on all 13 sampled non-Target PDPs | Absent: Gap listing (BreadcrumbList only), J.Crew PLP (BreadcrumbList only), Everlane collection and search (Organization only), Taylor Stitch collection (WebSite/Organization) | [Gap PLP](https://www.gap.com/browse/men/sweaters?cid=5180), [J.Crew PLP](https://www.jcrew.com/plp/mens/categories/clothing/sweaters), [Everlane collection](https://www.everlane.com/collections/mens-sweaters), [Everlane search](https://www.everlane.com/search?q=sweater) |
| JSON-LD `ItemList` / `CollectionPage` | Absent | Present on the Faherty collection only (`CollectionPage` + `ItemList`) | [Faherty collection](https://www.fahertybrand.com/collections/mens-sweaters) |
| `og:type` | `product` on most PDPs. Absent on Gap, Mack Weldon and Outdoor Voices | `website` (J.Crew, Everlane, Faherty). **`product.group` on the Taylor Stitch collection page** | [TS collection](https://www.taylorstitch.com/collections/mens-sweaters). The core Open Graph spec defines `website`, `article`, `book`, `profile`, music.* and video.*; neither `product` nor `product.group` is a core type [source](https://ogp.me/) |
| No JSON-LD at all | Target PDP: `og:type=product` plus a "Material:" bullet | n/a | [Target PDP](https://www.target.com/p/men-s-elf-buddy-the-logo-t-shirt-red-3x-large/-/A-81883597) |
| URL patterns | `/products/<handle>` (Shopify), `/p/<code>` or `/p/<gender>/categories/…/<code>` (J.Crew), `/browse/product.do?pid=` (Gap/Old Navy), `/p/<slug>/-/A-<tcin>` (Target), `/dp/<ASIN>` (Amazon) [source](https://affiliate-program.amazon.com/help/node/topic/GP38PJ6EUR6PFBEC) | `/collections/<x>`, `/search?q=` (Shopify), `/plp/…` (J.Crew), `/browse/<gender>/<slug>?cid=` and `/browse/category.do?cid=` (Gap), `/c/<slug>/-/N-<id>` (Target), `/browse/men/clothing/…` (Nordstrom), `/l/<dept>/…` (M&S) | Section 3 |

**Traps**
- **A PDP's JSON-LD `url` can point to a collection.** Taylor Stitch's ProductGroup has `"url": "https://www.taylorstitch.com/collections/the-rugby-sweater"` [source](https://www.taylorstitch.com/products/rugby-sweater-in-heather-grey-merino-2611). Use the document URL, not the JSON-LD URL.
- A dead PDP can redirect to a PLP (J.Crew `redirectPDPToPLP=true`), so re-check after redirects and SPA navigations.
- Shopify `/collections/<c>/products/<handle>` is also a PDP. The Everlane one redirected to `/products/<handle>` [source](https://www.everlane.com/collections/mens-sweaters/products/mens-parka-dark-chocolate).

**Recommended decision.**

A page is a PDP if any of these holds:
- (JSON-LD has exactly one `Product`, or one `ProductGroup` with variants) and no `ItemList` of products, **or**
- Shopify `pageType == "product"`, **or**
- `og:type == product` together with a single price element and an add-to-cart button.

Reject the page if it has `ItemList` or `CollectionPage`, if `og:type` is `website` or `product.group` with no Product JSON-LD, or if the URL matches a listing pattern.

### 7.2 Shopify conventions (for the Shopify test retailer)

**Detect Shopify**
- `window.Shopify` or `Shopify.theme`, `/cdn/shop/` asset paths, `cdn.shopify.com`. All were present on Taylor Stitch [source](https://www.taylorstitch.com/products/rugby-sweater-in-heather-grey-merino-2611).

**Page type**
- `ShopifyAnalytics` sets `"page":{"pageType":"product","resourceType":"product","resourceId":7759503425613,…}` on PDPs.
- `"pageType":"collection"` appears on collection pages and `"pageType":"search"` on search pages. Observed on Taylor Stitch, Everlane and Faherty PDPs, and on the Everlane, Taylor Stitch and Faherty collection pages and Everlane search [source](https://www.everlane.com/search?q=sweater).

**`ShopifyAnalytics.meta.product`**
- Present inline on the PDP: `var meta = {"product":{"id":…,"vendor":"Taylor Stitch","type":"Sweaters","handle":"…","variants":[{"id":…,"price":18800,"name":"…","sku":"…"}…]}}`.
- `type` is the merchant's `product_type` and price is in **cents** [source](https://www.taylorstitch.com/products/rugby-sweater-in-heather-grey-merino-2611).

**`/products/<handle>.js`** (the documented Ajax API)
- Endpoint: `GET /{locale}/products/{product-handle}.js` [source](https://shopify.dev/docs/api/ajax/reference/product).
- Returns `title`, `handle`, `description` (HTML), `vendor`, `type`, `tags`, `price`, `price_min`/`max`, `compare_at_price`, and `variants[]` with their own `price` and `compare_at_price`. At most 250 variants.
- "All monetary properties are returned in the customer's presentment currency" [source](https://shopify.dev/docs/api/ajax/reference/product).
- On Taylor Stitch: `"type":"Sweaters"`, `"price":18800`, `"compare_at_price":null`.
- **This is the cleanest source for sale vs compare-at price on Shopify.** JSON-LD never carried the compare-at price in my sample.

**`/products/<handle>.json`** (undocumented in the Ajax reference, but works)
- Returns `{"product":{body_html, product_type, tags, variants, options, …}}` [source](https://www.taylorstitch.com/products/rugby-sweater-in-heather-grey-merino-2611.json).
- `/products.json?limit=250` lists the catalogue. I used it here to sample 3,451 products.

**Composition location on Shopify**
- Sometimes in `body_html`: Taylor Stitch, Faherty ("Material: | …"), Cotopaxi ("Materials … Shell: …").
- Often only in theme-rendered metafields, so it is absent from `body_html` but present in the PDP DOM. Examples: Everlane, Outdoor Voices, Vitamin A, Reigning Champ.
- **Implication:** read the rendered DOM (and hidden accordions), then fall back to `.js` `description`.

**Tags as structured hints**
- Taylor Stitch tags include `Category: Sweaters`, `Category - L0: Tees & Sweaters`, `Parent Category:mens-tees-sweaters` and `Material:Merino Wool` [source](https://taylorstitch.com/products.json).
- Formats are store-specific, so tags are only a bonus signal.

**`structured_data` filter output**
- `Product` for single-variant items and `ProductGroup` when variants exist, with `category` (Shopify taxonomy leaf, may be empty), `brand`, `offers` (`price`, `priceCurrency`, `availability`), `url`. No `material`, `color` or `size` in the documented example [source](https://shopify.dev/docs/api/liquid/filters/structured_data).

---

## Could not source

- **Retailer navs (blocked or unreachable):** H&M, Zara, Macy's, REI (403); Uniqlo, ASOS (timeouts); Patagonia (maintenance page). Amazon Fashion's category tree was not explored. These navs are not recorded here.
- **Nordstrom PDP URL pattern and JSON-LD:** plain `curl` got an empty JS shell. The Nordstrom "Dress Shirts → `/shirts/business-casual-shirts`" path came from a WebFetch summary and was not verified.
- **How often `material` is used across the web:** NO RELIABLE SOURCE FOUND. Only my own sample exists (0 of 14 PDPs).
- **A live sweater page with "Body: … / Rib: …" or "Trim:" composition:** NO RELIABLE SOURCE FOUND. The only example is the Uniqlo hoodie "Body/Rib/Hood Lining/Pocket Lining" text in a search snippet, and the page could not be opened.
- **Swimwear listing body and lining with explicit "Body:" / "Lining:" labels:** NO RELIABLE SOURCE FOUND. J.Crew uses the trailing-label format instead. Decathlon pages returned 403.
- **UK synonyms from observed sources:**
  - Confirmed from M&S nav: jumper, knickers, vest (underwear), trainers, pyjamas, dressing gown, formal shirts, trousers.
  - "Gilet", "waistcoat" and "pants = underwear (UK)": NO RELIABLE SOURCE FOUND in a fetched page. They are listed above from general usage and marked unsourced.
- **Whether Google Merchant Center or Shopping has replaced the 2021-09-21 taxonomy file:** Google's own pages give no version date. Only third-party claims that no newer file exists.
- **Most title keywords in the section 4 table not marked †** are proposals, not sourced observations. Validate them against the 100-page fixture set in milestone 5.
