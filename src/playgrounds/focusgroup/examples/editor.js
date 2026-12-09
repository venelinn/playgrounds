// focusgroup moves focus; pressing and picking are still yours. Enter and Space click a focused button.
for (const editor of document.querySelectorAll(".editor")) {
  editor.addEventListener("click", (event) => {
    const tool = event.target.closest(".editor__tool[aria-pressed]");
    if (!tool) return;
    if (!tool.dataset.align) {
      tool.setAttribute("aria-pressed", String(tool.getAttribute("aria-pressed") !== "true"));
      return;
    }
    // Alignment: press this one, and make it where Tab lands next time
    for (const other of tool.parentElement.children) {
      other.setAttribute("aria-pressed", String(other === tool));
      other.toggleAttribute("focusgroupstart", other === tool);
    }
  });
}
