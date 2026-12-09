# Focusgroup Playground

Part of [CSS Playgrounds](../../../README.md).

**One HTML attribute for toolbars, tabs, radio groups and menus.** `focusgroup="toolbar"` makes a group of buttons one Tab stop: Tab goes in and out, the arrow keys move inside, Home and End jump to the ends, and the browser remembers the last button. It replaces a roving-tabindex script. Chrome and Edge 150+; Firefox and Safari get `fallback.js`, which reads the same attribute. Based on the focusgroup part of Kevin Powell's "The best new CSS of 2026" video.

## Features

- **Behaviour:** toolbar, tablist, radiogroup, listbox, menu, menubar, each with its default arrows and wrapping (checked in Chrome 158).
- **Options:** inline / block, wrap (or nowrap when the default wraps), nomemory, and focusgroupstart on the third button. Picking a behaviour resets them to its defaults, so the attribute only lists what differs.
- **Plain vs focusgroup:** the same buttons with and without the attribute, checks (`✗ 6 Tab stops`, `✓ 1 Tab stop`, `✓ ← → move`, wraps or stops), a ⇥ mark on every Tab stop (it follows the remembered button), a "start" tag on focusgroupstart, and a log of the last four keys and where focus went.
- **HTML** for the current settings, with the roles Chrome adds; **Good to know**.
- **In the wild:** a writing toolbar in three groups (alignment uses nomemory + focusgroupstart), plan tabs (tablist nomemory, focusgroupstart on the selected tab, selection follows focus), a file menu (popover + menu, no script of its own). Each dialog shows the markup, CSS, script and the fallback.
- Browser support (`dom:focusgroup`), walkthrough, info icons, on-page nav, reset.

## Browser notes

- Chrome and Edge 150+. Firefox (positive position) and Safari haven't shipped it, so the page runs `fallback.js` there and says so on the stage.
- Feature check: `'focusGroup' in HTMLElement.prototype` (capital G). Chrome's first blog post used lowercase, which is always false.
- Chrome's real defaults follow the Open UI explainer, not the Chrome blog's table: radiogroup takes all four arrows and wraps, and listbox is ↑ ↓.
- `listbox` doesn't give buttons `role="option"`, and nothing sets `aria-selected` or `aria-checked`.
- `focusgroup="none"` on one button makes the buttons after it Tab stops too (Chrome 158), so the playground leaves it out.

## Files

| File                         | What it does                                                                                    |
| ---------------------------- | ----------------------------------------------------------------------------------------------- |
| `src/pages/focusgroup.astro` | Controls, the two widgets, cards, and the In the wild examples (markup, CSS, JS in `examples/`) |
| `style.css`                  | The widgets (row, column or 3 × 2), the ⇥ and start marks, the checks and the key log           |
| `script.js`                  | Builds the widgets and attribute from the settings, logs keys, writes the HTML card, tour       |
| `fallback.js`                | focusgroup for Firefox and Safari: one Tab stop, arrows, Home/End, memory, start, roles         |

Specs: [docs/specs](docs/specs/README.md).
