# Accordion

FAQs, filters, booking steps, settings. Anything people scan and open one part at a time.

- **You can ask for:** One open at a time · A smooth open and close · A tinted open item · Side-by-side panels
- **Free with it:** Works with the keyboard and without JavaScript, and find-in-page searches the closed items too.
- **Playground:** `/accordion/` in CSS Playgrounds (`src/pages/accordion.astro`); working examples in `src/playgrounds/accordion/examples/`

## Browser support

| Feature | Baseline | Chrome | Edge | Firefox | Safari | WestJet browsers |
| --- | --- | --- | --- | --- | --- | --- |
| Mutually exclusive &lt;details&gt; elements | Newly available (Sep 2024) | 120 | 120 | 130 | 17.2 | Fallback needed: Chrome < 120 |
| ::details-content | Newly available (Sep 2025) | 131 | 131 | 143 | 18.4 | Fallback needed: Chrome < 131, Firefox < 143 |
| calc-size() | Limited availability | 129 | 129 | no | no | Fallback needed: Chrome < 129, Firefox, Safari |

WestJet browsers: the oldest versions westjetvacations-com supports (chrome 105, edge 138, firefox 140, safari 18.4, chrome android 139, safari ios 18.4). Where a fallback is needed, the page must still work without the feature.

## Use it when

Content people scan and open one part at a time: FAQs, filters, booking steps, settings, "show details". Use plain
`<details>` and `<summary>`, not a `<div>` and a click handler: the browser gives keyboard support, the open/closed state
for screen readers, and find-in-page that opens the closed item it finds. No JavaScript.

In WestJet / Sunwing projects, use the component library's `AccordionNative` (Item, Trigger, Content, and
ExpandCollapseButton for "expand all"): it's this pattern, styled only through its `--accordion-*` variables.

## The pattern

```html
<div class="faq">
  <details class="faq__item" name="faq" open>
    <summary class="faq__question">Can I bring a carry-on?</summary>
    <p class="faq__answer">Yes: one bag up to 10 kg.</p>
  </details>
  <details class="faq__item" name="faq">
    <summary class="faq__question">When does check-in open?</summary>
    <p class="faq__answer">24 hours before departure.</p>
  </details>
</div>
```

```css
.faq {
  interpolate-size: allow-keywords; /* lets block-size animate to auto (Chrome); elsewhere it just opens */
}

/* Closed: no height, see-through. Open: its own height. */
.faq__item::details-content {
  block-size: 0;
  overflow: hidden;
  opacity: 0;
}

.faq__item[open]::details-content {
  block-size: auto; /* where calc-size() isn't supported */
  block-size: calc-size(auto, size);
  opacity: 1;
}

@media (prefers-reduced-motion: no-preference) {
  /* On the closed state too, so closing animates as well as opening */
  .faq__item::details-content {
    transition:
      block-size 0.3s ease,
      opacity 0.3s ease,
      content-visibility 0.3s allow-discrete;
  }
}
```

- **One open at a time:** give the items the same `name`. Leave it out to let several stay open.
- **Start one open:** the `open` attribute.

## Pitfalls

- **Closing doesn't animate** when the transition sits only on `[open]`: put it on the closed `::details-content`
  too, with `content-visibility … allow-discrete`, or the content disappears at once.
- **Without `name` support** (older Chrome), several items can be open at once. That's an acceptable fallback:
  don't add JavaScript to close the others.
- **`calc-size()` / `interpolate-size` are Chrome-only.** Other browsers open and close without the height animation.
  That's the intended fallback: don't add JavaScript height animations for them.
- **"Not collapsible"** (the open item can't be closed) isn't native. It needs a click handler that prevents the
  default on the open item's `<summary>`. Ask whether it's really needed first.
- **Don't put interactive elements in `<summary>`** (buttons, links): the whole summary is the button. A heading inside
  it is fine (`<summary><h3>…</h3></summary>`), and AccordionNative does that.
- **Don't hide the marker with `display: none` on `summary`.** Use `list-style: none` and `::-webkit-details-marker { display: none }` (Safari).
- **Motion only inside `@media (prefers-reduced-motion: no-preference)`.**

## Ask for it

> An accordion built on details and summary that animates open and closed, keeps one item open at a time, and tints
> the open item.

Variations: "…several groups can stay open (no `name`), with a dot on any group that has a checked filter
(`:has(:checked)`)"; "…horizontal panels in a row, the open one 8fr wide, stacking as rows when the box is narrow".
