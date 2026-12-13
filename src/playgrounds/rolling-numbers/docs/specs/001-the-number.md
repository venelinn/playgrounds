# 001 The number

## Goal

Show how a number can roll to its new value in CSS only, and what each piece of the trick is for.

## Behaviour

- One number with six digits (places 100000 to 1) and a comma with `--place: 1000`. The script sets `--value` on `.number` and the text copy (`toLocaleString("en-CA")`).
- Value slider and box (0–999,999). −1, +1, +1,000 and Random (0–99,999) clamp to 0–999,999 and update the slider and box. The buttons are one Tab stop (`focusgroup="toolbar"`).
- Roll time 0–2000ms. 0 leaves the `@media (prefers-reduced-motion: no-preference)` block out of the CSS.
- **Window one line tall** off: no `overflow: clip` in the CSS. The stage sets `data-clip="false"`: a fade mask above and below, and a dashed outline on each window.
- **Fold the zeros in front** off: the `.digit, .comma` block and its transition are left out (000,042).
- **Every digit the same width** off: no `tabular-nums` (a 1 gets a gap after it).
- CSS card = `<style id="live-css">`. HTML card = the markup for the current value.

## The table

One row per place: `--place`, `--count` (value ÷ place, rounded down), the digit (`--count mod 10`), `--reach` (`max(value, 1) − place + 1`) and `--show` (`clamp(0, reach, 1)`). Rows with `--show` 0 are muted while folding is on.

## Browser support

`round()`, `mod()`, `lh`. Without `round()`/`mod()`, `@supports (scale: round(down, mod(3, 2), 1))` fails: the digits stay `display: none` and the text copy shows.
