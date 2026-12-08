// Nested Corners playground. The script hands the settings to CSS (variables on .nests), works out the gap on
// the side and across the corner for both boxes, and writes the checks, the sums and the CSS card. The boxes and
// their inner corners are CSS (style.css).

const $ = (id) => document.getElementById(id);

const nests = $("nests");
const cssCode = $("css-code");
const copyButton = $("copy");
const rings = $("rings");
const presets = [...document.querySelectorAll('input[name="preset"]')];

const fields = Object.fromEntries(
  ["radius", "padding", "border", "own", "zoom"].map((k) => [k, { range: $(k), number: $(`${k}-number`) }]),
);
const read = (k) => Number(fields[k].range.value);

/* ---------- The geometry ---------- */

// How far a corner's curve sits in from the corner, along the diagonal, per px of radius
const K = 1 - Math.SQRT1_2;
const round = (n) => Math.round(n * 10) / 10;

// The inner corner each box gets
const innerRadius = (mode, { radius, padding, border, own }) =>
  mode === "same" ? radius : Math.max(own, radius - padding - border, 0);

// The gap across the corner, on the diagonal: from the outer box's inside curve to the inner box's curve.
// Both curves sit K × radius in from their corner; the inner corner starts padding further in.
// With the same centre (inner = outer − border − padding) it comes out at exactly the padding.
function cornerGap(inner, { radius, padding, border }) {
  const outer = Math.max(0, radius - border); // the outer box's inside edge
  return { gap: Math.SQRT2 * (padding + (inner - outer) * K), t: outer * K };
}

/* ---------- Checks and sums ---------- */

