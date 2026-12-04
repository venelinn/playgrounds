// Progress playground. The script only hands the three numbers to CSS (--value, --from, --to on .meter)
// and writes the summary and the CSS card. progress() and every style that reads it are CSS (style.css).
// The "In the wild" examples run on their own CSS (examples/*.css + shared/wild.js).

const $ = (id) => document.getElementById(id);

const meter = $("meter");
const formula = $("formula");
const summary = $("summary");
const cssCode = $("css-code");
const copyButton = $("copy");

const fields = Object.fromEntries(["value", "from", "to"].map((k) => [k, { range: $(k), number: $(`${k}-number`) }]));
const read = (k) => Number(fields[k].range.value);

const num = (v) => String(Number(v.toFixed(2)));

function apply() {
  const value = read("value");
  const from = read("from");
  const to = read("to");
  for (const [k, v] of Object.entries({ value, from, to })) meter.style.setProperty(`--${k}`, String(v));

  // Same math as progress(), for the words only: the tiles use the browser's own result.
  const p = Math.min(Math.max((value - from) / (to - from), 0), 1);
  const where = value <= from ? "at or before the start: stays 0" : value >= to ? "at or past the end: stays 1" : "";

  formula.textContent = `progress(${value}, ${from}, ${to})`;
  summary.innerHTML = `--p = <strong>${num(p)}</strong>${where ? ` · ${where}` : ""}`;

  cssCode.textContent = `/* 0 at ${from}, 1 at ${to}, never outside */
.meter {
  --value: ${value}; /* from your app, a slider, a counter… */
  --p: progress(var(--value), ${from}, ${to}); /* ${num(p)} */
}

/* every style reads the same --p */
.bar    { width: calc(var(--p) * 100%); }
.swatch { background: hsl(calc(var(--p) * 120) 75% 48%); }
.needle { rotate: calc(var(--p) * 180deg - 90deg); }
.box    { scale: calc(0.5 + var(--p) * 0.5); }
.dot    { opacity: var(--p); }

/* 1 only once the value reaches the end */
.done   { opacity: round(down, var(--p), 1); }`;
}

/* ---------- Controls ---------- */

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
      title: "Welcome to the Progress Playground",
      description:
        'One CSS function that answers "how far along is it?", and everything you can drive with that. About 30 seconds.',
    },
  },
  {
    element: ".group--value",
    info: { target: "#value-title" },
    popover: {
      title: "The value",
      description:
        "A value, where it starts and where it ends. <code>progress()</code> turns them into one number: 0 at the start, 1 at the end. Try moving the value past either end.",
    },
  },
  {
    element: ".line",
    popover: {
      title: "Where it sits",
      description:
        "The coloured part is the range from start to end, the dot is the value. Outside the range, the result stays at 0 or 1.",
    },
  },
  {
    element: ".uses",
    info: { target: "#stage-title" },
    popover: {
      title: "One number, many styles",
      description:
        "Each tile reads the same number: a width, a colour, an angle, a size, an opacity, and a badge that only shows at the end. Nothing keeps them in step but CSS.",
    },
  },
  {
    element: ".compare .card:first-child",
    info: { target: ".compare .card:first-child .card__title" },
    popover: {
      title: "CSS",
      description: "The code for your settings. Copy it as a starting point.",
    },
  },
  {
    element: ".wild",
    info: { target: "#wild-title" },
    popover: {
      title: "In the wild",
      description:
        "Where you'd use it in a product: a free-shipping bar, a card that grows with its space, a storage warning. Each one runs on the CSS under it.",
    },
  },
  {
    element: ".compat",
    info: { target: "#compat-title" },
    popover: {
      title: "Browser support",
      description: "<code>progress()</code> works in Chrome, Edge, Safari and Firefox (since September 2026).",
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

window.setupTour({ key: "progress-tour-done", steps: TOUR_STEPS });
window.setupInfoTips(TOUR_STEPS.filter((step) => step.info));
