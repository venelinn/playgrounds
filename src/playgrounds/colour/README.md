# Colour Playground

Part of [CSS Playgrounds](../../../README.md).

**One colour, everything else follows.** Pick a brand colour: `contrast-color()` chooses black or white text that reads well on it, and `alpha(from var(--c) / 12%)` makes the see-through versions for backgrounds, borders, hover and focus rings. Based on demos in Web Dev Simplified's "16 New CSS Features" video.

## Features

- **Brand colour:** a colour picker and eight presets (yellow and pink get black text, purple and red white). The hex shows in the group title.
- **Tints:** how see-through the background, border, hover and focus ring are (`alpha()` percentages).
- **One colour, everything follows:** button, ghost button (hover), badge, focus ring and alert, all from `--c`. The summary says which text colour was picked and its measured WCAG contrast ratio (AA / AAA / large text only / too low).
- **Tint swatches** over a checkerboard, so you can see how see-through each one is.
- **CSS** for the current colour and tints, **Good to know** (when to use `contrast-color()`, its limits, what `alpha()` replaces, our `--transparent()` @function).
- **In the wild:** status colours from one variable each (badge, button, alert), labels in any colour (add your own), a white-label card that follows a brand hue.
- Browser support (`contrast-color()`, `alpha()`), walkthrough, info icons, on-page nav, reset.

## Files

| File                     | What it does                                                                                     |
| ------------------------ | ------------------------------------------------------------------------------------------------ |
| `src/pages/colour.astro` | Controls, stage, cards, the In the wild examples (each example's CSS runs the demo and is shown) |
| `style.css`              | Brand picker and presets, the kit (all colours from `--c`), the tint swatches                    |
| `script.js`              | Sets `--c` and the tints, measures the contrast, writes the CSS card, the label form, tour       |

Specs: [docs/specs](docs/specs/README.md).
