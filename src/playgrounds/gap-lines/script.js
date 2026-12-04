// Gap Lines playground. The script hands the controls to CSS as variables on .lines (style.css) and writes
// the CSS card. The lines themselves are drawn by the browser. "In the wild" runs on its own CSS
// (examples/*.css + shared/wild.js).

const $ = (id) => document.getElementById(id);

const lines = $("lines");
const cssCode = $("css-code");
const copyButton = $("copy");
const join = $("join");

const sliders = Object.fromEntries(
  ["width", "gap", "inset"].map((k) => [k, { range: $(k), number: $(`${k}-number`) }]),
);
const selects = Object.fromEntries(["which", "style", "color", "break", "visibility", "overlap"].map((k) => [k, $(k)]));
const read = (k) => Number(sliders[k].range.value);
const pick = (k) => selects[k].value;

const colorName = () => selects.color.selectedOptions[0].textContent;

function apply() {
  const width = read("width");
  const which = pick("which");
  const inset = read("inset");
  const vars = {
    "--gap": `${read("gap")}px`,
    "--col-width": which === "rows" ? "0px" : `${width}px`,
    "--row-width": which === "columns" ? "0px" : `${width}px`,
    "--rule-style": pick("style"),
    "--rule-color": pick("color"),
    "--rule-break": pick("break"),
    "--rule-inset": `${inset}px`,
    "--rule-junction": join.checked ? "overlap-join" : `${inset}px`,
    "--rule-visibility": pick("visibility"),
    "--rule-overlap": pick("overlap"),
  };
  for (const [k, v] of Object.entries(vars)) lines.style.setProperty(k, v);
  cssCode.textContent = buildCss({ width, which, inset });
}

// Only what differs from the defaults, so each line in the card is a choice you made
function buildCss({ width, which, inset }) {
  const color = pick("color");
  const twoColours = color.startsWith("repeat");
  const prop = { both: "rule", columns: "column-rule", rows: "row-rule" }[which];
  const out = [
    `${prop}: ${width}px ${pick("style")}${twoColours ? "" : ` ${color}`};${twoColours ? "" : ` /* ${colorName().toLowerCase()} */`}`,
  ];
  if (twoColours) out.push(`/* one colour per gap, taking turns */\n  rule-color: ${color};`);
  if (pick("break") !== "normal") out.push(`rule-break: ${pick("break")};`);
  if (join.checked) {
    out.push(`/* ends at the edges, and joined at crossings */\n  rule-inset: ${inset}px / overlap-join;`);
  } else if (inset !== 0) {
    out.push(`/* ${inset > 0 ? "shorter" : "longer"} at both ends */\n  rule-inset: ${inset}px;`);
  }
  if (pick("visibility") !== "all") out.push(`rule-visibility-items: ${pick("visibility")};`);
  if (pick("overlap") !== "row-over-column") out.push(`rule-overlap: ${pick("overlap")};`);

  return `.grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: ${read("gap")}px;

  /* lines in the gaps (Chrome and Edge 149+; others: no lines) */
  ${out.join("\n  ")}
}`;
}

/* ---------- Controls ---------- */

for (const { range, number } of Object.values(sliders)) {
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
for (const el of [...Object.values(selects), join]) el.addEventListener("change", apply);

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(cssCode.textContent);
    copyButton.dataset.copied = "true";
    copyButton.setAttribute("aria-label", "Copied");
  } catch {
    copyButton.dataset.copied = "false";
    copyButton.setAttribute("aria-label", "Copy failed");
  }
  setTimeout(() => {
    delete copyButton.dataset.copied;
    copyButton.setAttribute("aria-label", "Copy");
  }, 1400);
});

apply();

/* ---------- Walkthrough + info icons ---------- */

const TOUR_STEPS = [
  {
    popover: {
      title: "Welcome to the Gap Lines Playground",
      description:
        "Lines between grid and flex items, drawn in the gaps: no borders, no extra elements. About 30 seconds.",
    },
  },
  {
    element: ".group--lines",
    info: { target: "#lines-title" },
    popover: {
      title: "The lines",
      description:
        "Lines in every gap, or only between columns or rows. Their width, the gap, the style and the colour. <strong>Two, taking turns</strong> gives each gap its own colour.",
    },
  },
  {
    element: ".group--ends",
    info: { target: "#ends-title" },
    popover: {
      title: "Crossings and ends",
      description:
        "Where the lines cross: run through, or break into pieces. Shorten or lengthen the ends, join pieces again, skip lines next to empty cells, and pick which direction sits on top.",
    },
  },
  {
    element: ".lines",
    info: { target: "#stage-title" },
    popover: {
      title: "The grid",
      description:
        "Four columns, two wide cells and two empty cells at the end, so every setting has something to change. The cells never move: the lines take no space.",
    },
  },
  {
    element: ".compare .card:first-child",
    info: { target: ".compare .card:first-child .card__title" },
    popover: {
      title: "CSS",
      description: "Only the lines you changed from the defaults. Copy it as a starting point.",
    },
  },
  {
    element: ".wild",
    info: { target: "#wild-title" },
    popover: {
      title: "In the wild",
      description:
        "Where you'd use it in a product: dividers between stats, a plan comparison, a calendar. Each one runs on the CSS under it.",
    },
  },
  {
    element: ".compat",
    info: { target: "#compat-title" },
    popover: {
      title: "Browser support",
      description:
        "Chrome and Edge 149 and up for now. Other browsers ignore the properties: same layout, no lines, so it's safe to add today.",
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

window.setupTour({ key: "gap-lines-tour-done", steps: TOUR_STEPS });
window.setupInfoTips(TOUR_STEPS.filter((step) => step.info));
