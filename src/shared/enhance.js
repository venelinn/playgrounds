// The "i" next to a progressive-enhancement playground's title (layouts/Playground.astro). Like the info icons
// (shared/info.js): hover or keyboard focus shows the popover, a click pins it open, Esc or a click elsewhere
// closes it. Screen readers get the text through the button's aria-describedby.
const icon = document.querySelector(".title-enhance");
const tip = document.getElementById("enhance-tip");

if (icon && tip && "popover" in HTMLElement.prototype) {
  let pinned = false;
  let timer;
  const isOpen = () => tip.matches(":popover-open");
  const show = () => {
    clearTimeout(timer);
    if (!isOpen()) tip.showPopover();
    icon.dataset.open = "true";
  };
  const hide = () => {
    pinned = false;
    if (isOpen()) tip.hidePopover();
    icon.dataset.open = "false";
  };
  const hideSoon = () => {
    clearTimeout(timer);
    timer = setTimeout(() => !pinned && hide(), 150);
  };

  icon.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && show());
  icon.addEventListener("pointerleave", hideSoon);
  tip.addEventListener("pointerenter", () => clearTimeout(timer));
  tip.addEventListener("pointerleave", hideSoon);
  icon.addEventListener("focus", () => icon.matches(":focus-visible") && show());
  icon.addEventListener("blur", hideSoon);
  icon.addEventListener("click", () => {
    if (pinned) return hide();
    show();
    pinned = true;
  });
  document.addEventListener("pointerdown", (e) => {
    if (isOpen() && !icon.contains(e.target) && !tip.contains(e.target)) hide();
  });
  document.addEventListener("keydown", (e) => e.key === "Escape" && isOpen() && hide());
}
