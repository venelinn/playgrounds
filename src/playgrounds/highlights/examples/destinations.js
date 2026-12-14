// Type to filter the list; the letters that match are a highlight, not a <mark>, so the names are never rebuilt.
// Browsers without custom highlights still filter, just without the colour.
for (const places of document.querySelectorAll(".places")) {
  const input = places.querySelector(".places__input");
  const items = [...places.querySelectorAll(".places__item")];
  const empty = places.querySelector(".places__empty");

  const update = () => {
    const query = input.value.trim().toLowerCase();
    const ranges = [];
    for (const item of items) {
      const text = item.querySelector(".places__name").firstChild; // the name's text node
      const at = text.data.toLowerCase().indexOf(query);
      item.hidden = at === -1;
      if (query && at !== -1) {
        const range = new Range();
        range.setStart(text, at);
        range.setEnd(text, at + query.length);
        ranges.push(range);
      }
    }
    empty.hidden = items.some((item) => !item.hidden);
    if (globalThis.CSS?.highlights) CSS.highlights.set("destination-match", new Highlight(...ranges));
  };

  input.addEventListener("input", update);
  update();
}
