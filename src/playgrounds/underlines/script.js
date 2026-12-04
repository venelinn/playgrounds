// Underlines playground. The script hands the settings to CSS (variables on .sample) and writes the CSS card.
// The underline itself is CSS (style.css). The "In the wild" examples run on their own CSS (examples/*.css + shared/wild.js).

const $ = (id) => document.getElementById(id);

const sample = $("sample");
const hint = $("hint");
const support = $("support");
const cssCode = $("css-code");
const copyButton = $("copy");
const skip = $("skip");
const grow = $("grow");

const fields = Object.fromEntries(
  ["start", "end", "thick", "offset", "hue"].map((k) => [k, { range: $(k), number: $(`${k}-number`) }]),
);
const read = (k) => Number(fields[k].range.value);
const num = (v) => String(Number(v.toFixed(2)));
const em = (v) => (v === 0 ? "0" : `${num(v)}em`);

// Firefox takes lengths but not percentages yet: "grow from the middle" (50%) then shows the full line.
const lengths = CSS.supports("text-decoration-inset", "1px");
const percentages = CSS.supports("text-decoration-inset", "50%");
support.hidden = lengths && percentages;
if (lengths && !percentages) {
  support.innerHTML =
    "Your browser takes lengths for <code>text-decoration-inset</code> but not percentages yet, so <strong>Grow from the middle</strong> (and the first example below) shows the full underline.";
}

function apply() {
  const start = read("start");
  const end = read("end");
  const vars = {
    "--start": em(start),
    "--end": em(end),
    "--thick": em(read("thick")),
    "--offset": em(read("offset")),
    "--hue": String(read("hue")),
    "--skip": skip.checked ? "auto" : "none",
  };
  for (const [k, v] of Object.entries(vars)) sample.style.setProperty(k, v);
  sample.dataset.grow = String(grow.checked);
  hint.textContent = grow.checked
    ? "Hover or tab to a link to grow its underline"
    : "The coloured line is the underline";

  const inset = start === end ? em(start) : `${em(start)} ${em(end)}`;
  const base = `.link {
  text-decoration: underline ${vars["--thick"]} hsl(${read("hue")} 85% 58%);
  text-underline-offset: ${vars["--offset"]};
  text-decoration-skip-ink: ${vars["--skip"]};`;

  cssCode.textContent = grow.checked
    ? `${base}
  /* 50% from each end: no line yet */
  text-decoration-inset: 50%;
}

.link:hover,
.link:focus-visible {
  text-decoration-inset: ${inset};
}

@media (prefers-reduced-motion: no-preference) {
  .link {
    transition: text-decoration-inset 0.35s ease-out;
  }
}`
    : `${base}
  /* start end: positive = shorter, negative = longer */
  text-decoration-inset: ${inset};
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

for (const input of [skip, grow]) input.addEventListener("change", apply);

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
      title: "Welcome to the Underlines Playground",
      description: "Underlines you can shorten, lengthen, move and animate, with plain CSS. About 30 seconds.",
    },
  },
  {
    element: ".group--length",
    info: { target: "#length-title" },
    popover: {
      title: "Length",
      description:
        "<code>text-decoration-inset</code> trims the underline at the start and the end. Above zero it gets shorter, below zero it runs past the letters.",
    },
  },
  {
    element: ".group--look",
    info: { target: "#look-title" },
    popover: {
      title: "Look",
      description:
        "Thickness, how far below the text it sits (below zero moves it up behind the letters), colour, and whether it breaks around letters like g and y. <strong>Grow from the middle</strong> animates it on hover.",
    },
  },
  {
    element: ".sample",
    info: { target: "#stage-title" },
    popover: {
      title: "Preview",
      description:
        "A big word and body text with links, so you can see each setting at both sizes, including a link that wraps.",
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
        "Nav links whose underline grows from the middle, a highlighter pen, and hashtags that touch. Each one runs on the CSS under it.",
    },
  },
  {
    element: ".compat",
    info: { target: "#compat-title" },
    popover: {
      title: "Browser support",
      description:
        "<code>text-decoration-inset</code> is in Chrome, Edge and Firefox, and coming in Safari. Without it the underline is just full length.",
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

window.setupTour({ key: "underlines-tour-done", steps: TOUR_STEPS });
window.setupInfoTips(TOUR_STEPS.filter((step) => step.info));
