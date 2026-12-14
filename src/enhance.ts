// Playgrounds whose new feature is a progressive enhancement: the page still works without it, it's just better
// where the browser has it, so it's safe to use today. Each line says what you get without it.
//
// Used in two places: the homepage (a green ↑ dot on the tile, its tooltip, and the "Progressive enhancement"
// filter) and the playground itself (a note at the top of its "Browser support" panel, in layouts/Playground.astro).
// Keyed by the page's slug: its folder name, e.g. "gap-lines" for /gap-lines/.
//
// Leave a playground out when the feature is required (the page breaks without it) or already in every browser.
export const ENHANCE: Record<string, string> = {
  shapes: "Without corner-shape the corners stay round",
  "gap-lines": "Without it the gaps have no lines",
  underlines: "Without it the underline is full length",
  accordion: "Without calc-size() the items open without animating",
  spacing: "Without text-box the text keeps its usual space above and below",
  focusgroup: "Without it every button is its own Tab stop",
  "display-transitions": "Without it the element still opens and closes, just without the motion",
  "rolling-numbers": "Without round() and mod() the number just changes, without rolling",
  highlights: "Without it the text shows without the colours",
};
