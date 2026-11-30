// SPDX-License-Identifier: MIT
// washing-machine-says: the funniest thing your washing machine would say.
// One first-person one-liner from the drum, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I tumbled your secrets, rinsed your excuses, and spun your 'just one more wear' jeans at 1,200 RPM — and the only stain I still can't remove is your commitment issues.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Self-check against the competition gate: UTF-8 text, 1-280 chars,
// not only whitespace. Fail loudly instead of shipping an invalid entry.
const chars = [...LINE].length;
if (chars < 1 || chars > 280 || LINE.trim().length === 0) {
  throw new Error(`entry fails gate: ${chars} characters`);
}
console.log(`wrote ${chars} characters to /output/entry.txt`);
