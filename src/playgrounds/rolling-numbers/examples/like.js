// Like adds one. The same two updates as any rolling number: --value and the text copy.
for (const button of document.querySelectorAll(".like")) {
  const number = button.querySelector(".ticker");
  const start = Number(number.style.getPropertyValue("--value"));

  button.addEventListener("click", () => {
    const liked = button.getAttribute("aria-pressed") !== "true";
    const value = start + (liked ? 1 : 0);
    button.setAttribute("aria-pressed", String(liked));
    number.style.setProperty("--value", value);
    number.querySelector(".ticker__text").textContent = value.toLocaleString("en-CA");
  });
}
