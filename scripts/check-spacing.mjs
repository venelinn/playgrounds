// Spacing check (runs with `pnpm lint`): the project follows the rules the Spacing playground teaches.
//
//   node scripts/check-spacing.mjs
//
// Flags, in src/**/*.css and <style> blocks in .astro files:
//   1. half steps of the old 2px scale (--spacing-1-5, --spacing-2-5 …): only --spacing-0-5 (2px hairline) is kept;
//   2. raw px / rem in gap, padding, margin and inset: use a --spacing-* step or a role
//      (--space-tight 8 · --space-default 16 · --space-section 32).
// Allowed: 0, hairlines (0.5px, 1px, 1.5px), fallbacks in var(--public-prop, 1rem) (public defaults of components people
// paste elsewhere), the playgrounds' examples/ folders (stand-alone CSS), and a line marked /* spacing: ok */.

import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const files = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return name === "examples" ? [] : files(path);
    return /\.(css|astro)$/.test(name) ? [path] : [];
  });

const halfStep = /--spacing-(?!0-5\b)\d+-5\b/;
const spacingProp =
  /^\s*(gap|row-gap|column-gap|padding(-[a-z-]+)?|margin(-[a-z-]+)?|inset(-[a-z-]+)?|top|right|bottom|left)\s*:/;
const raw = /(?<![\w.-])(?!0?\.5px|1px|1\.5px)\d*\.?\d+(px|rem)\b/;

const problems = [];
for (const file of files(join(root, "src"))) {
  const text = readFileSync(file, "utf8");
  // In .astro files only the <style> blocks are CSS
  const isAstro = file.endsWith(".astro");
  let style = !isAstro;
  text.split("\n").forEach((line, i) => {
    if (isAstro && /<style\b/.test(line)) style = true;
    if (isAstro && /<\/style>/.test(line)) style = false;
    if (!style || line.includes("spacing: ok")) return;
    const where = `${relative(root, file)}:${i + 1}`;
    if (halfStep.test(line)) problems.push(`${where}  half step: ${line.trim()}`);
    else if (spacingProp.test(line) && !line.includes("var(--") && raw.test(line)) {
      problems.push(`${where}  raw value: ${line.trim()}`);
    }
  });
}

if (problems.length) {
  console.error(`Spacing: ${problems.length} off the scale (see the comment in scripts/check-spacing.mjs)\n`);
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log("Spacing: every gap, padding and margin is on the 4px scale.");
