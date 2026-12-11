# Folder Tabs Playground

Part of [CSS Playgrounds](../../../README.md).

**Tabs that flow into their panel.** The selected tab joins the panel with a small outward curve at each foot. `border-radius` only curves a box inwards, so each curve is painted: a box the size of the radius beside the tab, and one `radial-gradient` that's see-through inside a circle and the tab's colour outside. A one-pixel ring draws the border on the curve, each stop is softened by 0.2px so the edge isn't jagged, and `:has()` squares off the panel's corner under the first tab. Based on Ariakit's video and Diego Haz's CodePen.

## Features

- **Shape:** curve radius (4–32px), text size (14–28px).
- **Steps:** each of the four steps behind a switch (curve, border ring, smooth pixels, first-tab fix), plus **Show the boxes and the circle** (outlines the two boxes, tints the see-through circle).
- **Preview:** real ARIA tabs (click, arrow keys, Home, End: `focusgroup="tablist"`, with the shared fallback for Firefox and Safari) and a **pixel view**: the right-hand curve at one square per pixel, hard stops next to softened ones, with the true circle drawn over them.
- **CSS** for the current settings (step by step, as in the original), **Good to know**.
- **In the wild:** a comments card (with a border, so the ring), browser tabs (no border: two stops), a plan switcher on a coloured card (the first tab is selected, so the fix shows), and **too many tabs** (from Ariakit's overflow series: the strip scrolls, an edge fades only while there's more that way, ‹ › buttons show only on a side you can scroll to, and the open tab always scrolls fully into view; a slider narrows the bar). Each runs on the CSS shown under it, plus the shared tab switching (`tabs.js`).
- Browser support (`radial-gradient()`, `:has()`), walkthrough, info icons, on-page nav, reset.

## Browser notes

Works in every current browser. Without `:has()` the first tab keeps the panel's round corner.

## Files

| File                   | What it does                                                                                           |
| ---------------------- | ------------------------------------------------------------------------------------------------------ |
| `src/pages/tabs.astro` | Controls, preview, pixel view, cards, and the In the wild examples (`WildExample`, CSS in `examples/`) |
| `style.css`            | The preview tabs: the four steps as private variables swapped by `data-*` on `.folder`                 |
| `script.js`            | Sets the variables, writes the CSS card, draws the pixel view, tour                                    |
| `tabs.js`              | Tab switching for every tab list on the page (WAI-ARIA tabs pattern); shown in each example            |
| `examples/overflow.js` | Too many tabs: which way there's more (`data-more`), the scroll buttons, keeps the open tab in view    |

Specs: [docs/specs](docs/specs/README.md).
