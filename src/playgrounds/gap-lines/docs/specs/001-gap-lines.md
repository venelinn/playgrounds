# 001 Gap lines

## Goal

Show what gap decorations draw and every knob that changes them, on a grid that has the awkward bits (wide cells,
empty cells), plus where you'd use them in a product. Make it obvious it's Chrome/Edge only for now.

## Playground

- Controls: which gaps (select), width 1–12px (6), gap 8–48px (24), style (select), colour (select; the last option is
  `repeat(auto, #f43f5e, #22d3ee)`), `rule-break` (select, default `normal`), `rule-inset` −16–24px (0), join at
  crossings (switch, `overlap-join`), `rule-visibility-items` (select), `rule-overlap` (select).
- The script sets on `.lines`: `--gap`, `--col-width` / `--row-width` (0px turns that direction off), `--rule-style`,
  `--rule-color`, `--rule-break`, `--rule-inset` (cap), `--rule-junction` (the inset, or `overlap-join`),
  `--rule-visibility`, `--rule-overlap`. Each `rule-*` property is declared once and reads its variable.
- CSS card: the grid plus only the non-default lines (`rule` / `column-rule` / `row-rule` by "which gaps";
  `rule-inset: Npx / overlap-join` when joining).

## Unsupported browsers

- `.gl-notice` ("Chrome and Edge only for now") is shown by default and hidden with `@supports (row-rule: 1px solid)`.
- Every `rule-*` declaration is ignored: same grid, no lines (checked in Firefox and WebKit).

## In the wild

Stat dividers (flex, `column-rule`), plan comparison (`row-rule`), calendar (wide; `rule`, `rule-inset: overlap-join`,
`rule-visibility-items: around`; November 2026 starts on a Sunday via `grid-column-start: 7`).

## Checks

- Chrome 158: lines, breaks, joins, two-colour `repeat()`, `between` visibility. Firefox / WebKit: notice shown, same
  cell sizes, no lines.
- No sideways scroll at 390px. Audit: 0 overrides.
