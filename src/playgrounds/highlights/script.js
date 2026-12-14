// Highlights playground. Finds the text in the stage, registers two highlights (every match, and the current one)
// and writes their CSS into <style id="live-css"> and the CSS card (same text), plus the JS card.
// "Wrap in <mark>" does the same the old way, so the page can count the elements it adds.

const $ = (id) => document.getElementById(id);

const text = $("find-text");
const query = $("query");
const status = $("find-status");
const domNote = $("find-dom");
const liveCss = $("live-css");
const cssCode = $("css-code");
const jsCode = $("js-code");
const switches = {
  matchCase: $("match-case"),
  wholeWord: $("whole-word"),
  mark: $("use-mark"),
  priority: $("priority"),
};
const hue = { range: $("hue"), number: $("hue-number") };
const supported = "highlights" in CSS;
const original = text.innerHTML;
const look = () => document.querySelector('input[name="look"]:checked').value;

let current = 0;

/* ---------- Finding: one Range per match, over every text node ---------- */

function findRanges() {
  const words = query.value;
  if (!words) return [];
  const escaped = words.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(
    switches.wholeWord.checked ? `\\b${escaped}\\b` : escaped,
    switches.matchCase.checked ? "g" : "gi",
  );
  const ranges = [];
  const walker = document.createTreeWalker(text, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    for (const match of node.data.matchAll(pattern)) {
      const range = new Range();
      range.setStart(node, match.index);
      range.setEnd(node, match.index + match[0].length);
      ranges.push(range);
    }
  }
  return ranges;
}

/* ---------- The CSS ---------- */

function declarations(strong) {
  const h = hue.range.value;
  const tint = strong
    ? `light-dark(oklch(78% 0.16 ${h}), oklch(70% 0.16 ${h}))`
    : `light-dark(oklch(92% 0.08 ${h}), oklch(40% 0.09 ${h}))`;
  const ink = `light-dark(oklch(50% 0.2 ${h}), oklch(80% 0.15 ${h}))`;
  // The current match is always filled, so it stands out from the rest whatever their look
  if (strong) return `  background-color: ${tint};\n  color: black;`;
  if (look() === "fill") return `  background-color: ${tint};`;
  if (look() === "underline") return `  text-decoration: underline 3px ${ink};\n  text-underline-offset: 4px;`;
  return `  text-decoration: wavy underline 2px ${ink};\n  text-underline-offset: 4px;`;
}

function buildCss() {
  if (switches.mark.checked) {
    return `/* The old way: every match is a <mark> element */
mark.match {
  background-color: transparent; /* <mark> is yellow by default */
  color: inherit;
${declarations(false)}
}

mark.match--current {
${declarations(true)}
}`;
  }
  return `/* Every match */
::highlight(search-results) {
${declarations(false)}
}

/* The one Previous / Next is on */
::highlight(current-result) {
${declarations(true)}
}`;
}

/* ---------- The JS (shown in the JS card) ---------- */

function buildJs() {
  if (switches.mark.checked) {
    return `// The old way: wrap every match in a <mark>. The page changes:
// the text is split into pieces, and has to be put back before
// the next search.
const marks = ranges.toReversed().map((range) => {
  const mark = document.createElement("mark");
  mark.className = "match";
  range.surroundContents(mark);
  return mark;
});
marks.at(-1 - current).classList.add("match--current");`;
  }
  return `// ranges: one Range per match (a TreeWalker over the text nodes,
// then setStart / setEnd around each match)
const all = new Highlight(...ranges);
const now = new Highlight(ranges[current]);${switches.priority.checked ? "\nnow.priority = 1; // painted on top of the others" : ""}

// The order is the tie-break: with the same priority,
// the one set last is painted on top
CSS.highlights.set("current-result", now);
CSS.highlights.set("search-results", all);`;
}

/* ---------- Apply ---------- */

