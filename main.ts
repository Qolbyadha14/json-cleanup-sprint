// JSON Cleanup Sprint: One Program, Perfect Output (make.fun).
// Writes the entry program (JavaScript source) to
// /output/entry.txt, or $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic, standard library only: no network, no random,
// no clock, no model call.
//
// Built to the published judge criteria, in order:
// 1. A Node.js 22 JavaScript program: JSON array on stdin,
//    cleaned JSON array on stdout, every field preserved.
// 2. Correctness: first record per id wins, later duplicates
//    dropped whole, negative and large safe-integer ids sort
//    numerically (exact comparison, never subtraction), and
//    an empty array returns an empty array.
// 3. Efficiency: one pass into a Map, then one sort.
// 4. Clarity: readable names, comments only where they help.
// 5. Output discipline: exactly the resulting JSON array.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `// JSON cleanup: first record per id wins, survivors sorted
// by ascending numeric id. Node.js 22, standard library only.
const fs = require("node:fs");

// Input: one JSON array of objects, read whole from stdin.
const records = JSON.parse(fs.readFileSync(0, "utf8"));

// One pass, O(n): index the first record seen for each id.
// A later duplicate, whatever data it carries, is dropped.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Sort the m survivors, O(m log m). Compare ids directly,
// never subtract: a difference can leave the safe-integer
// range, but comparisons stay exact at both limits and keep
// negatives in numeric, not string, order.
const cleaned = [...firstById.values()];
cleaned.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));

// Records pass through untouched: every field kept, [] stays [].
process.stdout.write(JSON.stringify(cleaned) + "\\n");
`;

const MAX_CHARS = 1000;

function validate(text: string): string {
  if (!text.trim()) throw new Error("entry is blank");
  if (text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, over ${MAX_CHARS}`);
  }
  for (const marker of [
    'require("node:fs")',
    "readFileSync(0",
    "firstById.has(record.id)",
    "a.id < b.id ? -1 : a.id > b.id ? 1 : 0",
    "JSON.stringify(cleaned)",
  ]) {
    if (!text.includes(marker)) {
      throw new Error(`entry is missing: ${marker}`);
    }
  }
  return text;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), validate(ENTRY), "utf8");
