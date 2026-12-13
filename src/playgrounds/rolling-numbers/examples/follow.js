// Follow adds one to the count. A rolling number needs two updates: --value for the digits, and the text that
// screen readers (and browsers without round() and mod()) get.
for (const button of document.querySelectorAll(".profile__follow")) {
  const number = button.closest(".profile").querySelector(".ticker");
  const start = Number(number.style.getPropertyValue("--value"));

  button.addEventListener("click", () => {
    const following = button.getAttribute("aria-pressed") !== "true";
    const value = start + (following ? 1 : 0);
    button.setAttribute("aria-pressed", String(following));
    button.textContent = following ? "Following" : "Follow";
    number.style.setProperty("--value", value);
    number.querySelector(".ticker__text").textContent = value.toLocaleString("en-CA");
  });
}
