---
name: css-playgrounds
description: Modern CSS patterns from our CSS Playgrounds, with browser support checked against WestJet's targets. Use when building or reviewing UI with HTML/CSS (accordions, popovers, carousels, cards that adapt to their space, fluid type, colours and tints, shapes, staggered motion), or when someone asks which modern CSS feature to use or whether it's supported.
---

# CSS Playgrounds

Patterns the team has tried in the CSS Playgrounds, each with the code that works, what goes wrong, and where it's
supported. Generated from the playgrounds' guides (`node scripts/build-skill.mjs`); don't edit by hand.

## How to use it

1. Find the feature below and read its file before writing the code.
2. Check the **WestJet browsers** column. "✓ All": use it. "Fallback needed": the page must still work without it
   (progressive enhancement), as each file's pitfalls describe.
3. Prefer the platform: native elements and CSS over JavaScript re-implementations.
4. Motion only inside `@media (prefers-reduced-motion: no-preference)`.
5. In WestJet / Sunwing projects, use the component library's component when a file names one.

## Features

- [Accordion](features/accordion.md): FAQs, filters, booking steps, settings. Anything people scan and open one part at a time.
- [Spacing](features/spacing.md): Every screen: forms, cards, lists, settings. Anything where things sit next to each other.
