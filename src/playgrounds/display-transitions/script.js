// Display Transitions playground. The script writes the CSS for the chosen element, motion and pieces, puts it
// on the page (so the preview runs on exactly the code in the card), says what you'll see with those pieces in
// this browser, and shows the element's display and opacity while it opens and closes.

const $ = (id) => document.getElementById(id);

const live = document.head.appendChild(document.createElement("style"));
const cssCode = $("css-code");
const copyButton = $("copy");
const checksList = $("checks");
const readout = $("readout");
const note = $("pieces-note");
const openButton = $("open");
const enter = $("enter");
const exit = $("exit");
const radios = (name) => [...document.querySelectorAll(`input[name="${name}"]`)];
const fields = Object.fromEntries(["duration", "distance"].map((k) => [k, { range: $(k), number: $(`${k}-number`) }]));
const pieces = Object.fromEntries(["discrete", "starting", "overlay", "backdrop"].map((k) => [k, $(`piece-${k}`)]));

// What this browser can do (Firefox knows allow-discrete but can't transition display yet)
const support = {
  display: (() => {
    const box = document.createElement("div");
    box.style.cssText = "position: absolute; transition: display 10s allow-discrete";
    document.body.append(box);
    getComputedStyle(box).display;
    box.style.display = "none";
    const ok = getComputedStyle(box).display !== "none";
    box.remove();
    return ok;
  })(),
  overlay: CSS.supports("overlay: auto"),
  starting: "CSSStartingStyleRule" in window,
};
const calm = matchMedia("(prefers-reduced-motion: reduce)");

// The three elements. open: where it rests; closed: where it goes out to. top: in the top layer.
const TARGETS = {
  dialog: {
    el: $("demo-dialog"),
    base: ".modal",
    open: ".modal[open]",
    closed: ".modal",
    top: true,
    backdrop: true,
  },
  popover: {
    el: $("demo-popover"),
    base: ".share",
    open: ".share:popover-open",
    closed: ".share",
    top: true,
  },
  hidden: {
    el: $("demo-notice"),
    base: ".notice",
    open: ".notice:not([hidden])",
    closed: ".notice[hidden]",
    // [hidden] is only the browser's display: none, so your own display: flex beats it
    closedDisplay: true,
  },
};

const MOVES = {
  fade: { in: "fading in", out: "fading out" },
  down: { in: "from above", out: "downwards" },
  up: { in: "from below", out: "upwards" },
  zoom: { in: "growing", out: "shrinking" },
};

/* ---------- Settings ---------- */

function read() {
  const target = radios("target").find((r) => r.checked).value;
  return {
    target,
    t: TARGETS[target],
    enter: enter.value,
    exit: exit.value,
    duration: Number(fields.duration.range.value),
    distance: Number(fields.distance.range.value),
    discrete: pieces.discrete.checked,
    starting: pieces.starting.checked,
    overlay: pieces.overlay.checked,
    backdrop: pieces.backdrop.checked,
  };
}

// A state's values: opacity, plus translate and scale only when one of the two moves uses them
function values(move, s, side) {
  const slides = [s.enter, s.exit].some((m) => m === "down" || m === "up");
  const zooms = s.enter === "zoom" || s.exit === "zoom";
  const sign = { down: side === "in" ? -1 : 1, up: side === "in" ? 1 : -1 }[move];
  const out = { opacity: move === "rest" ? 1 : 0 };
  if (slides) out.translate = sign ? `0 ${sign * s.distance}px` : "0 0";
  if (zooms) out.scale = move === "zoom" ? 0.9 : 1;
  return out;
}

/* ---------- The CSS ---------- */

function css(s) {
  const { t } = s;
  const pad = (n) => "  ".repeat(n);
  const decls = (obj, n) => Object.entries(obj).map(([k, v]) => `${pad(n)}${k}: ${v};`);
  const rest = values("rest", s);
  const props = [...Object.keys(rest), "display", ...(t.top && s.overlay ? ["overlay"] : [])];
  const transition = (list, n) => [
    `${pad(n)}transition-property: ${list.join(", ")};`,
    `${pad(n)}transition-duration: ${s.duration}ms;`,
    ...(s.discrete ? [`${pad(n)}transition-behavior: allow-discrete;`] : []),
  ];
  const out = [];

  if (t.closed === t.base) {
    out.push(
      `  /* closed: where it goes on the way out (${MOVES[s.exit].out}) */`,
      `  ${t.base} {`,
      ...decls(values(s.exit, s, "out"), 2),
      ...transition(props, 2),
      "  }",
      "",
      "  /* open: where it rests */",
      `  ${t.open} {`,
      ...decls(rest, 2),
      "  }",
    );
  } else {
    out.push(
      `  ${t.base} {`,
      ...transition(props, 2),
      "  }",
      "",
      `  /* closed: where it goes on the way out (${MOVES[s.exit].out}) */`,
      `  ${t.closed} {`,
      ...(t.closedDisplay ? ["    display: none; /* or your own display wins over [hidden] */"] : []),
      ...decls(values(s.exit, s, "out"), 2),
      "  }",
    );
  }

  if (s.starting) {
    out.push(
      "",
      `  /* the way in: where it starts from (${MOVES[s.enter].in}). After the open rule, or that one wins */`,
      "  @starting-style {",
      `    ${t.open} {`,
      ...decls(values(s.enter, s, "in"), 3),
      "    }",
      "  }",
    );
  }

  if (t.backdrop && s.backdrop) {
    const bd = (sel) => sel.replace(/(\[open\])?$/, "$1::backdrop");
    out.push(
      "",
      "  /* the dim behind it: its own transition, and its own way in */",
      `  ${bd(t.base)} {`,
      "    opacity: 0;",
      ...transition(["opacity", "display", ...(s.overlay ? ["overlay"] : [])], 2),
      "  }",
      "",
      `  ${bd(t.open)} {`,
      "    opacity: 1;",
      "  }",
      ...(s.starting ? ["", "  @starting-style {", `    ${bd(t.open)} {`, "      opacity: 0;", "    }", "  }"] : []),
    );
  }

  return `@media (prefers-reduced-motion: no-preference) {\n${out.join("\n")}\n}`;
}

