// Tab switching for every tab list on the page. The markup does the keyboard part: focusgroup="tablist nomemory"
// on the list moves focus with the arrow keys, Home and End, and makes the list one Tab stop that lands on the tab
// marked focusgroupstart (Chrome and Edge 150+; focusgroup/fallback.js does the same elsewhere).
// focusgroup only moves focus, so picking a tab is still ours: the one that gets focus (or a click) opens.
for (const list of document.querySelectorAll('[role="tablist"]')) {
  const tabs = [...list.querySelectorAll('[role="tab"]')];

  const select = (tab) => {
    for (const other of tabs) {
      const selected = other === tab;
      other.setAttribute("aria-selected", String(selected));
      other.toggleAttribute("focusgroupstart", selected); // Tab comes back to the open tab
      document.getElementById(other.getAttribute("aria-controls")).hidden = !selected;
    }
  };

  for (const tab of tabs) {
    tab.addEventListener("focus", () => select(tab));
    tab.addEventListener("click", () => select(tab)); // Safari doesn't focus a button on click
  }
}
