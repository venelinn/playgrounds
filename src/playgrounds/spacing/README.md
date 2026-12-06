# Spacing Playground

Part of [CSS Playgrounds](../../../README.md).

**Three named gaps on one scale.** Odd gaps (13, 15, 19, 22px) look accidental; steps of 8 look planned. The page
turns a spacing system on and off on two real cards and measures every gap like a design tool: green on the scale,
red off it. The CSS: spacing tokens from one base unit, `gap` on the parent instead of margins, `round()` to snap a
worked-out value onto the grid, and `text-box: trim-both cap alphabetic` so padding around text looks as big as it is.

## Features

- **Scale:** base unit 8px (4, 8, 16, 24, 32, 48) or 4px (adds 12, 20, 40). **Snap to the scale** off swaps every
  gap for a hand-typed guess (5, 7, 13, 15, 19, 22px).
- **Three gaps:** tight, default and section, each picked from the scale (steps not on the current scale are hidden;
  a role on one of them moves to the nearest step, ties going up).
- **Check it:** trim the text box (`text-box`), show the grid (every `--base` px from each card's inner edge) and a
  tint on every text box.
- **Measured like a design tool:** a booking form and a stats card; 17 gaps measured live, text measured to its
  letters (cap top and baseline), the summary counts the gaps on the scale.
- **CSS** for the current settings (tokens, `gap`, `round()` padding, the trim), **Good to know** (gap over margins,
  three roles, `round()`, text-box support, why 8).
- **In the wild:** stats whose padding follows the text size and snaps with `round()` (text size slider), a form in
  groups (parts: The spacing / The look), a chat list with trimmed unread badges, a settings screen.
- Browser support (`flexbox-gap`, `round-mod-rem`, `text-box`), walkthrough, info icons, on-page nav, reset, the
  "I design" guide.

## Files

| File                      | What it does                                                                          |
| ------------------------- | ------------------------------------------------------------------------------------- |
| `src/pages/spacing.astro` | Controls, the two demo cards, cards, In the wild (each example's CSS runs its demo)   |
| `style.css`               | Role pickers, the demo's spacing (roles, off-scale values, trim, grid), measure marks |
| `script.js`               | Sets the base and roles, measures the gaps and draws the labels, CSS card, tour       |
| `guide.md`                | Designer copy ("I design") and the AI skill's notes                                   |
| `examples/*.css`          | In the wild: `kpi`, `form-spacing` + `form-look`, `chat`, `prefs`                     |

Specs: [docs/specs](docs/specs/README.md).
