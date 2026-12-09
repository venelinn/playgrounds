// Focusgroup playground. The script builds the two widgets on the stage (plain buttons, and the same buttons with
// focusgroup) from the settings, writes the attribute, keeps a log of the keys pressed and where focus went, and
// writes the HTML card. The arrow keys are the browser's own (or fallback.js where it has no focusgroup).

const $ = (id) => document.getElementById(id);

const native = "focusGroup" in HTMLElement.prototype;
const pairs = $("pairs");
const htmlCode = $("html-code");
const copyButton = $("copy");
const support = $("support");
const wrap = $("wrap");
const nomemory = $("nomemory");
const start = $("start");
const radios = (name) => [...document.querySelectorAll(`input[name="${name}"]`)];

// What each behaviour does with nothing added (checked in Chrome 150+), its items and the roles it gives them.
// An item is its text, or { name, icon } for an icon button (aria-label = name, and a label above it on focus).
const BEHAVIORS = {
  toolbar: {
    axis: "inline",
    wrap: false,
    roles: "role=toolbar; the buttons stay buttons",
    label: "Text style",
    // icon buttons, like the editor toolbar in Kevin Powell's video: the name shows above the focused one
    items: [
      { name: "Bold", icon: "B" },
      { name: "Italic", icon: "I" },
      { name: "Underline", icon: "U" },
      { name: "Strikethrough", icon: "S" },
      { name: "Superscript", icon: "x²" },
      { name: "Code", icon: "</>" },
    ],
  },
  tablist: {
    axis: "inline",
    wrap: true,
    roles: "role=tablist, and role=tab on each button",
    label: "Sections",
    items: ["Overview", "Activity", "Settings", "Billing", "Members", "Usage"],
  },
  radiogroup: {
    axis: "both",
    wrap: true,
    roles: "role=radiogroup, and role=radio on each button",
    label: "Size",
    items: ["XS", "S", "M", "L", "XL", "XXL"],
  },
  listbox: {
    axis: "block",
    wrap: false,
    roles: 'role=listbox; the buttons stay buttons, so add role="option"',
    label: "City",
    items: ["Calgary", "Halifax", "Montréal", "Ottawa", "Toronto", "Vancouver"],
  },
  menu: {
    axis: "block",
    wrap: true,
    roles: "role=menu, and role=menuitem on each button",
    label: "File actions",
    items: ["Open", "Rename", "Duplicate", "Move", "Share", "Delete"],
  },
  menubar: {
    axis: "inline",
    wrap: true,
    roles: "role=menubar, and role=menuitem on each button",
    label: "Menu",
    items: ["File", "Edit", "View", "Insert", "Format", "Help"],
  },
};

const ARROWS = { inline: "← →", block: "↑ ↓", both: "← → ↑ ↓" };
const START = 2; // focusgroupstart goes on the third item

/* ---------- Settings → attribute ---------- */

function read() {
  const behavior = radios("behavior").find((r) => r.checked).value;
  const b = BEHAVIORS[behavior];
  const axisChoice = radios("axis").find((r) => r.checked).value;
  const axis = axisChoice === "default" ? b.axis : axisChoice;
  const tokens = [behavior];
  if (axisChoice !== "default" && axisChoice !== b.axis) tokens.push(axisChoice);
  if (wrap.checked !== b.wrap) tokens.push(wrap.checked ? "wrap" : "nowrap");
  if (nomemory.checked) tokens.push("nomemory");
  return {
    behavior,
    b,
    axis,
    wrap: wrap.checked,
    memory: !nomemory.checked,
    start: start.checked,
    attr: tokens.join(" "),
  };
}

/* ---------- The two widgets ---------- */

// Where Tab lands in each group: the focusgroup one remembers (unless nomemory), else focusgroupstart, else the first
const state = { remembered: null };

function entryIndex(s) {
  if (s.memory && state.remembered !== null) return state.remembered;
  return s.start ? START : 0;
}

