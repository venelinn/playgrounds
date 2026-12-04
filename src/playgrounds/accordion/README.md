# Accordion Playground

Part of [CSS Playgrounds](../../../README.md).

**An accordion made of plain `<details>` and `<summary>`**, like our component library's `AccordionNative`
(`component-library/packages/shared-components/src/components/AccordionNative`). The browser opens and closes it, the
keyboard works, find-in-page finds closed text, and items with the same `name` keep one open at a time.

## Features

- **Behaviour:** single (shared `name`, one open) or multiple; collapsible (single: the open item can close; "not
  collapsible" isn't native, the script stops the click like the component does); animate open and close; tint the open item;
  icon turns a quarter (90°) instead of half.
- **Look:** border width, space between items (0 = items share one border), item corners, trigger padding. Each sets one
  of the component's public `--accordion-*` variables.
- **Expand / collapse all** (multiple), a live "Open: …" line.
- **Code:** a CSS card with only the variables you changed, and an **HTML / React** card (`.code-switch` pills): plain
  `<details name>` markup, or `<AccordionNative>` with Item / Trigger / Content (+ ExpandCollapseButton for multiple).
- **Good to know**, **In the wild** (FAQ with `name`, filter sidebar with `:has(:checked)` dots, booking summary),
  browser support (`name`, `::details-content`, `calc-size()`), walkthrough, info icons, on-page nav, reset.
- **Horizontal example** (In the wild): destination panels in a row, still `<details name>`. A grid: the open panel's column is `8fr`, the others `1fr` (min 44px), and `grid-template-columns` animates in every browser. A container query stacks them as rows when the box is under 480px.
- **Tint the open item** uses `Highlight` at 15% (brand-neutral, like the component's defaults) and adds side padding so the tint doesn't stop at the text.

## Files

| File                                | What it does                                                                                   |
| ----------------------------------- | ---------------------------------------------------------------------------------------------- |
| `src/pages/accordion.astro`                         | Controls, the accordion, code cards, Good to know, the In the wild examples                    |
| `../../shared/accordion-native.css` | The component's CSS (`AccordionNative.module.scss` as plain nested CSS), self-contained        |
| `style.css`                         | Sets the component's public variables to the playground's look; controls layout                |
| `script.js`                         | Single / multiple (`name`), not-collapsible, variables, expand all, status, CSS / HTML / React |

Differences from the library CSS: motion is inside `@media (prefers-reduced-motion: no-preference)` (the library uses a
`--_motion` multiplier with a `reduce` query), `calc-size()` is a `@supports` variable swap instead of a second
`block-size` line, and the toggle-all button styles itself (no shared Button). The disabled item state isn't shown.

Specs: [docs/specs](docs/specs/README.md).
