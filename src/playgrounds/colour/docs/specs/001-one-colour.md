# 001 One colour, everything follows

## Goal

Show that one colour variable is enough for a whole component: `contrast-color()` for readable text on it, `alpha()`
for every tint. Aimed at designers (brand colours, user-picked colours, white-label themes) and the accessibility angle.

## Playground

- Brand colour: `<input type="color">` (default `#7c3aed`) + 8 preset buttons (`data-colour`, `aria-pressed` on the
  current one, `.tip` tooltip with the name). Presets set the input and fire `input`, so Reset works as usual.
- Tints: background 12% (0–50), border 40% (0–100), hover 22% (0–60), focus ring 35% (0–100).
- The script sets `--c`, `--bg-tint`, `--line-tint`, `--hover-tint`, `--ring-tint` on `.kit`. The kit's CSS uses
  `contrast-color(var(--c))` and `alpha(from var(--c) / var(--x-tint))` directly (this page's subject; the rest of the
  project keeps `--transparent()`).
- Summary: reads the button's computed `color` and `background-color` (rgb or `color(srgb …)`), WCAG 2 contrast ratio,
  rounded down to one decimal: ≥ 7 AAA, ≥ 4.5 AA, ≥ 3 large text only, else too low.

## In the wild

- **Status colours** (wide): `.tone--paid|pending|overdue|draft` set `--c`; `.badge`, `.btn`, `.alert` share tint rules;
  text is `light-dark(var(--c), oklch(from var(--c) 0.8 c h))` so it stays readable on dark backgrounds.
- **Labels in any colour:** chips get `--label` from `data-colour` (script); the form adds a chip with the picked colour;
  the Add button previews the picked colour with `contrast-color()`.
- **One card, any brand:** `--brand: oklch(0.68 0.17 var(--hue))`, header and button text from `contrast-color()`;
  the hue slider is a `data-wild-var` control (shared/wild.js).

## Checks

- Chromium, Firefox, WebKit: same computed colours; purple → white text 5.6:1, yellow → black 13.7:1; label chips flip.
- No sideways scroll at 390px. Audit: no overrides or colour findings in this page's CSS.
