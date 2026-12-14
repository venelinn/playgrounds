# 001 Find on the page

## Goal

Show that text can be styled from JavaScript without changing the DOM, and what that saves compared to `<mark>`.

## Behaviour

- Three paragraphs. The query (default "sun") is escaped into a regular expression (`gi`, or `g` with Match case; `\b…\b` with Whole words) and matched in every text node (TreeWalker). One `Range` per match.
- Two highlights: `search-results` (all) and `current-result` (the one Previous / Next is on). `current-result` is set **first**, so without `priority = 1` it loses the tie and is hidden under `search-results`.
- Only these two names are deleted between runs (`CSS.highlights.delete`), never `clear()`: the In the wild examples register their own.
- **Wrap in `<mark>`:** the text is restored from its original HTML, then each range is wrapped (`surroundContents`, last first so offsets stay valid). The note counts the `<mark>`s; with highlights it says 0.
- Previous / Next wrap round; Enter / Shift+Enter in the box do the same. Disabled with fewer than two matches. The count is an `aria-live="polite"` line.
- The CSS card = `<style id="live-css">`; the JS card shows the registering code for the current switches.

## Browser support

`"highlights" in CSS`. Without it (Firefox before 149) the count still works and the note says the matches aren't coloured; the `<mark>` switch still works.
