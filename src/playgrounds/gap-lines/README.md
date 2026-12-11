# Gap Lines Playground

Part of [CSS Playgrounds](../../../README.md).

**Lines in the gaps.** Gap decorations (`rule`, `column-rule`, `row-rule`) draw dividers between grid and flex items, inside the gaps: no borders on the items, no pseudo-elements, no `:not(:last-child)` fixes, and nothing to redo when the layout wraps. Based on a demo in Web Dev Simplified's "16 New CSS Features" video.

**Chrome and Edge 149+ only for now.** Other browsers ignore the properties: the layout is the same, just without lines. The page says so in a note that hides itself where `row-rule` is supported (`@supports`).

## Features

- **The lines:** which gaps (both / columns / rows), line width, gap, style (solid, dashed, dotted, double), colour (or two colours taking turns with `repeat(auto, …)`).
- **Crossings and ends:** `rule-break` (normal / intersection / none), `rule-inset` (−16 to 24px), join at crossings (`overlap-join`), `rule-visibility-items` (all / around / between), `rule-overlap`.
- **The grid:** 4 columns, cells 1 and 8 span two, two empty cells at the end, so every setting changes something.
- **CSS** with only the lines that differ from the defaults; **Good to know**.
- **In the wild:** stat dividers on a flex row (`column-rule`), a plan comparison (`row-rule` only), a wrapping toolbar (`column-rule` + `column-rule-inset` + `row-rule`, with a width slider and the `ResizeObserver` script it replaces), a calendar month (`rule` + `overlap-join` + `rule-visibility-items: around`).
- Browser support, walkthrough, info icons, on-page nav, reset.

## Files

| File                        | What it does                                                                                    |
| --------------------------- | ----------------------------------------------------------------------------------------------- |
| `src/pages/gap-lines.astro` | Controls (sliders + selects), the grid, cards, In the wild examples, the "Chrome only" note     |
| `style.css`                 | The demo grid: every `rule-*` property reads a variable from the script; the note's `@supports` |
| `script.js`                 | Sets the variables on `.lines`, writes the CSS card, tour                                       |

Specs: [docs/specs](docs/specs/README.md).
