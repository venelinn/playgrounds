// Folder Tabs playground. The script hands the settings to CSS (variables and data-* on .folder), writes the CSS
// card and draws the pixel view. The tabs themselves are CSS (style.css); switching them is tabs.js.

const $ = (id) => document.getElementById(id);

const folder = $("folder");
const cssCode = $("css-code");
const copyButton = $("copy");
const steps = { curve: $("step-curve"), ring: $("step-ring"), smooth: $("step-smooth"), first: $("step-first") };
const boxes = $("boxes");
const canvases = { hard: $("pixels-hard"), smooth: $("pixels-smooth") };

const fields = Object.fromEntries(["radius", "size"].map((k) => [k, { range: $(k), number: $(`${k}-number`) }]));
const read = (k) => Number(fields[k].range.value);

/* ---------- The gradient's stops (the same in the preview, the pixel view and the CSS card) ---------- */

// The four stops (see-through ends, ring starts, ring ends, tab colour starts), in px from the radius
const STOPS = {
  ringSmooth: [-1.2, -0.8, -0.2, 0.2],
  ringHard: [-1, -1, 0, 0],
  plainSmooth: [-0.2, 0.2, 0.2, 0.2],
  plainHard: [0, 0, 0, 0],
};
const stopsFor = (ring, smooth) => STOPS[`${ring ? "ring" : "plain"}${smooth ? "Smooth" : "Hard"}`];
const at = (offset) => (offset === 0 ? "var(--r)" : `calc(var(--r) ${offset < 0 ? "-" : "+"} ${Math.abs(offset)}px)`);

function gradientCss(ring, smooth) {
  const [a, b, c, d] = stopsFor(ring, smooth);
  return ring
    ? `transparent ${at(a)},
      var(--edge) ${at(b)} ${at(c)},
      var(--surface) ${at(d)}`
    : `transparent ${at(a)},
      var(--surface) ${at(b)}`;
}

/* ---------- CSS card ---------- */

function writeCss() {
  const on = Object.fromEntries(Object.entries(steps).map(([k, input]) => [k, input.checked]));
  const parts = [
    `.tabs {
  --r: ${read("radius")}px;
  --edge: #d5d9e2; /* the border */
  --surface: #ffffff; /* the tab and the panel */
}

[role="tablist"] {
  display: flex;
}

[role="tab"] {
  position: relative;
  padding: 8px 14px;
  border: 1px solid transparent;
  border-bottom: 0;
  border-radius: var(--r) var(--r) 0 0;
  background: none;
}

/* One pixel into the panel, over its border,\n   so the two read as one shape */
[aria-selected="true"] {
  padding-bottom: 9px;
  margin-bottom: -1px;
  border-color: var(--edge);
  background: var(--surface);
}

[role="tabpanel"] {
  border: 1px solid var(--edge);
  border-radius: var(--r);
  background: var(--surface);
}`,
  ];

  if (on.curve) {
    const notes = [
      "1. The curve: a box the size of the radius on\n   each side of the tab. One radial gradient\n   paints it: see-through inside a circle,\n   the tab's colour outside.",
      on.ring && "2. The border: a one-pixel ring in the\n   border colour, right on the circle.",
      on.smooth && "3. The pixels: each stop is softened by a\n   fifth of a pixel, so the curve is smooth.",
    ].filter(Boolean);
    parts.push(`/* ${notes.join("\n   ")} */
[aria-selected="true"] {
  &::before,
  &::after {
    content: "";
    position: absolute;
    bottom: 0;
    width: var(--r);
    height: var(--r);
    background: radial-gradient(
      circle at var(--x) 0,
      ${gradientCss(on.ring, on.smooth)}
    );
  }

  &::before { right: 100%; --x: 0%; }
  &::after { left: 100%; --x: 100%; }
}`);
  }

  if (on.first) {
    parts.push(`/* 4. The first tab: square off the panel's\n   corner${on.curve ? ", and drop that curve" : ""} */
.tabs:has(:first-child[aria-selected="true"]) {
  [role="tabpanel"] { border-top-left-radius: 0; }${on.curve ? `\n  [aria-selected="true"]::before { content: none; }` : ""}
}`);
  }

  cssCode.textContent = parts.join("\n\n");
}

/* ---------- Pixel view: the right-hand curve, one square per CSS pixel ---------- */

// A CSS colour (any syntax the page uses) as [r, g, b], read back from a 1×1 canvas
const probe = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
function rgb(cssColor) {
  probe.clearRect(0, 0, 1, 1);
  probe.fillStyle = cssColor;
  probe.fillRect(0, 0, 1, 1);
  return [...probe.getImageData(0, 0, 1, 1).data.slice(0, 3)];
}
function colourOf(variable) {
  const span = document.createElement("span");
  span.style.color = `var(${variable})`;
  folder.append(span);
  const value = getComputedStyle(span).color;
  span.remove();
  return rgb(value);
}
const mix = (from, to, t) => from.map((v, i) => Math.round(v + (to[i] - v) * t));
const css = ([r, g, b]) => `rgb(${r} ${g} ${b})`;

