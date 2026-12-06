// Spacing playground. The script hands the base unit and the three roles to CSS (on .space-demo), measures the
// real gaps in the demo and labels them like a design tool, and writes the CSS card. The spacing itself is CSS.

const $ = (id) => document.getElementById(id);

const demo = $("space-demo");
const layer = $("measures");
const roles = $("roles");
const rolesHint = $("roles-hint");
const snap = $("snap");
const trim = $("trim");
const grid = $("grid");
const gridSize = $("grid-size");
const summary = $("summary");
const cssCode = $("css-code");
const copyButton = $("copy");

// The steps of each scale. 4 is the 8px scale's half step, for icons and tight spots.
const SCALES = {
  8: [4, 8, 16, 24, 32, 48],
  4: [4, 8, 12, 16, 20, 24, 32, 40, 48],
};
const ROLES = ["tight", "default", "section"];
const TRIM_WORKS = CSS.supports("text-box", "trim-both cap alphabetic");

const checked = (name) => document.querySelector(`input[name="${name}"]:checked`);
const base = () => Number(checked("base").value);
const role = (name) => Number(checked(`role-${name}`).value);

/* ---------- Measuring ---------- */

// Text is measured to its letters, not its box: two empty probes, one cap high, sit on the baseline at the start
// and end of each [data-ink] element. The first one's top is where the capitals start, the last one's bottom is
// the baseline. Without text-box trim, the box is taller than that, and the eye sees the bigger gap.
for (const el of demo.querySelectorAll("[data-ink]")) {
  const probe = () => Object.assign(document.createElement("span"), { className: "ink-probe" });
  el.prepend(probe());
  el.append(probe());
}

function edges(el) {
  const r = el.getBoundingClientRect();
  const probes = el.querySelectorAll(":scope > .ink-probe");
  if (!probes.length) return r;
  return {
    left: r.left,
    right: r.right,
    top: probes[0].getBoundingClientRect().top,
    bottom: probes[1].getBoundingClientRect().bottom,
  };
}

function inner(el) {
  const r = el.getBoundingClientRect();
  const s = getComputedStyle(el);
  return {
    left: r.left + parseFloat(s.borderLeftWidth),
    right: r.right - parseFloat(s.borderRightWidth),
    top: r.top + parseFloat(s.borderTopWidth),
    bottom: r.bottom - parseFloat(s.borderBottomWidth),
  };
}

// [from, to, kind, where]. kind: "below" (to is under from), "right" (to is right of from),
// "top" / "bottom" (from is a box, to the first / last thing in it: its padding).
// where: how far along the gap the line sits, 0 = start, 1 = end. side: which side of the line the label goes;
// by default lines near the right edge (over 0.9) get it on their left, so it stays inside the card.
const MEASURES = [
  ["#booking", ".booking__title", "top", 0.98],
  [".booking__title", ".booking__sub", "below", 0.98],
  [".booking__sub", "#who-title", "below", 0.98],
  ["#who-title", "[for=demo-name]", "below", 0.98],
  ["[for=demo-name]", "#demo-name", "below", 0.3],
  ["#demo-name", "[for=demo-email]", "below", 0.98],
  ["#demo-email", "#when-title", "below", 0.98],
  ["#demo-out", "#demo-back", "right"],
  ["#demo-back", ".booking__cta", "below", 0.98],
  // the button's padding: at its left end, clear of the centred text even on phones
  [".booking__cta", ".booking__cta-text", "top", 0, "end"],
  [".booking__cta", ".booking__cta-text", "bottom", 0, "end"],
  ["#insights", ".insights__title", "top", 0.98],
  [".insights__sub", ".insights__tiles", "below", 0.98],
  [".insights__tile", ".insights__label", "top", 0.55],
  [".insights__label", ".insights__number", "below", 0.85],
  [".insights__tile", ".insights__tile + .insights__tile", "right"],
  [".insights__tiles", ".insights__chip", "below", 0.3],
].map(([from, to, kind, where = 0.5, side = where > 0.9 ? "start" : "end"]) => {
  const el = document.createElement("span");
  el.className = "measure";
  el.dataset.side = side;
  el.append(Object.assign(document.createElement("span"), { className: "measure__label" }));
  layer.append(el);
  return { from: demo.querySelector(from), to: demo.querySelector(to), kind, where, el };
});

