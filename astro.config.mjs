import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

// Every src/pages/<name>.astro is a page: src/pages/clamp.astro → dist/clamp/index.html (the same URLs as before).
// Each playground's parts (style.css, script.js, README, examples) live in src/playgrounds/<name>/.
export default defineConfig({
  // The public address (also in src/site.ts): share images, canonical links and the sitemap need it
  site: "https://playcss.netlify.app",
  integrations: [sitemap()],
  outDir: "dist",
  build: {
    format: "directory",
    assets: "assets",
    inlineStylesheets: "never",
  },
  // Keep the HTML as written (whitespace between inline elements is part of the layout)
  compressHTML: false,
  server: { port: 3010, open: true },
  vite: {
    build: {
      // Ship the CSS and JS as written: no lowering of nesting, anchor positioning, @function, etc.
      target: "esnext",
      cssTarget: "esnext",
      // Not minified: Lightning CSS (Vite's minifier) rewrites syntax it doesn't know yet (@function, :target-current…)
      cssMinify: false,
    },
  },
});