function drawPixels(canvas, smooth) {
  const r = read("radius");
  const ring = steps.ring.checked;
  const page = colourOf("--card"); // the stage behind the tabs
  const edge = colourOf("--edge");
  const surface = colourOf("--surface");
  const accent = colourOf("--accent");
  const ringColour = ring ? edge : surface;
  const [a, b, c, d] = stopsFor(ring, smooth).map((offset) => r + offset);

  // The gradient at a distance from the circle's centre, as the browser samples it: once, at the pixel's centre
  const gradient = (dist) => {
    if (dist <= a) return page;
    if (dist < b) return mix(page, ringColour, (dist - a) / (b - a));
    if (dist <= c) return ringColour;
    if (dist < d) return mix(ringColour, surface, (dist - c) / (d - c));
    return surface;
  };

  // x, y in the ::after box's pixels; two columns of tab on the left, two rows above, two past it on each side
  const pixel = (x, y) => {
    if (x === -2) return surface; // inside the tab
    if (x === -1) return y < r ? edge : surface; // the tab's side border
    if (x < r) {
      if (y < 0) return page;
      if (y < r) return gradient(Math.hypot(r - (x + 0.5), y + 0.5));
      return surface; // inside the panel
    }
    if (y < r - 1) return page;
    return y === r - 1 ? edge : surface; // the panel's top border
  };

  const n = r + 4;
  const dpr = window.devicePixelRatio || 1;
  const width = Math.round(canvas.clientWidth * dpr);
  canvas.width = width;
  canvas.height = width;
  const ctx = canvas.getContext("2d");
  const cell = width / n;
  const edgeAt = (i) => Math.round(i * cell);

  for (let row = 0; row < n; row++) {
    for (let col = 0; col < n; col++) {
      ctx.fillStyle = css(pixel(col - 2, row - 2));
      ctx.fillRect(edgeAt(col), edgeAt(row), edgeAt(col + 1) - edgeAt(col), edgeAt(row + 1) - edgeAt(row));
    }
  }

  // Faint grid between the pixels, once they're big enough to see
  if (cell > 6 * dpr) {
    ctx.strokeStyle = `rgb(${page.join(" ")} / 0.35)`;
    ctx.lineWidth = Math.max(1, dpr * 0.5);
    ctx.beginPath();
    for (let i = 1; i < n; i++) {
      ctx.moveTo(edgeAt(i), 0);
      ctx.lineTo(edgeAt(i), width);
      ctx.moveTo(0, edgeAt(i));
      ctx.lineTo(width, edgeAt(i));
    }
    ctx.stroke();
  }

  // The true circle (the middle of the ring)
  ctx.strokeStyle = css(accent);
  ctx.lineWidth = 1.5 * dpr;
  ctx.beginPath();
  ctx.arc((r + 2) * cell, 2 * cell, (ring ? r - 0.5 : r) * cell, Math.PI / 2, Math.PI);
  ctx.stroke();
}

function drawAll() {
  drawPixels(canvases.hard, false);
  drawPixels(canvases.smooth, true);
}

/* ---------- Apply ---------- */

function apply() {
  folder.style.setProperty("--r", `${read("radius")}px`);
  folder.style.setProperty("--size", `${read("size")}px`);
  for (const [k, input] of Object.entries(steps)) folder.dataset[k] = String(input.checked);
  folder.dataset.boxes = String(boxes.checked);
  // Without a curve there's nothing to soften or ring
  steps.ring.disabled = !steps.curve.checked;
  steps.smooth.disabled = !steps.curve.checked;
  writeCss();
  drawAll();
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

for (const input of [...Object.values(steps), boxes]) input.addEventListener("change", apply);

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

// Redraw the pixels when their size or the theme's colours change
new ResizeObserver(drawAll).observe(canvases.hard);
new MutationObserver(drawAll).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", drawAll);

apply();

/* ---------- Walkthrough + info icons ---------- */

const TOUR_STEPS = [
  {
    popover: {
      title: "Welcome to the Folder Tabs Playground",
      description:
        "Tabs that flow into their panel with a curve at each foot, in plain CSS. Four small steps make it work. About 30 seconds.",
    },
  },
  {
    element: ".group--shape",
    info: { target: "#shape-title" },
    popover: {
      title: "Shape",
      description:
        "How round the curves are (<code>--r</code>), and how big the text is, so you can see the curve up close.",
    },
  },
  {
    element: ".group--steps",
    info: { target: "#steps-title" },
    popover: {
      title: "The four steps",
      description:
        "The curve, the border ring, the smoothing and the first-tab fix. Switch one off to see what goes wrong without it. <strong>Show the boxes</strong> outlines the two little boxes and tints the see-through circle.",
    },
  },
  {
    element: ".folder",
    info: { target: "#stage-title" },
    popover: {
      title: "Preview",
      description: "Click a tab or use the arrow keys. Pick <strong>Post</strong> to see the first-tab fix.",
    },
  },
  {
    element: ".pixels",
    popover: {
      title: "One square per pixel",
      description:
        "The right-hand curve, blown up. With hard stops every pixel is one colour and the edge is a staircase; softening each stop by 0.2px blends the edge pixels.",
    },
  },
  {
    element: ".compare .card:first-child",
    info: { target: ".compare .card:first-child .card__title" },
    popover: {
      title: "CSS",
      description: "The code for your settings, step by step. Copy it as a starting point.",
    },
  },
  {
    element: ".wild",
    info: { target: "#wild-title" },
    popover: {
      title: "In the wild",
      description:
        "A comments card, browser tabs, a plan switcher, and a bar with too many tabs that scrolls. Each one runs on the code under it.",
    },
  },
  {
    element: ".compat",
    info: { target: "#compat-title" },
    popover: {
      title: "Browser support",
      description: "Gradients and <code>:has()</code> work in every current browser.",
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

window.setupTour({ key: "tabs-tour-done", steps: TOUR_STEPS });
window.setupInfoTips(TOUR_STEPS.filter((step) => step.info));
