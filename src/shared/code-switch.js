// HTML / React switch on code cards (.code-switch in controls.css). CSS shows the checked view;
// this only points the card's Copy button (data-copy) at the code that's on screen.

for (const input of document.querySelectorAll(".code-switch__input")) {
  input.addEventListener("change", () => {
    const copy = input.closest(".card")?.querySelector(".card__button");
    if (copy && input.checked) copy.dataset.copy = input.value;
  });
}
