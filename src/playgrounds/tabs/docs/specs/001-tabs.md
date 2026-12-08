# 001 Folder Tabs

## Goal

Show how the "folder tab" curve is built from plain CSS, one step at a time, and why each step is there.

## Playground

- Sliders: curve radius 4–32px (12), text size 14–28px (18). Switches: the four steps (all on), show the boxes (off).
  Ring and smooth are disabled while the curve is off.
- The script sets `--r`, `--size` and `data-curve`, `data-ring`, `data-smooth`, `data-first`, `data-boxes` on `.folder`.
- `.folder` holds the gradient's four stops as private variables (`--_stop-a` … `--_stop-d`) plus `--_ring`,
  `--_hole`, `--_curve`, `--_box`; the `data-*` states swap them. The first-tab fix sets `--_corner` and
  `--_first-curve` under `:has(.folder__tab:first-child[aria-selected="true"])`.
- Stops (px from `--r`): ring + smooth −1.2 / −0.8 / −0.2 / +0.2 (the original); ring + hard −1 / −1 / 0 / 0;
  no ring + smooth −0.2 / +0.2; no ring + hard 0. The same table (`STOPS`) drives the CSS card and the pixel view.
- Pixel view: two canvases, the `::after` box plus two pixels around it, each pixel sampled once at its centre (as a
  browser samples a gradient). Colours read from the page (`--card`, `--edge`, `--surface`, `--accent`), redrawn on
  resize and theme change.

## In the wild

Comments card (border, ring, first-tab fix), browser tabs (no border, two stops, no fix needed), plan switcher on a
coloured card (first tab selected by default), and too many tabs (wide card, with a Bar width slider): the strip scrolls;
`examples/overflow.js` sets `data-more="start end"` on the bar, and CSS fades that edge (two registered 0–1 numbers in a
`mask-image`, clear under the button) and shows that ‹ › button; the open tab scrolls fully into view, clear of the
fade (`scroll-padding-inline`); `contain: inline-size` keeps the strip from widening the page. Each dialog shows the
example's CSS and the shared `tabs.js` (and `overflow.js` for the last one).

## Checks

- Chromium, Firefox, WebKit: the curves meet the tab's side and the panel's top border; Post squares the corner.
- No sideways scroll at 390px; `pnpm lint` passes.
