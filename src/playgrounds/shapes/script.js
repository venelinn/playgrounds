// Shapes playground. The script hands the settings to CSS (--radius, --shape, --k on .corners; --tip, --wave
// on .paths) and writes the summary and the CSS card. The shapes themselves are CSS (style.css).
// The "In the wild" examples run on their own CSS (examples/*.css + shared/wild.js).

const $ = (id) => document.getElementById(id);

const corners = $("corners-demo");
const paths = $("paths-demo");
const formula = $("corners-formula");
const summary = $("corners-summary");
const label = $("corners-label");
const cssCode = $("css-code");
const copyButton = $("copy");

const fields = Object.fromEntries(
  ["radius", "k", "tip", "wave"].map((k) => [k, { range: $(k), number: $(`${k}-number`) }]),
);
const read = (k) => Number(fields[k].range.value);
const keyword = () => document.querySelector('input[name="corner"]:checked').value;

function apply() {
  const radius = read("radius");
  const k = read("k");
  const tip = read("tip");
  const wave = read("wave");
  const shape = keyword() === "superellipse" ? `superellipse(${k})` : keyword();

  corners.style.setProperty("--radius", `${radius}px`);
  corners.style.setProperty("--shape", shape);
  corners.style.setProperty("--k", String(k));
  paths.style.setProperty("--tip", `${tip}px`);
  paths.style.setProperty("--wave", `${wave}px`);

  formula.textContent = `corner-shape: ${shape}`;
  label.textContent = shape;
  summary.textContent = radius ? `border-radius: ${radius}px` : "border-radius: 0 (corner-shape has nothing to shape)";

  cssCode.textContent = `/* corner-shape changes the kind of corner border-radius draws */
.box {
  border-radius: ${radius}px; /* needed: no radius, no corner */
  corner-shape: ${shape};
}

/* shape(): % stretches with the box, px stays put */
.arrow {
  clip-path: shape(
    from 0 0,
    hline to calc(100% - ${tip}px), /* the tip is always ${tip}px */
    line to 100% 50%,
    line to calc(100% - ${tip}px) 100%,
    hline to 0,
    close
  );
}

.wave {
  clip-path: shape(
    from 0 0,
    hline to 100%,
    vline to calc(100% - ${wave}px),
    curve to 0 calc(100% - ${wave}px) with 50% calc(100% + ${wave}px),
    close
  );
}`;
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

for (const input of document.querySelectorAll('input[name="corner"]')) input.addEventListener("change", apply);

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
      title: "Welcome to the Shapes Playground",
      description:
        "New corners with <code>corner-shape</code>, and stretchy clip-paths with <code>shape()</code>. About 30 seconds.",
    },
  },
  {
    element: ".group--corners",
    info: { target: "#corners-title" },
    popover: {
      title: "Corners",
      description:
        "Pick a kind of corner and a radius. <code>superellipse()</code> takes a number: 1 is round, 2 a squircle, 0 a bevel, below 0 the corner scoops in.",
    },
  },
  {
    element: ".corners",
    info: { target: "#corners-stage-title" },
    popover: {
      title: "Every keyword",
      description:
        "The big shape is your pick, the small ones show every keyword with the same radius. The border follows the corner, which a clip-path can't do.",
    },
  },
  {
    element: ".group--paths",
    info: { target: "#paths-title" },
    popover: {
      title: "shape()",
      description: "The arrow's tip and the wave's depth, in pixels. The rest of each shape is in %, so it stretches.",
    },
  },
  {
    element: ".frame--paths",
    info: { target: "#paths-stage-title" },
    popover: {
      title: "Paths that stretch",
      description: "Drag the corner: the arrow gets longer but its tip keeps its size, and the wave keeps its depth.",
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
        "A ticket with scooped corners, cut-corner buttons that round off on hover, and a hero section with a wavy edge. Each one runs on the CSS under it.",
    },
  },
  {
    element: ".compat",
    info: { target: "#compat-title" },
    popover: {
      title: "Browser support",
      description:
        "<code>shape()</code> works everywhere. <code>corner-shape</code> isn't in Firefox yet: there the corners are simply round.",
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

window.setupTour({ key: "shapes-tour-done", steps: TOUR_STEPS });
window.setupInfoTips(TOUR_STEPS.filter((step) => step.info));
