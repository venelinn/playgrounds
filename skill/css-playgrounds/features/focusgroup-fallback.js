// focusgroup for browsers that don't have it yet (Chrome and Edge have it since 150). It reads the same
// attribute, so the markup stays the same: one Tab stop per group, the arrow keys inside, Home and End,
// memory, focusgroupstart and the roles Chrome adds. It does nothing where the browser has focusgroup.
(() => {
  if ("focusGroup" in HTMLElement.prototype) return;

  // What each behaviour does when you add nothing else (checked against Chrome 150+)
  const BEHAVIORS = {
    toolbar: { role: "toolbar", axis: "inline", wrap: false },
    tablist: { role: "tablist", item: "tab", axis: "inline", wrap: true },
    radiogroup: { role: "radiogroup", item: "radio", axis: "both", wrap: true },
    listbox: { role: "listbox", axis: "block", wrap: false }, // Chrome leaves buttons as buttons here
    menu: { role: "menu", item: "menuitem", axis: "block", wrap: true },
    menubar: { role: "menubar", item: "menuitem", axis: "inline", wrap: true },
  };
  const FOCUSABLE = "a[href], button, input, select, textarea, [tabindex], [contenteditable]";
  const TEXT = "textarea, select, [contenteditable], input:not([type=button], [type=checkbox], [type=radio])";
  const memory = new WeakMap(); // group → the item focused last
  const ours = new WeakSet(); // items whose tabindex this script set

  function options(group) {
    const tokens = (group?.getAttribute("focusgroup") ?? "").toLowerCase().split(/\s+/);
    const name = tokens.find((t) => t in BEHAVIORS);
    if (!name) return null;
    const b = BEHAVIORS[name];
    return {
      ...b,
      generic: !group.hasAttribute("role") && (group.localName === "div" || group.localName === "span"),
      axis: tokens.includes("inline") ? "inline" : tokens.includes("block") ? "block" : b.axis,
      wrap: tokens.includes("wrap") || (b.wrap && !tokens.includes("nowrap")),
      memory: !tokens.includes("nomemory"),
    };
  }

  // The group's items: focusable, shown, not disabled, and not in a nested group (or focusgroup="none")
  const items = (group) =>
    [...group.querySelectorAll(FOCUSABLE)].filter(
      (el) =>
        el.closest("[focusgroup]") === group &&
        !el.disabled &&
        !el.closest("[inert]") &&
        el.getClientRects().length > 0 &&
        (ours.has(el) || el.getAttribute("tabindex") !== "-1"),
    );

  // One Tab stop: the item focused last, else the one marked focusgroupstart, else the first
  function setup(group, current) {
    const opts = options(group);
    if (!opts) return;
    const list = items(group);
    if (opts.generic) group.setAttribute("role", opts.role);
    const last = opts.memory && memory.get(group);
    // (while focus is inside, the focused item stays the Tab stop, so Shift+Tab leaves from there)
    const focused = list.includes(document.activeElement) && document.activeElement;
    const entry =
      current ??
      (focused || (list.includes(last) ? last : (list.find((el) => el.hasAttribute("focusgroupstart")) ?? list[0])));
    for (const el of list) {
      if (opts.generic && opts.item && !el.hasAttribute("role")) el.setAttribute("role", opts.item);
      el.tabIndex = el === entry ? 0 : -1;
      ours.add(el);
    }
  }

  document.addEventListener("focusin", (event) => {
    const group = event.target.closest("[focusgroup]");
    if (!options(group) || !items(group).includes(event.target)) return;
    memory.set(group, event.target);
    setup(group, event.target); // so Shift+Tab leaves from here
  });

  // Leaving the group: back to the item it remembers (or its start)
  document.addEventListener("focusout", (event) => {
    const group = event.target.closest("[focusgroup]");
    if (options(group) && !group.contains(event.relatedTarget)) setup(group);
  });

  document.addEventListener("keydown", (event) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    const group = event.target.closest("[focusgroup]");
    const opts = options(group);
    if (!opts || event.target.matches(TEXT)) return;
    const list = items(group);
    const i = list.indexOf(event.target);
    if (i < 0) return;

    const rtl = getComputedStyle(group).direction === "rtl";
    const inline = opts.axis !== "block";
    const block = opts.axis !== "inline";
    const step = {
      ArrowRight: inline && (rtl ? -1 : 1),
      ArrowLeft: inline && (rtl ? 1 : -1),
      ArrowDown: block && 1,
      ArrowUp: block && -1,
    }[event.key];

    let next;
    if (event.key === "Home") next = 0;
    else if (event.key === "End") next = list.length - 1;
    else if (step) next = opts.wrap ? (i + step + list.length) % list.length : i + step;
    else return;

    event.preventDefault(); // no page scroll
    list[next]?.focus();
  });

  // Groups on the page now, and any added or changed later
  const all = () => {
    for (const group of document.querySelectorAll("[focusgroup]")) setup(group);
  };
  all();
  let queued = false;
  new MutationObserver(() => {
    if (queued) return;
    queued = true;
    queueMicrotask(() => {
      queued = false;
      all();
    });
  }).observe(document.documentElement, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ["focusgroup", "focusgroupstart", "disabled", "hidden"],
  });
})();
