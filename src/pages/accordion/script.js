// Accordion playground. Opening and closing is the browser's (<details>). The script only:
// - switches single / multiple by adding or removing the shared `name` (single = one open at a time),
// - keeps the open item open when "collapsible" is off (that part isn't native: the component does the same),
// - sets the component's public --accordion-* variables from the controls,
// - runs "Expand / collapse all" (multiple), the status line, and writes the CSS / HTML / React code.

const $ = (id) => document.getElementById(id);

const accordion = $("accordion");
const items = [...accordion.querySelectorAll(".accordion-native__item")];
const toggleAll = $("toggle-all");
const toggleAllText = toggleAll.querySelector(".accordion-native__toggle-all-text");
const status = $("status");
const cssCode = $("css-code");
const htmlCode = $("html-code");
const reactCode = $("react-code");
const switches = { collapsible: $("collapsible"), animate: $("animate"), openBg: $("open-bg"), quarter: $("quarter") };

const fields = Object.fromEntries(
  ["border", "spacing", "radius", "padding"].map((k) => [k, { range: $(k), number: $(`${k}-number`) }]),
);
const read = (k) => Number(fields[k].range.value);
const type = () => document.querySelector('input[name="type"]:checked').value;

const titleOf = (item) => item.querySelector(".accordion-native__heading").firstChild.textContent.trim();
const textOf = (item) => item.querySelector(".accordion-native__content").textContent.trim();
const itemId = (item) => titleOf(item).toLowerCase().split(" ")[0];

/* ---------- The component's public variables ---------- */

function vars() {
  const border = read("border");
  const spacing = read("spacing");
  const v = {};
  if (border !== 1) v["--accordion-border-width"] = `${border}px`;
  if (spacing !== 0) v["--accordion-item-spacing"] = `${spacing}px`;
  if (read("radius") !== 0) v["--accordion-item-radius"] = `${read("radius")}px`;
  // A tinted item needs room at the sides, or the tint stops right at the text
  const side = switches.openBg.checked ? "0.75rem" : "0";
  if (read("padding") !== 16 || switches.openBg.checked) {
    v["--accordion-trigger-padding"] = `${read("padding") / 16}rem ${side}`;
  }
  if (switches.quarter.checked) v["--accordion-icon-open-rotate"] = "90deg";
  if (switches.openBg.checked) {
    // the system accent colour, see-through: brand-neutral like the component's own defaults
    v["--accordion-item-open-bg"] = "color-mix(in srgb, Highlight 15%, transparent)";
    v["--accordion-content-padding"] = `0 ${side} 1rem`;
  }
  if (!switches.animate.checked) v["--accordion-content-duration"] = "0s";
  return v;
}

const ALL_VARS = [
  "--accordion-border-width",
  "--accordion-item-spacing",
  "--accordion-item-radius",
  "--accordion-trigger-padding",
  "--accordion-icon-open-rotate",
  "--accordion-item-open-bg",
  "--accordion-content-padding",
  "--accordion-content-duration",
];

function apply() {
  const v = vars();
  for (const name of ALL_VARS) {
    if (name in v) accordion.style.setProperty(name, v[name]);
    else accordion.style.removeProperty(name);
  }

  const single = type() === "single";
  for (const item of items) {
    if (single) item.setAttribute("name", "demo");
    else item.removeAttribute("name");
  }
  // Single with several open (coming from multiple): keep the first one
  if (single) {
    const open = items.filter((i) => i.open);
    for (const item of open.slice(1)) item.open = false;
  }
  switches.collapsible.disabled = !single;
  toggleAll.hidden = single;

  update();
}

/* ---------- Status, expand all, code ---------- */

function update() {
  const open = items.filter((i) => i.open);
  const allOpen = open.length === items.length;
  toggleAll.dataset.state = allOpen ? "open" : "closed";
  toggleAllText.textContent = allOpen ? "Collapse all" : "Expand all";
  status.dataset.ok = "true";
  status.textContent = open.length ? `Open: ${open.map(titleOf).join(", ")}` : "All closed";
  writeCode();
}

