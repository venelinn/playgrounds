# Shapes Playground

Part of [CSS Playgrounds](../../../README.md).

**Two new ways to shape a box.** `corner-shape` changes what kind of corner `border-radius` draws (squircle, bevel, scoop, notch, square, or your own `superellipse()`), and `shape()` draws a `clip-path` with lines and curves in `%` and `calc()`, so it stretches with the box. Based on demos in Web Dev Simplified's "16 New CSS Features" video.

## Features

- **Corners:** seven keyword cards (round, squircle, bevel, scoop, notch, square, superellipse), the radius, and the `superellipse()` number. A big preview of your pick, plus every keyword side by side with the same radius. Borders follow the corner.
- **shape():** an arrow whose tip stays the same width while the box stretches, and a wave whose depth stays put. Drag the frame's corner.
- **Fallback:** where `corner-shape` isn't supported (Firefox for now) a note says so, and every corner is simply round (`@supports (corner-shape: round)`).
- **CSS** for the current settings, **Good to know** (needs a radius, borders follow, it animates, Firefox, `shape()` vs `path()`, morphing).
- **In the wild:** an event ticket (`scoop`), cut-corner buttons that turn `round` on hover (animated), and a wavy hero section (`shape()`, wide, resizable).
- Browser support (`corner-shape`, `shape()`), walkthrough, info icons, on-page nav, reset.

## Files

| File                     | What it does                                                                                          |
| ------------------------ | ----------------------------------------------------------------------------------------------------- |
| `src/pages/shapes.astro` | Controls, the two stages, cards, and the In the wild examples (CSS written once: `<style>` + code)    |
| `style.css`              | Keyword picker, the corner shapes, the arrow and wave `shape()`s, the fallback note                   |
| `script.js`              | Sets `--radius` / `--shape` / `--k` and `--tip` / `--wave`, writes the summary and the CSS card, tour |

Specs: [docs/specs](docs/specs/README.md).
