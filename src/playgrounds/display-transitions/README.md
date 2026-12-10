# Display Transitions Playground

Part of [CSS Playgrounds](../../../README.md).

**Fade and slide things in and out of `display: none`.** `@starting-style` gives an element somewhere to come in from, `transition-behavior: allow-discrete` keeps it showing while it goes out, and `overlay` keeps a dialog or popover in the top layer until it's gone. The playground lets you switch each piece off to see what it's for. Based on Kevin Powell's "Transition to and from display: none" video.

## Features

- **Element:** a modal `dialog`, a `popover` (anchored under its button where anchor positioning works) or an element with `hidden`.
- **Motion:** way in and way out picked separately (fade, slide down, slide up, zoom), duration and distance.
- **The pieces** (switches): `display` + `allow-discrete`, `@starting-style`, `overlay`, the `::backdrop` transition. Pieces that don't apply to the element are dimmed.
- **Preview:** a small web page with a "Join the mailing list" button. Checks above it say what you'll see with those pieces in this browser (`✓ Comes in from above`, `✗ Snaps out: display flips to none at once`, `✗ Leaves the top layer at once`, `✓ Backdrop fades in and out`), and a line under it shows the element's `display`, `opacity`, `translate` / `scale` and `overlay` while it moves.
- **CSS** for the current settings (the preview runs on exactly this code, injected into a `<style>`), **Good to know**.
- **In the wild:** a sign-up dialog (`commandfor`, no script), a toast (`popover="manual"`, in from below, out sideways), a banner that folds away (`hidden` + `interpolate-size`).
- Browser support, walkthrough, info icons, on-page nav, reset.

## Browser notes

- Chrome and Edge 117+ do everything. Safari 18+ has no `overlay`, so a dialog or popover leaves the top layer at once and snaps out; a `hidden` element still fades out there (checked in WebKit 27.2).
- Firefox (checked in 159) has `@starting-style` and `transition-behavior` but can't transition `display`: it fades in and snaps out. The page checks this by hiding a box with a long display transition and reading its display straight after.
- Everything sits in `prefers-reduced-motion: no-preference`.

## Files

| File                                  | What it does                                                                      |
| ------------------------------------- | --------------------------------------------------------------------------------- |
| `src/pages/display-transitions.astro` | Controls, the preview page and its three elements, cards, In the wild             |
| `style.css`                           | The look of the controls, the preview page and the three elements (no motion)     |
| `script.js`                           | Writes and injects the motion CSS, the checks, the live readout, open/close, tour |

Specs: [docs/specs](docs/specs/README.md).
