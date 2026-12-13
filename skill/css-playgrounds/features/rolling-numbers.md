# Rolling Numbers

Counts and prices that change on the page: followers, likes, a price that switches between monthly and yearly, a basket total.

- **You can ask for:** Digits that roll to the new number, like an odometer · Zeros and commas in front that fold away smoothly · How long the roll takes, or no roll for people who turn motion off
- **Free with it:** Screen readers hear the real number, and older browsers show it without the roll. Nothing breaks.
- **Playground:** `/rolling-numbers/` in CSS Playgrounds (`src/pages/rolling-numbers.astro`); working examples in `src/playgrounds/rolling-numbers/examples/`

## Browser support

| Feature | Baseline | Chrome | Edge | Firefox | Safari | WestJet browsers |
| --- | --- | --- | --- | --- | --- | --- |
| round(), mod(), and rem() | Widely available (May 2024) | 125 | 125 | 118 | 17.2 | Fallback needed: Chrome < 125 |
| lh unit | Widely available (Nov 2023) | 109 | 109 | 120 | 16.4 | Fallback needed: Chrome < 109 |

WestJet browsers: the oldest versions westjetvacations-com supports (chrome 105, edge 138, firefox 140, safari 18.4, chrome android 139, safari ios 18.4). Where a fallback is needed, the page must still work without the feature.

## Use it when

A whole number on the page changes while people watch: a follower or like count, a price that switches between
monthly and yearly, a total. Each digit is a window one line tall with a column of 0–9 inside; CSS moves the column
to the right digit from one `--value`, and a `transition` on `translate` makes it roll. No animation library, no
keyframes, no `@property`.

Don't use it for numbers that change many times a second (a timer, a live price feed): the rolls overlap and it's hard
to read. Decimals need two numbers (dollars and cents).

## The pattern

```html

<span class="number" style="--value: 1284">
  <span class="number__text">1,284</span>
  <span class="number__digits" aria-hidden="true">
    <span class="digit" style="--place: 1000"></span>
    <span class="comma" style="--place: 1000">,</span>
    <span class="digit" style="--place: 100"></span>
    <span class="digit" style="--place: 10"></span>
    <span class="digit" style="--place: 1"></span>
  </span>
</span>
```

```css
/* Without round() and mod(): the plain number */
.number__digits {
  display: none;
}

@supports (scale: round(down, mod(3, 2), 1)) {
  .number__digits {
    display: inline-flex;
  }

  .number__text {
    /* visually hidden: screen readers still read it */
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
}

/* Each digit is a window one line tall */
.digit {
  display: inline-flex;
  height: 1lh;
  overflow: clip;
  font-variant-numeric: tabular-nums;
}

/* Inside it, a column of 0–9, moved up to its digit */
.digit::before {
  --count: round(down, var(--value) / var(--place), 1);

  content: "0\A 1\A 2\A 3\A 4\A 5\A 6\A 7\A 8\A 9";
  white-space: pre;
  translate: 0 calc(mod(var(--count), 10) * -1lh);
}

/* Digits and commas in front of the number fold away (the ones digit always shows) */
.digit,
.comma {
  --reach: calc(max(var(--value), 1) - var(--place) + 1);
  --show: clamp(0, var(--reach), 1);

  max-width: calc(var(--show) * 1em);
  opacity: var(--show);
}

@media (prefers-reduced-motion: no-preference) {
  .digit::before {
    transition: translate 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
  }

  .digit,
  .comma {
    transition:
      max-width 0.6s,
      opacity 0.6s;
  }
}
```

```js
// Changing it: the variable for the digits, the text for screen readers and older browsers
number.style.setProperty("--value", value);
number.querySelector(".number__text").textContent = value.toLocaleString("en-CA");
```

- **No JavaScript at all** when the value comes from a choice on the page: `.price:has([value="yearly"]:checked) { --value: 28 }`, and show the matching text copy the same way.
- **How many digits:** one `.digit` per place up to the biggest value it can reach. The ones in front fold away.

## Pitfalls

- **Keep the text copy and `aria-hidden` on the digits.** The columns are generated content: a screen reader would read
  "0 1 2 3 4 5 6 7 8 9" for every digit.
- **Update both** `--value` and the text copy. Forgetting the text means screen readers and older browsers show the old
  number.
- **0 disappears** with the original `--reach: calc(var(--value) - var(--place) + 1)`: use `max(var(--value), 1)`.
- **`tabular-nums`**, or each window is as wide as the widest digit and a 1 gets a gap after it.
- **Write the third argument of `round()`** (`, 1`): older versions of the spec needed it.
- **Whole, non-negative numbers only.** Round the value before setting it; for a minus sign or decimals, add them as
  plain text around the digits.
- **Don't announce every change** with `aria-live` on a count that ticks often. A button's own state (`aria-pressed`)
  is usually enough.
- **Motion only inside `@media (prefers-reduced-motion: no-preference)`.** Without it the number still changes, at once.

## Ask for it

> Make this count roll to its new value in CSS only: one --value on the number, a 0–9 column per digit moved with
> round() and mod(), the zeros in front folding away, and a hidden text copy for screen readers.

Variations: "…a price that rolls between monthly and yearly with `:has()`, no JavaScript"; "…a like button whose count
rolls up one, `aria-pressed` on the button".
