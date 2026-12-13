---
title: "Focusgroup"
useItFor: "Any row or list of buttons that work as one control: toolbars, tabs, segmented controls, menus and menu bars."
youCanAskFor:
  - "One Tab stop for the whole toolbar, with the arrow keys moving between its buttons"
  - "Arrows that wrap round from the last button to the first, or stop at the ends"
  - "Tab landing on the selected tab or option, not the one used last"
freeWithIt: "Keyboard users get the same arrow-key behaviour as in desktop apps, and screen readers hear the right roles, without a script to maintain."
features:
  - "focusgroup"
skillFiles:
  - "fallback.js"
askForIt: "Make this toolbar one Tab stop with focusgroup=\"toolbar\", arrow keys inside, and the fallback script for Firefox and Safari."
---

<!-- The frontmatter above fills the "I design" view (components/ForDesigners.astro); `features` are webstatus.dev ids
     for the skill's support table, `skillFiles` are copied next to the skill file. Everything below is the AI skill's
     notes (scripts/build-skill.mjs). -->

## Use it when

A row or list of buttons (or links) that work as **one control**: a toolbar, tabs, a segmented control, a menu, a menu
bar, a set of swatches. `focusgroup` on the container makes the whole group one Tab stop: Tab goes in and out, the
arrow keys move inside, Home and End jump to the ends, and the browser remembers the last item. It replaces a
roving-tabindex script.

Don't use it for:

- **Radio buttons** with the same `name`: they already work this way in every browser.
- **Form fields** people fill in one after another (inputs, a settings panel's switches): they expect Tab to go
  through each one.
- **A site's main navigation**: people expect to Tab through links. A short "On this page" list is fine.

## The pattern

```html
<!-- A toolbar in groups: each group is one Tab stop, ← → inside -->
<div class="editor__bar">
  <div class="editor__group" role="toolbar" focusgroup="toolbar" aria-label="Text style">
    <button type="button" aria-pressed="true" aria-label="Bold">B</button>
    <button type="button" aria-pressed="false" aria-label="Italic">I</button>
  </div>
  <!-- Tab always lands on the picked one: nomemory + focusgroupstart -->
  <div class="editor__group" role="toolbar" focusgroup="toolbar nomemory" aria-label="Alignment">
    <button type="button" aria-pressed="true" focusgroupstart aria-label="Align left">…</button>
    <button type="button" aria-pressed="false" aria-label="Centre">…</button>
  </div>
</div>

<!-- Tabs: no tabindex="-1" on the other tabs, focusgroupstart on the selected one -->
<div role="tablist" focusgroup="tablist nomemory" aria-label="Billing">
  <button type="button" role="tab" aria-controls="monthly" aria-selected="true" focusgroupstart>Monthly</button>
  <button type="button" role="tab" aria-controls="yearly" aria-selected="false">Yearly</button>
</div>

<!-- A menu in a popover: focus goes to the first item when it opens, ↑ ↓ wrap, Esc closes and returns focus -->
<button type="button" popovertarget="options-menu" aria-haspopup="menu">Options</button>
<div id="options-menu" popover role="menu" focusgroup="menu" aria-label="Options">
  <a href="…" role="menuitem" autofocus>Rename</a>
  <a href="…" role="menuitem">Duplicate</a>
</div>
```

```js
// focusgroup only moves focus. Picking a tab is still yours: the one that gets focus (or a click) opens,
// and becomes focusgroupstart so Tab comes back to it.
for (const list of document.querySelectorAll('[role="tablist"]')) {
  const tabs = [...list.querySelectorAll('[role="tab"]')];
  const select = (tab) => {
    for (const other of tabs) {
      const selected = other === tab;
      other.setAttribute("aria-selected", String(selected));
      other.toggleAttribute("focusgroupstart", selected);
      document.getElementById(other.getAttribute("aria-controls")).hidden = !selected;
    }
  };
  for (const tab of tabs) {
    tab.addEventListener("focus", () => select(tab));
    tab.addEventListener("click", () => select(tab)); // Safari doesn't focus a button on click
  }
}
```

**Behaviours** (Chrome's defaults, checked in Chrome 158):

| `focusgroup=` | Role it adds | Arrows | Wraps |
| --- | --- | --- | --- |
| `toolbar` | toolbar | ← → | no |
| `tablist` | tablist, items tab | ← → | yes |
| `radiogroup` | radiogroup, items radio | all four | yes |
| `listbox` | listbox (buttons stay buttons) | ↑ ↓ | no |
| `menu` | menu, items menuitem | ↑ ↓ | yes |
| `menubar` | menubar, items menuitem | ← → | yes |

**Options** after the behaviour: `inline` or `block` (which arrows), `wrap` / `nowrap`, `nomemory` (Tab lands on
`focusgroupstart` or the first item, not the last one used). `focusgroupstart` on an item marks where Tab lands.

**Firefox and Safari:** load `focusgroup-fallback.js` (next to this file) once per page, as a module or at the end of
`<body>`. It reads the same attributes (one Tab stop, arrows, Home and End, memory, `focusgroupstart`, the roles)
and does nothing where the browser has `focusgroup`, so the markup stays the same everywhere.

## Pitfalls

- **Feature check:** `'focusGroup' in HTMLElement.prototype`, with a capital G. Chrome's first blog post used
  lowercase, which is always false.
- **It doesn't select anything.** `aria-selected`, `aria-pressed` and `aria-checked` are still yours (the script
  above). `listbox` doesn't give buttons `role="option"` either.
- **Remove the old roving tabindex.** Items with `tabindex="-1"` are left out of the group, so a hand-written
  `tabindex="-1"` on the other tabs breaks the arrows.
- **Write the roles out** (`role="toolbar"`, `role="menu"` + `role="menuitem"`, …). Chrome adds them only on a plain
  `div` or `span`, and other browsers, the fallback on other elements and accessibility checkers can't see them.
- **A vertical toolbar** needs `block` (`focusgroup="toolbar block"`) and `aria-orientation="vertical"`.
- **Nested groups:** an item belongs to the nearest `focusgroup`. A submenu with its own `focusgroup` is its own Tab
  stop, so Tab (not →) goes into it, unless you add → / ← yourself.
- **Text fields inside a group** keep their arrow keys for the text.
- **`focusgroup="none"` on one item** makes the items after it Tab stops too (Chrome 158). Avoid it.
- **Popover menus:** `autofocus` on the first item moves focus in when the menu opens; `popovertarget` already puts
  focus back on the button when it closes.
- **Test with the keyboard in Chrome and in Firefox** (the fallback): Tab count, arrows, Home and End, Shift+Tab
  coming back to the remembered or selected item.

## Ask for it

> Make this toolbar one Tab stop with focusgroup="toolbar", arrow keys inside, and the fallback script for Firefox and
> Safari.

Variations: "…tabs with `focusgroup="tablist nomemory"`, the selected tab as `focusgroupstart`, and a script that only
picks the focused tab"; "…turn this popover into a real menu: `role="menu"`, `focusgroup="menu"`, focus on the first
item when it opens".
