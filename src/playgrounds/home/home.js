// Home page sort (the filters are CSS only, home.css). Three icon radios; the checked one (Newest first by
// default) sets the order on load, and picking another puts the playground tiles in a new order:
//   featured  the order they're written in src/pages/index.astro
//   newest    by data-added, newest first (featured order for the same day)
//   az        by name
// Moving a tile replays its entrance, so the grid deals itself out again in the new order.
//
// The filters themselves are CSS; the only JS is the entrance. On its own, the browser replays it only for tiles
// a filter brings back from display: none, so going back to "All" would animate just those. Replaying every
// tile's entrance on each filter change makes the whole grid come in again, every time.

const grid = document.querySelector(".home__grid:not(.home__grid--brands)");
const sort = document.querySelector(".sort");
const filters = document.querySelector(".filters");

if (grid && filters) {
  filters.addEventListener("change", () => {
    for (const item of grid.children) {
      for (const animation of item.getAnimations({ subtree: true })) {
        animation.cancel();
        animation.play();
      }
    }
  });
}

if (grid && sort) {
  const items = [...grid.children];
  const featured = (a, b) => items.indexOf(a) - items.indexOf(b);
  const name = (li) => li.querySelector(".tile__name").textContent.trim();
  const sorters = {
    featured,
    newest: (a, b) => b.dataset.added.localeCompare(a.dataset.added) || featured(a, b),
    az: (a, b) => name(a).localeCompare(name(b)),
  };

  const apply = (value) => grid.append(...items.toSorted(sorters[value] ?? featured));

  sort.addEventListener("change", (event) => apply(event.target.value));
  apply(sort.querySelector(":checked")?.value);
}

// Grid or list: the layout is CSS (home.css, "List view"); this only remembers the choice for next time
// (read back by the inline script next to the switch, in src/pages/index.astro).
for (const input of document.querySelectorAll(".view__input")) {
  input.addEventListener("change", () => {
    try {
      localStorage.setItem("home-view", input.value);
    } catch {}
  });
}