/* ---------- What you'll see ---------- */

function checks(s) {
  const { t } = s;
  const list = [];
  list.push(s.starting ? ["true", `✓ Comes in ${MOVES[s.enter].in}`] : ["false", "✗ Snaps in: nothing to start from"]);
  if (!s.discrete) list.push(["false", "✗ Snaps out: display flips to none at once"]);
  else if (!support.display) list.push(["false", "✗ Snaps out: this browser can't transition display yet"]);
  // Safari can transition display, but without overlay a dialog or popover leaves the top layer, and goes, at once
  else if (t.top && !support.overlay) list.push(["false", "✗ Snaps out: this browser has no overlay yet"]);
  else list.push(["true", `✓ Goes out ${MOVES[s.exit].out}`]);

  if (t.top) {
    if (!s.discrete) list.push(["false", "✗ Leaves the top layer at once"]);
    else if (!s.overlay) list.push(["false", "✗ Leaves the top layer at once: it drops behind the page"]);
    else if (!support.overlay) list.push(["note", "overlay: Chrome & Edge only"]);
    else if (support.display) list.push(["true", "✓ Stays on top until it's gone"]);
  }

  if (t.backdrop) {
    const fadesIn = s.backdrop && s.starting;
    const fadesOut = s.backdrop && s.discrete && s.overlay && support.overlay && support.display;
    const text = fadesIn
      ? fadesOut
        ? "✓ Backdrop fades in and out"
        : "✗ Backdrop fades in, vanishes on close"
      : fadesOut
        ? "✗ Backdrop pops in, fades out"
        : "✗ Backdrop pops in and out";
    list.push([String(fadesIn && fadesOut), text]);
  }

  return list.map(([ok, text]) => {
    const li = document.createElement("li");
    li.className = "check";
    li.dataset.ok = ok;
    li.textContent = text;
    return li;
  });
}

function explain(s) {
  const lines = [];
  if (calm.matches) lines.push("Your system asks for less motion, so the preview opens and closes without moving.");
  if (!support.display)
    lines.push("Your browser can't transition display yet, so the way out snaps whatever you switch on.");
  else if (s.t.top && !support.overlay)
    lines.push(
      "Your browser has no overlay yet, so a dialog or popover snaps out. Try hidden: that one fades out here.",
    );
  if (!s.t.top) lines.push("A hidden element isn't in the top layer: overlay and ::backdrop don't apply.");
  else if (!s.t.backdrop) lines.push("A popover has no backdrop, so that switch does nothing here.");
  if (s.t.top && s.overlay && !s.discrete) lines.push("overlay is discrete too: it needs allow-discrete to wait.");
  note.textContent = lines.join(" ");
  note.hidden = !lines.length;
  for (const label of document.querySelectorAll(".piece")) {
    const id = label.dataset.piece;
    const applies = (id !== "overlay" || s.t.top) && (id !== "backdrop" || s.t.backdrop);
    label.dataset.applies = String(applies);
  }
}

/* ---------- Open, close, and the live readout ---------- */

const isOpen = (el) =>
  el.matches("dialog") ? el.open : el.matches("[popover]") ? el.matches(":popover-open") : !el.hidden;

let frame = 0;
let until = 0;

function show(el) {
  const cs = getComputedStyle(el);
  const top = el.matches("dialog, [popover]");
  const parts = [`display: ${cs.display}`, `opacity: ${Number(cs.opacity).toFixed(2)}`];
  if (cs.translate !== "none") parts.push(`translate: ${cs.translate}`);
  if (cs.scale !== "none") parts.push(`scale: ${Number(cs.scale).toFixed(2)}`);
  if (top && "overlay" in cs) parts.push(`overlay: ${cs.overlay}`);
  return parts.join(" · ");
}

