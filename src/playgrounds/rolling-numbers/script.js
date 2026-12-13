// Rolling Numbers playground. The script writes the number's CSS from the controls into <style id="live-css">
// and the CSS card (same text), sets --value and the text copy, and fills the HTML card and the table.
// The rolling itself is all CSS.

const $ = (id) => document.getElementById(id);

const PLACES = [100000, 10000, 1000, 100, 10, 1];
const MAX = 999999;

const stage = $("roll-stage");
const number = $("number");
const text = $("number-text");
const liveCss = $("live-css");
const cssCode = $("css-code");
const htmlCode = $("html-code");
const rows = $("math-rows");
const switches = { clip: $("clip"), zeros: $("zeros"), tabular: $("tabular") };
const fields = Object.fromEntries(["value", "speed"].map((k) => [k, { range: $(k), number: $(`${k}-number`) }]));
const read = (k) => Number(fields[k].range.value);

/* ---------- The CSS ---------- */

function buildCss() {
  const seconds = read("speed") / 1000;
  const parts = [
    `/* Without round() and mod(): the plain number */
.number__digits {
  display: none;
}

@supports (scale: round(down, mod(3, 2), 1)) {
  .number__digits {
    display: inline-flex;
  }

  .number__text {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
}`,
    `/* 1. Each digit is a window one line tall */
.digit {
  display: inline-flex;
  height: 1lh;${switches.clip.checked ? "\n  overflow: clip;" : ""}${switches.tabular.checked ? "\n  font-variant-numeric: tabular-nums;" : ""}
}`,
    `/* 2. Inside it, a column of 0–9, moved up to its digit */
.digit::before {
  --count: round(down, var(--value) / var(--place), 1);

  content: "0\\A 1\\A 2\\A 3\\A 4\\A 5\\A 6\\A 7\\A 8\\A 9";
  white-space: pre;
  translate: 0 calc(mod(var(--count), 10) * -1lh);
}`,
  ];
  if (switches.zeros.checked) {
    parts.push(`/* 3. Digits and commas in front of the number fold away */
.digit,
.comma {
  --reach: calc(max(var(--value), 1) - var(--place) + 1);
  --show: clamp(0, var(--reach), 1);

  max-width: calc(var(--show) * 1em);
  opacity: var(--show);
}`);
  }
  if (seconds > 0) {
    const s = `${Number(seconds.toFixed(2))}s`;
    parts.push(`@media (prefers-reduced-motion: no-preference) {
  .digit::before {
    transition: translate ${s} cubic-bezier(0.2, 0.8, 0.2, 1);
  }${
    switches.zeros.checked
      ? `

  .digit,
  .comma {
    transition:
      max-width ${s},
      opacity ${s};
  }`
      : ""
  }
}`);
  }
  return parts.join("\n\n");
}

/* ---------- The HTML ---------- */

function buildHtml(value) {
  const inner = PLACES.map(
    (place) =>
      `    <span class="digit" style="--place: ${place}"></span>${place === 1000 ? `\n    <span class="comma" style="--place: 1000">,</span>` : ""}`,
  ).join("\n");
  return `<span class="number" style="--value: ${value}">
  <span class="number__text">${value.toLocaleString("en-CA")}</span>
  <span class="number__digits" aria-hidden="true">
${inner}
  </span>
</span>`;
}

/* ---------- The table: the same math as the CSS ---------- */

function buildRows(value) {
  return PLACES.map((place) => {
    const count = Math.floor(value / place);
    const reach = Math.max(value, 1) - place + 1;
    const show = Math.min(Math.max(reach, 0), 1);
    const hidden = switches.zeros.checked && !show ? " data-hidden" : "";
    return `<tr class="math__row"${hidden}><td>${place}</td><td>${count}</td><td class="math__digit">${count % 10}</td><td>${reach}</td><td>${show}</td></tr>`;
  }).join("");
}

/* ---------- Apply ---------- */

function apply() {
  const value = read("value");
  const css = buildCss();
  liveCss.textContent = css;
  cssCode.textContent = css;
  number.style.setProperty("--value", value);
  text.textContent = value.toLocaleString("en-CA");
  htmlCode.textContent = buildHtml(value);
  rows.innerHTML = buildRows(value);
  stage.dataset.clip = String(switches.clip.checked);
}

function setValue(v) {
  const value = Math.min(Math.max(Math.round(v), 0), MAX);
  fields.value.range.value = String(value);
  fields.value.number.value = String(value);
  apply();
}

for (const { range, number: box } of Object.values(fields)) {
  range.addEventListener("input", () => {
    box.value = range.value;
    apply();
  });
  box.addEventListener("input", () => {
    const v = Number(box.value);
    if (box.value === "" || !Number.isFinite(v)) return;
    range.value = String(Math.min(Math.max(v, Number(range.min)), Number(range.max)));
    apply();
  });
  box.addEventListener("change", () => {
    box.value = range.value;
  });
}

for (const input of Object.values(switches)) input.addEventListener("change", apply);

for (const button of document.querySelectorAll("[data-step]")) {
  button.addEventListener("click", () => {
    const step = button.dataset.step;
    setValue(step === "random" ? Math.random() * 99999 : read("value") + Number(step));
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
    }, 1500);
  });
}

apply();

/* ---------- Tour ---------- */

const TOUR_STEPS = [
  {
    popover: {
      title: "Welcome to the Rolling Numbers Playground",
      description: "Numbers whose digits roll to the new value, like an odometer, in CSS only. About 30 seconds.",
    },
  },
  {
    element: ".group--number",
    info: { target: "#number-title" },
    popover: {
      title: "Number",
      description: "Pick any value up to 999,999 and how long the roll takes. Set the time to 0 and it just changes.",
    },
  },
  {
    element: ".group--pieces",
    info: { target: "#pieces-title" },
    popover: {
      title: "Pieces",
      description:
        "The trick in three parts. Switch off the window to see the columns move, the folding to see the zeros in front, or the same width to see a 1 leave a gap.",
    },
  },
  {
    element: "#demo",
    info: { target: "#stage-title" },
    popover: {
      title: "The number",
      description: "Try +1 to roll one digit, +1,000 to see a comma fold in, or Random.",
    },
  },
  {
    element: ".card--css",
    info: { target: ".card--css .card__title" },
    popover: {
      title: "CSS",
      description: "The number runs on exactly this CSS. Copy it with the HTML next to it.",
    },
  },
  {
    element: ".card--math",
    info: { target: "#math-title" },
    popover: {
      title: "Each digit, worked out",
      description: "The same math as the CSS, one row per digit, for the number you picked.",
    },
  },
  {
    element: ".compat",
    info: { target: "#compat-title" },
    popover: {
      title: "Browser support",
      description: "round(), mod() and the lh unit. Older browsers show the plain number, without the roll.",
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

window.setupTour({ key: "rolling-numbers-tour-done", steps: TOUR_STEPS });
window.setupInfoTips(TOUR_STEPS.filter((step) => step.info));
