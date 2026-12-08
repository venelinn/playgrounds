# Nested Corners Playground

Part of [CSS Playgrounds](../../../README.md).

**A rounded box inside a rounded box.** With the same radius inside and out, the gap between them swells at the corners (the padding × √2: 11.3px for 8px). Give the inner box **outer radius − padding − border** and both corners share one centre, so the gap is even all the way round. When the padding is about as big as the radius the formula runs out (0 or less), and buttons and fields keep their own radius with `max()`. Based on Ariakit's design tip video.

## Features

- **Outer box:** radius (0–48px), padding (0–32px), border (0–8px).
- **Inner box:** own radius (0–16px, the least the matched corner gets), zoom (1–3×), and **Show the circles and their centres**.
- **Try:** Card (24 · 8), Popover (12 · 4 · 1px border), Dialog (16 · 16, own 6).
- **Same vs matched:** the two boxes side by side, zoomed on the top-left corner, with each corner's circle and centre, the gap measured down the side and across the corner, checks (`✗ The gap swells: 11.3px at the corner, 8px on the side`, `✓ Even`, `Formula runs out`) and the sum (`inner 16 = 24 − 8 − 0`).
- **CSS** for the current settings (three variables on the box, one rule for its children), **Good to know**.
- **In the wild:** a popover menu (12 − 4 − 1 = 7px items), a photo card (a slider for the card's radius; the photo follows), a dialog (the formula runs out, so the field and buttons keep 6px with `max()`).
- Browser support (`max()`), walkthrough, info icons, on-page nav, reset.

## Browser notes

Works in every current browser. The zoom on the stage uses the CSS `zoom` property (every current browser; Firefox since 126); the CSS you copy doesn't.

## Files

| File                             | What it does                                                                             |
| -------------------------------- | ---------------------------------------------------------------------------------------- |
| `src/pages/nested-corners.astro` | Controls, the two boxes, cards, and the In the wild examples (CSS in `examples/`)        |
| `style.css`                      | The boxes, their inner corners (`data-mode`), the circles, the gap ticks and labels      |
| `script.js`                      | Sets the variables, works out the corner gap, writes the checks, sums and CSS card, tour |

Specs: [docs/specs](docs/specs/README.md).
