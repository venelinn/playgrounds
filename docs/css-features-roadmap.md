# New CSS features: what we build, and what waits for Baseline

Where the playground ideas come from, which ones are done, and which ones wait until browsers catch up. Update the
**Status** column when something lands, and re-check the **Waiting** list every few months.

Support is from MDN's browser-compat data (checked **2026-12-02**). "All three" means Chrome/Edge, Firefox and Safari.
Re-check with the MDN key in the last column before building.

## Source

**"Use These 16 New CSS Features Instead of JavaScript"** (Web Dev Simplified, YouTube `mUdAoSwJ8Uw`, autumn 2026).
Each feature gets a simple demo, then 1–3 real-world examples. That second part is what our playgrounds were missing:
see [In the wild](#in-the-wild-sections) below.

## Build now

Works in all three browsers, or falls back without breaking the page.

| #   | Feature                                              | Playground                                               | Support                                                                                                   | Status  | MDN key                                                      |
| --- | ---------------------------------------------------- | -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ------- | ------------------------------------------------------------ |
| 1   | `progress()`                                         | **Progress**: one number drives many styles              | All three (Chrome 138, Safari 26, Firefox 155)                                                            | ✅ Done | `css.types.progress`                                         |
| 2   | `shape()` + `corner-shape`                           | **Shapes**: arrows, waves, tickets, notches              | `shape()` all three. `corner-shape` Chrome 139, Safari 27.3, Firefox preview                              | ✅ Done | `css.types.basic-shape.shape`, `css.properties.corner-shape` |
| 3   | `contrast-color()` + `alpha()`                       | **Colour from one variable**                             | All three (`alpha()` since Sep 2026)                                                                      | ✅ Done | `css.types.color.contrast-color`, `css.types.color.alpha`    |
| 4   | Gap decorations (`rule`, `row-rule`)                 | **Gap lines**: dividers with no borders                  | Chrome 149 only. Without it: no lines, layout unchanged                                                   | ✅ Done | `css.properties.row-rule`                                    |
| 6   | `<details name>`, `::details-content`, `calc-size()` | **Accordion**: our component library's `AccordionNative` | `name` and `::details-content` in all three; `calc-size()` Chrome only (opening isn't animated elsewhere) | ✅ Done | `html.elements.details.name`                                 |
| 5   | `text-decoration-inset`                              | **Underlines**: shorter, longer, animated                | Chrome 157, Firefox 146 (lengths only, no %), Safari 27.3 (not released yet)                              | ✅ Done | `css.properties.text-decoration-inset`                       |

**Add to existing playgrounds**

| Feature                                                     | Where    | What to add                                                                              | Status  |
| ----------------------------------------------------------- | -------- | ---------------------------------------------------------------------------------------- | ------- |
| `sibling-index()` / `sibling-count()`                       | Siblings | Card fan, staggered menu (open in order, close in reverse)                               | ✅ Done |
| Anchor positioning (`anchor-size()`, `position-visibility`) | Popover  | Dropdown at least as wide as its button; a note that follows a highlight while scrolling | ✅ Done |

**Our own CSS:** `alpha(from var(--c) / 12%)` does what our `--transparent()` `@function` does, and works in Firefox.
Swapping it in would bring the tints back in Firefox (only `--type()` would still need `@function`).

## Waiting for Baseline

Good ideas, but one or more browsers don't have them yet. Build when they do.

| Feature                     | What it does                                                   | Missing in (Dec 2026)   | Notes                                 |
| --------------------------- | -------------------------------------------------------------- | ----------------------- | ------------------------------------- |
| `random()`                  | Random sizes, angles, colours, delays (sticky notes, snowfall) | Firefox (in beta)       | Presenter's top 3. Fun for decoration |
| `symbols()` in `list-style` | Custom markers: ① ② ③, `* † ‡`, emoji steps                    | Safari                  | Falls back to normal numbers          |
| `text-overflow: "string"`   | Own cut-off text (`" […]"`, `" →"`), both ends while scrolling | Safari (in beta)        | Falls back to clipping                |
| `margin-trim`               | Container drops its first/last child's outer margin            | Firefox; Chrome partial | `gap` usually does the job            |

## Skipped

