// The One-Sentence Office Joke-Off
// Entry program: writes one original office-life joke to /output/entry.txt.
// The joke is a single sentence, under 200 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const JOKE =
  "The office plant has survived three managers, two restructures, and one round of layoffs, so HR asked it to mentor the new hires.";

// The gate needs 1 to 199 characters and exactly one sentence, so fail
// loudly here instead of shipping a text the scorer would refuse.
const chars = [...JOKE].length;
if (chars < 1 || chars > 199) {
  throw new Error(`Joke must be 1 to 199 characters, got ${chars}.`);
}
if ((JOKE.match(/\./g) ?? []).length !== 1 || !JOKE.endsWith(".")) {
  throw new Error("Joke must be exactly one sentence.");
}

const outPath = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, JOKE, "utf8");
console.log(JOKE);
