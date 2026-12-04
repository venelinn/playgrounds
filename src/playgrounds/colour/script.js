// Colour playground. The script hands the colour and the four tint strengths to CSS (on .kit), measures the
// contrast of the text contrast-color() picked, and writes the CSS card. The colours themselves are CSS.
// "In the wild": the label chips get their colour from data-colour, and the form adds new labels.

const $ = (id) => document.getElementById(id);

const kit = $("kit");
const brand = $("brand");
const brandHex = $("brand-hex");
const summary = $("summary");
const cssCode = $("css-code");
const copyButton = $("copy");
const sample = kit.querySelector(".kit__button");
const presets = [...document.querySelectorAll(".brand__preset")];

const TINTS = ["bg-tint", "line-tint", "hover-tint", "ring-tint"];
const fields = Object.fromEntries(TINTS.map((k) => [k, { range: $(k), number: $(`${k}-number`) }]));
const read = (k) => Number(fields[k].range.value);

/* ---------- Contrast (WCAG 2) between the button's text and its background ---------- */

// Computed colours come back as rgb(…) or color(srgb …): read the three channels as 0–1.
function channels(value) {
  const srgb = value.match(/color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)/);
  if (srgb) return srgb.slice(1, 4).map(Number);
  const rgb = value.match(/rgba?\(([\d.]+),? ([\d.]+),? ([\d.]+)/);
  return rgb ? rgb.slice(1, 4).map((v) => Number(v) / 255) : null;
}

const luminance = ([r, g, b]) => {
  const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
};

function contrast() {
  const style = getComputedStyle(sample);
  const text = channels(style.color);
  const bg = channels(style.backgroundColor);
  if (!text || !bg) return null;
  const [hi, lo] = [luminance(text), luminance(bg)].sort((a, b) => b - a);
  return { ratio: (hi + 0.05) / (lo + 0.05), white: luminance(text) > 0.5 };
}

/* ---------- Apply ---------- */

function apply() {
  const c = brand.value;
  kit.style.setProperty("--c", c);
  for (const k of TINTS) {
    kit.style.setProperty(`--${k}`, `${read(k)}%`);
    $(`${k}-value`).textContent = `${read(k)}%`;
  }
  brandHex.textContent = c;
  for (const p of presets) p.setAttribute("aria-pressed", String(p.dataset.colour === c));

  const result = contrast();
  if (result) {
    const r = Math.floor(result.ratio * 10) / 10;
    const grade = r >= 7 ? "AAA ✓" : r >= 4.5 ? "AA ✓" : r >= 3 ? "large text only" : "too low";
    summary.innerHTML = `Text on it: <strong>${result.white ? "white" : "black"}</strong> · ${r}:1 (${grade})`;
  }

  cssCode.textContent = `/* the only colour you pick */
.brand {
  --c: ${c};
}

/* solid: text is black or white, whichever reads better */
.button {
  background: var(--c);
  color: contrast-color(var(--c));
}

/* tints: the same colour, see-through */
.badge {
  background: alpha(from var(--c) / ${read("bg-tint")}%);
  border: 1px solid alpha(from var(--c) / ${read("line-tint")}%);
  color: var(--c);
}

.button--ghost:hover {
  background: alpha(from var(--c) / ${read("hover-tint")}%);
}

.field:focus-visible {
  box-shadow: 0 0 0 4px alpha(from var(--c) / ${read("ring-tint")}%);
}`;
}

/* ---------- Controls ---------- */

brand.addEventListener("input", apply);

for (const p of presets) {
  p.style.setProperty("--preset", p.dataset.colour);
  p.addEventListener("click", () => {
    brand.value = p.dataset.colour;
    brand.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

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

/* ---------- In the wild: labels ---------- */

const labelList = document.querySelector(".labels__list");
const labelForm = document.querySelector(".labels__form");

for (const chip of labelList.querySelectorAll(".label")) chip.style.setProperty("--label", chip.dataset.colour);

if (labelForm) {
  const name = labelForm.querySelector(".labels__name");
  const colour = labelForm.querySelector(".labels__colour");
  const showColour = () => labelForm.style.setProperty("--label", colour.value);
  colour.addEventListener("input", showColour);
  showColour();

  labelForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = name.value.trim();
    if (!text) return;
    const chip = document.createElement("span");
    chip.className = "label";
    chip.textContent = text;
    chip.style.setProperty("--label", colour.value);
    labelList.append(chip);
  });
}

apply();

/* ---------- Walkthrough + info icons ---------- */

const TOUR_STEPS = [
  {
    popover: {
      title: "Welcome to the Colour Playground",
      description: "One colour variable, and two CSS functions that make everything else from it. About 30 seconds.",
    },
  },
  {
    element: ".group--brand",
    info: { target: "#brand-title" },
    popover: {
      title: "Brand colour",
      description:
        "Pick any colour, or try a preset. Yellow and pink get black text, purple and red get white: <code>contrast-color()</code> decides.",
    },
  },
  {
    element: ".group--tints",
    info: { target: "#tints-title" },
    popover: {
      title: "Tints",
      description:
        "How see-through each version of the colour is: the background of badges and alerts, borders, hover and the focus ring. All made with <code>alpha()</code>.",
    },
  },
  {
    element: ".kit",
    info: { target: "#stage-title" },
    popover: {
      title: "One colour, everything follows",
      description:
        "A button, a ghost button (hover it), a badge, a focus ring and an alert. Above them: which text colour was picked, and its contrast ratio.",
    },
  },
  {
    element: ".tints",
    popover: {
      title: "The tints on their own",
      description: "The checkerboard shows through, so you can see how see-through each one is.",
    },
  },
  {
    element: ".compare .card:first-child",
    info: { target: ".compare .card:first-child .card__title" },
    popover: {
      title: "CSS",
      description: "The code for your colour and tints. Copy it as a starting point.",
    },
  },
  {
    element: ".wild",
    info: { target: "#wild-title" },
    popover: {
      title: "In the wild",
      description:
        "Status colours from one variable each, labels in any colour people pick, and a card that takes on any brand's colour.",
    },
  },
  {
    element: ".compat",
    info: { target: "#compat-title" },
    popover: {
      title: "Browser support",
      description:
        "Both functions work in Chrome, Edge, Safari and Firefox (<code>alpha()</code> since September 2026).",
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

window.setupTour({ key: "colour-tour-done", steps: TOUR_STEPS });
window.setupInfoTips(TOUR_STEPS.filter((step) => step.info));