| Feature                               | Why                                                                    |
| ------------------------------------- | ---------------------------------------------------------------------- |
| `scroll-snap-type: pair`              | Too niche (pannable maps), Chrome only                                 |
| `:playing` / `:paused` / `:buffering` | Only useful for custom video players                                   |
| `light-dark()` with images            | Useful, but small: a line in the theming docs rather than a playground |

## In the wild sections

Every playground shows the mechanism well (controls, the math, browser support), but not where you'd use it in a
product. Each playground gets an **In the wild** section: 2–3 small product UIs (cart bar, profile card, ticket…)
built with the feature, each with its CSS and a Copy button.

| Playground | In the wild | Notes                                                                                                                                                                        |
| ---------- | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Progress   | ✅          | First one, sets the pattern                                                                                                                                                  |
| Siblings   | ✅          | Staggered menu (open in order, close in reverse), card fan, avatar stack                                                                                                     |
| Popover    | ✅          | Dropdowns as wide as their button (`anchor-size()`), a note that follows scrolling text, a submenu with a safe area (delay / triangle / five points, `clip-path: polygon()`) |
| Others     | ⏳          | One by one                                                                                                                                                                   |

## Next up: education (beyond the playgrounds)

Ideas from 2026-12-04. Goal: answer the team lead's "education for everyone" (know which options exist, so we ask AI and each other for the right thing).

| #   | Task                                        | Notes                                                                                                                                                                                                                                                                                                                                                                          | Status                                                                                                                                     |
| --- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | Short explainer videos                      | Container Queries, Subgrid, Colour, Siblings (45–52 s, landscape + portrait). Each is an HTML/CSS page on the shared kit (`video/kit/`), rendered with `node video/render.mjs <name> [--landscape] <seconds>`; stories in `video/storyboards.md`. On the playground: play button next to the title + sidebar link; on the home page a "▶ Video" chip and a "With video" filter | ✅ 4 done; next maybe Shapes, Gap Lines, Clamp, Popover, our own Optical Pills                                                             |
| 2   | **"How to ask for it"** on every playground | A ready prompt for AI / design specs: "an accordion" vs "an accordion that animates both ways, closes the others, works without JS"                                                                                                                                                                                                                                            | ⬜                                                                                                                                         |
| 3   | **Shared skill** from the playgrounds       | One file per feature the team's AI reads: what exists, when to use it, pitfalls. "Playgrounds = human version, skill = AI version"                                                                                                                                                                                                                                             | ⬜                                                                                                                                         |
| 4   | **Before / after** demo                     | Same task to AI with a plain prompt vs an informed one, results side by side                                                                                                                                                                                                                                                                                                   | ⬜                                                                                                                                         |
| 5   | Weekly feature post                         | One short video or example a week in Slack                                                                                                                                                                                                                                                                                                                                     | ⬜                                                                                                                                         |
| 6   | Designer quote                              | One sentence from a designer on what they learned                                                                                                                                                                                                                                                                                                                              | ⬜                                                                                                                                         |
| 7   | **"I design / I build" switch**             | Not an onboarding quiz. One header switch (remembered) changes emphasis: designers get "what it means for your designs" + examples first, code collapsed; devs get code + support first                                                                                                                                                                                        | ✅ Done 2026-12-04: switch in the header, guide per playground (`guide.md`), code folds away for designers. Copy needs a designer's review |
| 8   | Pitch to the team lead                      | 15 min, one slide: your education goal → what exists → next step (skill + prompts). Mention foundations for legacy projects                                                                                                                                                                                                                                                    | ⬜                                                                                                                                         |
| 9   | **Custom properties** playground (idea)     | Registered vs plain, side by side: _where_ it's worked out (`1em` on the card vs on a big heading), _what_ children inherit (the number vs the words `sibling-index()`), and _can it animate_ (Progress's `--p`). From Kevin Powell's lesson on when custom properties are computed                                                                                            | ⬜                                                                                                                                         |

### Why a switch, not an onboarding quiz (task 7)

A popup with questions ("Designer / Developer / Just browsing") before people see anything makes many of them leave, and people pick an answer and then miss content. The goal is education for everyone, so designers and devs should see the same knowledge.

Instead, a small **"I design / I build"** switch in the header changes the emphasis, not the content:

