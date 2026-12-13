# Rolling Numbers Playground

Part of [CSS Playgrounds](../../../README.md).

**Counters that roll to the new number, in CSS only.** Each digit is a window one line tall with a column of 0–9 inside. `round()` and `mod()` work out which digit to show from one `--value`, a `transition` on `translate` makes it roll, and the digits and commas in front of the number fold away. Based on a video and CodePen by Ariakit ([codepen.io/diegohaz/pen/ogWOQWw](https://codepen.io/diegohaz/pen/ogWOQWw)).

## Features

- **Number:** value (0–999,999) and roll time (0–2000ms; 0 leaves the transition out). −1, +1, +1,000 and Random buttons above the number.
- **Pieces** (each one on/off): window one line tall (off: the columns spill out, faded, with a dashed outline on each window), fold the zeros in front, every digit the same width (`tabular-nums`).
- **CSS** and **HTML** cards: the number runs on exactly this CSS (generated from the controls); the HTML is the markup for the current value.
- **Each digit, worked out:** a table of `--place`, `--count`, the digit, `--reach` and `--show` for the current value, the same math as the CSS.
- **Good to know**, browser support (`round()`/`mod()`, `lh`) with the WestJet row, walkthrough, info icons, on-page nav.
- **In the wild:** a follower count (Follow adds one), a monthly/yearly price (`:has()` on the radios sets `--value`, no JavaScript) and a like count. Each runs on the code in its dialog: the shared `examples/ticker.css` plus its own look.

## Changes from the original

| Original                                         | Here                                                                    | Why                                                      |
| ------------------------------------------------ | ----------------------------------------------------------------------- | -------------------------------------------------------- |
| `--reach: calc(var(--value) - var(--place) + 1)` | `calc(max(var(--value), 1) - var(--place) + 1)`                         | At 0 every digit folded away, the ones too               |
| `round(down, a / b)`                             | `round(down, a / b, 1)`                                                 | The step was required in older versions of the spec      |
| Digits only                                      | A visually hidden text copy, digits `aria-hidden`                       | Screen readers read the real number, not ten digits each |
| —                                                | `@supports (scale: round(down, mod(3, 2), 1))` shows the text otherwise | Chrome before 125 would show 0 for every digit           |

## Files

| File                              | What it does                                                                                                              |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `src/pages/rolling-numbers.astro` | Controls, the number, CSS / HTML / math / tips cards, In the wild, browser support                                        |
| `style.css`                       | The stage (the window-off view), the switches, the table                                                                  |
| `script.js`                       | Writes the CSS into `<style id="live-css">` and the CSS card, sets `--value` and the text, the HTML card, the table, tour |
| `examples/`                       | `ticker.css` (the pattern, shared by the three examples) and each example's look and script                               |

Specs: [docs/specs](docs/specs/README.md).
