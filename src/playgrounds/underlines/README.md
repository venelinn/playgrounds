# Underlines Playground

Part of [CSS Playgrounds](../../../README.md).

**Underlines you can shape.** `text-decoration-inset` makes an underline shorter or longer than its text (and animates); with `text-decoration-thickness`, `text-underline-offset` and `text-decoration-skip-ink`, most fancy underlines no longer need a `::after`. Based on a demo in Web Dev Simplified's "16 New CSS Features" video.

## Features

- **Length:** start and end inset (−0.5em to 1em; positive = shorter, negative = longer).
- **Look:** thickness, offset (below zero moves the line up behind the letters), colour (hue), skip ink on/off, and **Grow from the middle on hover** (rests at `50%`, opens to the settings on hover/focus).
- **Preview:** a big word and body text with links (one wraps), so each setting shows at both sizes.
- **CSS** for the current settings, **Good to know** (one or two values, signs, percentages, `auto`, `em`, fallback).
- **In the wild:** nav links whose underline grows from the middle, a highlighter pen, hashtags that touch (`auto`). Each runs on the CSS shown under it.
- Browser support (`text-decoration-inset`, `text-underline-offset`), walkthrough, info icons, on-page nav, reset.

## Browser notes

- No `text-decoration-inset` (Safari before 27.3): full-length underline. The page says so.
- Firefox 146+ takes lengths and `auto` but **not percentages** yet, so `50%` (grow from the middle) is ignored there and the line is full length, no animation. The page detects it (`CSS.supports`) and says so.

## Files

| File                         | What it does                                                                               |
| ---------------------------- | ------------------------------------------------------------------------------------------ |
| `src/pages/underlines.astro` | Controls, preview, cards, and the In the wild examples (`WildExample`, CSS in `examples/`) |
| `style.css`                  | The preview links' underline from the variables; grow mode (`--_rest` / `--_inset` swap)   |
| `script.js`                  | Sets the variables on `.sample`, support message, CSS card, tour                           |

Specs: [docs/specs](docs/specs/README.md).