function measure() {
  const origin = demo.getBoundingClientRect();
  const scale = SCALES[base()];
  let onScale = 0;
  for (const m of MEASURES) {
    const from = ["top", "bottom"].includes(m.kind) ? inner(m.from) : edges(m.from);
    const to = edges(m.to);
    let x;
    let y;
    let size;
    if (m.kind === "right") {
      size = to.left - from.right;
      x = from.right;
      y = (Math.max(from.top, to.top) + Math.min(from.bottom, to.bottom)) / 2;
    } else {
      const left = Math.max(from.left, to.left);
      const right = Math.min(from.right, to.right);
      x = left + (right - left) * m.where;
      y = m.kind === "below" ? from.bottom : m.kind === "top" ? from.top : to.bottom;
      size = m.kind === "below" ? to.top - from.bottom : m.kind === "top" ? to.top - from.top : from.bottom - to.bottom;
    }
    const px = Math.round(size);
    const ok = scale.includes(px) && Math.abs(size - px) < 0.5;
    if (ok) onScale++;
    m.el.hidden = size < 0.5;
    m.el.dataset.axis = m.kind === "right" ? "x" : "y";
    m.el.dataset.ok = String(ok);
    m.el.style.setProperty("--x", `${x - origin.left}px`);
    m.el.style.setProperty("--y", `${y - origin.top}px`);
    m.el.style.setProperty("--size", `${size}px`);
    m.el.firstChild.textContent = px;
  }
  const trimNote = trim.checked && !TRIM_WORKS ? " · your browser can't trim text yet" : "";
  summary.innerHTML = `<strong>${onScale}</strong> of ${MEASURES.length} gaps on the scale${trimNote}`;
}

/* ---------- The CSS card ---------- */

// 16 with an 8px base → calc(var(--base) * 2)
function token(value, b) {
  if (value === b) return "var(--base)";
  return value < b ? `calc(var(--base) / ${b / value})` : `calc(var(--base) * ${value / b})`;
}

const TRIM_CSS = `/* no extra space above the capitals or below the baseline,
   so the padding looks as big as it is (Chrome, Edge, Safari;
   other browsers skip it and keep the font's usual space) */
h3, h4, p, label, .button__text {
  text-box: trim-both cap alphabetic;
}`;
const NO_TRIM_CSS = `/* text-box trim is off: the text keeps the space the font
   adds above and below it, so the gaps look bigger than they are */`;

function code(b) {
  if (!snap.checked) {
    return `/* No system: every gap typed by hand, each a different guess */
.card {
  display: grid;
  gap: 19px;
  padding: 22px;
}

.card__head {
  display: grid;
  gap: 5px;
}

.group {
  display: grid;
  gap: 13px;
}

.row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
}

.field {
  display: grid;
  gap: 7px;
}

.button {
  padding: 13px;
}

${trim.checked ? TRIM_CSS : NO_TRIM_CSS}`;
  }
  const [tight, def, section] = ROLES.map(role);
  const pad = Math.ceil((def * 1.5) / b) * b;
  return `/* One base unit, three named gaps */
:root {
  --base: ${b}px;
  --space-tight: ${token(tight, b)}; /* ${tight}px: inside a group */
  --space-default: ${token(def, b)}; /* ${def}px: between fields */
  --space-section: ${token(section, b)}; /* ${section}px: between groups */
}

/* gap on the parent: the children have no margins */
.card {
  display: grid;
  gap: var(--space-section);
  /* 1.5 × default, rounded up onto the grid: ${pad}px */
  padding: round(up, var(--space-default) * 1.5, var(--base));
}

.group,
.row {
  display: grid;
  gap: var(--space-default);
}

.row {
  grid-template-columns: 1fr 1fr;
}

.card__head,
.field {
  display: grid;
  gap: var(--space-tight);
}

.button {
  padding: var(--space-default);
}

${trim.checked ? TRIM_CSS : NO_TRIM_CSS}`;
}

