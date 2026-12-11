// Before gap decorations: a divider element between the groups, and a script that hides it when the toolbar
// wraps and the divider lands at the end of a row. With column-rule none of this is needed.
const toolbar = document.querySelector(".toolbar");
const dividers = toolbar.querySelectorAll(".toolbar__divider");

new ResizeObserver(() => {
  for (const divider of dividers) {
    const prev = divider.previousElementSibling;
    const next = divider.nextElementSibling;
    // both neighbours on the same row: show it; otherwise it would hang at a row end
    const sameRow = prev.offsetTop === next.offsetTop;
    divider.style.visibility = sameRow ? "" : "hidden";
  }
}).observe(toolbar);
