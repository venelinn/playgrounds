// Explainer videos (components/VideoButton.astro): the dialog opens with no JavaScript (invoker commands); this only
// starts the video from the beginning when it opens (unless reduced motion is asked for) and pauses it on close.

const calm = matchMedia("(prefers-reduced-motion: reduce)");

for (const dialog of document.querySelectorAll(".wild-dialog--video")) {
  const video = dialog.querySelector("video");
  dialog.addEventListener("toggle", (event) => {
    if (event.newState !== "open") {
      video.pause();
      return;
    }
    video.currentTime = 0;
    if (!calm.matches) video.play().catch(() => {});
  });
}
