# 001 Spacing system

## Goal

Teach the five spacing lessons from a designer video, with the CSS that enforces them: (1) snap to 8, (2) one
scale (4, 8, 16, 24, 32, 48), (3) group with space (small inside, big between), (4) three named gaps for a whole
screen, (5) padding that looks even around text and edges on the grid. Aimed at designers first.

## Playground

- **Scale:** radio cards `name="base"` 8 (default) / 4. Scales: 8 → 4, 8, 16, 24, 32, 48; 4 → 4, 8, 12, 16, 20, 24,
  32, 40, 48. Switch `#snap` (on).
- **Check it:** `#trim` (on), `#grid` (off). The grid label shows the base (`#grid-size`).
- **Three gaps** (`#roles`, a fieldset disabled while snap is off): radios `role-tight|default|section`, values
  4–48, start 8 / 16 / 32. Steps off the current scale get `hidden`; a checked hidden step moves to the nearest one.
- The script sets on `.space-demo`: `--base`, `--space-tight|default|section` (px), `data-snap`, `data-trim`,
  `data-grid`. CSS only:
  - every gap is `var(--off-x, var(--space-role))`; `[data-snap="false"]` sets the `--off-*` guesses;
  - card padding `round(up, var(--space-default) * 1.5, var(--base))` (16 → 24);
  - `.demo-text { text-box: var(--_text-box) }`, `[data-trim="true"]` swaps in `trim-both cap alphabetic`;
  - `[data-grid="true"]` swaps in two repeating gradients every `--base` px on each card's `::after` and a tint on
    text boxes (`color-mix()`, so Firefox shows them too).
- **Measuring:** each `[data-ink]` text gets two empty `.ink-probe`s (inline-block, `1cap` tall, on the baseline):
  the first's top is the cap line, the last's bottom the baseline. 17 measures (`MEASURES` in script.js): "below",
  "right", "top"/"bottom" (padding to the first/last text). Green when the rounded size is on the current scale.
  Re-measured on every change, on resize (`ResizeObserver`) and when fonts load.
- Summary: "N of 17 gaps on the scale", plus a note when trim is on but the browser can't trim.

## In the wild

- **Stats** (`kpi.css`): padding `round(nearest, 1.25em, var(--base))`; slider `--kpi-size` 13–22.
- **A form in groups** (`form-spacing.css` + `form-look.css`, two parts).
- **Chat list** (`chat.css`): unread badges with `text-box: trim-both cap alphabetic` and `line-height: 1` as the fallback.
- **Settings screen** (`prefs.css`): sections / rows / text on the same three gaps; checkbox switches.

## Checks

- Chromium (Chrome), Firefox 159, WebKit 27.2: no console errors; snap off → 0 of 17, trim off → 4 of 17 (only the
  box-to-box gaps), base 4 with 12 / 24 → 17 of 17, reset → start. Firefox 159 in Playwright already supports
  `text-box` (webstatus.dev still lists Firefox as missing).
- No sideways scroll at 390px. Light and dark checked by screenshot.
