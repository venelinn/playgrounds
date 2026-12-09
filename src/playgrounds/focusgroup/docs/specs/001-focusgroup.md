# 001 Focusgroup

## Goal

Show what the `focusgroup` attribute does to a group of buttons, compared with plain buttons, and give the markup and a fallback that work today.

## Controls

- **Behaviour** (radio cards): toolbar, tablist (default), radiogroup, listbox, menu, menubar. Picking one resets the options to its defaults.
- **Options:** arrows (Default / inline / block), Wrap round at the ends, Forget the last button (`nomemory`), Tab lands on the third (`focusgroupstart`).

The attribute lists only what differs from the behaviour's defaults:

| Behaviour  | Arrows   | Wraps | Roles Chrome adds on a plain `div` |
| ---------- | -------- | ----- | ---------------------------------- |
| toolbar    | ← →      | no    | toolbar (buttons stay buttons)     |
| tablist    | ← →      | yes   | tablist, tab                       |
| radiogroup | all four | yes   | radiogroup, radio                  |
| listbox    | ↑ ↓      | no    | listbox (buttons stay buttons)     |
| menu       | ↑ ↓      | yes   | menu, menuitem                     |
| menubar    | ← →      | yes   | menubar, menuitem                  |

Checked in Chrome 158 with Playwright (keys) and the accessibility tree (roles).

## Stage

Two figures, the same six buttons each: **Plain buttons** (`role="group"`) and **With focusgroup**.

- Checks: plain `✗ 6 Tab stops`, `✗ Arrows do nothing`; focusgroup `✓ 1 Tab stop`, `✓ <arrows> move`, and `Wraps round at the ends` or `Stops at the ends`.
- ⇥ on every Tab stop: all six on the plain side, one on the other (the remembered button, else focusgroupstart, else the first).
- "start" under the focusgroupstart button.
- Log, newest first, last four: `→ Overview → Activity`, `→ stays: that's the end`, `→ nothing: plain buttons ignore arrows`, `Tab in: Settings (remembered)`, `Tab out of the group`, `Click Billing`.
- A line saying whether the browser has focusgroup or the fallback runs.

## Fallback (`fallback.js`)

Runs only without `focusGroup` in `HTMLElement.prototype`. Same attribute, same defaults as the table, roving `tabindex`, Home/End, memory, `nomemory`, `focusgroupstart`, RTL, nested groups and `none` skipped, roles on a generic container. A MutationObserver picks up groups added or changed later.

## In the wild

- **Writing toolbar** (wide): three groups (text style, alignment as `toolbar nomemory` with `focusgroupstart` moved to the pressed one, insert). The pressed and picked buttons style the text with `:has()`.
- **Plan tabs:** `tablist nomemory`, `focusgroupstart` moves to the selected tab, selection follows focus.
- **File menu:** `popover` + `focusgroup="menu"`, `autofocus` on the first item, each item hides the popover. No script of its own.

Each dialog: the markup, the CSS, the script (where there is one), and the fallback.
