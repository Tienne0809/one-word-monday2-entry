// One Word for Monday — make.fun entry (program/v1).
// Writes the single replacement word for Monday to /output/entry.txt
// (or MAKEFUN_OUTPUT_DIR when set, as the grader provides).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const word = "Onset";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), word, "utf8");
