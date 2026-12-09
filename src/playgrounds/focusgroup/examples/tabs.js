// Selection follows focus: the arrows move focus (focusgroup), this selects the tab and fills the panel.
// A click selects too (Safari doesn't focus buttons on click).
const PLANS = {
  "plan-monthly": ["$12", "a month", "Cancel any time."],
  "plan-yearly": ["$120", "a year", "Two months free."],
  "plan-team": ["$10", "a person, a month", "Five people or more."],
};

for (const list of document.querySelectorAll(".plan__tabs")) {
  const panel = list.nextElementSibling;
  const select = (tab) => {
    if (!PLANS[tab.id]) return;
    for (const other of list.children) {
      other.setAttribute("aria-selected", String(other === tab));
      other.toggleAttribute("focusgroupstart", other === tab);
    }
    const [price, per, text] = PLANS[tab.id];
    panel.setAttribute("aria-labelledby", tab.id);
    panel.querySelector(".plan__price").innerHTML = `<strong>${price}</strong> ${per}`;
    panel.querySelector(".plan__text").textContent = text;
  };
  list.addEventListener("focusin", (event) => select(event.target));
  list.addEventListener("click", (event) => select(event.target.closest(".plan__tab") ?? event.target));
}