function writeCode() {
  const single = type() === "single";
  const collapsible = !single || switches.collapsible.checked;
  const open = items.filter((i) => i.open);
  const v = vars();
  const lines = Object.entries(v).map(([k, val]) => `  ${k}: ${val};`);

  cssCode.textContent = lines.length
    ? `/* On top of the component's CSS: only what you changed */
.faq {
${lines.join("\n")}
}`
    : `/* Nothing changed: the component's defaults.
   Set --accordion-* variables on the accordion,
   an item, or any parent to restyle it. */`;

  const chevron = `<svg viewBox="0 0 24 24" …><path d="M6 9l6 6 6-6"/></svg>`;
  htmlCode.textContent = `<div class="accordion-native faq">${
    single ? "" : `\n  <button class="accordion-native__toggle-all" type="button">Expand all</button>`
  }
${items
  .map(
    (item) => `  <details class="accordion-native__item"${single ? ' name="faq"' : ""}${item.open ? " open" : ""}>
    <summary class="accordion-native__trigger">
      <h3 class="accordion-native__heading">
        ${titleOf(item)}
        <span class="accordion-native__icon" aria-hidden="true">${chevron}</span>
      </h3>
    </summary>
    <div class="accordion-native__content" role="region">…</div>
  </details>`,
  )
  .join("\n")}
</div>`;

  const props = single
    ? [`type="single"`, collapsible ? "collapsible" : "", open[0] ? `defaultValue="${itemId(open[0])}"` : ""]
    : [`type="multiple"`, open.length ? `defaultValue={[${open.map((i) => `"${itemId(i)}"`).join(", ")}]}` : ""];
  reactCode.textContent = `<AccordionNative ${props.filter(Boolean).join(" ")} className="faq">${
    single ? "" : "\n  <AccordionNativeExpandCollapseButton />"
  }
${items
  .map(
    (item) => `  <AccordionNativeItem value="${itemId(item)}">
    <AccordionNativeTrigger>${titleOf(item)}</AccordionNativeTrigger>
    <AccordionNativeContent>${textOf(item).slice(0, 40)}…</AccordionNativeContent>
  </AccordionNativeItem>`,
  )
  .join("\n")}
</AccordionNative>`;
}

/* ---------- Events ---------- */

// Not collapsible (single): the open item's summary does nothing, like the component.
accordion.addEventListener("click", (event) => {
  const summary = event.target.closest(".accordion-native__trigger");
  if (!summary) return;
  const item = summary.parentElement;
  if (type() === "single" && !switches.collapsible.checked && item.open) event.preventDefault();
});

// The browser toggles items (clicks, `name`, find-in-page): just refresh the status and code.
for (const item of items) item.addEventListener("toggle", update);

toggleAll.addEventListener("click", () => {
  const allOpen = items.every((i) => i.open);
  for (const item of items) item.open = !allOpen;
});

for (const input of document.querySelectorAll('input[name="type"]')) input.addEventListener("change", apply);
for (const input of Object.values(switches)) input.addEventListener("change", apply);

for (const { range, number } of Object.values(fields)) {
  range.addEventListener("input", () => {
    number.value = range.value;
    apply();
  });
  number.addEventListener("input", () => {
    const v = Number(number.value);
    if (number.value === "" || !Number.isFinite(v)) return;
    range.value = String(Math.min(Math.max(v, Number(range.min)), Number(range.max)));
    apply();
  });
  number.addEventListener("change", () => {
    number.value = range.value;
  });
}

for (const button of document.querySelectorAll(".compare [data-copy]")) {
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText($(button.dataset.copy).textContent);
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

apply();

/* ---------- Walkthrough + info icons ---------- */

const TOUR_STEPS = [
  {
    popover: {
      title: "Welcome to the Accordion Playground",
      description:
        "An accordion made of plain <code>&lt;details&gt;</code>, like our component library's AccordionNative. About 30 seconds.",
    },
  },
  {
    element: ".group--behaviour",
    info: { target: "#behaviour-title" },
    popover: {
      title: "Behaviour",
      description:
        "<strong>Single</strong> gives every item the same <code>name</code>, so the browser keeps one open. <strong>Multiple</strong> drops it. Collapsible, the opening animation, the open tint and the icon turn are switches.",
    },
  },
  {
    element: ".group--look",
    info: { target: "#look-title" },
    popover: {
      title: "Look",
      description:
        "Each slider sets one of the component's public <code>--accordion-*</code> variables. With no space between items, they share one border.",
    },
  },
  {
    element: "#accordion",
    info: { target: "#stage-title" },
    popover: {
      title: "The accordion",
      description: "Click, or use Tab and Enter. Try Ctrl/Cmd+F for a word in a closed item: the browser opens it.",
    },
  },
  {
    element: ".compare",
    info: { target: ".compare .card:first-child .card__title" },
    popover: {
      title: "Code",
      description: "The variables you changed, and the markup as plain HTML or with the React component. Copy either.",
    },
  },
  {
    element: ".wild",
    info: { target: "#wild-title" },
    popover: {
      title: "In the wild",
      description: "An FAQ, a filter sidebar and a booking summary, each on its own CSS.",
    },
  },
  {
    element: ".compat",
    info: { target: "#compat-title" },
    popover: {
      title: "Browser support",
      description:
        "<code>name</code> and <code>::details-content</code> work everywhere. Animating the height to auto is Chrome only: elsewhere items just open instantly.",
    },
  },
  {
    element: ".app__actions",
    popover: {
      title: "Reset, replay or switch theme",
      description:
        "<strong>Reset</strong> (the round arrow) puts every control back where it started, <strong>?</strong> shows this tour again, and the last button switches between light and dark.",
    },
  },
];

window.setupTour({ key: "accordion-tour-done", steps: TOUR_STEPS });
window.setupInfoTips(TOUR_STEPS.filter((step) => step.info));
