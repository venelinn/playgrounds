// Builds the team's AI skill from the playgrounds: skill/css-playgrounds/
//
//   node scripts/build-skill.mjs
//
// One source: each src/playgrounds/<name>/guide.md. Its frontmatter is the designer copy (also shown in the
// "I design" view) and its body is the notes for the AI (use it when, the pattern, pitfalls, ask for it).
// A guide with notes in its body becomes skill/css-playgrounds/features/<name>.md; SKILL.md lists them. Files in
// the guide's `skillFiles` (a fallback script…) are copied next to it as features/<name>-<file>.
// Browser support is fetched from webstatus.dev for the guide's `features`, and checked against the
// WestJet browser targets in src/shared/compat.js, so the skill says where a fallback is needed.

import { copyFileSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const playgrounds = join(root, "src/playgrounds");
const out = join(root, "skill/css-playgrounds");

// The guides' frontmatter is simple: key: "string", or a key followed by "  - "string"" lines
function parse(file) {
  const text = readFileSync(file, "utf8");
  const [, front, body] = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  const data = {};
  let list = null;
  for (const line of front.split("\n")) {
    const item = line.match(/^\s+-\s+(.*)$/);
    if (item && list) {
      data[list].push(JSON.parse(item[1]));
      continue;
    }
    const [, key, value] = line.match(/^(\w+):\s*(.*)$/) ?? [];
    if (!key) continue;
    if (value) {
      data[key] = JSON.parse(value);
      list = null;
    } else {
      data[key] = [];
      list = key;
    }
  }
  const notes = body.replace(/<!--[\s\S]*?-->/g, "").trim();
  return { data, notes };
}

// WestJet's oldest supported version per browser, from the support panel's requirements
const compat = readFileSync(join(root, "src/shared/compat.js"), "utf8");
const westjet = Function(`return ${compat.match(/name: "WestJet",[\s\S]*?min: (\{[^}]*\})/)[1]}`)();
const BROWSERS = { chrome: "Chrome", edge: "Edge", firefox: "Firefox", safari: "Safari" };

const versionAtMost = (a, b) => {
  const pa = a.split(".").map(Number);
  const pb = b.split(".").map(Number);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const d = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (d) return d < 0;
  }
  return true;
};

const BASELINE = { widely: "Widely available", newly: "Newly available", limited: "Limited availability" };
const month = (date) => (date ? new Date(date).toLocaleDateString("en", { month: "short", year: "numeric" }) : "");

async function support(id) {
  const response = await fetch(`https://api.webstatus.dev/v1/features/${id}`);
  if (!response.ok) throw new Error(`webstatus.dev: ${id} → ${response.status}`);
  const feature = await response.json();
  const versions = Object.fromEntries(
    Object.keys(BROWSERS).map((b) => [b, feature.browser_implementations?.[b]?.version ?? null]),
  );
  // Where WestJet's oldest browsers don't have it yet
  const missing = Object.entries(westjet)
    .filter(([b]) => b in BROWSERS)
    .filter(([b, min]) => !versions[b] || !versionAtMost(versions[b], min))
    .map(([b]) => (versions[b] ? `${BROWSERS[b]} < ${versions[b]}` : `${BROWSERS[b]}`));
  const status = feature.baseline?.status;
  return {
    name: feature.name.replace(/</g, "&lt;").replace(/>/g, "&gt;"), // "<details>" would be read as HTML
    baseline: `${BASELINE[status] ?? "Unknown"}${feature.baseline?.low_date ? ` (${month(feature.baseline.low_date)})` : ""}`,
    versions,
    westjet: missing.length ? `Fallback needed: ${missing.join(", ")}` : "✓ All",
  };
}

const guides = readdirSync(playgrounds, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .flatMap((d) => {
    try {
      return [{ slug: d.name, ...parse(join(playgrounds, d.name, "guide.md")) }];
    } catch {
      return [];
    }
  })
  .filter((g) => g.notes);

rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, "features"), { recursive: true });

for (const g of guides) {
  const rows = await Promise.all((g.data.features ?? []).map(support));
  const table = rows.length
    ? [
        "| Feature | Baseline | Chrome | Edge | Firefox | Safari | WestJet browsers |",
        "| --- | --- | --- | --- | --- | --- | --- |",
        ...rows.map(
          (r) =>
            `| ${r.name} | ${r.baseline} | ${Object.keys(BROWSERS)
              .map((b) => r.versions[b] ?? "no")
              .join(" | ")} | ${r.westjet} |`,
        ),
      ].join("\n")
    : "";
  const md = `# ${g.data.title}

${g.data.useItFor}

- **You can ask for:** ${g.data.youCanAskFor.join(" · ")}
- **Free with it:** ${g.data.freeWithIt}
- **Playground:** \`/${g.slug}/\` in CSS Playgrounds (\`src/pages/${g.slug}.astro\`); working examples in \`src/playgrounds/${g.slug}/examples/\`

## Browser support

${table}

WestJet browsers: the oldest versions westjetvacations-com supports (${Object.entries(westjet)
    .map(([b, v]) => `${b.replace("_", " ")} ${v}`)
    .join(", ")}). Where a fallback is needed, the page must still work without the feature.

${g.notes}
`;
  writeFileSync(join(out, "features", `${g.slug}.md`), md);
  // Files the notes point to (a fallback script…), next to the feature file as <slug>-<name>
  for (const file of g.data.skillFiles ?? []) {
    copyFileSync(join(playgrounds, g.slug, file), join(out, "features", `${g.slug}-${file}`));
  }
}

const skill = `---
name: css-playgrounds
description: Modern CSS patterns from our CSS Playgrounds, with browser support checked against WestJet's targets. Use when building or reviewing UI with HTML/CSS (accordions, popovers, carousels, cards that adapt to their space, fluid type, colours and tints, shapes, staggered motion, keyboard arrows in toolbars, tabs and menus), or when someone asks which modern CSS feature to use or whether it's supported.
---

# CSS Playgrounds

Patterns the team has tried in the CSS Playgrounds, each with the code that works, what goes wrong, and where it's
supported. Generated from the playgrounds' guides (\`node scripts/build-skill.mjs\`); don't edit by hand.

## How to use it

1. Find the feature below and read its file before writing the code.
2. Check the **WestJet browsers** column. "✓ All": use it. "Fallback needed": the page must still work without it
   (progressive enhancement), as each file's pitfalls describe.
3. Prefer the platform: native elements and CSS over JavaScript re-implementations.
4. Motion only inside \`@media (prefers-reduced-motion: no-preference)\`.
5. In WestJet / Sunwing projects, use the component library's component when a file names one.

## Features

${guides.map((g) => `- [${g.data.title}](features/${g.slug}.md): ${g.data.useItFor}`).join("\n")}
`;
writeFileSync(join(out, "SKILL.md"), skill);
console.log(
  `skill/css-playgrounds: SKILL.md + ${guides.length} feature file(s): ${guides.map((g) => g.slug).join(", ")}`,
);
