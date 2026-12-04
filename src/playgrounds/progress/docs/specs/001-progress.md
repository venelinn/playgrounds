# 001 Progress and In the wild

## Goal

Show what `progress()` gives you (one 0–1 number from any value) and where you'd use it in a product.
First playground with an **In the wild** section; the section is shared so other playgrounds can add one.

## Playground

- Sliders: value (0–100, 40), start (0–50, 0), end (50–100, 100). Ranges don't overlap, so start is always below end.
- The script sets `--value`, `--from`, `--to` on `.meter`; CSS does `--p: progress(var(--value), var(--from), var(--to))`.
  `--p` is registered (`@property`, `<number>`) so it computes to a number and transitions (motion only in no-preference).
- Summary: `--p = 0.4`, plus "at or past the end: stays 1" / "at or before the start: stays 0". The script uses the same
  formula for the words; the tiles use the browser's own result.

## In the wild

- Markup: `section.wild > .wild__head + .wild__list > article.wild-card` (`--wide` spans the row).
- Each example is a `<WildExample>` in `src/pages/progress.astro` (props `id, title, css, control?, wide?`; text and markup as slots), its CSS in `examples/<id>.css`. The CSS is printed twice: in a `<style>`
  (runs the demo) and in the "Show CSS" dialog (copy). So the demo always runs on exactly the code shown.
- Example CSS is self-contained (own colours, `light-dark()` for the themes), not project tokens: people paste it elsewhere.
- `control` adds a slider under the example (stands in for the app). `shared/wild.js` sets its `data-wild-var` on the demo and
  updates the `<output>`; it also handles the Copy buttons.
- Examples: free-shipping bar (counter for the amount left, `round()` for the message swap), storage meter (two ranges on one
  value), profile card (`progress(100cqi, 260px, 560px)`, wide, frame starts at 420px).

## Checks

- Same computed values in Chromium, Firefox and WebKit (`--p`, widths, counters render).
- No sideways scroll at 390px. Audit: 0 overrides (the hue swatch is an intentional computed colour).
