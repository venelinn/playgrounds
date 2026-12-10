// Dismiss and bring back: only the hidden attribute changes. The CSS does the motion.
{
  const banner = document.getElementById("promo-banner");
  banner.querySelector(".promo__close").addEventListener("click", () => {
    banner.hidden = true;
  });
  document.getElementById("promo-again").addEventListener("click", () => {
    banner.hidden = false;
  });
}
