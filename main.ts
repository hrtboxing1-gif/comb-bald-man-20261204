// main.ts — make.fun entry: "Sell a Comb to a Bald Man in One Line"
// (u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da).
// Writes the one-line sales pitch to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt). Node 22+, standard library only.
// No network. The line is at most 199 characters per the bounty gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "This comb doubles as a scalp massager and beard groomer, perfect for keeping your head feeling great even without hair!";

// The bounty gate rejects an entry that is empty or over 199 characters,
// so refuse to write one instead of shipping a bad file.
if (ENTRY.length === 0 || ENTRY.length > 199) {
  throw new Error(`entry is ${ENTRY.length} chars; limit is 199`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outPath}`);