function watch(state) {
  const { t, duration } = read();
  cancelAnimationFrame(frame);
  until = performance.now() + duration + 200;
  const tick = (now) => {
    const done = now > until;
    const label = done ? (isOpen(t.el) ? "Open" : "Closed") : state;
    readout.textContent = `${label} · ${show(t.el)}`;
    readout.dataset.state = done ? "idle" : "moving";
    if (!done) frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);
}

// The button opens the chosen element. The popover opens with popovertarget (so a second click closes it)
function wireButton(s) {
  if (s.target === "popover") openButton.setAttribute("popovertarget", "demo-popover");
  else openButton.removeAttribute("popovertarget");
  if (s.target === "dialog") {
    openButton.setAttribute("aria-haspopup", "dialog");
    openButton.removeAttribute("aria-expanded");
  } else {
    openButton.removeAttribute("aria-haspopup");
    openButton.setAttribute("aria-expanded", String(isOpen(s.t.el)));
  }
}

openButton.addEventListener("click", () => {
  const { target, t } = read();
  if (target === "dialog") t.el.showModal();
  if (target === "hidden") {
    t.el.hidden = !t.el.hidden;
    openButton.setAttribute("aria-expanded", String(!t.el.hidden));
    watch(t.el.hidden ? "Closing" : "Opening");
  }
});

const dialog = TARGETS.dialog.el;
const popover = TARGETS.popover.el;
const notice = TARGETS.hidden.el;
dialog.addEventListener("close", () => watch("Closing"));
// showModal() doesn't fire an event; this one runs as it opens
new MutationObserver(() => dialog.open && watch("Opening")).observe(dialog, { attributeFilter: ["open"] });
popover.addEventListener("toggle", (event) => {
  openButton.setAttribute("aria-expanded", String(event.newState === "open"));
  watch(event.newState === "open" ? "Opening" : "Closing");
});
popover.querySelector("[data-close]").addEventListener("click", () => popover.hidePopover());
notice.querySelector("[data-close]").addEventListener("click", () => {
  notice.hidden = true;
  openButton.setAttribute("aria-expanded", "false");
  watch("Closing");
});
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close(); // a click on the backdrop
});

/* ---------- Apply ---------- */

// Switching element closes the old one, so each starts closed
function closeAll() {
  if (dialog.open) dialog.close();
  if (popover.matches(":popover-open")) popover.hidePopover();
  notice.hidden = true;
}

function apply() {
  const s = read();
  const code = css(s);
  live.textContent = code;
  cssCode.textContent = code;
  checksList.replaceChildren(...checks(s));
  explain(s);
  wireButton(s);
  if (!readout.dataset.state || readout.dataset.state === "idle") {
    readout.textContent = `${isOpen(s.t.el) ? "Open" : "Closed"} · ${show(s.t.el)}`;
    readout.dataset.state = "idle";
  }
}

for (const radio of radios("target")) {
  radio.addEventListener("change", () => {
    closeAll();
    readout.dataset.state = "idle";
    apply();
  });
}
for (const box of Object.values(pieces)) box.addEventListener("change", apply);
for (const select of [enter, exit]) select.addEventListener("change", apply);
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
calm.addEventListener("change", apply);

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
      title: "Welcome to the Display Transitions Playground",
      description:
        "Fade and slide things in and out of <code>display: none</code>. Three lines of CSS do it; switch each one off to see what it's for. About 30 seconds.",
    },
  },
  {
    element: ".group--motion",
    info: { target: "#motion-title" },
    popover: {
      title: "Element and motion",
      description:
        "Pick a <strong>dialog</strong>, a <strong>popover</strong> or a <strong>hidden</strong> element, how it comes in and goes out (they can differ), and how long it takes.",
    },
  },
  {
    element: ".group--pieces",
    info: { target: "#pieces-title" },
    popover: {
      title: "The pieces",
      description:
        "Each switch is one part of the CSS. Turn one off and open the preview again: the list above the preview says what goes wrong.",
    },
  },
  {
    element: "#demo",
    info: { target: "#stage-title" },
    popover: {
      title: "Preview",
      description:
        "Open it, then close it. The line at the bottom shows its <code>display</code> and <code>opacity</code> as it moves: on the way out, display stays until the fade ends.",
    },
  },
  {
    element: ".compare .card:first-child",
    info: { target: ".compare .card:first-child .card__title" },
    popover: {
      title: "CSS",
      description: "The code for the current settings. The preview runs on exactly this. Copy it.",
    },
  },
  {
    element: ".wild",
    info: { target: "#wild-title" },
    popover: {
      title: "In the wild",
      description: "A sign-up dialog, a toast and a banner that folds away. Each one shows its markup and CSS.",
    },
  },
  {
    element: ".compat",
    info: { target: "#compat-title" },
    popover: {
      title: "Browser support",
      description:
        "Chrome and Edge do it all. Safari has no <code>overlay</code>, so dialogs and popovers snap out there, and Firefox snaps everything out. Every browser fades in, and nothing breaks.",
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

window.setupTour({ key: "display-transitions-tour-done", steps: TOUR_STEPS });
window.setupInfoTips(TOUR_STEPS.filter((step) => step.info));
