# Design

**Chosen (2026-12-03):** name **Blend Check**, popup style **Night** (dark panel, giant letter in the grade colour, a single scale line with a pin at the exact score).

The full exploration lives on the design canvas: https://claude.ai/artifact/1qUC5xTe4oaaxXCFZPvPWg (private to the owner). A copy of its source is in [`directions/`](directions/), in case we change our minds:

| File | Direction |
|---|---|
| `Main.dc.html` | 1 · Swatch: big colour tile, muted earth palette, materials as one fabric bar |
| `Night.dc.html` | 2 · Night ← chosen |
| `Label.dc.html` | 3 · Care label: monochrome tag, the grade is the only colour |
| `Names.dc.html` | Name and icon options: Worth the Weave, Blend Check ← chosen, Worth Its Wool |

These are Design-canvas components (HTML with `{{holes}}` and `<sc-for>` loops), not the extension's code. The extension's popup is `static/popup.html` + `src/popup/popup.ts`.

## What the popup shows, and what it doesn't

Shows: the letter and one word, one line on why, the materials, the price, and the full-price grade only when on sale.

Left out on purpose: thresholds ("fine up to 20%"), rubric terms ("red flag", "acceptable"), price tiers, the step-by-step working (it's logged to the page console instead).
