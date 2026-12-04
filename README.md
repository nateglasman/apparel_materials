# apparel_materials

A Chrome extension, in progress, that grades clothing on whether its **fiber content is worth the price**. It reads the materials and price on a product page and compares them with what that price usually buys for that kind of garment.

- **Rule-based.** No AI, no account, no tracking. Everything runs in your browser.
- **Open rubric.** Every fiber rating and price band has a cited source, or is marked as a judgment call.

## Status

| Milestone | State |
|---|---|
| 0. Research | ✅ Done. See [`research/`](research/) |
| 1. Extension skeleton | Next |
| 2–6. Extraction, grading, UI, all categories, publish | Planned |

## What's here

| Path | Contents |
|---|---|
| [`PRD.md`](PRD.md) | Product requirements |
| [`research/primer.md`](research/primer.md) | A plain-English primer on clothing materials |
| [`research/rubric.md`](research/rubric.md) | The grading formula, with 30 real products scored by hand |
| [`research/categories.md`](research/categories.md), [`fiber-matrix.md`](research/fiber-matrix.md), [`price-bands.md`](research/price-bands.md) | Categories, per-category fiber ratings, price tiers |
| [`research/technical-walkthrough.md`](research/technical-walkthrough.md) | How the extension will pull price, materials and category, scenario by scenario |
| [`research/data/`](research/data/) | Draft data files the extension will ship with |
| [`spike/`](spike/) | Throwaway extraction prototype and its results on 84 live pages ([RESULTS.md](spike/RESULTS.md)) |

## Limits

The grade covers **fiber content for the price**, as labelled. It doesn't see construction, fit, fabric weight or durability. Independent lab tests find that price doesn't predict durability either.
