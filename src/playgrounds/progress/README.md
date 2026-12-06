# Progress Playground

Part of [CSS Playgrounds](../../../README.md).

**How far along is it?** `progress(value, start, end)` turns a value into a number from 0 to 1: 0 at the start, 1 at the end, never outside. Work it out once and every style can read it: a width, a colour, an angle, an opacity. Based on a demo in Web Dev Simplified's "16 New CSS Features" video.

## Features

- **The value:** value, start and end sliders. The legend shows the live `progress(…)` call, the stage the result (`--p`), and says when the value is past either end.
- **Number line:** the range from start to end, and where the value sits on it.
- **One number, many styles:** six tiles that all read the same `--p` (width, hue, needle angle, scale, opacity, and a badge that only shows at the end with `round(down, var(--p), 1)`). `--p` is a registered `<number>`, so it animates and every tile glides together.
- **CSS** for the current settings, **Good to know** (the math, units, backwards, thresholds, what you wrote before `progress()`).
- **In the wild** (first page with this section): a free-shipping bar, a storage meter with a warning, and a profile card that grows with its container (`progress(100cqi, 260px, 560px)`). Each runs on the CSS shown under it.
- Browser support (`progress()`, container units), walkthrough, info icons, on-page nav, reset.

## Files

| File                       | What it does                                                                                                           |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `src/pages/progress.astro` | Controls, stage, cards, and the In the wild examples (each example's CSS is written once and used as `<style>` + code) |
| `style.css`                | `--p` (registered) and the stage: number line, the six tiles                                                           |
| `script.js`                | Sets `--value` / `--from` / `--to`, writes the summary and the CSS card, tour                                          |

Shared: `shared/wild.css` + `shared/wild.js` (the In the wild section: layout, example sliders, Copy).

Specs: [docs/specs](docs/specs/README.md).
