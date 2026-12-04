// Give CSS the pointer: where it is on the trigger (--x, --y, measured from the
// submenu's top-left corner) and whether it has stopped moving (data-resting).
for (const demo of document.querySelectorAll(".flyout-demo")) {
  const trigger = demo.querySelector(".flyout__trigger");
  const sub = demo.querySelector(".flyout__sub");
  let timer;

  trigger.addEventListener("pointermove", (event) => {
    const box = sub.getBoundingClientRect();
    demo.style.setProperty("--x", `${event.clientX - box.left}px`);
    demo.style.setProperty("--y", `${event.clientY - box.top}px`);
  });

  demo.addEventListener("pointermove", () => {
    delete demo.dataset.resting;
    clearTimeout(timer);
    timer = setTimeout(() => (demo.dataset.resting = ""), 50);
  });
}
