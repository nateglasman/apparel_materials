# Technical walkthrough: how the extension works, scenario by scenario

This is for Nate, who knows the domain now but not Chrome extensions. It covers:
- how an extension is built
- when it should run
- how big it should be
- how each piece of data is pulled off a page
- every scenario found so far where that goes wrong, with the planned behaviour for each

Recommendations are in **bold**. Items marked **Decision** need your answer.

Where this changes the PRD, the change is listed in [section 9](#9-what-this-changes-in-the-prd).

**Sources.**
- Page-structure facts come from the research in [`notes/taxonomy-and-detection.md`](notes/taxonomy-and-detection.md) and [`notes/products.md`](notes/products.md). Those were read from real pages on 2026-12-03.
- Chrome platform facts are from Chrome's developer documentation, linked inline. I did **not** re-open those pages this session. Milestone 1 should confirm each one in a real build, and they're flagged ⚑ below.

---

## 1. The short version

| Question | Recommendation |
|---|---|
| Pop up automatically, or wait for a click? | **Wait for a click by default.** Nothing appears on the page unless asked. Later, a per-site "Always grade on this site" switch lets the toolbar icon show the grade automatically, but still without covering the page. |
| How much of the screen? | **None, until clicked.** Then a popup about 380 × 500 px drops down from the toolbar icon and closes when you click away. An optional side panel can come later for comparison shopping. |
| How is the price pulled? | From the page's hidden product data (JSON-LD), which carried the current price on every site sampled. Fall back to the visible price, and on Shopify read the original price from Shopify's product feed. |
| How are the materials pulled? | By searching the product area's text, including collapsed "Details" sections, for "NN% fiber" patterns. Structured data almost never has it: 0 of 14 sampled pages did. |
| How is the product type known? | By scoring several clues: the last garment word in the title, then the URL, breadcrumbs, the page's category tag, and the store's own product type. If the clues disagree, the grade shows "Check category" with a dropdown. |
| Bandana, skort, shacket? | A bandana is an accessory, so it isn't graded. A skort depends on the word in front: "tennis skort" is activewear, a plain "skort" is a skirt. A shacket is a shirt unless it's wool, lined or quilted, in which case it's a jacket. The full list is in [section 6.4](#64-the-edge-garment-list). |
| Anything sent to a server? | No. Everything happens inside the browser. |

---

## 2. What a Chrome extension is made of

A Chrome extension is a small folder of files that Chrome loads. Ours will have six parts:

| Part | What it does for us | Plain-English analogy |
|---|---|---|
| **Manifest** (`manifest.json`) | Declares the name, icon, permissions and which files run where | The extension's ID card and permission slip |
| **Content script** | Runs *inside* a shopping page. It reads the page text, finds price, materials and category, and works out the grade | A reader sitting on the page |
| **Service worker** | Runs in the background. It sets the toolbar badge and passes messages between parts | The switchboard |
| **Popup** | The small window that drops down when you click the toolbar icon. It shows the scale and the reasons | The detail card |
| **Options page** | Settings: disabled sites, sites to grade automatically, the debug view | Settings screen |
| **Data files** | `fibers.json`, `categories.json`, `price-bands.json`, bundled inside the extension | The rulebook |

**Manifest V3** is the current extension format, and Chrome requires it. One rule matters for us: an extension may not download and run code from the internet ⚑ ([Chrome docs](https://developer.chrome.com/docs/extensions/develop/migrate/remote-hosted-code)). Downloading *data*, such as a newer price-band file, is allowed. Because v1 has no server, the data ships inside the extension, and updating it means publishing a new version ([section 8](#8-updating-the-rubric-after-launch)).

**The isolated world.** A content script sees the page's HTML, including hidden text and `<script type="application/ld+json">` blocks. It does **not** see the page's JavaScript variables ⚑ ([Chrome docs](https://developer.chrome.com/docs/extensions/develop/concepts/content-scripts)). That matters on Shopify, where some useful data lives in a JavaScript variable, `ShopifyAnalytics.meta`. We don't need it, because the same data is available two other ways:
- **Shopify's public product feed** (`/products/<handle>.js`). The content script can fetch it because it's on the same site.
- **The `__NEXT_DATA__` block** on Next.js sites like Gap and Quince. This is plain JSON in the HTML, so it's readable.

---

## 3. When it runs: three options

| | A. Click only | B. Quiet automatic (toolbar only) | C. PRD default: on-page badge |
|---|---|---|---|
| What the shopper sees | Nothing until they click the icon | The toolbar icon shows the letter on product pages; nothing on the page itself | A coloured chip appears in a corner of every product page |
| Install warning Chrome shows | **None** ⚑. Uses `activeTab`, which grants access to a tab only when you click ([docs](https://developer.chrome.com/docs/extensions/develop/concepts/activeTab)) | "Read and change your data on [the listed sites]" for a site list, or "…on all websites" for every site ⚑ | Same as B |
| Cost on normal browsing | Zero: no code runs until the click | A small script runs on matching sites and exits fast on non-product pages | Same as B, plus drawing the chip |
| Risk of annoying people | None | Low | Medium: it covers part of the page and can collide with chat widgets and cookie banners |
| Weakness | You have to remember to click, and there's no grade at a glance | Needs the scarier permission | Same, plus the most visual intrusion |
| Chrome Web Store review | Simplest | Broad site access can mean a longer, more detailed review ⚑ | Same as B |

**Recommendation: start with A, and let people opt into B per site.**
1. Out of the box, the extension uses `activeTab` only, so installing it shows no warning. Click the icon on any product page anywhere, and you get the grade.
2. The popup has a switch: **"Always grade on gap.com."** Turning it on asks Chrome for permission for that one site, using *optional host permissions* ⚑ ([docs](https://developer.chrome.com/docs/extensions/reference/api/permissions)). Chrome shows a small prompt.
3. On opted-in sites, the toolbar icon shows the letter automatically. The page itself is never covered.
4. The on-page chip from the PRD becomes an **off-by-default setting**, for people who want it.

This matches your instinct, keeps the permissions request minimal (which the PRD asks for), and still gives at-a-glance grades to people who want them.

**Possible extra, to test in milestone 1 ⚑.** Chrome's `declarativeContent` feature can change the toolbar icon when a page matches simple rules, without the extension reading the page ([docs](https://developer.chrome.com/docs/extensions/reference/api/declarativeContent)). An example rule is "has `<meta property="og:type" content="product">`". That could make the icon light up on product pages to say "click me", with no permission warning. It can't compute a grade, only hint that one is available.

**One cost of click-only:** Chrome removes `activeTab` access when the tab navigates to a new page ⚑. So each product page needs its own click. Whether in-page navigation on single-page sites (see [6.5](#65-site-behaviour)) counts as a new page needs testing.

---

## 4. Screen space

| Surface | Size | Behaviour | Use for |
|---|---|---|---|
| **Toolbar badge** | About 4 characters on the extension icon ⚑ ([docs](https://developer.chrome.com/docs/extensions/reference/api/action)) | Always visible | The letter, ✓ or ?, on the grade colour |
| **Popup** (recommended) | Chrome caps popups at **800 × 600 px** ⚑. Aim for **about 380 px wide, under 520 px tall**, so it fits small laptop screens | Drops from the icon. **Closes when you click anywhere else** | The scale, reasons, composition, category dropdown |
| **Side panel** (later) | Docked on the right, resizable by the user ⚑ ([docs](https://developer.chrome.com/docs/extensions/reference/api/sidePanel)) | Stays open while you browse and switch tabs | Comparing several products in a row. **v2 candidate** |
| **On-page chip** (optional setting) | About 48 × 48 px, in a corner | Draggable and dismissible. Drawn inside a "shadow DOM", a sealed box the site's styles can't break | People who want grades at a glance without clicking |

The popup mock-up is in [`rubric.md` → Display](rubric.md#display). It has three layers:
1. **The answer**: the scale, the word and one reason. Visible without scrolling.
2. **The why**: the composition with a rating dot per fiber, and the price and tier.
3. **The fine print**: the full-price grade, the confidence level, and "doesn't see construction or fit".

---

## 5. The pipeline

When you click, five steps run in order. Each is its own module with its own tests, as the PRD asks. Steps 1–3 read the page. Step 4 is pure arithmetic: the rubric, with no page access. Step 5 draws the result.

```
click ─► 1. Is this a product page? ──no──► "Open a product page to grade it"
                │yes
                ▼
         2. Extract price + composition (+ keywords, part labels)
                │
                ▼
         3. Categorize (category + confidence), or not apparel ──► "Not clothing we grade"
                │
                ▼
         4. Grade (pure function: rubric.md)
                │
                ▼
         5. Show (badge + popup), and cache the result for this URL
```

### 5.1 Is this a product page?

A page counts as one product page when any of these is true:
- the page's JSON-LD (a hidden block of standard product data that sites add for Google) has exactly one `Product` or `ProductGroup`, with no product list
- Shopify's page type says `product`
- `og:type` is `product` **and** there is one main price **and** an add-to-cart button

The page is rejected if it has a product list (`ItemList`, `CollectionPage`) or its URL looks like a listing, such as `/collections/`, `/search`, `/plp/` or `/c/…/-/N-`.

**Traps found in the research:**
- Taylor Stitch's product data has a `url` that points at a collection page. Always trust the address bar, not the data's `url`.
- Target pages have **no JSON-LD at all**. They're caught by `og:type=product` plus the price and button check.
- A product that's gone can redirect to a listing page (J.Crew). Re-check after redirects.

### 5.2 Pulling the price

**Where it comes from, in order:**
1. **JSON-LD `offers.price`.** This was the *current selling* price on every sampled site. Prices can be listed per variant (a size or colour option); use the selected variant if it can be identified (see below).
2. **Shopify product feed** (`/products/<handle>.js`): `price` and `compare_at_price` (the original price). Both are in **cents**, so 18800 means $188.00. This is the only reliable source for the original price on Shopify, since JSON-LD never carried it in the sample.
3. **Visible price on the page.** This is the fallback, and it's where the original price comes from on Gap and others. Struck-through text (`<s>`, `<del>`, CSS line-through), or words like "Was", "Reg." or "Compare at", mark the original. The other number is the current price.
4. **Currency** comes from `priceCurrency` in the JSON-LD, or from the `$`, `£` or `€` symbol. **Anything other than USD shows "?" in v1.**

**Price scenarios:**

| Scenario | Example | Behaviour |
|---|---|---|
| Normal full price | Most pages | Grade it |
| On sale, with a crossed-out original | Gap $48, was $69.95 | Grade at $48. The popup also shows "At full price: D" |
| Price depends on size or colour | Some Shopify stores price XXL higher | Use the **selected variant**. If none is selected and prices differ, grade the lowest and say "from $X" |
| Price range only, "$48–$68" | Listing-style product pages | Use the lowest, at low confidence |
| No price until a size is picked | Amazon (P04, P53) | Wait, and re-run when the size changes. If there's still no price, show **?** "Pick a size to see a grade" |
| Multipack | Mack Weldon 3-pack socks $68.40 | Divide by pack size: $22.80 a pair. Detect "3-pack", "pack of 3", "set of 3" and "includes 3 pairs" |
| "4 payments of $12.25" | Afterpay, Klarna text | Ignore. Not the price |
| "Free shipping over $75", "$20 off your first order", "Earn $10 rewards" | Banners | Ignore. Only read prices next to the product title and add-to-cart button |
| Code discount at checkout ("Extra 40% off with code") | Gap, J.Crew | Can't be seen reliably. Grade the displayed price, and note "Checkout codes aren't included" |
| Member or loyalty price shown separately | Some department stores | Grade the price anyone pays. Show the member price as a note |
| Logged-in price differs | Rare | We read what the shopper sees, so this is fine |
| Out of stock | Any | Still grade it. The price and materials are usually still there |
| Non-USD (EU, UK, Canada, or a US site in "ship to Canada" mode) | Shopify shows prices in the shopper's currency | **?** "Grades are only calibrated for US prices" |
| Resale or vintage | eBay, Poshmark, The RealReal, Depop | **Decision.** I recommend **no grade** in v1: a used price isn't comparable to new price bands |
| Custom or made-to-measure | Proper Cloth | Grade the base price at low confidence |

### 5.3 Pulling the materials

This is the hardest part. US law doesn't require fiber content on websites, and structured data almost never carries it (0 of 14 sampled pages; Faherty puts it in an unusual `additionalProperty` field).

**Where it comes from, in order:**
1. **The product area's text, including hidden parts.** Collapsed "Details", "Fabric & Care" and "Materials" sections are usually already in the page, just hidden, and a content script can read hidden text. The search is limited to the product area: start from the title (`<h1>`) and add-to-cart button, and walk out to their shared container.
2. **Labelled sections first.** Text under a heading such as "Composition", "Materials", "Fabric", "Fabric & Care", "Content" or "Details" is preferred.
3. **Embedded page data.** JSON-LD `material` and `additionalProperty` (Faherty), and the `__NEXT_DATA__` JSON on Gap and Quince.
4. **The Shopify product feed `description`**, when the text isn't on the page.
5. **Late-loading text.** Some sites load the details a moment after the page appears (Everlane, J.Crew). The extension watches for new text for a few seconds. In click-only mode this mostly solves itself, because by the time you click, the page has usually finished loading.

**Recognising a composition.** A composition is a percentage next to a fiber name from `fibers.json`, in any of the six formats observed:
- `80% cotton, 20% nylon`
- `Cotton 100%` (Gap)
- `83% Recycled Nylon + 17% Elastane`
- `Shell: … ; Lining: …`
- the label after the composition (Taylor Stitch, J.Crew)
- `wool face with … interior`

Marketing words such as "recycled", "organic", "REPREVE" and "™" are stripped. Synonyms are mapped: polyamide → nylon, spandex/Lycra → elastane, rayon → viscose.

**Composition scenarios:**

| Scenario | Example | Behaviour |
|---|---|---|
| Clean single composition | "100% cotton" | Grade it |
| Multi-part | "Shell: 100% wool; Lining: 100% cupro" | Grade the main part (body, shell, main, face, self). Show the others in the popup. Lining can add a bonus (coats, tailoring) |
| Puffer | "Shell: nylon. Insulation: 800-fill down" | Grade the **fill**, per the rubric |
| Names without percentages | "Merino Wool, Spandex" (P53, legal in the US) | Estimate shares by order, show "~ estimated", low confidence |
| Nothing found | J.Crew (P25), any site that hides it | **?** "No materials listed". At $150 and up: "Check the label before buying" |
| Composition only in a photo of the care label | Some Amazon listings | **?** No image text reading in v1 |
| Percentages don't add up to 100 | P20, P42, P54 | Within ±3: fine (the legal tolerance). More than that: low confidence. About 200 or 300: two or three unlabelled parts stuck together, so split them |
| Same fiber listed twice | "37% recycled polyester, 35% polyester" (P54) | Add them up |
| Composition changes with colour | Heather grey is often 90/10 cotton/poly, solids 100% cotton | Re-read after a colour change. Grade what's shown for the selected colour |
| Percentages that aren't fibers | "60% off", "100% satisfaction guarantee", "30% less water", "1% for the Planet", "UPF 50+" | Need a fiber word right next to the number, so these are ignored |
| Compositions of *other* products on the page | "You may also like" carousels, "Complete the look", bundles | Only read inside the product area. Never read recommendation sections |
| Shoppers' words | Reviews: "wish it were 100% cotton" | Never read reviews |
| Wrong structured data | Quince's JSON-LD says "Polyester" for a 83% triacetate dress (P47) | Visible text beats structured data when both exist |
| Other languages | "80% Baumwolle, 20% Polyamid" | `fibers.json` already has synonyms in several languages. Moot in v1, since non-USD shows ? anyway |
| Unknown fiber word | "SeaCell", a brand name | Score it acceptable, show the raw text, low confidence |
| Branded fiber names | "TENCEL™ Lyocell", "LENZING™ Modal", "Supima®" | Stripped to the fiber. Supima also triggers its bonus |
| Fill info only in prose | "filled with 80% washed duck down" (P42) | A special pattern for fill: down %, fill power, branded synthetic fills |
| Leather, suede, faux leather, sequins | "100% polyurethane coating" jackets | **–** "Not graded: fiber content doesn't describe what you're paying for" (new rule in `categories.json`) |

### 5.4 Working out the product type

**Clues, strongest first:**
1. **The title's last garment word** ("head noun"). "Shirt dress" → dress. "Dress shirt" → shirt. "Sweater vest" → sweater. Longer phrases are matched before single words: "running shorts" before "shorts", "sports bra" before "bra".
2. **The URL path**, e.g. `/mens/sweaters/`.
3. **Breadcrumbs**, e.g. Home › Women › Sweaters.
4. **The page's own category tag** (JSON-LD `category`, often a Shopify category like "Coats & Jackets").
5. **The store's product type and tags** (Shopify `type`, `Category: Sweaters`).
6. **Fiber, as a tie-breaker.** A quarter-zip in cashmere is a sweater; in polyester fleece it's activewear.

**Confidence:**
- **High** when the top two clues agree.
- **Low** when they disagree, or when only fabric words matched ("knit", "fleece" and "denim" describe fabric, not garments).

On low confidence, the popup shows the grade with "Check category ▾". **Any category change re-grades instantly and is remembered** for that product (PRD requirement).

**Not apparel at all** (a blender, a candle, a gift card, shoes, a bag): the popup says "This doesn't look like clothing we grade", and the badge stays blank.

### 5.5 Grading and 5.6 showing

Grading follows [`rubric.md`](rubric.md) exactly. It's a pure function, which means the same inputs always give the same grade, with no page access. That makes it easy to test.

Showing it:
- Set the toolbar badge.
- Fill in the popup.
- Store the result in `chrome.storage.local` against the URL, so re-opening the popup is instant.
- Re-grade if the price, colour or category changes.

---

## 6. Scenario catalogue

### 6.1 Page types

| Page | Behaviour |
|---|---|
| Product page | Grade it |
| Category or listing page, search results | "Open a product to grade it" |
| Quick-view pop-up over a listing page | v1: "Open the product page to grade it". The address doesn't change, and the pop-up is often only partly loaded. v2 candidate |
| Cart, checkout, home page | Nothing |
| Product comparison or bundle page with several products | "Several products on this page: open one to grade it" |
| Google Shopping results or ads | Nothing. Not a retailer page |
| A product page in an app-like site that changes without reloading | See 6.5 |
| Page behind a login or paywall | Works if the shopper can see it. The extension reads only what's on their screen |
| Cookie or consent wall covering the page | The text is usually still there underneath. Grade it |

### 6.2 Retailer and platform types

| Type | Examples | Notes |
|---|---|---|
| **Shopify stores** (most direct-to-consumer brands) | Faherty, Naadam, Taylor Stitch, Outdoor Voices, Mack Weldon | The easiest case: predictable data plus the `/products/<handle>.js` feed. Covers thousands of brands with one approach |
| **Large custom sites** | Gap, Banana Republic, Quince, J.Crew | Mostly readable through JSON-LD plus page text. Some load details late (J.Crew). These will need a small **site adapter**: a few lines saying where the details section lives |
| **Marketplaces** | Amazon | Composition is in a bullet list ("Fabric type") or the product details table. Price can be missing until a size is picked. Third-party sellers sometimes copy wrong details, so it's graded "as labelled" like everything else |
| **Department stores** | Target, Nordstrom, Macy's | Target: no JSON-LD, but there's a "Material:" bullet. Nordstrom and Macy's blocked automated research fetches. A real shopper's browser isn't blocked, but we couldn't collect test pages from them |
| **Resale** | eBay, Poshmark, The RealReal | **Decision**: I recommend not grading in v1 |
| **Non-US stores** | .co.uk, .eu | "?" for non-USD. The EU actually *requires* full composition on websites, so these will be easy to support in a later version |

**Recommendation: a general engine first, plus small adapters.** The general engine reads JSON-LD and searches the product-area text. Each site adapter is about 10–30 lines naming where that site keeps its details, price or breadcrumbs. Adapters are written only for the 5 test retailers and any site where the general engine fails the fixtures. The cost of this design: when a site redesigns, its adapter breaks. The general engine is the safety net, and the saved test pages (section 7) catch breakage before users do.

### 6.3 Variants and changes on the page

| Change | Behaviour |
|---|---|
| Shopper picks a different colour | Re-read the composition and price, and re-grade |
| Shopper picks a size with a different price | Re-grade at the new price |
| Shopper picks "3-pack" instead of "1 pair" | Re-grade per unit |
| The page swaps in a different product without reloading | See 6.5 |
| A price changes during a flash sale | Grade what's shown. The cache stores the price it was graded at |

How changes are detected: a `MutationObserver` (a browser feature that reports page changes) watches the price and the selected colour or size, plus URL changes such as Shopify's `?variant=`. In click-only mode, only while the popup is open. In automatic mode, for the life of the page.

### 6.4 The edge-garment list

The rule of thumb: **grade it if one of the 17 categories genuinely fits. Otherwise say so plainly rather than guessing.**

| Item | Result | Why / rule |
|---|---|---|
| **Bandana**, neckerchief, pocket square | Not graded: accessory | Added to the exclusion list. "Bandana print" shirts are still graded (phrase exception) |
| Scarf, beanie, gloves, hat | Not graded: accessory | PRD scope. Knit accessories would grade sensibly with sweater rules, so they're a **v2 candidate** |
| Shoes, bags, belts, jewellery, ties | Not graded | PRD scope. "Boot-cut jeans", "tie-front dress" and "ring-spun cotton" are protected by phrase exceptions |
| **Skort** (plain, fashion) | `dress_skirt`, skirt price band | Matched as a skirt |
| **Tennis, golf or athletic skort** | `performance_bottom` | The longer phrase wins. Usually ✓ Right fiber |
| **Shacket**, shirt jacket, overshirt | `shirt` | Shirting fabric (flannel, twill, oxford) |
| Shacket that's **wool ≥50%**, lined, or sherpa-lined | `coat` | Fiber tie-breaker. Wool jackets are coats |
| **Quilted or padded shacket** with fill listed | `insulated` | Graded on fill |
| Hoodie | `sweatshirt` | |
| Sweater hoodie in wool or cashmere knit | `sweater` | Fiber tie-breaker |
| Cardigan | `sweater` | Polyester fleece cardigan → `performance_top` |
| Quarter-zip | By fiber | Cashmere/merino → sweater. Cotton terry → sweatshirt. Poly fleece → performance top |
| Joggers | `sweatshirt` (cotton terry) | Denim joggers → `jeans`. Poly/elastane joggers → `performance_bottom` |
| Leggings, bike shorts, running tights | `performance_bottom` | Usually ✓ |
| Sheer tights and hosiery | **Not graded** | Denier, not fiber, is what you pay for. **Decision**, but I recommend excluding |
| Romper, jumpsuit | `dress_skirt` | |
| Overalls | Denim → `jeans`. Others → `dress_skirt` (jumpsuit) | Judgment |
| Bodysuit | Fashion → `tee`. Lingerie or shapewear → `underwear` | Underwear wins if the breadcrumb says Intimates or Lingerie |
| Vest | Puffer/down → `insulated`. Fleece → `performance_top`. Sweater vest → `sweater`. Suit vest or waistcoat → `tailoring`. UK site "vest" → `underwear` | Co-occurring words decide |
| Gilet | `insulated` | UK word for a puffer vest |
| Robe, kimono robe | `sleepwear` | A fashion "kimono jacket" is low confidence: ask |
| Blazer, sport coat | `tailoring` | |
| Suit (jacket + trousers sold together) | `tailoring`, suit price band | Placeholder band, low confidence |
| Co-ord set, matching set (top + bottom) | Pajama/lounge sets → `sleepwear` per set. Other sets: **not graded in v1** | No price band for sets |
| Denim jacket | `jeans` | |
| Denim skirt | `dress_skirt` | Skirt price band |
| Leather or suede jacket, shearling, faux leather | **–** not gradeable | New rule |
| Sequin or beaded dress | **–** not gradeable | New rule. The embellishment is the cost |
| Rain jacket, windbreaker, hard shell | **–** not gradeable | Rubric v1 |
| Swim cover-up | `dress_skirt` | Rash guard → `swimwear` |
| Sports bra | `performance_bottom` (shares activewear-bottom bands) | |
| Wedding dress, gown | `dress_skirt`, luxury tier | Sequins/beading → – |
| Maternity, plus size, petite, tall | Graded normally | Same fibers, same prices |
| **Kids' and baby clothing** | **Not graded in v1** | New rule: the price bands are adult. **Decision** |
| Scrubs, workwear uniforms | Graded as tee or trousers today | **Decision**: these are poly-blends for durability, and would get D's. I'd exclude "scrubs" |
| Costume | Not graded | Added to the exclusion list |
| Gift card, "mystery box", bundle of mixed items | Not graded | |
| Something no rule recognises | **?** "Couldn't tell what kind of garment this is" plus the category dropdown | Never guess silently |

### 6.5 Site behaviour

| Behaviour | Problem | Handling |
|---|---|---|
| **Single-page apps** (Gap, Quince, many Shopify themes): clicking another product changes the page without a reload | Old grade shown for the new product | Watch for URL changes. Clear the badge and re-run on change |
| **Late-loading details** | Composition not there yet | Wait and watch up to about 5 seconds, then give up with ? |
| **Details only load when the section is clicked** | Text truly absent | v1: ?. Don't click things on the shopper's page, since that's intrusive and could break their session |
| **Shadow DOM or iframes** on the site | Text hidden from normal search | Search open shadow roots. Ignore iframes (usually ads and reviews) |
| **A/B tests**: different layouts for different visitors | An adapter may miss | The general engine is the fallback |
| **Site redesign** | Adapter breaks | Fixtures plus a "Report a wrong grade" link that opens a pre-filled GitHub issue. Only sent if the user chooses |
| **Bot protection** (Cloudflare and others) | Blocks *our research fetches*, not the extension | The extension reads the shopper's own loaded page, so it's unaffected |
| **Very large pages** | Slow text search | Search only the product area, capped at about 200 KB of text |

### 6.6 The shopper's own actions

| Action | Behaviour |
|---|---|
| Changes the category | Instant re-grade. Remembered for that product URL (and for the Shopify product handle, so colour variants share it) |
| Disables a site | Options page list. The extension never runs there, even on click |
| Turns on "Always grade on this site" | Chrome permission prompt for that one site. The icon then grades automatically there |
| Wants the raw data | Debug toggle in options shows what was extracted and the full rubric working |
| Thinks the grade is wrong | "Report" opens a GitHub issue with the URL and extracted data **only if they click it** |

---

## 7. Privacy, permissions and the store listing

- **Nothing leaves the device.** No analytics, no server, and no page text, URLs or browsing data sent anywhere (PRD).
- **Permissions in the recommended design:**
  - `activeTab`: no warning ⚑
  - `storage`: no warning ⚑
  - `scripting`: needed to inject the reader on click; no warning on its own ⚑
  - `declarativeContent`, if used: no warning ⚑
  - optional host permissions per site, requested only when the shopper flips "Always grade on this site"
- **Store listing.** The Chrome Web Store asks every developer to fill in a privacy practices form. Ours is easy: no data collected or transmitted. A short privacy policy page is still worth having; a section in the GitHub README works.
- **The one-time developer fee** (about $5, unverified) is still the only cost.

---

## 8. Updating the rubric after launch

The data files ship inside the extension. To change a price band, you edit the JSON, bump the version number and upload a new build. Chrome auto-updates users after the store review, which is usually a few days ⚑.

That is fine for v1. A remote data file (fetched from GitHub, for example) would let bands update without review. MV3 allows data, but not code, to be fetched ⚑. That adds a network request and a privacy question, so it's a **v2 candidate**.

Every grade records the rubric version used (`0.2.0-draft` now), so the debug view and bug reports show which rules produced it.

---

## 9. What this changes in the PRD

| PRD says | Proposed | Why |
|---|---|---|
| "The user does nothing: … a small badge with the grade appears" | **Click to grade by default.** Per-site opt-in to automatic toolbar grades. The on-page badge is an optional setting, off by default | Your preference, no install warning, and the PRD's own least-permission rule |
| Milestone 1: "logs 'product page' or 'not a product page' on any site" | Same, but **on click** (activeTab) | Follows from the above |
| Milestone 4: "Badge and panel work on live sweater pages" | "**Toolbar grade and popup** work on live sweater pages at the 5 retailers. The optional on-page chip works when enabled" | Same |
| Categories: 12 rows | 18 categories, 17 graded | [`categories.md`](categories.md), rubric v1.1 |
| Letter grade only | Five-colour scale with words, plus ✓, ?, – states | [`rubric.md` → Display](rubric.md#display) |
| No exclusions beyond accessories | Kids/baby, leather, sequins, hosiery, non-pajama sets, resale, non-USD | This document |

---

## 10. Decisions for you

1. **Click by default with per-site opt-in** (recommended), or the PRD's automatic on-page badge?
2. **Kids' and baby clothing:** not graded in v1 (recommended)?
3. **Resale sites** (eBay, Poshmark, The RealReal): not graded in v1 (recommended)?
4. **Sheer tights and scrubs:** exclude (recommended)?
5. **Still open from the rubric:**
   - W1: should the title-claim penalty be −10 instead of −5?
   - W8: is F right for a $220 viscose stretch blazer?
