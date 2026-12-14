# Highlights

Search results, find on the page, matched letters in a search box, code colours, tracked changes, read-along text.

- **You can ask for:** The words that match a search coloured as people type · The current match in a stronger colour than the others · Cut words struck through and new ones underlined, with a switch to hide the changes
- **Free with it:** The text is never wrapped or rebuilt: selecting and copying stays clean, and older browsers just show it without the colours.
- **Playground:** `/highlights/` in CSS Playgrounds (`src/pages/highlights.astro`); working examples in `src/playgrounds/highlights/examples/`

## Browser support

| Feature | Baseline | Chrome | Edge | Firefox | Safari | WestJet browsers |
| --- | --- | --- | --- | --- | --- | --- |
| Custom highlights | Newly available (Mar 2026) | 105 | 105 | 149 | 17.2 | Fallback needed: Firefox < 149 |

WestJet browsers: the oldest versions westjetvacations-com supports (chrome 105, edge 138, firefox 140, safari 18.4, chrome android 139, safari ios 18.4). Where a fallback is needed, the page must still work without the feature.

## Use it when

You need to colour some text that a script picks: search matches, find on the page, the letters that match in an
autocomplete, syntax colours, tracked changes, the word being read aloud. JavaScript describes the text with `Range`s,
CSS styles it with `::highlight(name)`. Nothing is added to the DOM, so the text isn't split into pieces, selection and
copy stay plain text, and frameworks (React, Vue) don't fight you over the markup.

Use `<mark>` instead when the highlight is part of the content itself (a quote someone marked, saved in the HTML), or
when screen readers must hear it: highlights are only painted.

## The pattern

```css
::highlight(search-results) {
  background-color: light-dark(oklch(92% 0.08 85), oklch(40% 0.09 85));
}

::highlight(current-result) {
  background-color: light-dark(oklch(78% 0.16 85), oklch(70% 0.16 85));
  color: black;
}
```

```js
// One Range per match, over every text node in the box
function findRanges(root, words) {
  const ranges = [];
  const pattern = new RegExp(words.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi");
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    for (const match of node.data.matchAll(pattern)) {
      const range = new Range();
      range.setStart(node, match.index);
      range.setEnd(node, match.index + match[0].length);
      ranges.push(range);
    }
  }
  return ranges;
}

if ("highlights" in CSS) {
  const ranges = findRanges(article, query);
  const now = new Highlight(ranges[current]);
  now.priority = 1; // on top of the other matches
  CSS.highlights.set("current-result", now);
  CSS.highlights.set("search-results", new Highlight(...ranges));
}
```

- **Names** are any identifier; the one in `CSS.highlights.set()` and in `::highlight()` must match exactly.
- **Remove** with `CSS.highlights.delete(name)`. `CSS.highlights.clear()` removes every highlight on the page, other
  components' too.
- **Scope** like any pseudo-element: `.review ::highlight(cut)` only colours inside `.review`, so a class or `:has()`
  can switch a highlight's look on and off with no JavaScript.

## Pitfalls

- **Only text styles work:** `color`, `background-color`, `text-decoration` and its longhands, `text-shadow`,
  `-webkit-text-stroke-*`. No padding, borders, `font-weight` or anything that moves text.
- **Overlaps:** higher `priority` is painted on top; with the same priority, the highlight registered **last** wins.
  Set `priority` rather than relying on the order.
- **`Range` offsets are per text node.** A match that crosses an element (`<strong>`) needs `setStart` in one node and
  `setEnd` in another. `firstChild` is the text node of an element that only holds text; `firstElementChild` isn't.
- **Ranges move with the DOM.** If the text is replaced (`innerHTML`, a framework re-render), build the ranges again.
  `StaticRange` is cheaper for text that never changes, but it doesn't follow edits.
- **Not announced to screen readers.** Say the result in text: "3 matches · 1 of 3" in an `aria-live="polite"` element.
- **Feature check:** `"highlights" in CSS`. Without it (Firefox before 149) keep searching and counting, just without
  colour. Don't fall back to `<mark>` unless the colour is essential.

## Ask for it

> Highlight the search matches with the CSS Custom Highlight API, not <mark> elements: one ::highlight() for all
> matches and a stronger one for the current match, with priority so it stays on top.

Variations: "…colour this code block with one highlight per token kind, no spans"; "…tracked changes: cut words struck
through, new ones underlined, and a 'Show changes' checkbox that hides them with CSS only".