- **Designer:** code collapsed, a short "What this means for your designs" note on top, In the wild examples first.
- **Developer:** code open, browser support and copy buttons up front.

It remembers the choice, it's one click to change, and there's no popup. Mostly CSS (a `data-view` attribute), so it fits the minimal-JS rule.

### The ideas, strongest first (tasks 2–6)

The team lead's point: "we need to make sure we know those options exist in the first place." The playgrounds are that list of options; these make it useful for AI and for the whole team.

1. **Shared skill** (task 3): one file per feature that the team's AI reads: what exists, when to use it, what to watch for. The playgrounds are the human version; the skill is the AI version.
2. **"How to ask for it"** (task 2): a ready-made prompt for AI and for design specs on every playground. "Build an accordion" vs "build an accordion that animates both ways, closes the others, and works without JS". Designers copy it and get better results.
3. **Before / after** (task 4): the same task to AI twice, with a basic prompt and with an informed one, results side by side.
4. **Short videos** (tasks 1, 5): one feature a week in Slack. Easy for designers to take in.
5. **A designer quote** (task 6): one sentence from a designer on what they learned. Proof from users beats anything we say ourselves.
6. **Foundations for older projects:** AI can't fix legacy code without people who know HTML and CSS. A reason the education matters.

### Presenting it (task 8)

Not more features. 15 minutes, one slide: the education goal → what exists today → the next step (shared skill + prompts).

## Next up: home page

| #   | Task       | Notes                                                             | Status |
| --- | ---------- | ----------------------------------------------------------------- | ------ |
| 1   | **Search** | Filter the tiles as you type, designer words included (see below) | ⬜     |

### Search (task 1)

**Why:** 22 playgrounds and about one a day lately. The category filters only narrow it to about 7. People look for a
feature (`has`, `clamp`, `mod()`) or a need ("tabs", "price", "corners"), and neither is a category. Ctrl+F jumps but
doesn't hide the rest, and can't find the designer words that aren't on the tile. Not worth it if we stay under about
30 playgrounds for our own team only; what tips it is searching the designer words in `guide.md`.

**How:** a small filter as you type, not a search engine.

- A `<search>` with `<input type="search">` at the start of the toolbar: on the filters' line on laptops, its own line
  on phones.
- Matches each tile's name, text and tags, plus its `guide.md` "Use it for" and "You can ask for" (so "price" finds
  Rolling Numbers), plus a few extra words per tile in `index.astro` (`has` → `:has()`, "color" → Colour).
- Works with the category filter (both must match), the sort and grid / list.
- A count ("3 playgrounds", in a polite live region), an empty state with a Clear button, `/` to focus, Esc to clear,
  `?q=` in the URL so a filtered list can be shared.
- Without JavaScript the box stays hidden and the page works as now. About 40 lines in `home.js`.

## Done

