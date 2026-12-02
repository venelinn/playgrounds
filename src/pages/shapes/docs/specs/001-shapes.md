# 001 Corners and paths

## Goal

Show the two new shaping tools side by side: `corner-shape` (the kind of corner `border-radius` draws) and `shape()`
(a `clip-path` that stretches with its box), plus where you'd use them in a product.

## Corners

- Seven radio cards (`.picks` / `.pick`): round, squircle (default), bevel, scoop, notch, square, superellipse.
- Sliders: `border-radius` 0–60px (36), `superellipse()` −3 to 3, step 0.5 (1.5; only used by superellipse).
- The script sets on `.corners`: `--radius`, `--shape` (the keyword, or `superellipse(k)`), `--k`.
  `.corners__main` uses `--shape`; each `.corners__item--<keyword>` sets its own `--_item-shape`.
- Radius and corner-shape transition (motion only in no-preference).
- Fallback: `.corners__note` is shown unless `@supports (corner-shape: round)`. Without support the corners are round.

## Paths

- Sliders: arrow tip 20–140px (80), wave depth 0–80px (40). The script sets `--tip`, `--wave` on `.paths`.
- Arrow: `shape(from 0 0, hline to calc(100% - tip), line to 100% 50%, line to calc(100% - tip) 100%, hline to 0, close)`.
- Wave: sides stop `wave` above the bottom, the curve's control point is `wave` below it, so the lowest point is the bottom.
- Both live in a resizable `.frame` (shared/grid.css).

## In the wild

Ticket (`corner-shape: scoop`, dashed tear line, vertical stub), cut-corner buttons (`border-radius: 14px 0` +
`notch`, `--_cyber-shape` swaps to `round` on hover/focus, transition in no-preference), wavy hero (`shape()` with two
curves, `calc(100% - 60px)` keeps the wave's height; wide card, resizable frame).

## Checks

- Chromium and WebKit compute `corner-shape`; Firefox shows the note and round corners. `shape()` computes in all three.
- No sideways scroll at 390px. Audit: no findings in this page's CSS.
