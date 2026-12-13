# Spacing

Every screen: forms, cards, lists, settings. Anything where things sit next to each other.

- **You can ask for:** Three named gaps: tight, default, section · Steps of 8 (or 4), never odd numbers · Padding that looks even around text · Spacing that stays on the grid at any text size
- **Free with it:** Change one token and every screen follows, and developers never have to guess between 18 and 20.
- **Playground:** `/spacing/` in CSS Playgrounds (`src/pages/spacing.astro`); working examples in `src/playgrounds/spacing/examples/`

## Browser support

| Feature | Baseline | Chrome | Edge | Firefox | Safari | WestJet browsers |
| --- | --- | --- | --- | --- | --- | --- |
| Flexbox gap | Widely available (Apr 2021) | 84 | 84 | 63 | 14.1 | ✓ All |
| round(), mod(), and rem() | Widely available (May 2024) | 125 | 125 | 118 | 17.2 | Fallback needed: Chrome < 125 |
| text-box | Newly available (Aug 2026) | 133 | 133 | 154 | 18.2 | Fallback needed: Chrome < 133, Firefox < 154 |

WestJet browsers: the oldest versions westjetvacations-com supports (chrome 105, edge 138, firefox 140, safari 18.4, chrome android 139, safari ios 18.4). Where a fallback is needed, the page must still work without the feature.

## Use it when

Any layout: forms, cards, lists, dashboards, settings. Space should come from a few named tokens on one scale
(steps of 8px, or 4px for dense screens), never from numbers typed on the spot. Three roles cover most screens:
**tight** inside a group (label and field, title and subtitle), **default** between fields and cards, **section**
between groups. Small gaps inside a group and big gaps between groups is what makes the groups readable without
lines or boxes.

## The pattern

```html
<form class="form">
  <div class="form__group" role="group" aria-labelledby="who">
    <h3 class="form__title" id="who">Passenger</h3>
    <label class="form__field">
      <span class="form__label">First name</span>
      <input class="form__input" type="text">
    </label>
    <label class="form__field">
      <span class="form__label">Last name</span>
      <input class="form__input" type="text">
    </label>
  </div>
  <div class="form__group" role="group" aria-labelledby="contact">…</div>
  <button class="form__button" type="submit"><span class="form__button-text">Continue</span></button>
</form>
```

```css
:root {
  --base: 8px;
  --space-tight: var(--base); /* 8px: inside a group */
  --space-default: calc(var(--base) * 2); /* 16px: between fields */
  --space-section: calc(var(--base) * 4); /* 32px: between groups */
}

/* gap on the parent: the children have no margins */
.form {
  display: grid;
  gap: var(--space-section);
  /* worked out from another value, then snapped back onto the grid */
  padding: round(up, var(--space-default) * 1.5, var(--base));
}

.form__group {
  display: grid;
  gap: var(--space-default);
}

.form__field {
  display: grid;
  gap: var(--space-tight);
}

.form__button {
  padding: var(--space-default);
}

/* no extra space above the capitals or below the baseline, so the padding looks as big as it is.
   Browsers without it skip the line and keep the font's usual space. */
.form__title,
.form__label,
.form__button-text {
  text-box: trim-both cap alphabetic;
}
```

- **`gap`, not margins:** the parent owns the space between its children, in grid and flexbox. No
  `margin-bottom` on every child, no `:last-child { margin: 0 }`.
- **`round(nearest | up | down, value, step)`** snaps a worked-out length onto the scale: padding in `em` that
  follows the text size, a fraction of a width. `round(nearest, 1.25em, 8px)` gives 16, 24, 32, never 20 or 22.
- **`text-box: trim-both cap alphabetic`** trims a text box to the top of the capitals and the baseline. Use it on
  buttons, badges, headings and labels, where the space around text should look exactly like the token.

## Pitfalls

- **Inventing values** (13px, 15px, 19px, 22px): if a design needs a new gap, it's a token question, not a one-off.
  Map it to the nearest step.
- **Too many roles:** ten tokens are as hard to use as none. Start with three; add a half step (4px) for icons and
  very tight spots only.
- **Margins on children** for spacing between siblings: they double up, collapse, and leak when the child moves.
  Use `gap` on the parent; keep `margin` for one-off pushes (`margin-inline-start: auto`).
- **`text-box` is not in Firefox** (Chrome 133, Safari 18.2). Treat it as an enhancement: the layout must work
  without it. Don't add negative margins to fake it, they break when the font changes.
- **Trim only text boxes you measure:** trimming a paragraph of several lines only trims the first and last line;
  that's fine. Don't trim text inside inputs.
- **`round()` with mixed units:** both values must be lengths (`round(nearest, 1.25em, 8px)`), and a percentage
  needs a size to resolve against.

## Ask for it

> A booking form whose spacing uses three tokens on an 8px scale: tight 8 inside groups, default 16 between fields,
> section 32 between groups, with gap instead of margins.

Variations: "…the card padding follows the text size with `round(nearest, 1.25em, 8px)` so it stays on the grid";
"…buttons and badges use `text-box: trim-both cap alphabetic` so the padding around the text looks even".
