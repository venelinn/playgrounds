// Renders a video page (video/<name>/index.html) to MP4, frame by frame, so the motion is smooth and exact.
// The page puts every move on one CSS timeline and exposes seek(seconds); this pauses all animations at each
// frame's time, takes a screenshot, and passes the frames to ffmpeg.
//
//   node video/render.mjs container-queries [seconds=52] [fps=30]               portrait, 1080×1920
//   node video/render.mjs container-queries --landscape [seconds=52] [fps=30]   landscape, 1920×1080
//   → video/out/container-queries[-landscape].mp4 (an existing file is kept: the new one gets -2, -3…)
//
// Needs Playwright (with Chrome) and ffmpeg on the PATH.

import { spawn } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright";

const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const landscape = args.includes("--landscape");
const [name = "container-queries", seconds = "52", fps = "30"] = args.filter((arg) => arg !== "--landscape");
const size = landscape ? { width: 1280, height: 720 } : { width: 720, height: 1280 };
const page = join(here, name, "index.html");
const outDir = join(here, "out");
mkdirSync(outDir, { recursive: true });

const base = landscape ? `${name}-landscape` : name;
let out = join(outDir, `${base}.mp4`);
for (let n = 2; existsSync(out); n++) out = join(outDir, `${base}-${n}.mp4`);

const browser = await chromium.launch({ channel: "chrome" });
const tab = await browser.newPage({ viewport: size, deviceScaleFactor: 1.5 });
await tab.goto(pathToFileURL(page).href + (landscape ? "?format=landscape" : ""));
await tab.evaluate(() => document.fonts.ready);
await tab.waitForTimeout(300);

const ffmpeg = spawn(
  "ffmpeg",
  [
    "-y",
    "-loglevel",
    "error",
    "-f",
    "image2pipe",
    "-framerate",
    fps,
    "-i",
    "-",
    "-c:v",
    "libx264",
    "-preset",
    "slow",
    "-crf",
    "18",
    "-pix_fmt",
    "yuv420p",
    "-movflags",
    "+faststart",
    out,
  ],
  { stdio: ["pipe", "inherit", "inherit"] },
);

const frames = Math.round(Number(seconds) * Number(fps));
const frame = tab.locator("#frame");
for (let i = 0; i < frames; i++) {
  await tab.evaluate((t) => window.seek(t), i / Number(fps));
  const shot = await frame.screenshot({ type: "jpeg", quality: 92, animations: "allow" });
  if (!ffmpeg.stdin.write(shot)) await new Promise((resolve) => ffmpeg.stdin.once("drain", resolve));
  if (i % Number(fps) === 0) process.stdout.write(`\r${Math.round((i / frames) * 100)}%`);
}
ffmpeg.stdin.end();
await new Promise((resolve) => ffmpeg.on("close", resolve));
await browser.close();
console.log(`\r${out}`);
