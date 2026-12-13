// Each playground's guide: src/playgrounds/<name>/guide.md (its id is the folder name).
// The frontmatter fills the "I design" view (components/ForDesigners.astro); the body is the AI skill's notes
// (scripts/build-skill.mjs turns the guides into skill/css-playgrounds/).
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const guides = defineCollection({
  loader: glob({
    pattern: "*/guide.md",
    base: "./src/playgrounds",
    generateId: ({ entry }) => entry.split("/")[0],
  }),
  schema: z.object({
    title: z.string(),
    useItFor: z.string(), // where designers would use it
    youCanAskFor: z.array(z.string()), // the options they can ask for, short
    freeWithIt: z.string(), // what they get without asking
    askForIt: z.string(), // a ready prompt for AI or a design spec
    features: z.array(z.string()).optional(), // webstatus.dev ids, for the AI skill's support table
    skillFiles: z.array(z.string()).optional(), // files in the playground's folder the skill ships, e.g. a fallback script
  }),
});

export const collections = { guides };
