---
title: "Accordion"
useItFor: "FAQs, filters, booking steps, settings. Anything people scan and open one part at a time."
youCanAskFor:
  - "One open at a time"
  - "A smooth open and close"
  - "A tinted open item"
  - "Side-by-side panels"
freeWithIt: "Works with the keyboard and without JavaScript, and find-in-page searches the closed items too."
features:
  - "details-name"
  - "details-content"
  - "calc-size"
askForIt: "An accordion built on details and summary that animates open and closed, keeps one item open at a time, and tints the open item."
---

<!-- The frontmatter above fills the "I design" view (components/ForDesigners.astro); `features` are webstatus.dev ids
     for the skill's support table. Everything below is the AI skill's notes (scripts/build-skill.mjs). -->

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
