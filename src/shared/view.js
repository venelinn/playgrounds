// "I design / I build" (components/ViewSwitch.astro). The page's <head> already set <html data-view> from the
// saved choice, before first paint; this keeps the switch, the saved choice and the code sections in step:
// in "I design" the code sections (components/ForDevelopers.astro) start closed, in "I build" they're open.
// Also: the Copy button of "Ask for it" (components/ForDesigners.astro).

const VIEW_KEY = "playground-view";
const root = document.documentElement;
const inputs = [...document.querySelectorAll(".view-switch__input")];
const codeSections = [...document.querySelectorAll(".for-devs")];

function show(view) {
  root.dataset.view = view;
  for (const input of inputs) input.checked = input.value === view;
  for (const section of codeSections) section.open = view !== "design";
}

for (const input of inputs) {
  input.addEventListener("change", () => {
    show(input.value);
    try {
      localStorage.setItem(VIEW_KEY, input.value);
    } catch {}
  });
}

show(root.dataset.view === "design" ? "design" : "build");

for (const button of document.querySelectorAll("[data-copy-text]")) {
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(document.getElementById(button.dataset.copyText).textContent.trim());
      button.dataset.copied = "true";
      button.setAttribute("aria-label", "Copied");
    } catch {
      button.dataset.copied = "false";
      button.setAttribute("aria-label", "Copy failed");
    }
    setTimeout(() => {
      delete button.dataset.copied;
      button.setAttribute("aria-label", "Copy");
    }, 1400);
  });
}