function describe(mode, s) {
  const inner = innerRadius(mode, s);
  const { gap, t } = cornerGap(inner, s);
  const formula = s.radius - s.padding - s.border;
  const even = Math.abs(gap - s.padding) < 0.05;
  const checks = [];
  let ok = even ? "true" : "false";

  if (s.radius === 0) {
    ok = "true";
    checks.push(["true", "✓ Square corners: nothing to match"]);
  } else if (mode === "same") {
    checks.push(
      even
        ? ["true", "✓ No padding: nothing to swell"]
        : ["false", `✗ The gap swells: ${round(gap)}px at the corner, ${s.padding}px on the side`],
    );
  } else if (s.own > 0 && formula < s.own) {
    ok = "note";
    checks.push(
      formula <= 0
        ? ["note", `Formula runs out (${formula}px): keeps its own ${s.own}px`]
        : ["note", `Keeps its own ${s.own}px (the formula gives ${formula}px)`],
    );
  } else if (formula <= 0 && s.radius > 0) {
    ok = "note";
    checks.push(["note", `Formula runs out (${formula}px): square corners. Try Own radius`]);
  } else {
    checks.push(["true", `✓ Even: ${s.padding}px all the way round`]);
  }

  const sum =
    mode === "same"
      ? `inner <b>${inner}</b> = outer <b>${s.radius}</b>`
      : `inner <b>${inner}</b> = ${s.own > 0 ? `max(${s.own}, ` : ""}${s.radius} − ${s.padding} − ${s.border}${s.own > 0 ? ")" : ""}`;

  return { checks, ok, sum, gap, t };
}

/* ---------- CSS card ---------- */

function writeCss(s) {
  const formula = "calc(var(--radius) - var(--padding) - var(--border))";
  const inner = s.own > 0 ? `max(${s.own}px, ${formula})` : formula;
  cssCode.textContent = `.box {
  --radius: ${s.radius}px;
  --padding: ${s.padding}px;
  --border: ${s.border}px;

  padding: var(--padding);
  border: var(--border) solid #d5d9e2;
  border-radius: var(--radius);
}

/* The same centre as the outer corner, so the
   gap is even all the way round${
     s.own > 0
       ? `. Never below
   its own ${s.own}px, for when the formula runs out`
       : ""
   } */
.box > * {
  border-radius: ${inner};
}`;
}

/* ---------- Apply ---------- */

function apply() {
  const s = Object.fromEntries(["radius", "padding", "border", "own"].map((k) => [k, read(k)]));
  for (const k of ["radius", "padding", "border", "own"]) nests.style.setProperty(`--${k}`, `${s[k]}px`);
  nests.style.setProperty("--zoom", String(read("zoom")));
  nests.dataset.rings = String(rings.checked);

  for (const demo of nests.querySelectorAll(".nest-demo")) {
    const { checks, ok, sum, gap, t } = describe(demo.dataset.mode, s);
    const nest = demo.querySelector(".nest");
    demo.dataset.ok = ok;
    nest.style.setProperty("--gap", `${Math.max(0, gap)}px`);
    nest.style.setProperty("--t", `${t}px`);
    demo.querySelector(".nest__label--side").textContent = `${s.padding}px`;
    demo.querySelector(".nest__label--corner").textContent = `${round(gap)}px`;
    demo.querySelector(".nest-demo__sum").innerHTML = sum;
    demo.querySelector(".nest-demo__checks").replaceChildren(
      ...checks.map(([checkOk, text]) => {
        const li = document.createElement("li");
        li.className = "check";
        li.dataset.ok = checkOk;
        li.textContent = text;
        return li;
      }),
    );
  }
  writeCss(s);
}

/* ---------- Controls ---------- */

const setValue = (k, v) => {
  fields[k].range.value = String(v);
  fields[k].number.value = String(v);
};

for (const [k, { range, number }] of Object.entries(fields)) {
  // Moving a box setting by hand leaves the presets (not when Reset moves it: its events aren't trusted)
  const leavePreset = (event) => {
    if (event.isTrusted && k !== "zoom") for (const p of presets) p.checked = false;
  };
  range.addEventListener("input", (event) => {
    number.value = range.value;
    leavePreset(event);
    apply();
  });
  number.addEventListener("input", (event) => {
    const v = Number(number.value);
    if (number.value === "" || !Number.isFinite(v)) return;
    range.value = String(Math.min(Math.max(v, Number(range.min)), Number(range.max)));
    leavePreset(event);
    apply();
  });
  number.addEventListener("change", () => {
    number.value = range.value;
  });
}

for (const preset of presets) {
  preset.addEventListener("change", () => {
    if (!preset.checked) return;
    const [radius, padding, border, own] = preset.dataset.values.split(" ").map(Number);
    for (const [k, v] of Object.entries({ radius, padding, border, own })) setValue(k, v);
    apply();
  });
}

rings.addEventListener("change", apply);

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
      title: "Welcome to the Nested Corners Playground",
      description:
        "A rounded box inside a rounded box, and the one subtraction that keeps the gap between them even. About 30 seconds.",
    },
  },
  {
    element: ".group--outer",
    info: { target: "#outer-title" },
    popover: {
      title: "Outer box",
      description: "Its corner radius, the padding inside it and its border. Both boxes on the stage use them.",
    },
  },
  {
    element: ".group--inner",
    info: { target: "#inner-title" },
    popover: {
      title: "Inner box",
      description:
        "<strong>Own radius</strong> is the least the inner corner gets, for when the formula runs out. <strong>Zoom</strong> brings the corner closer.",
    },
  },
  {
    element: ".group--presets",
    info: { target: "#presets-title" },
    popover: {
      title: "Try",
      description:
        "A roomy card, a tight popover with a border, and a dialog, where the formula gives 0 and the controls keep their own corners.",
    },
  },
  {
    element: ".nests",
    info: { target: "#stage-title" },
    popover: {
      title: "Same vs matched",
      description:
        "Left: the same radius inside and out, so the gap swells at the corner. Right: outer − padding − border, so both curves share one centre (the dots meet) and the gap is even.",
    },
  },
  {
    element: ".compare .card:first-child",
    info: { target: ".compare .card:first-child .card__title" },
    popover: {
      title: "CSS",
      description: "Three variables on the box; every child works out its own corner from them. Copy it.",
    },
  },
  {
    element: ".wild",
    info: { target: "#wild-title" },
    popover: {
      title: "In the wild",
      description: "A popover menu, a photo card and a dialog. Each one runs on the CSS under it.",
    },
  },
  {
    element: ".compat",
    info: { target: "#compat-title" },
    popover: {
      title: "Browser support",
      description: "<code>calc()</code> and <code>max()</code> work in every current browser.",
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

window.setupTour({ key: "nested-corners-tour-done", steps: TOUR_STEPS });
window.setupInfoTips(TOUR_STEPS.filter((step) => step.info));
