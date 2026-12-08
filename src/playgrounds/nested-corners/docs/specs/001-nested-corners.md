# 001 Nested Corners

## Goal

Show why a rounded box inside a rounded box needs a smaller radius, and that one subtraction fixes it:
inner = outer − padding − border.

## Playground

- Sliders: radius 0–48px (24), padding 0–32px (8), border 0–8px (0), own radius 0–16px (0), zoom 1–3 (2). Switch:
  show the circles (on). Presets (radios): Card 24/8/0/0 (checked), Popover 12/4/1/0, Dialog 16/16/0/6; moving a box
  slider unchecks them.
- The script sets `--radius`, `--padding`, `--border`, `--own`, `--zoom` and `data-rings` on `.nests`. Each
  `.nest-demo` has `data-mode="same"` (`--_inner: var(--radius)`) or `"matched"`
  (`--_inner: max(var(--own), calc(var(--radius) - var(--padding) - var(--border)))`).
- Corner gap, on the diagonal: `√2 × (padding + (inner − outerInside) × (1 − 1/√2))`, where outerInside is
  `max(0, radius − border)`. Equal to the padding when the centres meet. The script sets `--gap` and `--t` (where the
  outer curve crosses the diagonal) on each `.nest` for the tick, and `data-ok` (`true` / `false` / `note`) on the demo.
- Checks: square corners (radius 0) are fine; same radius swells unless the padding is 0; matched is even, or a note
  when the formula runs out (≤ 0) or the own radius wins.

## In the wild

Popover menu (12 / 4 / 1, items 7px), photo card (slider `--card-radius`, photo 8px in), dialog (16 / 16 / 1, field and
buttons `max(6px, …)`).

## Checks

- Chromium, Firefox, WebKit: matched circles share a centre; the corner label matches the side one.
- No sideways scroll at 390px; `pnpm lint` passes.
