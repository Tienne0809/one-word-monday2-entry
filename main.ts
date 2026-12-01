// One Word for Monday — make.fun entry (program/v1).
// Writes the single replacement word for Monday to /output/entry.txt
// (or MAKEFUN_OUTPUT_DIR when set, as the grader provides).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const word = "Onset";

// The bounty asks for exactly ONE replacement word: reject anything that is
// empty or contains whitespace before it can reach the grader as a bad entry.
if (word.length === 0 || /\s/.test(word)) {
  throw new Error(`entry must be a single word, got ${JSON.stringify(word)}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(entryPath, word, "utf8");

// Verify the write landed byte-for-byte: the grader reads this file back,
// so a short or corrupted write must fail loudly here, not score zero there.
const written = readFileSync(entryPath, "utf8");
if (written !== word) {
  throw new Error(
    `entry.txt mismatch: wrote ${JSON.stringify(word)}, read ${JSON.stringify(written)}`,
  );
}
