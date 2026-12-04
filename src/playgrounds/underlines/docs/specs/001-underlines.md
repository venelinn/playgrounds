# 001 Underlines

## Goal

Show what `text-decoration-inset` adds to the underline properties we already have, and where you'd use it.

## Playground

- Sliders (all `em`, so the shape holds at every size): start / end inset −0.5–1 (0), thickness 0.02–0.5 (0.08),
  offset −0.6–0.6 (0.12); hue 0–359 (340). Switches: skip ink (on = `auto`), grow from the middle (off).
- The script sets `--start`, `--end`, `--thick`, `--offset`, `--hue`, `--skip` and `data-grow` on `.sample`.
- `.sample__link`: `text-decoration-inset: var(--_inset, var(--_rest, var(--start) var(--end)))`. Grow mode sets
  `--_rest: 50%`; `:hover` / `:focus-visible` set `--_inset` to the settings. Transition only in no-preference.
- Support message: hidden when `CSS.supports("text-decoration-inset", "1px")` and `"50%"`; a different text when only
  lengths work (Firefox).
- CSS card: the settings as one rule; with grow on, the rest / hover / transition version.

## In the wild

Nav links (50% → 0% on hover/focus), highlighter (`0.5em` line, offset `-0.35em`, inset `-0.2em`, skip-ink none),
hashtags (default vs `auto`). Three in a row (`--wild-min: 300px`).

## Checks

- Chromium, Firefox, WebKit: computed inset/thickness/offset match; Firefox shows the partial-support message and
  `50%` falls back to a full line.
- No sideways scroll at 390px; audit 0 overrides.
