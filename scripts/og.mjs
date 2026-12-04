// Share images (og:image): one 1200×630 card per page, in public/og/<page>.png.
//
//   pnpm og      (builds the site first, then renders a card for every page in dist/)
//
// Each card takes the page's own title and description from the built HTML, and from the home page's tiles its
// CSS tags and whether it has a video, so a new playground gets its card without anything to fill in.
// Rendered in Chrome with Playwright (like the explainer videos). The layout points og:image at these files.

import { mkdirSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { chromium } from "playwright";

const root = new URL("..", import.meta.url).pathname;
const dist = join(root, "dist");
const out = join(root, "public/og");
mkdirSync(out, { recursive: true });

const pages = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return name === "assets" || name === "og" ? [] : pages(path);
    return name === "index.html" ? [path] : [];
  });

const text = (html, pattern) => (html.match(pattern)?.[1] ?? "").replace(/<[^>]+>/g, "").trim();
const decode = (s) =>
  s
    .replaceAll("&amp;", "&")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&#39;", "'")
    .replaceAll("&quot;", '"');
const escapeHtml = (s) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

// From the home page's tiles: each playground's CSS tags and its video chip
const home = readFileSync(join(dist, "index.html"), "utf8");
const tiles = {};
for (const [, href, body] of home.matchAll(/<a class="tile[^"]*" href="\.\/([^"]+?)\/index\.html">([\s\S]*?)<\/a>/g)) {
  tiles[href] = {
    tags: [...body.matchAll(/<code>([\s\S]*?)<\/code>/g)].map((m) => decode(m[1])),
    video: body.includes("tile__video"),
  };
}
const playgroundCount = Object.keys(tiles).filter((k) => !k.startsWith("brands/")).length;

const card = ({ title, description, tags, video, isHome }) => `<!doctype html>
<html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@400..900&family=JetBrains+Mono:wght@500;600&display=swap" rel="stylesheet">
<style>
  * { box-sizing: border-box; margin: 0; }
  body { width: 1200px; height: 630px; overflow: hidden; }
  .card {
    position: relative; width: 1200px; height: 630px; padding: 64px 72px;
    display: grid; grid-template-rows: auto 1fr auto; gap: 24px;
    font-family: "Source Sans 3", sans-serif; color: #e8eaf0;
    background:
      radial-gradient(70% 90% at 0% 0%, #22d3ee26, transparent 60%),
      radial-gradient(60% 80% at 100% 100%, #db277726, transparent 60%),
      radial-gradient(circle, #ffffff10 1.2px, transparent 1.6px) 0 0 / 28px 28px,
      #0b0e1a;
  }
  .card::after { content: ""; position: absolute; inset: 0; border: 2px solid transparent; border-radius: 0;
    background: linear-gradient(90deg, #22d3ee, #8b5cf6, #db2777) border-box; mask: linear-gradient(#000 0 0) padding-box exclude, linear-gradient(#000 0 0); }
  .brand { display: flex; align-items: baseline; gap: 14px; font: 800 34px / 1 "Source Sans 3"; letter-spacing: -0.02em; }
  .brand__css { font: 600 24px / 1 "JetBrains Mono", monospace; color: #8a92a6; }
  .grad { background: linear-gradient(90deg, #22d3ee, #8b5cf6, #db2777); -webkit-background-clip: text; background-clip: text; color: transparent; }
  .main { align-self: center; display: grid; gap: 22px; }
  .title { width: fit-content; font: 800 ${isHome ? 96 : 96}px / 1.02 "Source Sans 3"; letter-spacing: -0.03em; text-wrap: balance; }
  .text { max-width: 980px; font: 400 32px / 1.35 "Source Sans 3"; color: #b4bccc;
    display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
  .foot { display: flex; align-items: center; justify-content: space-between; gap: 24px; }
  .tags { display: flex; flex-wrap: wrap; gap: 12px; }
  .tag { padding: 8px 16px; border: 1.5px solid #2a303d; border-radius: 999px; font: 500 22px / 1 "JetBrains Mono", monospace; color: #67e8f9; }
  .video { display: inline-flex; align-items: center; gap: 10px; padding: 6px 18px 6px 6px; border-radius: 999px;
    background: #22d3ee1f; box-shadow: inset 0 0 0 1.5px #22d3ee55; font: 600 22px / 1 "Source Sans 3"; }
  .video__dot { width: 34px; height: 34px; border-radius: 50%; background: linear-gradient(135deg, #22d3ee, #8b5cf6, #db2777); position: relative; }
  .video__dot::after { content: ""; position: absolute; inset: 0; background: #04212a;
    mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M9.5 7.5v9l7-4.5z'/%3E%3C/svg%3E") center / 100% no-repeat; }
  .url { font: 600 24px / 1 "JetBrains Mono", monospace; color: #8a92a6; white-space: nowrap; }
</style></head>
<body><div class="card">
  <div class="brand"><span class="brand__css">{ css }</span><span class="grad">playgrounds</span></div>
  <div class="main">
    <h1 class="title grad">${escapeHtml(title)}</h1>
    <p class="text">${escapeHtml(description)}</p>
  </div>
  <div class="foot">
    <div class="tags">
      ${video ? `<span class="video"><span class="video__dot"></span>Video</span>` : ""}
      ${tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
    </div>
    <span class="url">playcss.netlify.app</span>
  </div>
</div></body></html>`;

const browser = await chromium.launch({ channel: "chrome" });
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const file of pages(dist)) {
  const html = readFileSync(file, "utf8");
  const path = relative(dist, file).replace(/\/?index\.html$/, "");
  const slug = path.replaceAll("/", "-") || "home";
  const isHome = slug === "home";
  const data = {
    isHome,
    title: isHome ? "Modern CSS, made visible" : decode(text(html, /<span class="app__title-text">([\s\S]*?)<\/span>/)),
    description: isHome
      ? `${playgroundCount} small interactive playgrounds: move a slider, see what changes, copy the code. Made for designers and developers.`
      : decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? ""),
    tags: isHome ? ["@container", "subgrid", "sibling-index()"] : (tiles[path]?.tags ?? []),
    video: !isHome && Boolean(tiles[path]?.video),
  };
  await tab.setContent(card(data), { waitUntil: "networkidle" });
  await tab.evaluate(() => document.fonts.ready);
  await tab.screenshot({ path: join(out, `${slug}.png`) });
  console.log(`og/${slug}.png  ${data.title}`);
}
await browser.close();
