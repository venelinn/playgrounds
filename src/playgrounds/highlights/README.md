# Highlights Playground

Part of [CSS Playgrounds](../../../README.md).

**Colour text without wrapping it.** The CSS Custom Highlight API: JavaScript describes the text with `Range`s and registers them as a named `Highlight` in `CSS.highlights`; CSS styles them with `::highlight(name)`. Nothing is added to the DOM. Based on the CSS-Tricks almanac entry for [`::highlight()`](https://css-tricks.com/almanac/pseudo-selectors/h/highlight/).

## Features

- **Find:** text to find, match case, whole words only. Previous / Next (and Enter / Shift+Enter in the box), a live count ("3 matches · 1 of 3").
- **Look:** a hue, and how every match looks: fill (`background-color`), underline or wavy (`text-decoration`). The current match is always filled.
- **How it's done:** _Wrap in `<mark>` instead_ does it the old way and counts the elements added (vs 0 with highlights). _Current match on top_ sets `priority = 1`; off, the current match disappears under the others (the one registered last wins a tie).
- **CSS** and **JavaScript** cards (the CSS is what the page runs on), **Good to know**, browser support with the WestJet row, walkthrough, info icons, on-page nav.
- **In the wild:** search as you type (matched letters in destination names), code colours with no spans (one highlight per token kind, comments at priority 1), tracked changes (cut / insert, "Show changes" is CSS only via a scoped `::highlight()`).

## Files

| File                         | What it does                                                                                           |
| ---------------------------- | ------------------------------------------------------------------------------------------------------ |
| `src/pages/highlights.astro` | Controls, the text, CSS / JS / tips cards, In the wild, browser support                                |
| `style.css`                  | The find field, the stage and its notes                                                                |
| `script.js`                  | Finds the ranges, registers the two highlights (or wraps `<mark>`s), writes the CSS and JS cards, tour |
| `examples/`                  | Each In the wild example's CSS and JS                                                                  |

Specs: [docs/specs](docs/specs/README.md).