function apply() {
  // Back to the untouched text first (the <mark> way splits it into pieces)
  if (text.innerHTML !== original) text.innerHTML = original;
  // Only ours: the In the wild examples have their own
  CSS.highlights?.delete("current-result");
  CSS.highlights?.delete("search-results");

  const ranges = findRanges();
  current = ranges.length ? Math.min(current, ranges.length - 1) : 0;

  if (switches.mark.checked) {
    const marks = ranges.toReversed().map((range) => {
      const mark = document.createElement("mark");
      mark.className = "match";
      range.surroundContents(mark);
      return mark;
    });
    marks.at(-1 - current)?.classList.add("match--current");
  } else if (supported && ranges.length) {
    const now = new Highlight(ranges[current]);
    if (switches.priority.checked) now.priority = 1;
    CSS.highlights.set("current-result", now);
    CSS.highlights.set("search-results", new Highlight(...ranges));
  }

  const css = buildCss();
  liveCss.textContent = css;
  cssCode.textContent = css;
  jsCode.textContent = buildJs();

  status.innerHTML = ranges.length
    ? `<strong>${ranges.length}</strong> match${ranges.length === 1 ? "" : "es"} · <strong>${current + 1}</strong> of ${ranges.length}`
    : query.value
      ? "No matches"
      : "Type something to find";
  $("prev").disabled = $("next").disabled = ranges.length < 2;

  const added = text.querySelectorAll("mark").length;
  domNote.innerHTML = switches.mark.checked
    ? `Elements added to the page: <strong>${added}</strong> &lt;mark&gt;, and the text around each one split into pieces.`
    : supported
      ? "Elements added to the page: <strong>0</strong>. The text is exactly as it was."
      : "Your browser doesn't have custom highlights yet (Firefox before 149), so the matches are counted but not coloured. Switch on <strong>Wrap in &lt;mark&gt;</strong> to compare.";
}

const step = (by) => {
  const count = findRanges().length;
  if (!count) return;
  current = (current + by + count) % count;
  apply();
};

query.addEventListener("input", () => {
  current = 0;
  apply();
});
$("prev").addEventListener("click", () => step(-1));
$("next").addEventListener("click", () => step(1));
query.addEventListener("keydown", (event) => {
  if (event.key !== "Enter") return;
  event.preventDefault();
  step(event.shiftKey ? -1 : 1);
});
for (const input of Object.values(switches)) input.addEventListener("change", apply);
for (const input of document.querySelectorAll('input[name="look"]')) input.addEventListener("change", apply);

hue.range.addEventListener("input", () => {
  hue.number.value = hue.range.value;
  apply();
});
hue.number.addEventListener("input", () => {
  const v = Number(hue.number.value);
  if (hue.number.value === "" || !Number.isFinite(v)) return;
  hue.range.value = String(Math.min(Math.max(v, 0), 360));
  apply();
});
hue.number.addEventListener("change", () => {
  hue.number.value = hue.range.value;
});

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
      title: "Welcome to the Highlights Playground",
      description: "Colour any piece of text from JavaScript without wrapping it in an element. About 30 seconds.",
    },
  },
  {
    element: ".group--find",
    info: { target: "#find-title" },
    popover: {
      title: "Find",
      description:
        "Type to find words in the text below. Enter and Shift+Enter move between matches, like the browser's own find.",
    },
  },
  {
    element: ".group--look",
    info: { target: "#look-title" },
    popover: {
      title: "Look",
      description:
        "A colour, and how every match looks: filled, underlined or wavy. The current match is always filled.",
    },
  },
  {
    element: ".group--method",
    info: { target: "#method-title" },
    popover: {
      title: "How it's done",
      description:
        "<strong>Wrap in &lt;mark&gt;</strong> does it the old way and counts the elements it adds. <strong>Current match on top</strong> is the priority: switch it off and the current match disappears under the others.",
    },
  },
  {
    element: "#demo",
    info: { target: "#stage-title" },
    popover: {
      title: "Find on the page",
      description: "The text is never changed: the note under it says how many elements were added.",
    },
  },
  {
    element: ".card--css",
    info: { target: ".card--css .card__title" },
    popover: {
      title: "CSS and JS",
      description: "The matches run on exactly this CSS, and the JavaScript next to it is how they're registered.",
    },
  },
  {
    element: ".compat",
    info: { target: "#compat-title" },
    popover: {
      title: "Browser support",
      description: "In every browser since March 2026. Older Firefox shows the text without the colours.",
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

window.setupTour({ key: "highlights-tour-done", steps: TOUR_STEPS });
window.setupInfoTips(TOUR_STEPS.filter((step) => step.info));
