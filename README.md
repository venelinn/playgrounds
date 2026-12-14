# CSS Playgrounds

Small interactive playgrounds for modern CSS: move a slider, see what changes, copy the code. Made for designers and developers.

Plain HTML, CSS and JavaScript. The pages are [Astro](https://astro.build/) components, so the repeated parts (page layout, header buttons, sliders, In the wild examples, browser support panel) live in one place; Astro builds them into static HTML and ships no JavaScript of its own. Each page's own scripts are the only JS in the browser.

## Playgrounds

| Playground                                                 | What it shows                                                                                                                                                             | Docs                                                                                                                        |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| [Clamp](src/pages/clamp.astro)                             | Fluid type with `clamp(min, preferred, max)`: sizes, fonts, graph, CSS output                                                                                             | [README](src/playgrounds/clamp/README.md) · [specs](src/playgrounds/clamp/docs/specs/README.md)                             |
| [Siblings](src/pages/siblings.astro)                       | `sibling-index()` and `sibling-count()`: cards that pick their own color, number and animation delay                                                                      | [README](src/playgrounds/siblings/README.md) · [specs](src/playgrounds/siblings/docs/specs/README.md)                       |
| [Grid](src/pages/grid.astro)                               | Up to N columns that drop when too narrow, no breakpoints; cells as containers. Based on our component library's `Row` / `Cell`                                           | [README](src/playgrounds/grid/README.md) · [specs](src/playgrounds/grid/docs/specs/README.md)                               |
| [Subgrid](src/pages/subgrid.astro)                         | Cards and form fields that share their parent grid's rows or columns so their parts line up; the container catch                                                          | [README](src/playgrounds/subgrid/README.md) · [specs](src/playgrounds/subgrid/docs/specs/README.md)                         |
| [Popover](src/pages/popover.astro)                         | Native popovers placed with anchor positioning: 12 placements, flipping, types, animation, no JavaScript needed                                                           | [README](src/playgrounds/popover/README.md) · [specs](src/playgrounds/popover/docs/specs/README.md)                         |
| [Container Units](src/pages/cq-units.astro)                | Titles sized with `cqi`: each follows its own card (or section), not the screen                                                                                           | [README](src/playgrounds/cq-units/README.md) · [specs](src/playgrounds/cq-units/docs/specs/README.md)                       |
| [Container Queries](src/pages/container-queries.astro)     | One card, many places: the same card picks compact, intermediate or expanded from its own width; compare with screen breakpoints                                          | [README](src/playgrounds/container-queries/README.md) · [specs](src/playgrounds/container-queries/docs/specs/README.md)     |
| [Style Queries](src/pages/style-queries.astro)             | Cards that take their look from the area they're in with `@container style()`, no modifier classes                                                                        | [README](src/playgrounds/style-queries/README.md) · [specs](src/playgrounds/style-queries/docs/specs/README.md)             |
| [Scroll Carousel](src/pages/scroll-carousel.astro)         | A carousel where the browser does the swiping: scroll snap, arrows and dots, `--scroll-carousel-*` variables, CSS + HTML output                                           | [README](src/playgrounds/scroll-carousel/README.md) · [specs](src/playgrounds/scroll-carousel/docs/specs/README.md)         |
| [Optical Pills](src/pages/optical-pills.astro)             | Pill buttons that look evenly spaced: icon centred in the round end, a π correction for the curve, gap measured to the capitals                                           | [README](src/playgrounds/optical-pills/README.md) · [specs](src/playgrounds/optical-pills/docs/specs/README.md)             |
| [Progress](src/pages/progress.astro)                       | `progress()`: one 0–1 number from any value drives widths, colours, angles; first page with **In the wild** examples                                                      | [README](src/playgrounds/progress/README.md) · [specs](src/playgrounds/progress/docs/specs/README.md)                       |
| [Shapes](src/pages/shapes.astro)                           | `corner-shape` (squircle, bevel, scoop, notch, superellipse) and stretchy `clip-path: shape()`; ticket, cut-corner buttons, wavy hero                                     | [README](src/playgrounds/shapes/README.md) · [specs](src/playgrounds/shapes/docs/specs/README.md)                           |
| [Gap Lines](src/pages/gap-lines.astro)                     | Gap decorations (`rule`, `column-rule`, `row-rule`): dividers in grid and flex gaps; breaks, insets, empty cells. Chrome/Edge only                                        | [README](src/playgrounds/gap-lines/README.md) · [specs](src/playgrounds/gap-lines/docs/specs/README.md)                     |
| [Colour](src/pages/colour.astro)                           | One colour variable drives a component: `contrast-color()` for readable text, `alpha()` for tints; contrast ratio, status colours, user labels                            | [README](src/playgrounds/colour/README.md) · [specs](src/playgrounds/colour/docs/specs/README.md)                           |
| [Underlines](src/pages/underlines.astro)                   | `text-decoration-inset` + thickness, offset, skip-ink: underlines shorter or longer than the text, grow from the middle                                                   | [README](src/playgrounds/underlines/README.md) · [specs](src/playgrounds/underlines/docs/specs/README.md)                   |
| [Accordion](src/pages/accordion.astro)                     | Our `AccordionNative` on plain `<details>`: one open at a time with `name`, opening animation, `--accordion-*` variables, HTML / React code                               | [README](src/playgrounds/accordion/README.md) · [specs](src/playgrounds/accordion/docs/specs/README.md)                     |
| [Spacing](src/pages/spacing.astro)                         | Three named gaps on an 8px scale, measured like a design tool: `gap` over margins, `round()` onto the grid, `text-box` trim around text                                   | [README](src/playgrounds/spacing/README.md) · [specs](src/playgrounds/spacing/docs/specs/README.md)                         |
| [Folder Tabs](src/pages/tabs.astro)                        | Tabs that flow into their panel with an outward curve: one `radial-gradient` per side, a one-pixel ring, stops softened by 0.2px, `:has()` for the first tab              | [README](src/playgrounds/tabs/README.md) · [specs](src/playgrounds/tabs/docs/specs/README.md)                               |
| [Nested Corners](src/pages/nested-corners.astro)           | A rounded box in a rounded box: inner radius = outer − padding − border, so the gap stays even; `max()` keeps buttons' own radius when it runs out                        | [README](src/playgrounds/nested-corners/README.md) · [specs](src/playgrounds/nested-corners/docs/specs/README.md)           |
| [Focusgroup](src/pages/focusgroup.astro)                   | One HTML attribute makes a toolbar, tabs or a menu one Tab stop with arrow keys inside; a fallback script for Firefox and Safari                                          | [README](src/playgrounds/focusgroup/README.md) · [specs](src/playgrounds/focusgroup/docs/specs/README.md)                   |
| [Display Transitions](src/pages/display-transitions.astro) | Fade a dialog, popover or hidden element in and out of `display: none`; switch off `@starting-style`, `allow-discrete`, `overlay` or the backdrop to see what each is for | [README](src/playgrounds/display-transitions/README.md) · [specs](src/playgrounds/display-transitions/docs/specs/README.md) |
| [Rolling Numbers](src/pages/rolling-numbers.astro)         | Counters whose digits roll to the new number in CSS only: `round()` and `mod()` pick each digit from one `--value`, and the zeros in front fold away                      | [README](src/playgrounds/rolling-numbers/README.md) · [specs](src/playgrounds/rolling-numbers/docs/specs/README.md)         |
| [Highlights](src/pages/highlights.astro)                   | Colour text from JavaScript without wrapping it: find on the page, `priority` for overlaps, a `<mark>` comparison; search as you type, code colours, tracked changes      | [README](src/playgrounds/highlights/README.md) · [specs](src/playgrounds/highlights/docs/specs/README.md)                   |

**Brands** (their own section on the index page): one page per design system, its type scale as `clamp()`.

| Brand                                               | What it shows                                                                          | Docs                                       |
| --------------------------------------------------- | -------------------------------------------------------------------------------------- | ------------------------------------------ |
| [WestJet Vacations](src/pages/brands/westjet.astro) | Every WestJet text style as `clamp()`, a resizable preview, the scale as CSS variables | [README](src/playgrounds/brands/README.md) |

The [index page](src/pages/index.astro) links to all of them. What's planned next, and what waits for browsers to catch up: [docs/css-features-roadmap.md](docs/css-features-roadmap.md).

## Run it

Node version is in `.nvmrc` (run `nvm use`).

```sh
pnpm install    # once
pnpm dev        # dev server on http://localhost:3010, reloads on every change
pnpm build      # static site in dist/
pnpm preview    # serve dist/ to check the build
```

`dist/` is plain HTML, CSS and JS for any static host (Netlify, GitHub Pages). Its CSS and JS are linked from the site root (`/assets/…`), so it goes at the root of a domain; for a sub-folder, set `base` in `astro.config.mjs`.

## Deploy (Netlify)

`netlify.toml` has the settings: build command `pnpm build`, publish folder `dist`, plus cache headers for the hashed files in `dist/assets/`. Netlify picks up Node from `.nvmrc` and pnpm from `packageManager` in `package.json`, so it builds with the same versions as your machine.

## Linting and formatting

[Biome](https://biomejs.dev/) lints and formats the JavaScript, CSS, Markdown and JSON, and the script part of `.astro` files.

```sh
pnpm lint          # check everything (run before committing)
pnpm lint:fix      # apply formatting and safe fixes
pnpm format        # formatting only
```

Settings are in `biome.json`: 2-space indents, double quotes, 120-character lines, the recommended rules.

## Structure

```
astro.config.mjs    Astro settings: build to dist/ (same URLs as before), CSS shipped as written
package.json        Scripts: dev, build, preview, lint
biome.json          Biome lint + format settings
docs/
  css-features-roadmap.md  New CSS features: what's built, planned, waiting for Baseline; education tasks
public/             Copied as is: favicon.svg, apple-touch-icon.png
video/              Explainer videos as HTML pages on a shared kit (video/kit/), their stories (storyboards.md), and
                    render.mjs to turn them into MP4 (output in video/out/, not committed)
src/
  pages/            One file per page (the routes): clamp.astro → dist/clamp/index.html, index.astro → the gallery
    brands/         westjet.astro → dist/brands/westjet/index.html
  layouts/
    Playground.astro  Every page: <head>, fonts, theme script, the header ("‹ All playgrounds", reset / tour / theme,
                      the title, the intro slot, "Show it for"), the "Browser support" panel, references, footer
    Brand.astro       A brand type-scale page (uses Playground)
  components/
    Control.astro     Slider + number box
    HeaderActions.astro The round buttons top right: reset, walkthrough, theme
    WildSection.astro "In the wild" section; put WildExample components inside
    WildExample.astro One In the wild example: live demo, "Show CSS" dialog with the exact CSS (and JS) it runs on
    VideoDialog.astro The explainer video in a dialog; the layout's `video` prop adds a play button next to the
                      title (preview on hover) and a link at the top of the sidebar
    ViewSwitch.astro  "I design / I build" in the header (layout prop `views`)
    ForDesigners.astro "What this means for your designs" + "Ask for it": the designer view only, copy from guide.md
    ForDevelopers.astro Wraps a page's code: invisible for builders, one "Show" bar for designers
  content.config.ts The `guides` collection: every src/playgrounds/<name>/guide.md
  playgrounds/      Each playground's parts, next to nothing else
    clamp/          style.css, script.js, guide.md (designer copy), README, docs/specs (examples/*.css for pages with In the wild)
    …               One folder per playground, same layout
    home/           The gallery's home.css and home.js (filters are CSS; the script sorts)
    brands/         Shared brand.js/.css + one folder per brand (westjet/: script.js, typography.json)
  shared/
    base.css        Color tokens (dark + light), page base, panel, title, intro, corner buttons
    controls.css    Slider + number cards, warning, code card with Copy
    compat.css
    compat.js       "Browser support" panel: live Baseline data from webstatus.dev, saved copy as fallback
    theme.js        Light/dark toggle, one saved choice for every page
    tour.css
    tour.js         First-visit walkthrough (driver.js): window.setupTour({ key, steps })
    info.css
    groups.css      Bordered control groups (fieldset + legend) and radio cards (Container Units, Style Queries)
    toc.css         "On this page" nav right of the panel from 1200px wide (layout option `nav`); highlights the current section in Chrome 140+
    preview.css     Resizable text preview, card row and values list (Clamp, brands)
    info.js         Discreet "i" info icons with tooltips: window.setupInfoTips(steps), reusing the tour's wording
    grid.css        The component library's Row/Cell grid CSS + resizable demo stage (Grid, Subgrid)
    frame.js        Keeps a width slider, the frame's drag corner and the window in sync
    reset.js        Header reset button: puts every control back to how the page loaded (loaded on every page by the layout)
    accordion-native.css  Our AccordionNative's CSS (the Accordion playground)
    wild.css        "In the wild" section and the site's dialog
    wild.js         In the wild: example sliders set their CSS variable; Copy buttons
    video.css, video.js  The explainer's play button, preview, sidebar link and dialog
    view.css, view.js    "I design / I build": the switch, the designer box, the folding code sections
    videos/         The explainer videos the site plays
```

Files in `src/pages/` are routes only: Astro turns every `.astro`, `.md` and `.js` there into a page or endpoint, so a playground's CSS, scripts and docs live in `src/playgrounds/<name>/`.

## Pages

A page is the layout with its own markup inside. It imports its CSS in the frontmatter (after the layout, so it comes later in the cascade) and its scripts in one `<script>` at the end:

```astro
---
import Control from "../components/Control.astro";
import Playground from "../layouts/Playground.astro";
import "../shared/controls.css";
import "../playgrounds/clamp/style.css";
---

<Playground
  title="Clamp"
  description="…"
  tour
  nav={[{ id: "settings", label: "Settings" }]}
  features={[{ feature: "min-max-clamp", test: "width: clamp(1px, 1vw, 2px)", caniuse: "clamp", mdn: "https://…" }]}
  references={[{ title: "Article title", url: "https://…", source: "Author · Site" }]}
>
  <p class="app__intro" slot="intro">…</p> <!-- goes in the header, under the title -->

  <div class="controls" id="settings">
    <Control id="min" label="Min" min={8} max={80} step={1} value={20} unit="px" />
  </div>

  <script>
    import "../shared/tour.js";
    import "../playgrounds/clamp/script.js";
  </script>
</Playground>
```

Each layout and component lists its props, typed, at the top. Scripts are bundled as modules, so they run after the page is parsed, in order, and share things only through `window` (`window.setupTour`, `window.setupInfoTips`, …).

An In the wild example keeps its CSS in a real file and imports it with `?raw`, so the demo runs on exactly the code its "Show CSS" dialog shows:

```astro
---
import faq from "../playgrounds/accordion/examples/faq.css?raw";
---

<WildSection>
  <WildExample id="faq" title="FAQ: one answer at a time" css={faq}>
    <Fragment slot="text">Every <code>&lt;details&gt;</code> has the same <code>name</code>…</Fragment>
    <div class="faq">…</div>
  </WildExample>
</WildSection>
```

## Adding a playground

1. Create `src/pages/my-thing.astro` and `src/playgrounds/my-thing/` with `style.css` and `script.js`.
2. Wrap the page in the `Playground` layout (title, description, nav; import `../shared/controls.css` if it has sliders). The layout adds the back link, theme toggle and the theme script.
3. Use `<p class="app__intro" slot="intro">` for the intro (the layout puts it in the header, under the title) (set `--app-width` in the page CSS if needed) and the `Control` component for sliders.
4. Use only the color tokens from `shared/base.css`, so light and dark both work.
5. Add a "Browser support" panel: import `../shared/compat.css` and `../shared/compat.js`, and pass `features` to the layout (`feature` is the webstatus.dev feature ID; see the comment at the top of `compat.js`). Add the feature to its saved copy too.
6. Optional walkthrough: pass `tour`, import `../shared/tour.css` and `../shared/tour.js`, and call `window.setupTour({ key, steps })` from the page script (see `siblings/script.js`).
7. Add a tile to `src/pages/index.astro` and a row to the table above.
8. Write its `guide.md` (copy any other playground's: where designers use it, what they can ask for, what comes free, a ready prompt), pass `views` to the layout, put `<ForDesigners slug="my-thing" />` after the intro and wrap the code section in `<ForDevelopers>`.
9. Write its `README.md` and specs in `src/playgrounds/my-thing/docs/specs/`.
10. Run `pnpm lint` and `pnpm build`, and fix anything they report.

## Sharing, search and analytics

Settings live in `src/site.ts` (address, analytics, Search Console); the layout writes the tags.

- **Share cards:** every page has its own `og:image`, a 1200×630 card in `public/og/<page>.png` (title, description,
  CSS tags, a Video chip). They're committed; after adding a playground or changing a title, run `pnpm og` (builds
  the site, then renders the cards in Chrome with Playwright). Plus canonical, Open Graph and Twitter tags.
- **Search:** `@astrojs/sitemap` writes `sitemap-index.xml` on every build; `public/robots.txt` points to it. For
  Google Search Console, put the `content` value of its verification tag in `googleSiteVerification`, then submit
  `https://playcss.netlify.app/sitemap-index.xml` there.
- **Analytics:** cookie-less, so no consent banner. Set `analytics.provider` to `"plausible"` (and the domain as
  added in Plausible) or `"umami"` (and its `websiteId`). Empty means no analytics script.

## The AI skill

`skill/css-playgrounds/` is a skill for the team's AI assistant (Claude Code, and any tool that reads Markdown
instructions): which modern CSS to use, the code that works, the pitfalls, and browser support checked against
WestJet's targets. It's generated, so it never drifts from the playgrounds:

```sh
pnpm skill    # src/playgrounds/*/guide.md + live webstatus.dev data → skill/css-playgrounds/
```

Each playground's `guide.md` is the one source: its frontmatter is the designer copy (the "I design" view), its body
the notes for the AI. A guide with notes becomes a file in `skill/css-playgrounds/features/`. To use the skill in
Claude Code, copy `skill/css-playgrounds/` into a project's `.claude/skills/` (or `~/.claude/skills/` for all projects).

## Browser support data

Each playground shows a "Browser support" panel. It fetches live data from [webstatus.dev](https://webstatus.dev) (Google's Baseline tracker, built on MDN's browser data): the Baseline status and the first version of Chrome, Edge, Firefox, Safari, Chrome Android and Safari iOS with support. It also checks whether the visitor's own browser supports the feature, and links to Can I use, MDN and webstatus.dev.

When webstatus.dev can't be reached, the panel shows a saved copy (dated in `src/shared/compat.js`). To refresh the saved copy: `curl https://api.webstatus.dev/v1/features/<id>`.