function build(s) {
  state.remembered = null;
  for (const demo of pairs.querySelectorAll(".pair")) {
    const grouped = demo.dataset.mode === "focusgroup";
    const widget = document.createElement("div");
    widget.className = "widget";
    widget.dataset.axis = s.axis;
    widget.setAttribute("aria-label", s.b.label);
    if (grouped) widget.setAttribute("focusgroup", s.attr);
    else widget.setAttribute("role", "group");
    widget.append(
      ...s.b.items.map((item, i) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "widget__item";
        if (item.icon) {
          button.classList.add("widget__item--icon");
          button.dataset.icon = item.name.toLowerCase();
          button.setAttribute("aria-label", item.name);
          button.innerHTML = '<span class="widget__icon"></span><span class="widget__tip" aria-hidden="true"></span>';
          button.firstChild.textContent = item.icon;
          button.lastChild.textContent = item.name;
        } else button.textContent = item;
        if (grouped && s.start && i === START) button.setAttribute("focusgroupstart", "");
        return button;
      }),
    );
    demo.querySelector(".pair__stage").replaceChildren(widget);
    demo.querySelector(".pair__attr").textContent = grouped ? `focusgroup="${s.attr}"` : "no attribute";
    demo.querySelector(".pair__log").replaceChildren();
    demo.querySelector(".pair__checks").replaceChildren(...checks(grouped, s));
  }
  markEntry(s);
}

function checks(grouped, s) {
  const list = grouped
    ? [
        ["true", "✓ 1 Tab stop"],
        ["true", `✓ ${ARROWS[s.axis]} move`],
        ["note", s.wrap ? "Wraps round at the ends" : "Stops at the ends"],
      ]
    : [
        ["false", `✗ ${s.b.items.length} Tab stops`],
        ["false", "✗ Arrows do nothing"],
      ];
  return list.map(([ok, text]) => {
    const li = document.createElement("li");
    li.className = "check";
    li.dataset.ok = ok;
    li.textContent = text;
    return li;
  });
}

// The ⇥ marks on the stage: every button is a Tab stop on the plain side, one on the focusgroup side
function markEntry(s) {
  for (const demo of pairs.querySelectorAll(".pair")) {
    const grouped = demo.dataset.mode === "focusgroup";
    const entry = entryIndex(s);
    demo.querySelectorAll(".widget__item").forEach((item, i) => {
      item.dataset.stop = String(!grouped || i === entry);
    });
  }
}

/* ---------- The key log ---------- */

const KEYS = {
  ArrowRight: "→",
  ArrowLeft: "←",
  ArrowDown: "↓",
  ArrowUp: "↑",
  Home: "Home",
  End: "End",
  Tab: "Tab",
};

function log(demo, key, text) {
  const list = demo.querySelector(".pair__log");
  const li = document.createElement("li");
  li.className = "pair__entry";
  li.innerHTML = `<kbd class="pair__key">${key}</kbd> <span></span>`;
  li.lastElementChild.textContent = text;
  list.prepend(li);
  while (list.children.length > 4) list.lastElementChild.remove();
}

const name = (el) => el?.getAttribute("aria-label") ?? el?.textContent.trim();

for (const demo of pairs.querySelectorAll(".pair")) {
  const grouped = demo.dataset.mode === "focusgroup";
  let pending = null; // the key pressed inside, waiting to see where focus ends up
  let clicked = false;

  // a click focuses the button (not in Safari, which never focuses buttons on click)
  demo.addEventListener("pointerdown", () => {
    clicked = true;
  });
  demo.addEventListener("click", () => {
    setTimeout(() => {
      clicked = false;
    });
  });

  demo.addEventListener("keydown", (event) => {
    const key = KEYS[event.key];
    if (!key || !event.target.matches(".widget__item")) return;
    const from = event.target;
    const label = event.shiftKey && key === "Tab" ? "⇧ Tab" : key;
    const s = read();
    const offAxis =
      (s.axis === "inline" && /Up|Down/.test(event.key)) || (s.axis === "block" && /Left|Right/.test(event.key));
    pending = from;
    // after the browser (or the fallback) has moved focus
    setTimeout(() => {
      if (pending === from) pending = null;
      const now = document.activeElement;
      if (key === "Tab") log(demo, label, demo.contains(now) ? `next stop: ${name(now)}` : "out of the group");
      else if (now !== from) log(demo, label, `${name(from)} → ${name(now)}`);
      else if (!grouped) log(demo, label, "nothing: plain buttons ignore arrows");
      else if (offAxis) log(demo, label, `nothing: ${s.behavior} uses ${ARROWS[s.axis]}`);
      else log(demo, label, "stays: that's the end");
    });
  });

  demo.addEventListener("focusin", (event) => {
    if (!event.target.matches(".widget__item")) return;
    const items = [...demo.querySelectorAll(".widget__item")];
    const i = items.indexOf(event.target);
    const s = read();
    const fromOutside = !demo.contains(event.relatedTarget);
    if (clicked) log(demo, "Click", name(event.target));
    else if (fromOutside && !pending) {
      const why = !grouped
        ? "a Tab stop"
        : s.memory && state.remembered === i
          ? "remembered"
          : s.start && i === START
            ? "focusgroupstart"
            : "the first";
      log(demo, "Tab", `in: ${name(event.target)} (${why})`);
    }
    clicked = false;
    if (grouped && s.memory) {
      state.remembered = i;
      markEntry(s);
    }
  });
}

