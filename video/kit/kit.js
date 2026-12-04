// The explainer-video kit's script (see kit.css). Load it at the end of the video page:
//   <script src="../kit/kit.js"></script>
//
// - Captions: [data-words] lines get each word wrapped (a highlighted phrase counts as one), so it comes in on its
//   own beat (--i).
// - Format: ?format=landscape makes the frame 1280×720; the page's @container frame rules do the rest.
// - Time: window.seek(seconds) pauses every animation at that second (video/render.mjs calls it for each frame).
//   Watching in the browser it plays live; a click replays it.
// - Moments CSS can't animate (adding an element, changing text): window.onTime(fn). fn(seconds) runs on every
//   seek and, live, on every frame. Make it depend on the time only, so any second can be rendered on its own.

for (const line of document.querySelectorAll("[data-words]")) {
  let i = 0;
  for (const node of [...line.childNodes]) {
    if (node.nodeType === Node.TEXT_NODE) {
      const frag = document.createDocumentFragment();
      for (const part of node.textContent.split(/(\s+)/)) {
        if (!part) continue;
        if (/^\s+$/.test(part)) {
          frag.append(part);
          continue;
        }
        const word = document.createElement("span");
        word.className = "w";
        word.style.setProperty("--i", i++);
        word.textContent = part;
        frag.append(word);
      }
      node.replaceWith(frag);
    } else {
      node.classList.add("w");
      node.style.setProperty("--i", i++);
    }
  }
}

if (new URLSearchParams(location.search).get("format") === "landscape") {
  document.getElementById("frame").classList.add("frame--landscape");
}

const hooks = [];
window.onTime = (fn) => {
  hooks.push(fn);
  fn(0);
};
const runHooks = (seconds) => {
  for (const fn of hooks) fn(seconds);
};

let rendering = false;
window.seek = (seconds) => {
  rendering = true;
  runHooks(seconds);
  for (const animation of document.getAnimations()) {
    animation.pause();
    animation.currentTime = seconds * 1000;
  }
};

// Live: the hooks follow the clock; a click starts it all again
let start = performance.now();
const tick = () => {
  if (rendering) return;
  runHooks((performance.now() - start) / 1000);
  requestAnimationFrame(tick);
};
requestAnimationFrame(tick);

document.addEventListener("click", () => {
  if (rendering) return;
  start = performance.now();
  for (const animation of document.getAnimations()) {
    animation.currentTime = 0;
    animation.play();
  }
});
