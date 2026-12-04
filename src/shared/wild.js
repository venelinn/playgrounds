// "In the wild" examples (components/WildExample.astro, shared/wild.css). Small jobs only; the examples are CSS:
// - data-wild-var="--name": the slider sets that variable on its demo (the app would set it in real life);
// - data-wild-count="<selector>": the slider keeps the first N children of that element. Real elements are
//   added and removed, because sibling-count() counts every sibling, hidden or not. The markup has the most;
// - every slider writes its value into the <output> next to it;
// - the Copy buttons copy their example's CSS.

for (const input of document.querySelectorAll("[data-wild-var], [data-wild-count]")) {
  const demo = input.closest(".wild-card__demo");
  const output = input.closest(".wild-card__control")?.querySelector(".wild-card__output");
  const { unit = "", wildVar, wildCount } = input.dataset;
  const list = wildCount ? demo.querySelector(wildCount) : null;
  const items = list ? [...list.children] : [];

  const show = () => {
    if (wildVar) demo.style.setProperty(wildVar, input.value);
    if (list) {
      const n = Number(input.value);
      items.forEach((item, i) => {
        if (i < n && !item.isConnected) list.append(item);
        else if (i >= n && item.isConnected) item.remove();
      });
    }
    if (output)
      output.textContent = !unit
        ? input.value
        : "prefix" in input.dataset
          ? `${unit}${input.value}`
          : `${input.value} ${unit}`;
  };
  input.addEventListener("input", show);
  show();
}

for (const button of document.querySelectorAll(".wild [data-copy]")) {
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(document.getElementById(button.dataset.copy).textContent);
      button.dataset.copied = "true";
      button.setAttribute("aria-label", "Copied");
    } catch {
      button.dataset.copied = "false";
      button.setAttribute("aria-label", "Copy failed");
    }
    setTimeout(() => {
      delete button.dataset.copied;
      button.setAttribute("aria-label", "Copy");
    }, 1400);
  });
}