/* ---------- HTML card ---------- */

function writeHtml(s) {
  const esc = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const lines = s.b.items.map((item, i) => {
    const startAttr = s.start && i === START ? " focusgroupstart" : "";
    return item.icon
      ? `  <button type="button" aria-label="${item.name}"${startAttr}>${esc(item.icon)}</button>`
      : `  <button type="button"${startAttr}>${item}</button>`;
  });
  htmlCode.textContent = `<!-- Chrome adds ${s.b.roles} -->
<div focusgroup="${s.attr}" aria-label="${s.b.label}">
${lines.join("\n")}
</div>`;
}

/* ---------- Apply ---------- */

function describeDefault() {
  const b = BEHAVIORS[radios("behavior").find((r) => r.checked).value];
  $("axis-default").textContent = `${ARROWS[b.axis]} for this one`;
}

function apply() {
  const s = read();
  build(s);
  writeHtml(s);
  describeDefault();
}

// A new behaviour starts from its own defaults, so the switches show what it does
for (const radio of radios("behavior")) {
  radio.addEventListener("change", () => {
    if (!radio.checked) return;
    const b = BEHAVIORS[radio.value];
    wrap.checked = b.wrap;
    for (const r of radios("axis")) r.checked = r.value === "default";
    apply();
  });
}
for (const radio of radios("axis")) radio.addEventListener("change", apply);
for (const box of [wrap, nomemory, start]) box.addEventListener("change", apply);

support.dataset.ok = String(native);
support.textContent = native
  ? "✓ Your browser has focusgroup"
  : "Your browser doesn't have focusgroup yet: the fallback script runs it";

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(htmlCode.textContent);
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
      title: "Welcome to the Focusgroup Playground",
      description:
        "One HTML attribute that turns a row of buttons into one Tab stop with arrow keys inside. No roving-tabindex script. About 30 seconds.",
    },
  },
  {
    element: ".group--behavior",
    info: { target: "#behavior-title" },
    popover: {
      title: "Behaviour",
      description:
        "The first word of the attribute. It picks the arrow keys, whether they wrap round, and the roles Chrome gives the group and its buttons.",
    },
  },
  {
    element: ".group--options",
    info: { target: "#options-title" },
    popover: {
      title: "Options",
      description:
        "<strong>inline</strong> or <strong>block</strong> limits the arrows, <strong>wrap</strong> goes round at the ends, <strong>nomemory</strong> forgets the last button, and <strong>focusgroupstart</strong> picks where Tab lands.",
    },
  },
  {
    element: ".pairs",
    info: { target: "#stage-title" },
    popover: {
      title: "Plain vs focusgroup",
      description:
        "Click a button or Tab in, then try the arrows. The log under each one says where focus went. ⇥ marks a Tab stop.",
    },
  },
  {
    element: ".compare .card:first-child",
    info: { target: ".compare .card:first-child .card__title" },
    popover: {
      title: "HTML",
      description: "The markup for the current settings, with the roles Chrome adds. Copy it.",
    },
  },
  {
    element: ".wild",
    info: { target: "#wild-title" },
    popover: {
      title: "In the wild",
      description:
        "A writing toolbar in three groups, plan tabs and a file menu. Each one shows its markup, its CSS, and the fallback for other browsers.",
    },
  },
  {
    element: ".compat",
    info: { target: "#compat-title" },
    popover: {
      title: "Browser support",
      description: "Chrome and Edge 150+. Firefox and Safari don't have it yet, so ship the fallback.",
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

window.setupTour({ key: "focusgroup-tour-done", steps: TOUR_STEPS });
window.setupInfoTips(TOUR_STEPS.filter((step) => step.info));
