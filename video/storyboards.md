# Explainer video storyboards

Every video: about 45 seconds, three chapters, one idea a designer gets in the first ten seconds. Built on the kit
(`video/kit/`), same look as the Container Queries video: dark canvas, captions word by word with one highlighted
phrase, a real UI with selection handles and badges, the CSS under it (portrait) or beside it (landscape), ✓ / ✗
labels, and the end card with the wordmark. Captions are short and plain: no jargon a designer wouldn't use.

The UI in each video is the real thing: the CSS in the page does what the caption says (real subgrid, real
`contrast-color()`, real `sibling-index()`), the way the Container Queries video uses real container queries.

## Container Queries (done, 52 s)

The problem (a card breaks in a sidebar; media queries only know the screen) → The fix (container queries ask the
box; it adapts as the box resizes) → Everywhere (one card, three slots). End: "Design for the box, not the screen."

## Subgrid (≈ 45 s)

**Chapters:** The problem · The fix · Forms too

| Time | Caption | On screen |
|---|---|---|
| 0–5 | Three cards. **Same design.** | Three product cards in a row, each with image, title, description, price, button |
| 5–10 | Until the text **changes.** | Titles of 1, 2 and 3 lines: descriptions, prices and buttons drift to different heights. Dashed guide lines through each price show the offsets. ✗ Prices don't line up |
| 10–15 | Fixed heights? Text gets **cut.** | The usual fix: fixed title height, the long title cut with "…". ✗ Long titles get cut |
| 15–21 | Subgrid: the cards **share rows.** | The parent grid's four rows appear as faint horizontal bands behind the cards; the cards snap into line. Guide lines turn green. ✓ Everything lines up. Code: the parent's rows, the card's `grid-row: span 4; grid-template-rows: subgrid` |
| 21–28 | Any text. **Still lined up.** | One description grows by a line (animated): that row grows in all three cards at once |
| 28–38 | Forms **too.** | A form with labels of different lengths: before, the inputs start at different places; with `grid-template-columns: subgrid` the inputs line up in one column |
| 38–45 | Line up the **parts,** not the boxes. | End card: wordmark, "Try it: Subgrid playground" |

## Colour (≈ 45 s)

**Chapters:** One colour · Readable · Everything follows

| Time | Caption | On screen |
|---|---|---|
| 0–6 | Your brand has **one colour.** | A button, a badge and a card header in violet. A colour swatch with its hex, as in a design tool |
| 6–12 | But which text goes **on top?** | The colour starts sweeping through hues: yellow, cyan, lime, navy, red. On light colours white text becomes unreadable: ✗ Hard to read (shown with plain white text first) |
| 12–22 | contrast-color() **picks it.** | Same sweep, now the text uses `contrast-color()`: it flips between black and white by itself, always readable. ✓ Always readable. Code: `color: contrast-color(var(--brand))` |
| 22–34 | Tints come from the **same colour.** | A tinted card, a border, a hover and a focus ring, all from the brand colour with `alpha()`: they follow the sweep too. Then three status labels (success, warning, error) each from one `--c`. Code: `background: alpha(from var(--c) / 12%)` |
| 34–40 | One variable. **Everything follows.** | The colour changes once more and the whole set changes with it |
| 40–45 | Pick one colour. **The rest follows.** | End card: wordmark, "Try it: Colour playground" |

## Siblings (≈ 45 s)

**Chapters:** Position · Count · Motion

| Time | Caption | On screen |
|---|---|---|
| 0–6 | Every card knows **its place.** | Five cards in a row, each with a big number (01…05) and its own colour, both from `sibling-index()` |
| 6–12 | No numbers **in the HTML.** | The HTML panel shows five identical `<li class="card">`: nothing in it says 01 or which colour |
| 12–22 | Add one. **Everything updates.** | A sixth card arrives (then a seventh): every card's colour shifts to share the wheel, the numbers stay right. Code: `--i: sibling-index(); --n: sibling-count()` and the hue formula |
| 22–34 | Motion **in order.** | A menu opens with its items one after another (delay from `sibling-index()`), then closes in reverse; a hand of cards fans out around the middle one |
| 34–40 | And charts. | Bars whose heights come from their position |
| 40–45 | Let the items **count themselves.** | End card: wordmark, "Try it: Siblings playground" |

## Siblings — designer version (on the site in the "I design" view)

`video/siblings-design/` (≈ 47 s). Same chapters, no code panels: what a designer can design, not how the CSS counts.
At most one short line of code per scene (here: none, plus one "For developers" line on the end card). The page
still really uses `sibling-index()` / `sibling-count()`; only what's shown changes.

**Chapters:** Position · Count · Motion

| Time | Caption | On screen |
|---|---|---|
| 0–4.5 | Every item knows **where it is.** | Five plain cards in a row; the 3rd is selected (handles) with a "3rd of 5" label |
| 4.5–9 | Design **one card.** | One plain card with a design-tool selection ("Card"), then its copies come in one after another; each lights up with its own colour, number and "3 of 5" label |
| 9–13.5 | The rest is **automatic.** | The row holds; numbers and colour dots pulse in order. ✓ Colours and numbers: automatic |
| 13.5–18 | Add one. **Everything updates.** | A 6th card grows into the row; every card shifts colour, the labels say "of 6". ✓ 6 cards: every number still right |
| 18–22.5 | One more. The colours **make room.** | A 7th card; the colours spread out again. ✓ 7 cards: the colours spread out |
| 22.5–27 | Menus that open **one by one…** | A menu opens, top item first. Chip: "Ask for: a menu whose items open one after another" |
| 27–31.5 | …and close **last one first.** | The menu closes, bottom item first |
| 31.5–36 | Cards that **fan out.** | A stack of five playing cards fans out around the middle one |
| 36–40.5 | Charts that **fit themselves.** | Six bars grow in, heights by position; a 7th is added and the rest rescale. ✓ The last bar always reaches the top |
| 41–47 | Design it once. **CSS does the counting.** | End card: wordmark, "Try it: Siblings playground", "For developers: sibling-index() · sibling-count()" |
