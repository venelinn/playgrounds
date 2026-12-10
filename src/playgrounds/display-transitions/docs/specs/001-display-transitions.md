# 001 Display transitions

## Goal

Show the three pieces that let an element transition to and from `display: none`, what goes wrong without each one, and give CSS that works today.

## Controls

- **Element** (radio cards): `dialog` (default, modal), `popover`, `hidden`. Switching closes the open one.
- **Way in** and **Way out** (selects): Fade only, Slide down (default for both), Slide up, Zoom (scale 0.9).
- **Duration** 100–2000ms (500), **Distance** 0–80px (40).
- **The pieces** (switches, all on): `display` + `allow-discrete`, `@starting-style`, `overlay`, `::backdrop` transition. `overlay` is dimmed for `hidden`, `::backdrop` for `popover` and `hidden`.

## The CSS

Inside `@media (prefers-reduced-motion: no-preference)`:

- dialog / popover: the base rule is the closed state (exit values + the transition), the open rule (`[open]` / `:popover-open`) is the rest state.
- hidden: the base rule has the transition, `.notice[hidden]` is the closed state with `display: none` (an author display beats `[hidden]`).
- `@starting-style { <open> { entry values } }` after the open rule.
- dialog: `::backdrop` with its own transition and `@starting-style`.
- `translate` is written only when a move slides, `scale` only when one zooms. `transition-behavior: allow-discrete` goes when that piece is off, `overlay` leaves the property list.

## Preview

A small page (eyebrow, title, text, button, a hidden notice, more text). Checks above it:

| Check                                                                                               | When                      |
| --------------------------------------------------------------------------------------------------- | ------------------------- |
| `✓ Comes in <from above / from below / fading in / growing>` / `✗ Snaps in`                         | `@starting-style`         |
| `✓ Goes out <…>` / `✗ Snaps out: display flips to none at once` / `…can't transition display yet`   | `allow-discrete`, browser |
| `✓ Stays on top until it's gone` / `✗ Leaves the top layer at once` / `overlay: Chrome & Edge only` | dialog, popover           |
| `✓ Backdrop fades in and out` and its three failures                                                | dialog                    |

The readout under it: `Opening · display: grid · opacity: 0.42 · translate: 0px -12px · overlay: auto`, every frame while it moves, then `Open` / `Closed`.

## In the wild

- **Sign-up dialog:** `commandfor` + `closedby="any"`, in from −40px, out to +40px, backdrop fades. No script.
- **Toast:** `popover="manual"` in the window's bottom corner, in from below, out sideways, hidden four seconds after the last click.
- **Dismissible banner:** `hidden`, fades and folds its height, padding and margin with `interpolate-size: allow-keywords`.