| Date       | What                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-12-02 | **Progress** playground + the shared **In the wild** section (`shared/wild.css`, `wild.js`, `partials/wild.ejs`)                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 2026-12-02 | **Shapes**, **Gap Lines**, **Colour**, **Underlines** and **Accordion** (our `AccordionNative`) playgrounds                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 2026-12-02 | In the wild on **Siblings** and **Popover** (the video's examples)                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 2026-12-02 | Home: **New** badges (amber, `isNew` in the `tiles` map), sort icons on the right (Newest first by default, Featured, A–Z; `home.js`), filters on the left, no Reset button                                                                                                                                                                                                                                                                                                                                                               |
| 2026-12-02 | Home panel pinned to the top (`--page-align: start`), so filtering doesn't move it                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 2026-12-02 | Home page **quick filters**: Layout, Text, Colour & shape, Components, Values & math (CSS only, `tiles` map in `index.ejs`)                                                                                                                                                                                                                                                                                                                                                                                                               |
| 2026-12-03 | **Popover** In the wild: a submenu that doesn't slam shut (from Ariakit's video): no fix / delay / triangle / five points, the safe area drawn with `clip-path: polygon()`. The code dialog can now show a JS part too                                                                                                                                                                                                                                                                                                                    |
| 2026-12-04 | **Container Queries** explainer video (`video/`), in landscape (desktop) and portrait (phones) from one page, shown on its playground: a "Watch it in 52 seconds" pill under the title opens it in the site's dialog (`partials/video.ejs`, `shared/video.css`, `shared/video.js`)                                                                                                                                                                                                                                                        |
| 2026-12-04 | **Moved from EJS to Astro** (branch `astro`): pages in `src/pages/*.astro`, each playground's parts in `src/playgrounds/<name>/`, a `Playground` layout and `Control`, `WildSection`, `WildExample`, `VideoButton` components; In the wild CSS in real files (`examples/*.css`). Every page checked against the EJS build: identical pixels in dark, light and phone                                                                                                                                                                      |
| 2026-12-04 | **I design / I build**: header switch (saved, set before first paint); designers get "What this means for your designs" + an "Ask for it" prompt per playground (`src/playgrounds/<name>/guide.md`, an Astro content collection) and the code folded into one bar; builders get the page as before. On phones the title now sits under the header buttons                                                                                                                                                                                 |
| 2026-12-04 | Explainer videos for **Subgrid**, **Colour** and **Siblings** on a shared video kit (`video/kit/`; the Container Queries video moved onto it, renders identically). Play button next to the title, a sidebar link, and on the home page a "▶ Video" chip + "With video" filter                                                                                                                                                                                                                                                            |
| 2026-12-04 | **Siblings** In the wild: "Cards, then what's inside them", with a "Register `--card-i`" switch that shows what goes wrong with a plain custom property, plus a Good to know note. **Home page**: tiles come in one by one, then each tile's parts, using the same registered-property technique                                                                                                                                                                                                                                          |
| 2026-12-05 | **Spacing** playground: three named gaps (tight / default / section) on an 8px or 4px scale, a "Snap to the scale" switch, live gap measurements (green on the scale, red off it, text measured to its letters), `round()` card padding, `text-box` trim, an 8px grid overlay; In the wild: stats, form in groups, chat list, settings screen                                                                                                                                                                                             |
| 2026-12-05 | **Spacing** explainer video (47 s, designer-first: one line of code), on the playground and marked on the home page                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 2026-12-06 | **The site follows its own spacing rules**: the scale is now steps of 4px (the 6/10/14/18/22px half steps snapped to 8 or 16 / 24, the unused 26/30/34 removed; 2px kept for hairlines only), three roles in `base.css` (`--space-tight` 8 · `--space-default` 16 · `--space-section` 32) used by the page layout, panels, cards and controls, and `scripts/check-spacing.mjs` in `pnpm lint` flags anything off the scale                                                                                                                |
| 2026-12-07 | **Folder Tabs** playground (from Ariakit's video and Diego Haz's CodePen): the selected tab flows into its panel with a curve at each foot. Four steps behind switches (curve, border ring, ±0.2px smoothing, `:has()` first-tab fix), a pixel view (hard vs softened stops), In the wild: comments card, browser tabs, plan switcher                                                                                                                                                                                                     |
| 2026-12-08 | **Nested Corners** playground (from Ariakit's design tip video): same radius vs inner = outer − padding − border, side by side and zoomed on the corner, with each corner's circle and centre, the gap measured on the side and across the corner, presets (card, popover, dialog), `max()` for an own radius when the formula runs out. In the wild: popover menu, photo card, dialog                                                                                                                                                    |
| 2026-12-09 | **Focusgroup** playground (from Kevin Powell's "The best new CSS of 2026"): plain buttons vs `focusgroup`, six behaviours with Chrome's real defaults, inline/block, wrap, nomemory, focusgroupstart, a Tab-stop mark and key log, the HTML with inferred roles, and a fallback script for Firefox and Safari. In the wild: writing toolbar, plan tabs, file menu                                                                                                                                                                         |
| 2026-12-10 | **Display Transitions** playground (from Kevin Powell's "Transition to and from display: none"): a dialog, popover or hidden element with its way in and way out picked separately, four switches (`allow-discrete`, `@starting-style`, `overlay`, backdrop) with checks saying what goes wrong without each, and a live display/opacity readout. Progressive enhancement: every browser fades in; Safari snaps dialogs and popovers out (no `overlay`), Firefox snaps everything out. In the wild: sign-up dialog, toast, folding banner |
