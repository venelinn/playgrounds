// Marks the cut and inserted words by their text. The paragraph is never touched: no <del> or <ins> to add or remove.
const CHANGES = {
  "change-cut": ["three nights", "and breakfast"],
  "change-insert": ["four nights", "all-inclusive"],
};

if (globalThis.CSS?.highlights) {
  for (const [name, words] of Object.entries(CHANGES)) {
    const highlight = new Highlight();
    for (const paragraph of document.querySelectorAll(".review__text")) {
      const text = paragraph.firstChild;
      for (const word of words) {
        const at = text.data.indexOf(word);
        if (at === -1) continue;
        const range = new Range();
        range.setStart(text, at);
        range.setEnd(text, at + word.length);
        highlight.add(range);
      }
    }
    CSS.highlights.set(name, highlight);
  }
}
