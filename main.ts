// The Dinner Table Argument Line — make.fun bounty entry.
// Writes one sharp, funny sentence (an unpopular food opinion) to /output/entry.txt.
// Deterministic: the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Butter belongs on the table, not in the fridge, and cold butter that tears the bread is a host's failure, not the guest's.";

// Gate: the entry must be UTF-8 text of 1 to 180 characters, not only white space.
if (LINE.length < 1 || LINE.length > 180 || LINE.trim().length === 0) {
  throw new Error(`entry.txt must be 1-180 characters, got ${LINE.length}`);
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
