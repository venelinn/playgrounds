---
title: "Display Transitions"
useItFor: "Anything that appears and disappears: dialogs, menus, popovers, toasts, banners, dropdowns."
youCanAskFor:
  - "A way in and a different way out: drop in from above, leave downwards"
  - "The dimmed background fading with the dialog, not popping"
  - "A banner that folds away so the content under it glides up"
freeWithIt: "Browsers without it still open and close the element, just without the motion. People who ask their system for less motion get the plain version too."
askForIt: "Animate this dialog in and out with @starting-style and transition-behavior: allow-discrete (plus overlay), fade the ::backdrop with it, and keep it all inside prefers-reduced-motion: no-preference."
features:
  - starting-style
  - transition-behavior
  - display-animation
  - overlay
---

<!-- Shown in the "I design" view (components/ForDesigners.astro). Notes below this line are for the shared AI skill (to come). -->

- Three states: the open rule (rest), `@starting-style` after it (where it comes in from), the closed rule (where it goes out to).
- `display` (and `overlay` for the top layer) in the transition list with `allow-discrete`, or the way out snaps.
- `::backdrop` needs its own transition and `@starting-style`.
- An author `display` beats `[hidden]` and `[popover]`: set display only on the open state, or add `display: none` to the closed one.
- Firefox (159) can't transition `display` yet: it fades in and snaps out. `overlay` is Chrome and Edge only; without it Safari snaps dialogs and popovers out.
