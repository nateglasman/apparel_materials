# Chrome Web Store listing

Everything the developer dashboard asks for, ready to paste. Upload `release/blend-check-<version>.zip` (made by `npm run package`).

## Store listing tab

**Name** (from the manifest): Blend Check

**Summary** (from the manifest, max 132 characters):
> Is the fabric worth the price? Click on a clothing product page to grade its fiber content against what that price usually buys.

**Category:** Shopping
**Language:** English (United States)

**Description:**

> Is the fabric worth the price?
>
> Click the Blend Check icon on a clothing product page. It reads the materials and the price, and grades the fiber content against what that price usually buys for that kind of garment.
>
> A: Great value. B: Good value. C: Fair. D: Poor value. F: Overpriced.
> ✓ Right fiber: polyester in leggings or nylon in swimwear is the right material, not a shortcut.
>
> WHAT YOU SEE
> • One letter and one line: "100% cashmere for $75", "35% acrylic for $348", "The fabric doesn't explain $795".
> • Each fiber, rated for that garment: cashmere is premium in a sweater, acrylic is a red flag.
> • On sale items, the grade at full price too.
> • Wrong guess about what the garment is? Change "Graded as" and it grades again.
>
> HOW IT DECIDES
> 18 garment types (sweaters, jeans, tees, coats, puffers, socks, activewear…), each with its own fiber ratings and typical prices from budget to luxury. Honest quality words earn a little credit (Supima cotton, Super 120s wool, selvedge denim); unverifiable ones like "Pima" or "Egyptian" earn nothing. The full rubric, with its sources, is public on GitHub.
>
> PRIVATE BY DESIGN
> • Runs only when you click its icon, only on that tab.
> • Nothing leaves your browser: no account, no tracking, no analytics, no AI.
> • Asks for no access to "all sites".
>
> GOOD TO KNOW
> • The grade covers fiber content for the price, as labelled. It doesn't judge fit, construction or durability.
> • US dollar prices only for now.
> • If a page hides its materials, Blend Check says so ("?") instead of guessing.
>
> Open source (MIT): https://github.com/nateglasman/apparel_materials

**Images** (in `store/images/`):
- Store icon 128×128: `static/icons/icon-128.png`
- Screenshots 1280×800, in this order: `screenshot-1-great.png`, `screenshot-2-overpriced.png`, `screenshot-3-right-fiber.png`, `screenshot-4-graded-as.png`, `screenshot-5-private.png`
- Small promo tile 440×280: `promo-tile-440x280.png`

**Additional fields:**
- Official URL: none
- Homepage URL: https://github.com/nateglasman/apparel_materials
- Support URL: https://github.com/nateglasman/apparel_materials/issues

## Privacy practices tab

**Single purpose:**
> Grades the fiber content of the clothing product on the current tab against its price, when the user clicks the extension's icon.

**Permission justification:**
- `activeTab`: Reads the product page the user clicked the icon on (title, price, materials) to calculate the grade. No access to any other tab or site.
- `scripting`: Runs the extension's own bundled grading script in that tab after the click. No remote code.

**Are you using remote code?** No. All code is in the package.

**Data usage:** check **none** of the data types. Blend Check collects no user data. (Category corrections the user makes are stored only in the extension's local storage on the user's device and never transmitted; Chrome's definition of "collect" covers data sent off the device.)

**Certifications:** check all three:
- I do not sell or transfer user data to third parties, outside of the approved use cases.
- I do not use or transfer user data for purposes that are unrelated to my item's single purpose.
- I do not use or transfer user data to determine creditworthiness or for lending purposes.

**Privacy policy URL:** https://github.com/nateglasman/apparel_materials/blob/main/PRIVACY.md

## Distribution tab

- **Visibility:** Unlisted for the first week (only people with the link can install it), then Public. Switching to Public doesn't need another review.
- **Regions:** United States to start (prices are graded in US dollars only). Widen later.
- **Pricing:** Free.

## Account (one time)

- Developer account registered and paid.
- Publisher name: your choice (shown on the listing).
- Contact email: verified in the dashboard (not shown publicly unless you choose).
- Trader status (EU): non-trader.
