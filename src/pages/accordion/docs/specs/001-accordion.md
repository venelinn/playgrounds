# 001 Accordion

## Goal

Show the component library's `AccordionNative` working on plain HTML: what's native (`name`, keyboard, find-in-page),
what the component adds (not collapsible, expand all), and its `--accordion-*` variables.

## Behaviour

- Single: every item gets `name="demo"`; switching from multiple keeps only the first open item. Multiple: no `name`,
  the "Expand all / Collapse all" button shows (`hidden` otherwise, `data-state` turns its icon).
- Not collapsible (single only): a click on the open item's `<summary>` is cancelled. The switch is disabled in multiple.
- Every item's `toggle` event refreshes the status line and the code (covers clicks, `name` closing others and
  find-in-page opening one).

## Variables (set on `#accordion` only when they differ from the default)

| Control              | Variable                       | Value                                            |
| -------------------- | ------------------------------ | ------------------------------------------------ |
| Border width         | `--accordion-border-width`     | 0–4px (default 1)                                |
| Space between items  | `--accordion-item-spacing`     | 0–24px (0 = default: share one border)           |
| Item corners         | `--accordion-item-radius`      | 0–16px                                           |
| Trigger padding      | `--accordion-trigger-padding`  | `Nrem 0` (default 1rem)                          |
| Icon turns a quarter | `--accordion-icon-open-rotate` | 90deg (default 180deg)                           |
| Tint the open item   | `--accordion-item-open-bg`     | `color-mix(in srgb, CanvasText 5%, transparent)` |
| Animate opening off  | `--accordion-content-duration` | 0s                                               |

## Code

CSS card: the changed variables on `.faq`. HTML / React card (`.code-switch`): the current items, `name` and `open`
state; React uses `type`, `collapsible` and `defaultValue` from the current state.

## In the wild

FAQ (`name`, plus turning into a cross, `interpolate-size: allow-keywords` + `::details-content`), filter sidebar
(multiple, dot via `:has(:checked)`), booking summary (one `<details>`, total in the summary).

## Checks

Chromium, Firefox and WebKit: single keeps one open, not collapsible, expand / collapse all, variables apply. Opening and
closing animate in Chrome (and the current WebKit build); Firefox opens instantly. No sideways scroll at 390px. Audit 0 overrides.
