// A tiny CSS colourer: one regular expression per kind of token, one highlight per kind. The <code> keeps its single
// text node, so selecting and copying it gives plain text, and nothing is rebuilt.
const TOKENS = {
  "code-comment": /\/\*[\s\S]*?\*\//g,
  "code-selector": /^[^{\n]+(?=\s*\{)/gm,
  "code-property": /[\w-]+(?=\s*:)/g,
  "code-value": /(?<=:\s*)[^;\n]+/g,
};

if (globalThis.CSS?.highlights) {
  const highlights = Object.fromEntries(Object.keys(TOKENS).map((name) => [name, new Highlight()]));
  for (const code of document.querySelectorAll(".snippet code")) {
    const text = code.firstChild;
    for (const [name, pattern] of Object.entries(TOKENS)) {
      for (const match of text.data.matchAll(pattern)) {
        const range = new Range();
        range.setStart(text, match.index);
        range.setEnd(text, match.index + match[0].length);
        highlights[name].add(range);
      }
    }
  }
  // Comments last, at priority 1: a "color:" inside a comment stays grey
  highlights["code-comment"].priority = 1;
  for (const [name, highlight] of Object.entries(highlights)) CSS.highlights.set(name, highlight);
}
