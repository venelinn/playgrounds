// A tab strip with more tabs than room. Says which way there's more to see (data-more on the bar, for the fade
// and the buttons), scrolls a page at a time from the buttons, and keeps the open tab fully in view.
for (const bar of document.querySelectorAll("[data-overflow]")) {
  const list = bar.querySelector('[role="tablist"]');
  const smooth = () => (matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");

  const update = () => {
    const max = list.scrollWidth - list.clientWidth;
    const more = [];
    if (list.scrollLeft > 1) more.push("start");
    if (list.scrollLeft < max - 1) more.push("end");
    bar.dataset.more = more.join(" ");
  };

  // Scroll just enough to show the whole tab, clear of the fade (scroll-padding in the CSS)
  const reveal = (tab, behavior) => {
    const pad = parseFloat(getComputedStyle(list).scrollPaddingInlineStart) || 0;
    const start = tab.offsetLeft - pad;
    const end = tab.offsetLeft + tab.offsetWidth + pad - list.clientWidth;
    if (list.scrollLeft > start) list.scrollTo({ left: start, behavior });
    else if (list.scrollLeft < end) list.scrollTo({ left: end, behavior });
  };

  for (const button of bar.querySelectorAll("[data-scroll]")) {
    button.addEventListener("click", () => {
      const step = list.clientWidth * 0.7 * Number(button.dataset.scroll);
      list.scrollBy({ left: step, behavior: smooth() });
    });
  }

  // A tab was picked (click or arrow keys): bring it into view
  new MutationObserver(() => reveal(list.querySelector('[aria-selected="true"]'), smooth())).observe(list, {
    subtree: true,
    attributeFilter: ["aria-selected"],
  });

  list.addEventListener("scroll", update, { passive: true });
  new ResizeObserver(update).observe(list);
  reveal(list.querySelector('[aria-selected="true"]'), "instant");
  update();
}