/* ---------- Apply ---------- */

function apply() {
  const b = base();
  const scale = SCALES[b];

  // Show only the steps of this scale; a role on a step that just left moves to the nearest one
  for (const step of roles.querySelectorAll(".role__step")) step.hidden = !scale.includes(Number(step.dataset.step));
  for (const name of ROLES) {
    const value = role(name);
    if (scale.includes(value)) continue;
    const nearest = scale.reduce((best, s) => (Math.abs(s - value) <= Math.abs(best - value) ? s : best));
    document.querySelector(`input[name="role-${name}"][value="${nearest}"]`).checked = true;
  }

  demo.style.setProperty("--base", `${b}px`);
  for (const name of ROLES) demo.style.setProperty(`--space-${name}`, `${role(name)}px`);
  demo.dataset.snap = String(snap.checked);
  demo.dataset.trim = String(trim.checked);
  demo.dataset.grid = String(grid.checked);
  roles.disabled = !snap.checked;
  rolesHint.textContent = snap.checked ? "pick each from the scale" : "turn on Snap to the scale to use them";
  gridSize.textContent = `${b}px`;

  cssCode.textContent = code(b);
  measure();
}

for (const input of document.querySelectorAll("#settings input")) input.addEventListener("change", apply);

new ResizeObserver(measure).observe(demo);
document.fonts?.ready.then(measure);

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
      title: "Welcome to the Spacing Playground",
      description: "Three named gaps on an 8px scale, and how CSS keeps them. About 30 seconds.",
    },
  },
  {
    element: ".group--scale",
    info: { target: "#scale-title" },
    popover: {
      title: "Scale",
      description:
        "Every gap is a step of the base unit: 8px for most screens, 4px when you need finer steps. Turn off <strong>Snap to the scale</strong> to see the odd gaps people guess when there's no system.",
    },
  },
  {
    element: ".group--check",
    info: { target: "#check-title" },
    popover: {
      title: "Check it",
      description:
        "<strong>Trim the text box</strong> removes the space a font adds above and below letters, so padding looks as big as it is. <strong>Show the grid</strong> draws the 8px grid and the text boxes, like a design tool.",
    },
  },
  {
    element: ".group--roles",
    info: { target: "#roles-title" },
    popover: {
      title: "Three gaps",
      description:
        "Tight inside a group, default between fields, section between groups. Pick each from the scale: the cards and the CSS follow.",
    },
  },
  {
    element: ".space-demo",
    info: { target: "#stage-title" },
    popover: {
      title: "Measured like a design tool",
      description:
        "Every label is a real gap on the page, measured to the letters: green when it's on the scale, red when it isn't.",
    },
  },
  {
    element: ".compare .card:first-child",
    info: { target: ".compare .card:first-child .card__title" },
    popover: {
      title: "CSS",
      description:
        "Your tokens, <code>gap</code> instead of margins, <code>round()</code> and the text trim. Copy it as a start.",
    },
  },
  {
    element: ".wild",
    info: { target: "#wild-title" },
    popover: {
      title: "In the wild",
      description: "Stats, a form, a chat list and a settings screen, all on the same three gaps.",
    },
  },
  {
    element: ".compat",
    info: { target: "#compat-title" },
    popover: {
      title: "Browser support",
      description:
        "<code>gap</code> and <code>round()</code> work everywhere. Text trim is in Chrome, Edge and Safari; Firefox keeps the usual space, nothing breaks.",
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

window.setupTour({ key: "spacing-tour-done", steps: TOUR_STEPS });
window.setupInfoTips(TOUR_STEPS.filter((step) => step.info));
